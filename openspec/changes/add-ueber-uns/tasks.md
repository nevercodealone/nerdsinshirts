# Tasks

- [x] Verify delivery: real image formats (`file`), comment survival through Sätteri, `entry.rendered.html` at render time
- [x] Roland decides: portraits at person sections, workshop table from `workshops.ts` (2026-12-20)
- [x] Schema: collection `prosePages` in `src/content.config.ts`
- [x] Content: `src/content/prose-pages/ueber-uns.md` with marker, portraits and `_bilder/` images
- [x] `src/lib/workshop-table.ts` with `workshopTableHtml` and the Sätteri plugin
- [x] Route `src/pages/ueber-uns.astro`
- [x] Navigation: `SiteHeader` item and footer link
- [x] CSS: `.news-prose h1`, capped prose images
- [x] Desktop image layout (Roland, 2026-12-20): float left with text wrap, not two columns; group photo moved above the intro; `h2` clears floats
- [x] Accessibility research for the float pattern (WCAG G57, 1.3.2, 1.4.8, 1.4.10, WAI alt decision tree)
- [x] Workshop table classes rewritten with `@apply` + token breakpoints (Roland, 2026-12-20: classes with Tailwind for nicer HTML)
- [x] Docs in `.docs/` (styling conventions, prose images, breakpoints)
- [x] GLOSSARY.md with the first terms (authored Markdown, generated HTML, workshop facts, prose page)
- [x] Checks: `npm run check` and `npm run build`
- [x] Screenshots at 390px and 1440px, no horizontal scroll
- [ ] Roland reviews diff and screenshots (medium risk: schema, component; Layout.astro touched)
- [ ] og image from the group photo (not in version 1)
- [ ] Glossary link support for prose pages (not in version 1)
