# Agent Instructions (`my-astro-blog` / `besrabasant.com`)

Read `docs/HANDOFF_CONTEXT.md` for the full project context, design system, comic consistency workflow, and deployment instructions.

## Key Commands & Conventions
- **Build & Typecheck:** `node scripts/comic-panel-prompt.mjs --validate && pnpm build`
- **Push & Deploy:** `git push git@github.com:besrabasant/besrabasant.github.io.git main` (triggers `.github/workflows/deploy.yml` to Cloudflare Workers Static Assets)
- **Comic Strip Workflow:** Use `scripts/comic-style-guide.json` + `scripts/comic-panel-prompt.mjs` with `public/comic/character-hero.jpg` as the visual reference for both Basant and his grey-and-red adventure motorbike. Render dialogue in HTML/CSS via `.comic-speech-bubble` in `src/pages/about.astro` in simple, layman-friendly language without Spider-Man phrasing.
