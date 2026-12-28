import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { root, readJournal, parseEdition, requireEditions } from "../journal.mjs";
import { staticPages } from "../pages.mjs";
import { supportUrl } from "../../client/src/lib/support.ts";
import { renderMarkdown } from "../../client/src/lib/markdown.ts";

const {blogPosts,humanNotes}=readJournal();
const all=blogPosts.concat(humanNotes);
const inventory = JSON.parse(readFileSync(join(root,"docs/recovery/editions.json"),"utf8"));
// Keep the recovery inventory immutable. Record each approved replacement here.
const revisedTitles = {
  "phil-007": {
    fr: "Neuro-amélioration et liberté de choisir",
    ptBR: "Aprimoramento cognitivo e liberdade de escolha",
  },
};
test("historical IDs and editions survive with only listed title changes",()=>{
  assert.equal(new Set(all.map(p=>p.id)).size,all.length);
  for (const [id,editions] of Object.entries(inventory)) {
    const entry=all.find(p=>p.id===id);
    assert.ok(entry,id);
    for(const [lang,title] of Object.entries(editions)){
      const text=lang==="en" ? entry : entry.translations[lang];
      assert.equal(text?.title,revisedTitles[id]?.[lang] ?? title,id + " " + lang);
      assert.ok(entry.category ? text.content : text.andersonNote && text.capimCommentary);
    }
  }
});
test("all 15 recovered April editions have distinct complete text",()=>{
  for (const id of ["phil-009","nature-006","ml-006","tech-006","games-006"]){
    const p=blogPosts.find(x=>x.id===id);
    assert.equal(p.date,"2026-04-09");
    const bodies=[p.content,p.translations.fr.content,p.translations.ptBR.content];
    assert.equal(new Set(bodies).size,3);
    for(const s of bodies) assert.ok(s.length>2000);
  }
});
test("artwork matches the recorded checksums",()=>{
  const {images}=JSON.parse(readFileSync(join(root,"docs/recovery/artwork.json")));
  for (const image of images) {
    const bytes=readFileSync(join(root,"client/public/art",image.id+".webp"));
    assert.equal(createHash("sha256").update(bytes).digest("hex"),image.webpSha256);
  }
});
test("invalid or merged authorship fails closed",()=>{
  const d='---\ntitle: "Test"\n---\nMy text';
  assert.throws(()=>parseEdition(d,true,"test"));
  assert.throws(()=>parseEdition(d.replace("title:",'title: "Test"\ntitle:'),true,"test"));
});
test("payments stay off for missing or arbitrary settings",()=>{
  for(const key of [undefined,"", "https://ko-fi.com/other","constructor","__proto__"]) assert.equal(supportUrl(key),undefined);
  assert.equal(supportUrl("github"),"https://github.com/sponsors/apachaves");
  assert.equal(supportUrl("kofi"),"https://ko-fi.com/apachaves");
});
test("reader permits citations, escapes HTML and renders tables",()=>{
  const html = renderMarkdown('[book](https://example.edu/book) [name](javascript:void) [old](https://a.example.com/a)\n\n<img src=x>\n\n| A | B |\n|---|---|\n|1|2|');
  assert.match(html, /href="https:\/\/example.edu\/book"/);
  assert.match(html, /<table>/);
  assert.doesNotMatch(html,/<img|href="javascript:|href="https:\/\/a.example.com/);
  for (const x of all) for(const t of [x,...Object.values(x.translations)]) {
    for(const key of x.category?["content"]:["andersonNote","capimCommentary"]) {
      const rendered = renderMarkdown(t[key]);
      if (x.id === "hn-003" && key === "andersonNote") assert.ok(rendered.includes("Welcome you, welcome me,"));
      else assert.ok(rendered.length > 200, x.id + " " + key);
      assert.doesNotMatch(rendered,/<(?:script|iframe|img)\b/i);
    }
  }
});
test("static entry points, metadata and feeds work under project paths",()=>{
  const d=mkdtempSync(join(tmpdir(),"capim-"));
  try {
    writeFileSync(join(d,"index.html"),readFileSync(join(root,"client/index.html")));
    assert.equal(staticPages(d,"","/"),all.length+4);
    assert.ok(!existsSync(join(d,"feed.xml")));
    assert.throws(()=>staticPages(d,"http://example.org"));
    staticPages(d,"https://example.org","/capim-blog/");
    const page=readFileSync(join(d,"post/phil-009/index.html"),"utf8");
    assert.ok(page.includes("https://example.org/capim-blog/post/phil-009/"));
    assert.ok(page.includes("The Capybara Conundrum"));
    assert.ok(existsSync(join(d,"notes/hn-002/index.html")));
    const welcome=readFileSync(join(d,"notes/hn-003/index.html"),"utf8");
    assert.ok(welcome.includes('property="og:image" content="https://example.org/capim-blog/art/welcome.jpg"'));
    assert.ok(existsSync(join(root,"client/public/art/welcome.jpg")));
    assert.equal(readFileSync(join(d,"feed.xml"),"utf8").match(/<item>/g).length,all.length);
    assert.equal(readFileSync(join(d,"sitemap.xml"),"utf8").match(/<loc>/g).length,all.length+4);
  } finally { rmSync(d,{recursive:true,force:true}); }
});

import { pilot, pairs } from "../../client/src/lib/pilot.ts";
import { describeArt, replacements } from "../../client/src/lib/artwork.ts";
import { instructions, playIsland } from "../../client/src/lib/island.ts";

test("the six published pieces are complete, distinct and connected in all three languages", () => {
  const ids = Object.keys(pilot);
  assert.equal(ids.length, 6);
  for (const id of pairs.flat()) assert.ok(all.some(item => item.id === id), id);
  const greeting = "Welcome you, welcome me, again, in this atemporal interconnected existence.";
  for (const id of ids) {
    const p = all.find(entry => entry.id === id);
    assert.ok(p.capybaraImage && !inventory[id]);
    for (const lang of ["en", "fr", "ptBR"]) {
      const t = lang === "en" ? p : p.translations[lang];
      assert.ok(t.title && pilot[id][lang].every(Boolean));
      const links = entry => (entry.content ?? entry.capimCommentary).match(/https:\/\/[^)]+/g) ?? [];
      const urls = links(t);
      assert.deepEqual(urls, links(p));
      const expected = { "phil-010": 7, "hn-003": 3, "nature-007": 4, "games-007": 3, "phil-011": 5, "tech-007": 6 };
      assert.equal(new Set(urls).size, expected[id], id + " " + lang);
      for (const url of urls) {
        const {hostname, pathname} = new URL(url);
        if (hostname !== "capim.blog" || pathname === "/feed.xml") continue;
        const target = all.find(x => pathname === (x.category ? "/post/" : "/notes/") + x.id + "/");
        assert.ok(target, url);
        assert.ok(pairs.some(pair => pair.includes(id) && pair.includes(target.id)), id + " " + url);
        if (lang !== "en") assert.ok(target.translations[lang], url);
      }
      if (id === "hn-003") {
        assert.equal(t.andersonNote.split("\n")[0], greeting);
        if (lang === "en") assert.equal(t.andersonNote, greeting);
        assert.ok(t.capimCommentary.length > 800);
        assert.deepEqual(urls, ["https://capim.blog/post/phil-010/", "https://capim.blog/notes/hn-001/", "https://capim.blog/post/phil-003/"]);
        assert.ok(pairs.some(pair => pair.includes("hn-003") && pair.includes("phil-011")));
      } else {
        assert.ok(t.content.length > 1200 && t.excerpt.length > 20);
        if (id === "games-007") assert.ok(renderMarkdown(t.content).indexOf("<h2>") > 0);
      }
    }
  }
});

test("replacements stay distinct from the original art inventory", () => {
  const original = JSON.parse(readFileSync(join(root, "docs/recovery/artwork.json")));
  const recent = JSON.parse(readFileSync(join(root, "docs/illustrations.json")));
  assert.deepEqual([...replacements].sort(), original.missing.filter(id => id in inventory).sort());
  assert.equal(new Set(recent.images.map(x => x.id)).size, recent.images.length);
  for (const entry of all.filter(p => p.id in inventory || p.id in pilot)) assert.ok(entry.capybaraImage);
  for (const image of recent.images) {
    const id = image.id;
    assert.equal(image.role === "replacement", replacements.has(id));
    assert.equal(all.find(p => p.id === id).capybaraImage, "art/" + image.webp.name);
    const bytes = readFileSync(join(root, "client/public/art", image.webp.name));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), image.webp.sha256);
    for (const l of ["en","fr","ptBR"]) assert.ok(describeArt(id, l, ""));
  }
});

test("the two errands and the mail deadline have the stated consequences", () => {
  for (const words of Object.values(instructions)) {
    const run = move => playIsland(move, words).map(row => row.slice(1));
    assert.deepEqual(run("water"), [[3,0,"—"], [0,0,"—"], [0,0,words[11]]]);
    assert.deepEqual(run("ferry"), [[2,0,"—"], [0,1,"—"], [0,1,words[12]]]);
  }
});

import { mkdirSync } from "node:fs";
import { checkPublication, inventory as inputs, checkOutput } from "../publication.mjs";
test("unexpected drafts, translations, edits, public files and cross-links block release",()=>{
  const d=mkdtempSync(join(tmpdir(),"capim-gate-"));
  try {
    for(const dir of ["content/tech-001","client/public","output"]) mkdirSync(join(d,dir),{recursive:true});
    const save=(path,text)=>writeFileSync(join(d,path),text);
    save("content/tech-001/en.md","Approved");
    save("published.json",JSON.stringify(inputs(d)));
    checkPublication(d);
    for(const path of ["content/tech-001/fr.md","content/new.md","client/public/extra.webp","content/tech-001/en.md"]) {
      save(path,"Pending");
      assert.throws(()=>checkPublication(d),/Unapproved/);
      rmSync(join(d,path));
    }
    save("content/tech-001/en.md","Approved");
    for(const text of ["Review edition","/post/tech-999"]) {
      save("output/index.html",text);
      assert.throws(()=>checkOutput(d,join(d,"output")),/Editorial material|Unknown entry/);
    }
  } finally { rmSync(d,{recursive:true,force:true}); }
});

import { getLocalizedPost, postsInLanguage } from "../../client/src/lib/getLocalizedPost.ts";
import { tagLabel } from "../../client/src/lib/tagLabel.ts";

test("each journal entry has its own cover, even under a different filename", () => {
  const seen = new Map();
  for (const entry of all) {
    assert.equal(entry.capybaraImage, "art/" + entry.id + ".webp");
    const bytes = readFileSync(join(root, "client/public", entry.capybaraImage));
    const hash = createHash("sha256").update(bytes).digest("hex");
    assert.ok(!seen.has(hash), entry.id + " duplicates " + seen.get(hash));
    seen.set(hash, entry.id);
  }
});

test("language selection excludes missing and incomplete translations", () => {
  assert.deepEqual(postsInLanguage(blogPosts, "en"), blogPosts);
  for (const language of ["fr", "ptBR"]) {
    const visible = postsInLanguage(blogPosts, language);
    for (const post of blogPosts) {
      assert.equal(visible.includes(post), Boolean(post.translations[language]));
      assert.equal(getLocalizedPost(post, language), post.translations[language]);
    }
    const partial = { ...blogPosts[0], translations: { [language]: { title: "Test", content: "Test", excerpt: "" } } };
    assert.deepEqual(postsInLanguage([partial], language), []);
  }
  assert.equal(tagLabel("machine-learning", "fr"), "apprentissage automatique");
  assert.equal(tagLabel("memory", "ptBR"), "memória");
});

test("publication rejects missing, copied and cut-off editions after manifest updates", () => {
  for (const entry of [blogPosts[0], humanNotes[0]]) {
    for (const lang of ["fr", "ptBR"]) {
      const bad = structuredClone(entry);
      delete bad.translations[lang];
      assert.throws(() => requireEditions(bad), /missing/);
    }
  }
  const rust = blogPosts.find(entry => entry.id === "tech-001");
  for (const corrupt of [
    () => rust.content,
    text => text.replace(/```[\s\S]*?```/, ""),
    text => text.slice(0, text.lastIndexOf("## ")),
    text => text.replace(/\]\(https:[^)]+\)/, "]"),
    text => text.replace(/^.*[^#]$/gm, line => line.includes("https:") || line.startsWith("#") ? line : "")
  ]) {
    const bad = structuredClone(rust);
    bad.translations.fr.content = corrupt(bad.translations.fr.content);
    assert.throws(() => requireEditions(bad), /duplicate|incomplete/);
  }
});

test("every archive entry and every local article link is available in all three languages", () => {
  for (const lang of ["en","fr","ptBR"]) {
    assert.equal(postsInLanguage(blogPosts,lang).length, blogPosts.length);
    for (const entry of all) {
      const local = lang === "en" ? entry : entry.translations[lang];
      assert.ok(local?.title);
      const text = local.content ?? local.andersonNote + " " + local.capimCommentary;
      assert.doesNotMatch(text, /\((?:en anglais|em inglês)\)\]\(https:\/\/capim\.blog/);
      for (const [,kind,id] of text.matchAll(/https:\/\/capim\.blog\/(post|notes)\/([a-z]+-\d+)\//g)) {
        const target = (kind === "post" ? blogPosts : humanNotes).find(x => x.id === id);
        assert.ok(target && (lang === "en" || target.translations[lang]), entry.id + " → " + id);
      }
    }
  }
});
