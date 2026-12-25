import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { root, readJournal, parseEdition } from "../journal.mjs";
import { staticPages } from "../pages.mjs";
import { supportUrl } from "../../client/src/lib/support.ts";
import { renderMarkdown } from "../../client/src/lib/markdown.ts";

const {blogPosts,humanNotes}=readJournal();
const all=blogPosts.concat(humanNotes);
const inventory = JSON.parse(readFileSync(join(root,"docs/recovery/editions.json"),"utf8"));
test("all historical IDs, titles and available editions survive",()=>{
  assert.equal(new Set(all.map(p=>p.id)).size,all.length);
  for (const [id,editions] of Object.entries(inventory)) {
    const entry=all.find(p=>p.id===id);
    assert.ok(entry,id);
    for(const [lang,title] of Object.entries(editions)){
      const text=lang==="en" ? entry : entry.translations[lang];
      assert.equal(text?.title,title,id + " " + lang);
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
      assert.ok(rendered.length>200);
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
    assert.equal(readFileSync(join(d,"feed.xml"),"utf8").match(/<item>/g).length,all.length);
    assert.equal(readFileSync(join(d,"sitemap.xml"),"utf8").match(/<loc>/g).length,all.length+4);
  } finally { rmSync(d,{recursive:true,force:true}); }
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
