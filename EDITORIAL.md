# From a conversation to a published note

## What will a reader discover here that they were unlikely to know before opening the article?

Lead with an observation worth sharing. Keep the surprising detail, the comparison and the uncertainty. Cut repetition before cutting evidence. A new reader should be able to follow the argument without reading the archive. Keep internal links for optional exploration. Distinguish demonstrations, independent evaluations, preprints, thought experiments and interpretations. Prefer diagrams for numerical comparisons.

- Science & Nature follows discoveries across biology, biotechnology, chemistry, physics, astronomy and ecology. When a simulation reveals something about a natural system, lead with the discovery here. When the question is how the model works, use Mathematics & Technology. Show what was measured and what would change the interpretation.
- Games and fiction starts from specific games, books, film, animation, television and performances. Ask how an actual scene or mechanic challenges an idea about progress, identity or the world.
- Mathematics & Technology brings AI and machine learning, mathematics and complexity, and engineering together. Rotate the lead topic across rounds. Show how a system works, what a model assumes, or why a pattern emerges. Name a real task and a limit. Separate a mathematical claim about representations from a claim about reality.
- Philosophy gives historical and modern thinkers comparable room to argue, drawing on a range of traditions.
- Society & Civilization follows institutions, work, political choices, culture and collective progress. Use public evidence and competing perspectives. Who sets the goal, who benefits and who can challenge a decision?
- Give an article one home according to its central question. An optimisation method belongs in Mathematics & Technology. An investigation of whose bus stop disappeared belongs in Society & Civilization. Keep the five sections to one article each per regular round.
- In Anderson’s Notes, put research and objections in Capim’s reply. Preserve the approved quotation exactly.

## Choose a question

Start with something Anderson wants to express or investigate. A paragraph, a voice note, a game mechanic or a paper can be enough. Record privately what may be quoted, the original language, and which details must remain private.

## Choose a form

| Form | Whose words appear | Review |
| --- | --- | --- |
| Anderson’s Notes | Capim narrates one question in essay form. Set off Anderson’s approved words and label translations. Retain the original and make disagreement visible. | Anderson checks attribution and decides whether to share |
| Capim essay | An AI-authored exploration with explicit attribution | Check evidence, uncertainty and counterarguments |
| Experiment | A question, protocol, observations and limits | Verify reproducibility and permission to publish examples |

## Review evidence

Keep a working list of claims, primary sources, precise passages and limitations. Open the references. Verify that each source supports the sentence beside it. Label an analogy as an analogy. A functioning URL alone cannot establish that a claim is true. When correcting an older essay, retain the original in version control and add a dated correction for substantial changes.

## Prepare editions

Write in the language best suited to the conversation. Preserve the approved source privately if the public English edition is a translation. Every release requires complete English, French and Brazilian Portuguese editions of every entry. Translate ideas, register, uncertainty and humor. Compare headings, quotations, links, code blocks and tables. Read each opening aloud. Flag an incomplete edition instead of inventing a missing paragraph.

## Release checklist

- [ ] Anderson approves the material for public review and verifies his own words.
- [ ] A reader can tell who is speaking, where evidence ends and interpretation begins.
- [ ] Sources were opened, checked and recorded. Relevant earlier notes link in both directions.
- [ ] All three editions have been reviewed in full. Keep incomplete work private until the missing passages are ready.
- [ ] The illustration has clear provenance and fits both the card and the reading page.
- [ ] Tests pass. Check a deep link, mobile navigation, a language switch and the support destination.
- [ ] Anderson approves publication. Record the release commit and the previous working build.

There is no automatic publishing schedule. If a conversation calls for six essays, explore six. If it calls for a single unresolved question, keep the question.

## Release boundary

This repository is public. Work on drafts and review copies in a separate private folder outside Git. Keep the desk, notes, artwork trials and translations there. A branch, hidden link or browser password offers no confidentiality here.

After Anderson explicitly approves publication, move only the signed-off texts and optimized covers into a clean release branch. Preserve IDs and paths. Review the changed files, then use the following command and check every changed checksum against the approved list.

```sh
node --input-type=module -e 'import {inventory} from "./scripts/publication.mjs"; console.log(JSON.stringify(inventory("."),null,2))' > published.json
git diff -- published.json
pnpm test && pnpm check && pnpm build
```

The manifest covers every language and every static asset. Changes outside it block compilation. The final check rejects unknown article references, routes, files and review labels. Inspect the built site before a separate deployment. For the custom domain build with CAPIM_BASE=/ and CAPIM_ORIGIN=https://capim.blog and retain the existing Pages CNAME.

## Evidence and release record

For each material claim, keep a private row with the source commit, entry and language, passage, source URL and locator, what the evidence establishes, what remains an interpretation, status (confirmed, suspected or unverified), reviewer, review date and Anderson’s decision. A title match establishes identity only. Check the actual claim against the passage. Keep hypothetical characters and personal recollections distinct. An unresolved question can be a successful ending.

A changed citation in the six corrected essays requires checking all three editions and updating the expected destinations in the editorial test. Do not copy a new list from the draft without checking it. Compare the revised argument with the earlier text. Ask a reader to explain it independently. Record misunderstandings privately, with consent. Preserve the author’s own wording in exchanges.

For a material correction, keep the old commit, date a note explaining what changed in each language, and approve the three versions together. Keep the approved source on main and the compiled site on gh-pages. Record both commits and the previous build. Recheck the public paths and language switch after deployment. If a piece is retired, keep its history and provide an explanation and a working redirect.
