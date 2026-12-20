# Styling

## Tokens

- All colors, fonts, type sizes, spacing and breakpoints are defined in `@theme` in `src/styles/global.css`. Use them as Tailwind utilities (`bg-surface-container`, `text-primary`, `font-label`, `gap-space-md`) or as CSS variables (`var(--color-primary)`).
- **No raw hex values in components.** Add a token first if one is missing.
- The site has a single dark theme. Don't add a light mode piecemeal.

## Fonts

| Role | Token | Font |
|---|---|---|
| Headlines | `font-headline`, `font-display` | Space Grotesk |
| Body | `font-body` | Plus Jakarta Sans |
| Labels, meta, code | `font-label` | JetBrains Mono |

Material Symbols icons are loaded in `Layout.astro`. In ads and anywhere the meaning matters, use text characters (✓, →) instead of icon ligatures, because the icon font can fail to load.

## Where styles go

- **Default: Tailwind utility classes in the markup.** All new styles go there, on block components and news pages alike. Example: the header images on the article page and overview.
- **Exception: named classes in `@layer components`** in `global.css`, only for HTML that cannot carry utility markup: the Markdown prose (`.news-*`) and HTML generated as strings in `src/lib` (`.workshop-block*`, `.workshop-table*`). The strings keep short class names so the HTML stays readable; their definitions are written with `@apply` utilities and design tokens. The existing `.news-*` classes stay; don't add new ones. Glossary links in prose are styled through the `a[data-glossar]` attribute, not a class.
- `@layer components` keeps utilities able to override component styles. Don't use `!important` (the only exception is the code block background over Shiki's inline style).
- Prose rules target direct children (`.news-prose > ul`, `.news-prose > :not(.workshop-block) a`) so they don't leak into the injected workshop block.

## Breakpoints

- One breakpoint system: the Tailwind tokens, `sm` 40rem, `md` 48rem, `lg` 64rem. New media queries use exactly these widths, in components or in `@layer components` CSS.
- The older `36rem` and `44rem` queries (mini ad, news sheet) stay until their component is next reworked; don't add new custom widths.

## Images in prose

- Markdown images render as `<p><img …></p>` with their intrinsic `width`/`height` attributes; Astro optimizes them. Below `md` they stack, centered, capped at `min(100%, 30rem)`.
- From `md`, an image-only paragraph directly after the H1 or a section heading floats left (`.news-prose h1 + p > img:only-child` in `global.css`), width 33% capped at 20rem, and the section text wraps around it. `.news-prose h2` clears the floats, so every section starts below the previous image. The measure stays at 65–75 characters (WCAG 1.4.8 caps it at 80).
- A page whose opening photo should wrap with the intro puts that image right after the H1 (see `ueber-uns.md`); DOM order is the reading order, floats only move the image visually (WCAG technique G57).
- No `<figure>`/`<figcaption>` for uncaptioned prose images; the paragraph is valid and the alt text names what matters. Alt text is brief and contextual: the name is enough when the prose already introduces the person (WAI alt decision tree).

## Behavior without JavaScript

- Interactive behavior is done in CSS where possible: `:has()` for state, `attr()` for content. Example: the glossary tooltip (`a[data-glossar]` in `global.css`).
- CSS anchor positioning (`position-area`, `position-try-fallbacks`) goes inside `@supports`, with a plain `position: absolute` rule as the fallback.
- Tailwind only generates classes it finds as literal strings in the source. Don't build class names from variables.

## Layout

- **Mobile first.** Write the phone layout first, then add `min-width` media queries.
- **390px must work**: `document.documentElement.scrollWidth === 390`. Long content (tables, code) scrolls inside its own box, never the page.
- **Page width:** the start page and the news pages share one width. The `SiteHeader` bar and the news card (`news-sheet max-w-5xl`) are both 64rem wide and centered. On phones the card is full width. No sidebars.
- Respect `prefers-reduced-motion`. The global rule in `global.css` already cuts animations, so don't override it.
- Hover effects are decoration. Only links and buttons get `cursor: pointer`.
