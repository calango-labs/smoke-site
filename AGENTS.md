# Working on the Smoke documentation

Read README.md for the layout and commands. The main reader of these pages is an AI coding agent. A person reads them too.

## Facts

- Take every API, default, unit and behaviour from the engine source at the commit in `engine.json`. Never write from memory.
- Never edit `src/content/docs/reference`. Improve the XML comment in the engine and regenerate.
- State what the engine cannot do. Add such facts to the guide and, if people commonly expect the feature, to `engine/limits.md`.

## Pages

- Use plain Markdown with `title` and `description` in the frontmatter. `description` appears in `llms.txt`.
- Give a guide one runnable example first, then rules, common mistakes, a headless check and limits.
- Link pages as `/guides/input/`, with a trailing slash and without the base path. API types are at `/reference/<namespace-with-dashes>/<type>/`.
- Each `csharp` block must compile alone, with its own `using` lines. Use `csharp fragment` only when a block must show part of a type. The check skips fragments, so verify them yourself.
- Add a new guide to the sidebar in `astro.config.mjs` and to `guideOrder` in `src/markdown.ts`.
- Write short, full sentences in English, in the present tense. Avoid marketing words.

## Update the guides for a new engine version

1. Start from the branch that the **Update for a release** workflow pushed.
2. Read the diff of `src/content/docs/reference` for changed and removed members, and the engine commits between the old and new value of `commit` in `engine.json`.
3. Fix each example that `npm run check:examples` reports. Search the prose and the fragments for the members that changed, because the check does not read them.
4. Update defaults, limits and the "not on NuGet" notes when they no longer apply. They are in `start/create-a-game.md`, `engine/limits.md`, `index.md` and `src/pages/llms.txt.ts`.
5. Run the build, the link check and the example check. Report what you could not verify.
