# smoke-site

The documentation site of [Smoke Engine](https://github.com/calango-labs/smoke-engine), built with [Starlight](https://starlight.astro.build). It describes one engine commit, recorded in `engine.json`, and changes only when an engine version is prepared.

| Path | Content |
| --- | --- |
| `src/content/docs/start`, `guides`, `engine` | Pages written by hand |
| `src/content/docs/reference` | Generated from the engine source. Do not edit |
| `scripts` | Reference generator, example check and link check |
| `site.config.mjs` | Public address and base path |

## Run it

Use Node 24.

```sh
npm ci
npm run dev
npm run build
npm run check:links
```

The checks below also need the .NET 11 SDK and an engine checkout at the commit in `engine.json`.

```sh
npm run check:examples -- ../smoke-engine
npm run reference -- ../smoke-engine 0.1.0
```

`check:examples` compiles each C# block, runs each example game without a window and runs the example tests. The saving example writes a small file to the local application data folder.

## Update for an engine version

1. In Actions, run **Update for a release** with the engine tag and the version number.
2. Open the pull request from the link in the run summary. The summary lists changed API pages and guide examples that no longer work.
3. Fix the guides on that branch, or ask an agent to do it with `AGENTS.md`.
4. Merge, then run **Publish the site**.

## First publication

GitHub Pages on the free plan needs a public repository.

1. Make this repository public.
2. In Settings, Pages, choose **GitHub Actions** as the source.
3. Run **Publish the site**. The address is `https://calango-labs.github.io/smoke-site/`.

For a custom domain, set `site` and `base` in `site.config.mjs` and configure the domain in the Pages settings.
