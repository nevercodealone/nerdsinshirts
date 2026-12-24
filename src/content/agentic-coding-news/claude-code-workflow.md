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
---

Ich habe Claude Code 2024 entwickelt. Seitdem hat das Team so viele neue Funktionen veröffentlicht, und das Modell ist deutlich leistungsfähiger geworden.

Seit ich das letzte Mal geteilt habe, wie ich Claude Code nutze, hat sich viel verändert. Die Art, wie ich es jetzt verwende, unterscheidet sich von der vor einem Jahr.

Also los geht's. So nutze ich Claude Code heute.

## Ich erledige 95 % meiner Arbeit in Projects und 5 % in Tag

Früher habe ich viele Terminal-Tabs mit zahlreichen Checkouts desselben Repos genutzt und zwischen ihnen hin- und hergewechselt, um meine Claudes am Laufen zu halten. Aber diejenigen von uns, die es gewohnt sind, so zu arbeiten, wissen, dass das mühsam werden kann: Es fragmentiert die Aufmerksamkeit, und man verbringt seine ganze Zeit damit, zwischen Tabs zu wechseln, statt die eigentliche Arbeit zu erledigen.

Projects helfen dabei und sind heutzutage meine bevorzugte Art, Code zu schreiben. Ich arbeite an mehreren Projects gleichzeitig und gebe ihnen große Aufgaben (wie „baue einen lokalen Egress-Proxy“ im Screenshot). Claude orchestriert dann Subagenten, um die Arbeit zu erledigen, und meldet sich bei mir, wenn es Hilfe braucht. Es erledigt mehr Arbeit auf einmal, als es eine einzelne Sitzung getan hätte, sodass ich es nicht ständig entsperren muss.

Wenn ich nicht mit Projects arbeite, nutze ich Tag in Slack. Die CLI verwende ich kaum noch, obwohl viele Kollegen sie immer noch bevorzugen. Es gibt keinen Einheitsansatz – jeder ist anders.

Um es auszuprobieren, erstelle ein Projekt über den Code-Tab in der Claude Desktop-App.

## Ich führe alles in der Cloud aus

Vor zwei Jahren bestand die Magie von Claude Code darin, dass es lokal lief. Aber mit der Zeit stieß ich auf eine Reihe von Problemen: Ich musste meinen Laptop aufgeklappt lassen, mehrere lokale Checkouts pflegen und daran denken, alte Git-Worktrees aufzuräumen, und ich hatte damit zu kämpfen, dass mein Laptop wegen zu vieler paralleler tsc-Prozesse abstürzte.

Vor etwa sechs Monaten habe ich meine gesamte Arbeit in die Cloud verlagert und es nicht bereut. Nach ein wenig Einrichtung waren die Probleme verschwunden, und Claude konnte stunden-, tage- und wochenlang unbeaufsichtigt laufen, ohne dass ich ständig danach sehen musste.

Ich nutze lokale Sitzungen immer noch für rein lokale Aufgaben (z. B. langsames WLAN debuggen, meine Festplatte aufräumen), aber alles andere passiert in der Cloud.

## Ich nutze den Auto-Modus für alles

Wenn du es leid bist, ständig auf „Ja, ja, ja“ zu klicken, wenn Claude fragt, ob es einen Befehl ausführen darf, ist der Auto-Modus die Antwort. Er nutzt eine zweite Claude-Instanz, um zu entscheiden, ob ein Tool-Aufruf erlaubt werden soll oder nicht. Dadurch kann Claude viel länger laufen, ohne dass du es beaufsichtigen musst.

Der Auto-Modus ist kostenlos und standardmäßig in allen Tarifen enthalten. Heutzutage ist er ziemlich gut darin, die Befehle zuzulassen, die du selbst auch erlaubt hättest, ohne Befehle unnötig abzulehnen.

Er wird auch intelligenter, je öfter du ihn nutzt. Wenn der Auto-Modus doch einmal etwas blockiert, was er nicht blockieren sollte, führe /permissions aus, um dem Auto-Modus mitzuteilen, dass er es dieses Mal oder ab sofort jedes Mal zulassen soll.

## Ich gebe Claude eine Möglichkeit, seine Arbeit zu überprüfen

![Helles Terminalfenster zeigt die Datei SKILL.md eines verify Skills für die Claude Code CLI mit drei Schritten: bauen, Randfälle testen, Ergebnis berichten](./_bilder/claude-code-workflow-tipp-4.jpg)

Das ist vielleicht der eine Tipp, der heute noch genauso relevant ist wie vor einem Jahr.

Es ist super wichtig, dass Claude eine Möglichkeit hat, seine Arbeit End-to-End zu testen – sei es der in die Claude Desktop-App integrierte iOS-Simulator, die Claude Chrome-Erweiterung, damit es auf deiner Website herumklicken kann, oder eine Möglichkeit, einen Docker-Container mit deinem laufenden Dienst zu starten.

Deine Ergebnisse werden deutlich besser sein, wenn Claude seine Arbeit verifizieren kann. Auf diese Weise kann es Bugs erkennen, Grenzfälle testen und visuelle Unstimmigkeiten beheben.

Der beste Weg dafür ist, einen Skill namens „verify“ mit Anweisungen zu erstellen. Lege den Skill im entsprechenden .claude/skills/-Ordner ab. Du kannst davon so viele in deiner Codebasis haben, wie du möchtest, und sie können sogar verschachtelt sein. Claude weiß, welchen es auswählen muss.

## Ich nutze Routinen extrem viel

Routinen sind eine Möglichkeit für Claude, Arbeit nach einem Zeitplan zu erledigen, ohne dass du nachsehen musst. Ich nutze Routinen jede Woche für eine ganze Reihe von Wartungsaufgaben:

* Toten Code löschen
* Die App fuzzen, um Abstürze zu finden
* Ausgelieferte Experimente direkt in den Code integrieren (Inlining)
* Instabile (flaky) Tests reparieren
* CI-Geschwindigkeit optimieren
* Bundle-Größe reduzieren
* Dokumentation aktuell halten
* usw.

Um eine Routine zu starten, frage einfach Claude oder Tag. Du musst nicht viel Zeit darauf verwenden, den perfekten Prompt zu formulieren – Claude versteht, was du meinst.

## Ich sage Claude, was ich will, bin aber nicht zu kleinteilig vorschreibend

Bei älteren Modellen musste man Claude Schritt für Schritt genau sagen, was man wollte, und den Fortschritt sorgfältig überwachen. Tat man das nicht, machte es nicht das, was man wollte.

Heutzutage gibt man Claude einfach einen übergeordneten (High-Level) Prompt, genau so, wie man es bei einem Kollegen tun würde. Angenommen, du möchtest, dass Claude deine instabilen Tests repariert.

Schlechter Prompt: „Prüfe jeden Unit-Test in tests/unit/ und führe ihn 5-mal aus, um instabile Tests zu finden. Speichere die Ergebnisse in results.txt. Starte dann einen neuen Agenten, um jedes Ergebnis zu prüfen. Gib mir dann die Liste, damit ich bestätigen und dir sagen kann, welche Tests repariert werden sollen.“

Guter Prompt: „Behebe die Grundursachen für alle unsere instabilen Tests. Nutze die Daten aus der CI, um die Flakes zu finden. Sei gründlich. Mache das wöchentlich.“

## Ich gebe Claude meine Tools und MCPs

Oft, wenn Claude die falsche Entscheidung trifft oder das große Ganze nicht sieht, liegt es daran, dass es nicht genug Kontext hat. In jedem dieser Fälle frage ich mich: Welchen Kontext hätte Claude gebraucht, um das besser zu machen?

Mit der Zeit habe ich ein paar MCPs eingerichtet, auf die Claude Code in jeder Sitzung Zugriff hat: GitHub, Datadog, Slack, BigQuery, Google Docs und ein paar andere. Das sind die Tools, die wir bei der Arbeit nutzen, und indem ich sie Claude zur Verfügung stelle, sieht es denselben Kontext wie ich.

Konfiguriere deine MCPs hier: https://claude.ai/code#settings/plugins/yours

## Ich dokumentiere Produktprinzipien, Designprinzipien und Bedrohungsmodelle im Code

Ein weiterer Teil des Kontexts, den ich zunehmend wichtiger finde, sind die Prinzipien, nach denen wir jedes Produkt entwickeln. Ich habe angefangen damit zu experimentieren, diese in meinen Repos abzulegen:

* docs/PRODUCT.md
* docs/DESIGN.md
* docs/SECURITY.md

Das ist eine nützliche Möglichkeit, Prinzipien zwischen Teammitgliedern und Claude zu teilen, sodass das Modell die Dinge auf unsere Weise umsetzt und nicht so, wie es annimmt, dass ein Produkt funktionieren sollte.

Bedrohungsmodelle (Threat Models) sind besonders nützlich, da Claude ohne sie oft vom Schlimmsten ausgeht und übermäßig vorsichtig agiert. Indem man klar dokumentiert, was einem aus Sicherheitssicht wichtig ist, trifft Claude tendenziell viel bessere Entscheidungen.

## Ich automatisiere Code-Reviews, Stewarding und Freigaben

Bei Anthropic werden die meisten unserer Code-Reviews, das Stewarding (Beheben von Tests und Builds sowie das Abarbeiten von Review-Kommentaren, damit ein PR gemergt werden kann) und PR-Freigaben von Claude erledigt. Das reduziert nicht nur die Review-Last für Menschen, sondern verbessert überraschenderweise auch die Zuverlässigkeit und Qualität, da Claudes Reviews gründlicher sind, als es die eines Menschen gewesen wären.

Du kannst entscheiden, welche Aufwandsstufe (Effort Level) genutzt werden soll, oder ein Review in deiner Sitzung mit „/code-review medium“ (oder einer anderen Stufe) starten. Für ein günstiges und schnelles Review nutze „low effort“. Ich persönlich führe alle meine Reviews in der CI aus, aber manche Leute machen es lieber als Teil ihrer Code-Sitzung.

Mehr darüber, wie wir das machen, hier: https://claude.dev/blog/solving-code-review-at-anthropic/

Mehr über Code Review: https://claude.com/de/product/code-review

## Ich nutze Claude, um alles Mögliche zu optimieren

Seit Opus 4.8 finde ich, dass Claude hervorragend im Optimieren ist. Ich setze das überall ein – von der Beschleunigung der CI-Zeit über die Reduzierung von Bundle-Größen bis hin zur Verbesserung der Produkt-Performance. Es ist besonders wichtig, dies mit #4 zu kombinieren, damit Claude seine Arbeit End-to-End profilen und testen kann.

Beispiele:

* „optimiere das 90. Perzentil der CI-Zeit auf <5 Min. und passe es wöchentlich weiter an“
* „sorge dafür, dass die Seite beim Klick auf den blauen Button in <500 ms lädt. Iteriere und teste so lange weiter, bis du das erreichst“

## Ich liebe es, Claude nach Erklärvideos und Artefakten zu fragen

Wenn ich in neuen Codebasen arbeite oder Claude komplexe Systeme bauen lasse, nutze ich gerne interaktive Artefakte und Videos, um ein übergeordnetes Verständnis des Codes zu bekommen. Claude ist richtig gut darin, diese zu generieren! Es fühlt sich an wie Pair-Programming mit jemandem am Whiteboard. Ich kann Rückfragen stellen, damit Claude Kompromisse (Tradeoffs), wichtige Entscheidungen, Kernsysteme usw. erklärt.

Ich füge diese Artefakte oft in Code-Reviews ein und teile sie mit Kollegen, um auch technische Designs zu besprechen.

Hier ist ein Beispiel aus einem meiner Open-Source-Repos:
https://claude.ai/code/cshk_01VZTty5FLrbx8apND1fHQ1ZV71VoPrsZAZu2qhLPSMsGz

## Ich bitte Claude um Dinge, die ich für zu schwierig halte

Okay, letzter Tipp, und das ist einer, bei dem die Leute meiner Meinung nach am meisten falsch machen. Viele von uns nutzen LLMs immer noch genauso wie am Anfang. Aber die Sache ist: Claude wird alle paar Monaten intelligenter, jedes Mal, wenn ein neues Modell herauskommt! Die Art von Arbeit, um die man Opus 5.6 bitten kann, hat nichts mehr mit den kleinen Aufgaben zu tun, die Opus 4 erledigen konnte.

Wenn du Claude das nächste Mal promptest, versuche, es nach einer noch größeren Version dessen zu fragen, was du erreichen willst. Statt einen Test zu reparieren, lass es alle Tests reparieren und dafür sorgen, dass sie dauerhaft funktionieren. Statt einen Bug zu beheben, lass es deine Feedback-Warteschlange überwachen und jeden Bug beheben und verifizieren. Statt einen kleinen Teil eines Systems zu bauen, lass es das gesamte System entwerfen und bauen, während es dich bei wichtigen Architekturentscheidungen einbindet, damit du es steuern kannst.

Und wenn Claude es noch nicht kann, versuche es einfach in ein oder zwei Monaten noch einmal. Du wirst vielleicht angenehm überrascht sein.

Ich hoffe, das war hilfreich! Was sind eure Tipps für die Nutzung von Claude Code?
