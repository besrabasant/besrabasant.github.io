# Repository Instructions (`my-astro-blog` / `besrabasant.com`)

Read [docs/HANDOFF_CONTEXT.md](./docs/HANDOFF_CONTEXT.md) for the complete architecture, visual design system, comic consistency workflow, and deployment setup.

Read [docs/SPIDER_VERSE_STYLE_STUDY.md](./docs/SPIDER_VERSE_STYLE_STUDY.md) before any visual work. It is the base style reference for both the comic panels and the website.

## Quick Rules
- **Verify builds:** Always run `node scripts/comic-panel-prompt.mjs --validate && pnpm build` (`astro check && astro build`) before committing.
- **Deploy to Cloudflare:** Push to `main` via SSH (`git push git@github.com:besrabasant/besrabasant.github.io.git main`) so `.github/workflows/deploy.yml` builds and deploys to Cloudflare Workers Static Assets.
- **Comic Consistency:** When creating or updating comic panels for `/about`, generate prompts with `node scripts/comic-panel-prompt.mjs` and always attach `scripts/comic/character-sheet.jpg` (Basant) plus the two `scripts/comic/style-ref-*.jpg` frames (film look and motorbike). `scripts/comic/draw-panel.sh` runs the whole process. Keep dialogue inside `.comic-speech-bubble` elements in `src/pages/about.astro` (never bake text into images) and keep storytelling friendly, layman-accessible, and free of Spider-Man phrasing.
