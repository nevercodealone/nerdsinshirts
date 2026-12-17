---
title: "Verifikation als Infrastruktur, so baut Lauren ihren Skill"
description: "Lauren (@poteto) arbeitet an Grok Bot und zeigt, wie ein Verifikations Skill aufgebaut ist, mit dem Agents ihre Arbeit selbst prüfen."
pubDate: 2026-12-17
author: roland-golla
tags:
  - Agentic Coding
  - Verifikation
  - Skills
  - Cloud Agents
  - Feature Map
workshop: developer
image: ./_bilder/verifikation-skill-header.jpg
imageAlt: "Grünes Aquarell Comic bei Nacht am Hockenheimring, Roboter Ingenieur am Laptop prüft per Telemetrie einen autonomen Rennwagen, drei grüne Häkchen, Streckenkarte, Fans mit Banner Lauren"
tldr: "Ein Verifikations Skill lässt den Agent seine eigene Arbeit prüfen, bis sie klappt. Lauren baut dafür ein kleines CLI für die App, eine Feature Map aller Funktionen und lässt Agents in der Cloud parallel laufen."
quoteText: "The harder your tech stack is to debug and control, the more difficult it will be to use agents productively."
quoteAuthor: "Lauren (@poteto)"
quoteRole: "arbeitet an Grok Bot bei SpaceX Super Intelligence"
quoteUrl: "https://x.com/poteto/status/2094457600259842065"
faq:
  - question: "Was bedeutet Verifikation bei Agents?"
    answer: "Laut Lauren heißt Verifikation, dass ein Agent seine eigene Arbeit prüfen kann. Er arbeitet weiter, bis die Aufgabe gelingt, und schließt die Schleife selbst, ohne dass ihr der Engpass seid."
  - question: "Warum ein CLI statt nur Markdown?"
    answer: "Ihr Prinzip heißt Build the Lever: Agents bekommen lieber Werkzeuge als nur Text. Ein kleines CLI zum Steuern und Debuggen der App spart Tokens, weil der Agent einen Befehl ausführt statt ein Wegwerfskript zu schreiben, und macht den Skill reproduzierbar und testbar."
  - question: "Was ist eine Feature Map?"
    answer: "Eine durchsuchbare Karte aller Features der App: was sie tun und wie man sie aus Sicht der Nutzer erreicht. Sie besteht aus Markdown Dateien, auf die der Skill verweist, und ist für Lauren eine Form von materialisiertem Gedächtnis."
  - question: "Warum Cloud Agents statt Worktrees?"
    answer: "Worktrees brauchen laut Lauren viel Speicher und Ressourcen auf dem eigenen Rechner. Cloud Agents laufen auf eigenen Maschinen, können Abhängigkeiten installieren, die App starten und Videos und Screenshots aufnehmen."
  - question: "Wie oft sollte der Skill gepflegt werden?"
    answer: "Lauren empfiehlt, die Pflege mindestens einmal am Tag laufen zu lassen. Den Skill und sein CLI soll man behandeln wie kritische Infrastruktur, bis hin zu einer eigenen Rufbereitschaft."
  - question: "Gilt das nur für Cursor und Grok Bot?"
    answer: "Ihre Beispiele und Befehle stammen aus pstack für Cursor und Grok Bot. Die Prinzipien dahinter, also ein steuerbares CLI, eine Feature Map und parallele Agents, beschreibt sie unabhängig vom Tool."
sources:
  - title: "The Complete Guide to pstack Pt. 1, Lauren (@poteto) auf X"
    url: "https://x.com/poteto/status/2094457600259842065"
  - title: "Beispiel für einen Verifikations Skill auf GitHub"
    url: "https://github.com/poteto/verification-skill-example"
---

Lauren, auf X als @poteto bekannt, arbeitet an Grok Bot bei SpaceX Super Intelligence. In ihrem Artikel „The Complete Guide to pstack Pt. 1“ zeigt sie, wie sie mit Agents arbeitet. pstack ist ihr persönliches Set an Skills für saubere Engineering Arbeit. Ihre Kernaussage: Der wichtigste Skill in eurem Werkzeugkasten ist ein guter Verifikations Skill. Sie behandelt ihn wie kritische Infrastruktur.

## So baut Lauren, die an Grok Bot bei SpaceX Super Intelligence arbeitet, ihre Verifikation

Verifikation heißt laut Lauren, dass ein Agent seine eigene Arbeit prüfen kann. Er arbeitet weiter, bis die Aufgabe gelingt, und schließt die Schleife selbst, ohne dass ihr der Engpass seid. Ein guter Verifikations Skill verstärkt nach ihren Worten die Arbeit des ganzen Teams, auch die von Leuten, die nicht programmieren.

Lauren nennt ihre eigenen Zahlen: Mit pstack bringt sie nach eigener Aussage rund 2.000 PRs im Monat in Produktion. Gut gemacht, schreibt sie, steigert ein Verifikations Skill die Leistung eines Teams um das 100 bis 1000 Fache. Sie hat die Verifikations Skills, die das Team für Grok Bot und Cursor nutzt, in einen Meta Skill gegossen. Der bringt eurem Agent bei, einen eigenen Skill für eure App zu bauen.

## Der Tech Stack entscheidet mit

Euer Agent sollte mit der App interagieren, sie debuggen und Performance Traces aufnehmen können, also alles, was ihr selbst beim Entwickeln nutzt. Bei Electron oder Web Apps helfen die Debugging Tools aus dem JavaScript Umfeld, etwa das Chrome DevTools Protocol. Bei iOS Apps ist es der Simulator. Fehlt eine solche Laufzeitumgebung, lasst ihr den Agent eigene Werkzeuge bauen.

Lauren geht noch weiter. Sie würde für gute Verifikation eigene Debug Tools bauen oder sogar einen anderen Tech Stack wählen. Ihre Begründung: Je schwerer euer Stack zu debuggen und zu steuern ist, desto schwerer wird es, produktiv mit Agents zu arbeiten.

## Build the Lever, ein CLI für den Agent

In pstack gibt es das Prinzip „Build the Lever“. Agents bekommen lieber Werkzeuge als nur Markdown. Für den Verifikations Skill heißt das: ein kleines CLI, das die App per Skript steuert und debuggt. Der Agent braucht so weniger Tokens, weil er einen Befehl ausführt, statt ein Wegwerfskript zu schreiben. Und der Skill wird reproduzierbar und testbar.

Lauren schlägt diese Befehlsgruppen vor:

| Gruppe | Beispiele aus ihrem Artikel |
|---|---|
| Inspection | info, snapshot, screenshot, components |
| Navigation | home, new-session, select-project, scroll |
| Interaction | send, click, type, press, feature-flag |
| Performance | trace, profile, record, perf-metrics, wait-settle |
| Streaming | console, network-log, network-summary |
| Health und Cleanup | doctor, cleanup, watch --restart |

Dazu gehört die Entwicklungsumgebung: eine Dev Datenbank mit Testdaten, Auth mit Testnutzern, API Aufrufe gegen Test oder Staging und ein einheitlicher Weg, die Umgebung zu installieren und zu starten. Ihr Rat ist, dieses CLI erst gut und fehlerfrei zu machen, bevor ihr Fortgeschritteneres angeht.

Für ein CLI, mit dem Agents gut arbeiten, nennt sie diese Eigenschaften:

- Die API lässt sich leicht kombinieren.
- Jeder Befehl mit möglicherweise zerstörerischen Nebenwirkungen hat eine Option `--dry-run`.
- Unterbefehle zeigen Funktionen schrittweise, statt alles auf einmal.
- Fehlermeldungen sind ausführlich und sagen dem Agent, was er stattdessen tun soll.
- Es gibt einen ausführlichen Hilfetext per `--help`.
- Die Ausgabe ist maschinenlesbar, zum Beispiel als JSON.

## Die Feature Map als Gedächtnis

Je größer eine App wird, desto mehr Führung brauchen Agents, um Features zu finden. Dafür hat Lauren die Feature Map entwickelt. Sie ist eine durchsuchbare Karte aller Features: was sie tun und wie man sie aus Sicht der Nutzer erreicht. Technisch sind es ein paar Markdown Dateien, auf die die SKILL.md des Verifikations Skills verweist. Eine README dient als Übersicht und verlinkt auf die Details zu jedem Feature.

In ihrem Beispiel hat jedes Feature diese Abschnitte:

| Abschnitt | Inhalt |
|---|---|
| Unterfeatures | Die einzelnen Teile, etwa Overlay, Navigation, Suche |
| So kommt man hin | Der Weg aus Sicht der Nutzer, mit Klicks und Tastenkürzeln |
| Steuerung per CLI | Die passenden Befehle für das CLI |
| Gotchas | Fallstricke, etwa Tabs, die nur für bestimmte Konten sichtbar sind |

Lauren nennt die Feature Map eine Form von „materialisiertem Gedächtnis“. Für sie ist die Codebasis selbst das beste Gedächtnis, weil Code die Entscheidungen des Teams abbildet. Die Feature Map ist nur eine kompaktere Form davon, die Tokens spart. Und weil sie als Markdown im Skill liegt, profitieren alle, die an der Codebasis arbeiten.

## Cloud Agents statt Worktrees

Wenn die Verifikation läuft, liegt es nahe, mehr Agents parallel zu starten. Der erste Gedanke sind Worktrees, also eigene Kopien des Repos für jeden Agent. Lauren rät davon ab. Worktrees brauchen viel Speicher und Ressourcen auf dem eigenen Rechner. Je nach Repo und Rechner seien damit vielleicht zehn Agents parallel möglich.

Ihr Weg sind Cloud Agents. Sie laufen auf eigener Infrastruktur, können Abhängigkeiten installieren, die App starten, Videos und Screenshots aufnehmen und die App bedienen wie echte Nutzer. Wer vorher in eine gute Entwicklungsumgebung investiert hat, kann sie laut Lauren ohne großen Aufwand einrichten.

## So setzt Lauren den Skill ein

Ihre Beispiele nutzen pstack mit Cursor und Grok Bot. Typische Einsätze aus ihrem Artikel:

| Einsatz | Was der Agent tut |
|---|---|
| Neues Feature | Baut das Feature, prüft es mit dem Verifikations Skill und liefert Video und Screenshots als Beweis |
| Performance | Nimmt erst einen Trace des aktuellen Stands auf, macht dann einen gezielten Fix und bestätigt den Gewinn mit vielen parallelen Agents |
| Meldungen von Nutzern | Nimmt Feedback etwa aus Slack und versucht automatisch, das Problem mit einem Cloud Agent nachzustellen |

Den Skill soll man laut Lauren mindestens einmal am Tag pflegen lassen, damit die Agents immer die aktuellen Details der App kennen. Sie empfiehlt, ihn wie kritische Infrastruktur zu behandeln, bis hin zu einer eigenen Rufbereitschaft. Ein Beispiel für einen solchen Skill hat sie auf GitHub veröffentlicht.

## Fazit

Laurens Artikel macht aus „der Agent soll seine Arbeit prüfen“ ein Bauprojekt: ein CLI, mit dem der Agent die App steuert, eine Feature Map, die ihm den Weg zeigt, und Cloud Agents für parallele Arbeit. Ihre Befehle stammen aus pstack für Cursor und Grok Bot. Die Prinzipien dahinter beschreibt sie unabhängig vom Tool.

Wir verfolgen solche News laufend, testen sie zuerst in eigenen Side Projects und bringen, was sich bewährt, in Kundenprojekte und Workshops. Wie ihr einen Harness mit Prüfpunkten aufbaut, zeigt Benjamin Klein im [NCA KI Workshop für Developer](https://nevercodealone.de/de/vibe-coding-training/nca-ki-workshop-developer).
