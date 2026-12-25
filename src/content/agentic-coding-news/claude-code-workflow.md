---
title: "So nutze ich Claude Code heute, von Boris Cherny"
description: "Boris Cherny, Erfinder von Claude Code, zeigt in zwölf Tipps auf X, wie er heute arbeitet. Mit Projects, Cloud, Auto Modus und einem verify Skill."
pubDate: 2026-12-25
author: roland-golla
tags:
  - Agentic Coding
  - Claude Code
  - Projects
  - Auto Modus
  - Verifikation
  - Boris Cherny
workshop: developer
image: ./_bilder/claude-code-workflow-header.jpg
imageAlt: "Grüne Comicszene bei Tag am Hockenheimring, Rennwagen in der Kurve, ein Roboter schwenkt die Zielflagge, Titel Auto Modus"
tldr: "Boris Cherny arbeitet fast nur noch in Projects, in der Cloud und im Auto Modus. Claude prüft seine Arbeit selbst und bekommt den Kontext des Teams. Sein letzter Tipp lautet, Claude größere Aufgaben zu geben."
quoteText: "Your results will be way better if Claude can verify its work."
quoteAuthor: "Boris Cherny"
quoteRole: "Erfinder von Claude Code bei Anthropic"
quoteUrl: "https://x.com/bcherny/status/2135821789733499201"
faq:
  - question: "Worum geht es im Thread von Boris Cherny?"
    answer: "Um zwölf Tipps, wie er Claude Code heute nutzt. Vor einem Jahr hat er noch anders gearbeitet."
  - question: "Was macht Cherny mit Projects in Claude Code?"
    answer: "Er gibt ihnen große Aufgaben. Claude steuert dafür Subagents und meldet sich, wenn es Hilfe braucht. Ein Project legst du im Code Tab der Claude Desktop App an."
  - question: "Wie funktioniert der Auto Modus?"
    answer: "Ein zweiter Claude entscheidet, ob ein Tool Aufruf erlaubt wird. Blockiert er etwas zu Unrecht, korrigierst du das mit /permissions."
  - question: "Was ist ein verify Skill?"
    answer: "Ein Skill mit Anweisungen, wie Claude seine Arbeit prüft. Er liegt im passenden Ordner .claude/skills/."
  - question: "Wofür nutzt Cherny Routinen?"
    answer: "Für Wartung nach Zeitplan. Eine Routine startest du, indem du Claude oder Tag darum bittest."
sources:
  - title: "Boris Cherny auf X, Thread zu seinem Umgang mit Claude Code"
    url: "https://x.com/bcherny/status/2135821781680509089"
  - title: "How the Claude Code team does code review, claude.dev Blog"
    url: "https://claude.dev/blog/solving-code-review-at-anthropic/"
  - title: "Code Review, Produktseite von Claude"
    url: "https://claude.com/de/product/code-review"
---

Hier fassen wir den X Thread von Boris Cherny, dem Erfinder von Claude Code, auf Deutsch zusammen. In zwölf Tipps zeigt er, wie er Claude Code heute für Agentic Coding nutzt. Vor einem Jahr hat er noch anders gearbeitet. Hinter jedem Tipp steht der Link zum Originalpost.

## So arbeitet Boris Cherny, Erfinder von Claude Code, heute

95 Prozent seiner Arbeit macht Cherny in Projects, die übrigen 5 Prozent mit Tag in Slack ([Tipp 1](https://x.com/bcherny/status/2135821783450460597)). Früher sprang er zwischen vielen Terminal Tabs mit mehreren Checkouts desselben Repos hin und her. Heute arbeitet er an einigen Projects gleichzeitig und gibt ihnen große Aufgaben. Claude steuert dafür Subagents und meldet sich, wenn es Hilfe braucht. Die CLI nutzt er kaum noch. Ein Project legst du im Code Tab der Claude Desktop App an.

Seit etwa einem halben Jahr läuft bei ihm alles in der Cloud ([Tipp 2](https://x.com/bcherny/status/2135821785723757018)). Lokal musste der Laptop offen bleiben, Checkouts und Worktrees wollten gepflegt werden, und zu viele parallele Prozesse brachten den Rechner zum Absturz. In der Cloud arbeitet Claude Stunden, Tage und Wochen ohne Aufsicht. Lokale Sessions nimmt er nur noch für Aufgaben am eigenen Rechner.

Freigaben erledigt der Auto Modus ([Tipp 3](https://x.com/bcherny/status/2135821787854422273)). Ein zweiter Claude entscheidet, ob ein Tool Aufruf erlaubt wird. Der Auto Modus ist in allen Tarifen standardmäßig enthalten. Blockiert er etwas zu Unrecht, erlaubst du es mit /permissions einmalig oder dauerhaft.

| Thema | Früher | Heute |
|---|---|---|
| Arbeitsplatz | viele Terminal Tabs mit mehreren Checkouts | Projects, dazu Tag in Slack |
| Ort | lokal auf dem Laptop | in der Cloud |
| Freigaben | jeden Befehl von Hand bestätigen | Auto Modus |
| Prompts | jeden Schritt vorgeben | das Ziel nennen |
| Aufgaben | kleine Aufgaben | die größere Version verlangen |

## Claude prüft seine Arbeit selbst

![Helles Terminalfenster zeigt die Datei SKILL.md eines verify Skills für die Claude Code CLI mit drei Schritten: bauen, Randfälle testen, Ergebnis berichten](./_bilder/claude-code-workflow-tipp-4.jpg)

Diesen Tipp nennt Cherny den einen, der heute so wichtig ist wie vor einem Jahr ([Tipp 4](https://x.com/bcherny/status/2135821789733499201)). Claude braucht einen Weg, seine Arbeit von Anfang bis Ende zu testen, etwa über den iOS Simulator, die Chrome Erweiterung oder einen Docker Container. Dafür legst du einen Skill namens verify im passenden Ordner .claude/skills/ an.

Code Reviews, Stewarding und PR Freigaben übernimmt bei Anthropic meist Claude ([Tipp 9](https://x.com/bcherny/status/2135821799330050445)). Stewarding heißt, Tests und Builds zu reparieren und Review Kommentare zu lösen, bis ein PR gemergt werden kann. Laut Cherny sinkt so die Last für Menschen, und die Qualität steigt, weil Claude gründlicher prüft. In einer Session startest du ein Review mit /code-review medium. Er selbst lässt alle Reviews in CI laufen. Mehr dazu steht im [Blogbeitrag des Claude Code Teams](https://claude.dev/blog/solving-code-review-at-anthropic/) und auf der [Produktseite zu Code Review](https://claude.com/de/product/code-review).

## Claude bekommt denselben Kontext wie das Team

Trifft Claude eine falsche Entscheidung, fragt Cherny, welcher Kontext gefehlt hat ([Tipp 7](https://x.com/bcherny/status/2135821795576156378)). Über MCP hat Claude bei ihm in jeder Session Zugriff auf GitHub, Datadog, Slack, BigQuery, Google Docs und einige weitere Tools. Die MCPs richtest du in den [Einstellungen von Claude Code](https://claude.ai/code#settings/plugins/yours) ein.

Prinzipien legt er ins Repo, in docs/PRODUCT.md, docs/DESIGN.md und docs/SECURITY.md ([Tipp 8](https://x.com/bcherny/status/2135821797371326959)). Ohne Threat Model nimmt Claude das Schlimmste an und arbeitet zu vorsichtig.

Neuen Code lässt er sich von Claude mit Erklärvideos und interaktiven Artifacts zeigen ([Tipp 11](https://x.com/bcherny/status/2135821803000156538)). Er hängt sie an Code Reviews und bespricht damit technische Entwürfe mit Kollegen. Ein [Beispiel aus einem seiner Open Source Repos](https://claude.ai/code/cshk_01VZTty5FLrbx8apND1fHQ1ZV71VoPrsZAZu2qhLPSMsGz) hat er verlinkt.

## Ziele nennen und größer fragen

Ältere Modelle brauchten genaue Schritte. Heute reicht ein Prompt wie an einen Kollegen ([Tipp 6](https://x.com/bcherny/status/2135821793848156191)). Cherny zeigt das an wackligen Tests. Der schlechte Prompt schreibt jeden Schritt vor. Der gute sagt nur, was erreicht werden soll, woher die Daten kommen und dass es jede Woche laufen soll.

Wartung gibt er an Routinen ab, die nach Zeitplan laufen ([Tipp 5](https://x.com/bcherny/status/2135821792099041602)). Dazu gehören toten Code löschen, die App per Fuzzing auf Abstürze testen, wacklige Tests reparieren, CI beschleunigen und die Doku aktuell halten. Beim Optimieren gibt er messbare Ziele vor, etwa eine CI Zeit unter fünf Minuten im 90. Perzentil ([Tipp 10](https://x.com/bcherny/status/2135821801209184764)).

Den letzten Tipp machen nach seiner Beobachtung die meisten falsch ([Tipp 12](https://x.com/bcherny/status/2135821804933611812)). Viele nutzen Claude noch wie am Anfang, obwohl alle paar Monate ein stärkeres Modell kommt. Frag nach der größeren Version. Lass alle Tests reparieren statt eines Tests. Lass das ganze System bauen statt eines Teils, und bleib bei wichtigen Architekturentscheidungen eingebunden. Klappt es noch nicht, probier es in ein oder zwei Monaten wieder.

## Fazit

Cherny arbeitet in Projects, in der Cloud und im Auto Modus. Claude prüft die eigene Arbeit, bekommt den Kontext des Teams und immer größere Aufgaben. Den ganzen Thread mit allen Beispielen und Prompts findest du auf X.

Wir verfolgen solche Beiträge laufend. Was wir lesen, testen wir zuerst in eigenen Side Projects. Was sich bewährt, bringen wir in Kundenprojekte und in unsere Workshops. Wie du Claude Wege zum Prüfen baust, zeigt Benjamin Klein im [NCA KI Workshop für Developer](https://nerdsinshirts.de/#workshops).
