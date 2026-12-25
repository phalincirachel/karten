# Projektanweisungen

## Aktiver Kartenfeed

- Auf der Website, in der Suche, im Filter und auf Reddit sind **Akkord-Mystery**, **Kopfrechnen**, **Regionen**, **Hauptstädte-Quiz**, **Intervalltrainer**, **Deutsche Sprichwörter in kyrillischen Buchstaben** und **Finnegan Exegese** aktiv. **Volksmusikstile der Welt** (UNESCO-Videos) ist derzeit abgeschaltet; `media-map.js` bleibt als `@require`-Ziel erhalten. Die früheren Kartendaten liegen unter `archiv/`.
- Auf Reddit folgt auf jeden dritten Beitrag eine Karte. Die Reihenfolge ist Akkord-Mystery, Kopfrechnen, Region, Hauptstädte-Quiz, Intervalltrainer und kyrillisches Sprichwort. Das Userscript regelt Einfügeposition und Scrollschutz. Seine vier öffentlichen `@require`-Adressen sind Teil der Schnittstelle.
- Einzelkarten (Regionen, Sprichwörter, Finnegan-Folgen) lassen sich per Ausblenden-Knopf (`×`) dauerhaft wegklicken und kehren erst nach Löschen der Browserdaten wieder.
- Jede Quizkarte hat eine eigene Akkordfolge. Auflösen, Abspielen und „Neue Karte“ betreffen die jeweilige Aufgabe. Alle 4356 Kombinationen kommen vor der nächsten Runde einmal vor.
- Jede UNESCO-Videokarte enthält den offiziellen Titel, einen eingebetteten Film ab 0:00 und die Links zum Register und zum Film. Der Import übernimmt alle unterschiedlichen Video-IDs der musikalisch verschlagworteten oder im Titel als Musik erkennbaren Einträge. Die Auswahl und Playerprüfung stehen in `scripts/import-unesco.py`.
- Kopfrechnen verwendet eine wiederkehrende Karte mit zufälligen Additionen und Subtraktionen. Beim Anzeigen und über „Neue Aufgabe“ entsteht eine neue Rechnung. Beide Ziffernzahlen sind unabhängig von eins bis fünf einstellbar. Die gespeicherte Vorgabe beginnt mit zwei Ziffern für die erste und einer für die zweite Zahl. Der Kategoriefilter zeigt eine Kopfrechenkarte zum Weiterüben.
- Regionen behandelt Landschaftsräume, deren Ausdehnung sich aus ihrer Geografie ergibt. Die Detailansicht lädt den Artikel aus der deutschsprachigen Wikipedia und zeigt sechs geprüfte Bilder: drei Karten und drei Landschaftsfotos. Die Kartenansicht auf Reddit lädt den Artikel beim Aufklappen.
- Die Folgen der Finnegan-Exegese erscheinen nach jeweils acht anderen Karten in ihrer Lesereihenfolge. Jede Folge erscheint einmal pro Seitenaufruf.

## Kategorien des archivierten Bestands

Die folgenden Nummern und Kennzeichnungen dokumentieren die frühere Redaktion. Die Regeln für die Finnegan-Exegese gelten auch für die wieder aktivierten Folgen.

1. **Aphorismen**
   - Nur Aphorismen, die philologisch gesichert sind und in der Aphorismenforschung als bedeutend gelten.
   - Außen stehen ausschließlich der Aphorismus und die Zuschreibung, gegebenenfalls ein Bild. Erklärung, Deutung, Zusammenfassung und zusätzlicher Originaltext entfallen.
   - Ein Klick öffnet eine überprüfte Sammlung desselben Denkers mit mindestens zehn weiteren Aphorismen. Die Herkunft ist angegeben; Deutungen einzelner Aphorismen entfallen auch dort.

2. **Historische Anekdoten**
   - Erstaunliche, aufschlussreiche oder besonders gut erzählbare historische Begebenheiten. Bloße Gleichzeitigkeit genügt nicht.
   - Ablauf, Beteiligte, Ort, Zeitraum und Quellenlage müssen verständlich sein. Die Pointe ergibt sich aus der Begebenheit und wird nicht als Slogan vorgeschaltet.

3. **Philosophische Begriffe**
   - Außen steht eine einfache, genaue Definition. Die Detailansicht erfasst die tatsächliche Komplexität des Begriffs ohne Fülltext.
   - Die vollständige passende Wikipedia-Einleitung oder ein genau gewählter Ersatzabschnitt wird nachgeladen.
   - Bei mehreren philosophischen Verwendungen werden Denker, Zeitraum und Bedeutungsunterschiede getrennt dargestellt.

4. **Künstler und drei Werke**
   - Jede Karte nennt genau drei zentrale Werke. Alle drei werden gezeigt und einzeln benannt.
   - Der Detailtext erklärt, weshalb gerade diese Arbeiten das Verfahren, die Entwicklung oder die Eigenart des Künstlers sichtbar machen.

5. **Erste Sätze großer Romane**
   - Außen steht nur der erste Satz mit Autor und Titel.
   - Sätze aus anderen Sprachen als Deutsch oder Englisch erscheinen in deutscher Übersetzung. Deutsche und englische Originale bleiben unverändert.
   - Innen wird die vollständige Wikipedia-Einleitung zum Roman geladen.

6. **Seltene Musikstile**
   - Die Karte nennt Region, Gemeinschaft, Aufführungssituation, Besetzung und musikalischen Ablauf.
   - Zuständige Kulturinstitutionen und das UNESCO-Verzeichnis des immateriellen Kulturerbes haben Vorrang.
   - Ein geprüftes Video oder Tonbeispiel gehört dazu. Der zu hörende Satz oder Abschnitt wird benannt; das Video beginnt bei 0:00.

7. **Vergessene Komponisten**
   - Jede Karte enthält ein geprüftes vollständiges Werk oder einen klar benannten Satz.
   - Die Detailansicht erklärt konkret, was an Form, Harmonik, Klang, Besetzung oder Satztechnik besonders ist und weshalb das Werk heute mehr Aufmerksamkeit verdient.

8. **Großartige Bilder und Design**
   - Kunst und Design jenseits der üblichen Kanonbilder. Allbekannte Standardwerke entfallen.
   - Das Werk selbst erscheint in brauchbarer Auflösung. Der Text beschreibt sichtbare Entscheidungen und den historischen oder technischen Zusammenhang.

9. **Märchen und Sagen in ethnografischen Quellen**
   - Vor dem Text stehen Region, heutiger Staat, Gemeinschaft, gebräuchliche Eigen- oder Fremdbezeichnung, Aufzeichner, Gewährsperson und Aufzeichnungs- oder Erscheinungsjahr, soweit die Quelle diese Angaben liefert.
   - Bei wenig bekannten Regionen wird die Lage gegenüber einer bekannten Stadt, Insel oder Landschaft erklärt.
   - Der vollständige gemeinfreie Originaltext wird beim Öffnen aus einer öffentlichen Transkription geladen und exakt auf die betreffende Erzählung begrenzt.

10. **Sagengestalten, Legenden und Märchen weltweit**
    - Die Karte erzählt den notwendigen Handlungsablauf, nennt wichtige Varianten und ordnet die Überlieferung geografisch und historisch ein.
    - Die Detailansicht lädt die vollständige Wikipedia-Einleitung und bei Bedarf weitere zusammenhängende, gezielt ausgewählte Absätze. Dieses Verfahren wird im Kartentext nicht angekündigt.

11. **Literarische und filmische Tropen und Typenszenen**
    - Die Karte verfolgt eine Typenszene, Figur oder formale Konvention durch mehrere zeitlich geordnete Beispiele und zeigt, was sich verändert.
    - Nicht verwendet werden die ursprünglich nur als Beispiele genannten Fälle: Akiras Motorradstopp, Beichte am Totenbett, „Ich kann dir alles erklären“, Mexican Standoff sowie pauschale Renaissance- oder viktorianische Tropen.

12. **Wichtige Akkorde und Akkordfolgen**
    - Akkordtöne, Stimmführung und Tonart werden an Quelle und Hörbeispiel geprüft. Enharmonische Schreibungen folgen ihrer harmonischen Funktion; E und Es werden nicht verwechselt.
    - Die Karte nennt Beispiele in Stücken oder Songs und erklärt den zu hörenden Vorgang.
    - Tristan-Akkord, Four-Chord-Song und andalusische Kadenz bleiben ausgeschlossen.
    - Neue Karten richten sich an musikalisch Fortgeschrittene: konkrete mehrdeutige Harmonik, anspruchsvolle Stimmführung und Formzusammenhänge aus Jazz und klassischer Musik. Einfache Standards wie die Line Cliché genügen nicht. Zusätzliche Fachwörter ersetzen keine genauere Analyse.

13. **Falsche Modelle mit großer Erklärungskraft**
    - Die Karte behandelt ein überholtes Modell ohne Spott.
    - Sie erklärt, welche Beobachtungen das Modell ordnete, wo es scheiterte, welche Messung oder welches Argument es ersetzte und weshalb es damals plausibel war.

14. **Entzifferte Schriften**
    - Zuerst werden Ort, Zeitraum, wiedergegebene Sprache, erhaltene Textsorten, Schreiber und Ausgangsproblem erklärt.
    - Danach folgen Zeichenwerte, Vergleichstexte und der tatsächliche Weg der Entzifferung.
    - Außen steht eine kurze Zeichenfolge mit einem Bild des Originals. Unsichere Zeichen bleiben als unsicher markiert. Die Karte endet mit einer vollständigen Übersetzung des gezeigten Ausschnitts.

15. **Etymologien und Begriffsgeschichten**
    - Die Karte verfolgt Form, Bedeutung und Gebrauch eines Wortes über datierbare Belege. Sie zeigt Entlehnung, Übersetzung, fachlichen Streit oder technischen Bedeutungswandel und dessen Ergebnis.
    - Die Auswahl reicht über indogermanische Stämme hinaus und verteilt sich auf Sprachfamilien, Wanderungswege und Arten des Bedeutungswandels.
    - Lose Assoziationen, reine Wörterlisten und der bereits als Beispiel genannte Stamm *srew entfallen.

16. **Rhetorische und poetische Verfahren**
    - Außen steht eine kurze Passage. Innen wird genau ein Verfahren markiert und seine Arbeit an dieser Stelle erklärt.
    - Historische Vergleichsbeispiele bleiben eng am Verfahren.
    - Nach Möglichkeit erscheint ein genauer Satz eines frühen Theoretikers oder Künstlers über die damals angenommene Wirkung. Historische Deutung und heutige Einordnung werden getrennt.

17. **Urban Legends**
    - Früheste auffindbare Berichte, spätere Varianten und historischer Kontext werden getrennt.
    - Belegte Vorfälle werden von Ausschmückungen unterschieden. Die Karte erklärt, über welche Medien und Orte die Erzählung verbreitet wurde und welche zeitgenössischen Ängste ihre Form beeinflussten.

18. **Interessante Sprachen und Sprachmerkmale**
    - Jede Karte erklärt ein Merkmal, das im Deutschen anders organisiert ist oder keine unmittelbare grammatische Entsprechung besitzt.
    - Sprechergruppe, heutiges Land und Lage gegenüber einer bekannten Stadt oder Region werden genannt. Verlässliche Sprecherzahlen erhalten Erhebungsjahr und Quelle.
    - Mindestens zwei vollständige Originalbeispiele erscheinen mit idiomatischer deutscher Übersetzung. Morphemgrenzen, Glossen, Hervorhebungen, Tabellen oder kleine Diagramme machen die erklärte Form sichtbar.
    - Exotisierende Kuriositätenlisten entfallen.

19. **Interessante Listen** — deaktiviert
    - Die Liste ist historisch oder sachlich geschlossen. Quelle, Auswahlprinzip, Umfang und Reihenfolge werden angegeben; die Einträge bleiben sichtbar.
    - Die Erklärung zeigt, was erst durch die Zusammenstellung erkennbar wird.

20. **Gute einfache Cartoons** — deaktiviert
    - Die Karte zeigt den vollständigen Cartoon und nennt Zeichner, Publikation und Datum.
    - Bild und Wortlaut werden knapp erklärt; der Witz wird nicht breit nacherzählt.
    - Verwendet werden gemeinfreie, offen lizenzierte oder ausdrücklich freigegebene Bilder. Technisches Nachladen ersetzt keine Nutzungserlaubnis.

21. **Grenzfälle**
    - Die Karte behandelt einen Gegenstand, bei dem eine scheinbar klare Kategorie versagt.
    - Sie erklärt den Grenzfall und anschließend, was er über die verwendete Kategorie zeigt.

22. **UnsichtbareKonventionen**
    - Die Karte macht eine tatsächlich wirksame, meist unbemerkte Regel und einen verständlichen Fall ihrer Verletzung sichtbar.
    - Die bloße Gleichsetzung von Gis und As oder eine allgemeine Erklärung enharmonischer Verwechslung erfüllt die Kategorie nicht und wird nicht erneut verwendet.

23. **VerloreneTechniken** — deaktiviert
    - Die Karte behandelt eine ehemals verbreitete, anspruchsvolle Fähigkeit.
    - Arbeitsablauf, benötigte Wahrnehmung oder Werkzeuge, historischer Gebrauch und Grund des Verschwindens werden genau erklärt.

24. **InternetArchäologie** — deaktiviert
    - Die Karte sagt ohne Rätselton, was die Seite ist, wann sie entstand und was beim Öffnen zu sehen oder zu benutzen ist.
    - Link, technische Voraussetzungen und ausgefallene Bestandteile werden geprüft und genannt.

25. **SchlechtesWritingSeziert** — deaktiviert
    - Jede Karte untersucht eine konkrete Szene aus Film oder Serie. Sie benennt den einzelnen Fehler und zeigt, wie er innerhalb der Szene entsteht.
    - Danach folgen mindestens drei eigenständige bessere Lösungen. Allgemeine Verrisse entfallen.

26. **DasIstHierGanzInDerNähe** — deaktiviert
    - Mannheim ist der Mittelpunkt. Die Orte liegen ungefähr im Umkreis von 100 Kilometern.
    - Adresse oder eindeutiger Standort, Entfernung und praktische Zugänglichkeit werden angegeben.
    - Ausgewählt werden wenig bekannte, bemerkenswerte Orte, Bauten, Veranstaltungen, Tunnel, Geschäfte oder Aussichtspunkte.

27. **VisuelleIdeenDieIchKlauenWill** — deaktiviert
    - Die Karte zeigt eine übertragbare Bildidee aus Perspektive, Raumordnung, Licht, Bühnenbild, Filmset, Plattencover, historischer Werbegrafik oder Interface.
    - Der sichtbare Aufbau wird so genau erklärt, dass daraus eine eigene Arbeit entstehen könnte. Eine Sammlung bloß schöner Bilder erfüllt die Kategorie nicht.

28. **Eigene GIFs** — deaktiviert
    - Jedes GIF hat eine erkennbare formale Idee, einen genau gesetzten zeitlichen Ablauf und eine von den übrigen GIFs verschiedene Bewegung. Reine Farbwechsel werden verworfen.
    - Jede Karte besteht aus Titel und GIF; Erklärung und Detailtext entfallen.

29. **Trends in Art**
    - Gezeigt werden konkrete aktuelle Arbeiten junger Künstler oder von Personen am Anfang ihrer Laufbahn, besonders aus Abschlussausstellungen und Nachwuchsprogrammen.
    - Etablierte Namen und pauschale Trendbehauptungen entfallen. Eine einzelne Arbeit wird genau beschrieben.
    - Werkfotografie dient räumlichen und materiellen Arbeiten, bewegtes Bild oder Ton den zeitbasierten Arbeiten. Mehrere Ansichten erscheinen bei wichtigen Einzelheiten.

30. **Writing Tipps**
    - Jede Karte behandelt einen genauen handwerklichen Eingriff für erfahrene Schreibende. Hero’s Journey, Dreiaktstruktur und andere Einführungsschemata entfallen.
    - Eine knappe deutsche Arbeitsanweisung steht getrennt vom historischen Quellenwortlaut.
    - Der Browser lädt den exakt abgegrenzten Wortlaut aus Wikisource oder Project Gutenberg. Sprache und Schreibweise der Quelle bleiben erhalten.

31. **Englisch Vokabular**
    - Verwendet werden seltenere englische Wörter aus brauchbarem alltäglichem Sprachgebrauch.
    - Aussprache, Register und eine genaue deutsche Übersetzung werden genannt.
    - Zwei oder drei kurze englische Beispielsätze mit deutscher Übersetzung zeigen unterschiedliche, zusammengehörige Verwendungen.

32. **Geo Atlas**
    - Die Karte behandelt ein Land oder eine Region und wählt die historischen, politischen, strategischen oder kulturellen Gesichtspunkte, die diesen Raum verständlich machen.
    - Eine lesbare Lagekarte und sachlich wichtige Ansichten gehören dazu. Geografische Grundangaben stammen aus geeigneten Nachschlagewerken.

33. **Deutsche Sprichwörter in kyrillischen Buchstaben**
    - Außen steht das deutsche Sprichwort zuerst in lateinischer, danach lautgetreu in kyrillischer Schrift. Die Standardaussprache des Deutschen ist maßgeblich.
    - Zeichen anderer kyrillisch geschriebener Sprachen dürfen fehlende Laute ergänzen. Die Detailansicht erklärt nur schwierige Zuordnungen.
    - Deutsches d steht einheitlich als д. Digraphen erscheinen nur, wenn kein geeignetes Einzelzeichen festgelegt ist.

34. **Deutsche Sprichwörter in griechischen Buchstaben**
    - Außen steht das deutsche Sprichwort zuerst in lateinischer, danach lautgetreu in griechischer Schrift. Digraphen und Diakritika dürfen fehlende deutsche Laute annähern.
    - Für das Projekt gilt eine feste Buchstabenumschrift: Deutsches d steht als δ, nicht als ντ. Die Karte behauptet nicht, damit die heutige griechische Aussprache wiederzugeben.
    - Jede fertige Umschrift wird Wort für Wort mit dem deutschen Ausgangssatz verglichen.

35. **Finnegan Exegese**
    - Die Karten laufen in fester Reihenfolge und enthalten jeweils genau vier nummerierte Untersuchungseinheiten aus *Finnegans Wake*. Beim Anklicken steht der unveränderte untersuchte Satz oben.
    - Darunter erscheinen drei Vergleichsfelder: sinngemäße Fassung in heutigem Englisch, sachliche Lesart sowie Wörter und Querverweise. Unsichere Wortspiele werden als Möglichkeit bezeichnet.
    - Die Lesart erklärt den vollständigen Gedankengang: Wer handelt, was geschieht, worauf Pronomen und Vergleiche verweisen und wie Hauptsatz, Nebensätze und Einschübe zusammengehören. Worterklärungen ergänzen diese Darstellung und ersetzen sie nicht.
    - Untersuchungseinheiten, die nur einen Satzteil enthalten, heißen „Einheiten“. Die hervorgehobene Auswahl bleibt genau der angeklickte Wortlaut; auch die Vergleichsfelder beziehen sich auf diese Auswahl. Der ganze zugehörige Satz mit englischer Fassung und deutscher Lesart steht bei Bedarf in einem gesonderten, aufklappbaren Kontextbereich. Kontext darf die Auswahl weder ersetzen noch unbemerkt erweitern. Die Grenze einer Karte darf den Sinnzusammenhang nicht abschneiden.
    - Belegte Anspielung, schlüssige Lesart und unsichere Vermutung werden auseinandergehalten. Kein Anspruch, sämtliche möglichen Bedeutungen abschließend aufzulösen.
    - Pfeile führen zur unmittelbar vorigen oder nächsten Folge. Diese interne Reihenfolge bleibt fest, obwohl der allgemeine Kartenstrom gemischt wird.
    - Das Lesefenster übernimmt Farben, Typografie und Aufbau aus `finnegans-wake-seite1(1).html`.
    - Die vom Nutzer bereitgestellte erste Seite bleibt unverändert. Weitere Passagen werden beim Öffnen aus der öffentlichen Textquelle geladen und anhand geprüfter Anfangs- und Endmarken in Vierergruppen zerlegt.
    - Die Exegese wird gegen FWEET, Finwake und die verlinkten Stellen der *Annotated Finnegans Wake* geprüft.

36. **Geschichtsunterricht**
    - Jede Karte behandelt ein wichtiges, klar abgegrenztes Ereignis eines Landes, einer Nation oder eines Reiches. Die Auswahl streut über Weltregionen und Epochen und reicht über die üblichen Schulbuchbeispiele hinaus.
    - Ort, Zeitraum, Ausgangslage und Ablauf werden verständlich erklärt. Die Darstellung zeigt, welche Gruppen Macht hatten, welche Interessen sie verfolgten, über welche Mittel sie verfügten und weshalb ihre Strategie Erfolg hatte oder scheiterte.
    - Wirtschaftliche Größen erhalten Bezugsjahr, Einheit und Quelle. Politische Institutionen, gesellschaftliche Verhältnisse und kulturelle Voraussetzungen werden dort erläutert, wo sie den Verlauf erklären; ein schematisches Abarbeiten aller Disziplinen entfällt.
    - Entscheidungen einzelner Personen werden aus belegten Handlungen und Umständen erklärt. Erfundenes Innenleben und nachträgliche psychologische Gewissheiten entfallen. Unmittelbare Folgen und spätere Entwicklungen bleiben unterscheidbar.
    - Geeignete Medien zeigen Beteiligte, Schauplätze, zeitgenössische Gegenstände oder lesbare Karten. Die nur als Beispiele genannten Napoleon-Episoden, südostasiatischen Könige und bronzezeitlichen Fälle werden für diese Auswahl nicht übernommen.

37. **Pflanzenarten Europas**
    - Häufige europäische Pflanzenarten, besonders Laub- und Nadelbäume, außerdem Gräser und andere verbreitete Pflanzen. Deutscher Name und wissenschaftlicher Artname werden angegeben.
    - Baumkarten zeigen mindestens drei eindeutig bestimmte Ansichten derselben Art: den ganzen Baum mit Stamm und Krone, Blätter oder Nadeln sowie Früchte beziehungsweise Zapfen. Blüten, Knospen und verschiedene Jahreszeiten ergänzen die Bestimmung, wenn sie wichtige Merkmale zeigen.
    - Der Text erklärt die sichtbaren Erkennungsmerkmale, ähnliche Arten und deren Unterschiede, den typischen Standort und die europäische Verbreitung. Zierformen werden von der natürlichen Art unterschieden.
    - Rosskastanien, Eichen, Platanen und Birken sind von der Auswahl ausgeschlossen.
    - Geprüfte Fotos und botanische Zeichnungen haben Vorrang. Eigene Abbildungen müssen botanisch korrekt und als solche gekennzeichnet sein; ein erzeugtes Bild ist kein Bestimmungsnachweis.

## Allgemeine Auswahl- und Rechercheregeln

- Die Auswahl ist kenntnisreich, überraschend und abseits naheliegender Kanonbeispiele. Der erstbeste Einfall reicht nicht.
- Genannte Beispiele aus einem Nutzerauftrag zeigen die gewünschte Spannweite und werden nur übernommen, wenn der Nutzer dies ausdrücklich verlangt.
- Jede Karte vermittelt einen klar bestimmten Gegenstand. Überschrift, Außentext, Detailtext und Medien behandeln denselben Gegenstand.
- Namen, Daten, Orte, Übersetzungen, Noten, Zitate und Medien werden vor der Freigabe geprüft.
- Primärquellen, historische Ausgaben, wissenschaftliche Nachschlagewerke, Museen und zuständige Kulturinstitutionen haben Vorrang.
- Jede Karte nennt ihre Quellen und erhält einen eigens gewählten, editierbaren Google-Suchbegriff. Kategorienamen werden nicht als Suchzusatz eingesetzt; die Vorgabe nennt den Gegenstand, gegebenenfalls Autor, Ort oder Werk.

## Schreibregeln

- Die Sprache ist einfach, idiomatisch, genau und informationsreich. Floskeln, Slogans, Werbesprache, Ausstellungssprache und künstliche Pointen entfallen.
- Überschriften nennen den Namen, das Werk, den Ort oder den Begriff. Sie formulieren keine Werbezeile und keine vorweggenommene Pointe.
- Jeder Absatz beantwortet konkrete Fragen: Was ist zu sehen oder zu hören? Was geschah? Wo und wann? Was unterscheidet den Gegenstand von ähnlichen Fällen?
- Artikel, Pronomen, Hilfsverben und Präpositionen bleiben stehen, wenn die deutsche Grammatik sie verlangt. Kürze rechtfertigt keinen Telegrammstil.
- Materialien, Farben, Texte und Werke erhalten nur Verben, die einen wirklichen Vorgang bezeichnen. Farben „wandern“ nicht, Textilien „mischen“ nichts und Werke „erzählen“ nichts, wenn lediglich eine unbestimmte Wirkung gemeint ist.
- Der Name eines Künstlers dient nicht als mechanischer Satzanfang für alles, was im fertigen Werk sichtbar ist. Beschrieben werden Anordnung, Material, Herstellungsweise und belegte Entscheidungen.
- Das Verb „verbinden“ und seine Ableitungen dienen nicht als Deutungsformel. Der Satz nennt stattdessen den konkreten Sachverhalt.
- Unbelegte Neologismen und analytisch klingende Etiketten wie „Fallstapelung“ oder „Kreuzseen“ sind ausgeschlossen. Ein seltener Fachausdruck braucht eine Quelle und eine Erklärung.
- Englische Wörter werden nicht durch ähnlich aussehende deutsche Wörter ersetzt, ohne Bedeutung und Gebrauch zu prüfen. „Transluzent“ erscheint nur, wenn die technische Abgrenzung zu transparent und opak nötig ist.
- Dreierreihen stehen nur dort, wo genau drei Teile vollständig gemeint sind. Beiläufige Dreiergruppen als Rhythmusmittel entfallen.
- Der Text besteht nicht aus einer Folge gleich kurzer Hauptsätze. Nebensätze, Rückbezüge und wechselnde Satzlängen bilden die sachlichen Beziehungen ab.
- Vage Vorsicht mit „kann“, „könnte“ oder „lässt sich“ wird durch eine genaue Aussage ersetzt. Unsicherheit bleibt nur bei tatsächlich unsicherer Forschung sichtbar und wird dann benannt.
- Eigene Absätze werden in mindestens drei ernsthaften Fassungen durchdacht. Verwendet wird die idiomatischste und genaueste Fassung, nicht der erste Entwurf.
- Zeit- und Raumangaben erhalten einen verständlichen Maßstab. Wenig bekannte Völker, Reiche, Regionen und Techniken werden mit Zeitraum, heutigem Staat oder bekanntem Nachbarort eingeordnet.
- Kartentexte enthalten keine technischen Vorankündigungen des Nachladens. Herkunft, Ausgabe und Sprache stehen bei der Quelle; ein vorübergehender Ladezustand genügt in der Oberfläche.

## Medienregeln

- Eine neue Karte erhält nach Möglichkeit ein sachlich passendes Bild oder Video. Wo der Gegenstand davon profitiert, werden zwei bis vier unterschiedliche Ansichten gezeigt.
- Ist weder ein geeignetes vorhandenes Medium noch eine sinnvolle eigene Darstellung verfügbar, bleibt der Medienbereich leer. Ein falsches oder dekoratives Bild ist keine Ersatzlösung.
- Onlinebilder stammen aus nachvollziehbaren Quellen. Eigene Abbildungen sind erlaubt, wenn kein brauchbares vorhandenes Bild verfügbar ist oder eine erklärende Darstellung sachlich geeigneter ist; sie werden als eigene Darstellung gekennzeichnet.
- Buchumschläge, Titelseiten und gescannte Buchseiten erscheinen nur, wenn ihre Gestaltung selbst Gegenstand der Karte ist. Bei Romananfängen werden Autorenporträts, Schauplätze oder sachlich passende Abbildungen verwendet.
- Screenshots von Webseiten, Cookie-Fenster, Navigationsleisten, PDF-Vorschaubilder und überlagerte Seitenelemente sind ausgeschlossen.
- Für geografische Karten ist eine lesbare Karte Pflicht. Sie zeigt die Region zusammen mit heutigen Staatsgrenzen, einem bekannten Nachbarraum und den im Text genannten Orten. Landschaftsbilder ergänzen die Karte.
- Die Abbildung einer Liste bezieht sich auf den Urheber, die Überlieferung oder einen konkreten Eintrag der Liste.
- Bei Filmaufbauten, Montagen und räumlichen Grenzfällen ist eine eigene erklärende Skizze oft geeigneter als ein beliebiges Standbild.
- Eigene Diagramme brauchen eine sachlich korrekte Konstruktion, lesbare Beschriftungen und einen erkennbaren Erklärungsgewinn. Eine hastige SVG ist kein Ersatz für eine brauchbare Abbildung. Bei unzureichender Ausführung wird ein geprüftes vorhandenes Medium verwendet oder die Abbildung weggelassen.
- Neue oder geänderte Medien werden einmal gezielt in der gerenderten Anwendung angesehen. Unveränderte Bestände werden nicht bei jedem Auftrag vollständig neu geprüft. Geprüft werden Motiv, Ausschnitt, Auflösung, sachliche Beziehung, Erreichbarkeit und Einbettung.
- Für bekannte Ausfallarten werden begrenzte Rückfallebenen vorgesehen: etwa eine zweite URL derselben Abbildung oder ausdrücklich ausgewählte Ersatzmedien. Quellenangabe und Beschriftung müssen zur tatsächlich gezeigten Alternative gehören. Beliebige Suchtreffer, endlose Wiederholungen und Fehlerplatzhalter entfallen.
- Bereits veröffentlichte Medien werden bei späteren Arbeiten stichprobenartig erneut geprüft. Ein Bild, das nur lokal oder in einer Vorschau funktionierte, gilt als defekt.
- Schlägt ein Bild endgültig fehl, verschwindet das vollständige Bildelement einschließlich Beschriftung. Übrige Bilder füllen das Raster neu; ohne verbleibendes Medium verschwindet der Medienbereich. Eine Fehlermeldung oder ein Platzhalter bleibt nicht stehen.
- YouTube-Videos werden direkt eingebettet und vor der Übernahme auf Verfügbarkeit geprüft. Video und externer Link beginnen bei 0:00; Zeitparameter und automatische Sprünge sind ausgeschlossen.

## Regeln für Quellen und nachgeladene Texte

- Übernommener Wortlaut bleibt als Quelle erkennbar. Eigene Sätze stehen getrennt davon und werden nicht als Zitat ausgegeben.
- „Wikipedia-Einleitung“ bezeichnet alle zusammengehörigen Absätze vor der ersten Abschnittsüberschrift. Sie wird nicht auf den ersten Absatz gekürzt.
- Fehlt ein eigener deutscher Wikipedia-Artikel, wird zuerst ein passender Abschnitt eines übergeordneten deutschen Artikels gesucht, danach der englische Artikel. Eine eigene Kurzfassung ersetzt keine vorhandene brauchbare Erklärung.
- Längere gemeinfreie Texte und andere vorgesehene Originaltexte lädt der Browser unmittelbar aus einer genau benannten öffentlichen Quelle. Die Anwendung hält keine unnötige lokale Textkopie vor.
- Für jeden nachgeladenen Ausschnitt sind Anfangs- und Endmarke geprüft. Navigation, Seitenköpfe, Seitennummern, Scan-Artefakte, OCR-Schmutz und fremde Abschnitte werden entfernt. Historische Schreibweise und Wortlaut bleiben unverändert.
- Digitalisat und tatsächlich geladene Transkription werden beide verlinkt.
- Filteranfällige oder längere urheberrechtlich geschützte Originaltexte werden weder in Antworten noch in umfangreichen Werkzeugausgaben wiederholt. Im Code stehen Quelle, Abschnittsmarken und Bereinigungsregeln; der Browser lädt den Wortlaut.
- Liegt ein Originaltext in einer vom Nutzer bereitgestellten Datei, bleiben Änderungen auf genau begrenzte Stellen außerhalb dieses Wortlauts beschränkt. Die ganze Datei wird nicht zur Kontrolle in die Unterhaltung ausgegeben.

## Oberfläche und Datenarchitektur

- Alle aktiven Karten bilden einen gemeinsamen Datenbestand. Dateien mit künstlichen Monatsnamen, vorproduzierte Monatsblöcke oder getrennte zukünftige Pools werden nicht angelegt.
- Der Website-Feed beginnt zufällig mit einem der vier Kartentypen und folgt derselben Reihenfolge wie auf Reddit. Jede Region erscheint einmal pro Seitenaufruf. Die Videos laufen in gemischter Reihenfolge.
- Beim ersten Laden beginnt die Seite oben. Eine frühere Scrollposition wird nicht wiederhergestellt. Beim Öffnen einer anderen Detailkarte steht deren Ansicht ebenfalls oben.
- Vor dem Seitenende werden automatisch weitere Karten geladen. Der manuelle Ladebutton bleibt als barrierearme Rückfallebene erhalten.
- Die Kategorieauswahl bleibt vollständig sichtbar. Änderungen an Datendateien erhalten einen neuen Versionsparameter, damit GitHub Pages keine alte Browserfassung zeigt.
- Jede Detailkarte besitzt einen positiven und einen negativen Bewertungspfeil rechts neben der Kategorie. Der Satz „Diese Karte bewerten“ erscheint nicht.
- Negatives Feedback bietet feste Gründe und ein freies Feld. Gespeichert werden Kartentitel, Kategorie, Zeitpunkt, Bewertung, Quellen und Kommentar.
- Feedback liegt ohne Server nur im Browser. Es wird als Markdown kopiert, heruntergeladen oder über die systemeigene Teilen-Funktion weitergegeben. Die Anwendung behauptet nicht, es selbst an den Autor oder an ein Sprachmodell zu senden.

## Arbeitsweise nach Unterbrechungen

- Compaction, Reconnect oder Content-Filter ändern den aktuellen Auftrag nicht. Nach der Wiederaufnahme werden `git status` und die betroffenen Dateien geprüft; danach geht die Arbeit am letzten offenen Punkt weiter.
- Eine Arbeitszusammenfassung bewahrt den letzten Nutzerauftrag, ausgeführte Änderungen, offene Schritte und die einschlägigen Kategorieregeln. Zeitvorgaben aus älteren Aufträgen werden nicht auf spätere Aufgaben übertragen.
- Nach einem Content-Filter wird derselbe Inhalt nicht erneut ausgegeben. Die Arbeit wird in einem kleineren, sachlich begrenzten Schritt fortgesetzt; lange Originaltexte bleiben beim Nachladen im Browser.
- Abgeschlossene Schritte werden nicht erneut begonnen oder als aktuelle Arbeit ausgegeben.
- Abschluss wird erst gemeldet, nachdem Umfang, Kategorien, Syntax, Medien und angeforderte Funktionen erneut geprüft wurden. Eine Unterbrechung gilt niemals als Abschluss.
- Geprüft wird risikoorientiert: lokale Syntax- und Datenprüfungen für den Bestand, gezielte Funktionsproben für geänderte Abläufe, eine Sichtprüfung neuer Medien. Wiederverwendbare Prüfungen und Schutzmechanismen ersetzen unnötig wiederholte Komplettdurchläufe; fachliche Recherche und sachliche Kontrolle bleiben erforderlich.
