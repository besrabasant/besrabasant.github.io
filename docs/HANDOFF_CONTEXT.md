# Project Context & Handoff Guide (`besrabasant.com`)

This document captures the full architecture, design system, comic illustration workflow, deployment setup, and next steps so work can continue seamlessly in Claude Code or OpenAI Codex.

## 1. Repository & Stack Overview
- **Site:** `https://besrabasant.com` (Personal portfolio & engineering blog for **Basant Besra**, Software Architect & DevOps Engineer at **40Bears Tech Corp**)
- **Framework:** Astro `7.5.3` (static output) + Tailwind CSS `4.3.5` + Anime.js `5.1.0` + `@astrojs/mdx` + `@astrojs/sitemap` + `@astrojs/rss`
- **Package Manager:** `pnpm`
- **Verification Command:** `pnpm build` (runs `astro check && astro build`)

## 2. Deployment & Git Workflow (Cloudflare Workers Static Assets)
- **Hosting:** Cloudflare Workers Static Assets configured in `wrangler.jsonc` (`name: "my-astro-blog"`, `assets.directory: "./dist"`).
- **CI/CD:** `.github/workflows/deploy.yml` runs on push to `main` and deploys `./dist` to Cloudflare using GitHub repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- **Important Git Push Rule:** Push to `main` using SSH (`git push git@github.com:besrabasant/besrabasant.github.io.git main`) if the local HTTPS credential lacks `workflow` scope.
- **Watch Deploy:**
  ```bash
  RUN_ID=$(gh run list --limit 1 --json databaseId -q '.[0].databaseId') && gh run watch "$RUN_ID" --exit-status
  ```

## 3. Visual Theme & Audio System
- **Theme:** *Spider-Man: Into the Spider-Verse* visual aesthetic (graphic novel ink, Ben-Day halftones, CMYK chromatic aberration, stepped `steps(...)` animations) paired with grounded, non-superhero, layman-friendly copy.
  - **Light mode:** Newsprint & Ink
  - **Dark mode:** Spider-Verse Night (`#070612` midnight indigo, `#00f0ff` cyan, `#ff007f` magenta, `#ffe600` yellow)
  - Controlled via CSS `color-scheme` and `light-dark()` in `src/styles/global.css`.
- **Audio & Interactions:**
  - 3 glitch MP3s from Mixkit in `public/sfx/` capped at `270ms` with non-repeating random selection (`src/scripts/` / `Layout` / `Header`).
  - Tactile comic SFX & visual cues on clicks/navigation.
  - Custom CMYK arrow cursor with color change on clickable elements.
  - 2K screen container support (`2xl:max-w-[1600px]`).
- **Local-only Design Reference:** `src/pages/design-reference.astro` and `public/_references/` are listed in `.gitignore` so they work locally in dev/dist without being committed.

## 4. About Page Comic Strip & Consistency Tool
- **Consistency Guide:** `scripts/comic-style-guide.json`
  - **Canonical Reference Image:** `public/comic/character-hero.jpg` (Basant in rectangular dark-rimmed glasses, neat short beard, charcoal zip-up technical jacket with subtle chest triangle emblem over grey crew tee, tan khaki cargo pants, beside his grey Royal Enfield Himalayan-style adventure motorbike with red tubular crash-guard accents, round headlamp, tall windscreen, and black tank bag).
  - Both `character` and `bike` blocks are locked to `public/comic/character-hero.jpg`.
- **Prompt Builder & Validator:** `scripts/comic-panel-prompt.mjs`
  - Validate assets: `node scripts/comic-panel-prompt.mjs --validate`
  - Generate consistent panel prompt:
    ```bash
    node scripts/comic-panel-prompt.mjs "<scene description>" --panel=5 --expression="absorbed, relaxed" --mood="kinetic, everyday" --json
    ```
  - Always preserves `NO text, letters, numbers, speech bubbles, or watermarks inside the image` because dialogue bubbles are rendered in HTML/CSS via `.comic-speech-bubble` in `src/styles/global.css`.
- **Site hero:** `public/comic/hero-ink.jpg` (same style as the panels) is used on the homepage, About page and OG card. `character-hero.jpg` is kept only as the generation reference.
- **Panel style:** Spider-Verse look made with print techniques (brush ink, halftone, hatching, out-of-register cyan/magenta, flat colour shards). It must match the site theme without looking AI-generated: no glossy glow, holograms or light ribbons, and not muted or beige either. Rules are in `scripts/comic-style-guide.json`. Use `character-hero.jpg` for likeness, clothes and bike only, not for its rendering.
- **Current Comic Strip (`src/pages/about.astro`):** 9 illustrated panels (`3x3` desktop), `public/comic/panel-1.jpg` to `panel-9.jpg`:
  1. Sketching websites at night. 2. Screen and the machinery behind it. 3. Steering parcels at a junction. 4. Tea while small robots carry parcels. 5. Bounding up a staircase. 6. Cooking with a kadai. 7. Armchair and headphones. 8. Night ride on a hill road. 9. Chai beside the parked bike.
  - Captions carry titles only, with no panel numbers.

## 5. Key Files Map
- `src/pages/index.astro` — Homepage hero (uses `/comic/hero-ink.jpg` with interactive shader switcher), tech stack marquee/pills (includes `NATS`), projects, blog posts.
- `src/pages/about.astro` — Hero portrait (`/comic/hero-ink.jpg`), 9-panel comic strip with `.comic-speech-bubble` dialogue, Career Arc, Technical Arsenal (includes `NATS`), Beyond the Terminal.
- `src/components/ComicStoryScene.astro` — Reusable Spider-Verse SVG panels (`cooking`, `music`, `road`).
- `src/styles/global.css` — Theme variables, `.comic-card`, `.caption-box`, `.sfx-sticker`, `.comic-speech-bubble` (`.comic-speech-bubble--tail-left`, `--tail-right`, `--cyan`, `--yellow`).
- `scripts/comic-style-guide.json` & `scripts/comic-panel-prompt.mjs` — Comic panel consistency tool.

## 6. Social Share (Open Graph)
- Default card: `public/og-image.jpg` (1200x630), rendered from `scripts/og/og-image.html` (command in the file header). Blog posts use their `heroImage` instead.
- Tags live in `src/components/BaseHead.astro`; default copy lives in `src/consts.ts`.

## 7. Notes
- Comic panels were generated with `codex exec -i public/comic/character-hero.jpg` and the prompt from `scripts/comic-panel-prompt.mjs`. Check results for franchise references (posters, masks, web patterns) and regenerate if any appear.
- Always run `node scripts/comic-panel-prompt.mjs --validate && pnpm build` before committing and pushing to `main`.
