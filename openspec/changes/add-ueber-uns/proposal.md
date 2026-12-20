# Add Über uns page

## Why

Roland delivered an "Über uns" page (`ueber-uns.md` plus three images in `~/Downloads`). The site has no about page: visitors cannot find out who is behind Nerds in Shirts, what the two workshops cover, or how to get in touch. The delivery is prose, like articles and glossary terms, so it becomes the third prose content type.

## What changes

- New collection `prosePages` (`src/content/prose-pages/<slug>.md`): prose pages with `title` and `description` in the frontmatter, everything visible in the Markdown body.
- New route `/ueber-uns/` (`src/pages/ueber-uns.astro`) rendering the card layout shared with news and glossary.
- The workshop table is rendered from `src/data/workshops.ts` (single source), placed at a `<p data-workshops></p>` marker in the body. Fallback: after the body.
- Body images (group photo, two portraits) live in `src/content/prose-pages/_bilder/` and are referenced with standard Markdown image syntax, optimized by `astro:assets`.
- From `md`, images float left with the section text wrapping around them (magazine layout); below `md` they stack centered. The group photo sits right after the H1 so the intro wraps it. Widths keep the wrapped lines at 65–75 characters (WCAG-backed, researched 2026-12-20).
- Workshop table classes are defined with `@apply` utilities and Tailwind tokens; media queries use the token widths (sm 40rem, md 48rem).
- "Über uns" in the main navigation and the footer.
- No workshop ads on the page: the workshops section is editorial content, not an ad.
- No structured data and the default site og image in version 1.

The full spec is in [specs/ueber-uns/spec.md](specs/ueber-uns/spec.md).

## Differences from the spec

- **Workshop table from `workshops.ts`** (Roland, 2026-12-20) instead of the delivered table text. Golden rule "one source per thing": workshop facts live in `workshops.ts` only. The delivered cell text was a lightly reworded copy of the `learnings`.
- **Portraits at the person sections** (Roland, 2026-12-20). The delivered `ueber-uns.md` does not reference the two portraits; they are added at the start of the matching `##` sections.
- **HTML comments do not survive Sätteri**, verified on 2026-12-20, so the marker is a `<p data-workshops></p>` element, not a comment.
- **The Sätteri plugin injects the table, not the route.** Injecting `entry.rendered.html` with `set:html` leaves body images as unresolved `__ASTRO_IMAGE_` placeholders (only `<Content />` resolves them, found in the first build on 2026-12-20). `workshopTablePlugin` replaces the marker during Markdown processing, the proven `workshopAdPlugin` pattern.
- **No og image of its own.** Glossary pages set the precedent: default site image (Roland, 2026-11-25, for the glossary). A cropped 1200×630 version of the group photo would need a second file.
