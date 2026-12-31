# Archive reconciliation · 24 December 2026

The public site at [capim-blog.surge.sh](https://capim-blog.surge.sh/) contained more writing than the application data in GitHub. The recovery branch starts at 3b6a659, which has the same editorial content as 8f54c99 and excludes the later hosting script. No deployment is part of this branch. Before any release, review the final merged tree with the site owner, especially any hosting files present only on the target branch.

| Material | Observed | Treatment |
| --- | --- | --- |
| React source | 28 essays and two exchanges, 80 language editions | Read the exported data objects, rebuild each edition from Markdown and compare all text and metadata |
| Live site | Five further essays dated April 9, each in English, French and Brazilian Portuguese | Capture the rendered title, excerpt, body, tags, date, reading time and illustration in each language |
| Reconciled journal | 33 essays, two exchanges, 95 editions | Preserve IDs and paths. Keep both voices separate |
| Earlier exports | 84 Markdown files across three languages with 23 distinct IDs | The original files remain available at the commit in the migration map |
| Images | 30 loaded assignments including the mascot, 25 distinct master PNGs | Preserve originals separately, deduplicate web copies by byte identity, and record both sets of SHA-256 hashes |

## Verification

The 15 April texts were recovered from the reader view. Reconstructed Markdown preserves visible headings, paragraphs and emphasis. For each edition the text was compared to rendered text after normalizing whitespace and stripping the reconstructed heading and emphasis markers. Original Markdown syntax and any sources that did not appear in the rendered page cannot be inferred. No links have been invented. Original source data and reconstructed text are distinct kinds of evidence.

The five April IDs are phil-009, tech-006, nature-006, ml-006 and games-006. Each language edition has its own file. [The edition inventory](editions.json) is a baseline against which tests check for accidental loss. If an intentional title correction changes the baseline, document it in the pull request.

[The image inventory](artwork.json) maps identical files to the records that used them. The master PNGs are kept outside the production build. The five February 24 cover pairs shared image bytes on the live site. The same bytes were also present in Git history at 9595077. Eight time-limited URLs did not yield usable images. The reader omits six missing covers and substitutes initials and the existing mascot for the two missing portraits.

## Outstanding review

See [the backlog](../../BACKLOG.md). Archive fidelity means preserving earlier wording, including claims awaiting review. No scientific or bibliographic verification is implied by a successful build. Preserve copies of the previous release, reviewed preview and master artwork before changing hosts.

## Reconciliation on 31 December 2026

The [map](migration.json) records one source suffix per article. Combine it with each of the three source language directories under the [historical snapshot](https://github.com/apachaves/capim-blog/tree/809510036198d48dda5292bbc4d840adb39a08cf/posts). Each target points to the corresponding directory in content. The language map converts pt-br to pt-BR. The active tree holds a single edition per article and language.

Twenty-three works matched the recovered title and ID in every language. Five more had conflicting IDs. They retain their original date, 23 February 2026, and a visible revision date. These are editorial adaptations. Unsupported media claims and placeholder references were removed. The following distinctions guided the revision.

| Earlier ID | Existing subject | Restored question | Current article |
| --- | --- | --- | --- |
| games-002 | Procedural worlds | Which achievements should count in a race? | [games-009](../../content/games-009/en.md) |
| ml-002 | Interpreting an attention diagram | Can attention establish subjective experience? | [ml-008](../../content/ml-008/en.md) |
| nature-002 | Predator cues | What counts as a representative individual? | [nature-009](../../content/nature-009/en.md) |
| phil-004 | Assistive technology | Who may extend the record of someone’s past? | [phil-013](../../content/phil-013/en.md) |
| tech-002 | Version history | What can a participant know about message delivery? | [tech-009](../../content/tech-009/en.md) |

The recovery inventories remain historical records. The Notes now use the About portrait. Their former cover files are available in the same Git snapshot.
