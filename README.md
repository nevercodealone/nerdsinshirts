# Nerds in Shirts

Webseite von Benjamin Klein und Roland Golla: [nerdsinshirts.de](https://nerdsinshirts.de)

Wir geben NCA KI Workshops:

- [für Developer](https://nevercodealone.de/de/vibe-coding-training/nca-ki-workshop-developer) mit Benjamin
- [für alle Abteilungen](https://nevercodealone.de/de/vibe-coding-training/nca-ki-workshop-alle-abteilungen) mit Roland

## Content Intake Skill

Der OpenCode Skill in [`.opencode/skill/content-intake/`](.opencode/skill/content-intake/SKILL.md) holt gelieferte Artikel, Glossarbegriffe und Headerbilder aus `~/Downloads` ins Repo. OpenCode lädt ihn automatisch, es gibt nichts zu installieren.

Auslösen, indem du sagst, was angekommen ist, zum Beispiel:

- „Neuer Artikel und Bild im Downloads Ordner.“
- „Nimm den Glossarbegriff aus Downloads auf.“
- „Intake the article from Downloads.“

Der Skill nimmt die neueste gelieferte Version, lässt den Text unverändert, prüft die Frontmatter gegen `src/content.config.ts`, wandelt das Headerbild in ein 1200×630 JPEG, prüft verlinkte Glossarbegriffe und lässt `npm run check`, `npm run build` und den 390px Check laufen. Committet wird nur auf Ansage. Regeln: [Artikel](.docs/agentic-coding-news.md#intake-from-downloads), [Glossar](.docs/glossar.md).