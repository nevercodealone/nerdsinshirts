# Prose pages

One Markdown body, one route: editorial pages that are neither articles nor glossary terms, delivered by Roland like article files. The first and so far only one is the Über uns page. The full spec is in `openspec/changes/add-ueber-uns/`.

## Files and URLs

- One page per file: `src/content/prose-pages/<slug>.md`, images in `src/content/prose-pages/_bilder/`.
- One route per page: `src/pages/<slug>.astro` with `getEntry('prosePages', '<slug>')`, URL `/<slug>/`. The route throws when the entry is missing.
- Never rename a published file. That changes its URL and breaks links.

## Frontmatter (enforced by the schema)

| Field | Rule |
|---|---|
| `title` | meta title for `<title>`, og and twitter. The visible H1 is in the body |
| `description` | 80 to 160 chars |

No `pubDate`, `author`, `faq`, `sources` or `image` fields. A prose page is not a publication: nothing consumes a date, there is no index and no feed.

## Body rules

- The text is Roland's delivery. Agents never write or rewrite prose.
- Images: standard Markdown syntax `![alt](./_bilder/<file>)`, copied in unchanged. `astro:assets` optimizes them; no 1200×630 conversion (that is for article header images only). Below `md` they stack centered; from `md` an image-only paragraph after the H1 or a section heading floats left with the text wrapping around it (see the "Images in prose" rules in [styling.md](styling.md)). A page whose opening photo wraps with the intro places it directly after the H1.
- No workshop ads on prose pages. The workshop facts a page needs render from `src/data/workshops.ts` at the `<p data-workshops></p>` marker (see below), everything else is prose.

## The workshop table marker

- Where the body needs the workshop facts, it holds the marker `<p data-workshops></p>`. The Sätteri plugin `workshopTablePlugin` (`src/lib/workshop-table.ts`) replaces that element with the table built from `workshops.ts` while the Markdown is processed.
- The page renders the body with `<Content />`, so body images stay optimized. Never inject `entry.rendered.html` with `set:html`: the `__ASTRO_IMAGE_` placeholders it contains are only resolved by `<Content />`, and raw relative image paths would 404 (found in the first build of the Über uns page, 2026-12-20).
- Marker missing: the route renders the table after the body (`workshopTableHtml()`), the same fallback articles use for the workshop block. The table is never silently missing.
- HTML comments do not survive Sätteri, so the marker must be an element. Raw HTML in the body passes through unchanged.

## Intake from Downloads

Same intake as articles, with these differences:

1. Delivered prose pages fit neither the article nor the glossary schema. Check with Roland before adding one; the shape is `title` + `description` frontmatter and a prose body.
2. Images are copied into `_bilder/` unchanged (verify the real format with `file`; no conversion, no rename).
3. Replace a delivered workshop table with the marker `<p data-workshops></p>`, keep heading and surrounding sentences, and say so in the report.
4. Portraits or other images the markdown does not reference: ask Roland where they go before adding a line for them. Write factual alt texts (the name for a portrait) and report that they are new.

## SEO

- Meta data via `Layout.astro`: `title`, `description`, canonical, og and twitter, `ogType` website. Default site og image, like glossary pages.
- No structured data in version 1. The page appears in the sitemap automatically, never in the RSS feed.

## Verify a new prose page

1. `npm run check`, then `npx astro dev --background` (restart after schema changes).
2. `npm run build`: the page is in `dist/` and the sitemap.
3. Open the page: the workshop table sits at its marker position, images load, the nav marks the page active. End the report with the local link, port from `npx astro dev status`.
4. 390px with no horizontal scroll.
