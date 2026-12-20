# Design: Über uns page

## Context

- The delivered `ueber-uns.md` is prose: frontmatter holds only `title` and `description`, the body holds everything visible, including an `#` H1. Articles and glossary terms already work this way; block-based `pages` do not (body unused).
- Workshop facts live in `src/data/workshops.ts` only (golden rule: one source per thing). The delivered workshop table repeats `title`, `trainer`, `url` and condensed `learnings`.
- Standard Markdown image syntax (`![alt](./_bilder/x.jpg)`) is processed and optimized by `astro:assets` (verified against the Astro docs). Raw HTML elements survive Sätteri rendering, HTML comments do not (verified in the dev server on 2026-12-20).
- `entry.rendered.html` is available when the page renders; the article route already uses it for `hasInlineWorkshop`.

## Goals

- The page is Roland's delivered text, changed only where intake requires it.
- Workshop facts render from `workshops.ts`, never copied into content.
- Mobile first, one column, no horizontal scroll at 390px.
- No client JavaScript.

## Non-Goals

- A generic page builder or more prose pages (the collection allows them; nothing else uses it yet).
- An og image or JSON-LD for the page (version 1).
- Glossary tooltips in prose-page bodies (no glossary links in the delivered text; extend `CONTENT_DIRS` in `glossar-links.ts` when the first one appears).

## Decisions

### Collection and schema

- Collection `prosePages`, folder `src/content/prose-pages/`, glob pattern `['*.md', '!_*.md']` like the articles, so `_bilder/` is never an entry.
- Schema: `title` (string), `description` (80 to 160 chars, the meta description). No `pubDate`: nothing consumes a date, there is no index and no feed. No `image`/`imageAlt` fields: body images are referenced in the body.

### Route

- One file per page, the documented "add a page" pattern: `src/pages/ueber-uns.astro` loads `getEntry('prosePages', 'ueber-uns')`, throws when missing, and renders `SiteHeader` plus the shared `news-sheet` card.
- The body renders through `<Content />` in one `.news-prose` div. Never inject `entry.rendered.html` with `set:html`: the `__ASTRO_IMAGE_` placeholders in it are only resolved by `<Content />`, and the raw relative image paths would 404. Found in the first build on 2026-12-20, when a route-split rendered the body images as unresolved placeholders.

### Workshop table placement

- The delivered table is replaced by the marker `<p data-workshops></p>` in the body. The heading and the intro sentence above it stay prose.
- The Sätteri hast plugin `workshopTablePlugin` (`src/lib/workshop-table.ts`, registered in `astro.config.mjs`) replaces that element with the raw HTML from `workshopTableHtml()` while the Markdown is processed, the same pattern `workshopAdPlugin` uses for the workshop block. Because the page still renders `<Content />`, body images keep their optimization.
- Marker missing: the route renders the table after the body (`hasInlineWorkshopTable` check), the same fallback articles use for the workshop block. The table is never silently missing.
- `workshopTableHtml()` renders one card per workshop from `workshops.ts`: linked title, trainer, learnings with ✓. No `intro`/`format` (the intro sentence in the prose covers them), no `mtm` tracking and no Matomo content attributes (editorial content, not an ad), links open in the same tab like every other content link.
- The generated HTML keeps short class names (`.workshop-table*`); their definitions are written with `@apply` utilities and tokens in `@layer components` (Roland, 2026-12-20: "CSS classes with the Tailwind @apply for nicer HTML"). The two-card grid flips at the `sm` token (40rem), not the old 36rem.

### Images (desktop layout, 2026-12-20)

Roland: on desktop the centered images "look unprofessional"; the fix is **float left with the text wrapping around**, not two columns. Research (WCAG G57, 1.3.2, 1.4.8, 1.4.10, MDN, WAI alt decision tree — see the accessibility research summary below) confirms the pattern:

- From `md` (48rem), an image-only paragraph directly after the H1 or a section heading floats left: `width: 33%` capped at `max-w-xs` (20rem), `mr-6 mb-4`. In the 944px column that leaves ~610px, 65–75 characters per line — inside the 45–75 ideal measure, under the WCAG 1.4.8 cap of 80.
- `.news-prose h2 { clear: both }`: every section starts below the previous float. Below `md` (and under zoom, which shrinks the effective viewport under the breakpoint) images stack centered as before — no sliver columns.
- The group photo moves above the intro paragraph in the delivered Markdown (Roland approved), so the intro and CTA wrap around it; floats only wrap content that follows them, so the image must precede the text.
- No `<figure>`: without a caption it adds nothing over the valid `<p><img alt></p>`. Intrinsic `width`/`height` attributes stay (Astro emits them), so the float box is reserved and nothing shifts on load.
- Alt texts stay as delivered (names are sufficient when the prose introduces the person, per the WAI alt decision tree).

### Accessibility research summary (2026-12-20)

- Floats are accessible: DOM order is the reading order for screen readers; floats reposition visually only (MDN reading order, WCAG G57 whose own example floats; 1.3.2 is failed only when CSS reordering changes meaning).
- Measure: 45–75 characters ideal (Bringhurst via web.dev/USWDS), WCAG 1.4.8 advisory max 80; float width chosen from that math.
- `shape-margin` is irrelevant for rectangular floats; skip it.
- Desktop-only floats are zoom-safe: 1.4.10 reflow at 320px is satisfied because the media query turns floats off when the effective viewport drops below 48rem.

### Images

- `_bilder/ueber-uns-nerds-in-shirts.jpg` (1200×1600), `_bilder/roland-golla-klein.jpg` (800×533) and `_bilder/benjamin-klein-linkedin.jpeg` (400×400) are copied unchanged; all are real JPEGs (checked with `file`). No 1200×630 conversion: these are body images at their natural ratio, not header images.
- Below `md`: images stack, centered, capped at `min(100%, 30rem)`. From `md`: they float left with the text wrapping around them (see "Images (desktop layout)" above).
- Alt texts for the portraits are the names only ("Benjamin Klein", "Roland Golla"); the model building this change cannot view images, so it cannot describe more. Roland checks them in the review.

### H1 and prose styling

- The body starts with `# Wir sind …`, so the page H1 comes from the body. `.news-prose h1` gets the same type style as `.news-title`. No duplicate H1 in the route.
- Styling stays inside existing patterns: `.news-prose` rules in `@layer components` for the Markdown body, `.workshop-table*` classes for the table (generated HTML string, defined with `@apply`). No new named classes beyond the table family.

### Navigation

- `SiteHeader` gets the item "Über uns" (`/ueber-uns/`, `current: 'ueber-uns'`), the footer in `Layout.astro` a matching link next to "Glossar".
