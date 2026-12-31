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
  "phil-001": {
    "en": "Is Nature Looking at Itself?",
    "fr": "La Nature se regarde-t-elle ?",
    "ptBR": "A Natureza olha para si mesma?"
  },
  "tech-001": {
    "en": "Who Owns the Leaf in Rust?",
    "fr": "À qui appartient la feuille en Rust ?",
    "ptBR": "De quem é a folha em Rust?"
  },
  "nature-001": {
    "en": "Who Fed the Tree?",
    "fr": "Qui a nourri l’arbre ?",
    "ptBR": "Quem alimentou a árvore?"
  },
  "ml-001": {
    "en": "The Beetle and the Slope",
    "fr": "Le scarabée et la pente",
    "ptBR": "O besouro e a ladeira"
  },
  "games-001": {
    "en": "Who Asked the Otter?",
    "fr": "Qui a demandé son avis à la loutre ?",
    "ptBR": "Quem perguntou à lontra?"
  },
  "phil-002": {
    "en": "The Leaf I Kept",
    "fr": "La feuille que j’ai gardée",
    "ptBR": "A folha que guardei"
  },
  "phil-003": {
    "en": "Solitude with Occasional Convergence",
    "fr": "Solitude et convergences occasionnelles",
    "ptBR": "Solidão com convergências ocasionais"
  },
  "phil-004": {
    "en": "Whose Pause Is It?",
    "fr": "À qui appartient la pause ?",
    "ptBR": "De quem é a pausa?"
  },
  "tech-002": {
    "en": "Did the Heron Come Back?",
    "fr": "Le héron est-il revenu ?",
    "ptBR": "A garça voltou?"
  },
  "nature-002": {
    "en": "A Collar for a Dangerous Pond",
    "fr": "Un col pour un étang dangereux",
    "ptBR": "Uma gola para uma lagoa perigosa"
  },
  "ml-002": {
    "en": "Who Wanted to See Saturn?",
    "fr": "Qui voulait voir Saturne ?",
    "ptBR": "Quem queria ver Saturno?"
  },
  "games-002": {
    "en": "Two Islands Called Seven",
    "fr": "Deux îles appelées Sept",
    "ptBR": "Duas ilhas chamadas Sete"
  },
  "phil-005": {
    "en": "The Wisest Person in the Room",
    "fr": "La personne la plus sage de la salle",
    "ptBR": "A pessoa mais sábia da sala"
  },
  "tech-003": {
    "en": "The Bus That Got Faster Without Me",
    "fr": "Le bus qui va plus vite sans moi",
    "ptBR": "O ônibus que ficou mais rápido sem mim"
  },
  "nature-003": {
    "en": "Which End of the Tadpole?",
    "fr": "Quel bout du têtard faut-il regarder ?",
    "ptBR": "Qual ponta do girino?"
  },
  "phil-006": {
    "en": "Blue Is a Colour of Nature Too",
    "fr": "Le bleu aussi est une couleur de la nature",
    "ptBR": "Azul também é cor da natureza"
  },
  "ml-003": {
    "en": "The Day the Camera Learned to Wait",
    "fr": "Le jour où la caméra a appris à attendre",
    "ptBR": "O dia em que a câmera aprendeu a esperar"
  },
  "games-003": {
    "en": "Who Took the Roof?",
    "fr": "Qui a pris le toit ?",
    "ptBR": "Quem levou o telhado?"
  },
  "phil-007": {
    "en": "Is the Headset Still Optional?",
    "fr": "Le casque est-il toujours facultatif ?",
    "ptBR": "O aparelho ainda é opcional?"
  },
  "tech-004": {
    "en": "The River Was a Centimetre Higher",
    "fr": "La rivière était un centimètre plus haut",
    "ptBR": "O rio estava um centímetro acima"
  },
  "nature-004": {
    "en": "A Cell with Two Libraries",
    "fr": "Une cellule et deux bibliothèques",
    "ptBR": "Uma célula com duas bibliotecas"
  },
  "ml-004": {
    "en": "The Seventh Square",
    "fr": "La septième case",
    "ptBR": "O sétimo quadrado"
  },
  "games-004": {
    "en": "Whose Stopwatch Is It?",
    "fr": "À qui appartient le chronomètre ?",
    "ptBR": "De quem é o cronômetro?"
  },
  "phil-008": {
    "en": "The Book Nobody Borrowed"
  },
  "tech-005": {
    "en": "The Tree We Didn’t Know"
  },
  "nature-005": {
    "en": "Who Came to Breakfast?"
  },
  "ml-005": {
    "en": "A Mango Just Out of Reach"
  },
  "games-005": {
    "en": "Which Road to the Ferry?"
  },
  "hn-001": {
    "en": "A Religion Without Anything to Believe In?",
    "fr": "Une religion sans rien à croire ?",
    "ptBR": "Uma religião sem nada em que acreditar?"
  },
  "hn-002": {
    "en": "The Man Who Wanted to Govern Like a Gardener",
    "fr": "L’homme qui voulait gouverner en jardinier",
    "ptBR": "O homem que queria governar como um jardineiro"
  },
  "phil-009": {
    "en": "The Capybara Conundrum",
    "fr": "La chaise du capybara",
    "ptBR": "A cadeira da capivara"
  },
  "tech-006": {
    "en": "One Order, Two Reservations",
    "fr": "Une commande, deux réservations",
    "ptBR": "Um pedido, duas reservas"
  },
  "nature-006": {
    "en": "Where Would You Put the Nose?",
    "fr": "Où mettre le museau ?",
    "ptBR": "Onde você colocaria o focinho?"
  },
  "ml-006": {
    "en": "The Machine That Forgot the Mail",
    "fr": "La machine qui avait oublié le courrier",
    "ptBR": "A máquina que esqueceu as cartas"
  },
  "games-006": {
    "en": "Did You Hear the Bell?",
    "fr": "Tu as entendu la cloche ?",
    "ptBR": "Você ouviu o sino?"
  }
};
const quoteHashes = {
  "hn-004": "571ef151889dd607cb2fc922f13110232cec750826dde063eb7c142320778621",
  "hn-005": "f15981cca5a9bc761af883568ef72e3ef654e6ea8fc85fc6759e6d792ea18cdf",
  "hn-006": "9985ac592847913dc43fb2222b45644f538099db329c5ccc2dab7645f50f9326",
  "hn-007": "1063178eee287362f8716de8e1c9d6c362827f7faa5d663ec8a0b3e82b65b007",
  "hn-008": "b46ea03a8777c316a469c4d93489990283373f1aefe5b4e2b8b8974c7acf0a97",
  "hn-009": "d08817abb489804841d950d913ce9f07dde28a98bb39859284b29798f229c28c",
  "hn-010": "111d3a310b15baf57423226d41f4f88e8f2f1d778c66cd5ce609849ff0c6a7f6",
  "hn-011": "50c11cd5d7a7c69e7b5fff3f9f7d8625443ff8aac77a72fa6ec74db091f3a377"
};
test("eight English quotations match the approved wording",()=>{
  for (const [id,hash] of Object.entries(quoteHashes)) {
    const n=humanNotes.find(n=>n.id===id);
    assert.equal(createHash("sha256").update(n.andersonNote).digest("hex"),hash,id);
    for(const tr of Object.values(n.translations)) assert.notEqual(tr.andersonNote,n.andersonNote);
  }
});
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
    if (image.id === "hn-001") { assert.ok(!existsSync(join(root,"client/public/art/hn-001.webp"))); continue; }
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
      else if (quoteHashes[x.id] && key==="andersonNote") assert.ok(t[key].length>70);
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
    for(const dir of ["notes", ...humanNotes.map(n=>"notes/"+n.id)]) {
      const page=readFileSync(join(d,dir,"index.html"),"utf8");
      assert.ok(page.includes('property="og:image" content="https://example.org/capim-blog/art/anderson.webp"'));
    }
    assert.ok(existsSync(join(root,"client/public/art/anderson.webp")));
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
    assert.equal(Boolean(p.capybaraImage), !id.startsWith("hn-"));
    assert.ok(!inventory[id]);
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
  assert.deepEqual([...replacements].sort(), original.missing.filter(id => id in inventory && !id.startsWith("hn-")).sort());
  assert.equal(new Set(recent.images.map(x => x.id)).size, recent.images.length);
  for (const entry of blogPosts.filter(p => p.id in inventory || p.id in pilot)) assert.ok(entry.capybaraImage);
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

test("notes share the About portrait without individual covers", () => {
  for (const note of humanNotes) {
    assert.equal(note.capybaraImage, undefined);
    assert.ok(!existsSync(join(root,"client/public/art",note.id+".webp")));
  }
  assert.ok(!existsSync(join(root,"client/public/art/welcome.jpg")));
});
test("each illustrated article has a distinct cover", () => {
  const seen = new Map();
  for (const entry of blogPosts) {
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

test("every legacy work maps to an independent trilingual article", () => {
  const {articles,languages} = JSON.parse(readFileSync(join(root,"docs/recovery/migration.json"),"utf8"));
  assert.equal(articles.length,28);
  assert.equal(new Set(articles.map(a => a.source)).size,28);
  assert.equal(new Set(articles.map(a => a.target)).size,28);
  assert.deepEqual(languages,{en:"en",fr:"fr","pt-br":"pt-BR"});
  assert.ok(!existsSync(join(root,"posts")));
  for (const {source,target} of articles) {
    const old = source.split("/")[1].match(/^[a-z]+-\d+/)[0];
    assert.ok(blogPosts.some(p=>p.id===target), target);
    if (old!==target) assert.ok(articles.some(a=>a.target===old));
    for (const language of Object.values(languages))
      assert.ok(existsSync(join(root,"content",target,language+".md")));
  }
});
