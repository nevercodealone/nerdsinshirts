# nerdsinshirts.de

The German public site of Benjamin Klein and Roland Golla: Agentic Coding News, the glossary and the workshop offers. This glossary fixes the language used in `.docs/`, the OpenSpec changes and code comments.

## Language

**Authored Markdown**:
A Markdown body written by Roland in Obsidian (an article, a glossary term or a **Prose page**). It cannot carry classes, so its styling lives in named CSS.
_Avoid_: content file, copy file

**Generated HTML**:
HTML the site builds itself as strings and injects into a page (the **Workshop Block**, the workshop table). It carries short class names defined with Tailwind `@apply`, and it is content, not advertising.
_Avoid_: template output, ad HTML

**Workshop Block**:
The block that presents one workshop, rendered from **Workshop facts** on article and glossary pages.
_Avoid_: workshop ad, workshop banner

**Workshop facts**:
The canonical description of the two NCA workshops (title, trainer, format, learning goals). One source; everything that shows them renders from it.
_Avoid_: workshop data, workshop copy

**Prose page**:
A page whose visible content is **Authored Markdown**, like Über uns. It renders like an article but has no publication machinery: no feed, no FAQ, no sources.
_Avoid_: text page, static page
