---
title: "Ein KI natives Engineering Team führen, so macht es Fiona Fung"
description: "Fiona Fung leitet das Engineering von Claude Code und Claude Cowork und zeigt, welche Prozesse ihr Team mit Agentic Coding neu geschrieben hat."
pubDate: 2026-12-31
author: roland-golla
tags:
  - Agentic Coding
  - Claude Code
  - Teamprozesse
  - Code Review
  - Planung
workshop: alle-abteilungen
image: ./_bilder/ai-native-engineering-org-header.jpg
imageAlt: "Grüne Rennwagen stauen sich nachts am Hockenheimring vor einem schmalen Kontrolltor mit gelbem Roboter, dahinter leere Strecke"
tldr: "Code schreiben bremst das Claude Code Team kaum noch. Die Engpässe liegen jetzt bei Verifikation, Code Review und Sicherheit. Fiona Fung zeigt, wie ihr Team Planung, Wissenssuche, Review und Rollen neu aufgestellt hat."
quoteText: "But the bottlenecks didn’t go away when agentic coding took away the actual need to type code."
quoteAuthor: "Fiona Fung"
quoteRole: "Director of Engineering für Claude Code und Claude Cowork"
quoteUrl: "https://claude.com/resources/articles/running-an-ai-native-engineering-org"
faq:
  - question: "Wo liegen die Engpässe, wenn Agents den Code schreiben?"
    answer: "Laut Fiona Fung bei Verifikation, Code Review und Sicherheit. Code schreiben, Tests schreiben und Refactoring bremsen das Claude Code Team kaum noch."
  - question: "Was ist Just in Time Planung?"
    answer: "Statt langer Roadmaps plant das Team genau so viel wie nötig zum richtigen Zeitpunkt. Prototyp bauen, viele interne Nutzer draufsetzen und auf ihr Feedback reagieren. Design Docs weichen Diskussionen in PRs oder an Prototypen."
  - question: "Wen fragt man zuerst, wenn man Kontext zu Code braucht?"
    answer: "Claude. Weil alle PRs mit Claude entstehen, reicht die Frage nach der Person nicht mehr. Man klärt, was man wirklich wissen muss, fragt Claude und prüft dann, ob sich die Aufgabe automatisieren lässt."
  - question: "Wofür braucht es beim Code Review noch Menschen?"
    answer: "Für Fachwissen. Claude übernimmt Stil, Linting, Fehlersuche und Tests. Menschen prüfen bei Recht, Vertrauensgrenzen und sicherheitskritischem Code sowie bei Produktgespür und Geschmack. Diese Grenze muss man mit jedem besseren Modell neu bewerten."
  - question: "Welche Profile stellt Fiona Fung bevorzugt ein?"
    answer: "Kreative Builder mit Produktgespür und Engineers mit tiefer Systemerfahrung. Weniger Gewicht legt sie auf reinen Durchsatz, den übernehmen die Modelle."
  - question: "Woran erkennt man, dass neue Prozesse greifen?"
    answer: "An drei Kennzahlen: Die Einarbeitungszeit sinkt, die Durchlaufzeit von PRs sinkt und der Anteil an Commits mit Claude steigt. Durchsatz ist dabei kein Selbstzweck, entscheidend ist das Problem, das man lösen will."
sources:
  - title: "Running an AI-native engineering org, Fiona Fung (Claude by Anthropic)"
    url: "https://claude.com/resources/articles/running-an-ai-native-engineering-org"
---

Fiona Fung ist Director of Engineering für Claude Code und Claude Cowork bei Anthropic. Auf der Code w/ Claude SF 2026 hat sie gezeigt, wie sich Prozesse und Struktur ihres Teams verändert haben, seit Agentic Coding der Standard ist. Ihre Kernaussage: Code schreiben, Tests schreiben und Refactoring bremsen das Team kaum noch. Die Engpässe sind aber nicht verschwunden. An ihre Stelle sind Verifikation, Code Review und Sicherheit getreten.

Jahrelang war Engineering Zeit das Teure am Bauen von Software. Alle Prozesse rund um Planung und Auslieferung, erst Wasserfall, dann Agile, waren auf diese Kosten ausgelegt. Fiona hat Anfang der 2000er bei Visual Studio angefangen. Damals wurde Software auf CD ROMs mit festen Produktionsterminen ausgeliefert. Mit der Verteilung über das Internet kamen kontinuierliche Updates. Jetzt ändert sich die Arbeit wieder, diesmal bei der Zeit und den Menschen, die es braucht, um Software zu schreiben.

Alle können heute sehr schnell sehr viel Code erzeugen. Das wirft neue Fragen auf: Ist der Code korrekt? Wie wird er gewartet? Und eine Frage hört Fiona von anderen Engineering Leads besonders oft: Wie halten Menschen beim Code Review mit?

## Welche Prozesse bei Fiona Fung, Director of Engineering für Claude Code, leise aufhörten zu funktionieren

Prozesse werden eingeführt, um eine Lücke zu schließen. Fällt die Lücke weg, verschwinden die Prozesse selten von allein. Als das Claude Code Team Agentic Coding zum Standard machte, funktionierten viele bestehende Prozesse nicht mehr. Diese Regeln hat das Team neu geschrieben.

### Planung, Roadmaps werden Just in Time

Früher wurde viel vorausgeplant, weil Programmierzeit teuer war. Als Fiona ins Claude Code Team kam, schrieb das Team eine ziemlich gute Roadmap für sechs Monate. Durch Claude Code änderte sich so viel, dass sie im dritten Monat veraltet war.

Heute plant das Team nach dem Prinzip, das Fiona Just in Time Planung nennt, angelehnt an Just in Time Compiling: genau so viel wie nötig zum richtigen Zeitpunkt. Design Docs sind Diskussionen in PRs oder an Prototypen gewichen. Weil sich das Feld so schnell bewegt, gibt es wenige Produkt Reviews. Der Ablauf heißt: Prototyp bauen, viele interne Nutzer draufsetzen und auf ihr Feedback reagieren.

### Kontext sammeln, Claude fragen statt die Person

Früher war der erste Schritt zu einer Antwort, die Person zu finden, die den Code geschrieben hat. Weil heute alle PRs mit Claude entstehen, reicht die Frage „Wer hat das geändert?“ nicht mehr. Die neue Regel geht eine Ebene tiefer: Was musst du eigentlich wissen? Suchst du, wer eine Regression verursacht hat? Eine Expertin für eine Kundenfrage? Oder Kontext zu einer Entscheidung? Diese Frage stellt man Claude und prüft, ob Claude sie direkt beantworten kann, auch mit mehr Daten und Kontext.

Egal welche Frage es ist, im Claude Code Team kommt immer eine zweite dazu: Lässt sich das automatisieren? Ein Beispiel von Fiona: Claude fasst jeden Morgen die Kanäle mit Kundenfeedback zusammen. Früher war das ihr Ritual beim Kaffee, heute läuft es automatisch im Hintergrund.

### Code Review, vertrauen, aber prüfen

Das Team nutzt Code Review intensiv. Claude übernimmt Stil und Linting, Feedback Anfragen in PRs, findet und behebt Fehler vor dem Commit und ergänzt Tests. Menschen braucht es weiterhin dort, wo Fachwissen zählt.

Die neue Regel lautet: menschliches Review dort, wo es darauf ankommt. Bei rechtlichen Fragen will Fiona ihre Partnerin aus der Rechtsabteilung beim Thema Risikobereitschaft dabei haben. Bei Vertrauensgrenzen und sicherheitskritischem Code will sie die jeweiligen Fachleute. Produktmanager und Designer bringen Produktgespür und Geschmack ein.

Wichtig ist, das laufend neu zu bewerten. Das richtige Verhältnis aus Vertrauen und Prüfen ändert sich mit jedem besseren Modell. Wofür ihr heute Menschen braucht, kann beim nächsten Modell anders aussehen.

### Teamaufstellung, Rollen verschwimmen

Claude und KI haben die Rollen im Team verändert. Die PMs programmieren inzwischen viel. Menschen ohne klassischen Programmierhintergrund können mehr Engineering übernehmen, und Engineers kümmern sich um Inhalte und Design, also Arbeit, die früher nicht auf der technischen Seite lag.

Im Engineering Team von Claude Code setzt Fiona stark auf zwei Profile. Das eine sind kreative Builder mit Produktgespür, neugierig und mit Leidenschaft für Produkte, die Probleme lösen. Das andere sind Engineers mit tiefer Systemerfahrung. Als sie ins Team kam, fehlten genau solche Leute, und die brauchte es für Claude Code im Web, damit Claude überall laufen kann. Weniger Gewicht legt sie auf reinen Durchsatz. Den übernehmen die Modelle. Wichtiger ist die Frage, wo es weiterhin menschliches Fachwissen braucht.

| Bereich | Vorher | Nachher |
|---|---|---|
| Planung | Produkt Roadmaps für sechs Monate | Just in Time Planung: Prototyp bauen, interne Nutzer draufsetzen, auf Feedback reagieren |
| Kontext sammeln | Die Person finden, die den Code geschrieben hat, und sie fragen | Zuerst Claude fragen, dann prüfen, ob sich die Frage automatisieren lässt |
| Code Review | Menschen prüfen alles | Claude übernimmt Stil, Fehler und Tests, Menschen prüfen dort, wo Fachwissen zählt |
| Teamaufstellung | Feste Rollen: Engineers programmieren, PMs planen, Designer gestalten | Rollen verschwimmen: PMs bauen Prototypen, Engineers übernehmen Design und Kontext |

## So hat das Team die neuen Regeln eingeführt

Manche Regeln wurden als Teamprinzipien festgelegt, andere durften kleine Unterteams, die Pods, selbst herausfinden. Drei Prinzipien des Claude Code Kernteams sind nicht verhandelbar:

- **Das eigene Produkt konsequent selbst nutzen.** Alle im Claude Code Team, auch die Partner aus anderen Bereichen, arbeiten mit Claude Code und Claude Cowork. Das Team sucht ständig nach Wegen, wie Claude die Arbeit schneller und effizienter macht.
- **Das Team so flach wie möglich halten.** Jede Führungskraft fängt als Individual Contributor an, liefert selbst aus und lernt so, wie es ist, als Engineer bei Anthropic zu arbeiten. Für Claude Code und Claude Cowork gibt es eine gemeinsame Mission. Führungskräfte unterstützen die Pods, und das Team bleibt beweglich, damit Leute dorthin wechseln können, wo die Arbeit ist.
- **Prozesse ohne Zögern abschaffen, die nicht mehr funktionieren.** Das Team hinterfragt ständig, warum etwas so gemacht wird. Ergibt etwas keinen Sinn mehr, haben alle ausdrücklich die Erlaubnis, alte Prozesse infrage zu stellen und abzuschaffen.

Innerhalb dieser Regeln haben die Pods viel Freiheit. Sie entscheiden selbst, wie sie Claude für die Triage nutzen, wie sie Planungsrituale oder Standups gestalten und welche Abläufe sie zuerst mit Claude umbauen.

## Woran ihr erkennt, dass die neuen Prozesse greifen

Drei Kennzahlen empfiehlt Fiona allen Engineering Leads:

| Kennzahl | Richtung | Was Fiona dazu sagt |
|---|---|---|
| Einarbeitungszeit | sinkt | Engineers, Designer und PMs werden viel schneller wirksam als vor einem Jahr. Engineers liefern in ihrer ersten Woche echten Code aus |
| Durchlaufzeit von PRs | sinkt | Lohnt einen genauen Blick, weil sie zeigt, wo die Pipeline nicht mitwächst. Bei so viel mehr Code kommen Build Systeme und CI manchmal nicht hinterher |
| Commits mit Claude | steigt | Im Team entsteht standardmäßig jeder Commit mit Claude. In den letzten vier Monaten hat Fiona keinen Commit ohne Claude gesehen |

Zur dritten Kennzahl warnt sie: Durchsatz ist nicht gleich Erfolg. Er ist eine Kennzahl, die eigentliche Messgröße ist das Problem, das ihr lösen wollt. Richtig ausgerichtet hilft Durchsatz, Probleme schneller zu lösen.

## So fangt ihr an

Fionas wichtigster Rat: Nehmt euren lautesten Ablauf. Das kann der teuerste sein, der, vor dem ihr euch drückt, oder der, auf den sich im Team niemand freut. Fragt euch, ob er seinen Zweck noch erfüllt. Und wenn ja, ob ihr ihn automatisieren könnt.

Sie erzählt von einem Team, in dem es ein teures wöchentliches Review mit vielen Leuten im Besprechungsraum gab. Alle saßen am Laptop, außer wenn sie ihren Status melden mussten. Kopf hoch, Status sagen, Kopf wieder runter. Fiona stellte eine einfache Frage: Warum haben wir dieses Meeting eigentlich? Diese eine Frage reichte, damit alle merkten, dass es nicht nötig war. Das Meeting wurde abgesagt.

Ihre Frage an euch: Welchen Teil eurer Engineering Abläufe könntet ihr automatisieren oder ganz streichen?

## Fazit

Fiona Fung zeigt, dass Agentic Coding vor allem die Arbeit rund um den Code verändert: wie geplant wird, wen man fragt, wer was prüft und welche Profile ein Team braucht. Die neuen Engpässe sind Verifikation, Review und Sicherheit. Dazu kommt eine einfache Haltung: Alte Prozesse dürfen und sollen weg, wenn sie keinen Zweck mehr erfüllen.

Wir verfolgen solche News laufend, testen sie zuerst in eigenen Side Projects und bringen, was sich bewährt, in Kundenprojekte und Workshops. Wie ihr als Team Regeln festlegt, aus einer Aufgabe ein Tool macht und gemeinsam weitermacht, zeigt Roland Golla im [NCA KI Workshop für alle Abteilungen](https://nevercodealone.de/de/vibe-coding-training/nca-ki-workshop-alle-abteilungen).
