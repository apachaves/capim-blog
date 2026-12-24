# Archive reconciliation · 24 December 2026

The public site at [capim-blog.surge.sh](https://capim-blog.surge.sh/) contained more writing than the application data in GitHub. The recovery branch starts at 3b6a659, which has the same editorial content as 8f54c99 and excludes the later hosting script. No deployment is part of this branch. Before any release, review the final merged tree with the site owner, especially any hosting files present only on the target branch.

| Material | Observed | Treatment |
| --- | --- | --- |
| React source | 28 essays and two exchanges, 80 language editions | Read the exported data objects, rebuild each edition from Markdown and compare all text and metadata |
| Live site | Five further essays dated April 9, each in English, French and Brazilian Portuguese | Capture the rendered title, excerpt, body, tags, date, reading time and illustration in each language |
| Reconciled journal | 33 essays, two exchanges, 95 editions | Preserve IDs and paths. Keep both voices separate |
| Earlier exports | 84 Markdown files across three languages with 23 distinct IDs | Retain unchanged in the historical posts directory. Some IDs identify different works |
| Images | 30 loaded assignments including the mascot, 25 distinct master PNGs | Preserve originals separately, deduplicate web copies by byte identity, and record both sets of SHA-256 hashes |

## Verification

The 15 April texts were recovered from the reader view. Reconstructed Markdown preserves visible headings, paragraphs and emphasis. For each edition the text was compared to rendered text after normalizing whitespace and stripping the reconstructed heading and emphasis markers. Original Markdown syntax and any sources that did not appear in the rendered page cannot be inferred. No links have been invented. Original source data and reconstructed text are distinct kinds of evidence.

The five April IDs are phil-009, tech-006, nature-006, ml-006 and games-006. Each language edition has its own file. [The edition inventory](editions.json) is a baseline against which tests check for accidental loss. If an intentional title correction changes the baseline, document it in the pull request.

[The image inventory](artwork.json) maps identical files to the records that used them. The master PNGs are kept outside the production build. The five February 24 cover pairs shared image bytes on the live site. The same bytes were also present in Git history at 9595077. Eight time-limited URLs did not yield usable images. At recovery the reader omitted six missing covers and used initials and the existing mascot for the two missing portraits. The [later review edition](../review-artwork.json) adds new covers without changing this baseline.

## Outstanding review

See [the backlog](../../BACKLOG.md). Archive fidelity means preserving earlier wording, including claims awaiting review. No scientific or bibliographic verification is implied by a successful build. Preserve copies of the previous release, reviewed preview and master artwork before changing hosts.
