---
name: content-intake
description: "Intake workflow for content Roland delivers in ~/Downloads. Use this skill whenever he says there is a new article, glossary term, prose page or header image in the Downloads folder, asks to 'take it in', 'add the article', 'intake', or hands over a delivered Markdown file and image — even if he does not say 'skill'. It validates the frontmatter against src/content.config.ts, converts header images to 1200×630, and runs the full check and build verification."
---

# Content intake

Roland writes articles, glossary terms and prose pages in Obsidian and delivers them as Markdown files plus optional images in `~/Downloads`. This skill moves a delivery into the repo safely.

There is no draft state: a content file in the repo is live with the next deploy. Only run this when Roland asks to add the delivered content. Never write or rewrite prose — the file is his text. Never change anything beyond what the intake steps below require. Commit and push rules: `.docs/workflow.md#git-commit-and-push`.

Full rules per content type: `.docs/agentic-coding-news.md` (articles), `.docs/glossar.md` (terms) and `.docs/prose-pages.md` (prose pages).

## 1. Find the delivery

List `~/Downloads` and pick the newest version of each file. `name (1).md` is newer than `name.md`; diff the two and report what changed before using the newest. The image belongs to the newest article.

## 2. Pick the lane

Read the delivered frontmatter and match its shape against the collection schemas in `src/content.config.ts`. The Zod schema is the source of truth; any table in `.docs/` is secondary and can be outdated.

- **Article** → collection `agenticCodingNews`, file goes to `src/content/agentic-coding-news/<slug>.md`. Shape: `tldr`, `quoteText`, `quoteAuthor`, `quoteUrl`, FAQ with `question`/`answer`.
- **Glossary term** → collection `glossar`, file goes to `src/content/glossar/<slug>.md`. Shape: `begriff`, `kurzdefinition`, `geprueft`, `anbieter`, `doku`, FAQ with `frage`/`antwort`.
- **Prose page** → collection `prosePages`, file goes to `src/content/prose-pages/<slug>.md`. Shape: only `title` and `description` in the frontmatter, everything visible in the prose body. Ask Roland for the route (`src/pages/<slug>.astro`); it does not exist yet for a new page.

If the shape fits none, stop and ask. Slugs are the file name: lowercase ASCII, `ae`/`oe`/`ue`/`ss` instead of umlauts. Never rename a published file.

## 3. Apply the intake edits

Common to all lanes:

- Remove a delivered `draft:` line if present. There is no draft state; the schema ignores the key.
- Set `pubDate` to today (`YYYY-MM-DD`), the day the file enters the repo. Don't touch it again after that; later content changes go into `updatedDate`.
- Validate every frontmatter key against the schema for the lane: field names, enums (`author`, `workshop`, `anbieter`), string lengths (`title` ≤ 70 chars and no `:`, `description` 80–160, `tldr` ≥ 40, `quoteText` ≤ 200, `kurzdefinition` 80–200), minimums (FAQ ≥ 5, sources ≥ 1), and conditional fields. Rename keys only where the lane requires it, never the text.
- Do not invent values. If a required field is missing or `doku` does not match `anbieter`, report it and stop.

Article only:

- FAQ keys: `frage` → `question`, `antwort` → `answer`. Text unchanged.
- Header image: `image` must be exactly `./_bilder/<slug>-header.jpg` and `imageAlt` must be present. Convert the delivered image with the bundled script (step 4). Compare `imageAlt` with what the picture actually shows and report any mismatch to Roland — never rewrite the alt text.
- Glossary links: every `/glossar/<slug>/` link in the body and every slug in `begriffe` needs a term file in `src/content/glossar/`. Add the term together with the article or stop and report; the build fails otherwise.

Glossary only:

- FAQ keys stay `frage`/`antwort`.
- Keep the delivered `geprueft` date (last check against the official docs); never invent one.
- There is no `image` field for terms.
- Every slug in `verwandt` must exist in `src/content/glossar/`.
- `sources` must be official Anthropic or OpenAI documentation pages.

Prose page only:

- No `pubDate`: the schema has no date fields; skip the common `pubDate` step.
- Images: copy the delivered files into `src/content/prose-pages/_bilder/` unchanged (verify the real format with `file`). No 1200×630 conversion — that is for article header images only. Body images keep their natural ratio, and `astro:assets` optimizes them.
- Replace a delivered workshop table with the marker `<p data-workshops></p>`, keeping heading and surrounding sentences. The page renders the table from `src/data/workshops.ts`. Say so in the report.
- Images the markdown does not reference (portraits and the like): ask Roland where they go before adding a line for them. Write a factual alt text (the name for a portrait) and report that it is new.

## 4. Convert the header image

Run the bundled script from the repo root:

```bash
node .opencode/skill/content-intake/scripts/header-image.mjs \
  <delivered-image> \
  src/content/agentic-coding-news/_bilder/<slug>-header.jpg
```

It checks the real format (delivered PNGs are sometimes named `.jpg`), crops with `fit: 'cover', position: 'east'` so the signature at the bottom right survives when the ratio does not fit, and writes a 1200×630 JPEG. Read the result before continuing.

## 5. Verify

1. `npm run check` — 0 errors, 0 warnings, 0 hints. Schema errors name the file and the field.
2. `npm run build` — the article or term is in `dist/` and the sitemap; articles also in `dist/agentic-coding-news/rss.xml`.
3. `npx astro dev --background`, take the port from `npx astro dev status`, and open the page. Article: one workshop block before the second `##`, the mini ad under the TL;DR, FAQ and sources complete. Term: doc buttons, workshop block, related terms. Prose page: the workshop table at its marker position, images load, the nav marks the page active. Note the local link for the report.
4. 390px: no horizontal scroll, meaning `document.documentElement.scrollWidth` equals the viewport width. Watch long tables and code lines.

## 6. Report and commit

Report which version was used and what changed between versions, the validation result, the `imageAlt` comparison, the verification evidence, and the local link(s) of the added or changed pages (`http://localhost:<port>/<path>`, port from `npx astro dev status`). Show the links without being asked.

Commits only when Roland asks, and only after the checks pass: one concern per commit, one line in English, imperative, starting with a capital letter and ending with a full stop, no trailers, author `Roland Golla <rolandgolla@gmail.com>` passed with `git -c`. Push only to `origin` and only when he asks.
