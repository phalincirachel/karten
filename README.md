# Kartei

[Kartei öffnen](https://phalincirachel.github.io/karten/) · [Quizdemo](akkord-mystery-demo.html) · [Originalpaket](akkord-mystery-kartei.zip)

**Akkord-Mystery** spielt eine vierstimmige Folge mit zwei verdeckten Akkorden. **Kopfrechnen** bietet adaptives Zehnersprung-Training mit Fortschrittsspeicherung. **Intervalltrainer** bindet das adaptive Gehörbildungsmodell mit interaktiver Klaviertastatur, Statistik, Einstellungen und kompatiblem Profilspeicher (`intervalltrainer.profile.v5`) direkt ein. **Hauptstädte-Quiz** fragt Länder und Hauptstädte ab. **Deutsche Sprichwörter in kyrillischen Buchstaben** überträgt 21 Sprichwörter rein lautgetreu in russisches Kyrillisch ohne Beispielbilder. **Volksmusikstile der Welt** (UNESCO-Videos) ist derzeit abgeschaltet; `media-map.js` bleibt als `@require`-Ziel erhalten. Die älteren Kartendaten liegen in `archiv/`.

Der Videokatalog verwendet die musikalischen Hauptschlagwörter des Registers und eindeutige Musikbegriffe im englischen Titel. Aus jedem passenden Eintrag übernimmt der Import sämtliche unterschiedlichen Video-IDs und prüft die Einbettung mit YouTube oEmbed. Einträge ohne ID werden beim Import gemeldet. [UNESCO DataHub](https://data.unesco.org/explore/dataset/ich001/table/)

**Regionen** zeigt 30 Landschaftsräume über Staatsgrenzen hinweg. Im Website-Feed erscheint jede Region einmal pro Seitenaufruf. In der Detailansicht lädt der Browser den deutschsprachigen Wikipedia-Artikel. Das Reddit-Userscript zeigt die Regionen im Wechsel mit den anderen Kartentypen und lädt den Artikel beim Aufklappen. Jede Region hat drei Karten und drei Landschaftsfotos. Die Vorschauen in `assets/regionen/` sind verkleinerte WebP-Fassungen der verlinkten Wikimedia-Originale. Die Bildunterschriften in der Detailansicht nennen Urheber und Lizenz. Einzelkarten lassen sich dauerhaft per `×` ausblenden und kehren erst nach Löschen der Browserdaten wieder.

**Finnegan Exegese** erscheint nach jeweils acht anderen Karten. Die 13 Folgen behalten ihre Reihenfolge und zeigen je vier Einheiten aus *Finnegans Wake*. Jede Einheit zeigt vier Kästchen: den Originalsatz mit erklärten Wortspielen in Klammern, eine Alternativversion in heutigem Englisch, eine deutsche Übersetzung sowie Zusammenhang und Wortspiele. Ab Folge 4 lädt die Kartei den Originalwortlaut aus der verlinkten Textquelle.

`python scripts/import-unesco.py` aktualisiert den Katalog. Nach Änderungen an den ausgelieferten Dateien den Versionsparameter in `index.html` erhöhen. `node scripts/verify-cards.cjs` prüft den Datenbestand und die Kartenfolge offline.

Das Reddit-Userscript lädt vier feste Dateinamen. `media-map.js` enthält die Videodaten, `cards.js` stellt die Karten zusammen und erzeugt die Kopfrechenaufgaben, `cards-editorial.js` enthält den Quizspieler und `finnegans-exegese.js` füllt die vom Userscript angelegten Einschübe. Bei Änderungen an den Reddit-Dateien wird die `@version` in `kartei-reddit.user.js` erhöht, damit die installierte Fassung das Update abrufen kann. [Reddit-Userscript installieren](https://phalincirachel.github.io/karten/kartei-reddit.user.js)

Der Quizspieler und die eigenständig verwendbare HTML-Demo enthalten VexFlow 4.2.5 mit den Bravura-Glyphen. Änderungen an `src/quiz.js` und `src/quiz-demo.html` werden mit `npm ci` und `npm run build:quiz` für beide Ansichten gebaut. Die ursprüngliche Drive-Demo liegt im ZIP.

`scripts/verify-score.html` prüft im Browser die Notengrenzen, die Akkordbeschriftung und die Darstellung bei vier Kartenbreiten. Mit `?all` prüft dieselbe Seite alle 4.356 Aufgaben bei 240 Pixeln Kartenbreite.
