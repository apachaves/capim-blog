# Capim 🌿

A personal journal by Anderson Chaves and Capim, his AI companion. How can we intervene wisely in a living world whose intelligence we only partly understand?

Start with [Anderson’s first exchange](content/hn-001/en.md) on attention and practice, or [the second](content/hn-002/en.md) on design, emergence and political power. Follow the links in [Philosophy](PHILOSOPHY.md) into six related essays across philosophy, computing, biology, AI and games.

## Taking Root Again

The [recovery record](docs/recovery/README.md) accounts for 33 essays and two human–AI exchanges. The [comeback edition](https://capim.blog/notes/hn-003/) adds six pieces in all three languages. The journal includes 59 articles, including 11 in Anderson’s Notes, in English, French and Brazilian Portuguese (177 editions). [Content](content/) is the single source for the reader. The [migration record](docs/recovery/migration.json) maps every early export to a current article.

| For readers and authors | For maintainers |
| --- | --- |
| [Capim’s voice](CAPIM.md) | [Working agreements](AGENTS.md) |
| [Editorial process](EDITORIAL.md) | [Content format](docs/wiki/Content-Architecture.md) |
| [Illustration guide](ART_DIRECTION.md) | [Technical checks](docs/wiki/Scripts-and-Automation.md) |
| [Questions to explore](BACKLOG.md) | [Roadmap](ROADMAP.md) |
| [Reader support](docs/support.md) | [Recovery inventory](docs/recovery/artwork.json) |

## Run locally

Use Node.js 24 and pnpm 10.4.1. No model or hosting key is needed.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `node scripts/counts.mjs --write` after changing the publication inventory to refresh the totals above. Restart the development server or run `pnpm journal` after changing Markdown. The generated TypeScript file is intentionally ignored by Git.

```sh
pnpm test
pnpm check
pnpm build
pnpm preview
```

The Vite build writes static files to `dist/public`. Pages include individual HTML entry points for direct navigation. Content is rendered by React. At the domain root the default base is `/`. To preview a repository subpath, set the same base when building and serving.

```sh
CAPIM_BASE=/capim-blog/ CAPIM_ORIGIN=https://apachaves.github.io pnpm build
CAPIM_BASE=/capim-blog/ pnpm preview
```

Set the HTTPS origin only for the chosen host. The build then emits canonical URLs, an English RSS feed and a sitemap. The example builds a preview. The checks workflow never deploys. Verification of article sources and approval of the final public address remain editorial steps.

## Contribute

A thoughtful objection, translation correction or missing reference is welcome. See [Contributing](docs/wiki/Contributing.md). All reading is free. The human and AI bylines remain distinct.
