---
title: "Dein Ehrgeiz ist der Engpass deines Agenten"
description: "Addy Osmani von Anthropic sagt, die 10 bis 100 Mal größere Version deiner Ziele ist oft machbar. Bremsen tun Prüfen, Entscheiden und Streichen."
pubDate: 2026-12-09
author: roland-golla
tags:
  - Agentic Coding
  - Claude Code
  - Verifikation
  - Produktentwicklung
  - Addy Osmani
workshop: developer
image: ./_bilder/ehrgeiz-agent-engpass-header.jpg
imageAlt: "Grüner Formel 1 Wagen bei Nacht am Hockenheimring auf einer Spielzeug Rennbahn, Hände am Handregler, eine Fahrerin steigt ein, Schilder von 2x bis 100x"
tldr: "Dein Agent ist nur gut für Kleinkram, weil du ihn nur um Kleinkram bittest. Größere Ziele gehen oft, solange deine Prüfungen mitwachsen."
quoteText: "Your agent is only 'good for small stuff' because that's all you've asked it to do."
quoteAuthor: "Addy Osmani"
quoteRole: "Claude Code bei Anthropic"
quoteUrl: "https://x.com/addyosmani/status/2128026328871952420"
faq:
  - question: "Was ist die Kernaussage von Addy Osmani?"
    answer: "Die 10 bis 100 Mal ehrgeizigere Version deiner Ziele ist mit heutigen Modellen oft leichter erreichbar, als du denkst. Was dann bremst, ist selten das Modell. Es sind Prüfen, Entscheiden und Streichen der Arbeit."
  - question: "Warum gilt ein Agent oft nur als gut für kleine Aufgaben?"
    answer: "Weil man ihm nur kleine Aufgaben gibt. Die Aufgabe ist die Obergrenze für das, was man über seine Fähigkeiten herausfindet. Auch das Modell schätzt sich oft zu bescheiden ein."
  - question: "Was bedeutet die Übung mit der Division durch 30?"
    answer: "Du teilst eine Schätzung durch 30 und fragst, was nötig wäre, um diesen Termin zu schaffen. Die Antworten sortierst du in echte Hindernisse, geerbte Hindernisse und fehlende Prüfungen."
  - question: "Warum ist die Rückrollquote so wichtig?"
    answer: "Osmani nennt sie den Messwert für Murks. Steigt sie, wenn du eine Null dazunimmst, gehst du eine Stufe zurück und baust die Prüfungen, die du übersprungen hast."
  - question: "Was steht in einer IMPOSSIBLE.md?"
    answer: "Was der Agent versucht hat und woran er gescheitert ist, mit Aufgabe, Prompt, Kontext und dem Test, der fehlschlug. Mit besseren Modellen und Prüfungen startet man die Liste neu."
sources:
  - title: "Addy Osmani, Your Ambition is your Agent's Bottleneck, auf X"
    url: "https://x.com/addyosmani/status/2128026328871952420"
---

Hier fassen wir den X Artikel „Your Ambition is your Agent's Bottleneck“ von Addy Osmani auf Deutsch zusammen. Osmani arbeitet bei Anthropic an Claude Code und erklärt, warum KI Agenten im Agentic Coding oft nur kleine Aufgaben bekommen.

Seine Kernaussage: Die 10 bis 100 Mal ehrgeizigere Version deiner Ziele ist mit heutigen Modellen vielleicht leichter erreichbar, als du denkst. Wahrscheinlich bremst du dich selbst. Schaffst du das, stoppt dich selten das Können des Modells. Dich stoppt, dass du die Arbeit prüfen, darüber entscheiden oder sie streichen musst.

## Addy Osmani, Claude Code bei Anthropic, über den neuen Motor im alten Gebäude

Ab etwa 1900 ersetzten Fabriken in den USA ihre Dampfmaschinen durch Elektromotoren. Viele behielten aber den alten Aufbau: Wellen und Riemen durch das ganze Gebäude, mehrere Etagen. Die Produktivität änderte sich kaum. Erst in den 1920ern baute man Fabriken um den Motor herum, mit einem Motor pro Maschine und einer Etage.

Osmani sieht jede Woche Teams, die mit Agenten dasselbe machen. Sie sagen: „Wir werden dreimal schneller, das dauert 30 statt 90 Tage.“ Gleicher Plan, gleiche drei Features, nur schneller. Sie geben dem Agenten dieselbe kleine Aufgabe wie einem Praktikanten und bewerten ihn danach.

Für ihn ist 10x Produktion heute leicht. Das Ziel ist 10x geprüfte Produktion. Prüfen heißt dabei drei Dinge: sicherstellen, dass die Arbeit stimmt, entscheiden, ob sie raus soll, und sie streichen, wenn nicht.

## Meistens bist du der Engpass

Jemand gibt dem Agenten eine kleine, harmlose Aufgabe. Er macht sie gut. Also bekommt er die nächste kleine Aufgabe. Sechs Monate später heißt es, der Agent sei „gut für Kleinkram“. Osmani dazu: Dein Agent ist nur gut für Kleinkram, weil du ihn nur um Kleinkram gebeten hast.

Die Aufgabe ist die Obergrenze für das, was du über den Agenten herausfindest. Sein Tipp: Tu so, als wäre dein Agent eine Superintelligenz, egal ob du das glaubst. Gib ihm die große Version der Aufgabe. Oft überrascht er dich.

Auch das Modell schätzt sich selbst ein. Es hat aus menschlichen Texten gelernt, wie lange Arbeit dauert, und ist darum oft bescheiden. Du musst also zwei Schätzungen überwinden, deine und die des Modells. Gib dem Agenten das größere Ziel, Leitplanken und eine klare Definition, wann er fertig ist. Schreib ihm die Schritte nicht vor.

## Murks wird genauso billig

Was gute Arbeit billiger macht, macht auch schlechte Arbeit billiger. Nach dem Buchdruck wurden Bücher schnell billig, und Unsinn auch. Wege, gute Bücher zu erkennen, mit Lektoren und Verlagen, brauchten noch Jahrhunderte.

Viele Klagen über KI Murks kommen laut Osmani aus Firmen, die nicht festgelegt haben, was „gut“ ist. Dann gibt es nichts, woran man das Ergebnis messen kann, und das Modell rät. Seine Frage: Wenn ein Agent dir fünfzig ordentlich aussehende Features baut, wie viele würdest du diesen Freitag ausliefern und sagen, das ist mein Produkt, dazu stehe ich? Nicht fünfzig. Das ist deine echte Geschwindigkeit.

## Jede Null bringt einen neuen Engpass

Osmani fragt: Wenn das 2, 5, 10 oder 100 Mal billiger zu bauen wäre, was würde ich tun? Jede Stufe bricht an einer anderen Stelle.

| Stufe | Was du wirklich tust | Was sich ändern muss | Wohin der Engpass wandert | Die Frage |
|---|---|---|---|---|
| 2x | Das Gleiche, schneller | Deine Werkzeuge | Vom Tippen zum Review | Was kann ich abgeben? |
| 5x | Mehrere Stränge parallel | Dein Prozess | Vom Review zum Koordinieren | Worauf warte ich? |
| 10x | Zehn Features statt drei | Deine Prüfungen | Vom Koordinieren zum Prüfen | Was würden wir bauen, wenn es ein Zehntel kostet? |
| 100x | Zwanzig Experimente statt einer Diskussion | Deine Entscheidungen | Vom Prüfen zu Urteil und Geschmack | Was würden wir probieren, wenn es fast nichts kostet? |

Die meisten, mit denen Osmani spricht, sind bei 2x und glauben, sie seien bei 10x. Dann bauen sie nie die Prüfungen für 10x und schließen am Ende, KI liefere nur Murks. Sein Rat: Fang mit der schwersten Version an, die du noch prüfen kannst. Stufen darfst du überspringen, Prüfungen nicht.

## Warum nicht morgen

Schätzungen sind Erinnerungen. Sie beruhen darauf, wie lange Menschen zum Tippen gebraucht haben. Osmanis Übung: Teile die Schätzung durch 30. Drei Monate werden drei Tage, drei Wochen werden morgen. Frag dann, was nötig wäre, um das zu schaffen. Die Antworten landen auf drei Stapeln.

| Stapel | Klingt so | Was tun |
|---|---|---|
| Echte Hindernisse | „Legal muss das prüfen.“ | Heute starten, parallel, bevor etwas gebaut ist |
| Geerbte Hindernisse | „Wir machen immer erst ein Design Review.“ | Jedes hinterfragen, viele waren für Menschentempo gedacht |
| Fehlende Prüfungen | „Wir wüssten nicht, ob es funktioniert.“ | Hier investieren, das ist die echte Grenze |

Sein Beispiel: SSO für Firmenkunden, geplant für ein Quartal. Ein Agent hat an einem Tag eine funktionierende Anbindung an einen Test Identity Provider. Was wirklich bremst, sind Sicherheitsprüfung und Abstimmung mit den IT Admins der Kunden. Damit kannst du heute anfangen. Vielleicht dauert es zwei Wochen statt drei Tagen. Ein Quartal ist es nicht.

## Jede Null musst du dir verdienen

Osmani beobachtet drei Signale: die Rückrollquote für das Prüfen, die Zeit vom Beleg bis zur Entscheidung und wie viele gescheiterte Experimente pünktlich gestrichen werden. Die Rückrollquote zeigt, wie viel Murks entsteht, darum zuerst sie. Steigt sie, wenn du eine Null dazunimmst, geh eine Stufe zurück und bau die Prüfungen, die du übersprungen hast.

Dazu führst du eine IMPOSSIBLE.md im Repo. Darin steht, was dein Agent versucht hat und woran er gescheitert ist, mit Aufgabe, Prompt, Kontext und dem Test, der fehlschlug. Modelle ändern sich alle paar Monate. Wer heute sagt, ein Agent kann X nicht, liegt in drei Monaten oft falsch. Vieles, was unmöglich wirkt, ist laut Osmani nur ungenau beschrieben.

## Fazit

Osmanis Anleitung: Nimm ein Projekt, das du aufschiebst, weil es zu groß wirkt. Teile die Schätzung durch 30 und schreib auf, was im Weg steht. Manches ist nur da, weil Bauen früher langsam war, das lässt du weg. Der Rest sind Prüfungen, die dir fehlen, die baust du zuerst. Dann gibst du dem Agenten das Ziel, Leitplanken, eine Definition von fertig und einen Weg, seine Arbeit zu prüfen. Klappt es, probier etwas Größeres. Klappt es nicht, finde heraus, warum.

Dein Plan ist wahrscheinlich entstanden, als Bauen noch teuer war. Bevor du einen Agenten bittest, ihn schneller umzusetzen, frag dich, ob du heute denselben Plan machen würdest. Osmani weiß, dass er aus Sicht eines KI Labors schreibt und die meisten auf ihr Token Budget achten müssen. Darum rät er, mit einer einzigen ehrgeizigen Aufgabe anzufangen, die dir am meisten über deinen Agenten zeigt.

Wir verfolgen solche Beiträge laufend. Was wir lesen, testen wir zuerst in eigenen Side Projects. Was sich bewährt, bringen wir in Kundenprojekte und in unsere Workshops. Wie du deinem Agenten Wege zum Prüfen baust, zeigt Benjamin Klein im [NCA KI Workshop für Developer](https://nerdsinshirts.de/#workshops).
