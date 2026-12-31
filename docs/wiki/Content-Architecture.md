# Journal files

Each published entry occupies one directory in `content/`. Prefixes are phil, nature, tech, ml, games and hn. IDs form stable URLs under `/post/` or `/notes/`. Never recycle an ID or infer a new one from the historical exports.

English lives in `en.md`, French in `fr.md` and Brazilian Portuguese in `pt-BR.md`. A header uses one key per line, followed by a colon, a space and a JSON value. A working essay example follows.

```markdown
---
title: "A question about the river"
excerpt: "What remains when a river changes course?"
date: "2026-12-24"
tags: ["identity", "change"]
category: "philosophy"
readTime: 4
---
## A bend in the water

Begin the essay here.
```

Include the optional art key with a local WebP filename when an illustration is available. Translations contain only title and excerpt followed by the body. The shared fields belong to the English file.

Anderson’s Notes have title, date and tags. They share the About portrait. Omit the art field. Translations need only the title. Preserve two blank-line-separated voices exactly as in [hn-001](../../content/hn-001/en.md).

```markdown
Anderson’s approved text.

<!-- capim-reply -->

Capim’s reply.
```

Run `pnpm journal` to validate and rebuild the reader data. Only reviewed work belongs in this directory. The [migration map](../recovery/migration.json) identifies the article that replaced each historical export.
