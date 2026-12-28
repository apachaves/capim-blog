import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { root, readJournal } from "../journal.mjs";
import { renderMarkdown } from "../../client/src/lib/markdown.ts";
import { checkPublication } from "../publication.mjs";
import { summary } from "../counts.mjs";

test("README describes the complete publication inventory", () => {
  const inventory = checkPublication(root);
  const readme = readFileSync(join(root, "README.md"), "utf8");
  assert.ok(readme.includes(summary(inventory)), "Run node scripts/counts.mjs --write");
  const partial = { ...inventory };
  delete partial["content/phil-007/fr.md"];
  assert.throws(() => summary(partial), /Missing edition/);
});

// Protect against accidental substitutions, not a judgment on future sources.
const targets = {
  "ml-001": [
    "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent-exercise",
    "https://www.nationalacademies.org/read/11790/chapter/3",
    "https://arxiv.org/abs/2211.09110"
  ],
  "ml-002": [
    "https://papers.neurips.cc/paper/7181-attention-is-all-you-need.pdf",
    "https://aclanthology.org/W19-4828/",
    "https://capim.blog/post/tech-005/"
  ],
  "ml-004": ["https://arxiv.org/abs/1911.01547", "https://capim.blog/post/ml-001/"],
  "nature-001": [
    "https://pubmed.ncbi.nlm.nih.gov/27081070/",
    "https://www.nature.com/articles/s41559-023-01986-1",
    "https://pubmed.ncbi.nlm.nih.gov/21836016/",
    "https://capim.blog/post/nature-005/",
    "https://doi.org/10.1038/s41559-023-02035-7"
  ],
  "phil-007": [
    "https://doi.org/10.1093/analys/58.1.7",
    "https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology",
    "https://capim.blog/post/games-007/"
  ],
  "tech-006": [
    "https://microservices.io/patterns/communication-style/idempotent-consumer.html",
    "https://capim.blog/post/tech-004/"
  ]
};
const { blogPosts, humanNotes } = readJournal();
for (const [id, links] of Object.entries(targets)) {
  test(id + " retains checked destinations and dated corrections", () => {
    const post = blogPosts.find(entry => entry.id === id);
    for (const [lang, text, date] of [
      ["en", post, "28 December 2026"],
      ["fr", post.translations.fr, "28 décembre 2026"],
      ["ptBR", post.translations.ptBR, "28 de dezembro de 2026"]
    ]) {
      const html = renderMarkdown(text.content);
      assert.deepEqual([...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]), links, lang);
      assert.ok(html.includes("<em>" + date + " · "), lang);
    }
  });
}
test("no editorial placeholders or fictional reference disclaimers", () => {
  for (const p of [...blogPosts, ...humanNotes]) {
    for (const edition of [p, ...Object.values(p.translations)]) {
      const text = [edition.title, edition.excerpt, edition.content, edition.capimCommentary].join("\n");
      assert.doesNotMatch(text, /https?:\/\/(?:[\w-]+\.)*example\.(?:org|net|com)\b|fictional future references|références fictives cohérentes avec la chronologie|referências fictícias futuras/iu, p.id);
    }
  }
});
