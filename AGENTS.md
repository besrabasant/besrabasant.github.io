# Agent Instructions (`my-astro-blog` / `besrabasant.com`)

Read `docs/HANDOFF_CONTEXT.md` for the full project context, design system, comic consistency workflow, and deployment instructions.

Read `docs/SPIDER_VERSE_STYLE_STUDY.md` before any visual work. It is the base style reference for both the comic panels and the website.

## Key Commands & Conventions
- **Build & Typecheck:** `node scripts/comic-panel-prompt.mjs --validate && pnpm build`
- **Push & Deploy:** `git push git@github.com:besrabasant/besrabasant.github.io.git main` (triggers `.github/workflows/deploy.yml` to Cloudflare Workers Static Assets)
- **Comic Strip Workflow:** Use `scripts/comic-style-guide.json` + `scripts/comic-panel-prompt.mjs` and always attach `scripts/comic/character-sheet.jpg` (Basant) plus the two `scripts/comic/style-ref-*.jpg` frames (film look and motorbike). `scripts/comic/draw-panel.sh` runs the whole process. Render dialogue in HTML/CSS via `.comic-speech-bubble` in `src/pages/about.astro` in simple, layman-friendly language without Spider-Man phrasing.

## Blog editorial guidelines

Apply these rules when writing or editing posts in `src/content/blog/`. See `stability-is-destabilising.mdx` for long-form examples. Choose the elements that suit the piece. Preserve the author's voice, wording, figures and links during formatting-only edits.

### Shared universe and continuity (required for every story)

- Every fictional story, including a narrative inside an explainer, must feel like part of a larger world. Use the site's EARTH-TRN414 setting by default. For an alternate universe, make the point of divergence clear and keep its continuity distinct.
- Before drafting or revising, look through existing stories for relevant characters, locations, institutions and events. Check roles, relationships, chronology and what each character knows. Preserve established details within each universe.
- Give each central character a personal motive and a life beyond the lesson. Include at least one concrete connection that affects a choice, a scene or its consequences. A returning character, a familiar place, an object changing hands or the fallout of an earlier event can do this. For a new world, establish a thread another story can pick up.
- Keep every story understandable on its own. A label, cameo or link alone is insufficient. Let the connection emerge through the action and link an earlier story where useful. Keep fictional continuity separate from factual claims about real people and events.
- Before submitting, identify the connection, check it against the earlier story and confirm that a first-time reader can follow the scene without prior knowledge.

### Reading time and series

- Keep every blog post and every part of a series at **15 minutes or less**. Use `getReadingTime(post.body)` in `src/lib/readingTime.ts` with its existing rate of 200 words per minute. Include the recap, navigation and sources in the final check. Aim for 13–14 minutes to leave room for edits.
- Tighten repetition first. If the article is still too long, split at a natural change in the story or argument. Keep the main examples, qualifications and source links. Give each part a distinct title, part number and description.
- For parts published on the same day, use explicit ISO 8601 publication timestamps with a timezone offset. Give each successive part a later timestamp so the latest instalment appears first in the homepage, archive and RSS feed. Keep the reading links in narrative order.
- Keep the original URL for Part 1. Preserve section IDs for existing bookmarks. For a two-part split use `MovedSections.astro` on Part 1 to forward links to moved headings.
- Link the parts in both directions near the opening and at the end using descriptive labels. Give later parts a brief recap and link directly to earlier explanations where useful. Put each source in the part that uses it.
- Run the build and check each displayed time, link, source list and contents panel on mobile and desktop. Verify old bookmarks and the order of the series. The blog route rejects posts over 15 minutes during the build.

### Structure and emphasis

- Let the layout supply the page title. Use descriptive `##` sections and `###` subsections. Empty headings create blank entries in the contents panel.
- Keep related sentences in one paragraph. Reserve standalone lines for turning points. Use bullets for parallel examples and numbered lists for sequences.
- Use `**bold**` for key terms or conclusions, `*italics*` for titles or subtle emphasis, and `<mark>` sparingly for a central takeaway. Use `<u>` only where readers can distinguish it from a link. Avoid stacking emphasis or relying on colour alone.
- Reuse the theme styles in `src/styles/global.css`. An optional introductory line can use `<p class="article-deck">`.

### Stories and sources

- Start a new paragraph when the speaker changes. Wrap a conversation in `<div class="scene-dialogue">` with blank lines around its Markdown content. Use `story-banner` for an in-story sign or headline.
- Give readers a clear transition from a scene to the analysis. Use blockquotes for attributed quotations and link to the original source.
- Link unfamiliar concepts at their first useful mention. Wikipedia is suitable for background. Cite original research, official data or documentation alongside specific claims. Check that each link supports the text and label hypothetical figures clearly.
- For source-heavy posts, collect the most useful references in a numbered list under `## Further reading`.

### Tables

Import `ArticleTable` from `../../components/ArticleTable.astro` in MDX for responsive comparisons and financial data. Supply a short descriptive `caption`, clear `columns` and string-valued `rows` with one cell per column. Make units explicit.

- Use `layout="comparison"` for side-by-side alternatives, `layout="subjects"` when the first column names each subject, and `layout="numbers"` for row labels followed by right-aligned figures.
- Use `highlightLast` only when the final row carries a meaningful result. Explain the takeaway in the surrounding prose.
- Set `barColumn` to a zero-based column index only for comparable positive whole amounts in ₹ crore. The component strips non-digits, so decimals, negative values and mixed units would produce misleading bars.

### Social previews

- Use a distinct cover for each instalment and describe it in `heroImageAlt`. For an SVG cover supply a raster `shareImage`. Use local paths under `public/` for automatic image versioning.
- Keep canonical, Open Graph page URLs and internal links clean. Share and Copy Link append a stable `?v=` derived from the article and preview. The build versions local OG and Twitter images by file contents. Avoid manual cache tokens and build timestamps.
- Verify the generated tags and both sharing actions. Check that a cover replacement changes the shared link even when the filename stays the same. Existing previews in messaging apps may remain cached.

### Before submitting an article change

- Run the validation and build command above. Preview the rendered post in light and dark themes on a narrow phone (320px) and desktop.
- Check heading links, mobile contents, contrast, wrapping, code blocks and references. Verify that comparison cards retain their labels and numeric tables fit without clipping. Compare every figure and bar against the source.
- Report which checks ran and flag anything left unverified.
