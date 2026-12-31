import { test } from "node:test";
import assert from "node:assert/strict";
import { readJournal } from "../journal.mjs";
import { labels } from "../../client/src/lib/labels.ts";
import { sections, topics, noteSection, selection } from "../../shared/sections.ts";

const { blogPosts, humanNotes } = readJournal();
const entries = [...blogPosts, ...humanNotes.map(n => ({...n, ...noteSection(n.id)}))];

test("all five sections are translated, populated and cover the journal exactly once", () => {
  assert.equal(sections.length, 5);
  for (const language of Object.values(labels)) {
    assert.deepEqual(Object.keys(language.categories).sort(), ["all", ...sections].sort());
    assert.deepEqual(Object.keys(language.topics).sort(), ["all", ...topics].sort());
  }
  const groups = sections.map(key => entries.filter(e => e.category === key));
  assert.ok(groups.every(group => group.length));
  assert.equal(new Set(groups.flat().map(e => e.id)).size, entries.length);
  for (const id of ["tech-003", "phil-005", "hn-002"]) {
    assert.equal(entries.find(e => e.id === id)?.category, "society", id);
  }
});

test("the central question determines the section across articles and notes", () => {
  for (const [id, category] of Object.entries({
    "phil-011": "nature",
    "hn-005": "nature",
    "hn-009": "philosophy",
    "games-008": "games",
    "hn-008": "tech",
  })) {
    assert.equal(entries.find(e => e.id === id)?.category, category, id);
  }
});

test("technical topics can overlap and the original AI links still have a home", () => {
  const technical = entries.filter(e => e.category === "tech");
  for (const topic of topics) assert.ok(technical.some(e => e.topics.includes(topic)));
  for (const p of entries.filter(e => e.id.startsWith("ml-"))) {
    assert.ok(technical.includes(p) && p.topics.includes("ai"), p.id);
  }
  assert.ok(technical.some(e => e.topics.includes("math") && e.topics.includes("ai")));
});

test("section URLs reject unknown filters and ignore topics outside the technical section", () => {
  const browse = search => selection(new URLSearchParams(search));
  assert.deepEqual(browse("section=tech&topic=math"), {category: "tech", topic: "math"});
  assert.deepEqual(browse("section=ml"), {category: "tech", topic: "ai"});
  assert.deepEqual(browse("section=society&topic=ai"), {category: "society", topic: undefined});
  assert.equal(browse("section=constructor").category, "all");
  assert.equal(browse("section=tech&topic=unknown").topic, undefined);
});
