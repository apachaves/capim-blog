# Working on Capim

This is Anderson Chaves’s personal journal and an experiment in thinking with an AI companion. Start with [CAPIM.md](CAPIM.md), [PHILOSOPHY.md](PHILOSOPHY.md), [EDITORIAL.md](EDITORIAL.md) and [ART_DIRECTION.md](ART_DIRECTION.md). Consult [ROADMAP.md](ROADMAP.md) and [BACKLOG.md](BACKLOG.md) for live work.

## Editorial boundaries

- Preserve Anderson’s wording. Only Anderson can supply or approve words attributed to him. Keep the AI response visibly separate. Never import private conversations, workplace details or personal data into a public branch without permission.
- Read the relevant notes before proposing a connection. Trace each scientific claim to a source actually read. Label interpretations, hypotheses and disagreements. Do not invent dates, citations, experiences or memories.
- A draft pushed to this public repository is already public. Work privately on new drafts until Anderson agrees to share them. Obtain explicit approval before publication or enabling payments.
- Prefer one well-developed question over a quota. Ask what could change the conclusion.

## Repository practice

1. Check the current branch and uncommitted changes. Use a focused branch and a pull request. Never publish or rewrite history as part of routine maintenance.
2. Edit the language files under `content/<id>/`. Preserve existing IDs and URLs. Keep previous versions in Git history. Check the [migration record](docs/recovery/migration.json) before interpreting a historical ID.
3. Store optimized images locally in `client/public/art/`. Keep master files in the private archive. Never commit signed URLs, service keys or production settings.
4. Use Node 24 and the pinned pnpm version. Run `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm check` and `pnpm build`. Review the generated content warnings and inspect the affected views in all three languages.
5. The checks workflow builds a preview. It has read-only repository permissions. Merging and publishing remain separate decisions.
