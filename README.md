# Blog Home

Hello! This is the source code of my homepage, built with [Astro](https://astro.build/)!

You can find the deployed version at [https://leonardomontini.dev/](https://leonardomontini.dev/).

## Development

Use `nvm install` and `nvm use` to select the Node 26 version pinned in [`.nvmrc`](./.nvmrc), then run `pnpm install` and `pnpm dev`. Netlify reads the same Node pin for builds.

- Dependency updates only resolve releases at least 24 hours old, as configured in [pnpm-workspace.yaml](./pnpm-workspace.yaml).
- `pnpm build` generates the static site in `dist/`, which Netlify publishes. Netlify Functions are deployed separately.
- `pnpm check` checks Astro and TypeScript files, and `pnpm test --run` runs the unit tests.
- `DEV_NO_YOUTUBE_API=true pnpm build` uses sample video data for local builds. Production builds can use `YOUTUBE_API_KEY` and `GITHUB_TOKEN` to populate videos and repository listings.

Astro prefetches internal pages on link hover or focus. GitHub project data is cached in memory for 10 minutes during rendering; published pages include the data from the latest build. The three lists in `src/data/projects.ts` appear on `/projects/`. The former contributions and community URLs redirect to their respective sections.

The [content collections](./src/content.config.ts) load posts and newsletter issues from `src/content/`. Keep published post slugs and paths stable when editing or translating articles so existing links continue to work.

Article search (`Ctrl+K` / `Cmd+K`) loads the static `search.json` index on demand. It includes published English posts only, highlights matches in titles and excerpts, and supports combined text, tag and publication year filters. Translations remain available from individual posts. Use level-two headings for sections: posts with at least three get an automatic table of contents.

Use the permalink helpers for page URLs: Netlify serves pages with a trailing slash. The sitemap omits tag, series, and paginated blog pages marked `noindex`.