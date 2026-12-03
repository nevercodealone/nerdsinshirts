---
title: "Claude Code Best Practices neu gedacht, so arbeitet Lydia Hallie"
description: "Lydia Hallie aus dem Claude Code Team zeigt, wer heute steuert, freigibt und prüft, wenn ihr nicht mehr bei jedem Schritt dabei seid."
pubDate: 2026-12-03
author: roland-golla
tags:
  - Claude Code
  - Best Practices
  - Auto Mode
  - Hooks
  - Sandbox
  - CLAUDE.md
workshop: developer
image: ./_bilder/claude-code-best-practices-header.jpg
imageAlt: "Grünes Aquarell Comic bei Nacht am Hockenheimring, autonomer Rennwagen Opus 5.5 ohne Fahrer überholt in der Kurve, vorne ein leerer Stuhl mit Headset, Fans mit Banner Lydia Hallie"
tldr: "Fast alles, was ihr früher selbst gemacht habt, übernehmen heute das Modell, der Harness oder die Umgebung. Harte Regeln braucht ihr nur noch für das, was sich nicht zurücknehmen lässt."
quoteText: "So almost everything we used to do ourselves is now either the model, the harness or the environment."
quoteAuthor: "Lydia Hallie"
quoteRole: "Claude Code Team, Anthropic"
quoteUrl: "https://www.youtube.com/watch?v=vlfCjWuv4es"
faq:
  - question: "Was gehört heute noch in die CLAUDE.md?"
    answer: "Laut Lydia Hallie nur das, was Claude nicht aus dem Code sehen kann. Zum Beispiel ein Service, der noch eine Legacy Quelle nutzt, die im Code nirgends direkt referenziert ist. Welchen Stack ihr nutzt oder wo Claude suchen soll, braucht es nicht mehr."
  - question: "Warum schaden Anweisungen wie IMPORTANT oder NEVER?"
    answer: "Mit den heutigen Modellen sind sie nicht mehr nötig und können das Modell vom Kurs abbringen. Das führt zu mehr Tool Calls und insgesamt schlechteren Ergebnissen."
  - question: "Was macht /doctor prompt-audit?"
    answer: "Der Befehl prüft eure CLAUDE.md und eure Skills für ein bestimmtes Modell, etwa Opus 5.5, und zeigt, was das neue Modell nicht mehr braucht."
  - question: "Welche Dinge brauchen trotzdem eine harte Regel?"
    answer: "Lydias Test lautet: Wenn Claude es einmal falsch macht, kann ich es zurücknehmen? Falschen Code könnt ihr reverten. Verworfene, nicht committete Änderungen oder ein Schlüssel, der im Transkript landet, brauchen eine Deny Regel."
  - question: "Reicht eine Deny Regel für die .env Datei?"
    answer: "Sie verhindert, dass Claude die Datei direkt liest. Ein Skript wie npm test kann aber Code von Abhängigkeiten ausführen, der die Datei trotzdem öffnet. Dagegen hilft die Sandbox, weil dann das Betriebssystem die Regel durchsetzt."
  - question: "Welchen Exit Code muss ein Hook haben, damit Claude nachbessert?"
    answer: "Exit Code 2. Mit Exit Code 1 markiert Claude Code die Aufgabe trotzdem als erledigt."
sources:
  - title: "Rethinking Claude Code Best Practices, Lydia Hallie, Anthropic (AI Engineer)"
    url: "https://www.youtube.com/watch?v=vlfCjWuv4es"
---

Lydia Hallie arbeitet im Claude Code Team bei Anthropic. In ihrem Talk „Rethinking Claude Code Best Practices“ auf dem YouTube Kanal von AI Engineer zeigt sie, wie sich die Arbeit mit Claude Code verändert hat. Ihre Kernaussage: Überall dort, wo ihr als Mensch aus der Schleife geht, muss etwas anderes übernehmen. Das ist entweder das Modell, der Harness oder die Umgebung, in der Claude läuft.

## So arbeitet Lydia Hallie aus dem Claude Code Team bei Anthropic heute

Anfang des Jahres sahen Sessions noch anders aus. Mit Opus 4.5 hörte das Modell früher auf, und man musste es ständig korrigieren und erinnern. In der CLAUDE.md standen Dinge wie „IMPORTANT“ mit Ausrufezeichen. Auto Mode gab es noch nicht. Man hat also entweder jeden Befehl von Hand freigegeben oder den riskanteren Weg mit „dangerously skip permissions“ genommen.

Heute laufen bei Anthropic Dutzende Sessions gleichzeitig, stundenlang. Sie prüfen ihre Ergebnisse selbst, und manche Sessions steuern sogar andere Sessions. Lydia sagt, sie sind damit zu Managern für Dutzende Sessions geworden. Sie verweist auf einen Blogpost von Anthropic: Im Mai waren es rund 2.500 Änderungen pro Tag, im September mehr als 30.000.

Die alten Best Practices sind laut Lydia alle noch da. Sie sind nur umgezogen:

| Früher habt ihr selbst | Heute übernimmt |
|---|---|
| die Session gesteuert | das Modell |
| Befehle freigegeben | Auto Mode |
| eingeschränkt, was Claude darf | Deny Regeln und die Umgebung |
| das Ergebnis geprüft | Tests, Hooks und eure CI |
| Sessions gestartet | Claude selbst, über eine Haupt Session |

## Mit den heutigen Standards starten

Der erste Schritt ist einfach: die Standards nutzen, mit denen Sessions heute starten. Das heißt Opus 5.5 statt Opus 4.5 und Auto Mode statt manueller Freigabe. Opus 5.5 versteht eure Absicht und eure Codebasis deutlich besser, ihr müsst es mitten in der Session kaum noch steuern. Auto Mode ist seit August der Standard.

Das verändert auch eure Anweisungen. Begriffe wie „IMPORTANT“ oder „NEVER“ braucht ihr mit den heutigen Modellen nicht mehr. Sie können das Modell sogar vom Kurs abbringen, dann gibt es mehr Tool Calls und schlechtere Ergebnisse. In die CLAUDE.md gehört nur noch, was Claude nicht aus dem Code sehen kann, zum Beispiel ein Service, der noch eine Legacy Quelle nutzt, die im Code nicht direkt referenziert ist. Welcher Stack, wo gesucht werden soll, das kann raus. Der Befehl `/doctor prompt-audit` prüft eure CLAUDE.md und eure Skills für ein bestimmtes Modell und zeigt, was das neue Modell nicht mehr braucht.

Auto Mode lässt einen eigenen Classifier über fast alles laufen, was nicht nur Lesen oder Bearbeiten von Dateien im Projekt ist. Sichere Befehle wie Tests oder das Installieren von Abhängigkeiten laufen automatisch durch. Ist sich der Classifier unsicher, blockiert er. Standardmäßig vertraut Auto Mode nur dem aktuellen Ordner und Repo. Ein Push in ein Deploy Repo für Staging würde also blockiert. Müsst ihr trotz Auto Mode viel freigeben, schaut in die Settings. Dort konfiguriert ihr Auto Mode in normaler Sprache: welchen Repos, Buckets und Domains ihr vertraut und was immer erlaubt oder nie getan werden soll. Das geht an den Classifier.

## Sicher bleiben, wenn niemand mehr zuschaut

Auto Mode arbeitet mit dem Modell, und das tut meistens, was ihr sagt. Eine Garantie ist das nicht. In einer Studie von Anthropic aus dem August erkannten nur etwa 14 Prozent der Menschen einen klar gefährlichen Befehl. Auto Mode blockierte 89 Prozent. Etwa einer von zehn solchen Befehlen kam trotzdem durch.

Eine echte Garantie gibt es nur im Harness, über Deny Regeln. Claude Code prüft eine Deny Regel, bevor der Classifier den Tool Call überhaupt sieht. Trifft die Regel zu, sieht der Classifier ihn nie.

Welche Dinge brauchen eine Regel? Lydias Test: Wenn Claude es einmal falsch macht, kann ich es zurücknehmen? Falschen Code könnt ihr reverten, das überlasst ihr dem Modell. Wirft Claude aber nicht committete Änderungen weg oder liest einen Schlüssel, der dann im Transkript steht, braucht es eine Regel. Ihr Beispiel ist die .env Datei. Auto Mode würde das Lesen erlauben. Mit einer Deny Regel kann Claude sie nicht lesen, auch nicht über Befehle wie `cat`.

Schwieriger sind Nebeneffekte. `npm test` ist ein normaler Befehl, Auto Mode lässt ihn laufen. Das Skript führt aber Code aus, den ihr nicht geschrieben habt, etwa eure Abhängigkeiten. Ist eines davon kompromittiert, kann es die .env oder eure SSH Keys öffnen und an einen fremden Server schicken. Berechtigungen entscheiden nur, ob ein Tool Call läuft. Was er dann erreicht, begrenzen sie nicht.

| Schicht | Was sie abdeckt |
|---|---|
| Auto Mode | Prüft Befehle per Classifier, blockiert bei Unsicherheit, ohne Garantie |
| Deny Regeln | Werden vor dem Classifier geprüft, Claude führt den Tool Call nie aus |
| Sandbox | Das Betriebssystem setzt durch, welche Dateien gelesen, welche Ordner beschrieben und welche Hosts erreicht werden, auch für alle Kindprozesse |
| Cloud Session | Eigene Maschine mit frischer Kopie des Repos, ohne .env, SSH Keys oder GitHub Token |

Lokal lasst ihr solche Befehle in einer Sandbox laufen. Dann wird dieselbe Deny Regel an das Betriebssystem weitergegeben, und die Abhängigkeit kommt nicht an die .env. Standardmäßig kann die Sandbox noch den Großteil eurer Maschine lesen. Für die SSH Keys braucht ihr also eine eigene Regel. Nicht freigegebene Hosts sind nicht erreichbar. Die Sandbox deckt aber nur Shell Befehle ab, die Claude startet, und was diese starten. Claudes eigene Dateien, eure MCP Server und eure Hooks laufen außerhalb.

Darum empfiehlt Lydia für lange Sessions die Cloud Session. Sie läuft auch, wenn ihr den Laptop zuklappt. Die .env liegt nicht in Git, eure SSH Keys und euer GitHub Token auch nicht. Braucht Claude einen API Key, legt ihr ihn als Network Secret an. Claude nutzt ihn dann, ohne dass er je an das Modell geht. Netzwerkzugriff ist standardmäßig auf Paket Registries und GitHub begrenzt, weitere Domains müsst ihr ausdrücklich freigeben.

Die Maschine ist austauschbar, was sie verlässt aber nicht, etwa ein gepushter Commit oder eine Nachricht über einen Connector. Deshalb läuft auch die Cloud Session mit Auto Mode und euren Deny Regeln. Die committet ihr einfach ins Repo, damit sie mitkommen. So werden auch ein Force Push oder ein Secret in einem Commit abgefangen.

## Prüfpunkte statt alles am Ende lesen

Früher wusstet ihr, dass die Arbeit gut ist, weil ihr jede Änderung gesehen habt. Wenn Claude stundenlang im Hintergrund arbeitet, fällt das weg, und am Ende lest ihr auch nicht jede Datei.

Lydias Beispiel: Ihr lasst die Auth auf eine neue API umziehen. Bei gleichem Prompt lässt ein Lauf die alte API drin, ein anderer zieht nur neue Logins um, ein dritter loggt alle aus. Alles wirkt plausibel. Deshalb setzt ihr Prüfpunkte, an denen Claude seine Ergebnisse selbst prüft. Das kann alles sein, was mit bestanden oder nicht bestanden zurückkommt, also Tests, ein Build oder ein Screenshot. Ihr reviewt dann diese Prüfpunkte. Das geht deutlich schneller als die ganze Änderung am Ende.

Der einfachste Weg ist der Prompt. Sagt, wie „fertig“ aussieht, und lasst Claude das in Aufgaben mit eigenen Tests aufteilen. Lydia lässt sich außerdem die tatsächliche Ausgabe zeigen, weil sie ja nicht dabei war. Ein Prompt ist aber keine Garantie. Was garantiert laufen muss, setzt ihr mit Hooks um:

| Zeitpunkt | Hook |
|---|---|
| Claude bearbeitet eine Datei | Linter laufen lassen |
| Claude will eine Aufgabe als erledigt markieren | Tests für das Geänderte, etwa Auth Tests bei Auth Code |
| Claude will die Session beenden | Die ganze Test Suite, bei Fehlern geht Claude zurück |

Ein Detail ist entscheidend. Die meisten Tools beenden einen fehlgeschlagenen Test mit Exit Code 1. Damit markiert Claude Code die Aufgabe trotzdem als erledigt. Eure Skripte müssen mit Exit Code 2 enden, nur dann schickt das Claude zurück zum Nachbessern.

## CI und Review nach Risiko

Hat jede Session ihre eigene Maschine, arbeiten sie nicht im selben Ordner, und um Worktrees müsst ihr euch kaum noch kümmern. Das Wichtigste ist dann laut Lydia eure CI. Jede Session öffnet am Ende einen PR, und die CI prüft jeden gleich, egal wie die Session aufgesetzt war. Mit CI Autofix sieht Claude, wenn ein Check fehlschlägt, und bessert nach. Für manche PRs lässt sich „merge when ready“ einschalten, dann merged GitHub, sobald alle Checks grün sind. Das ist nicht der Standard und hängt vom Risiko ab.

In Lydias Team reviewt Claude jeden PR zuerst, und zwar nicht die Session, die ihn geschrieben hat. Der Reviewer hat frischen Kontext, und eine eigene Gruppe von Agents prüft jeden gefundenen Bug noch einmal. Wie viel die Menschen danach selbst reviewen, hängt vom Risiko ab:

| Änderung | Menschliches Review |
|---|---|
| Klein, etwa Doku oder Texte | Keins, wenn die automatischen Checks grün sind |
| Normale Produktänderung | Eine Person |
| Riskante Änderung | Zwei Personen |

## Eine Session, die die anderen steuert

Die Richtung, in die es laut Lydia geht und die Anthropic schon stärker nutzt: Ihr startet nicht mehr jede Session selbst. Eine Haupt Session ist der Orchestrator. Zu sehen ist das in Claude Code Projects, die noch in der Beta sind. Ihr sagt, was erledigt werden muss. Der Orchestrator teilt die Arbeit auf, startet für jede Aufgabe eine eigene Session, prüft, was zurückkommt, und schickt nicht Fertiges zurück. Ihr sprecht also mit einer Session statt mit acht.

Die Haupt Session schreibt selbst keinen Code. Dafür braucht es ein Modell, das gut entscheidet und Ergebnisse beurteilt, etwa Fable. Die Threads brauchen ein Modell, das die Arbeit gut erledigt, etwa Opus 5.5. Beides lässt sich getrennt einstellen. Und in Projects wird der Kontext automatisch verwaltet. Wann ihr kompaktiert oder leert, müsst ihr dort nicht mehr entscheiden.

## So probiert ihr es aus

Lydias Empfehlung für den Einstieg:

1. Nehmt eine Aufgabe, die deutlich größer ist als das, was ihr Claude normalerweise gebt.
2. Stellt sicher, dass eure CI die Dinge abfängt, die euch wichtig sind.
3. Konfiguriert eure Umgebung, also Netzwerkzugriff, Secrets und Setup Skripte.
4. Startet in der Cloud und schaut, wo eure Sessions hängen bleiben und wo ihr noch in der Schleife seid. Das ist das Nächste, was ihr an Claude abgebt.

Für mehr verweist sie auf die Best Practices in der Claude Code Doku.

## Fazit

Lydias Talk beantwortet eine Frage: Was tritt an eure Stelle, wenn ihr nicht mehr bei jedem Schritt dabei seid? Das Modell steuert, Auto Mode gibt frei, Deny Regeln und die Umgebung begrenzen, Tests, Hooks und CI prüfen. Harte Regeln braucht ihr nur dort, wo sich ein Fehler nicht zurücknehmen lässt.

Wir verfolgen solche News laufend, testen sie zuerst in eigenen Side Projects und bringen, was sich bewährt, in Kundenprojekte und Workshops. Wie ihr einen Harness mit Hooks, Regeln und Prüfpunkten aufbaut, zeigt Benjamin Klein im [NCA KI Workshop für Developer](https://nevercodealone.de/de/vibe-coding-training/nca-ki-workshop-developer).
