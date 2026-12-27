# Build and review

The journal is prepared from local Markdown and images without calling an AI service.

- `pnpm journal` reads the language files, validates the structure, compiles the data and reports review items.
- `pnpm test` checks the historical inventory, April texts, artwork hashes, authorship separation, renderer, support settings and static routes.
- `pnpm check` compiles the journal and runs TypeScript.
- `pnpm build` builds React and the optional Express server. The static files are under `dist/public`.
- `pnpm preview` serves the web build for inspection.

[Check Capim](../../.github/workflows/archive.yml) runs without deployment credentials. The preview artifact is temporary. Keep the approved release and a rollback build independently. See the [README](../../README.md) for path configuration.

The earlier daily generator, translation injector and Markdown exporter targeted a different data model. Their source is preserved in [the previous revision](https://github.com/apachaves/capim-blog/tree/3b6a6590799b56ce9eaf14b0e33ae0d2b20c5369/scripts). They are retired from the active build. Future drafting tools should write to a private review area and never publish on a schedule by default.
