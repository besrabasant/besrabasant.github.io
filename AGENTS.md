# Agent Instructions (`my-astro-blog` / `besrabasant.com`)

Read `docs/HANDOFF_CONTEXT.md` for the full project context, design system, comic consistency workflow, and deployment instructions.

Read `docs/SPIDER_VERSE_STYLE_STUDY.md` before any visual work. It is the base style reference for both the comic panels and the website.

## Key Commands & Conventions
- **Build & Typecheck:** `node scripts/comic-panel-prompt.mjs --validate && pnpm build`
- **Push & Deploy:** `git push git@github.com:besrabasant/besrabasant.github.io.git main` (triggers `.github/workflows/deploy.yml` to Cloudflare Workers Static Assets)
- **Comic Strip Workflow:** Use `scripts/comic-style-guide.json` + `scripts/comic-panel-prompt.mjs` and always attach `scripts/comic/character-sheet.jpg` (Basant) plus the two `scripts/comic/style-ref-*.jpg` frames (film look and motorbike). `scripts/comic/draw-panel.sh` runs the whole process. Render dialogue in HTML/CSS via `.comic-speech-bubble` in `src/pages/about.astro` in simple, layman-friendly language without Spider-Man phrasing.
