import { checkPublication } from "./publication.mjs";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = dirname(dirname(fileURLToPath(import.meta.url)));
const categories = { phil: "philosophy", tech: "tech", nature: "nature", ml: "ml", games: "games" };
const languages = { en: "en", fr: "fr", "pt-BR": "ptBR" };
const nonempty = (x) => typeof x === "string" && x.trim().length > 0;
const read = path => readFileSync(path, "utf8");

export function parseEdition(raw, human, file) {
  const match = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(raw.replaceAll("\r\n", "\n"));
  if (!match) throw Error(file + " needs front matter");
  const fields = Object.create(null);
  for (const line of match[1].split("\n")) {
    const field = /^([a-zA-Z]+): (.+)$/.exec(line);
    if (!field || field[1] in fields) throw Error(file + " invalid or duplicate metadata");
    try { fields[field[1]] = JSON.parse(field[2]); }
    catch { throw Error(file + " invalid value for " + field[1]); }
  }
  const body = match[2].replace(/\n$/, "");
  const parts = body.split("\n\n<!-- capim-reply -->\n\n");
  if (!nonempty(fields.title) || (!human && !nonempty(fields.excerpt)) ||
      parts.length !== (human ? 2 : 1) || !parts.every(nonempty))
    throw Error(file + " incomplete edition or misplaced reply");
  const text = human ? { title: fields.title, andersonNote: parts[0], capimCommentary: parts[1] }
    : { title: fields.title, excerpt: fields.excerpt, content: body };
  return { fields, text };
}

export function readJournal(base = root) {
  checkPublication(base);
  const blogPosts = [], humanNotes = [], warnings = [];
  const content = join(base, "content");
  for (const id of readdirSync(content).sort()) {
    if (!/^(phil|tech|nature|ml|games|hn)-[0-9]{3,}$/.test(id)) throw Error("Unexpected entry " + id);
    const kind = id.split("-")[0], human = kind === "hn";
    const dir = join(content, id);
    const entry = { id, translations: {} };
    for (const file of readdirSync(dir)) {
      if (!["en.md", "fr.md", "pt-BR.md"].includes(file)) throw Error(id + " unknown edition " + file);
      const lang = languages[file.slice(0, -3)];
      const { fields, text } = parseEdition(read(join(dir,file)), human, id+"/"+file);
      const allowed = ["title", ...(!human ? ["excerpt"] : [])];
      if (lang === "en") {
        allowed.push("date", "tags", "art");
        if (!human) allowed.push("category", "readTime");
        const { date, tags, category, readTime, art } = fields;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
            new Date(date).toISOString().slice(0,10) !== date || !Array.isArray(tags) ||
            !tags.length || !tags.every(nonempty)) throw Error(id + " invalid date or tags");
        Object.assign(entry, text, { date, tags });
        if (!human) {
          if (category !== categories[kind] || !Number.isInteger(readTime) || readTime < 1)
            throw Error(id + " invalid category or time");
          Object.assign(entry, { category, readTime });
        }
        if (art !== undefined) {
          if (!/^[a-z0-9-]+\.webp$/.test(art) || !existsSync(join(base,"client/public/art",art)))
            throw Error(id + " missing or invalid illustration");
          entry.capybaraImage = "art/" + art;
        } else warnings.push(id + " has no original cover");
      } else entry.translations[lang] = text;
      for (const k of Object.keys(fields)) if (!allowed.includes(k)) throw Error(id + " unknown field " + k);
      const markdown = Object.values(text).join("\n");
      if (/\]\(\s*(?:javascript|file|data):/i.test(markdown)) throw Error(id + " unsafe link");
      if (/\bexample\.(?:com|org|net)\b/i.test(markdown)) warnings.push(id + "/" + lang + " placeholder citation");
      if (/\]\(http:\/\//.test(markdown)) warnings.push(id + "/" + lang + " HTTP citation");
    }
    if (!entry.title) throw Error(id + " missing English edition");
    for (const lang of ["fr", "ptBR"]) {
      const t = entry.translations[lang];
      if (!t) warnings.push(id + " missing " + lang);
      else if (!human && t.content.length < entry.content.length * 0.7)
        warnings.push(id + " " + lang + " may be abridged");
    }
    (human ? humanNotes : blogPosts).push(entry);
  }
  return { blogPosts, humanNotes, warnings };
}

export function compile(base = root) {
  const { blogPosts, humanNotes, warnings } = readJournal(base);
  const ts = [
    "// Generated from content/ by scripts/journal.mjs",
    'import type { BlogPost } from "./blogData";',
    'import type { HumanNote } from "./humanNotes";',
    "export const blogPosts: BlogPost[] = " + JSON.stringify(blogPosts, null, 2) + ";",
    "export const humanNotes: HumanNote[] = " + JSON.stringify(humanNotes, null, 2) + ";",
    ""
  ].join("\n");
  writeFileSync(join(base, "client/src/lib/journal.generated.ts"), ts);
  console.log(blogPosts.length + " essays, " + humanNotes.length + " exchanges");
  for (const item of warnings) console.warn("Review: " + item);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) compile();
