# Spec Über uns Seite für nerdsinshirts.de

Stand: 20.12.2026, Version 1

## Ziel

Eine "Über uns" Seite unter `/ueber-uns/` stellt Benjamin Klein und Roland Golla vor, erklärt die beiden KI Workshops und nennt die Kontaktwege. Der Text kommt vollständig von Roland geliefert und wird nicht verändert, außer wo das Intake es verlangt.

## Regeln für den Inhalt

1. Der sichtbare Text ist Rolands Lieferung. Agenten schreiben oder formulieren keinen Text um.
2. Workshop Fakten stehen nur in `workshops.ts`. Die Tabelle im Abschnitt "Unsere KI Workshops für euer Team" rendert der Build aus `workshops.ts`, die Zelltexte sind die `learnings` daraus.
3. Bilder liegen unverändert in `_bilder/` und werden im Body mit normalem Markdown Bild Syntax referenziert. `astro:assets` optimiert sie. Kein 1200×630 Schnitt: Body Bilder behalten ihr natürliches Seitenverhältnis.
4. Es gibt keinen Entwurfsstatus. Eine Datei im Repo ist mit dem nächsten Deploy live.

## Collection `prosePages`

**Ablage:** `src/content/prose-pages/<slug>.md`
**URL:** eine Route pro Seite, zum Beispiel `/ueber-uns/`
**Glob:** `['*.md', '!_*.md']`, `_bilder/` wird nie ein Eintrag
**Bilder:** `src/content/prose-pages/_bilder/`

### Frontmatter

| Feld | Typ | Pflicht | Regel |
|---|---|---|---|
| title | string | ja | Meta Titel für `<title>`, og und twitter. Der sichtbare H1 steht im Body |
| description | string | ja | 80 bis 160 Zeichen, Meta Description |

Kein `pubDate`, kein `image`, kein `imageAlt`, kein `author`, kein `faq`, kein `sources`. Eine Prosa Seite ist kein Artikel und kein Glossar Eintrag.

## Route

| Route | Inhalt |
|---|---|
| `/ueber-uns/` | Die Seite aus `ueber-uns.md` |

Eine Route Datei pro Prosa Seite: `src/pages/<slug>.astro` lädt `getEntry('prosePages', '<slug>')` und wirft einen Fehler, wenn der Eintrag fehlt.

## Marker für die Workshop Tabelle

- Im Body steht an Stelle der gelieferten Tabelle die Zeile `<p data-workshops></p>`. Überschrift und Einleitungssatz davor bleiben Prosa.
- Das Sätteri Plugin `workshopTablePlugin` (`src/lib/workshop-table.ts`, registriert in `astro.config.mjs`) ersetzt das Element beim Markdown Processing durch die Tabelle aus `workshops.ts` — das gleiche Muster wie `workshopAdPlugin` für den Workshop Block.
- Die Seite rendert den Body mit `<Content />`, damit die Bilder optimiert bleiben. `entry.rendered.html` darf nie per `set:html` ausgegeben werden: die `__ASTRO_IMAGE_` Platzhalter löst nur `<Content />` auf, die relativen Bildpfade wären 404 (gefunden im ersten Build am 20.12.2026).
- Fehlt der Marker, rendert die Route die Tabelle nach dem Body. Die Tabelle fehlt nie.
- HTML Kommentare überleben Sätteri nicht (20.12.2026 geprüft), deshalb ist der Marker ein Element.

## Workshop Tabelle

`workshopTableHtml()` in `src/lib/workshop-table.ts`, eine Karte pro Workshop aus `workshops.ts`, mobil untereinander, ab 36rem zwei Spalten: verlinkter Titel, `Trainer: <trainer>`, `learnings` mit ✓. Kein `intro`, kein `format` (deckt der Einleitungssatz ab), keine `mtm` Parameter, keine Matomo Content Attribute, gleicher Tab wie alle Inhalts Links. Styles als `.workshop-table*` Klassen in `@layer components`, wie beim Workshop Block, weil der HTML String generiert wird.

## Navigation

**Hauptnavigation**, neue Reihenfolge:

1. Startseite → `/`
2. Agentic Coding News → `/agentic-coding-news/`
3. Glossar → `/glossar/`
4. **Über uns → `/ueber-uns/`** (neu)

**Footer:** Link "Über uns" neben Glossar und Impressum.

## Aufbau der Seite

| Bereich | Inhalt |
|---|---|
| Kopf | `SiteHeader` mit aktivem Punkt "Über uns" |
| Karte | `news-sheet`, Layout wie News und Glossar |
| Body | Rolands Text, H1 aus dem Body, Bilder aus `_bilder/`, Tabelle aus `workshops.ts` am Marker |
| Werbung | Keine. Kein Mini Ad, kein Workshop Block. Der Workshops Abschnitt ist redaktioneller Inhalt |

## Aussehen

- Gleiches Layout und Farben wie News und Glossar: Karte `news-sheet max-w-5xl`, Prosa in `.news-prose`.
- `.news-prose h1` erhält die Typo von `.news-title`, da der H1 im Body steht.
- Prosa Bilder: unter `md` gestapelt und zentriert, maximal `min(100%, 30rem)`. Ab `md` (48rem) fließt ein Bild allein in einem Absatz direkt nach H1 oder einer Abschnittsüberschrift links und der Text läuft um das Bild herum: Breite 33 Prozent, maximal 20rem, Abstand rechts 1.5rem, unten 1rem. Jede `h2` cleart die Floats, jeder Abschnitt beginnt unter dem vorherigen Bild.
- Das Gruppenfoto steht im Markdown direkt nach dem H1 (von Roland genehmigt, 20.12.2026), damit Einleitung und CTA um das Bild fließen. Floats umfließen nur nachfolgenden Text, das Bild muss vorher im DOM stehen. DOM Reihenfolge bleibt Lesereihenfolge (WCAG G57).
- Zeilenmaß neben dem Bild: etwa 610px, 65 bis 75 Zeichen — innerhalb der 45 bis 75 der Empfehlung und unter den 80 Zeichen von WCAG 1.4.8.
- Tabelle: zwei Karten, ab `sm` (40rem) zwei Spalten. Kurze Klassennamen im generierten HTML, Definitionen mit `@apply` Utilities und Tokens in `@layer components`.
- Kein `<figure>`: ohne Bildunterschrift fügt es über `<p><img alt></p>` nichts hinzu. Intrinsische `width`/`height` Attribute bleiben, das Float Layout steht vor dem Laden fest.

## SEO

- Meta Daten über `Layout.astro`: `title`, `description`, canonical, og und twitter mit `ogType: website`.
- Kein strukturiertes Markup in Version 1.
- Kein eigenes og Bild. Wie bei den Glossar Seiten das Standardseitenbild (Roland, 25.11.2026). Ein 1200×630 Schnitt des Gruppenfotos bräuchte eine zweite Datei.
- Die Seite erscheint automatisch in der Sitemap, nicht im RSS Feed.

## Bilder

| Datei | Format | Verwendung |
|---|---|---|
| `ueber-uns-nerds-in-shirts.jpg` | JPEG, 1200×1600 | Gruppenfoto nach der Einleitung |
| `benjamin-klein-linkedin.jpeg` | JPEG, 400×400 | Porträt am Anfang des Benjamin Abschnitts |
| `roland-golla-klein.jpg` | JPEG, 800×533 | Porträt am Anfang des Roland Abschnitts |

Alt Texte: Gruppenfoto von Roland geliefert. Porträt Alt Texte nur der Name; wer die Seite baut, prüft sie nicht visuell, Roland prüft sie in der Durchsicht.

## Offen, nicht in Version 1

- og Bild aus dem Gruppenfoto (1200×630)
- Glossar Links in Prosa Seiten (`CONTENT_DIRS` in `glossar-links.ts` erweitern)
- JSON-LD (Organization, AboutPage)
