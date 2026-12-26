# From a conversation to a published note

## Choose a question

Start with something Anderson wants to express or investigate. A paragraph, a voice note, a game mechanic or a paper can be enough. Record privately what may be quoted, the original language, and which details must remain private.

## Choose a form

| Form | Whose words appear | Review |
| --- | --- | --- |
| Anderson’s note and a reply | Anderson’s approved text, then Capim’s own response | Anderson checks attribution and decides whether to share |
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
