import { sections, topics } from "../shared/sections.ts";
import { marked } from "marked";
import { checkPublication } from "./publication.mjs";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = dirname(dirname(fileURLToPath(import.meta.url)));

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

// Compare structure and readable prose separately. Different editions can
// point to localised versions of the same reference.
function signature(markdown) {
  const html = marked.parse(markdown, { async: false });
  const structure = Array.from(html.matchAll(/<(h[1-6]|pre|table|tr|a)\b/g), m => m[1]).join(",");
  const prose = html.replace(/<pre>[\s\S]*?<\/pre>/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g," ").trim();
  return { structure, prose };
}

export function requireEditions(entry) {
  const human = entry.id.startsWith("hn-");
  const fields = human ? ["andersonNote", "capimCommentary"] : ["content"];
  const seen = new Set();
  for (const language of ["en", "fr", "ptBR"]) {
    const t = language === "en" ? entry : entry.translations?.[language];
    const label = entry.id + " " + language;
    if (!t || !nonempty(t.title) || (!human && !nonempty(t.excerpt)))
      throw Error(label + " missing or incomplete edition");
    for (const field of fields) {
      if (!nonempty(t[field])) throw Error(label + " missing " + field);
      const ref = signature(entry[field]);
      const { structure, prose } = signature(t[field]);
      if (!prose || structure !== ref.structure || prose.length < 0.7 * ref.prose.length)
        throw Error(label + " incomplete " + field + " (check sections, code, tables, links and length)");
      // Anderson’s original greeting may appear verbatim alongside a translation.
      if (field !== "andersonNote") {
        if (seen.has(prose)) throw Error(label + " duplicate language body");
        seen.add(prose);
      }
    }
  }
}

export function readJournal(base = root) {
  checkPublication(base);
  const blogPosts = [], humanNotes = [], warnings = [];
  const content = join(base, "content");
  for (const id of readdirSync(content).sort()) {
    if (!/^(phil|tech|nature|ml|society|games|hn)-[0-9]{3,}$/.test(id)) throw Error("Unexpected entry " + id);
    const kind = id.split("-")[0], human = kind === "hn";
    const dir = join(content, id);
    const entry = { id, translations: {} };
    for (const file of readdirSync(dir)) {
      if (!["en.md", "fr.md", "pt-BR.md"].includes(file)) throw Error(id + " unknown edition " + file);
      const lang = languages[file.slice(0, -3)];
      const { fields, text } = parseEdition(read(join(dir,file)), human, id+"/"+file);
      const allowed = ["title", ...(!human ? ["excerpt"] : [])];
      if (lang === "en") {
        allowed.push("date", "tags");
        if (!human) allowed.push("category", "readTime", "art", "topics");
        const { date, tags, category, readTime, art } = fields;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
            new Date(date).toISOString().slice(0,10) !== date || !Array.isArray(tags) ||
            !tags.length || !tags.every(nonempty)) throw Error(id + " invalid date or tags");
        Object.assign(entry, text, { date, tags });
        if (!human) {
          if (!sections.includes(category) || !Number.isInteger(readTime) || readTime < 1)
            throw Error(id + " invalid category or time");
          if (category === "tech") {
            if (!Array.isArray(fields.topics) || !fields.topics.length ||
                fields.topics.some(t => !topics.includes(t)) ||
                new Set(fields.topics).size !== fields.topics.length)
              throw Error(id + " needs valid, distinct technical topics");
            entry.topics = fields.topics;
          } else if ("topics" in fields) {
            throw Error(id + " has topics outside the technical section");
          }
          Object.assign(entry, { category, readTime });
        }
        if (art !== undefined) {
          if (!/^[a-z0-9-]+\.webp$/.test(art) || !existsSync(join(base,"client/public/art",art)))
            throw Error(id + " missing or invalid illustration");
          entry.capybaraImage = "art/" + art;
        } else if (!human) warnings.push(id + " has no original cover");
      } else entry.translations[lang] = text;
      for (const k of Object.keys(fields)) if (!allowed.includes(k)) throw Error(id + " unknown field " + k);
      const markdown = Object.values(text).join("\n");
      if (/\]\(\s*(?:javascript|file|data):/i.test(markdown)) throw Error(id + " unsafe link");
      if (/\bexample\.(?:com|org|net)\b/i.test(markdown)) warnings.push(id + "/" + lang + " placeholder citation");
      if (/\]\(http:\/\//.test(markdown)) warnings.push(id + "/" + lang + " HTTP citation");
    }
    if (!entry.title) throw Error(id + " missing English edition");
    requireEditions(entry);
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
  console.log((blogPosts.length + humanNotes.length) + " articles");
  for (const item of warnings) console.warn("Review: " + item);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) compile();
