# Potentia documentation

Independent VitePress documentation project. It does not import, publish or require the private Minecraft mod source repository.

## Local use

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by VitePress. For a production check, use `npm run check`, `npm run build`, and `npm run preview`.

Run `node scripts/check-built-links.mjs` after building to check rendered links, assets and fragments. For a repository-path build, set `DOCS_BASE` to `/potentia-docs/` before building and pass the matching base to the checker as its second argument after the output directory.

## Public GitHub Pages repository

This project targets the separate public repository `dennigm/potentia-docs`. In Settings → Pages, use GitHub Actions as the source. The included workflow builds and publishes on pushes to `main`. The site's expected URL is `https://dennigm.github.io/potentia-docs/`.

`DOCS_BASE` is `/` locally and is set to the repository path by the publishing workflow. Verify project-path builds before publishing.

## Content and handoff

Content is in `docs/` and navigation is in `docs/.vitepress/config.mts`. Read AGENTS.md before editing. See docs/reference/index.md for provenance and version notes.

Use [MIGRATION.md](MIGRATION.md) to find the source card, track verification and update its destination after editing.

Keep raw Trello exports and any local migration tools out of the public repository.
