import type { GuideSet } from "./types";

const de: GuideSet = {
  labels: { howToPlay: "So wird gespielt", tips: "Tipps zum Gewinnen", faq: "Häufige Fragen", controls: "Steuerung", modes: "Spielmodi" },
  games: {
    starbattle: {
      intro:
        "Spiel Star Battle kostenlos online: ein Logikrätsel, bei dem jede Zeile, jede Spalte und jede Farbe genau einen Stern hat und sich keine zwei Sterne berühren. Leicht 6×6, Mittel 8×8, Schwer 10×10 und jeden Tag ein neues Tagesrätsel, alle rein logisch lösbar.",
      howTo: [
        "Setz einen Stern in jede Zeile, jede Spalte und jedes Farbfeld.",
        "Sterne dürfen sich nie berühren, auch nicht diagonal.",
        "Tippe ein Feld einmal für einen Punkt (hier kein Stern) und zweimal für einen Stern; zieh, um eine Reihe zu punkten.",
        "Sitzt der letzte Stern regelgerecht, leuchtet das Fenster auf.",
      ],
      tips: [
        "Fang mit den kleinsten Farbfeldern an: Wenige Felder schränken den Stern stark ein.",
        "Jeder Stern schließt seine Zeile, Spalte, Farbe und die acht Felder rundum aus: gleich Punkte setzen.",
        "Passen zwei Farben nur in dieselben zwei Zeilen, kann keine andere Farbe ihren Stern dorthin setzen.",
        "Festgefahren? Tippe auf Hops für Zeig's mir: Er zeigt den nächsten Schritt und erklärt ihn.",
      ],
      faq: [
        ["Was ist Star Battle?", "Ein Logikrätsel auf einem Gitter mit Farbfeldern. Du setzt Sterne so, dass jede Zeile, Spalte und jedes Feld genau einen hat und sich keine Sterne berühren."],
        ["Ist das wie das Damen-Spiel?", "Es folgt denselben Regeln wie die beliebten Damen-Rätsel: einer pro Zeile, Spalte und Feld, ohne Berührung. Hier heißt es wie im Original Star Battle."],
        ["Muss man raten?", "Nein. Jedes Rätsel hat genau eine Lösung, geprüft von einem Löser, der nur logische Schritte nutzt."],
        ["Gibt es ein Tagesrätsel?", "Ja. Jeden Tag um Mitternacht kommt ein neues 8×8-Rätsel, für alle dasselbe."],
        ["Wofür sind die Punkte?", "Ein Punkt markiert ein Feld, auf das kein Stern darf. Ausgeschlossene Felder zu markieren ist der schnellste Weg zu sehen, wo der nächste Stern hin muss."],
      ],
    },
    wordhive: {
      intro:
        "Spiel Buchstabenwabe kostenlos: Sieben Buchstaben sitzen in einer Wabe, und du bildest so viele Wörter wie möglich, immer mit dem goldenen Buchstaben in der Mitte. Jeden Tag eine neue Wabe des Tages und Übungswaben, so viele du willst.",
      howTo: [
        "Tippe die Buchstaben an (oder tippe sie ein) für ein Wort mit 4 oder mehr Buchstaben und drück Eingabe.",
        "Jedes Wort enthält den goldenen Buchstaben in der Mitte; die anderen dürfen sich wiederholen.",
        "Wörter mit 4 Buchstaben zählen 1 Punkt, längere einen Punkt pro Buchstabe, und ein Wort mit allen sieben bringt 7 Punkte extra.",
        "Steig auf von Neu im Stock bis Bienenkönigin. Mit Fleißige Biene ist die Wabe geschafft, und du kannst weiterspielen.",
      ],
      tips: [
        "Probier häufige Endungen wie -EN, -ER, -UNG oder -ISCH mit den Buchstaben der Wabe.",
        "Misch die äußeren Buchstaben: Eine neue Anordnung zeigt übersehene Wörter.",
        "Such früh das Wort mit allen sieben Buchstaben: Es bringt am meisten.",
        "Tippe auf Hops für Zeig's mir: Er verrät die ersten zwei Buchstaben und die Länge eines fehlenden Wortes.",
      ],
      faq: [
        ["Wie spielt man Buchstabenwabe?", "Bilde Wörter aus den sieben Buchstaben der Wabe. Jedes Wort hat mindestens 4 Buchstaben und enthält den Buchstaben in der Mitte."],
        ["Ist das wie Spelling Bee auf Deutsch?", "Ja, es folgt derselben Idee wie die bekannten Spelling-Bee-Wortspiele: sieben Buchstaben, ein Pflichtbuchstabe in der Mitte und Ränge für deine Punkte."],
        ["Welche Wörter zählen?", "Gängige Wörter aus dem Wörterbuch, auch Nomen. Ä, Ö und Ü sind eigene Buchstaben; Wörter mit ß, Namen und Abkürzungen zählen nicht."],
        ["Ist es kostenlos?", "Ja. Spiel kostenlos im Browser, mit einer neuen Wabe jeden Tag."],
        ["Was ist ein Pangramm?", "Ein Wort, das alle sieben Buchstaben der Wabe mindestens einmal benutzt. Jede Wabe hat mindestens eins, und es bringt 7 Bonuspunkte."],
      ],
    },
    tangram: {
      intro:
        "Spiel Tangram kostenlos online: Füll jede Form mit den sieben klassischen Tangram-Teilen, zwei großen Dreiecken, einem mittleren, zwei kleinen, einem Quadrat und einem Parallelogramm. Hunderte Formen, drei Stufen und jeden Tag ein neues Tagestangram.",
      howTo: [
        "Zieh die sieben Teile aus der Ablage in die dunkle Form.",
        "Tippe ein Teil an, um es um ein Achtel zu drehen; Spiegeln dreht das Parallelogramm um.",
        "In der Nähe von Ecken rasten die Teile ein.",
        "Gelöst ist die Form, wenn sie ganz gefüllt ist und nichts übersteht.",
      ],
      tips: [
        "Leg zuerst die zwei großen Dreiecke: Sie füllen die Hälfte jeder Form.",
        "Achte auf spitze 45°-Ecken: Nur ein Dreieck oder das Parallelogramm passt hinein.",
        "Heb das Quadrat und die kleinen Dreiecke für die letzten Lücken auf.",
        "Auf Leicht zeigen Linien in der Form, wo jedes Teil hingehört.",
      ],
      faq: [
        ["Welche sieben Teile hat ein Tangram?", "Zwei große Dreiecke, ein mittleres Dreieck, zwei kleine Dreiecke, ein Quadrat und ein Parallelogramm, alle aus einem Quadrat geschnitten."],
        ["Muss man alle sieben Teile benutzen?", "Ja. Jede Form braucht alle sieben Teile, ohne Überlappung."],
        ["Gibt es nur eine Lösung?", "Manchmal mehrere. Jede Anordnung, die die Form genau füllt, zählt."],
        ["Ist Tangram gut für Kinder?", "Ja. Es schult Formgefühl und räumliches Denken, und auf Leicht helfen Linien in der Form."],
        ["Was ist ein Tangram?", "Ein chinesisches Legespiel: ein Quadrat, in sieben flache Teile geschnitten, die du ohne Überlappung so legst, dass sie eine Form füllen. GameLake hat über 500 Formen und ein Tages-Tangram, das für alle gleich ist."],
        ["Was ändert sich zwischen Leicht, Mittel und Schwer?", "Leicht zeigt die Fugen in der Form, Mittel versteckt sie, und Schwer dreht zusätzlich die Teile in der Ablage, sodass du den Winkel jedes Teils selbst findest."],
      ],
    },
    spotdiff: {
      intro:
        "Spiel Suchbilder kostenlos online: Zwei Bilder sehen gleich aus, aber ein paar Dinge sind anders. Tippe jeden Unterschied auf einem der Bilder an, um das Level zu schaffen. Die Level wiederholen sich nie und laufen in dem Stil, den du trägst: Comicseite, Aquarell-Atelier oder Knete-Diorama.",
      howTo: [
        "Schau von einem Bild zum anderen. Etwas kann fehlen, eine andere Farbe oder Form haben, größer oder kleiner sein, verschoben, andersherum gedreht, oder es gibt mehr oder weniger davon.",
        "Tippe den Unterschied auf einem der Bilder an. Ein Kreis markiert ihn auf beiden, und die Punkte unter den Bildern zählen, was noch fehlt.",
        "Ein falscher Tipp kostet 5 Sekunden, also erst schauen, dann tippen. Finde alle, um das Level zu beenden.",
        "Leicht hat 5 größere Fehler, Normal 7 und Schwer 9 kleinere, feinere. Das Tagesbild ist ein Normal-Bild für alle, ein Versuch am Tag.",
      ],
      tips: [
        "Geh in Streifen vor: erst oben vergleichen, dann die Mitte, dann unten, ein Ding nach dem anderen.",
        "Erst die Farben prüfen, dann zählen (Bücher, Blumen, Kerzen), dann schauen, wohin etwas zeigt.",
        "Auf Schwer such kleine Änderungen: eine ähnliche Farbe, etwas ein bisschen kleiner, ein Buch weniger.",
        "Festgefahren? Tipp Hops an: Er kreist die Gegend ein, in der ein Fehler steckt. Dieser Lauf kommt nicht in die Bestenliste.",
      ],
      faq: [
        ["Wie spielt man Suchbilder?", "Vergleiche zwei fast gleiche Bilder und tippe jede Stelle an, an der sie sich unterscheiden. Finde alle Fehler; ein falscher Tipp kostet 5 Sekunden."],
        ["Wie viele Fehler gibt es?", "Leicht hat 5, Normal 7 und Schwer 9. Das Tagesbild hat 7."],
        ["Wiederholen sich die Level?", "Nein. Jedes Level hat seine eigene Szene und eigene Fehler: Level 12 ist für alle gleich, aber nie gleich wie Level 13."],
        ["Wie schalte ich die anderen Stile frei?", "Die Comicseite ist frei. Das Aquarell-Atelier öffnet sich auf Level 10, das Knete-Diorama auf Level 20; wähl sie auf der Startkarte oder unter Profil › Belohnungen."],
        ["Kann ich mit Freunden spielen?", "Ja. Online teilen sich 2 bis 4 Spieler ein Bild: Wer einen Fehler zuerst antippt, bekommt ihn, ein falscher Tipp friert dich 2 Sekunden ein. Wer die meisten findet, gewinnt."],
      ],
    },
    hidden: {"intro": "Spiel Wimmelbilder kostenlos online: ein Bild voller Sachen und eine Liste, was du finden sollst. Zoome hinein, schau in die Regale und unter die Tische und tippe alles an, sobald du es siehst. Kein Level kommt zweimal, und du spielst in drei Looks, die du freischaltest.", "howTo": ["Wähle, wie schwer: Leicht versteckt 6 Dinge, Mittel 8 und Schwer 10, kleiner und besser versteckt.", "Schau auf die Liste und such im Bild. Mit zwei Fingern oder dem Mausrad zoomen, ziehen zum Umschauen; die kleine Karte zeigt, wo du bist.", "Tippe ein Ding an, sobald du es siehst. Es wird auf der Liste abgehakt und im Bild eingekreist.", "Ein falscher Tipp kostet 5 Sekunden. Finde alles, um das Level zu schaffen."], "tips": ["Geh jedes Regal, jede Theke und den Boden von links nach rechts durch, statt überall gleichzeitig zu suchen.", "Achte auf die Form, nicht auf die Farbe: Die Dinge können jede Farbe haben.", "Dinge können hinter anderen stehen: Ist etwas halb verdeckt, schaut meist die Oberseite heraus.", "Hängst du fest? Tippe auf Hops: Er kreist die Gegend ein, in der ein Ding steckt, und das Level zählt als Übung."], "faq": [["Ist dieses Wimmelbild-Spiel kostenlos?", "Ja. Alle Level, das Tagesbild und das Online-Spiel sind kostenlos, ohne Download."], ["Wiederholen sich die Wimmelbilder?", "Nein. Jedes Level entsteht in einer von 30 Szenen, mit anderem Kram und anderen Dingen zum Finden."], ["Kann ich mit Freunden spielen?", "Ja. Online suchen 2 bis 4 Leute im selben Bild; wer ein Ding zuerst antippt, bekommt es, und ein falscher Tipp friert dich 2 Sekunden ein."], ["Wie schalte ich die anderen Looks frei?", "Der Sticker-Markt ist gratis; der Kuriositätenladen öffnet sich ab Level 10, die Bleistiftbilder ab Level 20."]]},
    applegame: {
      intro:
        "Spiel das Apfelspiel kostenlos online: Zieh einen Rahmen über Äpfel, deren Zahlen zusammen genau 10 ergeben, und sie fallen aus der Kiste. Du hast 2 Minuten, um aus einer Kiste mit 170 Äpfeln so viele wie möglich zu pflücken.",
      howTo: [
        "Drück auf die Kiste und zieh einen Rahmen auf. Jeder Apfel, dessen Mitte im Rahmen liegt, zählt.",
        "Ergeben die Zahlen im Rahmen genau 10, fallen die Äpfel heraus und jeder bringt einen Punkt. Jede andere Summe bewirkt nichts.",
        "Ein Rahmen kann zwei oder zehn Äpfel fassen: 1 + 9, 2 + 3 + 5 und 1 + 1 + 2 + 2 + 4 gehen alle. Leere Stellen zählen nicht.",
        "Klassisch gibt dir 2 Minuten. Entspannt hat keine Uhr und endet, wenn kein Rahmen mehr 10 ergibt. Das Tagesrätsel ist für alle dieselbe Kiste, goldene Äpfel zählen doppelt.",
      ],
      tips: [
        "Große Rahmen mit vielen kleinen Zahlen bringen am meisten: Nimm sie, solange die kleinen Zahlen noch nebeneinander liegen.",
        "Heb dir die leichten Paare (9 + 1, 8 + 2) für später auf; sie stören selten.",
        "Gepflückte Äpfel hinterlassen Lücken, und ein Rahmen kann über eine Lücke greifen und weit entfernte Äpfel verbinden.",
        "Tipp auf Hops für Zeig's mir: Er zeichnet einen Rahmen, der 10 ergibt, und sagt die Rechnung.",
      ],
      faq: [
        ["Wie spielt man das Apfelspiel?", "Zieh einen Rahmen über Äpfel, sodass ihre Zahlen genau 10 ergeben. Diese Äpfel verschwinden und jeder bringt einen Punkt. Schaff so viele wie möglich in 2 Minuten."],
        ["Was ist ein guter Punktestand?", "60 Äpfel geben einen Stern, 90 zwei und 120 drei. Die ganze Kiste zu leeren ist sehr selten."],
        ["Darf ein Rahmen über leere Stellen gehen?", "Ja. Gezählt werden nur die Äpfel, die noch im Rahmen liegen, also darf er Lücken überspannen."],
        ["Kann ich gegen Freunde spielen?", "Ja. Fordere online jemanden heraus: Ihr bekommt dieselbe Kiste, und wer in 2 Minuten mehr Äpfel pflückt, gewinnt."],
      ],
    },
    reaction: {
      intro:
        "Teste deine Reaktionszeit kostenlos: Warte, bis der Bildschirm von Rot auf Grün springt, und tippe dann so schnell du kannst. Nach fünf Versuchen siehst du deine durchschnittliche Reaktionszeit in Millisekunden. Die meisten Menschen liegen zwischen 200 und 300 ms.",
      howTo: [
        "Tippe, um zu starten. Der Bildschirm wird rot: halt still und warte.",
        "Nach einer zufälligen Wartezeit wird er grün. Tippe (oder drück eine Taste), sobald du es siehst.",
        "Tippst du, solange er noch rot ist, zählt der Versuch als zu früh. Fünf Versuche ergeben einen Test, dein Durchschnitt ist das Ergebnis.",
        "Wähle den Test auf der Startkarte: Sehen (Rot zu Grün), Hören (tippe beim Piepton) oder Zielen (tippe ein Ziel an, das irgendwo auf dem Bildschirm erscheint).",
      ],
      tips: [
        "Schau auf die Mitte des Bildschirms, nicht auf deinen Finger, und halte den Finger knapp über dem Glas.",
        "Versuch nicht, den Moment zu erraten: Die Wartezeit ist jedes Mal anders, und zu frühes Tippen kostet den Versuch.",
        "Ein Computer mit Maus oder Tastatur ist meist ein paar Millisekunden schneller als ein Touchscreen.",
        "Die meisten reagieren auf Töne schneller als auf Bilder. Probier beides und vergleiche.",
      ],
      faq: [
        ["Was ist eine gute Reaktionszeit?", "Beim Sehtest ist unter 200 ms sehr schnell, 200 bis 250 ms schnell, und die meisten haben einen Schnitt zwischen 250 und 300 ms."],
        ["Warum ändert sich meine Zeit von Versuch zu Versuch?", "Aufmerksamkeit, Müdigkeit und das Gerät spielen mit. Deshalb nimmt der Test den Durchschnitt aus fünf Versuchen, nicht den besten."],
        ["Beeinflusst mein Handy das Ergebnis?", "Ein wenig. Bildschirme und Touch-Panels kosten ein paar Millisekunden. Vergleiche deine Zeiten auf demselben Gerät."],
        ["Kann ich gegen Freunde antreten?", "Ja. Fordere online einen Freund heraus: Ihr bekommt beide die gleichen fünf Signale im gleichen Moment, und die schnelleren Tipper gewinnen."],
      ],
    },
    wordtiles: {
      intro:
        "Spiel Wörter Legen kostenlos online: das klassische Brett-Wortspiel, bei dem du mit sieben Buchstabensteinen Wörter wie in einem Kreuzworträtsel legst. Leg deine Steine in eine Reihe, die an die Wörter auf dem Brett anschließt, nutze die farbigen Felder, um einen Buchstaben oder das ganze Wort zu verdoppeln oder zu verdreifachen, und leg alle sieben Steine in einem Zug für 50 Punkte extra. Spiel gegen Hops auf Leicht, Normal oder Schwer, gib ein Handy zu zweit weiter, wobei die Steine verdeckt bleiben, oder spiel mit 2 bis 4 Leuten online über einen Link. Jedes Wort wird im Wörterbuch der Seitensprache geprüft, und der Beutel wird zu Beginn einmal gemischt, für alle gleich fair.",
      howTo: [
        "Wähl Hops' Stufe, 2 Spieler auf einem Gerät oder Online und drück Spielen. Du bekommst sieben Steine; das erste Wort liegt auf dem Stern in der Mitte.",
        "Zieh Steine von deiner Bank aufs Brett, oder tipp einen Stein und dann ein Feld an. Tipp einen gelegten Stein an, um ihn zurückzunehmen. Die Steine eines Zugs liegen in einer Reihe oder Spalte ohne Lücke.",
        "Der Legen-Knopf zeigt, was der Zug bringt. Drück ihn: Jedes neue Wort wird geprüft und gezählt, und deine Bank wird aus dem Beutel aufgefüllt.",
        "Festgefahren? Tausch ein paar Steine (solange mindestens sieben im Beutel sind) oder pass. Ist der Beutel leer und legt jemand seinen letzten Stein, endet das Spiel und die meisten Punkte gewinnen.",
      ],
      tips: [
        "Hellblau verdoppelt den Buchstaben, Dunkelblau verdreifacht ihn, Hellrosa verdoppelt das Wort und Pink verdreifacht es. Leg deinen teuersten Buchstaben auf ein Buchstabenfeld, das zwei Wörter bildet.",
        "Kurze Wörter längs an einem anderen zählen doppelt: Jeder Stein bildet auch ein kleines Querwort.",
        "Halt deine Bank ausgewogen: etwa drei Vokale und vier Konsonanten. Tausch eine Bank voller gleicher Buchstaben lieber früh.",
        "Öffne dem nächsten Spieler kein dreifaches Wortfeld. Lässt dein Zug eines in Reichweite, such dir einen ruhigeren Platz.",
        "Alle sieben Steine bringen 50 Punkte extra: Behalte häufige Buchstaben wie E, N und R und arbeite auf ein Wort mit sieben Buchstaben hin.",
      ],
      faq: [
        ["Wie spielt man Wörter Legen?", "Abwechselnd legt ihr auf einem Brett mit 15 × 15 Feldern Wörter aus den sieben Steinen auf eurer Bank. Die Steine liegen in einer Reihe und schließen an Wörter auf dem Brett an, das erste Wort liegt auf dem Stern, und jedes Wort muss im Wörterbuch stehen. Farbige Felder vervielfachen die Punkte, die meisten Punkte gewinnen."],
        ["Wofür ist der Joker?", "Im Beutel sind zwei Joker. Ein Joker wird zu dem Buchstaben, den du beim Legen wählst, zählt aber 0 Punkte."],
        ["Wann endet das Spiel?", "Wenn der Beutel leer ist und jemand seinen letzten Stein legt: Er bekommt die Punkte auf den Bänken der anderen, die sie verlieren. Es endet auch nach sechs Zügen in Folge ohne Punkte."],
        ["Welche Wörter gelten?", "Die aus der Wortliste der Seitensprache: gebräuchliche Wörter und ihre üblichen Formen mit mindestens zwei Buchstaben. Keine Namen, Abkürzungen oder Schimpfwörter."],
        ["Kann ich online mit Freunden spielen?", "Ja. Drück Online auf der Startkarte, um einen Tisch zu öffnen und den Link zu teilen, oder nutz das schnelle Spiel. 2 bis 4 Leute, 90 Sekunden pro Zug; läuft die Zeit ab, ist der Zug gepasst, und Hops füllt leere Plätze."],
        ["Ist es kostenlos?", "Ja, kostenlos auf Handy und Computer, ohne Konto und ohne Download."],
      ],
    },
    wordchain: {
      intro:
        "Spiel die Wortkette kostenlos: Sag ein Wort, das mit dem letzten Buchstaben des vorigen Wortes beginnt, ohne Wiederholungen und innerhalb von 15 Sekunden. Spiel gegen Hops auf Leicht, Normal oder Schwer, reich ein Handy unter 2 bis 4 Spielern herum oder versuch die Tagesaufgabe: dasselbe Startwort für alle und 60 Sekunden für die längste Kette.",
      howTo: [
        "Wähle Hops' Stufe oder die Spielerzahl für ein Gerät und tippe auf Spielen.",
        "Tipp ein Wort, das mit dem roten Buchstaben am Ende des letzten Wortes beginnt, und drück Enter.",
        "Hops (oder der nächste Spieler) antwortet mit einem Wort, das mit deinem letzten Buchstaben beginnt, und so weiter.",
        "Läuft die Zeit ab, gibst du auf oder bleibt die andere Seite ohne Wort, ist die Kette vorbei. Lange Wörter bekommen größere Siegel.",
      ],
      tips: [
        "Ende auf Buchstaben, mit denen wenige Wörter beginnen, etwa x oder y. Auch Hops hat nur 15 Sekunden.",
        "Halte für häufige Buchstaben wie e und n ein paar sichere Wörter bereit, damit du nie hängen bleibst.",
        "Lange Wörter bringen mehr Punkte, aber ein kurzes Wort mit kniffligem Ende kann das Spiel gewinnen.",
        "Auf Schwer darf Hops Killerwörter spielen, auf die fast nichts folgt. Überleg, wo dein Wort ihn hinbringt.",
      ],
      faq: [
        ["Welche Wörter zählen?", "Wörter aus dem Wörterbuch des Spiels mit mindestens drei Buchstaben. Wiederholungen zählen nicht."],
        ["Zählen Umlaute?", "ä, ö und ü zählen wie a, o und u, und ß wie ss."],
        ["Was ist ein Killerwort?", "Ein Wort, auf das kein Wort im Wörterbuch folgen kann. Auf Leicht und Normal wird es abgelehnt, damit es fair bleibt; auf Schwer darf es jeder spielen."],
        ["Gibt es eine Tagesaufgabe?", "Ja. Jeden Tag bekommen alle dasselbe Startwort, und du verkettest 60 Sekunden lang allein. Deine Punkte kommen in die Tagesbestenliste."],
        ["Kann ich Wortkette online mit Freunden spielen?", "Ja. Tippe auf der Startkarte auf Online, um einen Tisch zu öffnen und deinen Freunden den Link zu schicken, oder nutze Schnelles Spiel, um jemanden zu treffen, der in deiner Sprache spielt. 2 bis 4 Personen sind abwechselnd dran; läuft deine Zeit ab oder gibst du auf, bist du raus, und wer zuletzt übrig ist, gewinnt. Hops setzt sich auf freie Plätze."],
      ],
    },
    arrowwords: {
      intro:
        "Spiel Schwedenrätsel online und kostenlos: Die Fragen stehen direkt im Gitter, und jedes Fragefeld zeigt mit einem Pfeil auf sein Wort, waagerecht oder senkrecht. Wähle Leicht, Mittel oder Schwer (Gitter mit 9, 11 und 13 Feldern), spiel das Tagesrätsel, das für alle gleich ist, oder tritt gegen einen Freund an: Ihr bekommt dasselbe Rätsel, und wer es zuerst fehlerfrei füllt, gewinnt. Ohne Anmeldung, ohne Download, auf Handy und Computer.",
      howTo: [
        "Tipp auf ein blaues Fragefeld oder ein weißes Feld, um ein Wort zu wählen. Der Pfeil zeigt, wo das Wort beginnt und in welche Richtung es läuft: → waagerecht, ↓ senkrecht.",
        "Tipp die Antwort über die Tastatur ein. Die Felder des Worts werden gelb, und der Cursor springt nach jedem Buchstaben weiter.",
        "Tipp noch einmal auf dasselbe Feld oder drück die Leertaste, um zwischen dem waagerechten und dem senkrechten Wort zu wechseln. Tab springt zum nächsten Wort.",
        "Füll alle Felder. Ist das Gitter voll, prüft das Spiel es: Falsche Buchstaben werden rot durchgestrichen, ein fehlerfreies Gitter ist gelöst.",
      ],
      tips: [
        "Fang mit den kurzen Wörtern an: Antworten mit zwei oder drei Buchstaben liefern Buchstaben für die langen Wörter, die sie kreuzen.",
        "Umlaute stehen hier als eigene Buchstaben im Feld: BÄR wird mit Ä geschrieben, nicht mit AE.",
        "Am Computer streicht Rätsel prüfen falsche Buchstaben an, ohne etwas zu verraten. Nutz es, bevor du ganz festhängst.",
        "Immer noch fest? Tipp auf Hops' Gesicht, dann trägt er einen richtigen Buchstaben ein. Das Rätsel zählt dann als Übung.",
      ],
      faq: [
        ["Wie funktioniert ein Schwedenrätsel?", "Wähle eine Frage, folge ihrem Pfeil und trag das Wort in die Felder ein, auf die er zeigt. Die Wörter kreuzen sich wie im Kreuzworträtsel, jede Antwort hilft also bei den anderen. Füll alle Felder richtig, um das Rätsel zu lösen."],
        ["Was ist der Unterschied zum Kreuzworträtsel?", "Beim klassischen Kreuzworträtsel stehen die Fragen nummeriert in einer Liste neben dem Gitter. Beim Schwedenrätsel stehen sie im Gitter selbst, und ein Pfeil zeigt auf das passende Wort."],
        ["Ist das Schwedenrätsel kostenlos?", "Ja. Alle Rätsel sind kostenlos, ohne Konto und ohne Download, auf Handy und Computer."],
        ["Gibt es jeden Tag ein neues Rätsel?", "Ja. Jeden Tag bekommen alle dasselbe 9 × 9-Rätsel. Du hast einen Versuch, und wer es löst, hält seine Tagesserie."],
        ["Wie funktioniert das Duell?", "Wähle Duell, schick den Link oder nutze die Schnellsuche. Ihr bekommt im selben Moment dasselbe Rätsel, und wer es zuerst fehlerfrei füllt, gewinnt."],
      ],
    },
    guessfootballer: {
      intro:
        "Spiel Errate den Fußballer kostenlos: Jeden Tag wartet ein Mystery-Spieler in einer Scouting-Akte, und du hast 8 Versuche, ihn zu finden. Jeder Name, den du eingibst, liefert fünf Hinweise: Land, Liga, Verein, Position und Jahrgang. Grün heißt gleich, Orange heißt nah, und Pfeile zeigen, ob er jünger oder älter ist. Jeden Tag gibt es einen neuen Spieler für alle, im Modus Unbegrenzt spielst du weiter, und MATCH SPIELEN setzt dich gegen einen Gegner, der denselben Spieler sucht: Weniger Versuche gewinnen.",
      howTo: [
        "Tippe den Namen eines Fußballers und wähle ihn aus der Liste. In der Akte sind nur Spieler von Vereinen der Premier League, LaLiga, Serie A, Bundesliga und Ligue 1.",
        "Lies die fünf Felder. Grün mit ✓ ist ein Treffer. Orange heißt nah: gleiche Konföderation, höchstens 2 Jahre Unterschied oder ein Verein, für den der Mystery-Spieler früher spielte.",
        "Das Jahrgangsfeld hat einen Pfeil: nach oben heißt später geboren, nach unten früher.",
        "Du hast 8 Versuche. Hops gibt dir zwei Tipps am Tag: erst die Rückennummer, dann den ersten Buchstaben des Namens auf dem Trikot.",
      ],
      tips: [
        "Fang mit einem bekannten Spieler aus einer großen Liga an: Ein Versuch verrät Liga, Position und ungefähres Alter.",
        "Ist die Liga grün, probiere Spieler verschiedener Vereine dieser Liga und achte aufs Vereinsfeld: Orange heißt, er spielte dort.",
        "Die Position ist richtig oder falsch: Wähle Versuche, die auch die unsichere Position prüfen.",
        "Im Match zählt die Zeit nur bei gleich vielen Versuchen: Denk vor jedem Namen nach.",
      ],
      faq: [
        ["Wie spielt man Errate den Fußballer?", "Gib einen Fußballer aus den fünf großen europäischen Ligen ein, und das Spiel zeigt, wie nah er am Mystery-Spieler ist: Land, Liga, Verein, Position und Jahrgang. Finde ihn in 8 Versuchen."],
        ["Woher kommt die Spielerliste?", "Aus Wikidata, der freien Wissensdatenbank: über 2.000 Spieler mit aktuellem Verein in den fünf großen Ligen."],
        ["Ist es kostenlos?", "Ja, auf Handy und Computer ohne Download. MATCH SPIELEN findet in Sekunden einen Gegner."],
      ],
    },
    footballbingo: {
      intro:
        "Spiel Fußball-Bingo kostenlos: Alle 7 Sekunden kommt ein Fußballer-Sticker, und du klebst ihn auf eine Albumseite mit 16 Feldern. Jedes Feld will etwas: einen Verein, für den er gespielt hat, sein Land, seine aktuelle Liga, seine Position, das Jahrzehnt seiner Geburt oder einen Titel wie die WM oder die Champions League. Füll die Seite, bevor deine 3 Leben weg sind. Jeden Tag gibt es eine neue Seite für alle, und MATCH SPIELEN stellt dich gegen einen Gegner mit derselben Seite und demselben Päckchen.",
      howTo: [
        "Öffne das Päckchen. Die LED-Tafel zeigt den aktuellen Sticker, seine 7-Sekunden-Uhr und wie viele der 24 Sticker schon dran waren.",
        "Zieh den Sticker auf ein passendes Feld oder tippe das Feld an. Ein Verein zählt, wenn er dort spielt oder gespielt hat; die Liga ist die aktuelle.",
        "Ein falsches Feld zerreißt eines deiner 3 Leben. Zu langsam, und der Sticker geht ans Ende des Päckchens; beim zweiten Mal ist er weg.",
        "Zwei Tausche schicken einen Sticker sofort zurück. Jeder richtige Sticker in Folge erhöht deine Serie bis x5.",
      ],
      tips: [
        "Füll zuerst die schweren Felder: Ein kleiner Verein oder ein Titel passt zu wenigen Spielern.",
        "Jedes Feld hat mindestens einen eigenen Spieler im Päckchen.",
        "Ein falsches Feld stoppt die Uhr nicht: Im Zweifel kostet ein Tausch weniger als ein Leben.",
      ],
      faq: [
        ["Wie spielt man Fußball-Bingo?", "Alle 7 Sekunden kommt ein Fußballer, und du klebst ihn auf ein passendes Feld: Verein, Land, Liga, Position, Jahrzehnt oder Titel. Füll alle 16 Felder, bevor 3 Leben weg sind."],
        ["Gibt es jeden Tag ein neues Bingo?", "Ja. Die Tagesseite ist für alle gleich, und du hast einen Versuch."],
      ],
    },
    goalkeeper: {
      intro:
        "Spiel Torwart kostenlos online: Du stehst an einem regnerischen Abend unter Flutlicht im Tor, und ein Schütze nach dem anderen probiert es gegen dich. Jeder läuft anders an, und der Anlauf ist dein bester Hinweis: ein langer Anlauf heißt Wucht, ein langsamer einen platzierten Schuss oder einen Lupfer, ein schräger Anlauf dreht den Ball nach außen. Hechte, fang, nimm einen flachen Ball vom Rasen auf oder lenk einen Schuss in den Winkel um den Pfosten. Nach drei Toren ist deine Runde vorbei. SPIELEN sucht dir einen Gegner, der genau dieselben Schüsse hält: Wer mehr hält, gewinnt.",
      howTo: [
        "Am Handy halte es quer und wische vom Torwart dorthin, wo der Ball hinfliegt: Je länger die Bewegung, desto weiter streckt er sich. Ein kurzes Tippen lässt ihn sich für einen Schuss auf den Mann breit machen.",
        "Am Computer drück die Pfeiltasten oder W A S D (zwei zusammen für eine Ecke, zum Beispiel oben und links), klick auf die Stelle im Tor, die du abdecken willst, oder drück die Leertaste, um dich breit zu machen.",
        "Du kannst dich vor dem Schuss entscheiden: Er wählt seine Seite und springt in dem Moment, in dem der Schütze schießt. Wartest du den Schuss ab, springt er sofort, etwas schneller, wenn der Ball schon nah ist, aber nur bis zu einer Grenze.",
        "Zwei Handschuhe am Ball halten ihn fest: gefangen, im Flug gefangen oder flach aufgenommen. Ein Handschuh oder die Fingerspitzen lenken ihn weg. Am Pfosten vorbei oder über die Latte gelenkt ist trotzdem eine Parade.",
        "Jede Parade bringt 100 Punkte; ein gefangener Ball 30 mehr, eine Parade mit den Fingerspitzen 50 und eine aus dem Winkel 50. Paraden am Stück heben den Serienmultiplikator bis auf das Fünffache.",
      ],
      tips: [
        "Achte in den letzten Schritten auf die Hüfte des Schützen. Meist zeigt sie, wohin der Ball geht, aber beim Schlitzohr lügt sie: Gegen ihn wartest du den Schuss ab.",
        "Flache Schüsse neben den Pfosten sind am schwersten zu erreichen. Gegen den Knipser gehst du früh runter, nicht spät.",
        "Fernschüsse flattern und senken sich am Ende. Spring nicht beim ersten Blick auf den Ball: Gib ihm einen Moment.",
        "Einen Ball, den du nicht festhalten kannst, lenkst du besser zur Seite als zurück in die Mitte. Zieh deinen Sprung ein Stück außen an der Flugbahn vorbei.",
        "Die Parade des Tages hat fünfzehn Schüsse, für alle dieselben. Hops kann zeigen, wo jeder Schuss die Linie überquert, dann zählt deine Runde aber als Training.",
      ],
      faq: [
        ["Wie spielt man das Torwart-Spiel?", "Wisch (am Handy) oder nutze die Pfeiltasten oder einen Klick (am Computer), um in Richtung des Schusses zu hechten, und tipp oder drück die Leertaste, um dich breit zu machen. Halte so viele Schüsse am Stück wie möglich; drei Gegentore beenden die Runde."],
        ["Gibt es jeden Tag eine neue Torwart-Aufgabe?", "Ja. Die Parade des Tages gibt allen einmal am Tag dieselben fünfzehn Schüsse, und deine Punkte kommen auf die Tages-Bestenliste."],
        ["Gegen wen spiele ich?", "SPIELEN sucht dir einen Gegner, der genau dieselben Schüsse bekommt wie du; wer mehr Paraden schafft, gewinnt, und das Ergebnis zählt auf der Online-Bestenliste. Mit Freund spielen gibt dir einen Code, den du jemandem schickst, den du kennst."],
        ["Ist es kostenlos?", "Ja. Torwart ist am Handy und am Computer kostenlos, ohne Download und ohne Anmeldung."],
      ],
    },
    footballquiz: {
      intro:
        "Spiel das Fußball-Quiz kostenlos: ein Elfmeterschießen, bei dem jeder Schuss eine Frage über Fußballer ist. Die vier Antworten stehen in den vier Ecken des Tors; die richtige ist ein Tor, eine falsche hält der Torwart. Gefragt wird nach Vereinen, Nationalteams, Ligen, Positionen, Alter, Kadern und WM- oder Champions-League-Siegern. Schieß die zehn Elfer des Tages oder spiel ein Match: fünf Schüsse für jeden, dann Sudden Death.",
      howTo: [
        "Lies die Frage und tippe die Antwort in der Ecke an, in die du schießen willst. Am Computer gehen auch die Tasten 1 bis 4.",
        "Du hast 8 Sekunden pro Schuss. Richtig ist Tor, falsch oder keine Antwort ist gehalten.",
        "Im Match schießt ihr abwechselnd. Beim Schuss des Gegners hältst du, wenn du vor ihm richtig antwortest.",
        "Nach fünf Schüssen gewinnt, wer mehr trifft; bei Gleichstand Sudden Death.",
      ],
      tips: [
        "Vereinsfragen zählen alle Vereine, für die er gespielt hat.",
        "Die Liga ist die, in der er jetzt spielt.",
        "Beim Schuss des Gegners zählt nur Tempo.",
      ],
      faq: [
        ["Wie funktioniert das Elfmeterschießen im Quiz?", "Jeder Elfer ist eine Frage mit vier Antworten in den Ecken. Richtig ist Tor, falsch ist gehalten."],
        ["Gibt es jeden Tag ein neues Quiz?", "Ja, zehn gleiche Elfer für alle, ein Versuch am Tag."],
      ],
    },
    gkquiz: {
      intro:
        "Spiel das Allgemeinwissen-Quiz kostenlos online: zehn Fragen am Tag zu Wissenschaft, Geschichte, Geografie, Kunst und Büchern, Sport, Natur, Essen und Weltraum. Jede Frage hat vier Antworten und 15 Sekunden; eine richtige Antwort bringt 100 Punkte und bis zu 50 mehr für Tempo, und danach erscheint ein kurzer Fakt. Das Quiz des Tages ist für alle gleich und wechselt um Mitternacht, Übungsrunden sind immer offen, und MATCH SPIELEN bringt dich gegen einen Gegner mit denselben zehn Fragen.",
      howTo: [
        "Lies die Frage und tipp eine der vier Antworten an, bevor die Zeit abläuft. Am Computer gehen auch die Tasten 1 bis 4.",
        "Eine richtige Antwort bringt 100 Punkte und bis zu 50 mehr für Tempo. Falsch oder keine Antwort bringt nichts.",
        "Nach jeder Antwort wird die richtige grün, und ein kurzer Fakt erscheint. Tipp auf Weiter für die nächste Frage.",
        "Einmal am Tag kann Hops im Quiz des Tages oder in einer Übungsrunde zwei falsche Antworten streichen. Richtig mit seiner Hilfe zählt die Hälfte.",
      ],
      tips: [
        "Antworte, sobald du sicher bist: Der Tempo-Bonus sinkt jede Sekunde, und über zehn Fragen macht das viel aus.",
        "Lies alle vier Antworten, bevor du tippst. Die falschen sehen richtig aus, etwa ein Nachbarland oder ein Maler derselben Zeit.",
        "Heb dir Hops' Hilfe für ein schweres Thema auf: Es gibt sie nur einmal am Tag.",
        "Das Register am Computer (oder die Endkarte am Handy) zeigt, welche Themen du richtig hattest. Üb die anderen in Übungsrunden.",
      ],
      faq: [
        ["Wie funktioniert das Allgemeinwissen-Quiz?", "Jeden Tag gibt es zehn Fragen aus acht Themen mit je vier Antworten und 15 Sekunden. Eine richtige Antwort bringt 100 Punkte plus bis zu 50 für Tempo, das Maximum sind also 1.500."],
        ["Gibt es jeden Tag neue Quizfragen?", "Ja. Die zehn Fragen des Tages sind für alle gleich und wechseln um Mitternacht. Die 200 Fragen kommen in jeder Runde in neuer Reihenfolge, du siehst also wochenlang keine doppelt."],
        ["Kann ich mit Freunden spielen?", "Ja. Mit Freunden spielen gibt dir einen Code und einen Link; ihr bekommt dieselben zehn Fragen, auch in verschiedenen Sprachen, und mehr Punkte gewinnen."],
        ["Wer schreibt die Fragen?", "Sie sind für GameLake geschrieben und mit Nachschlagewerken geprüft, mit einem kurzen Fakt zu jeder Antwort. Jede Frage gibt es in allen zwölf Sprachen der Seite."],
      ],
    },
    footballgrid: {
      intro:
        "Spiele Football Grid kostenlos: Fußball Tic Tac Toe, bei dem jedes Feld eine Frage ist. Jede Zeile und jede Spalte ist ein Land, ein Verein oder ein Erfolg wie der WM-Titel, und du nennst einen Fußballer, der zu beidem passt. Jeden Tag gibt es ein neues Raster für alle, je seltener deine Antworten, desto besser dein Ergebnis, und MATCH SPIELEN stellt dich in einem 1 gegen 1 gegen einen Gegner, bei dem drei Felder in einer Reihe gewinnen.",
      howTo: [
        "Tippe auf ein leeres Feld. Die Abzeichen über der Spalte und am Anfang der Zeile sagen, was der Spieler braucht: einen Verein in seinen Trikotfarben, eine Landesflagge oder einen Pokal.",
        "Gib einen Namen ein und wähle ihn aus der Liste. Er zählt, wenn er für den Verein spielte (irgendwann in seiner Karriere), das Land vertritt oder den Titel gewann.",
        "Das Tagesraster gibt dir zwölf Versuche für neun Felder: Ein falscher Name kostet einen Versuch, und jeder Spieler darf nur einmal vorkommen.",
        "MATCH SPIELEN sucht einen Gegner. Ihr seid abwechselnd dran: Tippe auf ein freies Feld und nenne einen Spieler, um es zu holen. Ein falscher Name oder 20 Sekunden Stille geben den Zug ab, und drei in einer Reihe (oder die meisten Felder) gewinnen.",
      ],
      tips: [
        "Fang mit dem Feld an, das du am besten kennst. Jedes gefüllte Feld öffnet das Raster und spart Versuche für die schweren.",
        "Denk an Spieler, die oft gewechselt haben: Ein viel gereister Stürmer passt oft zu zwei Vereinen zugleich.",
        "Die Seltenheit ist der Anteil der Spieler, die denselben Namen wählten. Ein Star ist sicher, ein vergessener bringt mehr.",
        "Im Match liegt das mittlere Feld in vier Reihen: Nimm es früh und blocke das Feld, das dein Gegner braucht, bevor du dein eigenes jagst.",
      ],
      faq: [
        ["Wie spielt man Fußball Tic Tac Toe?", "Jedes Feld liegt dort, wo sich eine Zeile und eine Spalte kreuzen. Nenne einen Fußballer, der zu beidem passt, etwa einen Brasilianer, der bei Real Madrid spielte. Im Tagesraster füllst du alle neun Felder; im Match holen zwei Spieler abwechselnd Felder, drei in einer Reihe gewinnen."],
        ["Woher kommt die Spielerliste?", "Aus Wikidata und den Listen der Welt- und Champions-League-Sieger der Wikipedia: über 23.000 Fußballer, die für die 48 größten Vereine spielten."],
        ["Was bedeutet die Prozentzahl?", "Sie zeigt, wie viele Spieler heute diesen Fußballer für das Feld gewählt haben. 5 % oder weniger gelten als selten, und deine Seltenheit zählt alle Felder zusammen (100 für ein verpasstes): niedriger ist besser."],
        ["Ist es kostenlos, und wer ist mein Gegner?", "Es ist kostenlos auf Handy und Computer, ohne Download. MATCH SPIELEN findet in Sekunden einen Gegner, und Mit Freund spielen gibt dir einen Code zum Verschicken."],
      ],
    },
    colorlines: {
      intro:
        "Spiel Farbkugeln kostenlos: Schieb Glaskugeln über ein Brett mit 9 × 9 Feldern und bring fünf oder mehr einer Farbe in eine Reihe, Spalte oder Diagonale, damit sie verschwinden und Punkte bringen. Jeder Zug, der nichts abräumt, bringt drei neue Kugeln, und das Brett füllt sich langsam. Wähl Leicht, Normal oder Schwer, spiel das Tagesbrett, das für alle gleich ist, oder fordere Freunde zu 75 Zügen mit denselben Kugeln heraus.",
      howTo: [
        "Tipp eine Kugel an, um sie anzuheben, dann ein freies Feld. Sie rollt nur hin, wenn freie Felder einen Weg bilden (hoch, runter, links, rechts).",
        "Bring fünf oder mehr Kugeln einer Farbe in eine Reihe, Spalte oder Diagonale: Sie verschwinden und bringen Punkte.",
        "Räumt dein Zug nichts ab, fallen die drei angezeigten Kugeln auf zufällige freie Felder.",
        "Das Spiel endet, wenn das Brett voll ist. Leicht hat fünf Farben, Normal sechs und Schwer sieben.",
      ],
      tips: [
        "Halte die Mitte frei: Kugeln in den Ecken lassen sich schwer bewegen.",
        "Bau zwei oder drei Reihen gleichzeitig, jeweils ein oder zwei Kugeln vor dem Ziel.",
        "Schau vor dem Zug auf die nächsten drei und lass Platz für die Farbe, die kommt.",
        "Kommst du nicht weiter? Tipp auf Hops' Gesicht: Er zeigt einen guten Zug, dann zählt das Spiel aber als Übung.",
      ],
      faq: [
        ["Wie spielt man Farbkugeln?", "Du schiebst pro Zug eine Kugel auf ein freies Feld, das sie erreichen kann. Fünf oder mehr einer Farbe in einer Linie verschwinden und bringen Punkte. Ohne Abräumen kommen drei Kugeln dazu; ist das Brett voll, ist das Spiel vorbei."],
        ["Wie viele Punkte bringt eine Reihe?", "Fünf Kugeln bringen 10 Punkte, sechs 12, sieben 16, acht 22 und neun 30."],
        ["Ist es kostenlos?", "Ja, kostenlos auf Handy und Computer, ohne Konto und ohne Download."],
        ["Wie funktioniert das Duell?", "Du und ein Freund bekommt dieselben Kugeln an denselben Stellen. Jeder spielt 75 Züge, die meisten Punkte gewinnen."],
      ],
    },
    colorbynumber: {
      intro:
        "Spiel Malen nach Zahlen kostenlos online: Wähle eine Farbe, male jedes Feld mit ihrer Zahl aus und sieh zu, wie das Bild entsteht. 25 Bilder, für GameLake gezeichnet, in drei Größen, jeden Tag ein neues Bild und ein Modus, in dem bis zu vier Freunde dasselbe Bild zusammen malen.",
      howTo: [
        "Wähle auf der Startkarte eine Größe (20, 32 oder 48 Felder pro Seite) und ein Bild aus der Galerie, oder drück Losmalen.",
        "Tipp auf eine Farbe. Ihre Felder leuchten in einem zarten Ton, damit du sie findest.",
        "Tipp auf ein Feld mit dieser Zahl, um es zu malen, oder zieh über eine ganze Fläche. Nur Felder mit der richtigen Zahl nehmen die Farbe an.",
        "Ist eine Farbe fertig, wird die nächste für dich gewählt. Mal jedes Feld aus, um das Bild zu vollenden.",
      ],
      tips: [
        "Zieh entlang der Reihen: Ein Wisch malt alle passenden Felder unter deinem Finger und lässt den Rest aus.",
        "Spreiz zwei Finger, nutz das Mausrad oder die Tasten + und -, um die großen 48 × 48-Bilder zu vergrößern; die Tasten 1 bis 9 wählen Farben.",
        "Die letzten Felder fehlen? Tipp auf Hops: Er zeigt auf das nächste und holt es ins Bild.",
        "Dein Fortschritt wird bei jedem Bild gespeichert. Du kannst eins halb fertig lassen und später weitermalen.",
      ],
      faq: [
        ["Wie funktioniert Malen nach Zahlen?", "Jedes Feld im Bild hat eine Zahl, und jede Zahl ist eine Farbe in der Liste. Wähl eine Farbe, mal alle Felder mit ihrer Zahl aus, und das Bild entsteht, während sich die Farben füllen."],
        ["Ist es kostenlos?", "Ja. Alle Bilder und Größen sind kostenlos, ohne Konto und ohne Download, auf Handy oder Computer."],
        ["Kann ich mit Freunden malen?", "Ja. Wähl Zusammen malen, schick den Link, und bis zu vier Leute malen gleichzeitig dasselbe Bild, jeder mit einem Pinsel und einem Zeiger, den die anderen sehen. Auf leeren Plätzen malt Hops mit."],
        ["Gibt es ein Bild des Tages?", "Ja. Alle bekommen jeden Tag dasselbe Bild in der Größe Normal. Mal es fertig, um deine tägliche Serie zu halten."],
      ],
    },
    stop: {
      intro:
        "Spiel Stadt Land Fluss online und kostenlos: ein Buchstabe, acht Kategorien und ein Wettlauf, sie alle zu füllen. Schreib ein Land, eine Stadt, ein Tier und mehr mit diesem Anfangsbuchstaben und drück STOPP, bevor es jemand anders tut. Gegen Hops auf Leicht, Normal oder Schwer, mit dem Buchstaben des Tages oder online mit 2 bis 8 Freunden.",
      howTo: [
        "Wähl Hops' Stufe und drück Spielen. Auf der goldenen Kachel erscheint ein Buchstabe.",
        "Schreib zu jeder Kategorie eine Antwort mit diesem Anfangsbuchstaben. Der grüne Haken zeigt, dass der Anfang stimmt.",
        "Sind alle acht gefüllt, drück STOPP. Die anderen haben noch drei Sekunden für ihr Wort.",
        "Dann wird verglichen: eine Antwort, die sonst niemand hat, gibt 10 Punkte, eine doppelte 5, eine leere oder falsche 0. Ein Spiel hat fünf Buchstaben.",
      ],
      tips: [
        "Füll zuerst die leichten Kategorien (Vornamen, Länder, Tiere) und komm dann zu den schweren zurück.",
        "Ausgefallene Antworten zählen doppelt: Malta schlägt Mexiko, wenn alle Mexiko schreiben.",
        "Behalte die anderen im Blick: Ist jemand fast fertig, schreib lieber in jede Zeile etwas als das perfekte Wort.",
        "Farben und Dinge im Haus sind bei manchen Buchstaben knapp. Farbtöne zählen: Magenta, Mint, Mauve.",
      ],
      faq: [
        ["Wie spielt man Stadt Land Fluss?", "Ein Buchstabe wird gezogen, und alle schreiben zu jeder Kategorie ein Wort mit diesem Anfang: Stadt, Land, Fluss, Tier, Name … Wer zuerst alles hat, ruft STOPP, und Antworten, die nur einer hat, bringen am meisten."],
        ["Gibt es hier auch Fluss als Kategorie?", "Unsere Runden ziehen acht von zehn Kategorien: Land, Stadt, Tier, Obst oder Gemüse, Vorname, Beruf, Essen, Kleidung, Ding im Haus und Farbe."],
        ["Was, wenn meine Antwort nicht anerkannt wird?", "Hops prüft die Antworten mit seinem Notizbuch. Fehlt deine, obwohl sie stimmt, tipp auf Gilt: Sie zählt, und das Spiel wird zum Übungsspiel, damit die Bestenliste fair bleibt."],
        ["Kann ich mit Freunden online spielen?", "Ja. Tipp auf der Startkarte auf Online und schick den Link. 2 bis 8 Leute bekommen denselben Buchstaben, niemand sieht die Wörter der anderen vor dem Ende, und jeder kann eine zweifelhafte Antwort streichen. Freie Plätze übernimmt Hops."],
        ["Gibt es eine Tagesaufgabe?", "Ja. Jeden Tag bekommen alle denselben Buchstaben und dieselben Kategorien, mit 90 Sekunden Zeit. Deine Punkte kommen auf die Tagesbestenliste."],
      ],
    },
    yutnori: {
      intro:
        "Spiel Yut Nori kostenlos online, das koreanische Brettspiel zum Mondneujahr (Seollal). Wirf vier Holzstäbe, zieh deine vier Figuren über das Brett mit 29 Feldern und bring alle vor den anderen nach Hause. Spiel gegen Hops auf Leicht, Normal oder Schwer, abwechselnd mit 2 bis 4 Spielern an einem Gerät oder online mit Freunden.",
      howTo: [
        "Tippe auf Stäbe werfen. Die flachen Seiten oben ergeben den Zug: Do 1, Gae 2, Geol 3, Yut 4 (alle vier) und Mo 5 (keine). Liegt nur der markierte Stab flach oben, ist es Back-do: ein Feld zurück.",
        "Yut und Mo werfen noch einmal, ein Zug kann also mehrere Würfe sammeln. Nutze sie in beliebiger Reihenfolge: Wurf wählen, dann die Figur antippen. Am Handy zeigt das erste Tippen, wo sie landet, das zweite zieht.",
        "Landest du auf einer fremden Figur, muss sie zurück zum Start, und du wirfst noch einmal. Landest du auf einer eigenen, werden sie gestapelt und ziehen fortan zusammen.",
        "Bleib genau auf einer Ecke stehen, dann nimmt die Figur beim nächsten Mal die Abkürzung durch die Mitte. Wer über die Startecke hinauszieht, ist zu Hause. Wer zuerst alle vier Figuren heimbringt, gewinnt.",
      ],
      tips: [
        "Auf der ersten Ecke (5 Felder) zu landen ist der beste Wurf: Die Diagonale durch die Mitte verkürzt den Weg von 20 auf 11 Felder.",
        "Stapel sind schnell, aber riskant: Ein Schlag schickt alle Figuren des Stapels zurück.",
        "Heb dir Back-do für eine Figur kurz nach dem Start auf: Ein Feld zurück stellt sie auf die Startecke, einen Schritt vor dem Ziel.",
        "Mit mehreren gesammelten Würfen nimmst du den großen, um eine Ecke zu erreichen, und die kleinen zum Schlagen.",
      ],
      faq: [
        ["Wie viele Figuren hat jeder?", "Vier. Sie warten neben dem Brett, bis ein Wurf sie hereinholt."],
        ["Was ist Back-do?", "Wenn nur der markierte Stab flach oben liegt: Eine Figur zieht ein Feld zurück. Ohne Figur auf dem Brett passiert nichts."],
        ["Kann ich mit Freunden spielen?", "Ja. Bis zu vier Spieler abwechselnd an einem Gerät oder online: Lade Freunde ein oder nutze das schnelle Spiel, Hops füllt freie Plätze."],
        ["Ist es fair?", "Jeder Wurf ist Zufall. Online wirft der Tisch die Stäbe, niemand kann sich einen Wurf aussuchen."],
      ],
    },
    shogi: {
      intro:
        "Spiel Shogi kostenlos online, das japanische Schach. Jede Seite hat einen König, zwei Gold- und zwei Silbergeneräle, zwei Springer, zwei Lanzen, einen Turm, einen Läufer und neun Bauern auf einem Brett von 9 mal 9. Das Besondere: Geschlagene Figuren wechseln die Seite und können wieder eingesetzt werden. Spiel gegen Hops auf Leicht, Normal oder Schwer, zu zweit an einem Gerät oder online mit Freunden.",
      howTo: [
        "Wähle Hops' Stufe und tippe auf Spielen. Du bist Sente (▲) und ziehst zuerst von unten.",
        "Tippe eine deiner Figuren an: Grüne Felder zeigen, wohin sie kann. Tippe eins an, um zu ziehen.",
        "Geschlagene Figuren kommen auf deinen Figurenständer (Komadai). Tippe dort eine an und dann ein freies Feld, um sie einzusetzen.",
        "Zieht eine Figur in die letzten drei Reihen, darin oder hinaus, darf sie befördert werden: Das Brett fragt. Bauern, Lanzen und Springer, die sonst keinen Zug mehr hätten, müssen befördert werden.",
        "Setz den König matt, um zu gewinnen. Du darfst deinen König nicht im Schach lassen, keine zwei unbeförderten Bauern auf einer Linie haben und nicht durch einen eingesetzten Bauern mattsetzen.",
      ],
      tips: [
        "Bau eine Burg: Bring deinen König hinter Gold und Silber zur Seite, bevor du angreifst.",
        "Turm und Läufer sind deine stärksten Figuren; befördert werden sie zu Drache und Drachenpferd, die zusätzlich ein Feld in jede Richtung ziehen.",
        "Eine Figur in der Hand ist oft mehr wert als eine auf dem Brett: Du setzt sie genau dort ein, wo es wehtut.",
        "Nutze beim Lernen den Tipp: Hops zeigt einen guten Zug und erklärt ihn. Zurücknehmen macht deinen letzten Zug rückgängig.",
      ],
      faq: [
        ["Was unterscheidet Shogi vom Schach?", "Geschlagene Figuren kommen als deine eigenen zurück, die meisten werden in den letzten drei Reihen befördert, und es gibt weder Rochade noch Patt: Wer keinen legalen Zug hat, verliert."],
        ["Was bringt die Beförderung?", "Bauer, Lanze, Springer und Silber ziehen befördert wie Gold. Der Turm bekommt einen Diagonalschritt (Drache), der Läufer einen geraden (Drachenpferd). Gold und König werden nie befördert."],
        ["Was ist Nifu?", "Du darfst keine zwei eigenen unbeförderten Bauern auf derselben Linie haben, also keinen Bauern dort einsetzen, wo schon einer steht."],
        ["Was, wenn sich die Stellung wiederholt?", "Viermal dieselbe Stellung ist Sennichite, ein Remis, außer eine Seite hat mit jedem Zug Schach gegeben: Dann verliert sie."],
      ],
    },
    go: {
      intro:
        "Spiele Go kostenlos online, das uralte Brettspiel um Gebiet. Zwei Spieler setzen abwechselnd schwarze und weiße Steine auf die Schnittpunkte; Steine ziehen nie, aber eine Gruppe ohne freien Nachbarpunkt wird geschlagen. Wer mehr vom Brett umschließt, gewinnt. Spiele auf 9×9, 13×13 oder 19×19 gegen Hops auf Leicht, Normal oder Schwer, zu zweit an einem Gerät oder mit Freunden online.",
      howTo: [
        "Wähle die Brettgröße und Hops' Stufe und tippe auf Spielen. Du hast Schwarz und beginnst.",
        "Tippe einen Punkt an, um einen Stein zu setzen (auf dem Handy zeigt der erste Tipp den Stein, der zweite setzt ihn).",
        "Die freien Punkte neben einer Gruppe sind ihre Freiheiten. Besetzt du die letzte, wird die Gruppe geschlagen und ihre Steine kommen als Gefangene in deine Schale.",
        "Du darfst keinen Stein ohne Freiheiten setzen, außer er schlägt etwas, und einen einzelnen Stein nicht sofort zurückschlagen (Ko): spiel erst woanders.",
        "Wenn nichts Großes mehr übrig ist, passe. Zweimal Passen hintereinander beendet das Spiel: Gebiet und Gefangene zählen, Weiß bekommt 6,5 Punkte Komi, weil es als Zweiter zieht.",
      ],
      tips: [
        "Beginne in den Ecken, dann an den Rändern: Dort machen Steine am günstigsten Gebiet.",
        "Halte deine Gruppen verbunden und gib jeder Platz für zwei getrennte Augen: Eine Gruppe mit zwei Augen kann nie geschlagen werden.",
        "Zähle vor dem Angriff die Freiheiten. Wer mehr hat, gewinnt meist das Rennen ums Schlagen.",
        "Nutze den Tipp beim Lernen: Hops markiert einen guten Punkt und sagt warum. Zurück nimmt deinen letzten Zug zurück. Fang mit 9×9 an.",
      ],
      faq: [
        ["Wie gewinnt man Go?", "Mit mehr Punkten am Ende: die freien Punkte, die deine Steine umschließen (Gebiet), plus die geschlagenen Steine. Weiß bekommt 6,5 Punkte Komi, daher gibt es kein Unentschieden."],
        ["Was ist Ko?", "Wenn ein einzelner Stein einen einzelnen Stein schlägt und sofort zurückgeschlagen werden könnte, muss der andere erst woanders spielen. So wiederholt sich das Spiel nicht endlos."],
        ["Mit welcher Brettgröße fange ich an?", "9×9 dauert etwa zehn Minuten und bringt dir die Regeln schnell bei. 13×13 ist der nächste Schritt, 19×19 das volle Turnierbrett."],
        ["Wie werden tote Steine gezählt?", "Wenn beide passen, zählt GameLake das Brett für euch: Steine, die nicht entkommen können, werden als Gefangene entfernt und ihre Punkte zählen als Gebiet. Die Schlussansicht zeigt das Gebiet jeder Seite."],
      ],
    },
    janggi: {
      intro:
        "Spiel Janggi kostenlos online, das koreanische Schach. Jede Seite hat einen General im Palast, zwei Wächter, zwei Elefanten, zwei Pferde, zwei Wagen, zwei Kanonen und fünf Soldaten auf einem Brett mit 9 mal 10 Punkten. Setz den anderen General fest, bevor deiner fällt. Spiel gegen Hops auf Leicht, Normal oder Schwer, zu zweit an einem Gerät oder online mit einem Freund.",
      howTo: [
        "Wähle Hops' Stufe und deine Aufstellung (auf welcher Seite Pferde und Elefanten beginnen) und tippe auf Spielen. Grün (Cho) beginnt.",
        "Tippe eine deiner Figuren an: Punkte zeigen, wohin sie kann, ein Ring markiert, was du schlagen kannst. Tippe einen Punkt, um zu ziehen.",
        "General und Wächter bleiben im Palast und ziehen einen Punkt entlang seiner Linien, auch diagonal. Der Wagen zieht beliebig weit gerade. Die Kanone muss genau eine Figur überspringen, nie eine andere Kanone.",
        "Pferde ziehen einen Punkt gerade und einen diagonal, Elefanten einen gerade und zwei diagonal. Eine Figur im Weg blockiert sie. Soldaten ziehen vorwärts oder zur Seite.",
        "Schachmatt gewinnt. Ohne Schach darfst du passen. Stehen sich die Generäle auf einer freien Linie gegenüber, muss der nächste Zug das brechen, sonst entscheiden die Punkte.",
      ],
      tips: [
        "Die Wagen sind deine stärksten Figuren: Öffne früh ihre Linien und bring sie in die Mitte.",
        "Die Kanone braucht einen Schirm. Lass eine Figur davor stehen, um anzugreifen, und nimm den Schirm weg, wenn eine fremde Kanone auf dich zielt.",
        "Achte auf die Diagonalen im Palast: Wagen, Kanonen und Soldaten brechen dort ein.",
        "Tausche Figuren, wenn du nach Punkten vorne liegst; Rot (Han) startet mit 1,5 Punkten Vorsprung, weil es als Zweites zieht.",
      ],
      faq: [
        ["Ist Janggi dasselbe wie chinesisches Schach?", "Beide haben einen gemeinsamen Vorfahren und fast dieselben Figuren, aber Janggi hat keinen Fluss, die Kanone springt immer, Elefanten ziehen weiter und der General beginnt in der Mitte des Palasts."],
        ["Wie viel sind die Figuren wert?", "Wagen 13, Kanone 7, Pferd 5, Elefant 3, Wächter 3, Soldat 2. Rot bekommt 1,5 dazu, weil es als Zweites zieht, also gibt es kein Unentschieden."],
        ["Kann ich passen?", "Ja, wenn du nicht im Schach stehst. Passen beide nacheinander, entscheiden die Punkte."],
        ["Was ist Bikjang?", "Wenn sich die beiden Generäle auf einer Linie ohne etwas dazwischen gegenüberstehen. Die andere Seite muss das im nächsten Zug brechen, sonst entscheiden die Punkte."],
      ],
    },
    lanternnight: {
      intro:
        "Spiele Lantern Night kostenlos online: ein Idle-Clicker über Kettenreaktionen, in einer 3D-Kanalstadt in der Festnacht. Die Stadt beginnt dunkel, mit ein paar Papierlaternen an einer Schnur und einer Pfostenlaterne am Kai. Tippe auf eine Laterne, und ihr Schein zündet jede Laterne in Reichweite an; die zünden ihre Nachbarn an, und die Flamme läuft weiter. Jede angezündete Laterne bringt Licht, und jede in einer Kette bringt etwas mehr als die davor, also ist ein guter Tipp mehr wert als hundert schnelle. Gib Licht für mehr Laternen, längeren Schein und Anzünder aus, die weitermachen, während du weg bist. Lange Ketten schicken Himmelslaternen hoch, und ist der Himmel voll, zieht das Fest in eine neue Stadt. Kein Download.",
      howTo: [
        "Drück auf Spielen und tippe auf eine Laterne. Ihr Schein zündet die Nachbarn an, die zünden die nächsten an: Die Länge der Kette steht über der Stadt.",
        "Öffne unten den Reiter Laternen und kauf Papierlaternen. Jede kommt neben die anderen an die Schnüre, so werden die Ketten länger. Pfostenlaternen, Brückenlichter, Flusslaternen, Drachenlaternen und die große Laterne öffnen sich, je mehr Licht du sammelst.",
        "Eine Laterne brennt ein paar Sekunden, geht aus und kann wieder angezündet werden. Eine Laterne, die noch brennt, gibt die Flamme weiter, bringt aber nichts.",
        "Der Reiter Stadt macht alle Laternen besser: Längerer Schein reicht weiter, Helleres Papier vervielfacht das Licht, Langsame Flamme hält sie länger an und die Festtrommel lässt lange Ketten mehr bringen.",
        "Unter Helfer stellst du Laternenanzünder ein. Sie zünden alle paar Sekunden eine Laterne an und arbeiten bis zu acht Stunden mit halbem Tempo weiter, während du weg bist.",
        "Ketten ab 40 Laternen schicken eine Himmelslaterne hoch und bringen ein Viertel mehr. Ist der Himmel voll, tippe auf Nächstes Fest und wähle die nächste Stadt.",
      ],
      tips: [
        "Verbinden sich zwei Laternengruppen nicht, macht eine Stufe Längerer Schein oft eine große Kette daraus.",
        "Warte, bis die Laternen ausgehen, bevor du wieder tippst: Eine brennende Gruppe bringt nichts.",
        "Stell früh einen Anzünder ein: Schon einer hält die Stadt am Laufen.",
        "Drachenlaternen reichen dreimal so weit und tragen die Kette ans andere Ufer.",
        "Nicht weiter? Tippe auf Hops: Teach me markiert die Laterne für die längste Kette oder den Kauf, der sich am schnellsten auszahlt.",
      ],
      faq: [
        ["Was ist ein Idle-Clicker-Spiel?", "Ein Spiel, in dem du erst tippst und dann das Verdiente für Dinge ausgibst, die von selbst weiterverdienen, sodass es auch ohne dich weitergeht. In Lantern Night ist die Währung Licht."],
        ["Wie funktionieren Ketten?", "Jede Laterne hat eine Reichweite. Eine brennende Laterne zündet jede dunkle in Reichweite an, eine nach der anderen, und jede bringt etwas mehr als die davor."],
        ["Was bleibt, wenn das Fest weiterzieht?", "Ein dauerhafter Bonus von 50 % Licht pro geschafftem Fest, dein Laternenbuch und deine Rekorde. Licht, Laternen und Verbesserungen beginnen in einer neu angelegten Stadt von vorn."],
        ["Was ist das Laternenbuch?", "Ketten ab 20 Laternen finden manchmal ein Laternenmuster. Es gibt 30, und jedes gibt dauerhaft 3 % mehr Licht."],
        ["Geht es weiter, wenn ich das Spiel schließe?", "Ja, wenn du Anzünder hast: Sie zünden bis zu acht Stunden lang mit halbem Tempo Laternen an (länger mit Lange Nacht)."],
        ["Kann ich gegen einen Freund spielen?", "Ja. Mit Fordere einen Freund heraus bekommt ihr drei Minuten lang dieselbe Stadt; wer das meiste Licht sammelt, gewinnt."],
      ],
    },
    candycounter: {
      intro:
        "Spiel Candy Counter kostenlos online: ein Idle-Clicker-Spiel in einem Süßwarenladen. Du fängst mit einem Eckstand und einer leeren Theke an. Tipp auf die Theke, um Zucker zu ziehen, gib ihn für Süßwarenmaschinen aus, die von allein Zucker machen, und lass den Stand zum Bonbonladen, Süßwarenladen, zur Konditorei und schließlich zum Süßwarenkaufhaus wachsen. Jede Maschine hat ihre eigene Sorte, und zwei Maschinen nebeneinander ergeben eine Mischung: Erdbeere neben Zitrone ist rosa Limonade, Schokolade neben Minze ist Minzschokolade. Zieh die Maschinen an der Theke entlang, um alle 21 Mischungen zu finden, serviere Bestellungen, starte den Hochbetrieb und eröffne dann einen Laden in einer größeren Stadt, mit Zuckersternen, die für immer bleiben. Kein Download, und die Maschinen arbeiten weiter, während du weg bist.",
      howTo: [
        "Drück auf Spielen und tipp auf die Theke: Jeder Tipp zieht Zucker. Leertaste oder Enter auf der Tastatur tun dasselbe.",
        "Öffne unten den Reiter Maschinen und kauf den Karamellhaken. Er macht jede Sekunde Zucker. Wieder kaufen hebt seine Stufe; alle 25 Stufen verdoppelt er sich.",
        "Jede Stufe des Ladens hat Platz für mehr Maschinen: zwei am Eckstand, vier im Bonbonladen, fünf im Süßwarenladen und sieben in der Konditorei.",
        "Maschinen nebeneinander ergeben eine Mischung, und beide machen mehr. Zieh eine Maschine nach links oder rechts, um ihre Nachbarn zu ändern. Die Schildchen an der Theke zeigen jede Mischung und wie stark sie vervielfacht.",
        "Wenn zwei Sorten zum ersten Mal nebeneinander stehen, kommt die Mischung ins Rezeptbuch: +4 % Zucker für immer, in jedem Laden, den du eröffnest.",
        "Ab und zu will ein Kunde eine Mischung. Stell diese zwei Sorten nebeneinander und tipp auf Servieren, bevor der Balken abläuft.",
        "Der Hochbetrieb füllt sich, während du spielst. Starte ihn für das Fünffache an Zucker für 30 Sekunden. Im Kaufhaus kannst du einen Laden in einer größeren Stadt eröffnen und Zuckersterne bekommen (je +50 % Zucker, für immer).",
      ],
      tips: [
        "Stell deine größte Maschine zwischen die zwei Sorten, die am besten zu ihr passen: Jede Maschine zählt die Mischungen auf beiden Seiten.",
        "Schoko-Orange und Minzschokolade sind die stärksten Mischungen. Vanille passt zu fast allem.",
        "Probier früh neue Paare. Jede Mischung im Rezeptbuch gibt +4 % Zucker für immer, auch wenn du die Maschinen danach wieder trennst.",
        "Heb den Hochbetrieb für direkt nach einem großen Kauf auf, wenn deine Maschinen am meisten machen.",
        "Bestellungen zahlen gut: Wenn eine kommt, schieb eine Maschine, serviere und stell sie zurück, wenn du willst.",
        "Kommst du nicht weiter? Tipp auf Hops: Teach me zeigt die Maschine, die du verschieben solltest, und wohin, die Bestellung zum Servieren oder den Kauf, der sich am schnellsten auszahlt.",
      ],
      faq: [
        ["Was ist ein Idle-Clicker-Spiel?", "Ein Spiel, in dem du mit Tippen anfängst und dann das Verdiente für Dinge ausgibst, die von allein weiterverdienen, sodass es auch weiterläuft, wenn du weg bist. In Candy Counter ist das Geld Zucker, und du baust einen Süßwarenladen auf."],
        ["Wie funktionieren Mischungen?", "Jede Maschine hat eine Sorte. Zwei Maschinen nebeneinander an der Theke ergeben eine Mischung, und beide machen mehr: von ×1,25 bei einer milden Mischung bis ×2 bei Schoko-Orange oder Minzschokolade. Eine Maschine in der Mitte zählt die Mischungen auf beiden Seiten."],
        ["Wie viele Mischungen gibt es?", "21: alle Paare der sieben Sorten (Erdbeere, Zitrone, Orange, Heidelbeere, Vanille, Schokolade und Pfefferminze). Das Rezeptbuch zeigt die, die du gefunden hast."],
        ["Was behalte ich, wenn ich einen neuen Laden eröffne?", "Die Zuckersterne, das Rezeptbuch und die Ladenverbesserungen. Zucker und Maschinen fangen von vorn an, und der neue Laden wächst schneller."],
        ["Läuft das Spiel weiter, wenn ich es schließe?", "Ja. Wenn du zurückkommst, haben deine Maschinen bis zu acht Stunden mit halber Geschwindigkeit Zucker gemacht (mit Zuckersäcken länger)."],
        ["Wo wird mein Fortschritt gespeichert?", "Alle paar Sekunden in diesem Browser und in deinem GameLake-Konto, falls du eins hast, damit du auf einem anderen Gerät weitermachen kannst."],
        ["Ist das Spiel für alle gleich?", "Ja. Preise, Bestellungen und Hochbetrieb folgen festen Regeln; nichts ändert sich danach, wie viel oder wie oft du spielst."],
      ],
    },
    starseed: {
      intro:
        "Spiel Starseed kostenlos: ein Idle-Clicker-Spiel in einem echt wirkenden 3D-Sternsystem. Du beginnst als kleiner Roter Zwerg. Tippe irgendwohin und dein Stern zieht Sternenstaub an; gib ihn für Welten aus, die von selbst Staub fördern, und sieh zu, wie dein Stern zum Gelben Stern, Weißen Stern und Blauen Riesen wächst. Zieh die Bahnen der Welten in Resonanz, damit sie sich gegenseitig vervielfachen, tippe den Stern an, wenn sie in einer Reihe stehen, für eine ×10-Eruption, fang Kometen für Boosts und werde zur Supernova, um mit Sternsamen, die für immer bleiben, einen größeren Stern zu beginnen. Die Planeten tragen echte Karten von Mars, Erde, Saturn, Jupiter und Neptun. Ohne Download, und deine Welten arbeiten weiter, während du weg bist.",
      howTo: [
        "Drück auf Spielen und tippe irgendwo auf das System: Jeder Tipp zieht Sternenstaub zu deinem Stern. Leertaste oder Enter auf der Tastatur tun dasselbe.",
        "Öffne in der Leiste unten den Reiter Welten und kauf eine Felswelt. Sie fördert jede Sekunde Sternenstaub. Eiswelten, Ringwelten, ferne Welten, Ozeanwelten und Gasriesen kommen dazu, während der Stern wächst. Ein Mond verdoppelt die Welt, die er umkreist.",
        "Zieh eine Welt nach innen oder außen. Wenn zwei benachbarte Bahnen auf 2 : 1 oder 3 : 2 einrasten, wird die Bahn golden und alles, was du erzeugst, wird vervielfacht. Die Resonanz-Tafel zeigt jedes Paar.",
        "Abgestimmte Welten stehen alle 90 Sekunden in einer Reihe. Tipp genau dann den Stern an für eine ×10-Eruption (×3, wenn du etwas zu früh oder zu spät bist).",
        "Tippe Kometen an, wenn sie durch das System ziehen: Jeder bringt einen Schwung Sternenstaub und manchmal einen Boost.",
        "Der Reiter Stern verbessert den Stern selbst: stärkere Tipper, eine Korona, die für dich tippt, mehr Kometen, stärkere Resonanz und längere Abwesenheitszeit.",
        "Bei 500B Masse kann dein Blauer Riese zur Supernova werden. Du bekommst Sternsamen (je +50 % Staub, für immer) und beginnst ein neues, schnelleres System.",
      ],
      tips: [
        "Stimm früh ab. Schon zwei Welten auf 2 : 1 machen alles 1,5-mal stärker, und jedes weitere Paar vervielfacht erneut.",
        "Nicht jedes Paar passt auf 2 : 1: Das System hat nur begrenzt Platz. Mischst du 2 : 1 und 3 : 2, passen alle sechs Welten abgestimmt hinein.",
        "Behalte die Ausrichtungsuhr oben rechts im Blick und halt den Finger bereit: Eine perfekte Eruption verzehnfacht 15 Sekunden lang alles.",
        "Monde sind günstig für das, was sie bringen. Kauf einen, sobald eine Welt einen großen Teil deines Ertrags liefert.",
        "Heb Boosts für einen guten Moment auf: eine Sonneneruption direkt nach einem großen Kauf, die Bahnsperre, während du Welten umsortierst.",
        "Wer etwas über 500B hinaus wartet, bekommt mehr Sternsamen. Mehr Samen machen das nächste System viel schneller.",
        "Du weißt nicht weiter? Tipp auf Hops: Zeig's mir zeigt den Kometen, die Bahn zum Verschieben oder den Kauf, der sich am schnellsten lohnt.",
      ],
      faq: [
        ["Was ist ein Idle-Clicker-Spiel?", "Ein Spiel, in dem du mit Tippen anfängst und deinen Ertrag dann für Dinge ausgibst, die von selbst weiterverdienen, sodass es weiterläuft, während du weg bist. In Starseed ist das Geld Sternenstaub und was du baust ein Sternsystem."],
        ["Was ist Bahnresonanz?", "In echten Systemen umkreisen benachbarte Planeten ihren Stern oft in einfachen Verhältnissen, etwa Neptun und Pluto im Verhältnis 3 : 2. In Starseed vervielfachen zwei Welten, deren Bahnen auf 2 : 1 oder 3 : 2 einrasten, deinen ganzen Sternenstaub."],
        ["Was behalte ich nach einer Supernova?", "Deine Sternsamen, das Leben, das deine Ozeanwelten gefunden haben, deine Boosts und deine Stern-Upgrades. Welten und Staub beginnen neu, und das neue System wächst schneller."],
        ["Läuft das Spiel weiter, wenn ich es schließe?", "Ja. Wenn du zurückkommst, haben deine Welten bis zu acht Stunden mit halber Geschwindigkeit gefördert (mit Lange Nacht länger)."],
        ["Sind die Planeten echt?", "Die Erde schon: Sie nutzt die Karten Blue Marble und Black Marble der NASA, beleuchtet von deinem Stern. Die anderen Welten wurden für GameLake gebaut, nach dem Vorbild von Mars, Saturn, Jupiter, Neptun, einem eisigen Zwergplaneten und dem Mond."],
        ["Wo wird mein Fortschritt gespeichert?", "Alle paar Sekunden in diesem Browser und in deinem GameLake-Konto, falls du eins hast, damit du auf einem anderen Gerät weiterspielen kannst."],
        ["Ist das Spiel für alle gleich?", "Ja. Preise, Kometen und Ausrichtungen folgen festen Regeln; nichts ändert sich danach, wie viel oder wie oft du spielst."],
      ],
    },
    puddle: {
      intro:
        "Spiele Von der Pfütze zum Meer kostenlos online: ein Idle-Klickspiel in einem echt wirkenden 3D-Tal. Tippe auf die Regenwolke, damit es auf eine kleine Pfütze regnet, gib die Tropfen für Nieselregen, Bäche, Flüsse und Wasserfälle aus, die von selbst regnen, und sieh zu, wie aus der Pfütze ein Teich, ein See, ein großer See und schließlich ein Meer wird. Jeder Tropfen bleibt im Tal, Ausgeben macht das Wasser also nie kleiner, und die Kamera fährt jedes Mal weiter zurück. Ohne Download, und das Tal regnet weiter, während du weg bist.",
      howTo: [
        "Drück auf Spielen und tippe auf die Wolke (oder irgendwo ins Tal). Jeder Tipp lässt Tropfen regnen; auf der Tastatur gehen auch Leertaste und Enter.",
        "Im Reiter Regen kaufst du Regen, der von selbst fällt: erst Nieselregen und Tau, dann Bäche, Quellen, Flüsse, Wasserfälle, Gletscherschmelze, Monsun und Gezeiten, wenn das Wasser wächst.",
        "Lass auch die Wolke wachsen: Jede Stufe macht jeden Tipp stärker.",
        "Im Reiter Tal kaufst du Dinge fürs Tal: Trittsteine, Schilf, einen Steg, Enten, ein Ruderboot und mehr. Alles erscheint im Tal und lässt den ganzen Regen stärker werden.",
        "Ist der Sturm geladen, drück darauf (oder S): 30 Sekunden lang regnet es fünfmal so stark.",
        "Die Leiter links zeigt Pfütze, Teich, See, großen See und Meer. Zoome mit + und −, dem Mausrad oder zwei Fingern.",
      ],
      tips: [
        "Kauf früh und oft: Regen, der von selbst fällt, lässt das Wasser wachsen, auch wenn du nicht tippst.",
        "Dinge fürs Tal vervielfachen alles und sind oft besser als eine weitere Regenstufe.",
        "Tippe in den ersten Minuten viel: Am Anfang kommt fast der ganze Regen von deinen Tipps.",
        "Heb den Sturm für direkt nach einem großen Regenkauf auf: Er vervielfacht alles.",
        "Tippe oft, um das Talbuch zu füllen: Jeder Fund bringt 3 % mehr Regen.",
        "Keine Ahnung, was du kaufen sollst? Tippe auf Hops: Zeig's mir leuchtet den Kauf auf, der sich am schnellsten auszahlt.",
        "Komm später wieder: Während du weg bist, regnet es bis zu acht Stunden mit halber Kraft.",
      ],
      faq: [
        ["Was ist ein Idle-Klickspiel?", "Ein Spiel, in dem du erst tippst und dann das Verdiente für Dinge ausgibst, die von selbst weiterverdienen, sodass es auch ohne dich weitergeht. Hier ist das Geld Regentropfen und du baust einen See."],
        ["Wird der See kleiner, wenn ich Tropfen ausgebe?", "Nein. Das Wasser wächst mit allen Tropfen, die du je gesammelt hast; die Tropfen in der Hand bestimmen nur, was du kaufen kannst."],
        ["Geht es weiter, wenn ich das Spiel schließe?", "Ja. Wenn du zurückkommst, hat es bis zu acht Stunden mit halber Kraft geregnet."],
        ["Was ist das Talbuch?", "Eine Sammlung von 28 Funden: Vögel, Fische, Pflanzen, Tiere und seltsame Dinge. Sie tauchen beim Tippen auf, und jeder macht den Regen 3 % stärker."],
      ],
    },
    maze: {
      intro:
        "Spiel kostenlos ein Labyrinth online: Trag die Laterne nachts durch ein Heckenlabyrinth, von der Steinlaterne in einer Ecke zum leuchtenden Mondtor in der anderen. Jedes Labyrinth hat genau einen Weg nach draußen. Wähle Leicht, Normal oder Schwer (eine dunkle Nacht, in der nur deine Laterne leuchtet), probier das Labyrinth des Tages oder tritt gegen einen Freund im selben Labyrinth an.",
      howTo: [
        "Wähle auf der Startkarte eine Größe und tippe auf Spielen.",
        "Zieh den Finger oder die Maus die Wege entlang. Die Laterne folgt dem Weg unter deinem Finger und geht nie durch eine Hecke. Mit der Tastatur gleitet dich eine Pfeiltaste bis zur nächsten Abzweigung.",
        "Finde das Mondtor in der anderen Ecke. Die Uhr startet mit deinem ersten Zug und stoppt am Tor.",
        "In manchen Sackgassen warten Glühwürmchen. Fang die Hälfte für den zweiten Stern und alle für den dritten.",
      ],
      tips: [
        "Schau, bevor du gehst: Folge einem Weg mit den Augen und prüfe, ob er zum Tor führt, bevor du ihn nimmst.",
        "In einer Sackgasse geh zur letzten Abzweigung zurück. Die Lichtspur wird kürzer, wenn du zurückgehst, so siehst du immer, woher du kommst.",
        "Auf Schwer ist die Nacht dunkel. Geh in kurzen Schritten und achte auf den Rand des Laternenlichts, um Öffnungen zu sehen.",
        "Festgefahren? Zeig's mir leuchtet die nächsten Schritte zum Ausgang aus, aber dieser Lauf kommt nicht in die Bestenliste.",
      ],
      faq: [
        ["Gibt es immer einen Ausgang?", "Ja. Jedes Labyrinth ist so gebaut, dass es zwischen zwei Stellen genau einen Weg gibt, also immer einen Weg vom Start zum Tor."],
        ["Ist das Labyrinth des Tages für alle gleich?", "Ja. Alle bekommen jeden Tag dasselbe normale Labyrinth und haben einen Versuch. Deine Zeit kommt in die Tagesbestenliste."],
        ["Wozu sind die Glühwürmchen?", "Sie sind freiwillig. Rauskommen bringt einen Stern, die Hälfte der Glühwürmchen einen zweiten und alle einen dritten. Die Bestenlisten zählen nur deine Zeit."],
        ["Kann ich gegen einen Freund spielen?", "Ja. Fordere einen Freund online heraus: Ihr bekommt im selben Moment dasselbe Labyrinth, und wer zuerst am Mondtor ist, gewinnt."],
      ],
    },
    typing: {
      intro:
        "Übe kostenlos Tippen: Tippe die Zeile auf dem Papier so schnell und genau wie möglich und sieh dein Tempo in Wörtern pro Minute und deine Genauigkeit. Wähle Tastenpositionen, häufige Wörter, kurze Sätze oder lange Texte, und probier die Tagesaufgabe: fünf Sätze, für alle gleich.",
      howTo: [
        "Wähle auf der Startkarte eine Übung und drück auf Spielen.",
        "Tippe die Zeile vom Papier in das Feld darunter. Die Zeit läuft ab der ersten Taste.",
        "Richtige Buchstaben werden grün, falsche rot. Mit der Rücktaste kannst du korrigieren, aber der Fehler zählt bei der Genauigkeit.",
        "Ist eine Zeile fertig, kommt die nächste. Am Ende siehst du Tempo, Genauigkeit, Zeit und die Buchstaben, die du am häufigsten verfehlt hast.",
      ],
      tips: [
        "Leg die Zeigefinger auf F und J; die kleinen Erhebungen auf diesen Tasten helfen dir, sie ohne Hinsehen zu finden.",
        "Schau auf den Bildschirm, nicht auf die Tastatur. Am Computer zeigt die Karte unter dem Papier die nächste Taste und den Finger dafür.",
        "Werde langsamer, bis du kaum noch Fehler machst. Genauigkeit baut die Gewohnheiten auf, die dich schnell machen.",
        "Wenn du beim Tippen auf die Tastatur schaust, fang mit Tastenpositionen an.",
      ],
      faq: [
        ["Was ist eine gute Tippgeschwindigkeit?", "Etwa 40 Wörter pro Minute sind Durchschnitt. 60 oder mehr ist schnell, und viele Profis schaffen 70 bis 90."],
        ["Wie wird das Tempo gezählt?", "Jeder richtige Anschlag zählt, und 5 Anschläge sind ein Wort. Fehler, die in einer Zeile bleiben, zählen nicht zum Tempo."],
        ["Geht das auch am Handy?", "Ja. Die Tastatur des Handys tippt ins Feld. Die Tastaturkarte zeigt sich nur am Computer, und Tastenpositionen braucht eine echte Tastatur."],
        ["Kann ich gegen Freunde antreten?", "Ja. Fordere online einen Freund heraus: Ihr tippt dieselben drei Sätze, und wer zuerst fertig ist, gewinnt."],
      ],
    },
    fruitmerge: {
      intro:
        "Spiel das Wassermelonen-Spiel kostenlos online: Lass Früchte in die Kiste fallen; berühren sich zwei gleiche, verschmelzen sie zu einer größeren, von der Kirsche bis zur Wassermelone. Halte die Früchte so lange wie möglich unter der roten Linie.",
      howTo: [
        "Fahr oben über die Kiste und tippe (oder drück die Leertaste), um die Frucht fallen zu lassen.",
        "Zwei gleiche Früchte, die sich berühren, werden zur nächstgrößeren.",
        "Größere Früchte bringen mehr Punkte; die Wassermelone ist die größte.",
        "Das Spiel endet, wenn Früchte über der roten Linie liegen bleiben.",
      ],
      tips: [
        "Halte große Früchte unten und an den Rändern, kleine in der Mitte.",
        "Schau dir die nächste Frucht (im Körbchen) an, bevor du loslässt.",
        "Lass kleine Früchte neben ihren Zwilling fallen, damit sie gleich verschmelzen.",
        "Tippe auf Hops für Zeig's mir: Er zeigt eine gute Stelle für die Frucht in der Hand.",
      ],
      faq: [
        ["Wie macht man eine Wassermelone?", "Indem man zwei Melonen verschmilzt. Jede Frucht wird mit ihrem Zwilling zur nächsten: Kirsche, Erdbeere, Traube, Zitrone, Orange, Apfel, Birne, Pfirsich, Ananas, Melone, Wassermelone."],
        ["Ist das das Wassermelonen-Spiel?", "Ja, es spielt sich wie das bekannte Frucht-Verschmelzen-Spiel: fallen lassen, verschmelzen, Wassermelone schaffen."],
        ["Wann endet das Spiel?", "Wenn eine Frucht zwei Sekunden lang über der roten Linie liegt."],
        ["Gibt es ein Tagesspiel?", "Ja. Die Kiste des Tages gibt allen dieselben Früchte in derselben Reihenfolge, mit einem Versuch pro Tag."],
        ["Was bedeutet Suika?", "Suika ist Japanisch für Wassermelone, deshalb heißt das ursprüngliche Früchte-Spiel Suika Game. Das Wassermelonen-Spiel spielt sich genauso: Verschmelze bis zur Wassermelone."],
        ["Wählt das Spiel die Früchte so, dass ich verliere?", "Nein. Die Früchte kommen in einer festen Zufallsreihenfolge, die nie auf deine Kiste schaut: Eine gute Runde hängt davon ab, wo du sie fallen lässt."],
      ],
    },
    lingle: {
      intro: "Spiel Endless Lingle kostenlos: Errate ein Wort mit fünf Buchstaben in sechs Versuchen, dann das nächste und das nächste, bis du eins verpasst. Wer früh löst, nimmt übrige Versuche ins nächste Wort mit. Gemacht von Bastiaan Burghardt.",
      howTo: [
        "Tippe ein echtes Wort mit fünf Buchstaben und drück Enter. Grün: richtige Stelle. Gold (mit Punkt): im Wort, aber woanders. Grau: nicht im Wort.",
        "Finde das Wort in sechs Versuchen, und das nächste erscheint direkt darunter. Das Brett behält alle gelösten Wörter.",
        "Bleiben Versuche übrig, gehen bis zu drei ins nächste Wort mit. Sie erscheinen als gestrichelte Reihen und als +1, +2 oder +3 im Zähler.",
        "Die Runde endet beim ersten Wort, das du nicht findest. Deine Punktzahl: wie viele Wörter du am Stück gelöst hast.",
      ],
      tips: [
        "In drei oder vier Versuchen zu lösen lohnt doppelt: früher punkten und Versuche für ein schweres Wort sparen.",
        "Starte mit einem Wort aus fünf verschiedenen häufigen Buchstaben und probier im zweiten Versuch fünf neue.",
        "Festgefahren? „Zeig's mir“ zeigt ein Wort, das zu allen Hinweisen passt; die Runde zählt dann als Übung.",
      ],
      faq: [
        ["Ist Endless Lingle kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download."],
        ["Wer hat Endless Lingle gemacht?", "Bastiaan Burghardt, ein unabhängiger Entwickler aus den Niederlanden. Das Original gibt es auf endlesslingle.com."],
        ["Wie funktionieren Bonusversuche?", "Löst du ein Wort vor dem sechsten Versuch, gehen die übrigen Versuche ins nächste Wort mit, bis zu drei."],
      ],
    },
    wordguess: {
      intro:
        "Spiele Wörter raten kostenlos: Finde das geheime Wort mit 5 Buchstaben in 6 Versuchen, mit Farbhinweisen nach jedem Tipp. Jeden Tag ein neues Tageswort und Trainingsrunden, so oft du willst.",
      howTo: [
        "Tippe ein echtes Wort mit 5 Buchstaben auf der Bildschirmtastatur (oder deiner Tastatur) und drücke Enter.",
        "Jedes Feld bekommt eine Farbe: Grün heißt, der Buchstabe steht richtig, Gold (mit kleinem Punkt) heißt, er ist im Wort, aber an anderer Stelle, und Grau heißt, er kommt nicht vor.",
        "Nutze die Hinweise für den nächsten Versuch. Du hast 6 Versuche.",
        "Ä, Ö und Ü sind eigene Buchstaben (BÄUME ist nicht BAUME). Wörter mit ß kommen nicht vor.",
        "Das Tageswort ist für alle gleich und wechselt jeden Tag. Leicht, Mittel und Schwer sind Trainingsrunden, die du beliebig oft spielen kannst. Bei Schwer musst du alle gefundenen Hinweise wieder verwenden.",
      ],
      tips: [
        "Starte mit einem Wort aus fünf verschiedenen, häufigen Buchstaben, zum Beispiel RATEN, ALTER oder RASEN.",
        "Probier beim zweiten Versuch neue Buchstaben, statt dunkle zu wiederholen.",
        "E, A, R, T und N kommen in den Lösungswörtern am häufigsten vor: finde sie früh.",
        "Festgefahren? Tippe auf Zeig's mir (Leicht und Mittel): Hops erklärt, was du schon weißt, und schlägt ein Wort vor, das zu allen Hinweisen passt.",
      ],
      faq: [
        ["Ist das Spiel kostenlos?", "Ja. Spiele kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Wann wechselt das Tageswort?", "Um Mitternacht nach deiner Ortszeit. Alle, die auf Deutsch spielen, bekommen dasselbe Wort, also kannst du dein Ergebnis mit Teilen vergleichen."],
        ["Was bedeuten die Farben?", "Grün: richtiger Buchstabe am richtigen Platz. Gold mit Punkt: Der Buchstabe ist im Wort, aber woanders. Grau: nicht im Wort."],
        ["Zählen Umlaute als eigene Buchstaben?", "Ja. Ä, Ö und Ü sind eigene Tasten und eigene Buchstaben. Ein A im Tipp passt also nicht auf ein Ä im Lösungswort."],
        ["Kann ich mehr als ein Wort am Tag spielen?", "Ja. Das Tageswort gibt es einmal am Tag, aber Leicht, Mittel und Schwer geben dir jederzeit ein neues Übungswort."],
      ],
    },
    battleship: {
      intro:
        "Schiffe versenken kostenlos online spielen, gegen Hops, die Schildkröte: Versteck deine Holzboote auf der Seekarte und dann schießt ihr abwechselnd, bis eine Flotte versenkt ist. Das klassische Ratespiel zur See, gemacht fürs Handy. Schiffe versenken kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Du und Hops versteckt je fünf Boote auf einer 10×10-Seekarte, mit den Längen 5, 4, 3, 3 und 2. Die Boote berühren sich nie.",
        "Tippe auf Boote mischen, bis dir die Aufstellung gefällt, und dann auf Schlacht starten.",
        "Tippe auf ein Feld in Hops' Gewässer, um zu schießen. Eine orange Markierung bedeutet Treffer, ein weißer Ring bedeutet Wasser.",
        "Nach einem Treffer (oder wenn du ein Boot versenkst) darfst du gleich noch mal schießen. Nach einem Fehlschuss ist Hops dran und schießt auf deine Gewässer.",
        "Versenk alle Boote von Hops, bevor er deine versenkt, und du gewinnst. Leicht, Mittel und Schwer legen fest, wie geschickt Hops zielt.",
      ],
      tips: [
        "Fang mit einem Schachbrettmuster an: Jedes Boot ist mindestens zwei Felder lang, also reicht es, auf jedes zweite Feld zu schießen, um alle zu finden.",
        "Schieß nach einem Treffer auf die vier Felder drumherum und folge der Linie, sobald du einen zweiten Treffer hast.",
        "Weil sich die Boote nie berühren, sind alle Felder rund um ein versenktes Boot leer. Verschwende dort keine Schüsse.",
        "Überleg dir gegen Ende, wo das größte Boot, das noch schwimmt, überhaupt hinpassen könnte, und ziel genau dorthin.",
        "Um online mit einem Freund zu spielen, öffne den Tab Online, wähle Mit Freund spielen und schick den Link. Das Spiel startet, sobald er ihn öffnet: Ihr stellt eure Boote gleichzeitig auf und tippt auf Fertig!, danach hast du für jeden Schuss 30 Sekunden. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin.",
      ],
      faq: [
        ["Ist Schiffe versenken kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Wie schlau ist Hops?", "Auf Leicht schießt Hops zufällig, versenkt aber die Boote, die er trifft. Auf Mittel jagt er deine Boote nach einem Muster. Auf Schwer rechnet er aus, wo deine Boote am wahrscheinlichsten liegen."],
        ["Ist das der Klassiker, bei dem man Schiffe versenkt?", "Ja. Es ist das klassische Ratespiel zur See, nur auf einer Seekarte mit Spielzeugbooten."],
        ["Kann ich Schiffe versenken online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    "2048": {
      intro:
        "2048 kostenlos spielen, online und ohne Download: Schieb die Kacheln, verschmilz gleiche Zahlen und arbeite dich bis zur goldenen 2048-Kachel hoch. Schnell gelernt, schwer wieder wegzulegen und wie gemacht zum Wischen auf dem Handy.",
      howTo: [
        "Wisch nach oben, unten, links oder rechts (oder nimm die Pfeiltasten), und alle Kacheln auf dem Spielfeld rutschen so weit wie möglich in diese Richtung.",
        "Treffen zwei Kacheln mit derselben Zahl aufeinander, verschmelzen sie zu einer Kachel mit dem doppelten Wert: Aus 2 und 2 wird 4, aus 4 und 4 wird 8 und so weiter.",
        "Nach jedem Zug erscheint auf einem freien Feld eine neue 2 (oder manchmal eine 4).",
        "Erreich die 2048-Kachel, um zu gewinnen, und tippe danach auf Weiterspielen, wenn du noch mehr Punkte holen willst. Das Spiel ist vorbei, wenn das Spielfeld voll ist und nichts mehr verschmelzen kann.",
        "Leicht hat ein geräumigeres 5×5-Feld, Mittel das klassische 4×4. Bei beiden kannst du deinen letzten Zug mit Zurück rückgängig machen. Schwer und Täglich spielst du auf 4×4 ohne Zurück.",
      ],
      tips: [
        "Such dir eine Ecke aus und lass deine größte Kachel immer dort. In guten Partien baut sich alles auf diese eine Ecke hin auf.",
        "Spiel meistens nur in zwei Richtungen (zum Beispiel nach unten und nach links) und nimm eine dritte nur, wenn es nicht anders geht.",
        "Halte die Reihe neben deiner großen Kachel voll und geordnet, damit die Verschmelzungen wie eine Kettenreaktion in die Ecke laufen.",
        "Jag nicht kleinen Verschmelzungen in der Mitte des Spielfelds hinterher. Sie verstreuen deine Kacheln und nehmen dir Platz weg.",
      ],
      faq: [
        ["Kann ich 2048 kostenlos spielen?", "Ja. Du spielst 2048 kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
        ["Was passiert, wenn ich 2048 erreiche?", "Du hast gewonnen! Du kannst weiterspielen, 4096 und mehr bauen und deinen Punktestand noch weiter nach oben treiben."],
        ["Gibt es ein tägliches 2048?", "Ja. Im Modus Täglich bekommen alle dieselben neuen Kacheln an denselben Stellen, deshalb ist das Rennen in der Tagesbestenliste fair."],
        ["Kann ich einen Zug rückgängig machen?", "Bei Leicht und Mittel kannst du deinen letzten Zug rückgängig machen. Schwer und Täglich haben kein Zurück."],
      ],
    },
    nonograms: {
      intro:
        "Spiel Nonogramme kostenlos online: Finde mit den Zahlenhinweisen heraus, welche Felder gefüllt werden, und mal ein verstecktes Bild, vom kleinen Frosch bis zum Leuchtturm. Jedes Rätsel lässt sich ohne Raten nur mit Logik lösen, in Leicht, Mittel, Schwer und mit einem Tagesbild.",
      howTo: [
        "Die Zahlen neben jeder Zeile und über jeder Spalte geben die Blöcke gefüllter Felder dieser Linie an, der Reihe nach. „3 1“ heißt: ein Block aus 3, mindestens eine Lücke, dann ein Block aus 1.",
        "Tippe auf ein Feld, um es zu füllen, oder wische über eine Zeile oder Spalte, um mehrere zu füllen.",
        "Wechsle zu ✕ (oder halte gedrückt), um Felder zu markieren, die sicher leer sind.",
        "Stimmen alle Zeilen und Spalten mit ihren Zahlen, erscheint das Bild in Farbe.",
        "Leicht (5×5 bis 8×8) und Mittel (10×10) zeigen Fehler sofort; Mittel und das Tagesrätsel geben dir drei Leben. Schwer (15×15) prüft nichts, bis das Bild stimmt.",
      ],
      tips: [
        "Fang mit großen Zahlen an. In einer Zeile mit 10 Feldern deckt eine 7 immer die mittleren 4 ab: Zähl von beiden Seiten und füll die Überlappung.",
        "Such Linien, die genau aufgehen: Bei 10 Feldern ergeben „4 5“ plus eine Lücke genau 10, also steht die ganze Zeile fest.",
        "Sind alle Blöcke einer Linie gezeichnet, kreuz den Rest an. Auto-✕ macht das für dich.",
        "Kreuz Felder an, die kein Block erreichen kann, und die Felder links und rechts von einem fertigen Block.",
        "Wechsle zwischen Zeilen und Spalten: Jedes gefüllte oder angekreuzte Feld verrät etwas über die andere Richtung.",
        "Kommst du nicht weiter? Tippe auf „Zeig's mir“ und Hops zeigt dir das nächste Feld und den passenden Trick.",
      ],
      faq: [
        ["Was ist ein Nonogramm?", "Ein Nonogramm ist ein Logikrätsel mit Bild. Die Zahlen an jeder Zeile und Spalte sagen, wie viele Felder am Stück gefüllt sind, und wer alle löst, bekommt ein Pixelbild. Es ist auch als Hanjie, Logical oder Picross bekannt."],
        ["Wie löst man ein Nonogramm?", "Beginne mit den größten Zahlen und füll die Felder, die der Block überall abdeckt, wo er auch liegt. Kreuz Felder an, die leer bleiben müssen, und wechsle dann zwischen Zeilen und Spalten."],
        ["Muss man raten?", "Nein. Jedes Nonogramm auf GameLake wurde von einem Programm geprüft: Es hat genau eine Lösung, die man Linie für Linie ohne Raten findet."],
        ["Was bedeutet eine 0?", "Dass in dieser Linie kein Feld gefüllt ist. Du kannst also alle Felder ankreuzen."],
        ["Sind die Nonogramme kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto. Jeden Tag gibt es ein neues Tagesbild."],
      ],
    },
    blockpuzzle: {
      intro:
        "Spiel Block Puzzle kostenlos online: Zieh Blöcke aus farbigem Glas in ein 9×9-Bleiglasfenster, füll Reihen, Spalten und 3×3-Felder, um sie abzuräumen, und hol dir mit Kombos einen Highscore. Ohne Download, fürs Handy gemacht, mit täglichem Rätsel.",
      howTo: [
        "Du bekommst immer drei Teile. Zieh eins aufs Brett und lass es dort los, wo der Schatten zeigt, wo es landet.",
        "Füll eine ganze Reihe, eine ganze Spalte oder eins der neun 3×3-Felder, dann verschwinden diese Blöcke und es ist wieder Platz.",
        "Räum mit einem Teil mehrere Linien auf einmal ab für eine Kombo, und räum Zug um Zug weiter ab für einen Serienbonus.",
        "Sind alle drei Teile gelegt, kommen drei neue. Teile lassen sich nicht drehen.",
        "Das Spiel endet, wenn keins deiner Teile mehr passt. Leicht gibt kleinere Teile und ein Zurück; Schwer gibt sperrigere Formen. Beim Tagesrätsel bekommen alle dieselben Teile.",
      ],
      tips: [
        "Halte die Mitte frei: Große Teile wie der 5er-Balken oder die große Ecke brauchen Platz.",
        "Schau dir vor dem Legen alle drei Teile an und leg das größte zuerst, solange es noch passt.",
        "Bau an den Rändern und in den Ecken und lass keine einzelnen Löcher, die nur ein 1er-Block füllen könnte.",
        "Bereite zwei Linien vor, die zusammen verschwinden, statt eine nach der anderen abzuräumen.",
        "Keine Idee? Tipp auf Zeig's mir, dann zeigt Hops dir eine gute Stelle und erklärt warum.",
      ],
      faq: [
        ["Ist Block Puzzle kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
        ["Wie bekommt man Punkte?", "Jeder gelegte Block bringt einen Punkt. Eine Linie abräumen bringt 20, zwei auf einmal 50, drei auf einmal 90, und eine Serie abräumender Züge vervielfacht deine Punkte bis zum Vierfachen."],
        ["Wann ist das Spiel vorbei?", "Wenn keins der drei Teile mehr irgendwo aufs Brett passt. Platz für große Teile zu lassen ist der Schlüssel zu langen Spielen."],
        ["Kann man die Teile drehen?", "Nein. Wie beim klassischen Block Puzzle behalten die Teile ihre Form, du musst also planen, wo jedes hinpasst."],
        ["Gibt es ein tägliches Block Puzzle?", "Ja. Beim Tagesrätsel bekommen alle dieselben Teile in derselben Reihenfolge, so lassen sich Punkte fair vergleichen. Erreich das Ziel, um deine Tagesserie zu halten."],
        ["Gibt das Spiel absichtlich schlechte Teile?", "Nein. Die Teile kommen nur aus dem Startwert und der festen Mischung des Schwierigkeitsgrads, für alle gleich. Das Spiel schaut nie, wie du spielst, um es schwerer zu machen; es prüft das Brett nur, damit du nie eine Leiste bekommst, in der nichts passt. Es entscheidet allein dein Können."],
      ],
    },
    mahjong: {
      intro:
        "Mahjong kostenlos spielen, online und ohne Download: das klassische Mahjong-Solitaire zum Paare-Finden, im Porzellan-und-Pfingstrosen-Look von GameLake: die klassischen Zeichen, Kreise und Bambusse, gemalt wie blau-weißes Porzellan, in einem ruhigen Teehaus. Jedes Spielfeld ist so gebaut, dass es sich komplett abräumen lässt.",
      howTo: [
        "Räum das Spielfeld ab, indem du Paare aus gleichen Steinen bildest.",
        "Du kannst nur freie Steine nehmen: Auf ihnen darf nichts liegen, und ihre linke oder rechte Seite muss frei sein.",
        "Tippe einen freien Stein an und dann seinen Zwilling, schon verschwinden beide. Jede Blume passt zu jeder anderen Blume, jede Jahreszeit zu jeder Jahreszeit.",
        "Leicht hat 72 Steine und dunkelt die Steine ab, die du noch nicht nehmen kannst. Mittel hat 108 Steine und Schwer 144, ohne Abdunkeln.",
        "Keine Paare mehr übrig? Mischen verteilt die restlichen Steine neu, und zwar so, dass sich das Spielfeld immer noch lösen lässt.",
      ],
      tips: [
        "Arbeite dich zuerst von oben und an den langen Reihen entlang vor. Steine in der Mitte einer Reihe bleiben am längsten blockiert.",
        "Sind drei oder vier gleiche Steine frei, überleg kurz, bevor du wählst: Nimm das Paar, das die meisten neuen Steine freigibt.",
        "Räum die einfachen Paare an den Rändern nicht zu früh ab, wenn sie gar nichts blockieren.",
        "Findest du Paare schnell hintereinander, baust du eine Kombo auf und bekommst Extrapunkte.",
      ],
      faq: [
        ["Lässt sich jedes Mahjong-Spielfeld abräumen?", "Ja. Jedes Spielfeld entsteht, indem eine komplette Partie rückwärts gespielt wird. Es gibt also immer einen Weg, es abzuräumen, und daran ändert auch Mischen nichts."],
        ["Welche Steine kann ich paaren?", "Gleiche Steine, zum Beispiel zwei Kreis-5er. Die vier Blumen passen alle zueinander, die vier Jahreszeiten ebenso."],
        ["Ist dieses Mahjong kostenlos?", "Ja. Du spielst Mahjong kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
        ["Gibt es ein tägliches Mahjong?", "Ja. Das Spielfeld im Modus Täglich ist an diesem Tag für alle gleich und hat eine eigene Bestenliste."],
        ["Was ist der Unterschied zwischen Mahjong und Mahjong Solitär?", "Klassisches Mahjong spielen vier Leute, die Steine ziehen und abwerfen, um Hände zu bilden. Mahjong Solitär nutzt dieselben Steine für ein Rätsel allein: Paare freier Steine abräumen, bis das Brett leer ist."],
        ["Ist Mahjong schwer zu lernen?", "Mahjong Solitär lernst du in einer Minute: Tipp zwei gleiche freie Steine an (nichts darauf, eine Seite offen). Blumen passen zu Blumen, Jahreszeiten zu Jahreszeiten, und auf Leicht sind blockierte Steine abgedunkelt."],
      ],
    },
    solitaire: {
      intro:
        "Solitär kostenlos online spielen: der Kartenspiel-Klassiker Klondike, gemacht für Handy und Computer, ohne Download. Jedes Spiel auf GameLake wurde vorher von einem Solver geprüft, jede Partie, die du startest, ist also lösbar.",
      howTo: [
        "Bring alle 52 Karten auf die vier Ablagestapel oben und leg dabei jede Farbe vom Ass bis zum König aufsteigend ab.",
        "In den sieben Spalten legst du absteigend und abwechselnd rot und schwarz an: Eine rote 9 kommt auf eine schwarze 10. Eine ganze Reihe offener Karten kannst du auf einmal verschieben.",
        "Auf eine leere Spalte darf nur ein König (oder eine Reihe, die mit einem König beginnt).",
        "Tippe auf den Nachziehstapel, um Karten aufzudecken. Bei Leicht und Täglich ziehst du eine Karte, bei Mittel und Schwer jeweils drei.",
        "Tippe eine Karte an, dann springt sie automatisch an die beste Stelle, oder zieh sie dorthin, wo du sie haben willst. Zurück steht dir jederzeit zur Verfügung, und bei Zeig's mir zeigt Hops dir einen guten Zug und erklärt warum.",
      ],
      tips: [
        "Deck verdeckte Karten auf, wann immer es geht. Meist sind sie es, die eine Partie blockieren.",
        "Mach eine Spalte nur dann leer, wenn du schon einen König hast, der dort hinein kann.",
        "Hast du die Wahl, spiel zuerst Karten aus den Spalten, bevor du vom Nachziehstapel ziehst.",
        "Leg niedrige Karten nicht zu früh auf die Ablagestapel, wenn du sie noch brauchst, um Karten der anderen Farbe anzulegen.",
      ],
      faq: [
        ["Kann man jedes Solitär-Spiel gewinnen?", "Auf GameLake ja. Jedes Spiel wird vorher vom Computer gelöst, bevor du es bekommst. Es gibt also immer einen Weg zum Sieg."],
        ["Was ist der Unterschied zwischen 1 Karte und 3 Karten ziehen?", "Bei 1 Karte deckst du vom Nachziehstapel immer nur eine Karte auf, das ist leichter. Bei 3 Karten sind es drei auf einmal, und du kannst nur die oberste spielen. Das macht das Vorausplanen schwieriger."],
        ["Ist Solitär kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
        ["Gibt es ein tägliches Solitär?", "Ja. Das Spiel im Modus Täglich ist an diesem Tag für alle gleich und hat eine eigene Bestenliste."],
      ],
    },
    spider: {
      intro:
        "Spider Solitär kostenlos online spielen, mit 1, 2 oder 4 Farben und ohne Download. Zwei Kartenspiele, zehn Spalten und ein zufriedenes Klicken, jedes Mal wenn eine komplette Reihe den Tisch verlässt.",
      howTo: [
        "Räum den Tisch ab, indem du acht vollständige Reihen vom König bis zum Ass in jeweils einer Farbe bildest.",
        "Du kannst jede Karte auf eine Karte legen, die um einen Wert höher ist, egal welche Farbe. Verschieben lassen sich aber nur Reihen in derselben Farbe.",
        "Ist eine Reihe vom König bis zum Ass in einer Farbe komplett, verschwindet sie automatisch vom Tisch.",
        "Tippe auf den Nachziehstapel, um auf jede Spalte eine neue Karte zu geben. Solange eine Spalte leer ist, kannst du nicht geben.",
        "Leicht spielt mit 1 Farbe, Mittel mit 2 Farben und Schwer mit allen 4 Farben. Täglich wird mit 2 Farben gespielt.",
      ],
      tips: [
        "Bau möglichst in derselben Farbe. Gemischte Reihen lassen sich nicht als Ganzes verschieben.",
        "Leere Spalten sind Gold wert. Nutz sie, um Reihen zu entwirren, statt sie sofort wieder zu füllen.",
        "Deck verdeckte Karten auf, bevor du eine neue Reihe gibst, denn jedes Geben verschüttet die Spalten.",
        "Bei 2 und 4 Farben ist Zurück dein bester Freund: Probier einen Weg aus und geh zurück, wenn er nirgendwo hinführt.",
      ],
      faq: [
        ["Mit wie vielen Farben soll ich spielen?", "Fang mit 1 Farbe (Leicht) an, um das Spiel zu lernen, steig dann auf 2 Farben (Mittel) um und versuch dich an 4 Farben (Schwer), wenn du eine echte Herausforderung willst."],
        ["Warum kann ich keine neuen Karten geben?", "Jede Spalte braucht mindestens eine Karte, bevor du eine neue Reihe gibst. Leg zuerst eine Karte in die leere Spalte."],
        ["Ist Spider Solitär kostenlos?", "Ja, du kannst es kostenlos im Browser auf jedem Gerät spielen, ohne Download."],
        ["Was ist Spider Solitär?", "Eine Patience mit zwei Kartenspielen und zehn Spalten. Du baust Reihen vom König bis zum Ass, und jede vollständige Reihe in einer Farbe verlässt den Tisch."],
        ["Gibt es ein tägliches Spider Solitär?", "Ja. Das Tagesspiel hat zwei Farben, ist an dem Tag für alle gleich und hat eine eigene Bestenliste."],
      ],
    },
    freecell: {
      intro:
        "FreeCell kostenlos online spielen, mit den klassischen nummerierten Spielen und ohne Download. Alle Karten liegen von Anfang an offen, es kommt also ganz aufs Planen an, und fast jedes Spiel ist lösbar.",
      howTo: [
        "Bring alle Karten auf die vier Ablagestapel und leg dabei jede Farbe vom Ass bis zum König aufsteigend ab.",
        "In den acht Spalten legst du absteigend und abwechselnd rot und schwarz an, zum Beispiel eine schwarze 7 auf eine rote 8.",
        "In den vier freien Zellen oben kannst du einzelne Karten zwischenparken, während du umsortierst.",
        "Mehrere Karten auf einmal verschieben kannst du, wenn genug freie Zellen und leere Spalten da sind, um sie einzeln umzulegen.",
        "Tippe eine Karte an, damit sie an die beste Stelle wandert, oder zieh sie. Karten, die nicht mehr gebraucht werden, wandern von selbst auf die Ablagestapel.",
      ],
      tips: [
        "Freie Zellen sind schnell voll. Nutz sie nur, wenn ein Zug dich klar näher daran bringt, ein Ass oder eine niedrige Karte freizulegen.",
        "Eine leere Spalte ist mehr wert als eine freie Zelle: Mit ihr kannst du längere Reihen verschieben.",
        "Kümmere dich zuerst darum, Asse und Zweien freizulegen. Verschüttete niedrige Karten blockieren die meisten Spiele.",
        "Denk vor dem Start ein paar Züge voraus. Alle Karten sind sichtbar, Überraschungen gibt es also keine.",
      ],
      faq: [
        ["Kann man jedes FreeCell-Spiel gewinnen?", "Fast. Von den klassischen nummerierten Spielen gilt nur eines (#11982) als unlösbar, und das kommt hier nicht vor."],
        ["Was bedeuten die Spielnummern?", "Das sind die klassischen FreeCell-Spielnummern. So kannst du dasselbe Spiel mit Freunden vergleichen."],
        ["Ist FreeCell kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy oder Computer, ohne Download."],
        ["Was ist FreeCell?", "Eine Patience mit einem Spiel, bei der alle 52 Karten offen in acht Spalten liegen, dazu vier freie Zellen zum Ablegen. Nichts ist verdeckt und es gibt keinen Stapel: Hier gewinnt Planung, nicht Glück."],
        ["Gibt es ein tägliches FreeCell?", "Ja. Das Tagesspiel ist an dem Tag für alle gleich und hat eine eigene Bestenliste."],
      ],
    },
    minesweeper: {
      intro:
        "Das klassische Minesweeper, neu gebaut fürs Handy: Räum das Spielfeld ab, ohne die Minen unter den Feldern auszugraben. Jedes Spielfeld lässt sich allein mit Logik lösen, du musst also nie raten.",
      howTo: [
        "Tippe auf ein beliebiges Feld, um zu graben. Der erste Tipp ist immer sicher und öffnet meist ein großes Stück des Felds.",
        "Eine Zahl zeigt, wie viele Minen dieses Feld berühren, diagonal mitgezählt.",
        "Wenn du sicher bist, dass unter einem Feld eine Mine liegt, drück lange darauf (oder wechsle in den Flaggen-Modus), um eine Flagge zu setzen.",
        "Deck alle sicheren Felder auf, um das Feld zu räumen. Gräbst du eine Mine aus, ist das Spiel vorbei.",
        "Wähle Leicht (9×9, 10 Minen), Mittel (14×10, 21) oder Schwer (18×12, 36), oder spiel das Tagesfeld, das für alle gleich ist.",
      ],
      tips: [
        "Fang an den Rändern des aufgedeckten Bereichs an: Eine 1, die nur ein geschlossenes Feld berührt, heißt, dass dort eine Mine liegt.",
        "Hat eine Zahl schon alle ihre Minen markiert, sind alle anderen Felder um sie herum sicher.",
        "Achte an den Rändern auf die Muster 1-2-1 und 1-2-2-1; sie lösen sich immer gleich auf.",
        "Kommst du nicht weiter? Tippe auf Lehr mich: Hops lässt die Zahlen leuchten, die du lesen musst, und die Felder, die sie entscheiden, und erklärt warum. Der Glücksklee rettet dich einmal pro Spiel.",
      ],
      faq: [
        ["Ist dieses Minesweeper kostenlos?", "Ja. Minesweeper auf GameLake ist kostenlos im Browser auf Handy, Tablet und Computer, ohne Download und ohne Anmeldung."],
        ["Muss ich jemals raten?", "Nein. Jedes Spielfeld wird so erzeugt, dass es ab dem ersten Tipp mit Logik lösbar ist."],
        ["Wie setze ich auf dem Handy eine Flagge?", "Drück lange auf ein Feld, oder stell den Modus-Knopf auf Flagge und tippe."],
        ["Was ist das Tagesfeld?", "Ein Spielfeld pro Tag, für alle Spieler gleich. Deine Zeit und deine Punkte kommen in die heutige Bestenliste, und wer jeden Tag löst, baut seine Serie aus."],
        ["Was bedeuten die Zahlen bei Minesweeper?", "Jede Zahl sagt, wie viele Minen das Feld berühren, gezählt über alle acht Nachbarn, diagonal eingeschlossen. Eine 1 neben genau einem geschlossenen Feld heißt: Dort liegt eine Mine."],
        ["Wie spielt man Minesweeper?", "Tipp auf ein Feld, um zu graben; das erste ist immer sicher. Schließ aus den Zahlen, wo die Minen liegen, markier sie mit Flaggen und deck alle sicheren Felder auf, um zu gewinnen."],
      ],
    },
    sudoku: {
      intro:
        "Sudoku kostenlos online spielen, mit einem neuen Tagesrätsel und drei Schwierigkeitsstufen. Jedes Rätsel hat genau eine Lösung und wird nach den nötigen Lösungstechniken eingestuft. Leicht ist also wirklich leicht und Schwer wirklich schwer.",
      howTo: [
        "Füll das 9×9-Gitter so aus, dass in jeder Zeile, jeder Spalte und jedem 3×3-Block die Zahlen 1 bis 9 genau einmal vorkommen.",
        "Tippe auf ein Feld und dann auf eine Zahl, um sie einzutragen. Am Computer gehen auch die Pfeiltasten und die Tasten 1–9.",
        "Schalte Notizen ein, um beim Überlegen mögliche Kandidaten einzutragen.",
        "Eine falsche Zahl kostet ein Leben, du hast drei. Du kommst nicht weiter? Tippe auf Zeig's mir: Hops kreist die Zahlen ein, auf die es ankommt, lässt das passende Feld leuchten und erklärt warum, so lernst du den Trick, statt nur die Lösung zu bekommen.",
      ],
      tips: [
        "Geh zuerst jede Zahl von 1 bis 9 durch alle Blöcke durch: Diese „versteckten Einer“ knacken die meisten leichten Rätsel.",
        "Nutze bei Mittel und Schwer die Notizen. Wenn zwei Felder einer Zeile nur dieselben zwei Zahlen haben können, streich diese Zahlen im Rest der Zeile.",
        "Arbeite an der Zeile, Spalte oder dem Block, der am vollsten ist. Dort gibt es die wenigsten Möglichkeiten.",
        "Bist du unsicher, lass das Feld lieber leer. Ein Rateversuch, der ein Leben kostet, ist schlimmer als eine kurze Denkpause.",
      ],
      faq: [
        ["Wie viele Sudoku-Rätsel gibt es?", "Unbegrenzt viele. Jedes Mal, wenn du auf Neues Spiel tippst, wird ein neues Rätsel erzeugt, dazu gibt es ein Tagesrätsel für alle."],
        ["Was ist der Unterschied zwischen den Stufen?", "Leicht lässt sich mit Einern lösen, Mittel braucht Paare, und Schwer verlangt anspruchsvollere Paar- und Block-Linien-Techniken."],
        ["Kann ich ein Rätsel später weiterspielen?", "Ja. Dein Spiel wird auf deinem Gerät gespeichert und geht genau dort weiter, wo du aufgehört hast."],
        ["Wie geht Sudoku?", "Füll das 9×9-Gitter so, dass jede Zeile, jede Spalte und jeder 3×3-Block die Zahlen 1 bis 9 genau einmal enthält. Fang bei den vollsten Zeilen und Blöcken an: Dort gibt es die wenigsten Möglichkeiten."],
        ["Wie löst man ein Sudoku?", "Geh jede Zahl von 1 bis 9 durch die Blöcke durch und trag sie ein, wo sie nur an eine Stelle passt. Bei schweren Rätseln helfen Notizen: Passen in einer Zeile zwei Felder nur zu denselben zwei Zahlen, streich diese Zahlen im Rest der Zeile."],
      ],
    },
    wordsearch: {
      intro:
        "Wortsuche kostenlos online, mit Rätseln zu verschiedenen Themen in acht Sprachen. Finde alle versteckten Wörter im Buchstabensalat, von entspannten 8×8-Feldern bis zu kniffligen 12×12-Gittern, in denen die Wörter in alle Richtungen laufen.",
      howTo: [
        "Schau dir die Wortliste an und such jedes Wort im Buchstabengitter.",
        "Zieh mit dem Finger oder der Maus über das Wort, oder tippe erst auf den ersten und dann auf den letzten Buchstaben.",
        "Gefundene Wörter werden eingekreist und auf der Liste abgehakt. Finde alle, um das Rätsel zu lösen.",
        "Bei Leicht sind 6 Wörter waagerecht und senkrecht versteckt, bei Mittel kommen Diagonalen dazu, und Schwer nutzt ein 12×12-Gitter mit Wörtern in alle acht Richtungen, auch rückwärts.",
      ],
      tips: [
        "Such zuerst nach seltenen Buchstaben wie Q, Z, X oder J. Sie fallen schnell auf und grenzen ein, wo ein Wort stecken kann.",
        "Halte Ausschau nach den ersten beiden Buchstaben eines Wortes zusammen statt nur nach dem ersten.",
        "Denk bei Schwer daran, dass Wörter auch von rechts nach links und von unten nach oben laufen können.",
        "Willst du gegen jemanden antreten, öffne den Tab Wettlauf. Mit Freund spielen gibt dir einen Link zum Verschicken; Schnelles Spiel findet die nächste Person, die auf Deutsch spielt, und meldet sich in 20 Sekunden niemand, spielst du gegen Hops. Ihr bekommt beide dasselbe Rätsel, und wer zuerst alle Wörter findet, gewinnt.",
      ],
      faq: [
        ["Ist die Wortsuche kostenlos?", "Ja, du spielst kostenlos im Browser, ohne Download. Jedes Spiel bringt ein neues Rätsel, und es gibt auch ein Tagesrätsel."],
        ["Welche Themen gibt es?", "Die Rätsel haben Themen wie Leben am See, Tiere, Obst, Wetter und Sport, mit Wörtern in deiner Sprache."],
        ["Kann ich auf dem Handy spielen?", "Ja. Die Wortsuche ist für Touchscreens gemacht: Zieh über ein Wort oder tippe auf seinen ersten und letzten Buchstaben."],
        ["Gibt es die Wortsuche auch für mehrere Spieler?", "Ja. Wähle Wettlauf und dann Mit Freund spielen, um einen Link zu verschicken, oder Schnelles Spiel, um gegen jemanden anzutreten, der gerade auf Deutsch eine Partie sucht. Ihr bekommt dasselbe Rätsel, und wer zuerst fertig ist, gewinnt. Kostenlos und ohne Konto."],
      ],
    },
    scramble: {
      intro:
        "Spiel Buchstabensalat kostenlos online: Bring die Buchstaben in die richtige Reihenfolge und finde jedes Wort, mit einem Thema als Hinweis. Acht Wörter pro Runde von Leicht bis Schwer, jeden Tag ein neues Tagesrätsel und Wettläufe gegen Freunde.",
      howTo: [
        "Jede Runde hat ein Thema, etwa Obst oder Tiere, und eine Reihe durcheinandergewirbelter Wörter.",
        "Tippe die Buchstaben der Reihe nach an, um das Wort zu bilden, oder schreib sie mit der Tastatur. Tippe einen gesetzten Buchstaben an, um ihn zurückzulegen.",
        "Sind alle Felder voll, wird das Wort geprüft. Ein anderes echtes Wort aus denselben Buchstaben zählt auch.",
        "Mischen wirbelt die Buchstaben neu durcheinander, Überspringen geht zum nächsten Wort, und ein Tipp setzt den nächsten richtigen Buchstaben (drei pro Runde).",
        "Leicht hat kurze Wörter mit vorgegebenem Anfangsbuchstaben, Mittel 4 bis 8 Buchstaben, Schwer 6 bis 10. Das Tagesrätsel ist für alle gleich.",
      ],
      tips: [
        "Such zuerst den Anfangsbuchstaben. Steht er, siehst du den Rest des Worts viel leichter.",
        "Achte auf Buchstaben, die oft zusammenstehen, wie SCH, CH, EI, IE oder die Endung -EN.",
        "Nutz das Thema: Überleg dir ein paar passende Wörter und prüf, welches diese Buchstaben hat.",
        "Hängst du fest? Misch neu. In einer anderen Reihenfolge springt das Wort oft ins Auge.",
      ],
      faq: [
        ["Wie löst man einen Buchstabensalat?", "Fang mit dem Thema und dem Anfangsbuchstaben an, such häufige Buchstabenpaare und probier dann die übrigen Buchstaben. Neu mischen hilft, das Wort anders zu sehen."],
        ["Ist das kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Gibt es ein tägliches Rätsel?", "Ja. Das Tagesrätsel hat für alle dasselbe Thema und dieselben Wörter und zählt für deine Serie."],
        ["Kann ich gegen Freunde spielen?", "Ja. Wähl Wettlauf und dann Mit Freund spielen, um einen Link zu schicken. Ihr bekommt dieselben Buchstaben, und wer zuerst alle Wörter entwirrt, gewinnt."],
      ],
    },
    memory: {
      intro:
        "Spiel Paare finden kostenlos online: Dreh immer zwei Karten um und finde alle passenden Paare. Wähl ein Spielfeld mit 6 bis 18 Paaren, mit Basar-Schätzen (die Karten Kosmische Postkarten und Inselentdecker schaltest du mit neuen Levels frei), schlag deinen Bestwert allein, tritt gegen Hops in Leicht, Mittel oder Schwer an, spiel mit Freunden an einem Gerät oder online und versuch das Tagesrätsel, das für alle gleich ist.",
      howTo: [
        "Alle Karten liegen zu Beginn verdeckt. Tipp eine Karte an, um sie umzudrehen, dann eine zweite.",
        "Zeigen beide dasselbe Bild, gehört dir das Paar und du bist noch mal dran. Sonst werden beide wieder umgedreht: Merk dir, wo sie lagen!",
        "Allein räumst du das Spielfeld in möglichst wenigen Zügen ab. Weniger Züge bringen mehr Sterne, und für jede Feldgröße wird dein Bestwert gespeichert.",
        "Gegen Hops oder Freunde wird abwechselnd gespielt. Wer die meisten Paare hat, wenn das letzte gefunden ist, gewinnt.",
        "Im Tagesrätsel hat an diesem Tag jeder dieselben 12 Paare, so kannst du deine Züge mit Freunden vergleichen.",
      ],
      tips: [
        "Fang in einer Ecke an und geh das Feld der Reihe nach durch: Plätze nebeneinander merkt man sich leichter als wild verteilte Karten.",
        "Sag dir die Bilder beim Aufdecken leise vor (Reiher oben links, Ente in der Mitte), dann bleiben sie besser hängen.",
        "War das Gegenstück deiner ersten Karte noch nicht zu sehen, dreh eine unbekannte Karte um: So lernst du in jedem Fall etwas Neues.",
        "Schau auch bei Hops' Zügen genau hin: Jede Karte, die er aufdeckt, ist eine kostenlose Information für dich.",
        "Nicht weiter? Tipp auf Zeig's mir und Hops zeigt dir ein Paar, das du schon gesehen hast, oder sagt dir, welche Karte du probieren sollst.",
      ],
      faq: [
        ["Wie spielt man Paare finden?", "Alle Karten liegen verdeckt. Wer dran ist, dreht zwei Karten um. Ein passendes Paar darf man behalten und noch mal ziehen; zwei verschiedene Bilder werden wieder umgedreht. Sind alle Paare gefunden, gewinnt, wer die meisten hat."],
        ["Wie viele Karten hat das Spiel?", "Hier wählst du: 12 Karten (6 Paare), 16 (8 Paare), 20 (10 Paare), 24 (12 Paare) oder 36 Karten (18 Paare). Kleine Felder passen gut für kleine Kinder; 36 Karten sind ein echtes Gedächtnistraining."],
        ["Ist Paare finden gut für Kinder?", "Ja. Paare suchen trainiert das Kurzzeitgedächtnis, die Konzentration und die Aufmerksamkeit, und für die Bilder muss man nicht lesen können. Fang mit 6 Paaren an und steiger dich."],
        ["Was ist die beste Strategie?", "Dreh neue Karten um, solange du kein Paar kennst, und nimm zuerst die Paare, die du schon gesehen hast. Merk dir auch die Karten, die deine Mitspieler aufdecken."],
        ["Kann ich mit Freunden spielen?", "Ja. Wähl Mit Freunden für 2 bis 4 Spieler abwechselnd an einem Gerät, oder Online, um mit Freunden überall per Link oder Code zu spielen, oder per Schnellspiel."],
      ],
    },
    drawtogether: {
      intro:
        "Spiel Zusammen malen kostenlos online: Zwei Menschen zeichnen gleichzeitig dasselbe Bild, jeder auf dem eigenen Handy oder Computer, und sehen die Striche des anderen live entstehen. Einfache, schnelle Werkzeuge (Stift, durchscheinender Marker, Wachsmalstift, Regenbogen, Stempel und Füllen), die flüssig bleiben, egal wie detailliert das Bild wird, und ein kostenloser Einladungslink ohne Anmeldung. Du kannst auch allein auf diesem Gerät zeichnen und das Bild speichern.",
      howTo: [
        "Wähle Online, eröffne einen Tisch und schick deinem Schatz den Link. Sobald er geöffnet ist, seid ihr auf derselben Leinwand.",
        "Wähl unter der Leinwand ein Werkzeug: Stift, Marker, Wachsmalstift, Regenbogen, Stempel, Radiergummi oder Füllen. Dann tipp auf eine Farbe oder auf die letzte, um deine eigene zu mischen.",
        "Mal mit dem Finger, der Maus oder einem Stift. Die Striche deines Schatzes erscheinen, während sie gemalt werden, mit dem Namen am Pinsel.",
        "Rückgängig nimmt nur deine eigenen Linien zurück. Über den Menüknopf wechselst du das Papier oder fängst eine neue Leinwand an (online sagt ihr beide erst Ja).",
        "Tippe auf Speichern, um das fertige Bild auf deinem Gerät zu behalten. Es wird nichts hochgeladen.",
      ],
      tips: [
        "Mal große Flächen zuerst mit dem durchscheinenden Marker aus und zeichne dann die Umrisse mit dem Stift darüber.",
        "Zeichne mit dem Stift eine geschlossene Form und füll sie mit einem Tipp. Stempel verteilen Herzen, Sterne oder Blumen entlang einer Linie.",
        "Zoom mit zwei Fingern für kleine Details und tipp auf die Prozentzahl, um wieder das ganze Bild zu sehen.",
        "Keine Idee? Tippe auf Eine Idee? und Hops schlägt euch etwas zum gemeinsamen Malen vor.",
        "Teilt euch die Arbeit: Einer malt den Hintergrund, der andere das Motiv davor. Eine schöne Art, ohne Worte zu reden.",
      ],
      faq: [
        ["Können zwei Leute online auf derselben Leinwand malen?", "Ja. Wähle **Online**, eröffne einen Tisch und schick den Link. Jeder malt auf seinem Gerät und ihr seht die Striche des anderen, während sie entstehen, ohne Konto und ohne App."],
        ["Ist Zusammen malen kostenlos?", "Ja, kostenlos im Browser auf Handy, Tablet und Computer. Keine Käufe, nichts zu installieren."],
        ["Kann mein Schatz meine Linien rückgängig machen?", "Nein. Rückgängig nimmt nur deine eigenen Linien zurück, nie die vom anderen. Den Radiergummi könnt ihr beide überall auf dem Bild benutzen, wie auf Papier."],
        ["Wie speichere ich unser Bild?", "Tippe auf **Speichern**. Das Bild entsteht auf deinem Gerät mit dem gewählten Papier und wird von dort gespeichert oder geteilt. Es wird nirgends hochgeladen."],
        ["Was passiert, wenn mein Schatz den Tisch verlässt?", "Das Bild bleibt. Du kannst allein weitermalen oder wieder einladen, und der neue Tisch beginnt mit demselben Bild."],
      ],
    },
    lovetester: {
      intro:
        "Spiel den Love Tester kostenlos online: eine Retro-Liebesmaschine aus der Spielhalle für zwei. Statt aus euren Namen zu raten, testet sie etwas Echtes: ob ihr im selben Takt tippen könnt. Jeder hat eine Daumentaste; je näher eure Tipper beieinander liegen, desto heißer die Anzeige, von Eiskalt bis Seelenverwandt. Auf einem Handy oder einer Tastatur, oder auf zwei Handys per Link.",
      howTo: [
        "Gebt eure Namen ein, wählt einen Takt (Langsamer Tanz, Pop-Schwarm oder Speed-Date) und tippt auf Maschine starten.",
        "Nach dem Einzählen fliegen Ringe auf das Herz zu. Tippe auf deine Taste, wenn ein Ring es erreicht. Auf der Tastatur ist links A und rechts L.",
        "Jeder Schlag wertet, wie nah eure beiden Tipper beieinander und am Takt lagen. Gemeinsame Tipper füllen die Anzeige am schnellsten.",
        "Nach 30 Sekunden gibt die Maschine ihr Urteil: euer Liebeslevel, wie oft ihr im Takt wart, eure beste Serie und wer eher zu früh oder zu spät tippt.",
      ],
      tips: [
        "Schaut auf denselben Ring, nicht auf den Daumen des anderen.",
        "Fangt mit Langsamer Tanz an und probiert einen schnelleren Takt, wenn ihr ihn gefunden habt.",
        "Zählt den Takt gemeinsam laut mit. Das hilft mehr, als man denkt.",
      ],
      faq: [
        ["Wie funktioniert der Love Tester?", "Er misst Timing, nicht Namen. Bei jedem Schlag tippt ihr beide, und je näher eure Tipper beieinander und am Takt liegen, desto höher euer Liebeswert."],
        ["Können wir auf zwei Handys spielen?", "Ja. Wählt Online und schick deinem Schatz den Link. Ihr tippt beide auf Bereit, und die Maschine zählt euch gleichzeitig ein."],
        ["Wie bekommt man 100 % beim Liebestest?", "Tippe die ganze Runde lang genau gleichzeitig mit deinem Partner, im Takt. Je näher eure Tipps beieinander landen, desto heißer die Anzeige; bleibt ihr bis zum Ende im Takt, sagt die Maschine Seelenverwandt."],
      ],
    },
    escaperoom: {
      intro:
        "Spiel kostenlos ein Escape-Room-Spiel für zwei im Browser: Das Haus des Uhrmachers. Du sitzt im Arbeitszimmer fest, dein Freund nebenan in der Werkstatt, und jeder Raum hat die Hinweise für die Schlösser des anderen. Lies ihm deine Uhren vor, lass dir seine Gläser vorlesen, reicht ein Zahnrad und einen Schlüssel durch die Klappe und dreht zum Schluss gemeinsam die Klinken. Etwa 20 Minuten, ohne Download, jeder Raum in echtem 3D. Vier Fälle warten: Das Haus des Uhrmachers, Der Nachtzug (zwei Abteile eines Nachtzugs), Suite 214 (zwei Suiten eines Grandhotels der 1920er) und der schwere, Die Nachtgalerie: ein Museum nach Feierabend, drei Räume und vierzehn Schlösser.",
      howTo: [
        "Wähle einen Fall, tippe auf Mit einem Freund spielen und schick den Einladungslink. Jeder bekommt einen seiner zwei Räume.",
        "Zieh, um dich im ganzen Raum umzusehen, und tippe auf alles, was dir auffällt, für eine Nahaufnahme. Schlösser öffnest du in den Nahaufnahmen.",
        "Deine Hinweise öffnen seine Schlösser und seine deine, also redet: schreibt ins Sprachrohr, schickt eine kurze Nachricht oder telefoniert.",
        "Reicht Gegenstände durch die Klappe in der Wand. Sind beide Türen offen, dreht eure Klinken im selben Moment, um zu entkommen.",
      ],
      tips: [
        "Beschreib genau, was du siehst: Größen, Farben, Symbole und Reihenfolgen zählen.",
        "Festgefahren? Jedes Schloss hat drei Tipps, vom Schubs bis zur Lösung. Je drei Tipps kosten einen Stern.",
        "Spielt an einem Computer und einem Handy oder mit zwei Handys auf demselben Sofa: Jeder braucht seinen eigenen Bildschirm.",
      ],
      faq: [
        ["Wie spielt man einen Escape Room zu zweit online?", "Jeder öffnet seinen Raum auf seinem eigenen Gerät. Die Hinweise für die Schlösser des einen Raums stecken im anderen, also beschreibt ihr euch, was ihr seht, und reicht Gegenstände durch eine Klappe, bis beide Türen offen sind."],
        ["Ist dieses Escape-Room-Spiel kostenlos?", "Ja. Es ist kostenlos, läuft im Browser auf Handy und Computer und braucht weder Download noch Konto."],
        ["Kann ich das Escape Room Spiel allein spielen?", "Ja. Tippe bei einem Fall auf Allein spielen und du spielst beide Räume selbst: Mit dem Raum-Knopf oben wechselst du, und was du durch die Klappe gibst, landet direkt in deinem anderen Raum. Ein Schloss, das euch beide braucht, gibt dir 15 Sekunden, um von einer Tür zur anderen zu kommen. Solo-Fluchten zählen in derselben Bestenliste wie die zu zweit."],
        ["Wie lange dauert es?", "Die meisten Paare entkommen dem Haus des Uhrmachers in 15 bis 30 Minuten. Unter 18 Minuten mit wenigen Tipps gibt es drei Sterne."],
        ["Wie viele Fälle gibt es?", "Vier: Das Haus des Uhrmachers, Der Nachtzug, Suite 214 und Die Nachtgalerie. Jeder hat seine Räume, eigene Rätsel und einen eigenen Weg, Dinge zu reichen: eine Klappe, den Spalt unter einer Tür, einen Speiseaufzug oder einen Fundsachen-Schlitz."],
        ["Warum ist Die Nachtgalerie schwer?", "Jeder Hinweis ist auf beide Räume verteilt, also öffnet keiner ein Schloss allein. Drei falsche Codes hintereinander sperren das Schloss 20 Sekunden, Tipps gibt es erst nach drei Minuten und jeder kostet zwei Minuten. Am Ende trefft ihr euch im Tresorraum und zieht beide Hebel innerhalb von zwei Sekunden."],
      ],
    },
    twotruths: {
      intro:
        "Spiel Zwei Wahrheiten, eine Lüge kostenlos online: der Klassiker zum Kennenlernen für Paare, Freunde und Partys. Schreib drei Dinge über dich, zwei wahr und eins gelogen, und die anderen versuchen, die Lüge zu finden. Keine Idee? Tipp auf Gib mir eine Idee für Satzanfänge aus fünf Paketen, von Freunde bis Party. Gebt ein Handy herum oder spielt mit einem Einladungslink jeder auf seinem eigenen.",
      howTo: [
        "Trag die Namen ein (2 bis 8), wähl ein Paket und wie viele Runden pro Person, und tipp auf Akte öffnen.",
        "Wer erzählt, schreibt drei Aussagen über sich, markiert die Lüge und legt sie fest. Alle anderen schauen weg.",
        "Gib das Handy weiter: Jeder Ratende wählt die Aussage, die er für die Lüge hält. Vorher darfst du eine Frage stellen.",
        "Die Lüge wird gestempelt: 10 Punkte für jeden, der sie gefunden hat, und 10 für den Erzähler pro reingelegter Person. Dann erzählt er die Geschichte zu einer Wahrheit.",
      ],
      tips: [
        "Die besten Lügen sind langweilig: Ein kleines, glaubwürdiges Detail schlägt eine wilde Geschichte.",
        "Lass eine Wahrheit so unwahrscheinlich klingen, dass sie wie die Lüge aussieht.",
        "Online schreiben alle gleichzeitig, also geht eine Runde auch zu acht schnell.",
      ],
      faq: [
        ["Wie spielt man Zwei Wahrheiten, eine Lüge?", "Jeder sagt drei Dinge über sich: zwei stimmen, eins ist gelogen. Die anderen raten, welches die Lüge ist. Wer sie findet, bekommt Punkte; wer andere reinlegt, auch."],
        ["Was sind gute Ideen für zwei Wahrheiten, eine Lüge?", "Kleine, konkrete Fakten funktionieren am besten: dein erster Job, ein Essen, das du hasst, ein Ort, an dem du warst. Tipp im Spiel auf Gib mir eine Idee für Satzanfänge zu Kindheit, Reisen, eurer Beziehung und mehr."],
        ["Kann man Zwei Wahrheiten, eine Lüge online spielen?", "Ja. Wähl Online, lade Freunde oder deinen Partner per Link ein, und jeder spielt auf seinem Handy. Kostenlos und ohne Download."],
      ],
    },
    minddial: {
      intro:
        "Spiel Mind Dial kostenlos online: ein Hinweisspiel für 2 bis 8 Spieler. Jede Karte ist eine Skala zwischen zwei Gegensätzen, etwa Kalt und Heiß. Ein Spieler sieht heimlich, wo das Ziel liegt, und gibt einen Hinweis; alle anderen drehen die Nadel, um es zu finden. Ihr punktet als Team, ideal für Paare, Freunde und Familie. Reicht ein Handy herum oder spielt per Einladungslink auf mehreren Handys.",
      howTo: [
        "Gebt die Namen ein (2 bis 8), wählt 6 oder 10 Karten und tippt auf Start.",
        "Wer den Hinweis gibt, nimmt das Handy, schaut sich das geheime Ziel an und überlegt einen Hinweis, der zu dieser Stelle der Skala passt. Laut sagen oder eintippen.",
        "Weitergeben: Die anderen lesen den Hinweis, ziehen die Nadel dorthin, wo sie das Ziel vermuten, und legen sich fest.",
        "Das Ziel erscheint: 4 Punkte für einen Volltreffer, 3 für nah, 2 für knapp. Der Hinweisgeber wechselt jede Karte. Am Ende zählt ihr die Teampunkte zusammen.",
      ],
      tips: [
        "Ein guter Hinweis liegt dazwischen: Zwischen Kalt und Heiß zeigt „Suppe“ wärmer als „Eis“.",
        "Besprecht euch, bevor ihr festlegt. Über die Nadel zu diskutieren ist der halbe Spaß.",
        "Auf mehreren Handys stellt jeder seine eigene Nadel, das Team bekommt den Durchschnitt.",
      ],
      faq: [
        ["Wie spielt man Mind Dial?", "Ein Spieler sieht einen versteckten Punkt auf einer Skala zwischen zwei Gegensätzen und gibt einen Hinweis. Die anderen drehen die Nadel dorthin, wo sie ihn vermuten. Je näher, desto mehr Punkte fürs ganze Team."],
        ["Wie viele können spielen?", "2 bis 8, auf einem gemeinsamen Handy oder jeder auf seinem eigenen per Einladungslink."],
        ["Ist es kostenlos?", "Ja, kostenlos und im Browser, ohne Download oder Konto."],
      ],
    },
    mash: {
      intro:
        "Spiel MASH kostenlos online: das klassische Zukunftsspiel aus der Schulzeit, auf einem Blatt Linienpapier. MASH steht für die vier englischen Wohnorte Mansion, Apartment, Shack und House (Villa, Wohnung, Hütte, Haus). Trag vier Möglichkeiten für Flitterwochen, Beruf, Haustier, Fahrzeug und Traum-Date ein (oder nimm unsere Ideen), zeichne die Spirale, und MASH zählt sich zu deiner Zukunft durch. Als Paar? Schreibt euch gegenseitig die Möglichkeiten, das wird lustig.",
      howTo: [
        "Gib ein, wessen Zukunft es ist, und füll vier Möglichkeiten pro Zeile aus, oder tippe auf den Würfel für neue Ideen.",
        "Tippe auf Spirale zeichnen und auf Stopp, wann immer du willst. Die Zahl der Ringe ist deine Zauberzahl.",
        "MASH zählt durch alle Möglichkeiten und streicht jede, auf der es landet; Zeilen mit nur noch einer werden übersprungen.",
        "Bleibt in jeder Zeile eine Möglichkeit, ist das deine Zukunft. Teile sie, dreh nochmal oder mach die deines Schatzes.",
      ],
      tips: [
        "Misch Traumoptionen mit albernen: Die lustigen Zukünfte teilt man am liebsten.",
        "Für Paare: Schreib heimlich die Möglichkeiten deines Schatzes und lass ihn die Spirale zeichnen.",
      ],
      faq: [
        ["Wofür steht MASH?", "Für Mansion, Apartment, Shack und House: die vier Orte, an denen du wohnen könntest. Die anderen Zeilen bestimmst du."],
        ["Wie funktioniert das Zählen?", "Deine Zauberzahl zählt durch alle übrigen Möglichkeiten und streicht jede, auf der sie landet, bis in jeder Zeile eine übrig ist."],
        ["Was ist das MASH-Spiel?", "Ein Wahrsage-Spiel auf Papier aus der Schulzeit: Du schreibst Möglichkeiten für Zuhause, Beruf, Haustier und mehr auf, zeichnest eine Spirale für eine Zauberzahl und zählst dich zu einer Zukunft. Nur zum Spaß."],
        ["Wie spielt man MASH auf Papier?", "Schreib MASH oben hin, je vier Möglichkeiten in jede Liste und zeichne eine Spirale, bis jemand Stopp sagt; zähl ihre Ringe. Zähl mit dieser Zahl die Möglichkeiten ab und streich jede, auf die du kommst, bis in jeder Liste eine übrig ist."],
      ],
    },
    fortune: {
      intro:
        "Spiel Himmel und Hölle kostenlos online: das gefaltete Papier-Orakel aus der Schule, gemacht für zwei. Einer bewegt das Papier, der andere wählt eine Farbe und zwei Zahlen, und die letzte Lasche verrät einen Spruch. Vier Pakete (Liebe, Unsere Zukunft, Mutproben zu zweit und Date-Ideen) oder schreib deine eigenen acht Sprüche und schick den Link an deinen Partner.",
      howTo: [
        "Wähl ein Paket. Dein Partner wählt eine der vier Farben.",
        "Es öffnet sich für jeden Buchstaben der Farbe einmal, abwechselnd quer und längs. Dein Partner wählt eine der sichtbaren Zahlen.",
        "Es öffnet sich so oft. Dein Partner wählt eine letzte Zahl, und diese Lasche hebt sich mit dem Spruch.",
        "Frag noch mal mit demselben oder falte ein neues mit acht frischen Sprüchen.",
      ],
      tips: [
        "Wechselt euch ab: einer bewegt das Papier, der andere wählt, dann tauscht ihr.",
        "Mutproben zu zweit und Date-Ideen sind zum Ausprobieren da: Macht heute Abend eine.",
        "Selbst gestalten: Schreib acht süße Sätze und schick den Link, damit dein Partner dein Himmel und Hölle öffnet.",
      ],
      faq: [
        ["Wie funktioniert das Himmel-und-Hölle-Spiel?", "Man wählt eine Farbe, und es öffnet sich einmal pro Buchstabe, dann eine Zahl, und es öffnet sich so oft, dann eine letzte Zahl, deren Lasche man anhebt und den Spruch liest."],
        ["Kann ich eigene Sprüche schreiben?", "Ja. Wähl Selbst gestalten, schreib acht Sprüche und spiel sie selbst oder schick den Link an deinen Partner."],
        ["Ist es kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy oder Computer, ohne Download."],
        ["Wie faltet man Himmel und Hölle?", "Nimm ein quadratisches Blatt, falte alle vier Ecken zur Mitte, dreh es um und falte die Ecken noch einmal zur Mitte. Falte es in beide Richtungen in der Hälfte und steck die Finger in die vier Taschen. Außen Farben, innen Zahlen und unter jede Klappe eine Botschaft."],
        ["Was schreibt man in Himmel und Hölle?", "Farben auf die vier Außenseiten, acht Zahlen auf die Innenseiten und acht Botschaften unter die Klappen: Fragen, Aufgaben oder Pläne. Hier wählst du ein Paket oder schreibst deine eigenen acht Botschaften."],
      ],
    },
    coupleshow: {
      intro:
        "Spiel die Paar-Quiz-Show kostenlos online: eine Retro-Spielshow für zwei im Stil klassischer Paar-Quizshows, auf einem einzigen Handy. Bei jeder Frage wählt die Person, um die es geht, heimlich ihre eigene Antwort, gibt das Handy weiter, und der Partner rät. Ein Treffer bringt Punkte: 10 in Runde 1, 20 in Runde 2 und 30 im Finale. Drei Runden, zwölf Fragen, zwei Pulte und ein großer roter Buzzer.",
      howTo: [
        "Gebt eure Namen ein und tippt auf Show starten.",
        "Die Karte zeigt, um wen es geht. Diese Person wählt ihre Antwort, während der andere wegschaut.",
        "Gebt das Handy weiter. Der Partner rät; ein Treffer bringt die Punkte der Runde.",
        "Drückt den Buzzer für die nächste Frage. Nach drei Runden zeigt das Finale, wie viele Treffer ihr hattet.",
      ],
      tips: [
        "Nicht zu lange überlegen: Das erste Bauchgefühl liegt oft richtig.",
        "Redet über jede Niete. Die Überraschungen sind das Beste.",
        "Runde 3 dreht sich um euch beide und zählt dreifach, also kann sich alles noch drehen.",
      ],
      faq: [
        ["Wie spielt man eine Paar-Spielshow zu Hause?", "Einer beantwortet heimlich eine Frage über sich, der andere rät, und ein Treffer bringt Punkte. Die Paar-Show übernimmt Fragen, Reihenfolge und Punkte auf einem Handy."],
        ["Punkten wir beide?", "Ja. Wer richtig rät, bekommt die Punkte, also punktet ihr beide."],
        ["Ist es kostenlos?", "Ja. Es ist kostenlos im Browser, ohne Download und ohne Anmeldung."],
        ["Wie spielt man ein Paar-Quiz zu Hause?", "Einer beantwortet heimlich eine Frage über sich selbst, der andere rät; stimmt es, gibt es Punkte. Die Paar-Quiz-Show führt Fragen, Reihenfolge und Punkte auf einem Handy."],
        ["Wie viele Fragen gibt es?", "Jede Show hat drei Runden mit je vier Fragen aus einem größeren Pool, also fragt die nächste Show andere Dinge."],
      ],
    },
    duet: {
      intro:
        "Duett-Rhythmus ist ein kostenloses Rhythmusspiel für zwei im Browser. Einer spielt die Melodie auf dem Keytar, der andere Schlagzeug, und die Noten fallen im Takt der Musik über zwei Bahnen herab. Goldene Duett-Noten kommen auf beiden Bahnen gleichzeitig: Trefft sie zusammen, dann füllt sich die Harmonie und der Duett-Modus mit doppelten Punkten startet. 24 eigene Songs vom Walzer bis Disco, drei Schwierigkeitsstufen und eine Schildkrötenband. Spielt an einer Tastatur, an einem Handy mit drei Tasten für jeden oder online auf zwei Handys mit einem Einladungslink.",
      howTo: [
        "Spieler 1 (pink, die Melodie) spielt mit A, S und D. Spieler 2 (blau, das Schlagzeug) mit J, K und L oder den Pfeiltasten. Am Handy hat jeder unten drei Tasten.",
        "Drück die Taste der Bahn genau dann, wenn die Note die Linie unten erreicht. Perfekt, Super und Gut bringen Punkte; eine durchgerutschte Note ist ein Verpasst.",
        "Goldene Noten fallen auf beiden Bahnen gleichzeitig. Trefft sie zusammen und die Harmonie springt hoch; perfekte Treffer füllen sie auch, Fehler leeren sie.",
        "Ist die Harmonie voll, startet der Duett-Modus: Acht Schläge lang zählt jeder Punkt doppelt. Spielt den Song zu Ende für eine Note von S bis D; jeder Song öffnet den nächsten.",
      ],
      tips: [
        "Hört hin, nicht nur hinsehen: Die Melodienoten folgen der Melodie, die Schlagzeugnoten Bassdrum, Snare und Hi-Hat.",
        "Zählt euch vor den goldenen Noten ein, ruhig laut. Sie gemeinsam zu treffen bringt viel mehr als eine lange Solo-Kombo.",
        "Fangt mit Leicht an: weniger Noten, keine Hi-Hats, und sie fallen langsamer.",
      ],
      faq: [
        ["Können wir auf zwei Handys spielen?", "Ja. Wähl Online, eröffne einen Tisch und schick deinem Partner den Link: Jeder spielt seinen Part auf dem eigenen Handy, und der Song startet auf beiden gleichzeitig."],
        ["Kann ich allein spielen?", "Nein, Duett-Rhythmus ist für zwei gemacht: einer spielt die Melodie, der andere Schlagzeug. Online spielst du mit jemandem, der nicht neben dir sitzt."],
        ["Wie bekommen wir ein S?", "Trefft zusammen etwa 94 % der Noten. Perfekte Treffer zählen am meisten, und eine volle Harmonie verdoppelt die Punkte."],
      ],
    },
    armory: {
      intro:
        "Spiel Armory Range kostenlos: ein Ego-Shooter, in dem du eine Waffenkammer aufbaust und einen Schießstand von Gegnern räumst. Kauf Waffen, leg eine Waffe auf ihren Zwilling, um sie aufzurüsten, und steig von einer kleinen Pistole zu Gewehren mit Zielfernrohr, einem gurtgespeisten MG und einer Minigun auf: 16 Modelle in drei Serien, danach endlos Sterne. Auf dem Stand feuert die Waffe von selbst, solange das Fadenkreuz auf einem Ziel liegt; es kommt also darauf an, wohin du zielst und wann du nachlädst. Kopftreffer zahlen doppelt, Serien vervielfachen deine Münzen, und die Nachschubkiste gibt alle paar Minuten eine Gratiswaffe. Ohne Download, am Computer oder Handy.",
      howTo: [
        "Drück auf Spielen, um die nächste Mission zu starten. Gegner kommen durch die Türen und gehen hinter Kisten und Fässern in Deckung.",
        "Ziel mit der Maus oder wisch auf dem Handy mit dem Finger. Die Waffe feuert von selbst, solange das Fadenkreuz auf jemandem liegt; ein Klick oder gedrückte Maustaste feuert auch.",
        "Der Ring jedes Gegners füllt sich, bevor er auf dich schießt. Schalte zuerst aus, wessen Ring fast voll ist, und halte deine Lebensleiste über null.",
        "Drück R (oder Nachladen auf dem Handy) zum Nachladen. Drück noch einmal, während der Balken in der goldenen Marke ist, für perfektes Nachladen: sofort volles Magazin und mehr Schaden, bis es leer ist.",
        "Öffne die Waffenkammer (Knopf oben oder E), um Waffen zu kaufen. Leg eine Waffe auf ihren Zwilling für die nächste Stufe und tippe eine Waffe an, um sie in die Hand zu nehmen. Jede Waffe im Ständer bringt auch Münzen.",
        "Im Tab Munition gibt es schwere Patronen, erweiterte Magazine, schnelle Hände und Hohlspitz. Schaffe Missionen für Münzen und bis zu drei Sterne und spiel geschaffte Missionen erneut.",
      ],
      tips: [
        "Ziel auf den Kopf: Kopftreffer machen doppelten Schaden, und ein Kopftreffer-Kill zahlt doppelt.",
        "Halte die Serie: Je drei Kills ohne Treffer erhöhen deinen Münzmultiplikator, bis ×2,5.",
        "Kombinier ein Paar, bevor du neu kaufst: Die Preise steigen mit jeder gekauften Waffe, Kombinieren kostet nichts.",
        "Öffne die Nachschubkiste, sobald sie wackelt: Sie gibt eine Gratiswaffe, manchmal eine Stufe höher.",
        "Schilde halten Körpertreffer ab: Warte auf den Kopf oder nimm ein Scharfschützengewehr.",
        "Mit dem Scharfschützengewehr zoomt ein tödlicher Kopftreffer heran, und ein One-Shot verlangsamt kurz die Zeit.",
        "Lade zwischen den Wellen nach, nicht mitten im Gefecht, und triff jedes Mal die goldene Marke.",
      ],
      faq: [
        ["Ist Armory Range kostenlos?", "Ja. Es läuft im Browser auf gamelake.com, ohne Download und Anmeldung, am Computer, Tablet oder Handy."],
        ["Wie rüste ich eine Waffe auf?", "Leg in der Waffenkammer eine Waffe auf eine andere derselben Stufe. Das Paar wird zu einer Waffe der nächsten Stufe mit mehr Schaden und mehr Münzen pro Sekunde."],
        ["Wie viele Waffen gibt es?", "Sechzehn Modelle, von der Pistole Pip bis zur Minigun Spinner, in drei Serien: Field, Mk II mit goldenem Ring und Mk III mit cyanfarbenem Ring. Ab Stufe 48 sammeln Waffen Sterne."],
        ["Behalte ich Münzen, wenn eine Mission scheitert?", "Ja. Jeder Kill zahlt sofort und bleibt dir, ob du gewinnst oder verlierst. Eine geschaffte Mission bringt einen Bonus und bis zu drei Sterne."],
        ["Verdiene ich, während ich nicht spiele?", "Ja. Dein Ständer verdient bis zu zwei Stunden lang mit halbem Tempo weiter, während das Spiel geschlossen ist."],
        ["Muss ich zum Schießen klicken?", "Nein. Die Waffe feuert von selbst, solange das Fadenkreuz auf einem Ziel liegt; du konzentrierst dich aufs Zielen, Kopftreffer und Nachladen."],
        ["Kann ich gegen einen Freund spielen?", "Ja. Fordere einen Freund gibt euch beiden zwei Minuten lang dieselben Gegner und dieselbe Leihwaffe; Kills, Kopftreffer und ein schneller Abschluss mit viel HP entscheiden."],
      ],
    },
    riftpatrol: {
      intro:
        "Spiel Rift Patrol kostenlos: ein Rail-Shooter, in dem Monster durch Risse quer über eine Straße der Stadt strömen. Die Kamera trägt dich Halt für Halt die Straße hinauf und schwenkt dorthin, wo sie herkommen: ein Riss auf der Fahrbahn, einer neben einem Garagentor, das Tor eines dunklen Hofs oder ein Loch im Himmel, aus dem ein Kobold direkt vor dir landet. Du zielst und schießt. Will ein Monster zuschlagen, zieht sich ein Fadenkreuz um es zusammen, grün, gelb, rot: Schieß, bevor es einrastet. Ist ein Halt sauber, schließt sich sein Riss. Kopftreffer füllen den Rausch, der die Zeit verlangsamt. Karte 1 endet mit dem Brutalen König.",
      howTo: [
        "Drück Spielen: Die Kamera geht die 4. Straße hinauf zum ersten Riss.",
        "Ziel und klick zum Schießen, oder tipp aufs Handy. Sechs Schuss: R, Rechtsklick oder der Nachladen-Knopf.",
        "Will ein Monster zuschlagen, zieht sich das Fadenkreuz von Grün zu Rot zusammen. Schieß, bevor es einrastet, sonst verlierst du ein Leben.",
        "Räum jeden Halt, dann schwenkt die Kamera zum nächsten. Am Ende schieß dem Brutalen König in die Augen, wenn er die Keule hebt.",
      ],
      tips: [
        "Ziel auf den Kopf: doppelter Schaden, doppelte Punkte und der Rausch füllt sich.",
        "Schieß zuerst auf das röteste Fadenkreuz, nicht auf das nächste Monster.",
        "Öffnet sich ein Riss im Himmel, landet gleich ein Kobold direkt vor dir.",
        "Lade nach, während die Kamera fährt, nicht wenn ein Fadenkreuz rot ist.",
      ],
      faq: [
        ["Ist Rift Patrol kostenlos?", "Ja. Es läuft im Browser, ohne Download und Anmeldung, am Computer oder Handy."],
        ["Was bedeutet das Fadenkreuz um ein Monster?", "Dass es gleich zuschlägt. Es beginnt weit und grün, zieht sich gelb zusammen und wird kurz vor dem Schlag rot."],
        ["Wie besiege ich den Brutalen König?", "Schieß auf seine leuchtenden Augen, wenn er die Keule hebt: Zwei Treffer machen ihn benommen. Erledige die Kobolde, die er ruft."],
      ],
    },
    hardest: {
      intro:
        "Spiel Das Schwerste Spiel kostenlos online: ein Ausweichspiel von oben, in dem du einen roten Würfel vom grünen Startfeld zum goldenen Ziel steuerst, während blaue Kugeln auf festen Bahnen über den Boden ziehen. Sammle jede Münze, ruh dich auf den grünen Feldern aus und zähl deine Fehlversuche in 40 Levels aus vier Welten. Kein Download, am Computer und auf dem Handy.",
      howTo: [
        "Wähl auf dem Startbildschirm eine Welt und ein Level und tipp auf Spielen. Jedes geschaffte Level öffnet das nächste.",
        "Bewege dich mit den Pfeiltasten oder WASD. Auf dem Handy legst du den Finger irgendwo hin und ziehst in die Richtung, in die du willst; der Würfel fährt, solange du hältst, und bleibt stehen, wenn du loslässt.",
        "Eine blaue Kugel zu berühren ist ein Fehlversuch: Du landest wieder auf dem letzten grünen Feld, das du erreicht hast, und die Münzen seitdem kehren zurück. Ein roter Geisterwürfel markiert die Stelle.",
        "Sammle alle goldenen Münzen und erreiche das goldene Ziel, um das Level zu schaffen. Mit R oder dem Neustart-Knopf in der Leiste beginnst du das Level jederzeit neu.",
      ],
      tips: [
        "Schau erst zu, dann los. Jede Kugel wiederholt dieselbe Bahn im selben Tempo; eine Lücke, die einmal aufgeht, geht wieder auf.",
        "Bleib auf einem grünen Feld stehen, bis die Kugeln so stehen, wie du willst, und lauf dann in einem Zug.",
        "Nimm eine Münze und geh sofort zurück auf ein sicheres Feld: Eine Münze zählt erst, wenn du damit ein grünes Feld erreichst.",
        "Folge einer Kugel auf ihrer Bahn, statt ihr entgegenzulaufen. Direkt hinter einer Kugel ist der sicherste Platz.",
        "Nutze die Geisterwürfel. Wo sie sich häufen, stimmt dein Timing nicht.",
        "Schräg ist nicht schneller als gerade: Schneide Ecken nur ab, wenn der Weg wirklich kürzer wird.",
        "Festgefahren? Zeig's mir schickt Hops' Geist neben dir durchs Level. Folge ihm einmal und versuch es dann allein; diese Runde zählt nicht für die Bestenliste.",
      ],
      faq: [
        ["Ist das Spiel fair?", "Ja. Die Kugeln folgen festen Bahnen, die nur von der Zeit abhängen, nie davon, wo du bist. Jedes Level wurde von einem Testspieler geschafft, der bei jedem Zug ein wenig zu früh oder zu spät sein darf; alle sind also mit Geschick zu schaffen."],
        ["Kosten Fehlversuche etwas?", "Nein. Fehlversuche werden gezählt, nicht bestraft. Ohne Fehlversuch gibt es drei Sterne, mit höchstens drei zwei, sonst einen."],
        ["Wie viele Levels gibt es?", "Vierzig Levels in vier Welten zu je zehn: Patrouille, Uhrwerk, Labyrinth und Sturm."],
        ["Kann ich auf dem Handy spielen?", "Ja. Halte das Handy hochkant, dann dreht sich das Level so, dass der Start unten ist; zieh irgendwo auf dem Bildschirm, um zu steuern."],
        ["Was zählt die Bestenliste?", "Deine Sterne aus allen geschafften Levels: Weniger Fehlversuche in mehr Levels bringen dich nach oben."],
      ],
    },
    streetfootball: {
      intro:
        "Straßenfußball ist ein kostenloses 3D-Fußballspiel im Browser: ein Eins gegen Eins auf einem Platz in einer alten Lagerhalle. Lauf, spring, köpf den Ball, nimm ihn volley, grätsch rein und füll deine Super-Leiste für einen Schuss in Flammen, der den Gegner umhaut. Drück auf Spielen und du hast in Sekunden einen Gegner, oder schick einem Freund den Link vom Startbildschirm und spielt online. Ein Spiel dauert 90 Sekunden; bei Gleichstand gewinnt das nächste Tor. Ohne Download und Anmeldung.",
      howTo: [
        "Lauf mit A und D (oder den Pfeiltasten) und spring mit W. Das Tor, auf das du spielst, ist auf der anderen Seite; dein eigenes hinter dir.",
        "Drück die Leertaste zum Schießen. Am Boden ist es ein Torschuss, in der Luft ein Volley. Halte Richtung Tor für einen harten, flachen Schuss oder nach hinten für einen Lupfer.",
        "Drück E, um zu springen und zu köpfen. Ein Kopfball oben im Sprung schickt den Ball Richtung Tor.",
        "Drück S für eine Grätsche. Erreichst du zuerst den Ball, fliegt er weg; triffst du nur den Spieler, ist es ein Foul. Das zweite Foul gibt Gelb, das dritte Rot, und der Gegner bekommt ein Tor.",
        "Liegt der Ball hinter dir, drück die Leertaste: ab Kniehöhe ein Fallrückzieher über den Kopf, am Boden eine Drehung, die mit einem Schuss endet. Läufst du rückwärts auf einen rollenden Ball, drehst du dich von selbst mit ihm.",
        "Jede gute Ballberührung füllt deine Super-Leiste. Ist sie voll, ist dein nächster Schuss oder Kopfball ein Super: Der Ball fängt Feuer und haut jeden um, den er trifft.",
      ],
      tips: [
        "Jag den Ball nicht bis vor dein eigenes Tor: Lauf an ihm vorbei und lass die Drehung ihn herausbringen.",
        "Heb dir den Super für einen Ball vor dem Tor auf. Trifft er den Gegner, fällt der um, aber der Ball prallt ab.",
        "Grätsch nur, wenn du zuerst am Ball bist. Nach zwei Fouls bist du eine Grätsche von einem geschenkten Tor entfernt.",
        "Kopfbälle gewinnen die hohen Bälle. Spring früh, wenn der Ball auf dich herunterfällt.",
      ],
      faq: [
        ["Kann ich mit einem Freund spielen?", "Ja. Auf dem Startbildschirm liegt ein Link für deinen Freund bereit: Schick ihn ihm, und das Spiel beginnt auf beiden Bildschirmen, sobald er ihn öffnet."],
        ["Kann ich auf dem Handy spielen?", "Ja. Dreh das Handy quer; mit den Tasten auf dem Bildschirm läufst, springst, köpfst, grätschst und schießt du."],
        ["Warum zählte der Ball oben auf dem Tor nicht?", "Ein Tor zählt nur, wenn der Ball unter der Latte hineingeht. Oben ist jedes Tor mit einem Netz geschlossen, und der Ball rollt zurück ins Spiel."],
        ["Ist das Spiel fertig?", "Es ist ein Spieltest: neu und noch in Arbeit. Wenn sich etwas falsch anfühlt, sag es uns mit Problem melden unter dem Spiel."],
      ],
    },
    penalty: {
      intro:
        "Elfmeterschießen ist ein kostenloses 3D-Elfmeterspiel im Browser. Fünf Schüsse pro Seite gegen Hops, dann Sudden Death: Du schießt und du hältst. Wisch durch den Ball, um den Schuss zu platzieren, wisch im Bogen, um ihn mit Effet in den Winkel zu drehen, oder lupf ihn über einen Torwart, der zu früh springt. Im Tor liest du den Anlauf des Schützen und hechtest beim Schuss. Spiel gegen Hops auf Leicht, Normal oder Schwer, oder online mit einem Link gegen Freunde. Kein Download, keine Anmeldung und kein Geld: nur Fußball.",
      howTo: [
        "Zum Schießen wischst du vom Ball zu der Stelle im Tor, die du treffen willst. Je schneller du wischst, desto härter der Schuss; nur die letzte Bewegung zählt, also lass los, solange sich der Finger noch bewegt.",
        "Wisch im Bogen für Effet: Ein Bogen nach links dreht den Ball nach links, einer nach rechts nach rechts. Ein gerader Wisch geht gerade.",
        "Tipp auf Lupfer (oder halt am Computer Shift), dann fällt der Ball unter die Latte, ideal gegen einen Torwart, der früh springt.",
        "Im Tor wischst du dorthin, wo du hechten willst. Spring genau beim Schuss: Zu früh, und ein guter Schütze sieht es und wählt die andere Ecke.",
        "Jede Seite schießt fünf Elfmeter. Steht es dann unentschieden, folgt Sudden Death: je ein Schuss, bis einer trifft und der andere nicht.",
      ],
      tips: [
        "Flach und hart in die Ecke schlägt den Torwart öfter als ein lascher Schuss in den Winkel. Heb dir den Winkel für richtig harte Schüsse auf.",
        "Wechsel die Ecken. Auf Normal und Schwer merkt sich Hops, wohin du schießt, und liegt bald richtig.",
        "Achte auf den Anlauf: Ein weiter Anlauf von einer Seite schickt den Ball meist über Kreuz. Tipp auf Hops' Gesicht für einen Tipp.",
      ],
      faq: [
        ["Kann ich Elfmeter gegen Freunde schießen?", "Ja. Wähl Online spielen und schick deinem Freund den Link. Ihr wählt gleichzeitig, Schuss und Sprung, dann läuft der Elfmeter auf beiden Bildschirmen."],
        ["Ist das ein Glücksspiel?", "Nein. Elfmeterschießen ist ein kostenloses Fußballspiel ohne Geld, ohne Wetten und ohne Gewinne. Du spielst um den Spielstand und deinen Platz in der Bestenliste."],
        ["Kann ich auf dem Handy spielen?", "Ja. Halt das Handy hochkant und wisch mit dem Daumen. Am Computer spielst du mit der Maus."],
        ["Wie bekomme ich Effet auf den Ball?", "Wisch im Bogen. Je stärker der Bogen, desto mehr dreht der Ball; die Effet-Anzeige zeigt es beim Wischen."],
      ],
    },
    pool: {
      intro:
        "Billard ist ein kostenloses 8-Ball-Spiel direkt im Browser. Brich das Dreieck auf, sichere dir Volle oder Halbe, spiel deine Gruppe leer und versenke die 8 in der Tasche, die du angesagt hast. Der Tisch spielt sich wie ein echter: Die weiße Kugel nimmt Nachläufer, Rückläufer und Seiteneffet an, Kugeln werfen sich beim Kontakt leicht ab und die Banden geben realistisch zurück. Du spielst gegen Hops in den Stufen Leicht, Mittel oder Schwer oder zu zweit an einem Gerät. Ohne Download, ohne Anmeldung.",
      howTo: [
        "Zieh irgendwo auf dem Tisch, um das Queue um die weiße Kugel zu drehen. Das Queue springt dabei nicht zu deinem Finger, sondern dreht sich danach, wie weit du wischst. Tipp auf eine Kugel, um direkt darauf zu zielen, und nutze den Regler unter dem Tisch für kleinste Korrekturen.",
        "Zieh die Kraftleiste rechts nach unten und lass los, um zu stoßen. Je weiter du ziehst, desto härter der Stoß. In der Draufsicht kannst du das Queue auch hinter der Kugel greifen und zurückziehen.",
        "Tipp auf die weiße Kugel in der Ecke, um Effet zu geben: unten treffen für Rückläufer (Zug), oben für Nachläufer, links oder rechts für Seitendrall.",
        "Die erste Kugel, die du nach dem Anstoß versenkst, legt deine Gruppe fest: Volle (1–7) oder Halbe (9–15). Versenke alle sieben, danach die 8. Vor der 8 wählst du die Tasche; fällt sie in eine andere, hast du verloren.",
        "Bei einem Foul bekommt dein Gegner „Ball in Hand“: Weiße versenkt, zuerst die falsche Gruppe getroffen, gar nichts getroffen oder nach dem Kontakt keine Kugel an die Bande gespielt.",
      ],
      tips: [
        "Denk immer einen Stoß voraus: Wo bleibt die Weiße liegen, nachdem du die Kugel versenkt hast? Ein bisschen Zug oder Nachläufer bringt dich in eine gute Position für die nächste Kugel.",
        "Beim Anstoß triffst du die vorderste Kugel voll und kräftig. Ein zu weicher Anstoß lässt das Dreieck eng zusammen und der Gegner bekommt einen offenen Tisch.",
        "Hast du keine gute Kugel, spiel ein Safety: Leg die Weiße hinter deine eigenen Kugeln, sodass dein Gegner keine freie Bahn hat.",
      ],
      faq: [
        ["Kann ich Billard mit einem Freund spielen?", "Ja. Wähle den Modus für zwei Spieler (Pass & Play) und gib das Handy nach jedem Zug weiter, oder spielt zusammen an einem Rechner."],
        ["Was passiert, wenn ich die 8 zu früh versenke?", "Dann hast du verloren, genau wie beim echten 8-Ball. Die einzige Ausnahme ist die 8 beim Anstoß: Sie wird einfach wieder auf den Punkt gelegt."],
        ["Wie gebe ich der Weißen Effet?", "Tipp auf die weiße Kugel in der Ecke und zieh den roten Punkt: unten für Rückläufer, oben für Nachläufer, links oder rechts für Seitendrall. Die Queuespitze bewegt sich entsprechend mit."],
        ["Kann ich auf dem Handy spielen?", "Ja. Billard läuft im Hochformat: Der Tisch zieht sich über den Bildschirm nach oben und die Bedienelemente liegen direkt unter deinen Daumen."],
      ],
    },
    seesaw: {
      intro:
        "Wippe ist ein kostenloses Koop-Balancespiel für zwei im Browser. Zwei Freunde teilen sich ein Brett auf einem Drehpunkt: Spring auf ein Ende, und das andere Ende schleudert deinen Partner in die Luft. Mit diesen Würfen sammelt ihr alle Leckereien auf dem Bildschirm. Spielt an einer Tastatur, auf einem Handy mit eigenen Tasten für jeden oder online auf zwei Handys per Einladungslink. 36 Level in drei Welten, mit Pinguinen, Häschen oder Salz und Pfeffer.",
      howTo: [
        "Spieler 1 läuft mit A und D, springt mit W und stampft mit S. Spieler 2 nimmt die Pfeiltasten. Auf dem Handy hat jeder eine Seite des Bildschirms.",
        "Stell dich auf ein Ende der Wippe. Landet dein Partner auf dem anderen Ende, schnellt deins hoch und wirft dich in die Luft.",
        "Je härter die Landung, desto höher der Wurf: Lass dich von einem hohen Block fallen oder drück in der Luft nach unten, um aufs Brett zu stampfen.",
        "Im Flug lenkst du nach links oder rechts zu einer Leckerei oder einem Vorsprung. Sammle alle Leckereien, um das Level zu schaffen; sei schnell für drei Sterne.",
      ],
      tips: [
        "Prüf vor einem Wurf, ob der Fliegende ganz am Ende des Bretts steht: Dort wirft es am höchsten.",
        "Daneben? Das Brett bleibt zu deiner Seite gekippt, dein Partner muss nur wieder draufspringen.",
        "Nicht am selben Ort? Wähl Online und schick den Link: Jeder spielt auf seinem Handy.",
      ],
      faq: [
        ["Können wir auf zwei Handys spielen?", "Ja. Wähl Online, erstell einen Tisch und schick deinem Partner den Link: Jeder spielt auf seinem eigenen Handy."],
        ["Können zwei auf einem Handy spielen?", "Ja. Bei Zwei Spieler hat jeder Knöpfe auf seiner Seite des Bildschirms: links, rechts, springen und stampfen."],
        ["Wie bekomme ich drei Sterne?", "Sammle alle Leckereien schnell. Jedes Level hat eine Zielzeit: Schlag sie für drei Sterne, etwas länger gibt zwei."],
      ],
    },
    threelegged: {
      intro:
        "Dreibeinlauf ist ein kostenloses Dreibeinlauf-Spiel für Paare, direkt im Browser. Du und dein Partner habt die inneren Beine mit einem roten Band zusammengebunden, und ihr lauft nur gut, wenn ihr euch wie eins bewegt: Ihr tippt beide auf jeden Schlag der Musik Schritt und drückt an jeder Hürde zusammen Sprung. Tretet im Sportfest-Pokal mit drei Läufen gegen die Teams von Hops an, an einer Tastatur (ein oder zwei Paare), an einem quer gehaltenen Handy oder online mit bis zu vier Paaren, jede und jeder am eigenen Gerät. Ohne Download.",
      howTo: [
        "Tippe auf jeden Schlag Schritt. Die Schläge wechseln sich ab: bei BAND gehen die zusammengebundenen Beine nach vorn, bei AUSSEN die äußeren. Folge den Feldern auf der Schrittspur und tippe, wenn eines die gelbe Linie erreicht.",
        "Ihr tippt beide auf jeden Schlag. Genau im Takt und zusammen macht ihr einen ganzen Schritt; etwas daneben wackelt ihr und werdet langsamer; ein verpasster Schlag (oder zweimal getippt) lässt euch stolpern, und zweimal hintereinander liegt ihr beide.",
        "Wenn „Zusammen springen!“ erscheint, drückt ihr beide innerhalb einer Viertelsekunde Sprung, kurz vor der Hürde. Zu spät, und ihr lauft hinein und fallt.",
        "An einer Tastatur macht Spieler 1 Schritte mit A und springt mit W, Spieler 2 Schritte mit L und springt mit I; ein zweites Paar nimmt V und F, N und J. Am quer gehaltenen Handy hat jede Seite einen großen Schritt-Knopf und einen Sprung-Knopf in ihrer Ecke.",
        "Ein Pokal hat drei Läufe: Aufwärmen, Hürden und Das Finale, jedes Mal etwas schneller. Jeder Lauf bringt je nach Platz 4, 3, 2 oder 1 Punkt, und das Paar mit den meisten Punkten holt den Pokal.",
      ],
      tips: [
        "Tippe im Takt, nicht so schnell du kannst: Ein Tipp zu viel zählt als Stolpern.",
        "Zählt laut mit: „Band, außen, Band, außen“. Paare, die reden, bleiben im Takt.",
        "Eine lange Serie im Takt macht euch jedes Mal ein bisschen schneller: Ein sauberer Lauf schlägt einen hektischen.",
      ],
      faq: [
        ["Wie viele können Dreibeinlauf spielen?", "Zwei Spieler bilden ein Paar. Spielt ein Paar am Handy, ein oder zwei Paare an einer Tastatur oder 2 bis 8 Leute online, je zwei im Paar. Hops läuft auf leeren Bahnen und bildet mit allen, die allein kommen, ein Paar."],
        ["Wie gewinnt man einen Dreibeinlauf?", "Im Takt bleiben: Ihr bewegt erst die zusammengebundenen Beine gemeinsam, dann die äußeren, zu einem gleichmäßigen Zählen. Kurze, gleiche Schritte schlagen lange, hastige, und Reden („Band, außen“) hält euch zusammen."],
        ["Ist das Spiel kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy und Computer, ohne Download und ohne Anmeldung."],
        ["Kann ich online mit Freunden spielen?", "Ja. Wähle Online und lade Freunde mit Link oder Code ein, oder nutze das schnelle Spiel. Jede und jeder steuert ein Bein eines Paars am eigenen Gerät."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush ist ein kostenloses io-Spiel für 16 Spieler direkt im Browser, und jeder spielt für sich. Du läufst über einen großen Papierboden und stellst bei jedem Schritt einen Dominostein hinter dir auf: deine Reihe. Päckchen auf dem Boden füllen deine Hand. Stoß deine Reihe um, und eine Welle läuft vom Ende, das dir am nächsten ist, durch sie hindurch; jeder fallende Stein ist ein Punkt für dich. Ein fallender Stein stößt auch jeden stehenden Stein in seiner Nähe um, auch die der anderen, und diese Punkte gehören dir, also lauf vor dem Umstoßen quer durch die Reihe eines Gegners. Läuft aber eine Welle, die jemand anderes gestartet hat, deine ganze Reihe hinauf, während du an ihrem Ende stehst, wirst du umgeworfen. Spiel jetzt und du landest auf einem Boden, auf dem schon gespielt wird, oder öffne einen Partyraum und lade Freunde ein. Kein Timer, kein Download, keine Anmeldung.",
      howTo: [
        "Steuere mit der Maus, den Pfeiltasten oder WASD. Am Handy ziehst du irgendwo auf dem Boden, und du läufst in diese Richtung.",
        "Lauf über die Päckchen, um deine Hand zu füllen. Jedes bringt fünf Steine, und solange du welche hast, stellst du bei jedem Schritt einen auf.",
        "Stoß um mit der Leertaste, einem Klick oder dem großen Umstoßen-Knopf am Handy. Eine Welle läuft vom nächsten Ende durch deine Reihe und jeder fallende Stein zählt einen Punkt. Dein nächster Stein beginnt eine neue Reihe.",
        "Ein fallender Stein stößt jeden stehenden Stein direkt daneben um, egal wem er gehört. Lauf quer durch die Reihe eines Gegners und stoß dann um: Deine Welle springt in seine Reihe und jeder seiner fallenden Steine ist dein Punkt.",
        "Behalte deine Reihe im Blick. Blinkt dein Läufer rot, läuft eine fremde Welle sie hinauf. Stoß sofort um: Deine eigene Welle von deinem Ende aus schützt dich.",
        "Erreicht eine fremde Welle den neuesten Stein deiner Reihe, während du daneben stehst, wirst du umgeworfen und siehst deine Endkarte: Punkte, größter Sturz, bester Platz und Zeit.",
      ],
      tips: [
        "Stoß oft um, wenn andere Läufer in der Nähe sind. Eine lange Reihe bringt viel, ist aber auch eine lange Lunte.",
        "Die besten Punkte stecken in fremden Reihen. Such dir eine lange Reihe in der Nähe, lauf quer hindurch und stoß um.",
        "Halte deine Hand voll. Ohne Steine legst du keine Reihe und hast nichts zum Umstoßen.",
        "Reihen, die sich kreuzen, fallen zusammen. Bevor du durch eine lange Reihe läufst, überleg, wessen Welle sie zuerst erreichen könnte.",
        "Ein roter Ring um deinen Läufer heißt Gefahr. Sofort umstoßen ist fast immer die Antwort.",
      ],
      faq: [
        ["Was ist Domino Rush?", "Domino Rush ist ein Browser-io-Spiel für 16 Spieler. Du legst beim Laufen eine Reihe Dominosteine und stößt sie für Punkte um, und eine Welle kann von deiner Reihe in fremde überspringen."],
        ["Spielt man in Teams?", "Nein. Jeder spielt für sich. Hops besetzt die freien Plätze unter gewöhnlichen Namen, so ist der Boden immer voll."],
        ["Wie scheide ich aus?", "Nur durch eine fremde Welle. Läuft sie deine Reihe bis zum neuesten Stein hinauf, während du daneben stehst, wirst du umgeworfen. Vorher selbst umzustoßen schützt dich."],
        ["Verliere ich meine Punkte, wenn ich umgeworfen werde?", "Nein. Jeder Stein, der für dich gefallen ist, bleibt auf deinem Konto. Die Runde endet und die Endkarte zeigt deine Summe."],
        ["Wie spiele ich mit Freunden?", "Wähle Partyraum, lade Freunde mit dem Link oder Code ein und leg fest, wie viele Plätze für Menschen sind. Alle laufen auf demselben Boden, und Hops spielt die freien Plätze."],
        ["Ist Domino Rush kostenlos?", "Ja. Es läuft kostenlos im Browser auf Handy, Tablet und Computer, ohne Download und ohne Anmeldung. Melde dich an, um auf die Bestenliste zu kommen."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag ist ein kostenloses io-Fangspiel für 16 Spieler direkt im Browser, und jeder spielt für sich. Die Sonne zieht über einen Schulhof, und jeder Spieler wirft einen Schatten von ihr weg: lang am Morgen und bei Sonnenuntergang, kurz am Mittag und länger, je größer du bist. Leg deinen Schatten auf einen Gegner, und sein Leuchten fließt zu dir. Hältst du einen kleineren Spieler einen Moment ganz in deinem Schatten, ist er abgeschlagen und die Hälfte seines Leuchtens gehört dir. Baumschatten ist sicher, und nachts kann niemand abgeschlagen werden. Spiel jetzt und du landest auf einem Hof, auf dem schon gespielt wird, oder öffne einen Partyraum und lade Freunde ein. Kein Timer, kein Download, keine Anmeldung.",
      howTo: [
        "Steuere mit der Maus, den Pfeiltasten oder WASD. Am Handy ziehst du irgendwo auf dem Hof, und du rennst in diese Richtung.",
        "Lauf über die Sonnenfunken auf dem Hof, um sie einzusammeln. Jeder bringt Leuchten, und mehr Leuchten macht dich größer.",
        "Schau auf die Sonne oben am Bildschirm. Schatten zeigen von ihr weg: morgens nach Westen, mittags nach Norden, bei Sonnenuntergang nach Osten, und am Anfang und Ende des Tages sind sie am längsten.",
        "Stell dich so hin, dass dein Schatten auf einem anderen Spieler liegt, dann fließt sein Leuchten zu dir. Ist ein kleinerer Spieler einen Moment ganz in deinem Schatten, ist er abgeschlagen und du bekommst die Hälfte seines Leuchtens.",
        "Halte dich aus den Schatten der Größeren heraus. Liegt einer ganz auf dir, füllt sich ein Ring um dich: Sprinte hinaus, bevor er sich schließt, oder lauf in den Schatten eines Baums, wo dir nichts etwas abzieht oder dich abschlägt.",
        "Sprinte mit der Leertaste, einem Klick oder dem runden Sprint-Knopf am Handy. Er ist kurz und braucht einen Moment, bis er wieder bereit ist: zum Entkommen oder zum Erwischen.",
        "Wirst du abgeschlagen, siehst du deine Endkarte: dein hellstes Leuchten, wie viele du abgeschlagen hast, deinen besten Platz und deine Zeit in der Sonne.",
      ],
      tips: [
        "Jage bei Sonnenauf- und -untergang. Lange Schatten reichen weit: Dann erwischen die Großen die Kleinen, und dann solltest du dich verstecken, wenn du klein bist.",
        "Mittags kannst du gefahrlos im Freien Funken sammeln: Die Schatten sind kurz, und es ist schwer, jemanden zu erwischen.",
        "Nur ein Größerer kann dich abschlagen, aber jeder Schatten zieht dir Leuchten ab. Bleib neben anderen nicht stehen.",
        "Baumschatten wandert mit der Sonne. Schau, wo er gerade liegt, bevor du hinrennst.",
        "Sehr viel Leuchten rieselt langsam als Funken hinter dir heraus. Bleib in Bewegung und erwisch weiter, um oben zu bleiben.",
      ],
      faq: [
        ["Was ist Shadow Tag?", "Shadow Tag ist ein Browser-io-Spiel für 16 Spieler, in dem die Schatten fangen. Dein Schatten zieht jedem das Leuchten ab, auf dem er liegt, und der Schatten eines Größeren kann einen Kleineren abschlagen."],
        ["Spielt man in Teams?", "Nein. Jeder spielt für sich. Hops besetzt die freien Plätze unter gewöhnlichen Namen, so ist der Hof immer voll."],
        ["Warum kann ich keinen Größeren abschlagen?", "Zum Abschlagen muss der andere Spieler ganz in deinem Schatten sein, und ein Schatten ist nur ein wenig breiter als der Spieler, der ihn wirft. Leuchten abziehen kannst du einem Größeren trotzdem."],
        ["Was passiert nachts?", "Am Ende jedes Tages geht die Sonne für ein paar Sekunden unter. Nachts gibt es keine Schatten, also zieht niemand etwas ab und niemand wird abgeschlagen; dann beginnt ein neuer Morgen."],
        ["Wie spiele ich mit Freunden?", "Wähle Partyraum, lade Freunde mit dem Link oder Code ein und leg fest, wie viele Plätze für Menschen sind. Alle rennen auf demselben Hof, und Hops spielt die freien Plätze."],
        ["Ist Shadow Tag kostenlos?", "Ja. Es läuft kostenlos im Browser auf Handy, Tablet und Computer, ohne Download und ohne Anmeldung. Melde dich an, um dein hellstes Leuchten auf die Bestenliste zu bringen."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir ist ein kostenloses Rhythmus-io-Spiel für 16 Spieler direkt im Browser. Du führst einen Chor aus Glühwürmchen durch einen ummauerten Garten um Mitternacht, und der ganze Garten hält einen Takt. Blink im Takt und dein Chor singt: Ein Lichtring breitet sich aus und alle wilden Glühwürmchen darin schließen sich dir an. Blink weiter im Takt für eine Serie, denn je länger sie ist, desto stärker dein Lied, und ein stärkeres Lied nahe einem anderen Chor holt dir einige seiner Glühwürmchen. Blinkst du neben dem Takt, verliert die Serie eine Stufe und du bist kurz stumm: Das Timing gewinnt, nicht das Tempo. Spiel los und du landest in einem Garten, der schon läuft, oder öffne einen Partyraum und lade Freunde ein. Ohne Zeitlimit, ohne Download, ohne Anmeldung.",
      howTo: [
        "Steuer dein vorderstes Glühwürmchen mit der Maus, den Pfeiltasten oder WASD. Am Handy ziehst du irgendwo im Garten und dein Chor dreht in diese Richtung.",
        "Hör auf den Takt oder schau auf den gepunkteten Ring um deinen Chor: Er schließt sich bei jedem Schlag um dich, und die Punkte unten zählen die Schläge jeder Phrase.",
        "Blink im Takt mit der Leertaste, einem Klick oder dem runden Blinken-Knopf am Handy. Dein Chor singt und alle wilden Glühwürmchen im Lichtring kommen dazu.",
        "Blink Schlag für Schlag für eine Serie. Jedes Blinken im Takt spielt einen höheren Ton, dein Ring reicht weiter und dein Lied wird stärker.",
        "Sing nahe einem anderen Chor mit einem stärkeren Lied und einige seiner Glühwürmchen wechseln die Seite. Ein Blinken neben dem Takt kostet die Serie eine Stufe und macht dich kurz stumm, und ein Chor, der nicht mehr singt, löst sich langsam auf.",
        "Wirst du übertönt, wenn dein Chor fast leer ist, zerstreut er sich und du siehst deine Übersicht: deinen größten Chor, wie viel Garten du erleuchtet hast, deine beste Serie und deine Zeit.",
      ],
      tips: [
        "Zähl mit: eins, zwei, drei, vier. Ein gleichmäßiges Blinken auf jedem Schlag ist viel mehr wert als schnelles Tippen, das dich nur stumm macht.",
        "Greif einen anderen Chor nur an, wenn deine Serie länger ist als seine. Schau hin, bevor du näher kommst.",
        "Sehr große Chöre fliegen langsamer und sind leicht einzuholen. Ein kleiner Chor mit langer Serie kann einem Riesen Glühwürmchen abnehmen.",
        "Blink weiter, auch wenn nichts in der Nähe ist. Deine Serie bleibt bereit für den nächsten Kampf und dein Chor löst sich nicht auf.",
        "Schalt den Ton ein: Der Takt tickt leise und die Töne, die du singst, steigen mit deiner Serie, so hörst du, ob du im Takt bist.",
      ],
      faq: [
        ["Was ist Firefly Choir?", "Firefly Choir ist ein io-Browserspiel, das im Takt gespielt wird. Jeder führt einen Chor aus Glühwürmchen, und Blinken im Takt ist der Weg, mehr zu sammeln und anderen Chören welche abzunehmen."],
        ["Hilft schnelles Tippen?", "Nein. Ein Blinken neben dem Takt kostet deine Serie eine Stufe und macht dich kurz stumm. Gleichmäßiges Timing gewinnt immer."],
        ["Wie viele spielen in einem Garten?", "Sechzehn Chöre. Leute kommen jederzeit dazu und Hops führt jeden freien Chor, also ist der Garten immer voll."],
        ["Wie spiele ich mit Freunden?", "Wähl Partyraum, lade Freunde per Link oder Code ein und leg fest, wie viele Plätze für Menschen sind. Jeder führt seinen eigenen Chor."],
        ["Ist Firefly Choir kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy, Tablet und Computer, ohne Download und ohne Anmeldung. Melde dich an, um deinen größten Chor auf die Bestenliste zu bringen."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight ist ein kostenloses io-Spiel mit Drachenkampf für 16 Spieler in Zweierteams, direkt im Browser. Dein Drachen fliegt über einem goldenen Wolkenmeer und zieht seine Schnur hinter sich her. Sammle Spulen, um die Schnur zu verlängern, und kappe dann gegnerische Drachen, indem du über ihre Schnüre fliegst. Der goldene Teil jeder Schnur, direkt am Drachen, ist der Hals: Kreuzt du ihn, fliegt dieser Drachen für immer davon. Kreuzt du eine Schnur weiter hinten, fällt nur ihr altes Ende herab, als Spulen, die jeder einsammeln kann. Spiel jetzt und du landest direkt an einem Himmel, auf dem schon geflogen wird, oder öffne einen Partyraum und lade Freunde ein. Ohne Zeitlimit, ohne Download, ohne Anmeldung.",
      howTo: [
        "Lenk mit der Maus, den Pfeiltasten oder WASD. Auf dem Handy wischst du irgendwo über den Himmel, und dein Drachen dreht in diese Richtung.",
        "Dein Drachen bleibt nie stehen. Überall, wo er fliegt, lässt er seine Schnur zurück, und die Schnur ist so lang wie die Zahl oben auf dem Bildschirm.",
        "Flieg über die Spulen auf den Wolken, um sie einzusammeln: Jede bringt einen Meter Schnur. Goldene Spulen stammen von gekappten Schnüren und verschwinden nach einer halben Minute.",
        "Flieg über die Schnur eines anderen Drachens, um sie zu kappen. Am glitzernden goldenen Hals direkt am Drachen fliegt er davon; weiter hinten schneidest du das alte Ende ab, und es fällt als Spulen herab.",
        "Halt Ziehen gedrückt (Leertaste, linke Maustaste oder der runde Knopf auf dem Handy), um schneller zu fliegen. Ziehen kostet Schnur, also heb es dir zum Flüchten und Angreifen auf.",
        "Die Schnur deines Partners ist vor dir immer sicher, und deine vor ihm. Wird dein Hals gekappt, siehst du deine Abschlusskarte: deine längste Schnur, gekappte Drachen, deine Zeit in der Luft und deinen besten Platz.",
      ],
      tips: [
        "Achte darauf, wohin gegnerische Drachen fliegen, nicht nur, wo sie sind. Dreht einer auf deinen goldenen Hals zu, dreh scharf ab oder zieh.",
        "Eine lange Schnur bringt viel, ist aber auch ein langes Ziel. Halt sie in der Nähe deines Partners eingerollt.",
        "Schneide gegnerische alte Enden ab, wenn sie nah sind: Die Spulen fallen direkt vor dir herunter.",
        "Greif einen Hals von der Seite an, nicht von vorn, damit dein eigener Hals hinter dir bleibt.",
        "Nutze Ziehen in kurzen Stößen. Zwei Sekunden im richtigen Moment sind besser als zehn Sekunden verschwendete Schnur.",
      ],
      faq: [
        ["Was ist Kite Fight?", "Kite Fight ist ein Browser-io-Spiel nach dem alten Drachenkampf, bei dem man versucht, die Schnur der anderen zu kappen. Hier ist die Schnur jedes Drachens der Weg, den er geflogen ist, und wenn du sie mit deinem Drachen kreuzt, ist sie gekappt."],
        ["Was ist der goldene Teil der Schnur?", "Das ist der Hals: die letzten 15 Meter Schnur direkt an jedem Drachen. Kreuzt du den Hals eines Gegners, fliegt sein Drachen davon; halt deinen von anderen Drachen fern."],
        ["Wie viele Leute spielen an einem Himmel?", "Sechzehn Drachen in acht Zweierteams. Leute kommen jederzeit dazu, und Hops fliegt jeden freien Platz, sodass der Himmel immer voll ist."],
        ["Wie spiele ich mit Freunden?", "Wähl Partyraum, lad Freunde mit dem Link oder Code ein und leg fest, wie viele Plätze für Menschen sind. Freunde auf benachbarten Plätzen fliegen im selben Team."],
        ["Ist Kite Fight kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy, Tablet und Computer, ohne Download und ohne Anmeldung. Melde dich an, um deine längste Schnur in die Bestenliste zu bringen."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad ist ein kostenloses io-Spiel für 16 Spieler in Zweierteams, direkt im Browser. Jeder Blob ist ein glänzender Schleimtropfen auf einer grünen Schneidematte: Verlass das Gebiet deines Teams, zieh eine Linie und kehr zurück, um alles zu erobern, was sie umschließt. Zerplatsch Gegner, indem du ihre Linien berührst, rette deinen Partner, wenn er zerplatscht wird, und näht eure Runden zu riesigen Gebieten zusammen. Beim Spielen landest du in einem Raum, der schon läuft, oder du öffnest einen Partyraum und lädst Freunde ein. Kein Zeitlimit, kein Download, keine Anmeldung.",
      howTo: [
        "Steuern mit der Maus, den Pfeiltasten oder WASD. Am Handy ziehst du irgendwo auf der Matte, und dein Blob fährt in diese Richtung.",
        "Im Gebiet deines Teams bist du sicher. Sobald du es verlässt, zieht dein Blob eine Schleimlinie hinter sich her.",
        "Komm zurück in dein Gebiet: Die Linie und alles, was sie vom Rand der Matte abtrennt, wird Schleim deines Teams. Die gestreifte Fläche zeigt, was du jetzt bekämst.",
        "Berühr die Linie eines anderen Teams, um diesen Blob zu zerplatschen. Berührt jemand deine Linie oder kreuzt du deine eigene, bist du dran.",
        "Trifft die Linie deines Partners auf deine, erobert ihr beide auf einmal: eine Naht. Ein zerplatschter Blob hinterlässt 5 Sekunden lang einen Geist; dein Partner rettet ihn durch Berühren, ein Gegner lässt ihn platzen. Retten geht nur alle 45 Sekunden.",
        "Ist dein Geist weg, kommt deine Karte: dein größter Anteil an der Matte, deine Treffer und wie lange du durchgehalten hast. Nochmal spielen setzt dich neben deinen Partner.",
      ],
      tips: [
        "Fang mit kurzen Runden an, die nah beieinander raus- und reingehen: Viele kleine, sichere Gebiete summieren sich schnell.",
        "Achte darauf, wer deiner Linie nahe kommt, nicht nur darauf, wohin du fährst. Kehr um, sobald sich ein Gegner zu dir dreht.",
        "Plant Runden zu zweit: Einer zieht die linke Seite, der andere die rechte, und in der Mitte trefft ihr euch zur Naht.",
        "Gegner sind weit weg von ihrem Gebiet und mit langer Linie am verwundbarsten. Dann schneidest du sie ab.",
        "Bleib nah genug bei deinem Partner, um ihn zu retten; ein geretteter Blob behält das Gebiet und einen Schild für 3 Sekunden.",
      ],
      faq: [
        ["Was ist ein io-Spiel?", "Ein io-Spiel ist ein schnelles Mehrspieler-Browserspiel, bei dem viele Spieler eine Karte teilen und du jederzeit einsteigen kannst. Goo Squad ist ein Gebiets-io-Spiel: Du wächst, indem du Runden ziehst, und verlierst, wenn jemand deine Linie durchschneidet."],
        ["Wie viele spielen in einem Raum?", "Sechzehn: acht Teams zu zweit. Im Partyraum nehmen deine Freunde Plätze ein, und Hops füllt jeden freien Platz, damit der Raum immer voll ist."],
        ["Wie spiele ich mit Freunden?", "Wähle Partyraum, lade Freunde per Link oder Code ein und leg fest, wie viele Plätze für Menschen sind. Freunde auf benachbarten Plätzen spielen im selben Team."],
        ["Hat das Spiel ein Zeitlimit?", "Beim Spielen läuft keine Uhr, aber der Raum spielt in Runden. Ist der Großteil der Matte belegt, entstehen keine neuen Basen mehr: Wer zerplatscht, ist raus, außer der Partner belebt ihn wieder, und das letzte Team (oder nach drei Minuten das größte) gewinnt die Runde. Dann beginnen alle neu auf einer leeren Matte."],
        ["Ist Goo Squad kostenlos?", "Ja. Es läuft kostenlos im Browser auf Handy, Tablet und Computer, ohne Download und ohne Anmeldung. Melde dich an, um dein größtes Gebiet in die Bestenliste zu bringen."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up ist ein kostenloses Online-Partyspiel für 2 bis 8 Freunde, direkt im Browser. Jeder spielt einen runden kleinen Freund aus Ton, und ein Level ist erst geschafft, wenn ihr alle durch die Tür seid. Schwere Kisten brauchen mehrere Freunde, die gleichzeitig schieben, hohe Kanten erreicht ihr nur über den Kopf eines anderen, und Platten halten Gitter nur offen, solange jemand darauf wartet. Spielt zu viert an einer Tastatur, zu zweit an einem quer gehaltenen Handy oder mit 2 bis 8 Leuten online, jeder an seinem Gerät. Zehn handgemachte Level in den Abendrot-Hügeln, kein Download.",
      howTo: [
        "Lauf nach links und rechts und spring. An einer Tastatur nutzt Spieler 1 A, D und W, Spieler 2 die Pfeiltasten, Spieler 3 J, L und I und Spieler 4 F, H und T. Am quer gehaltenen Handy hat jeder Freund seine Tasten auf seiner Seite.",
        "Schnapp dir den Schlüssel und bring ihn zur Tür. Ist sie offen, müssen alle hinein: Das Level endet, wenn der letzte Freund durch ist.",
        "Eine Kiste zeigt, wie viele Freunde sie gleichzeitig schieben müssen (nie mehr, als mitspielen). In einer Grube wird sie zur Brücke, an einer Kante zur Stufe.",
        "Ist eine Kante zu hoch, bleibt ein Freund stehen und ein anderer springt auf seinen Kopf und hinauf.",
        "Platten halten ihr Gitter offen oder ihre Brücke an Ort und Stelle, nur solange genug Freunde oder eine Kiste darauf stehen. Wer die Stacheln berührt, muss zurück zum Start.",
      ],
      tips: [
        "Redet, bevor ihr loslauft: Fast jedes Level braucht jemanden, der auf einer Platte wartet oder für die anderen die Stufe ist.",
        "Stell dich nicht auf einen Freund, der gleich springt: Dein Gewicht blockiert seinen Sprung.",
        "Drei Sterne: alle drin, niemand fällt, und ihr schlagt die Zeit des Levels.",
      ],
      faq: [
        ["Wie viele können Huddle Up spielen?", "2 bis 8. Bis zu vier an einer Tastatur, zwei an einem Handy oder 2 bis 8 online, jeder an seinem Gerät."],
        ["Wie spielen wir online?", "Wähle Online und lade Freunde mit einem Link oder Code ein, oder finde mit der Schnellsuche eine Gruppe. Jeder steuert seinen eigenen Freund."],
        ["Ist Huddle Up kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy und Computer, ohne Download und ohne Anmeldung."],
        ["Was passiert, wenn jemand mitten im Level geht?", "Das Level läuft mit den Verbliebenen weiter, und Kisten und Platten verlangen weniger Freunde."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove ist ein kostenloses Feuer-und-Wasser-Spiel zu zweit, direkt im Browser. Wick ist aus Feuer und Drip aus Wasser: Wick läuft durch Lava, Drip durchs Meer, und über jede Insel kommt ihr nur, wenn ihr euch helft. Spielt an einer Tastatur (WASD und Pfeiltasten), an einem quer gehaltenen Handy mit je einem Steuerkreuz oder online auf zwei Geräten, per Link eines Freundes oder Schnellsuche. Zehn handgebaute Level auf den Leuchtturminseln, ohne Download.",
      howTo: [
        "Wick läuft mit A und D und springt mit W. Drip nimmt die Pfeiltasten. Auf einem quer gehaltenen Handy liegen Wicks Tasten links und Drips rechts.",
        "Lava tut Wick nichts und das Meer tut Drip nichts. Tritt einer in den Tümpel des anderen, geht es für euch beide zurück zum Start. Lila Teer schickt jeden zurück.",
        "Wick sammelt die orangen Funken, Drip die blauen Perlen.",
        "Stellt euch auf eine Platte, um ihr Gitter zu öffnen oder ihre Lichtbrücke einzuschalten. Oft hält einer die Platte, während der andere durchgeht.",
        "Steht Wick auf einem Dampfloch, steigt Dampf auf und trägt Drip nach oben. Geschafft ist es, wenn jeder in seiner Tür steht: Wick in der Sonnentür, Drip in der Wellentür.",
      ],
      tips: [
        "Redet miteinander: Fast jedes Level braucht einen, der auf einer Platte oder einem Dampfloch wartet, während der andere geht.",
        "Der Tümpel des anderen ist nie breiter als ein Sprung: Nehmt Anlauf.",
        "Drei Sterne: Nach Hause kommen, alle Funken und Perlen sammeln und die Levelzeit schlagen.",
      ],
      faq: [
        ["Ist Cinder Cove ein Feuer-und-Wasser-Spiel?", "Ja. Es ist ein eigenes Koop-Spiel mit Feuer und Wasser, gemacht für GameLake: Einer ist Feuer, der andere Wasser, und jeder kommt nur durch seine eigenen Tümpel."],
        ["Können wir auf zwei Geräten spielen?", "Ja. Wähle Online und schick deinem Freund den Link, oder nutz die Schnellsuche, um mit jemand Neuem zu spielen. Jeder spielt seine Figur auf dem eigenen Gerät."],
        ["Können zwei an einem Handy spielen?", "Ja. Haltet das Handy quer: Wicks Tasten sind links, Drips rechts."],
        ["Ist Cinder Cove wie Fireboy and Watergirl?", "Wenn du Feuer-und-Wasser-Rätsel wie Fireboy and Watergirl magst, spielt sich Cinder Cove ähnlich: zwei Freunde, einer aus Feuer, einer aus Wasser, jeder mit eigenen Becken, Edelsteinen und Tür. Es ist ein eigenes Spiel mit eigenen Figuren und Levels und gehört nicht zu dieser Reihe."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring ist ein kostenloses Koop-Jump-'n'-Run für zwei, direkt im Browser. Rosa und Blu, zwei kleine Laternengeister, hängen an einem leuchtenden Faden, und jedes Dach ist erst geschafft, wenn ihr beide die Laternentür erreicht. Spielt an einer Tastatur (WASD und Pfeiltasten), auf einem Handy mit eigenen Knöpfen für jeden oder online auf zwei Handys per Einladungslink. 48 handgebaute Level in vier Welten (Laternendächer, Uhrwerkturm, Schneepass und Festnacht), kein Download.",
      howTo: [
        "Rosa läuft mit A und D, springt mit W und zieht mit S. Blu nutzt die Pfeiltasten. Auf dem Handy nimmt jeder eine Seite des Bildschirms.",
        "Der Faden ist kurz: Ist er straff, hält er euch zurück, und wer festen Boden unter den Füßen hat, hält den in der Luft.",
        "Rosa Blöcke tragen nur Rosa, blaue nur Blu. Stein trägt beide. Rosa Wände halten Rosa auf und lassen Blu durch, blaue Wände umgekehrt.",
        "Stellt euch auf eine Platte, um ihr Tor zu öffnen oder eine Leuchtbrücke anzuschalten. Stacheln schicken euch beide zurück zum Levelstart.",
        "Steht auf festem Boden und haltet Ziehen, um den anderen heranzuholen, sogar eine Wand hoch, die zu hoch zum Springen ist. Bringt beide in die Laternentür und sammelt unterwegs die drei Sterne.",
      ],
      tips: [
        "Redet miteinander: Fast jedes Level verlangt, dass einer wartet, eine Platte hält oder den Faden sichert, während der andere läuft.",
        "Kante zu hoch? Wer klettern kann, geht zuerst und zieht den anderen nach.",
        "Hängst du am Faden? Drück links oder rechts, um zu einem Stern zu schwingen.",
      ],
      faq: [
        ["Können wir auf zwei Handys spielen?", "Ja. Wähl Online, erstell einen Tisch und schick deinem Partner den Link: Jeder spielt auf seinem eigenen Handy."],
        ["Können zwei auf einem Handy spielen?", "Ja. Bei Zwei Spieler hat jeder seine Knöpfe auf seiner Seite des Bildschirms: laufen, springen und ziehen."],
        ["Wie bekomme ich drei Sterne?", "Sammelt alle drei Sterne eines Levels, bevor ihr beide in die Tür geht. Manche erreicht nur Rosa oder nur Blu."],
        ["Was ist neu in der Festnacht?", "Ballons, die dich hochwerfen (halt Springen beim Landen gedrückt für einen höheren Sprung), Papierlaternen, die die Laternenbrücken ein paar Sekunden leuchten lassen, und Haken: halt in der Luft Ziehen gedrückt, um dich festzuhalten, dann kann dein Partner unter dir hinüberschwingen."],
      ],
    },
    thisorthat: {
      intro:
        "Spiel Dies oder Das kostenlos online mit deinem Partner oder deiner Partnerin: Wähl die Karte, die dir besser gefällt, und rate, welche der andere gewählt hat. So findest du auf sanfte, lustige Art heraus, wie gut ihr euch kennt, ein schönes Spiel für Paare. Spiel an einem Handy, zusammen online per Link oder probier Die Tages-5, jeden Tag dieselben fünf Fragen für alle. 100 Fragen in fünf Paketen: Alltag, Date-Abend, Reisen, Essen und Träume.",
      howTo: [
        "Wähl ein Fragenpaket (oder Mix) und die Rundenzahl, dann tipp auf Start. An einem Handy wechselt ihr euch ab und gebt es weiter; online nutzt jeder sein eigenes.",
        "Tipp in jeder Runde die Karte an, die dir besser gefällt, und bestätige sie. Deine Wahl bleibt bis zur Auflösung geheim.",
        "Rate dann, welche Karte dein Gegenüber gewählt hat. Jeder richtige Tipp bringt dir einen Punkt.",
        "Die Auflösung zeigt beide Wahlen. Gleiche Wahlen sind ein schöner Moment; unterschiedliche sind etwas Neues zum Nachfragen.",
        "Am Ende verrät dir Hops, wie im Einklang ihr wart, und schlägt ein Gesprächsthema vor. Tipp auf Weiter entdecken für neue Fragen.",
      ],
      tips: [
        "Es gibt keine falschen Antworten. Eine andere Wahl ist kein Fehler, sondern eine Geschichte, die du noch nicht kennst.",
        "Frag nach dem Warum. Das Beste am Spiel ist das Gespräch nach jeder Auflösung.",
        "Probier ein Paket, das du sonst nicht wählen würdest: Träume holt große Antworten hervor und Date-Abend passt gut zum ersten Date.",
        "Spielt Die Tages-5 jeden Abend zusammen: Fünf Fragen dauern etwa drei Minuten und ändern sich täglich.",
        "Fernbeziehung? Erstell einen Online-Tisch und schick den Link. Ihr seht die Antworten des anderen im selben Moment.",
      ],
      faq: [
        ["Wie spielt man Dies oder Das zu zweit?", "Jede Runde zeigt zwei Karten. Ihr wählt beide heimlich die, die euch besser gefällt, und ratet dann, was der andere gewählt hat. Nach der Auflösung seht ihr Übereinstimmungen, Überraschungen und wer richtig lag."],
        ["Können wir als Paar online spielen?", "Ja. Wähl **Online**, erstell einen Tisch und schick deinem Partner den Link. Jeder spielt auf dem eigenen Handy und beide Antworten werden gleichzeitig aufgedeckt."],
        ["Gibt es eine tägliche Version?", "Ja. Die Tages-5 sind fünf neue Fragen pro Tag, für alle gleich, und zählen für deine Tagesserie. Spielt sie zusammen an einem Handy mit Ein Handy."],
        ["Wie viele Fragen gibt es?", "Es gibt 100 Fragen in fünf Paketen: Alltag, Date-Abend, Reisen, Essen und Träume. Ein Spiel nutzt 8 oder 12, und das Spiel vermeidet Fragen, die du kürzlich gesehen hast, damit es frisch bleibt."],
        ["Was, wenn wir oft Verschiedenes wählen?", "Das ist ein gutes Zeichen, kein schlechtes. Unterschiedliche Wahlen sind der spannendste Teil: Jede ist eine Kleinigkeit, die ihr gerade übereinander erfahren habt."],
      ],
    },
    bingo: {
      intro:
        "Spiel Bingo kostenlos online: Bingo mit 90 Kugeln (Scheine mit drei Reihen) oder US-Bingo mit 75 Kugeln (5 × 5-Karte mit freiem Feld). Hops zieht die Zahlen, du markierst sie und rufst bei jedem Gewinn als Erster: eine Reihe, zwei Reihen, volle Karte. Spiel gegen Hops und seine Freunde, online mit bis zu 8 Leuten oder zieh die Kugeln für ein Bingo zu Hause und druck Karten aus. Ohne Geld und ohne Anmeldung.",
      howTo: [
        "Wähle 90 oder 75 Kugeln, eine oder zwei Karten und das Tempo, dann geht's los.",
        "Hops zieht alle paar Sekunden eine Kugel. Steht die Zahl auf deiner Karte, tippe sie an (oder schalte Automatisch markieren ein).",
        "Der aktuelle Gewinn leuchtet: erst eine Reihe, dann zwei Reihen, dann die volle Karte. Mach ihn voll und tippe vor allen anderen auf den großen Knopf.",
        "Der Modus Ziehen ist für Bingo zu Hause: Kugeln ziehen, Tafel auf dem Fernseher zeigen, Zahlen vorlesen lassen und sechs Karten drucken.",
      ],
      tips: [
        "Nimm zwei Karten, sobald du schnell markierst.",
        "Zeig's mir zeigt verpasste Zahlen und was dir noch fehlt.",
        "Achte auf die Reihe mit den wenigsten offenen Zahlen.",
        "Hops' Freunde rufen einen Moment nach dem Gewinn: Wer schnell ist, gewinnt.",
      ],
      faq: [
        ["Wie spielt man Bingo?", "Jeder hat eine Karte mit Zahlen. Die Kugeln werden einzeln gezogen, und jeder markiert seine Zahlen. Wer zuerst den aktuellen Gewinn (eine Reihe oder die volle Karte) hat, ruft Bingo und gewinnt."],
        ["Was ist der Unterschied zwischen 75er und 90er Bingo?", "75er Bingo spielt man in den USA auf einer 5 × 5-Karte unter B I N G O mit freiem Feld. 90er Bingo ist das europäische Spiel mit Scheinen aus 3 Reihen und 9 Spalten und Gewinnen für eine Reihe, zwei Reihen und die volle Karte."],
        ["Kann ich mit Freunden online Bingo spielen?", "Ja. Wähle Online und Mit Freunden spielen und schick den Link. Bis zu 8 Leute spielen; der Tisch zieht die Zahlen und prüft jeden Gewinn."],
        ["Kann ich es als Bingo-Ziehgerät nutzen?", "Ja. Der Modus Ziehen zieht die Kugeln, zeigt alle gezogenen Zahlen, liest sie vor und druckt Karten für Bingo zu Hause oder in der Schule."],
        ["Geht es um echtes Geld?", "Nein. Es ist nur zum Spaß: kostenlos, ohne Geld, ohne Wetten und ohne Anmeldung."],
      ],
    },
    xmasquiz: {
      intro:
        "Spiel das Weihnachtsquiz kostenlos online: 130 Weihnachtsfragen in fünf Paketen (Weihnachtsbräuche, Weihnachtsfilme, Weihnachtslieder, Weihnachtsrätsel und ein Emoji-Quiz), jeweils mit vier Antworten und einer Uhr für Bonuspunkte. Spiel allein, reich im Party-Modus ein Handy am Familientisch herum, löse jeden Tag die fünf Tagesfragen oder spiel online mit bis zu 8 Freunden, die alle gleichzeitig antworten. Zu jeder Antwort gibt es einen spannenden Fakt, ohne Anmeldung und Download.",
      howTo: [
        "Wähle ein Paket: Weihnachtsquiz, Filme, Lieder, Rätsel, Emoji oder Mix, und 10, 15 oder 20 Fragen.",
        "Lies die Frage und tippe auf eine der vier Antworten, bevor der Zeitbalken abläuft. Richtig gibt 100 Punkte, plus bis zu 100 fürs Tempo.",
        "Nach jeder Frage siehst du die richtige Antwort und einen Fakt. Tippe auf Nächste Frage.",
        "Party-Modus: 2 bis 6 Leute spielen reihum an einem Handy, jeder mit eigenen Fragen. Online: Alle beantworten dieselbe Frage gleichzeitig, die ersten richtigen Antworten bekommen Extrapunkte.",
      ],
      tips: [
        "Lies alle vier Antworten, bevor du tippst: Die falschen sind oft knapp daneben.",
        "Beim Emoji-Quiz die Emojis laut lesen: Meist ergeben sie der Reihe nach den Titel.",
        "Die Rätsel beschreiben etwas, das man an Weihnachten sieht: Stell dir das Wohnzimmer am Heiligabend vor.",
        "Festgefahren? Zeig's mir verrät die Antwort samt Geschichte (das Tagesquiz löst du allein).",
      ],
      faq: [
        ["Welche Fragen eignen sich für ein Weihnachtsquiz?", "Ein gutes Weihnachtsquiz mischt Bräuche (wo der Weihnachtsbaum entstand: Deutschland), Filme (wohin die Familie in Kevin – Allein zu Haus fliegt: Paris), Lieder und Rätsel. Hier gibt es 130 Fragen in fünf Paketen, jede mit einem Fakt."],
        ["Wie spielt man mit der Familie?", "Wähle Party, 2 bis 6 Spieler, und gebt das Handy herum. Jeder beantwortet seine Frage, die meisten Punkte gewinnen. Oder spielt Online, jeder am eigenen Handy."],
        ["Kann man zusammen online spielen?", "Ja. Wähle Online und Mit Freunden spielen, schick den Link: Bis zu 8 Leute können mitmachen. Alle bekommen dieselbe Frage gleichzeitig, jeder in seiner Sprache."],
        ["Gibt es jeden Tag ein neues Weihnachtsquiz?", "Ja. Das Tagesquiz hat jeden Tag fünf neue Fragen, für alle gleich, damit ihr eure Punkte vergleichen könnt."],
        ["Ist es kostenlos?", "Ja. Kostenlos im Browser auf Handy, Tablet und Computer, ohne Konto und ohne Download."],
      ],
    },
    hopsketch: {
      intro:
        "Spiel Hopsketch kostenlos, ein Zeichen-Ratespiel für 2 bis 8 Spieler: In jeder Runde wählt eine Person ein Wort und zeichnet es, alle anderen versuchen, es als Erste zu schreiben. Richtig platzierte Buchstaben füllen deine Lücken, und wer zuerst das ganze Wort schreibt, gewinnt die Runde. Online kommen Freunde per Link vom eigenen Handy oder Computer dazu; auf einem Gerät gebt ihr es herum. Timer, Buchstabentipps und Auszeichnungen am Ende machen es zum perfekten Partyspiel, ohne Anmeldung und Download.",
      howTo: [
        "Wähl Online und Mit Freunden spielen, stell Spielerzahl, Runden und Sekunden ein und schick den Link. Wer die Runde eröffnet hat, startet, sobald alle da sind (oder spielt auf Einem Gerät und reicht es herum).",
        "Bist du dran, wähl eins von drei Wörtern: leicht, mittel oder schwer. Schwere Wörter bringen mehr Punkte.",
        "Zeichne es, bevor die Zeit abläuft. Keine Buchstaben oder Zahlen! Du hast Stift, Marker, Füllen, Radiergummi, Farben und drei Größen.",
        "Alle anderen tippen ihre Tipps. Richtig platzierte Buchstaben füllen deine eigenen Lücken und bringen ein paar Punkte; wer zuerst das ganze Wort schreibt, gewinnt die Runde. Falsche Tipps sehen alle, und Hops sagt dir heimlich, wenn du nah dran bist.",
        "Die Lücken zeigen, wie viele Buchstaben das Wort hat, und zur Hälfte der Zeit und wenn noch ein Viertel übrig ist, erscheinen Buchstaben für alle. Wenn alle gezeichnet haben, gewinnt die höchste Punktzahl.",
      ],
      tips: [
        "Zeichne erst die große Form und dann ein Detail, das sie verrät: Ohren und Schnurrhaare machen aus einem Kreis eine Katze.",
        "Bei schweren Wörtern zeichnest du die Teile: „Sandburg“ ist ein Eimer Sand und eine Burg.",
        "Ratende: Schreibt weiter. Jeder richtig platzierte Buchstabe füllt eure Lücken, und falsche Tipps kosten nichts.",
        "Achte auf die Striche: Die Zahl der Buchstaben und Leerzeichen grenzt vieles ein.",
      ],
      faq: [
        ["Wie spielt man Zeichnen und Raten?", "Eine Person bekommt ein geheimes Wort und zeichnet es ohne Buchstaben oder Zahlen; die anderen tippen ihre Tipps. Richtig platzierte Buchstaben werden aufgedeckt, und wer zuerst das ganze Wort schreibt, gewinnt die Runde und die meisten Punkte. Alle zeichnen der Reihe nach."],
        ["Wie viele können mitspielen?", "2 bis 8 Spieler. Online spielt jeder auf dem eigenen Gerät mit einem Einladungslink. Auf einem Gerät zeichnet einer, und die anderen tippen ihre Tipps abwechselnd darauf ein."],
        ["Wie werden Punkte vergeben?", "Wer das Wort schreibt, gewinnt die Runde: bis zu 150 Punkte, weniger, je später. Vorher bringt jeder richtig platzierte Buchstabe 5 Punkte. Schwere Wörter vervielfachen die Punkte, und wer zeichnet, bekommt die Hälfte der Punkte des Gewinners."],
        ["Ist Hopsketch kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy, Tablet und Computer, ohne Konto, ohne Download und ohne Werbung im Spiel."],
        ["Kann ich online mit Freunden zeichnen und raten?", "Ja. Wähl Online, dann Mit Freunden spielen, und schick den Link oder Code. Bis zu 8 Leute können an einen Tisch."],
      ],
    },
    hangman: {
      intro:
        "Spiel Galgenmännchen kostenlos online: Errate das versteckte Wort Buchstabe für Buchstabe, bevor das Männchen am Galgen fertig ist. Jedes Wort kommt mit einer Kategorie als Tipp, etwa Obst oder Vögel. Leicht erlaubt 10 Fehler, Normal 7 und Schwer 5, dazu jeden Tag ein neues Wort des Tages, ein Modus zu zweit auf einem Gerät und Online-Tische für 2 bis 6 Freunde.",
      howTo: [
        "Neben dem Galgen wartet ein verstecktes Wort, ein Feld pro Buchstabe. Die Kategorie darüber verrät, was für ein Wort es ist.",
        "Tippe einen Buchstaben auf der Tastatur an oder schreib ihn. Steckt er im Wort, erscheint er in jedem Feld, an das er gehört.",
        "Wenn nicht, wird ein Teil mehr gezeichnet: Kopf, Körper, Arme und Beine des Männchens am Galgen (auf Leicht wird zuerst der Galgen gebaut).",
        "Finde das ganze Wort, bevor deine Fehler aufgebraucht sind. Ein Tipp pro Runde deckt einen Buchstaben auf, und die gestrichelten Umrisse zeigen, wie viele Versuche bleiben.",
        "Weniger Fehler bringen mehr Sterne. Das Wort des Tages ist an dem Tag für alle gleich; zu zweit schreibt einer ein geheimes Wort, und der andere rät.",
      ],
      tips: [
        "Fang mit den Vokalen an: E und A stecken in fast jedem Wort und zeigen schnell seine Form.",
        "Probier dann häufige Konsonanten wie N, R, S, T und H, bevor du seltene wie Q, X oder Y versuchst.",
        "Nutze die Kategorie: Sobald ein paar Buchstaben stehen, denk an Wörter aus dieser Gruppe, die in die Lücken passen.",
        "Du kommst nicht weiter? Tippe auf Zeig's mir, und Hops schlägt den Buchstaben vor, der in den meisten noch passenden Wörtern steckt.",
      ],
      faq: [
        ["Wie spielt man Galgenmännchen?", "Ein Spieler denkt sich ein Wort aus und malt für jeden Buchstaben einen Strich; der andere rät Buchstaben. Ein richtiger Buchstabe füllt seine Felder, ein falscher malt einen Strich an die Zeichnung. Wer das Wort findet, bevor die Zeichnung fertig ist, gewinnt."],
        ["Mit welchem Buchstaben fängt man am besten an?", "Mit E, dem häufigsten Buchstaben im Deutschen, danach N, I, S und R. Vokale zeigen am schnellsten die Form des Worts."],
        ["Wie viele Fehler habe ich?", "Hier sind es 10 Fehler auf Leicht (auch der Galgen wird gezeichnet), 7 auf Normal und beim Wort des Tages und 5 auf Schwer, wo Arme und Beine paarweise kommen."],
        ["Kann ich Galgenmännchen mit Freunden spielen?", "Ja. Wähle 2 Spieler, um euch auf einem Gerät mit geheimen Wörtern abzuwechseln, oder Online und dann Mit Freund spielen für 2 bis 6 Personen: Eine Person schreibt ein geheimes Wort, die anderen raten abwechselnd Buchstaben, und das Wortwählen geht jede Runde an die nächste Person weiter."],
      ],
    },
    wordladder: {
      intro:
        "Spiel Wortleiter kostenlos online: Verwandle das Startwort in das Zielwort, indem du immer nur einen Buchstaben änderst, und jede Stufe muss ein echtes Wort sein, etwa HAUS, MAUS, MAUL, MAUT. Leicht hat Wörter mit 3 Buchstaben, Mittel mit 4 und Schwer mit 5, dazu jeden Tag eine neue Tagesleiter und Wettläufe gegen Freunde.",
      howTo: [
        "Du startest unten auf der Leiter mit dem Startwort. Oben wartet das Zielwort.",
        "Tippe einen Buchstaben deines Worts an und dann den neuen Buchstaben auf der Tastatur. Ist das neue Wort echt, wird es die nächste Sprosse. Du kannst auch ein ganzes Wort tippen und Enter drücken.",
        "Ändere pro Schritt genau einen Buchstaben, die anderen bleiben an ihrem Platz. Ein Wort, das nicht in der Liste steht, oder mehr als ein geänderter Buchstabe wird abgelehnt.",
        "Par ist die kleinste mögliche Zahl an Schritten. Schaffst du das Ziel in Par, gibt es drei Sterne; Zurück nimmt jederzeit einen Schritt zurück.",
        "Schritt zeigen spielt die nächste Sprosse für dich, kostet aber einen Stern. Die Tagesleiter hat 4 Buchstaben und ist an dem Tag für alle gleich.",
      ],
      tips: [
        "Schau zuerst aufs Zielwort und zähl die Buchstaben, die schon passen. Ändere die anderen einen nach dem anderen.",
        "Vokale lassen sich am schwersten tauschen. Plane den Schritt, der einen Vokal ändert, früh ein.",
        "Steckst du fest, ändere für einen Schritt einen Buchstaben, der schon stimmt: Ein kleiner Umweg öffnet oft den Weg.",
        "Hör auf Hops: Er sagt dir, ob ein Schritt dich näher gebracht, auf der Stelle gelassen oder weiter weg geführt hat.",
      ],
      faq: [
        ["Wie funktioniert eine Wortleiter?", "Du änderst immer einen Buchstaben, um vom Startwort zum Zielwort zu kommen, und jedes Wort dazwischen muss es geben. Von HAUS zu MAUT: HAUS, MAUS, MAUL, MAUT."],
        ["Wer hat die Wortleiter erfunden?", "Lewis Carroll, der Autor von Alice im Wunderland, veröffentlichte sie 1879 unter dem Namen „Doublets“."],
        ["Ist Wortleiter kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Kann ich mit Freunden spielen?", "Ja. Wähle Wettlauf und dann Mit Freund spielen, um einen Link zu schicken. Ihr bekommt dieselbe Leiter, und wer zuerst am Ziel ist, gewinnt."],
      ],
    },
    groups: {
      intro:
        "Wortgruppen ist ein kostenloses Wortspiel mit versteckten Verbindungen: In sechzehn Wörtern stecken vier Gruppen zu je vier, und du findest heraus, was sie verbindet. Manche Wörter passen in zwei Gruppen, also erst denken, dann prüfen. Nach vier Fehlern ist die Runde vorbei. Mit Stufen von Leicht bis Schwer, jeden Tag einem neuen Tagesrätsel und Wettläufen gegen Freunde.",
      howTo: [
        "Schau dir die sechzehn Wörter an und such vier mit einer Gemeinsamkeit: eine Art von Ding, ein Wort, das in eine Lücke passt, oder ein verstecktes Muster.",
        "Tippe die vier Wörter an, dann Prüfen. Ist es richtig, werden sie zu einem farbigen Balken mit dem Namen der Gruppe.",
        "Jeder Fehler kostet eines deiner vier roten Pinnnadeln. Waren drei der vier richtig, sagt dir Hops, dass nur eins fehlt.",
        "Es gibt vier Gruppenstufen: Gelb (am leichtesten), Grün, Blau und Rosa (Wortspiel). Leicht nutzt die ersten beiden, Mittel eine von jeder, Schwer die kniffligsten.",
        "Mischen ordnet die Wörter neu an und zeigt oft eine übersehene Verbindung. Bei Zeig's mir nennt Hops die leichteste übrige Gruppe und eines ihrer Wörter.",
      ],
      tips: [
        "Such zuerst ein Wort, das nur in eine Gruppe passen kann, und bau die Gruppe darum herum.",
        "Vorsicht vor Fallen: Passen fünf Wörter in eine Gruppe, gehört eines woandershin.",
        "Sprich die Wörter mit einer Lücke davor oder dahinter, etwa ___FISCH oder HAUS___. Gerade im Deutschen stecken viele Gruppen in zusammengesetzten Wörtern.",
        "Schau in lange Wörter hinein: Sie verstecken manchmal Tiere, Zahlen oder andere Wörter. Die rosa Gruppe ist meist ein Wortspiel.",
      ],
      faq: [
        ["Wie spielt man Wortgruppen?", "Du findest vier Gruppen aus je vier Wörtern mit einer Gemeinsamkeit. Wähl vier Wörter und prüf sie; vier Fehler sind erlaubt, dann ist die Runde vorbei."],
        ["Gibt es ein tägliches Rätsel?", "Ja. Das Tagesbrett ist für alle gleich, und du kannst dein Ergebnis als farbige Kästchen teilen, ohne die Lösung zu verraten."],
        ["Kann ich gegen Freunde spielen?", "Ja. Wähl Wettlauf und dann Mit Freund spielen, um einen Link zu schicken. Ihr bekommt dieselben Wörter, und wer zuerst alle vier Gruppen findet, gewinnt."],
        ["Ist es kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    crossword: {
      intro:
        "Ein kostenloses Kreuzworträtsel jeden Tag auf einem vollen 9×9-Gitter, dazu neue Rätsel, wann du willst, in Leicht, Mittel und Schwer. Das Gitter ist immer voll; die Stufe ändert nur, wie schwer Wörter und Hinweise sind. Löse es allein, tritt auf demselben Gitter gegen einen Freund an oder füllt eines gemeinsam aus.",
      howTo: [
        "Wähle Leicht, Mittel oder Schwer und tippe auf Spielen. Jede Stufe hat dasselbe volle 9×9-Gitter; die schweren nutzen seltenere Wörter und kniffligere Hinweise.",
        "Tippe auf ein Feld und schreib mit der Bildschirmtastatur oder deiner eigenen. Tippe dasselbe Feld nochmal an, um zwischen Waagerecht und Senkrecht zu wechseln.",
        "Der Hinweis zum aktuellen Wort steht über dem Gitter (am Computer daneben). Mit den Pfeilen oder Tab und Enter springst du zum nächsten.",
        "Prüfen markiert falsche Buchstaben rot, Aufdecken füllt das Feld, auf dem du stehst, und Bleistift schreibt grau, solange du unsicher bist. Tippe auf die Uhr für eine Pause: Das Gitter bleibt verdeckt, bis du zurück bist.",
        "Füll jedes Feld richtig aus, um fertig zu werden. Mit Freund spielen gibt dir einen Tischcode: Im Duell löst jeder dasselbe Gitter und der Schnellste gewinnt, bei Zusammen füllt ihr ein Gitter Seite an Seite.",
      ],
      tips: [
        "Fang mit den Hinweisen an, bei denen du dir sicher bist. Die Kreuzungsbuchstaben machen den Rest viel leichter.",
        "Kurze Wörter mit häufigen Buchstaben (Vokale, E, N, R, S) sind der beste Einstieg.",
        "Nutze Prüfen vor Aufdecken: So siehst du, welche Buchstaben falsch sind, ohne dass die Lösung verraten wird.",
      ],
      faq: [
        ["Gibt es jeden Tag ein neues Kreuzworträtsel?", "Ja. Das Tagesrätsel wechselt um Mitternacht, ist für alle Spieler gleich und hat eine eigene Bestenliste."],
        ["Ist das Kreuzworträtsel kostenlos?", "Ja, komplett kostenlos im Browser, ohne Download und ohne Konto."],
        ["In welchen Sprachen gibt es die Hinweise?", "Auf Deutsch, Englisch, Spanisch, Portugiesisch, Türkisch und Französisch. Jede Version hat eigene Wörter und Hinweise, keine Übersetzungen."],
        ["Wie fängt man ein Kreuzworträtsel an?", "Lies alle Fragen einmal durch und füll zuerst die aus, bei denen du sicher bist, am besten kurze Wörter. Jede Lösung gibt dir Buchstaben für die Wörter, die sie kreuzen, und der Rest wird leichter."],
        ["Wie wird man besser im Kreuzworträtsel?", "Spiel jeden Tag ein bisschen: Das Tagesrätsel dauert nur ein paar Minuten. Nutz Prüfen vor Aufdecken, damit du die Lösung selbst findest, und geh von Leicht zu Schwer, wenn Leicht schnell geht."],
      ],
    },
    bubbleshooter: {
      intro:
        "Spiele Bubble Shooter kostenlos online: Ziele mit der leuchtenden Schleuder, lass Schüsse über die Wände abprallen und verbinde drei Blasen derselben Farbe, damit sie platzen. Endlose Level auf einem ruhigen Nachtfeld, jedes mit eigenem Ziel und begrenzten Schüssen: das Feld leeren, gefangene Laternen retten, Blasen abwerfen oder eine Punktzahl holen. Spezialblasen, Booster, die du dir erspielst, und bis zu drei Sterne pro Level. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Zieh irgendwo über der Schleuder, um zu zielen, und lass los, um zu schießen. Auf dem Touchscreen kannst du auch auf dem Streifen ganz unten (bei den Taschen) seitlich wischen und dort loslassen, so verdeckt dein Daumen nie die Ziellinie. Am Computer zielst du mit den Pfeiltasten und schießt mit der Leertaste.",
        "Deine Blase bleibt dort hängen, wo sie eine andere Blase oder die Decke berührt. Verbinde drei oder mehr derselben Farbe, dann platzen sie. Blasen, die nichts mehr hält, fallen in die fünf Punktetaschen unten: 100, 250, 500, 250 und 100 Punkte.",
        "Oben zeigt jedes Level sein Ziel und deine übrigen Schüsse: das Feld leeren, die gefangenen Laternen retten (ihre Blasen zum Fallen bringen), eine Anzahl Blasen abwerfen oder eine Punktzahl erreichen. Schüsse, die beim Sieg übrig sind, bringen einen Bonus.",
        "Tippe auf die Schleuder (oder drück S), um mit der nächsten Blase zu tauschen. Es kommen nur Farben, die noch auf dem Feld sind.",
        "Nach und nach kommen Spezialblasen dazu: Bombe, Regenbogen, Stern, Eis und Kette. Deine Booster (Feuerball, Bombe, Regenbogen und Langes Zielen) liegen unter dem Feld: Tippe einen an oder drück 1 bis 4, um ihn zu laden.",
        "In späteren Levels rückt die Decke alle paar Schüsse eine Reihe nach unten (auf Schwer schon ab dem ersten Level). Rutscht eine Blase über die Linie unten oder gehen dir die Schüsse vor dem Ziel aus, versuch das Level einfach noch mal.",
      ],
      tips: [
        "Abschneiden statt nur platzen lassen: Schieß die paar Blasen weg, an denen eine große Traube hängt, dann fällt sie ganz, und jede fallende Blase bringt mehr als eine geplatzte.",
        "Lass Trauben über der Mitte fallen: Blasen fallen ungefähr unter die Stelle, an der sie hingen, und die mittlere Tasche ist 500 wert.",
        "Halt die Combo am Laufen. Jeder Schuss in Folge, der etwas platzen lässt, erhöht den Multiplikator bis auf doppelte Punkte, ein Schuss ohne Treffer kostet also mehr, als du denkst.",
        "Nutze die Wände. Ein Bandenschuss bringt deine Blase hinter Hindernisse und in Lücken, die du direkt nicht erreichst.",
        "Taue Eisblasen auf und befreie Kettenblasen, indem du direkt daneben etwas platzen lässt, bevor du mit ihnen rechnest.",
        "Heb deine Booster für die Level auf, die sie brauchen: Ein Feuerball mitten durch ein Boss-Level bringt viel mehr als auf einem leichten Feld.",
        "Jede Farbe hat ihr eigenes Symbol (Herz, Stern, Blatt, Tropfen, Mond und Blume), du kannst also auch nach Form zuordnen. Festgefahren? Tippe auf Zeig's mir, und Hops zeigt dir den besten Schuss.",
      ],
      faq: [
        ["Wie gewinnt man bei Bubble Shooter?", "Erreiche das Ziel des Levels, bevor dir die Schüsse ausgehen und bevor eine Blase über die Linie unten rutscht. Das ganze Feld zu leeren gewinnt immer, egal welches Ziel. Ziel auf Blasen, die große Gruppen halten: Alles, was darunter hängt, fällt auf einmal."],
        ["Wie viele Level gibt es?", "Es gibt kein Ende. Leicht, Mittel und Schwer sind jeweils eine eigene Reise mit Level 1, 2, 3 und immer weiter, und Fortschritt und Sterne werden für jede getrennt gespeichert. Jedes Level entsteht aus einer Form (Reihen, Herz, Raute, Bogen, Säulen, Zickzack, Trichter, Ringe oder Flügel) und ist für alle Spieler gleich. Es wird Schritt für Schritt schwerer, und jedes 10. Level ist ein härteres Boss-Level."],
        ["Wie rette ich die Laternen?", "Laternen stecken in Blasen fest, die zu keiner Farbe passen. Um eine zu retten, bring ihre Blase zum Fallen: Lass die Blasen platzen oder schieß sie weg, die sie mit der Decke verbinden, dann fällt sie los. Schau auf das, was die Laterne hält, nicht auf die Laterne selbst."],
        ["Was machen die Spezialblasen?", "Die Bombe sprengt zwei Ringe Blasen um sich herum, wenn dein Schuss sie berührt oder daneben etwas platzt. Der Regenbogen passt zu jeder Farbgruppe. Der Stern lässt alle Blasen der Farbe platzen, mit der du ihn triffst. Eis passt zu nichts, bis daneben eine Blase platzt und es auftaut. Die Kettenblase hält sich fest, auch wenn rundherum alles abfällt, bis daneben eine Blase platzt."],
        ["Wie bekomme ich Booster?", "Du startest mit ein paar und bekommst mehr durchs Spielen, nie durch Bezahlen: wenn du ein Level zum ersten Mal mit 3 Sternen schaffst, bei jedem 5. Level und wenn du das Tagesrätsel gewinnst. Der Feuerball brennt sich durch jede Blase auf seinem Weg und prallt von den Wänden ab; die Bombe explodiert, wo sie landet; der Regenbogen lässt jede Farbgruppe platzen, die er berührt; Langes Zielen zeigt 4 Schüsse lang die volle Ziellinie und wo die Blase landet."],
        ["Wie funktionieren die Sterne?", "Ein gewonnenes Level bringt einen Stern. Die Sternleiste oben zeigt die Punkte für den zweiten und dritten Stern. Große Abwürfe, die mittlere Tasche, Combos und übrige Schüsse (jeder bringt einen Bonus) holen dir drei."],
        ["Was ist der Unterschied zwischen Leicht, Mittel und Schwer?", "Leicht beginnt mit weniger Farben, zeigt die volle Ziellinie und lässt die Decke erst viel später sinken. Mittel und Schwer beginnen mit mehr Farben und Reihen und zeigen eine kürzere Ziellinie, und auf Schwer sinkt die Decke schon ab dem ersten Level alle paar Schüsse."],
        ["Gibt es ein tägliches Bubble-Shooter-Level?", "Ja. Das Tageslevel ist ein besonderes Level pro Tag, für alle Spieler gleich, mit eigener Bestenliste. Ein Sieg bringt auch Booster."],
        ["Ist Bubble Shooter kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download, ohne Konto und ohne etwas zu kaufen."],
        ["Können farbenblinde Spieler mitspielen?", "Ja. Jede Blasenfarbe hat auch ihr eigenes Symbol, so kannst du die Blasen nach Form zuordnen."],
      ],
    },
    watersort: {
      intro:
        "Spiel Water Sort kostenlos online: Gieß farbiges Wasser zwischen Gläsern hin und her, bis in jedem Glas nur noch eine Farbe ist. Ein ruhiges Farben-sortieren-Spiel mit Hunderten Levels, Tagesrätsel, einem Extra-Glas, wenn du es brauchst, und einem Zeig's-mir-Knopf, der den nächsten Zug zeigt. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Tipp ein Glas an, um es hochzunehmen, dann tipp ein anderes Glas an, um hineinzugießen.",
        "Wasser passt nur auf dieselbe Farbe oder in ein leeres Glas. Alle Schichten der obersten Farbe fließen zusammen, so viele hineinpassen.",
        "Jedes Glas fasst 4 Schichten. Ein Glas voll mit einer Farbe bekommt einen Goldstöpsel und ist fertig.",
        "Bring jede Farbe in ihr eigenes Glas, um zu gewinnen. Weniger Züge bringen mehr Sterne: Schaff Hops' besten Weg (Par) für drei.",
        "Leicht hat 4 bis 5 Farben, Mittel 7 bis 8 und Schwer 10 bis 12. Du kannst ein paar Züge zurücknehmen und bei Leicht und Mittel einmal pro Level ein leeres Extra-Glas holen. Das Tagesrätsel ist für alle gleich.",
      ],
      tips: [
        "Halte so lange wie möglich mindestens ein Glas leer. Es ist dein bestes Werkzeug, um eine verschüttete Farbe freizulegen.",
        "Mach ein Glas fertig, wenn es geht: Ein volles Glas ist dir nicht mehr im Weg.",
        "Bevor du in ein leeres Glas gießt, schau, welche Farbe darunter frei wird, und ob sie danach irgendwohin kann.",
        "Verteil eine Farbe nicht ohne Grund auf zwei Gläser: Sie wieder zusammenzubringen kostet Züge.",
        "Festgefahren? Tipp auf Zeig's mir: Hops findet einen Weg zum Sieg und erklärt den nächsten Zug in einfachen Worten.",
      ],
      faq: [
        ["Wie spielt man Water Sort?", "Tipp ein Glas und dann ein anderes an, um das Wasser vom ersten ins zweite zu gießen. Wasser passt nur auf dieselbe Farbe oder in ein leeres Glas. Du gewinnst, wenn jede Farbe in ihrem eigenen Glas ist."],
        ["Ist jedes Level lösbar?", "Ja. Jedes Level wird vor dem Spielen von einem Löser geprüft, und zu leichte Level werden aussortiert. Par ist die Zahl der Züge auf seinem besten Weg."],
        ["Was tun, wenn ich festhänge?", "Nimm ein paar Züge zurück, hol dir bei Leicht und Mittel das Extra-Glas oder starte das Level neu. Zeig's mir zeigt immer einen Zug, der noch zum Sieg führt, oder sagt dir, wenn es von hier keinen Weg mehr gibt."],
        ["Ist Water Sort kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
        ["Können farbenblinde Spieler mitspielen?", "Ja. Jede Farbe hat auf jeder Schicht zusätzlich ihr eigenes Symbol (Herz, Stern, Tropfen, Blatt, Mond und mehr), du kannst also auch nach Form sortieren."],
      ],
    },
    rivercrossing: {
      intro:
        "Spiel Fluss überqueren kostenlos online: Rudere Füchse und Hühner in einem kleinen Boot über den Fluss, ohne dass jemand gefressen wird. Ein ruhiges Logikrätsel mit sieben Leveln, vom Bauern mit dem Fuchs bis zu sechs Paaren, mit Sternen für möglichst wenige Überfahrten, einem Tagesfluss und einem Zeig's-mir-Knopf, der die nächste Überfahrt zeigt. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Alle starten am Startufer (am Computer links, am Handy unten). Tipp ein Tier an, um es ins Boot zu setzen, oder tipp es im Boot noch einmal an, um es wieder auszuladen.",
        "Drück auf Fluss überqueren. Das Boot fährt ans andere Ufer, und die Tiere steigen aus.",
        "Lass an keinem Ufer mehr Füchse als Hühner zurück, sonst werden die Hühner gefressen. Hops warnt dich, und die Überfahrt zählt nicht.",
        "Das Boot fasst nur ein paar Tiere (die Zahl steht dabei) und kann nicht ohne Passagier ablegen. Im ersten Level rudert der Bauer, das Boot darf also leer fahren, und der Fuchs darf nie allein mit dem Huhn sein, das Huhn nie allein mit dem Mais.",
        "Bring alle ans sichere Ufer rechts. Weniger Überfahrten bringen mehr Sterne: Schaff die bestmögliche Zahl (Par) für drei. Wer ein Level mit mindestens einem Stern beendet, schaltet das nächste frei.",
      ],
      tips: [
        "Prüf nach jeder Überfahrt beide Ufer, nicht nur das Boot: Die Gefahr lauert am Ufer, das du verlassen hast, und an dem, das du gerade erreicht hast.",
        "Erst die Füchse zu bringen ist oft sicher, denn ein Ufer ohne Hühner darf beliebig viele Füchse haben.",
        "Ein Tier zurückzubringen ist kein Fehler. Fast jede Lösung rudert mindestens einmal jemanden zurück, um beide Ufer sicher zu halten.",
        "Festgefahren? Drück auf Zurück, um eine Überfahrt zurückzunehmen, oder auf Zeig's mir: Hops lädt die nächsten Tiere einer kürzesten Lösung ins Boot und sagt dir, warum.",
        "Level 4, Drei und drei, ist das klassische Rätsel. Die bestmögliche Zahl sind 11 Überfahrten, und unser Ratgeber zeigt dir jede einzelne.",
      ],
      faq: [
        ["Wie spielt man Fluss überqueren?", "Tipp Tiere an, um das Boot zu beladen, drück auf Fluss überqueren und bring alle ans andere Ufer. Sind an einem Ufer jemals mehr Füchse als Hühner, werden die Hühner gefressen. Überleg dir also gut, wer mitfährt."],
        ["Ist Fluss überqueren das Rätsel Missionare und Kannibalen?", "Ja. Level 4 ist genau dieses klassische Rätsel, mit Hühnern statt der Missionare und Füchsen statt der Kannibalen. Die anderen Level sind das Rätsel mit Fuchs, Huhn und Mais sowie größere Versionen mit größeren Booten."],
        ["Ist jedes Level lösbar?", "Ja. Jedes Level wird vor dem Spielen von einem Löser geprüft, und Par ist die Zahl der Überfahrten seiner kürzesten Lösung. Zeig's mir zeigt immer eine Überfahrt, die noch zum Sieg führt, oder sagt dir, wenn du festsitzt."],
        ["Wie funktioniert der Tagesfluss?", "Jeden Tag gibt es einen neuen Fluss, für alle Spieler derselbe, mit eigener Bestenliste. Er wechselt um Mitternacht und wiederholt sich wochenlang nicht."],
        ["Ist Fluss überqueren kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
      ],
    },
    snake: {
      intro:
        "Das klassische Snake-Spiel auf einem sanften Gartenrasen. Steuere die Schlange, friss Äpfel, Beeren und goldene Birnen und werde so lang wie möglich, ohne dir in den eigenen Schwanz zu beißen.",
      howTo: [
        "Wische über das Spielfeld, nutze die Pfeiltasten oder WASD, oder tippe auf das Steuerkreuz am Bildschirm, um abzubiegen.",
        "Äpfel und Beeren bringen 10 Punkte und machen dich ein Stück länger. Eine goldene Birne bringt 50 Punkte und lässt dich um drei Stücke wachsen.",
        "Friss schnell hintereinander, um einen Kombo-Multiplikator bis ×5 aufzubauen.",
        "Bei Leicht und Mittel kommst du am gegenüberliegenden Rand wieder heraus. Bei Schwer sind die Ränder Wände, und die Schlange ist am schnellsten.",
        "Das Spiel endet, wenn sich die Schlange selbst beißt (oder bei Schwer gegen eine Wand stößt). Ab Länge 10 zählt die Runde als Sieg.",
      ],
      tips: [
        "Bleib am Rand des Spielfelds, wenn du schon lang bist, und halte die Mitte frei.",
        "Plane deine Kurve schon vor dem Futter, nicht erst daran. Scharfe Kurven bei hohem Tempo beenden die meisten Runden.",
        "Goldene Birnen bleiben nicht lange liegen. Hol sie dir, wenn der Weg frei ist, nicht durch eine enge Lücke.",
      ],
      faq: [
        ["Kann ich Snake auf dem Handy spielen?", "Ja. Wische irgendwo über das Spielfeld, um abzubiegen, oder nutze das Steuerkreuz am Bildschirm."],
        ["Ist Snake kostenlos?", "Ja. Du spielst kostenlos im Browser, ohne Download. Dein Rekord wird für jedes Tempo gespeichert."],
        ["Was ist der Unterschied zwischen den Tempos?", "Leicht ist langsam und ohne feste Ränder, Mittel ist schneller, und Schwer ist am schnellsten, mit festen Wänden und mehr Punkten."],
        ["Wie gewinnt man bei Snake?", "Snake hat kein letztes Level: Du spielst um den Highscore, und eine Länge von 10 zählt als Sieg. Für lange Runden bleib an den Rändern, wenn die Schlange lang ist, und bieg vor dem Futter ab, nicht erst darauf."],
        ["Wie funktioniert die Kombo?", "Friss das nächste Futter kurz nach dem letzten, dann steigt der Multiplikator bis ×5. Wartest du zu lange, fällt er auf ×1 zurück."],
      ],
    },
    tictactoe: {
      intro:
        "Tic Tac Toe auf einem weichen Tonbrett: Spiel gegen Hops, die Schildkröte, in drei Stufen, oder gib das Handy weiter und spiel gegen einen Freund am selben Bildschirm. Tic Tac Toe kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Du bist das weiße Kreide-X, Hops spielt das gelbe Kreide-O. Ihr setzt abwechselnd ein Zeichen in ein freies Feld.",
        "Bring drei deiner Zeichen in eine Reihe (waagerecht, senkrecht oder diagonal), um zu gewinnen.",
        "Sind alle neun Felder voll, ohne dass jemand drei in einer Reihe hat, endet das Spiel unentschieden.",
        "Wähle Leicht, Mittel oder Schwer gegen Hops, oder 2 Spieler, um auf einem Gerät gegen einen Freund zu spielen.",
      ],
      tips: [
        "Nimm beim ersten Zug die Mitte, wenn du kannst. Sie gehört zu vier möglichen Reihen.",
        "Ist die Mitte schon weg, nimm eine Ecke, keinen Rand.",
        "Prüf immer zuerst, ob Hops kurz vor drei in einer Reihe steht, bevor du an deiner eigenen Reihe baust.",
        "Bau eine Zwickmühle: zwei Reihen, denen jeweils nur noch ein Zeichen fehlt. Hops kann nur eine davon blocken.",
        "Um online mit einem Freund zu spielen, öffne den Tab Online, wähle Mit Freund spielen und schick den Link. Das Spiel startet, sobald er ihn öffnet, und für jeden Zug hast du 30 Sekunden. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin.",
      ],
      faq: [
        ["Kann man Hops auf Schwer schlagen?", "Auf Schwer spielt Hops perfekt, mehr als ein Unentschieden ist also nicht drin. Bei Leicht und Mittel macht Hops Fehler, die du ausnutzen kannst."],
        ["Kann ich gegen einen Freund spielen?", "Ja. Wähle 2 Spieler und spielt abwechselnd am selben Handy oder Computer."],
        ["Ist Tic Tac Toe kostenlos?", "Ja, du spielst kostenlos im Browser, ohne Download."],
        ["Kann ich Tic Tac Toe online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    karuta: {
      intro:
        "Spiel Hyakunin-Isshu-Karuta kostenlos: das japanische Kartenspiel zu einer Sammlung von 100 klassischen Gedichten. Der Vorleser liest ein Gedicht, und du musst die Karte mit seiner zweiten Hälfte vor Hops antippen. Mit Rōmaji kannst du auch ohne Japanischkenntnisse spielen.",
      howTo: [
        "Jede Seite legt ihre Karten aus (8, 12 oder 15 je nach Stufe). Eine Karte zeigt nur die zweite Hälfte eines Gedichts, in Kana.",
        "Der Vorleser liest ein Gedicht, erst die erste, dann die zweite Hälfte. Manche Gedichte gehören zu Karten, die nicht auf dem Tisch liegen: tote Karten.",
        "Tippe die passende Karte vor Hops an. Liegt sie auf deiner Seite, verlässt sie den Tisch; nimmst du sie von Hops' Seite, schickst du ihm eine deiner Karten.",
        "Eine falsche Karte anzutippen, oder irgendeine während einer toten Karte, ist ein Fehler: Hops schickt dir eine Karte, und dieses Gedicht kannst du nicht mehr nehmen.",
        "Wer zuerst seine Seite leert, gewinnt.",
      ],
      tips: [
        "Jedes Gedicht steht nach seinen ersten Lauten fest: den entscheidenden Silben (Kimariji). Schalte die Anzeige ein, um sie zu lernen.",
        "Sieben Gedichte stehen schon nach dem ersten Laut fest: mu, su, me, fu, sa, ho, se. Lerne die zuerst.",
        "Auf Leicht kannst du auf die zweite Hälfte warten; auf Schwer greift Hops kurz nach den entscheidenden Silben zu.",
      ],
      faq: [
        ["Was ist das Hyakunin Isshu?", "Eine Sammlung von 100 Gedichten von 100 Dichtern aus dem 13. Jahrhundert. Das Kartenspiel dazu, Karuta, ist in Japan beliebt, besonders zu Neujahr."],
        ["Muss ich Japanisch lesen können?", "Nein. Schalte Rōmaji ein, dann zeigen Vorleser und Karten die Gedichte in lateinischen Buchstaben."],
        ["Was sind tote Karten?", "Gedichte, deren Karte nicht auf dem Tisch liegt. Sie werden auch gelesen: tippe nichts an, bis eines kommt, das du siehst."],
      ],
    },
    daifugo: {
      intro:
        "Spiel Präsident kostenlos, das Kartenspiel, das in Japan Daifugō (大富豪) heißt. Werde deine Karten vor den anderen los, indem du jeden Zug überbietest, räum den Tisch mit einer 8 ab und dreh die Reihenfolge mit einer Revolution um. Spiel gegen drei Gegner auf Leicht, Mittel oder Schwer über 3 oder 5 Runden.",
      howTo: [
        "53 Karten werden an vier Spieler verteilt: die 52 und ein Joker. Wer die Karo-3 hat, beginnt die erste Runde.",
        "Ausgespielt wird eine Karte, eine Gruppe gleicher Werte (2 bis 4) oder eine Straße aus 3 oder mehr Karten einer Farbe. Die Nächsten müssen dieselbe Form höher legen oder passen.",
        "Die 3 ist die niedrigste Karte, die 2 die höchste; der Joker ersetzt jede Karte. Passen alle anderen, wird der Tisch abgeräumt und wer zuletzt gelegt hat, spielt wieder aus.",
        "Jeder Zug mit einer 8 räumt den Tisch sofort ab. Ein Vierling startet eine Revolution: bis zur nächsten schlagen niedrige Karten hohe.",
        "Wer zuerst fertig ist, wird Präsident, dann Vizepräsident, Armer und Bettler. In der nächsten Runde gibt der Bettler seine 2 besten Karten an den Präsidenten und bekommt 2 zurück; Armer und Vizepräsident tauschen 1.",
      ],
      tips: [
        "Werde niedrige Einzelkarten früh los, solange die anderen noch niedrig spielen.",
        "Behalte eine 2 oder den Joker, um den Tisch zurückzuholen, wenn du ihn brauchst.",
        "Zähl die gespielten Joker und Zweien: sind sie weg, regieren deine Asse.",
      ],
      faq: [
        ["Ist Präsident dasselbe wie Daifugō?", "Ja. Daifugō (大富豪) ist der japanische Name; anderswo heißt es Präsident."],
        ["Was macht eine 8?", "Jeder Zug mit einer 8 beendet die Runde sofort, und du spielst wieder aus."],
        ["Was ist eine Revolution?", "Ein Vierling dreht die Reihenfolge um: die 3 wird die stärkste Karte und die 2 die schwächste, bis zur nächsten Revolution."],
      ],
    },
    tarot: {
      intro:
        "Spiele kostenlos französisches Tarot, das Kartenspiel der französischen Cafés, nicht das Wahrsage-Tarot. Mit 78 Karten (vier Farben mit Reiter, 21 Trümpfe und die Excuse) übernimmt ein Spieler ein Spiel und spielt gegen die anderen, um die Punkte zu holen, die seine Oudler verlangen. Zu dritt, zu viert oder zu fünft gegen Hops oder online mit Freunden.",
      howTo: [
        "Alle bekommen gleich viele Karten (24 zu dritt, 18 zu viert, 15 zu fünft), ein paar liegen verdeckt in der Mitte: der Hund.",
        "Reihum wird gereizt: Kleine, Garde, Garde ohne oder Garde gegen, jeweils höher, oder Passe. Der Höchste spielt allein gegen die anderen (zu fünft ruft er einen König; wer ihn hat, spielt mit ihm).",
        "Bei Kleine oder Garde zeigt der Spieler den Hund, nimmt ihn auf und legt gleich viele Karten ab: keine Könige, keine Oudler.",
        "Farbe muss bedient werden. Ohne sie musst du trumpfen und, wenn möglich, höher trumpfen; ohne Trumpf spielst du eine beliebige Karte. Die Excuse geht immer.",
        "Am Ende zählt der Spieler seine Punkte. Die Oudler (Trumpf 1, Trumpf 21 und die Excuse) bestimmen das Ziel: 56 Punkte ohne, 51 mit einem, 41 mit zwei, 36 mit allen drei.",
      ],
      tips: [
        "Reize auf Trümpfe und Oudler: etwa zehn Trümpfe mit ein oder zwei Oudlern sind zu viert eine gute Garde.",
        "In der Verteidigung gib deine Punkte in die Stiche, die deine Seite gewinnt.",
        "Schütze die Trumpf-1: fällt sie an die andere Seite, verliert der Spieler einen Oudler.",
      ],
      faq: [
        ["Ist das Wahrsage-Tarot?", "Nein. Französisches Tarot ist ein Stichspiel mit 78 Karten; hier sagt niemand die Zukunft voraus."],
        ["Wie werden die Punkte gezählt?", "Oudler und Könige zählen 4,5, Damen 3,5, Reiter 2,5, Buben 1,5, alle anderen 0,5: zusammen 91. Ein Spiel zählt 25 plus den Abstand, mal dem Spielwert."],
        ["Was ist eine Poignée?", "Mit vielen Trümpfen darfst du sie beim ersten Ausspielen zeigen: 20, 30 oder 40 Punkte für die Seite, die gewinnt."],
        ["Wie geht Tarot zu fünft?", "Jeder hat 15 Karten, der Hund 3. Der Spieler ruft einen König; wer ihn hat, spielt heimlich mit ihm."],
      ],
    },
    koikoi: {
      intro:
        "Spiel Koi-Koi kostenlos, den Klassiker für zwei aus dem Hanafuda (japanische Blumenkarten). Lege Karten desselben Monats zusammen, sammle Kombinationen namens Yaku und entscheide bei jeder neuen: aufhören und punkten oder Koi-Koi rufen und für mehr weiterspielen. Spiel gegen Hops auf Leicht, Mittel oder Schwer über 3, 6 oder 12 Monate.",
      howTo: [
        "Die 48 Karten zeigen Blumen aus 12 Monaten, vier Karten je Monat. Jeder bekommt 8 Karten, 8 liegen offen auf dem Tisch.",
        "Spiel in deinem Zug eine Karte. Liegt dieselbe Blume (derselbe Monat) auf dem Tisch, nimmst du beide; passen zwei, wählst du eine; passen drei, nimmst du alle vier. Sonst bleibt deine Karte liegen.",
        "Dann wird die oberste Karte des Stapels aufgedeckt und macht dasselbe.",
        "Genommene Karten bilden Kombinationen (Yaku): Drei Lichter, Buschklee-Hirsch-Schmetterlinge, die roten Gedichtbänder, die blauen Bänder, 5 Tiere, 5 Bänder, 10 Einfache und mehr.",
        "Bei einer neuen Kombination wählst du: Aufhören und jetzt punkten oder Koi-Koi und weiterspielen. Punktet Hops nach deinem Koi-Koi zuerst, bekommst du nichts. Ab 7 Punkten zählt es doppelt.",
      ],
      tips: [
        "Lichter und die Sakeschale sind am meisten wert: nimm sie, wann immer es geht.",
        "Behalte Hops' Karten im Blick: fehlt Hops eine Karte zu einer Kombination, nimm sie oder leg sie nicht aus.",
        "Ruf früh Koi-Koi, wenn du wenig hast; hör auf, wenn Hops kurz vor einer Kombination ist oder deine Hand fast leer ist.",
      ],
      faq: [
        ["Wie spielt man Koi-Koi?", "Spiel eine Karte, um eine Tischkarte desselben Monats zu nehmen, dann deck die oberste Stapelkarte auf und mach dasselbe. Sammle Yaku und hör bei einer neuen auf oder ruf Koi-Koi."],
        ["Was bedeutet Koi-Koi?", "Etwa „komm, komm“: Du spielst weiter, um mehr zu punkten. Punktet der andere vor dir, bekommst du in diesem Monat nichts."],
        ["Welche Yaku sind die besten?", "Fünf Lichter (10 Punkte), Vier Lichter (8), Vier Lichter im Regen (7), dann Drei Lichter, Buschklee-Hirsch-Schmetterlinge und die Bänder (je 5)."],
        ["Wird um Geld gespielt?", "Nein. Hier wird Koi-Koi nur um Punkte gegen Hops gespielt. Es wird nichts gesetzt oder gekauft."],
      ],
    },
    gomoku: {
      intro:
        "Spiel Gomoku kostenlos online, das japanische Fünf-in-einer-Reihe (五目並べ). Abwechselnd setzt ihr Steine auf ein 15×15-Brett, und wer zuerst fünf in eine Reihe bringt, gewinnt. Spiel gegen Hops auf Leicht, Mittel oder Schwer, gegen Freunde am selben Gerät oder online per Link.",
      howTo: [
        "Das Brett hat 15 × 15 Punkte. Eine Seite spielt Schwarz, die andere Weiß, und Schwarz fängt an.",
        "Abwechselnd setzt ihr einen Stein auf einen freien Punkt. Steine werden nie bewegt und nie geschlagen.",
        "Wer zuerst fünf Steine ohne Lücke in eine Reihe bringt, gewinnt: waagerecht, senkrecht oder diagonal. Hier gewinnen auch sechs oder mehr (freie Regeln).",
        "Ist das Brett voll und niemand hat fünf, endet das Spiel unentschieden.",
        "Am Handy zeigt das erste Tippen deinen Stein, das zweite setzt ihn, damit ein verrutschter Finger dich nicht das Spiel kostet. Mit der Maus reicht ein Klick.",
      ],
      tips: [
        "Fang nahe der Mitte an: Ein Stein dort kann in jede Richtung zu fünf wachsen.",
        "Achte auf die offene Drei der anderen Seite (drei in einer Reihe, beide Enden frei). Schließ sofort ein Ende, sonst wird daraus eine offene Vier, die niemand mehr stoppt.",
        "Eine offene Vier gewinnt: Es gibt zwei Punkte zum Vollenden, und nur einer kann blockiert werden.",
        "Der stärkste Angriff ist eine Doppeldrohung, etwa eine Vier und eine offene Drei mit einem Stein. Such Punkte, an denen sich zwei deiner Linien kreuzen.",
        "Nicht weiter? Tippe auf Zeig's mir: Hops zeigt einen guten Punkt und sagt warum, etwa eine Drei blockieren oder eine Vier bauen.",
      ],
      faq: [
        ["Wie gewinnt man Gomoku?", "Wer zuerst fünf eigene Steine ohne Lücke in eine Reihe bringt, waagerecht, senkrecht oder diagonal, gewinnt. Hier zählen auch sechs oder mehr."],
        ["Wer fängt bei Gomoku an?", "Schwarz fängt immer an. Gegen Hops wechseln die Farben nach jedem Spiel, so habt ihr abwechselnd den ersten Zug."],
        ["Was ist eine offene Drei?", "Drei deiner Steine in einer Reihe mit zwei freien Enden. Ein Stein mehr ergibt eine offene Vier, die nicht zu blockieren ist, also muss man sofort reagieren."],
        ["Ist Gomoku dasselbe wie Fünf gewinnt?", "Ja. Gomoku heißt auf Japanisch fünf Steine in einer Reihe. Es heißt auch Fünf gewinnt, Gobang oder Renju (Renju hat Zusatzregeln für Schwarz)."],
        ["Kann ich Gomoku mit Freunden spielen?", "Ja. Wähle 2 Spieler für ein Handy oder einen Computer, oder Online, um einem Freund einen Link zu schicken."],
      ],
    },
    connect4: {
      intro:
        "Vier in einer Reihe kostenlos online spielen, gegen Hops, die Schildkröte, oder gegen einen Freund. Lass deine Steine fallen, blocke deinen Gegner und bring als Erster vier in eine Reihe. Es ist das klassische Spiel, das viele als „Vier gewinnt“ kennen. Vier in einer Reihe kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Tippe auf eine Spalte, um einen Stein fallen zu lassen. Er landet auf dem untersten freien Platz.",
        "Du spielst die roten Steine, Hops die gelben. Ihr setzt abwechselnd je einen Stein.",
        "Verbinde vier deiner Steine waagerecht, senkrecht oder diagonal, um zu gewinnen.",
        "Ist das Brett voll, ohne dass jemand vier in einer Reihe hat, ist es unentschieden. Wähle Leicht, Mittel oder Schwer oder 2 Spieler auf einem Gerät.",
      ],
      tips: [
        "Spiel früh in die mittlere Spalte. Sie gehört zu den meisten möglichen Reihen.",
        "Prüf vor jedem Zug, ob Hops im nächsten Zug gewinnen kann, und blocke das.",
        "Achte auf Drohungen, die übereinander liegen: Brauchst du dieselbe Spalte zweimal, muss dir dein Gegner den zweiten Platz unter Umständen überlassen.",
        "Setz keinen Stein direkt unter ein Feld, das dein Gegner braucht.",
        "Um online mit einem Freund zu spielen, öffne den Tab Online, wähle Mit Freund spielen und schick den Link. Das Spiel startet, sobald er ihn öffnet, und für jeden Zug hast du 45 Sekunden. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin.",
      ],
      faq: [
        ["Wie stark ist Hops?", "Auf Leicht rechnet Hops ein paar Züge voraus, auf Mittel vier und auf Schwer sechs. Das ist eine echte Herausforderung."],
        ["Kann ich Vier in einer Reihe zu zweit spielen?", "Ja. Wähle 2 Spieler und gebt das Gerät nach jedem Zug weiter."],
        ["Ist es kostenlos?", "Ja. Du spielst kostenlos im Browser, auf Handy oder Computer, ohne Download."],
        ["Kann ich Vier in einer Reihe online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    towerdefense: {
      intro:
        "Spiel Tower Defense kostenlos online in 3D. Skelette kommen aus verfallenen Toren und folgen den Wegen einer Insel aus Sechsecken bis zu deiner Burg. Bau Bogenschützen, Katapulte, Magier und Ritter auf die Grasfelder neben dem Weg, verbessere sie mit dem Gold, das hereinkommt, und halte die Burg bis zur letzten Welle. Zwölf handgemachte Karten öffnen sich nacheinander, jede mit eigenen Flüssen, Brücken, Hügeln und Wäldern, auf Leicht, Normal oder Schwer. Behalte genug Leben für drei Sterne oder verteidige eine Karte gemeinsam mit einem Freund online.",
      howTo: [
        "Wähle eine Karte und die Schwierigkeit. Leicht gibt 20 Leben und mehr Gold, Normal ist das klassische Spiel, Schwer gibt 10 Leben und härtere Wellen.",
        "Tippe auf ein Gras- oder Hügelfeld neben dem Weg und wähle einen Turm: Bogenschützen (schnelle Schüsse auf ein Skelett), Katapult (langsame Steine in die Menge), Magier (Magie durch Schilde, bremst) oder Ritter (sie stellen sich auf den Weg, halten Skelette auf und kämpfen).",
        "Drück auf Erste Welle starten, wenn du bereit bist. Jedes gefallene Skelett bringt Gold; jedes, das die Burg erreicht, kostet ein Leben, der Knochenfürst sogar fünf.",
        "Tippe auf einen Turm, um ihn zweimal zu verbessern oder für 70 % seines Preises zu verkaufen. Die nächste Welle kommt nach einer kurzen Pause von selbst, oder schick sie früher für Bonusgold.",
        "Halte die Burg durch alle Wellen, um die Karte zu gewinnen. Verliere höchstens ein Zehntel deiner Leben für drei Sterne; die nächste Karte öffnet sich, sobald du gewinnst.",
      ],
      tips: [
        "Bau dort, wo der Weg abbiegt. Ein Turm innen in einer Kurve sieht dieselben Skelette doppelt so lange wie einer an einer Geraden.",
        "Misch deine Türme. Schildträger halten Pfeile und Steine gut aus, deshalb lohnen sich ein oder zwei Magier ab der ersten Welle mit Totenbeschwörern.",
        "Stell Ritter direkt vor deine besten Schützen: jede Sekunde, in der ein Skelett stehen bleibt und kämpft, treffen es deine Türme.",
        "Hügel geben Türmen 20 % mehr Reichweite, und der goldene Ring von Hops' Hinweis zeigt das Feld, das am meisten Weg abdeckt.",
        "Verbessere, bevor du dich verteilst. Ein Bogenschütze auf Stufe 3 schafft mehr als zwei neue und braucht keinen Platz am Weg.",
      ],
      faq: [
        ["Ist dieses Tower Defense kostenlos?", "Ja. Es läuft im Browser auf Handy, Tablet und Computer, ohne Download, ohne Anmeldung und ohne Käufe."],
        ["Was macht jeder Turm?", "Bogenschützen schießen schnell auf ein Skelett, das Katapult wirft langsame Steine, die alles am Einschlag treffen, die Magie des Magiers geht durch Schilde und bremst, und Ritter sperren den Weg und kämpfen. Magie trifft Totenbeschwörer doppelt."],
        ["Was sind Totenbeschwörer?", "Skelett-Magier mit roten Hüten, die alle paar Sekunden gefallene Skelette in ihrer Nähe wieder erwecken. Schalte sie zuerst aus, am besten mit einem Magierturm."],
        ["Wie bekomme ich drei Sterne?", "Gewinne die Karte und verliere höchstens ein Zehntel deiner Leben: zwei auf Leicht oder Normal, eines auf Schwer. Jede Karte merkt sich ihre besten Sterne pro Schwierigkeit."],
        ["Kann ich Tower Defense mit einem Freund spielen?", "Ja. Wähle Gemeinsam verteidigen auf der Startkarte und schick den Link. Ihr baut auf derselben Insel mit gemeinsamem Gold, und jeder von euch kann die nächste Welle schicken."],
        ["Sind alle Karten gleich?", "Nein. Die zwölf Karten liegen in drei Welten zu je vier. In den Grünen Wiesen reichen Türme auf Hügeln 20 % weiter; auf den vereisten Wegen des Frostpasses laufen Skelette 8 % schneller, dafür startest du mit mehr Gold; im Herbsthochland reichen Türme auf Hügeln 40 % weiter, die Anhöhen sind also viel wert."],
      ],
    },
    dirtflip: {
      intro:
        "Spiel Dirt Flip, ein kostenloses Motorrad-Spiel in 3D. Fahr ein Crossmotorrad über eine Strecke aus Holzrampen, Lücken, Kisten, Baumstämmen und Fässern vom Start bis zum Zielbogen. Lehn dich nach hinten und vorn, um auf beiden Rädern zu landen, schlag Saltos in der Luft, um Zeit von deiner Uhr abzuziehen, und hol bis zu drei Sterne auf jedem der 20 Level in zwei Welten: Kiefernkamm in der Morgensonne und Goldene Stunde im Sonnenuntergang. Jeden Tag gibt es eine neue Strecke des Tages und ein Duell gegen einen Freund auf demselben Level.",
      howTo: [
        "Halt Gas, um zu fahren: die korallrote GAS-Taste am Handy, ↑ oder W auf der Tastatur. Bremsen mit der anderen Taste, ↓ oder S.",
        "Nach hinten lehnen mit ← oder A (die ‹ ›-Tasten links am Handy), nach vorn mit → oder D. In der Luft dreht sich das ganze Motorrad; am Boden lehnst du dich mit Gas nach hinten für einen Wheelie und hüpfst über Stämme und Kisten.",
        "Lande mit beiden Rädern auf der Erde oder einer Rampe. Trifft der Kopf oder Rücken des Fahrers etwas, ist es ein Sturz, und du startest an der letzten gelben Flagge neu.",
        "Jede volle Drehung in der Luft mit sauberer Landung zieht 1,5 Sekunden von deiner Zeit ab. Fahr durch den Zielbogen, um das Level zu beenden.",
        "Sei schnell für Sterne: Die Zielkarte zeigt die Zeiten für drei und zwei Sterne. Ein geschafftes Level öffnet das nächste.",
      ],
      tips: [
        "Bleib auf den Rampen am Gas: Ein langsamer Absprung landet zu kurz und im Graben.",
        "Pass dich dem Winkel der Landerampe an: Bei einer abfallenden Rampe die Nase leicht senken.",
        "Saltos nur auf den großen Sprüngen: Eine Drehung braucht fast eine Sekunde in der Luft.",
        "Brems vor den Kisten, wenn du zu schnell bist, fahr das Brett hoch und lass dich mit etwas Rücklage hinunter.",
        "Kommst du nicht weiter? Tipp auf Hops: Sein Geist fährt neben dir und zeigt, wann er sich lehnt (die Fahrt zählt dann als Übung).",
      ],
      faq: [
        ["Ist Dirt Flip kostenlos?", "Ja. Es läuft im Browser auf Handy, Tablet und Computer, ohne Download, ohne Anmeldung und ohne Käufe."],
        ["Wie macht man einen Salto?", "Halte in der Luft nach hinten (oder vorn) lehnen. Das Motorrad dreht sich, solange du hältst; lass kurz vor der Landung los, damit die Räder zuerst aufsetzen."],
        ["Was passiert bei einem Sturz?", "Der Fahrer fällt, und nach einer Sekunde geht es an der letzten Flagge weiter. Die Uhr läuft weiter: Ein Sturz kostet Zeit, nie das Level."],
        ["Kann ich am Handy spielen?", "Ja. Halte das Handy quer: Gas und Bremse liegen unter dem rechten Daumen, die beiden Lehn-Tasten unter dem linken."],
        ["Kann ich gegen einen Freund fahren?", "Ja. Wähl auf der Startkarte Duell und schick den Link. Ihr fahrt dasselbe Level gleichzeitig, wer zuerst im Ziel ist, gewinnt."],
        ["Was ist die Strecke des Tages?", "Ein Level pro Tag, für alle gleich, mit nur einem Versuch. Deine Zeit kommt in die Tageswertung."],
      ],
    },
    goose: {
      intro:
        "Spiel das Gänsespiel kostenlos online in 3D. Dreiundsechzig Felder winden sich auf einer Insel einen Hügel hinauf bis zur Burg. Würfle mit zwei Würfeln, lauf den Weg hinauf und renn gegen Hops und seine Freunde bis Feld 63. Gänse fliegen dich weiter, Brücke, Wirtshaus, Brunnen, Labyrinth, Turm und Sturm ändern deinen Weg. Gegen 1 bis 3 Gegner, zu zweit bis viert an einem Gerät oder online mit einem Link.",
      howTo: [
        "Tippe auf Würfeln. Die Würfel fallen auf den Weg, und deine Figur läuft die Summe, Feld für Feld.",
        "Gänse stehen bei den Feldern 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 und 59: Landest du dort, fliegst du dieselbe Zahl noch einmal.",
        "Feld 6 ist die Brücke nach 12, Feld 19 das Wirtshaus (eine Runde aussetzen), Feld 31 der Brunnen: gefangen, bis jemand anders hineinfällt, oder drei Runden.",
        "Feld 42 ist das Labyrinth zurück auf 30, Feld 52 der Turm mit zwei Runden Pause, Feld 58 der Sturm zurück auf 46.",
        "Landest du auf einer anderen Figur, geht sie dorthin zurück, wo du losgegangen bist. Wer Feld 63 erreicht oder überschreitet, gewinnt.",
      ],
      tips: [
        "Es gibt nichts zu entscheiden: Die Würfel bestimmen alles, fair für alle.",
        "Mit vielen Spielern ist der Brunnen halb so schlimm: Fällt jemand hinein, bist du frei.",
        "Am Ende zählt jeder Wurf: 63 erreichen oder überschreiten gewinnt, aber auf 58 wartet ein Sturm.",
        "Online spielen: Wähle Online, Mit Freund spielen und teile den Link. Bis zu vier Spieler.",
      ],
      faq: [
        ["Wie geht das Gänsespiel?", "Mit zwei Würfeln würfeln und die Summe laufen. Gänse lassen dich dieselbe Zahl weiterfliegen; Brücke, Wirtshaus, Brunnen, Labyrinth, Turm und Sturm ändern den Weg. Wer zuerst Feld 63 erreicht, gewinnt."],
        ["Kann man online mit Freunden spielen?", "Ja: Online wählen, Mit Freund spielen und den Link schicken. 2 bis 4 Spieler."],
      ],
    },
    isolation: {
      intro:
        "Spiel Isolation kostenlos online, das Brettspiel, das man in der Türkei als Abluka kennt. Jeder Zug hat zwei Schritte: Zieh deine Figur ein Feld in eine der acht Richtungen und sperre dann ein leeres Feld für den Rest des Spiels. Das Brett wird mit jedem Zug kleiner, und wer am Zug nicht mehr ziehen kann, verliert. Spiel gegen Hops auf Leicht, Normal oder Schwer, zu zweit am selben Bildschirm oder online per Link. Ein Match geht über einen Satz oder Best of 3 oder 5.",
      howTo: [
        "Das Brett hat 7 × 7 weiße Fliesen in einer Steinschale. Deine sonnenblumengelbe Figur startet in der Mitte der unteren Reihe, die petrolgrüne in der Mitte der oberen.",
        "Wenn du dran bist, tippe auf einen der dunklen Punkte, um deine Figur ein Feld zu ziehen: waagerecht, senkrecht oder diagonal auf ein freies Feld ohne die andere Figur.",
        "Tippe dann auf ein beliebiges leeres Feld, um es zu sperren. Die Fliese fällt weg, ein dunkles Loch bleibt, und niemand kann es mehr betreten.",
        "Hat der Spieler am Zug kein freies Feld mehr neben seiner Figur, ist er eingesperrt und verliert den Satz. Gewinne genug Sätze für das Match.",
      ],
      tips: [
        "Bleib am Anfang nah an der Mitte. Im offenen Feld hast du bis zu acht Auswege, am Rand fünf, in einer Ecke nur drei.",
        "Sperre dort, wo es wehtut: Das beste Feld liegt meist direkt neben der anderen Figur, eines, das sie zur Flucht bräuchte.",
        "Zähl für beide Seiten. Schau vor dem Zug, wie viele Auswege dir bleiben und wie viele dein Gegner nach deiner Sperre noch hat.",
        "Achte auf Mauern. Wenn die Löcher das Brett in zwei Teile trennen, gewinnt meist, wer im größeren Teil steht.",
      ],
      faq: [
        ["Was ist Abluka?", "Abluka ist der türkische Name dieses Spiels, jahrelang als Holzbrettspiel verkauft: zwei Figuren auf einem kleinen Brett, ein Schritt und eine Sperre pro Zug, bis einer umzingelt ist. Bekannt ist es auch als Isolation."],
        ["Ziehen die Figuren wie eine Dame?", "Nein. Hier zieht jede Figur pro Zug genau ein Feld in eine der acht Richtungen, wie bei Abluka."],
        ["Kann es unentschieden enden?", "Nein. Jeder Zug nimmt ein Feld weg, also ist am Ende immer jemand eingesperrt. Sperrt ein Zug beide Figuren ein, gewinnt, wer ihn gemacht hat."],
        ["Wie stark ist Hops?", "Auf Leicht zieht und sperrt er ohne viel Plan, auf Normal schaut er einen Zug voraus, auf Schwer rechnet er mehrere Züge. Tippe auf Zeig's mir für seinen besten Zug; das Spiel zählt dann als Übung."],
        ["Kann ich online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, und schick den Link. Schnelles Spiel findet jemanden, der gerade sucht. Deine Figur steht auf deinem Bildschirm immer unten."],
      ],
    },
    reversi: {
      intro:
        "Spiele Reversi kostenlos online gegen Hops, die Schildkröte, oder gegen einen Freund am selben Bildschirm. Setze deine schwarzen Steine so, dass du Hops' weiße einschließt, dreh sie auf deine Seite und hab am Ende die meisten Steine auf dem Brett. Leicht, Mittel und Schwer, dazu ein Zeig's-mir-Knopf, der einen guten Zug zeigt und erklärt, warum. Reversi kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Das Brett ist grüner Filz mit 8×8 Feldern und beginnt mit vier Steinen in der Mitte, zwei von jeder Farbe. Du spielst Schwarz und fängst an; Hops spielt Weiß.",
        "Tippe auf einen der Punkte, um einen Stein zu setzen. Die Punkte zeigen alle erlaubten Züge: Jeder Zug muss mindestens eine Reihe von Hops' Steinen zwischen deinem neuen und einem deiner vorhandenen Steine einschließen, waagerecht, senkrecht oder diagonal.",
        "Alle eingeschlossenen Steine drehen sich auf deine Farbe, in allen Richtungen gleichzeitig. Ein Zug kann mehrere Reihen umdrehen.",
        "Hast du keinen erlaubten Zug, musst du passen und Hops ist nochmal dran. Das Spiel endet, wenn keiner mehr ziehen kann, meistens wenn das Brett voll ist.",
        "Wer am Ende die meisten Steine hat, gewinnt. Wähle Leicht, Mittel oder Schwer oder 2 Spieler an einem Gerät, und tippe auf Zeig's mir, wann immer du einen Tipp willst.",
      ],
      tips: [
        "Nimm die Ecken. Ein Stein in der Ecke kann nie mehr umgedreht werden und hilft dir, die Ränder daneben zu halten.",
        "Meide die Felder direkt neben einer leeren Ecke, vor allem das diagonale. Wer dort setzt, schenkt dem Gegner meistens die Ecke.",
        "Dreh am Anfang nicht so viele Steine wie möglich um. Weniger Steine heißt oft weniger Züge für den Gegner, und wem die guten Züge ausgehen, der verliert.",
        "Zähl vor deinem Zug die Antworten des Gegners: Ein Zug, der ihm nur eine oder zwei Möglichkeiten lässt, ist meistens stark.",
        "Vorsicht am Rand. Ein sicherer Randstein ist gut, aber ein Randstein, der von beiden Seiten eingeschlossen werden kann, ist ein Geschenk.",
        "Um online mit einem Freund zu spielen, öffne den Tab Online, wähle Mit Freund spielen und schick den Link. Das Spiel startet, sobald er ihn öffnet, und für jeden Zug hast du 45 Sekunden. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin.",
      ],
      faq: [
        ["Wie lauten die Reversi-Regeln?", "Zwei Spieler setzen abwechselnd Steine auf ein 8×8-Brett, das mit vier Steinen in der Mitte beginnt. Jeder Zug muss mindestens eine gerade Reihe gegnerischer Steine zwischen dem neuen und einem eigenen Stein einschließen; die eingeschlossenen Steine wechseln auf deine Farbe. Kannst du nicht ziehen, passt du, und wenn keiner mehr ziehen kann, gewinnt, wer mehr Steine hat."],
        ["Wie gewinnt man bei Reversi?", "Sichere dir die Ecken, halte dich von Feldern neben leeren Ecken fern und lass dem Gegner möglichst wenige gute Züge. Viele Steine in der Mitte des Spiels zählen viel weniger als die Ecken und die letzten guten Züge."],
        ["Ist Reversi dasselbe wie Othello?", "Othello ist eine eingetragene Marke für dasselbe Spiel. Hier gelten die Standardregeln: dasselbe 8×8-Brett, dieselbe Startaufstellung mit vier Steinen und dieselbe Umdreh-Regel."],
        ["Was passiert, wenn man bei Reversi nicht ziehen kann?", "Du passt und dein Gegner ist nochmal dran. Kann keiner von beiden ziehen, endet das Spiel und die Steine werden gezählt."],
        ["Wie stark ist Hops?", "Auf Leicht macht er viele Fehler und verschenkt oft Ecken, auf Mittel denkt er zwei Züge voraus und auf Schwer fünf, die letzten zehn Felder spielt er perfekt."],
        ["Ist Reversi kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Kann ich Reversi online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    chess: {
      intro:
        "Schach kostenlos online spielen, gegen Hops in drei Spielstärken oder gegen einen Freund am selben Bildschirm. Mit allen Regeln, inklusive Rochade, en passant und Bauernumwandlung. Schach kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Du spielst Weiß und hast den ersten Zug. Tippe eine Figur an, um ihre erlaubten Züge zu sehen, und dann ein markiertes Feld, oder ziehe die Figur einfach.",
        "Jede Figur zieht auf ihre eigene Art: Bauern nach vorn, Springer im L, Läufer diagonal, Türme gerade, die Dame in jede Richtung und der König ein Feld weit.",
        "Setz den gegnerischen König so Schach, dass er nicht mehr entkommen kann (Schachmatt), um zu gewinnen.",
        "Unentschieden endet die Partie durch Patt, dreifache Stellungswiederholung, die 50-Züge-Regel oder zu wenig Material zum Mattsetzen.",
        "Erreicht ein Bauer die gegnerische Grundreihe, wählst du, in welche Figur er umgewandelt wird. Rückgängig gibt es bei Leicht und Mittel.",
      ],
      tips: [
        "Kontrolliere mit deinen Bauern das Zentrum und entwickle Springer und Läufer früh.",
        "Rochiere in den ersten zehn Zügen, damit dein König in Sicherheit ist.",
        "Frag dich vor jedem Zug, was der letzte Zug deines Gegners droht.",
        "Zieh in der Eröffnung nicht ohne guten Grund zweimal mit derselben Figur.",
        "Tippe nach der Partie auf Partieanalyse: Hops bewertet jeden Zug von Bester bis Patzer, zeigt die Genauigkeit beider Seiten und zeichnet einen besseren Zug als Pfeil ein.",
        "Um online mit einem Freund zu spielen, öffne den Tab Online, wähle Mit Freund spielen und schick den Link. Das Spiel startet, sobald er ihn öffnet. Vorher wählst du die Bedenkzeit: 1, 3 + 2, 5, 10, 10 + 5 oder 30 Minuten, und dein Freund sieht sie vor dem ersten Zug. Die Farben wechseln jede Partie; im schnellen Spiel hat jeder 10 Minuten plus 5 Sekunden pro Zug. Du kannst Remis anbieten oder aufgeben. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin.",
      ],
      faq: [
        ["Kann ich Schach gegen den Computer spielen?", "Ja. Hops spielt auf Leicht, Mittel und Schwer. Auf Schwer rechnet Hops tiefer, und Züge lassen sich nicht rückgängig machen."],
        ["Können zwei Personen an einem Gerät spielen?", "Ja. Wähle 2 Spieler, dann teilt ihr euch das Brett auf einem Bildschirm. Vor dem ersten Zug könnt ihr über die Uhr-Taste eine Bedenkzeit wählen (3 + 2, 5 oder 10 Minuten)."],
        ["Ist dieses Schachspiel kostenlos?", "Ja. Du spielst kostenlos im Browser, ohne Download und ohne Konto."],
        ["Kann ich Schach online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    checkers: {
      intro:
        "Spiele Dame online kostenlos gegen Hops, die Schildkröte, in drei Stufen oder gegen einen Freund am selben Bildschirm. Gespielt wird die klassische 8×8-Dame nach englischen Regeln (amerikanische Dame): Schlagpflicht, Mehrfachsprünge und gekrönte Damen. Dame kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Du spielst die schwarzen Steine unten und fängst an; Hops spielt die elfenbeinfarbenen. Die Steine stehen nur auf den dunkelroten Feldern.",
        "Tippe einen Stein an und dann ein leuchtendes Feld, oder ziehe ihn einfach. Ein normaler Stein zieht ein Feld schräg nach vorn.",
        "Spring schräg über einen gegnerischen Stein auf das leere Feld dahinter, um ihn zu schlagen. Wenn du schlagen kannst, musst du, und du springst weiter, solange es geht. Steine, die schlagen müssen, bekommen einen gestrichelten orangen Ring.",
        "Erreicht ein Stein die letzte Reihe, wird er zur Dame. Damen ziehen und schlagen schräg vorwärts und rückwärts, jeweils ein Feld.",
        "Hinweis: In Deutschland spielt man oft mit fliegender Dame und Steinen, die rückwärts schlagen dürfen. Hier gelten die klassischen 8×8-Regeln: Steine schlagen nur vorwärts, die Dame zieht ein Feld.",
        "Gewonnen hat, wer alle gegnerischen Steine schlägt oder den Gegner zugunfähig macht. 40 Züge pro Seite ohne Schlagen oder dreimal dieselbe Stellung ist Remis.",
      ],
      tips: [
        "Halte deine hintere Reihe so lange wie möglich besetzt: Dann kann Hops keine Dame bekommen.",
        "Steine am Rand können nicht geschlagen werden, sie sind sichere Trittsteine.",
        "Prüfe vor jedem Zug, ob dein Stein danach schräg vor einem gegnerischen Stein mit leerem Feld dahinter steht.",
        "Nutze die Schlagpflicht: Biete einen Stein an, damit Hops schlagen muss, und bereite dir einen Doppelsprung vor.",
        "Wenn du vorn liegst, tausche Stein gegen Stein: Mit weniger Steinen zählt dein Vorsprung mehr.",
        "Nicht weiter? Tippe auf Zeig's mir, dann markiert Hops einen guten Zug und erklärt ihn.",
        "Um online mit einem Freund zu spielen, öffne den Tab Online, wähle Mit Freund spielen und schick den Link. Das Spiel startet, sobald er ihn öffnet, und für jeden Zug hast du 45 Sekunden. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin.",
      ],
      faq: [
        ["Wie funktioniert Dame?", "Hier beginnt jeder mit 12 Steinen auf den dunklen Feldern eines 8×8-Bretts. Steine ziehen schräg nach vorn und schlagen, indem sie über einen gegnerischen Stein springen. Schlagen ist Pflicht, Mehrfachsprünge sind erlaubt, und ein Stein auf der letzten Reihe wird zur Dame, die auch rückwärts zieht. Wer keine Steine oder Züge mehr hat, verliert."],
        ["Herrscht bei Dame Schlagpflicht?", "Ja. Wenn du schlagen kannst, musst du. Gibt es mehrere Möglichkeiten, darfst du wählen, aber du musst alle Sprünge der Kette ausführen."],
        ["Was ist anders als bei der deutschen oder internationalen Dame?", "Hier gelten die englischen 8×8-Regeln: Steine schlagen nur vorwärts, die Dame zieht nur ein Feld weit, und man muss nicht den längsten Schlag wählen. Internationale Dame wird auf 10×10 Feldern mit fliegenden Damen gespielt."],
        ["Wie gewinnt man bei Dame?", "Schlage alle gegnerischen Steine oder blockiere sie. Schütze deine hintere Reihe, vermeide Lücken für Doppelsprünge und versuche früh eine Dame zu bekommen."],
        ["Kann ich Dame gegen den Computer spielen?", "Ja. Hops spielt auf Leicht, Mittel und Schwer. Leicht ist ideal zum Lernen, Schwer rechnet viele Züge voraus."],
        ["Können zwei Personen an einem Gerät spielen?", "Ja. Wähle 2 Spieler und spielt abwechselnd am selben Handy, Tablet oder Computer."],
        ["Ist das Spiel kostenlos?", "Ja. Kostenlos im Browser, ohne Download und ohne Konto."],
        ["Kann ich Dame online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    jigsaw: {
      intro:
        "Puzzle kostenlos online spielen: echte Puzzleteile mit Nasen und Löchern, geschnitten aus 16 detailreich illustrierten Szenen: Füchse, Pandas, Papageitaucher, ein Korallenriff, ein Hafenstädtchen und mehr. Zieh die Teile aufs Brett, hör sie einrasten und wähle zwischen 12 und 63 Teilen. Ohne Download, gemacht fürs Handy.",
      howTo: [
        "Wähle einen Modus: Leicht hat 12 Teile, Mittel 35 und Schwer 63. Das Tagespuzzle hat für alle dasselbe Bild und denselben Schnitt.",
        "Die losen Teile liegen in der Ablage unter dem Brett (auf großen Bildschirmen daneben). Wisch die Ablage zur Seite, um mehr zu sehen.",
        "Zieh ein Teil aufs Brett. Ist es nah an seinem Platz, rastet es mit einem Klick ein und bleibt dort.",
        "Zwei lose Teile, die zusammengehören, verbinden sich, wenn du eines neben das andere legst, und bewegen sich dann gemeinsam.",
        "Nicht weiter? Vorlage zeigt das Bild blass auf dem Brett, Ränder zeigt nur die Teile mit gerader Kante, und Zeig's mir markiert ein Teil und seinen Platz.",
      ],
      tips: [
        "Fang mit den vier Ecken an, dann mit dem restlichen Rand: Teile mit einer geraden Seite gehören immer an den Rahmen.",
        "Sortiere nach Farben. Himmel gehört nach oben, Wasser und Gras nach unten.",
        "Bau an dem weiter, was schon liegt: Teile neben einem fertigen Bereich findest du am leichtesten.",
        "Achte auch auf die Form. Ein Teil mit Nasen auf beiden Seiten passt zwischen zwei Teile mit Löchern.",
        "Setz kleine Gruppen loser Teile neben dem Brett zusammen und leg dann die ganze Gruppe auf einmal an ihren Platz.",
      ],
      faq: [
        ["Sind die Puzzles kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
        ["Wie viele Teile hat ein Puzzle?", "Leicht hat 12 Teile, Mittel 35, Schwer 63 und das Tagespuzzle 30."],
        ["Kann ich das Bild aussuchen?", "Ja. In Leicht, Mittel und Schwer tippst du auf Bild und wählst eines der Seebilder. Beim Tagespuzzle ist das Bild vorgegeben."],
        ["Was ist die Vorlage?", "Eine blasse Kopie des fertigen Bildes auf dem Brett, damit du siehst, wohin jedes Teil gehört. In Leicht ist sie an, in Mittel und beim Tagespuzzle kannst du sie einschalten, in Schwer gibt es sie nicht."],
        ["Gibt es ein tägliches Puzzle?", "Ja. Jeden Tag gibt es ein neues Tagespuzzle: dasselbe Bild und derselbe Schnitt für alle, mit eigener Bestenliste."],
        ["Wie puzzelt man am Handy?", "Das Brett passt auf den Bildschirm und die Teile liegen in einer Ablage darunter. Wisch die Ablage zur Seite, um sie durchzusehen, und zieh ein Teil nach oben aufs Brett."],
      ],
    },
    ludo: {
      intro:
        "Spiele Ludo kostenlos online gegen Hops, die Schildkröte, und seine Freunde oder reich das Handy weiter für 2 bis 4 Spieler. Würfle, lass deine vier Figuren übers Brett ziehen und bring sie als Erster ins Ziel. Ludo kannst du auch online mit Freunden spielen, zu zweit bis zu viert: Schick einen Link, und deine Freunde sind vom Handy oder Computer aus dabei.",
      howTo: [
        "Wähle Leicht, Mittel oder Schwer für 1 bis 3 Computergegner oder Freunde für 2 bis 4 Leute an einem Gerät. Wähle die Spielerzahl und tippe auf Los.",
        "Tippe auf den Würfel, um zu würfeln. Mit einer 6 kommt eine Figur aus deinem Haus auf ihr Startfeld.",
        "Tippe auf eine leuchtende Figur, um sie um die gewürfelte Zahl zu ziehen. Gibt es nur einen möglichen Zug, zieht sie von selbst.",
        "Eine 6 darf nochmal würfeln, aber drei 6er hintereinander kosten den Zug. Landest du auf einer fremden Figur, muss sie zurück in ihr Haus. Sterne und Startfelder sind sicher.",
        "Lauf einmal ums Brett und dann in deine farbige Zielgerade. Ins Ziel kommst du nur mit der genauen Zahl. Wer zuerst alle vier Figuren im Ziel hat, gewinnt.",
      ],
      tips: [
        "Nutze 6er, um früh neue Figuren rauszubringen: mehr Figuren im Spiel heißt mehr Auswahl bei jedem Wurf.",
        "Bleib nicht ein bis sechs Felder vor einem Gegner stehen: genau dort kann er dich schlagen. Sterne und Startfelder sind sicher.",
        "Eine Figur zu schlagen, die schon weit gekommen ist, wirft den Gegner am meisten zurück.",
        "In deiner Zielgeraden kann dich niemand mehr schlagen. Bring gefährdete Figuren in Sicherheit und lass sichere warten.",
        "Schalte „Zeig's mir“ ein: Hops zeigt dir in jedem Zug einen guten Zug und erklärt warum.",
        "Um online mit Freunden zu spielen, öffne den Tab Online, wähle Mit Freund spielen, dann 2, 3 oder 4 Spieler, und schick den Link. Sobald ein Freund da ist, kannst du auf Jetzt mit Hops starten tippen, und Hops setzt sich auf die freien Plätze. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin. Für jeden Zug hast du 20 Sekunden.",
      ],
      faq: [
        ["Wie kommt man bei Ludo raus?", "Du brauchst eine 6. Die Figur zieht auf dein Startfeld, und weil du eine 6 hast, darfst du nochmal würfeln."],
        ["Was passiert bei drei Sechsen hintereinander?", "Dein Zug ist sofort vorbei und die dritte 6 wird nicht gezogen. Der nächste Spieler ist dran."],
        ["Kann man auf einem Stern geschlagen werden?", "Nein. Sterne und farbige Startfelder sind sicher: dort wird niemand geschlagen, und verschiedene Farben dürfen sie teilen."],
        ["Braucht man die genaue Zahl fürs Ziel?", "Ja. Eine Figur kommt nur mit der genauen Zahl ins Ziel. Ist der Wurf zu hoch, zieh eine andere Figur."],
        ["Wie viele können mitspielen?", "Zwei bis vier. Gegen 1, 2 oder 3 Computergegner (Hops, Pip die Ente und Shelly die Schnecke) oder wähle Freunde und gebt das Gerät reihum weiter."],
        ["Wie stark sind die Computergegner?", "Leicht zieht fast zufällig, Mittel spielt vernünftig mit gelegentlichen Patzern, und Schwer sucht immer nach Schlagmöglichkeiten, sicheren Feldern und dem schnellsten Weg ins Ziel."],
        ["Ist Ludo kostenlos?", "Ja. Spiele kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto. Verlässt du das Spiel, wird es gespeichert."],
        ["Kann ich Ludo online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. An einem Tisch haben bis zu vier Leute Platz. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    dominoes: {
      intro:
        "Spiele Domino online kostenlos gegen Hops, die Schildkröte. Klassisches Domino mit Ziehen und Doppel-Sechs-Set: Leg passend an, werde deine Steine vor ihm los und erreiche 100 Punkte, auf Leicht, Mittel oder Schwer. Lieber ohne Ziehen? Wechsle zum Block-Domino. Für das Handy gemacht, ohne Download. Domino kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Du und Hops bekommt je 7 Steine aus einem Doppel-Sechs-Set mit 28 Steinen. Der Rest liegt verdeckt im Talon.",
        "Wer den höchsten Pasch hat (6-6, dann 5-5…), legt ihn zuerst. Hat keiner einen Pasch, beginnt der schwerste Stein.",
        "Wenn du dran bist, leg einen Stein, dessen Zahl zu einem der beiden offenen Enden passt. Spielbare Steine heben sich: Tippe einen an oder zieh ihn an ein Ende. Passt er an beide Enden, tippe das gewünschte Ende an.",
        "Nichts passt? Tippe auf den Talon und zieh, bis ein Stein passt. Ist der Talon leer, musst du passen. Bei Block-Regeln wird nicht gezogen: Du passt einfach.",
        "Werde alle Steine los, um die Runde zu gewinnen und die Augen auf Hops' Hand zu bekommen. Kann keiner mehr legen, ist das Spiel blockiert und die leichtere Hand gewinnt. Wer zuerst 100 Punkte hat (50 auf Leicht), gewinnt das Match.",
      ],
      tips: [
        "Werd schwere Steine wie 6-6 und 6-5 früh los: Macht Hops zuerst Domino, zählt jedes Auge auf deiner Hand für ihn.",
        "Leg auch Pasch-Steine früh: Ein Pasch passt nur zu einer Zahl und bleibt am ehesten liegen.",
        "Behalte verschiedene Zahlen auf der Hand, damit du auf jedes Ende antworten kannst.",
        "Hast du mehrere Steine mit derselben Zahl, mach diese Zahl zu einem offenen Ende: Dann kannst du immer wieder anlegen.",
        "Achte darauf, wann Hops zieht oder passt: Er hat dann keine der Zahlen an den Enden. Lass diese Zahlen offen, damit er wieder ziehen muss.",
        "Festgefahren? Tippe auf Zeig's mir: Hops markiert einen guten Stein und erklärt, warum.",
        "Um online mit einem Freund zu spielen, öffne den Tab Online, wähle Mit Freund spielen und schick den Link. Das Spiel startet, sobald er ihn öffnet, und für jeden Zug hast du 45 Sekunden. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin.",
      ],
      faq: [
        ["Wie spielt man Domino?", "Jeder Spieler nimmt 7 Steine. Der höchste Pasch beginnt, dann legt jeder reihum einen Stein an, dessen Zahl zu einem offenen Ende passt. Wer nicht legen kann, zieht aus dem Talon (oder passt, wenn er leer ist). Wer zuerst alle Steine los ist, gewinnt die Runde und bekommt die Augen auf der Hand des Gegners."],
        ["Wie zählt man beim Domino die Punkte?", "In diesem Spiel mit Ziehen bekommt der Rundensieger alle Augen, die der andere noch auf der Hand hat. Ist das Spiel blockiert, gewinnt, wer weniger Augen hat, und bekommt die des anderen. Gespielt wird bis 100 Punkte, auf Leicht bis 50."],
        ["Was passiert, wenn keiner mehr legen kann?", "Das Spiel ist blockiert. Beide Hände werden gezählt, und wer weniger Augen hat, gewinnt die Runde. Bei Gleichstand bekommt keiner Punkte."],
        ["Was ist der Unterschied zwischen Domino mit Ziehen und Block-Domino?", "Beim Spiel mit Ziehen nimmst du Steine aus dem Talon, wenn du nicht legen kannst. Beim Block-Domino gibt es nichts zu ziehen, du passt einfach. Dadurch wird es noch wichtiger, dem Gegner die Enden zu verbauen."],
        ["Wie viele Steine hat ein Domino-Spiel?", "Ein Doppel-Sechs-Set hat 28 Steine: Jedes Zahlenpaar von 0 bis 6 kommt genau einmal vor, auch die sieben Pasch-Steine von 0-0 bis 6-6. Zusammen sind das 168 Augen."],
        ["Was ist die beste Domino-Strategie?", "Schwere Steine und Pasch-Steine früh legen, verschiedene Zahlen behalten, auf die Zahl hinspielen, von der du am meisten hast, und dir merken, bei welchen Zahlen der Gegner ziehen oder passen musste."],
        ["Ist dieses Domino kostenlos?", "Ja. Spiele kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Kann ich Domino online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    spacerocks: {
      intro:
        "Weltraumfelsen ist ein kostenloses Raumschiff-Spiel: Flieg ein leuchtendes Neon-Raumschiff durch den Sternenhimmel im tiefen Weltraum und zerschlage die Felsen, bevor sie dich treffen. Große Felsen zerbrechen in mittlere, mittlere in kleine, und Untertassen kommen vorbei und schießen zurück. Spiel am Handy oder Computer, versuch die Tageswelle oder tritt online gegen einen Freund an.",
      howTo: [
        "Mit den Pfeiltasten links und rechts (oder A und D) drehen, mit Pfeil nach oben (oder W) fliegen und mit der Leertaste schießen. Am Handy wählst du Zielen (tippe in den Himmel, wohin du schießen willst, und dein Schiff dreht sich und schießt von selbst) oder Tasten (Drehen und Fliegen links, Feuer rechts).",
        "Dein Schiff gleitet weiter, wenn du Fliegen loslässt, wie im Weltall. Zum Bremsen drehst du dich um und fliegst in die andere Richtung.",
        "Alles läuft über die Ränder: Fliegst du an einer Seite hinaus, kommst du auf der anderen wieder herein. Felsen und Schüsse auch.",
        "Große Felsen bringen 20 Punkte und zerbrechen in zwei, mittlere 50, kleine 100. Eine große Untertasse bringt 200, eine kleine 1.000 Punkte.",
        "Zerschlage alle Felsen, um die Welle zu schaffen; die nächste hat mehr und schnellere Felsen. Alle 10.000 Punkte (auf Leicht alle 5.000) gibt es ein Extraschiff. Wird dein letztes Schiff getroffen, ist das Spiel vorbei.",
      ],
      tips: [
        "Bleib nahe der Mitte und lass die Felsen zu dir kommen: Die meisten Schiffe gehen verloren, wenn man schnell in eine Felsengruppe fliegt.",
        "Zerschlage große Felsen einzeln. Wer alles auf einmal zerschießt, füllt den Himmel mit schnellen kleinen Stücken.",
        "Schieß Untertassen ab, sobald sie auftauchen. Sie schießen zurück, und die kleine zielt auf dich.",
        "Deine Schüsse laufen auch über die Ränder, du kannst also einen Felsen auf der anderen Seite des Himmels treffen.",
        "Kommst du nicht weiter? Tippe auf Zeig's mir: Hops kreist den Felsen ein, auf den du achten musst, und zeichnet eine gepunktete Linie dorthin, wo dein Schuss hin soll. Spiele mit Hilfe sind Training und zählen nicht als Rekord.",
        "Für ein Online-Duell öffnest du den Tab Wettlauf. Ihr bekommt 3 Minuten lang dieselben Felsen, und die höchste Punktzahl gewinnt.",
      ],
      faq: [
        ["Wie spielt man das Raumschiff-Spiel am Handy?", "Wähle unter dem Himmel Zielen oder Tasten. Bei Zielen tippst du dorthin, wohin du schießen willst, und das Schiff dreht sich und schießt von selbst; halte Fliegen zum Bewegen. Bei Tasten hast du links Drehen und Fliegen und rechts Feuer."],
        ["Ist Weltraumfelsen kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Ist das der originale Arcade-Klassiker?", "Nein. Weltraumfelsen ist ein eigenes GameLake-Spiel im Stil des Arcade-Klassikers Asteroids von 1979, mit ähnlichen Regeln: Trägheit, Ränder, die ineinander übergehen, zerbrechende Felsen, Untertassen und Extraschiffe."],
        ["Wie viele Punkte bringt jeder Felsen?", "Große 20, mittlere 50 und kleine 100. Untertassen bringen 200 (groß) oder 1.000 (klein)."],
        ["Was ist bei Leicht, Mittel und Schwer anders?", "Leicht hat 5 Schiffe, langsamere Felsen, sanfte Untertassen und eine kleinere Trefferzone. Mittel spielt sich wie in der Spielhalle. Schwer beginnt mit mehr und schnelleren Felsen und treffsicheren kleinen Untertassen ab Welle 2."],
        ["Was ist die Tageswelle?", "Jeden Tag spielen alle dasselbe Spiel auf Mittel, mit denselben Felsen in jeder Welle. Spiel sie, um deine Tagesserie zu halten und Punkte zu vergleichen."],
      ],
    },
    minigolf: {
      intro:
        "Spiel Minigolf kostenlos online in 3D auf vier Plätzen mit je 9 Bahnen: die Gartenrasen und Heckenlabyrinthe vom Heckenpark, die Labyrinthe von Neonstadt über einer Stadt bei Nacht, die Rätsel aus rotem Fels der Canyon-Tafelberge und die Schneefelder von Frostgipfel. Finde den Weg durch die Labyrinthe, roll die Stufen hinunter, pass den richtigen Moment bei Windmühlen, Rasenmähern, Laserbalken, Schneebällen und laufenden Schneemännern ab und schnapp dir Gegenstände aus den ?-Kisten. Das Tagesspiel sind sechs Bahnen, für alle gleich. Spiel online mit bis zu 8 Freunden auf derselben Bahn oder eine Party gegen Hops. Ohne Download, gemacht fürs Handy.",
      howTo: [
        "Zieh von deinem Ball nach hinten, wie bei einer Schleuder: Je weiter du ziehst, desto fester der Putt. Lass los zum Putten. Am Computer zielst du mit den Pfeiltasten und stellst die Stärke ein, die Leertaste puttet.",
        "Zieh irgendwo anders, um die Kamera zu drehen, und zoome mit zwei Fingern oder dem Mausrad. 🔭 schaut voraus zur nächsten Bahn, ⟲ holt die Kamera zurück zu deinem Ball. Jede Bahn beginnt mit einem Blick über die ganze Bahn, damit du deine Linie planen kannst.",
        "Bring den Ball mit so wenigen Schlägen wie möglich ins Loch. Jede Bahn hat ein Par, die Schläge, die ein guter Spieler braucht; die 9 Bahnen vom Heckenpark haben Par 29. Bleib auf oder unter Par für drei Sterne.",
        "Eine Lücke in der Kante einer Stufe lässt den Ball ohne Strafe auf die Ebene darunter rollen. Schlaglöcher kosten einen Schlag und legen den Ball dorthin zurück, wo du geschlagen hast. Blumenbeete, Sand und Schneewehen bremsen ihn stark, auf Eis rutscht er, Turbofelder schieben ihn, Bumper stoßen ihn ab, und Drehbalken, Windmühlen und alles, was sich bewegt, bringen ihn von seiner Linie ab. Auf Leicht und Mittel wird der Ball nach 8 Schlägen aufgenommen, auf Schwer nach 6.",
        "Roll durch eine ?-Kiste, um einen Gegenstand zu gewinnen (deine Tasche fasst drei): Der Geisterball rollt durch Bumper, Windmühlen und bewegliche Hindernisse, das Magnetloch zieht den Ball von weiter her an, der Klebeball bleibt früher liegen und der Mulligan wiederholt deinen letzten Putt. Tipp auf einen Gegenstand, um ihn für den nächsten Putt einzuschalten.",
      ],
      tips: [
        "Erst das Tempo. Ein langsam rollender Ball fällt hinein, ein schneller erwischt den Lochrand und rollt vorbei. Ziel darauf, knapp hinter dem Loch liegen zu bleiben.",
        "Nutz die Banden. Der Ball prallt ungefähr im selben Winkel ab, in dem er ankommt, so kannst du ihn um Kurven und an Hindernissen vorbei spielen.",
        "Such vor dem Putt die Lücken in den Kanten. Eine Ebene tiefer zu fallen ist oft die Abkürzung, aber überleg, wo der Ball landet und hinrollt.",
        "Schau einer Windmühle eine Runde zu und putte dann so, dass der Ball die Lücke erreicht, während die Flügel oben sind. Er braucht einen Moment bis dorthin, also putte kurz bevor die Lücke aufgeht.",
        "Heb dir den Geisterball für Mühlentor und Mäherbahn auf und den Klebeball für vereiste Bahnen, auf denen der Ball sonst vorbeirutscht. Behalt einen Mulligan für den Putt, der in einem Schlagloch endet.",
        "Du kommst nicht weiter? Drück auf Zeig's mir: Hops plant einen Putt mit der echten Physik, zeichnet die Linie auf den Platz und erklärt sie. Tippe auf Hops' Schlag nehmen, um ihn zu spielen. Eine Runde, in der Zeig's mir geholfen hat, zählt als Training.",
      ],
      faq: [
        ["Wie spielt man Minigolf?", "Schlag den Ball mit so wenigen Schlägen wie möglich vom Abschlag ins Loch und spiel ihn dort weiter, wo er liegen bleibt. Jede Bahn hat ein Par, das Ergebnis, das ein guter Spieler schaffen sollte. Nach allen Bahnen gewinnt die niedrigste Summe."],
        ["Was bedeutet Par beim Minigolf?", "Par ist die Zahl der Schläge, die ein guter Spieler für eine Bahn brauchen sollte, beim Minigolf meist 2 bis 4. Einer unter Par ist ein Birdie, zwei unter ein Eagle, einer über ein Bogey. Im Heckenpark haben die 9 Bahnen Par 29."],
        ["Was passiert, wenn der Ball ins Wasser geht?", "Du bekommst einen Strafschlag und spielst noch einmal von der Stelle, an der du geschlagen hast. Ein Platscher kostet also zwei Schläge: den Putt und die Strafe."],
        ["Wofür sind die ?-Kisten?", "Roll durch eine, um einen Gegenstand zu gewinnen. Deine Tasche fasst drei: einen Geisterball (rollt einen Putt lang durch Bumper, Windmühlen und bewegliche Hindernisse), ein Magnetloch (das Loch zieht den Ball von weiter her an), einen Klebeball (er bleibt früher liegen) und einen Mulligan (wiederhol deinen letzten Putt)."],
        ["Kann ich mit Freunden Minigolf spielen?", "Ja. Wähl Online und teil den Link: bis zu 8 Spieler putten gleichzeitig dieselbe Bahn auf jedem Platz, mit einer Zeit pro Bahn, und Hops füllt freie Plätze. Die Bälle stoßen sich gegenseitig an, und die ?-Kisten geben auch Sabotage-Gegenstände: Frost, Windstoß, Nebel, Tausch, Matsch und Mini-Loch. Party gegen Hops ist dasselbe Spiel offline gegen drei Hops."],
        ["Was ist der Unterschied zwischen Leicht, Mittel und Schwer?", "Alle drei spielen alle 9 Bahnen. Leicht zeigt mit Punkten, wohin dein Ball rollt, Abpraller inklusive, und die Löcher ziehen den Ball von weiter her an. Mittel hat nur den Zielpfeil (grün sanft, gelb mittel, rot voll). Schwer hat einen schlichten weißen Pfeil, schnellere Windmühlen und bewegliche Hindernisse, und der Ball wird nach 6 statt 8 Schlägen aufgenommen."],
        ["Gibt es noch andere Minigolfplätze?", "Ja, vier Plätze mit je 9 Bahnen, wählbar auf der Bahnenkarte, die sich vor jeder Runde öffnet (und über den Knopf Menü): der Heckenpark, Gartenrasen mit Heckenlabyrinthen, Rasenmähern, Sprinklern, Windmühlen und Blumenbeeten; Neonstadt, Labyrinthe über einer Stadt bei Nacht mit drehenden Balken, gleitenden Laserbalken, Turbofeldern, Abstürzen und lila Glibber, der bremst; die Canyon-Tafelberge, Rätsel-Bahnen, die rote Tafelberge hinabführen, mit Abstürzen, Sprungschanzen, Schlaglöchern, Bretterbrücken, Drehbalken, Grubenloren und rollenden Felsen; und Frostgipfel, hügelige Winterbahnen, die verschneite Hänge hinauf- und hinunterführen, mit rollenden Schneebällen, laufenden Schneemännern, Bumpern, Eisflächen und Schneewehen. Jeder Platz hat seine eigene Runde und Bestwerte, und Online-Tische können jeden Platz wählen. Das Tagesspiel findet im Heckenpark statt."],
        ["Wie funktionieren die Schanzen und Abgründe auf den Canyon-Tafelbergen?", "Eine Sprungschanze lässt einen schnellen Ball über einen Abgrund oder eine Mauer fliegen; ein langsamer Ball rollt einfach drüber. Abgründe haben keine Bande: Ein Ball, der hineinrollt oder darin landet, stürzt ab, kostet einen Schlag und kommt wie beim Wasser dorthin zurück, wo du geschlagen hast. Nimm die Seilbrücken oder wag den Sprung."],
        ["Kann ich mir die großen Bahnen ganz ansehen?", "Ja. Zieh den Platz, um die Kamera zu drehen, zoom mit zwei Fingern oder dem Mausrad heraus, um die ganze Bahn zu sehen, und schieb mit zwei Fingern (oder zieh mit der rechten Maustaste oder mit Umschalt), um dich über den Platz zu bewegen. Der ⟲-Knopf holt die Kamera zurück zu deinem Ball."],
        ["Gibt es einen täglichen Minigolfplatz?", "Ja. Das Tagesspiel sind sechs Bahnen aus dem Heckenpark, an dem Tag für alle gleich, damit du deine Ergebnisse mit Freunden vergleichen kannst."],
        ["Ist dieses Minigolf kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    brickbreaker: {
      intro:
        "Spiel Brick Breaker kostenlos online: Schieb den Holztablett, lass den cremefarbenen Ball abprallen und knack jeden Stein in einem gemütlichen Eckcafé. Endlose Level auf Leicht, Mittel und Schwer mit einem Boss in jedem 10. Level, acht Extras, TNT-Kettenreaktionen, Combos bis ×5, jeden Tag ein neues Tageslevel und Online-Punkterennen mit Freunden. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Zieh irgendwo, um den Schläger nach links und rechts zu schieben. Am Handy kannst du auch den Daumen im Streifen unter dem Spielfeld bewegen, so verdeckt er nie den Ball. Am Computer bewegst du die Maus oder nimmst die Pfeiltasten oder A und D.",
        "Tippe, klick oder drück die Leertaste, um den Ball zu starten. Wo er den Schläger trifft, bestimmt den Winkel: Die Mitte schickt ihn gerade nach oben, die Enden zur Seite.",
        "Erfüll das Ziel des Levels: Feld leer räumen, Kätzchen befreien, Münzen sammeln, den Boss besiegen oder eine Punktzahl erreichen. Farbsteine brechen mit einem Treffer, Stahl mit zwei, Kristall mit drei. Mauern brechen nie: Ziel um sie herum.",
        "Fang die Kapseln, die aus geknackten Steinen fallen: Breiter Schläger, Drei Bälle, Langsamer Ball, Klebeschläger, Laser, Feuerball, Schild und Magnet. Weich den zwei schlechten aus: Schrumpfen und Schneller Ball.",
        "Fällt der Ball unten raus, verlierst du ein Leben: 5 pro Level auf Leicht, 3 auf Mittel und Schwer. Schaffst du ein Level, gibt es 1 bis 3 Sterne und das nächste geht auf. P oder Esc pausiert.",
      ],
      tips: [
        "Ziel mit den Enden des Schlägers. Triffst du den Ball nah am Rand, fliegt er steil zur Seite, so erreichst du die Ränder und die Lücken zwischen den Mauern.",
        "Bring den Ball über die Steine. Wenn er zwischen oberer Wand und der Rückseite der Reihen hin und her springt, knackt er viele von allein und baut eine große Combo auf.",
        "Die Combo wächst, solange der Ball Steine knackt, ohne den Schläger zu berühren: ×2 ab dem 4. Stein, ×3 ab dem 7., bis ×5. Lange Combos und übrige Leben bringen mehr Sterne.",
        "Triff TNT, wenn es neben harten Steinen oder weiterem TNT liegt: Eine Explosion kann eine ganze Kette auslösen.",
        "Jag nicht jeder Kapsel hinterher. Behalte zuerst den Ball im Blick, schnapp dir die guten, wenn der Ball weit oben ist, und lass Schrumpfen und Schneller Ball fallen.",
        "Jedes 10. Level ist ein Boss: ein großes Steinwesen, das oben hin und her gleitet und viele Treffer aushält. Weich aus, was er fallen lässt; mit Feuerball oder Laser ist der Kampf viel schneller vorbei.",
        "Am Lernen? Drück Zeig's mir: Hops zeigt, wo der Ball landet, wo du den Schläger hinstellst und welchen Stein er trifft.",
      ],
      faq: [
        ["Wie spielt man Brick Breaker?", "Schieb den Schläger unter den Ball, damit er nach oben zurückprallt, und knack Steine, bis du das Ziel des Levels erreichst. Wo der Ball auf dem Schläger landet, bestimmt seinen Winkel. Fällt er unten raus, verlierst du ein Leben."],
        ["Wie zielt man bei Brick Breaker?", "Mit der Stelle des Schlägers, auf der der Ball landet. Die Mitte schickt ihn fast gerade hoch; je näher am Ende, desto schräger fliegt er zu dieser Seite. Mit dem Klebeschläger hältst du den Ball fest und zielst, bevor du ihn wieder startest."],
        ["Was machen die Extras?", "Breiter Schläger macht den Schläger breiter, Drei Bälle gibt dir drei Bälle, Langsamer Ball bremst ihn, Klebeschläger hält ihn zum Zielen fest, Laser schießt auf die Steine darüber, Feuerball fliegt durch Steine hindurch, Schild legt eine Linie unter den Schläger, die einen Ball rettet, und Magnet zieht Kapseln zu dir. Schrumpfen und Schneller Ball sind schlecht: Weich ihnen aus."],
        ["Wie viele Level gibt es?", "Sie hören nie auf. Leicht, Mittel und Schwer beginnen mit 5 handgebauten Leveln, danach kommen immer neue, die nach und nach schwerer werden. Level 25 ist für alle gleich, jedes 10. Level ist ein Boss, und auf der Levelkarte spielst du jedes erreichte Level noch mal."],
        ["Ist Brick Breaker kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Gibt es ein tägliches Brick-Breaker-Level?", "Ja. Jeden Tag um Mitternacht kommt ein neues Tageslevel. Es ist für alle gleich, so kannst du deine Punkte mit Freunden und in der Bestenliste vergleichen."],
        ["Kann ich gegen Freunde spielen?", "Ja. Wähl Wettlauf, dann Mit Freund spielen, und schick den Link. Ihr bekommt zweieinhalb Minuten lang dieselben Level und dieselben Extras, und wer bei Zeitende die meisten Punkte hat, gewinnt."],
      ],
    },
    pinball: {
      intro:
        "Ein kostenloses Flipper-Spiel unter einem Sternenhimmel, gemacht für Handy und Computer. Schieß die Kugel in die Teleskop-Bahn und den linken Orbit, in die Kometenbucht und den Sternenstrudel, sperr drei Kugeln für Multiball ein, erfüll sechs Missionen und jag den Highscore. Drei Stufen, ein Tisch des Tages für alle und ein 3-Minuten-Punkterennen online.",
      howTo: [
        "Schieß die Kugel mit dem Abzug ab: auf dem Tisch nach unten ziehen und loslassen (oder Leertaste halten und loslassen). Je weiter du ziehst, desto fester.",
        "Tippe auf die linke oder rechte Tischhälfte, um diesen Flipper zu heben; halte den Finger, damit er oben bleibt. Auf der Tastatur: ← und → (oder Z und M).",
        "Punkte gibt es für Bumper, Ziele, Orbits und die Kometenbucht. Roll durch alle vier S-T-A-R-Bahnen oben, um den Multiplikator zu erhöhen, bis ×5.",
        "Wirf die drei Fallziele um, damit das Einsperren im Sternenstrudel aufleuchtet, und schieß dann eine Kugel in den Sternenstrudel, um sie einzusperren. Bei drei eingesperrten Kugeln startet Multiball: Zwei Kugeln kommen dazu, und der Sternenstrudel zahlt einen Jackpot.",
        "Fällt die Kugel zwischen den Flippern oder durch eine der beiden Außenbahnen, ist sie verloren. Du hast 3 Kugeln (5 auf Leicht); das Spiel endet, wenn die letzte durchfällt.",
      ],
      tips: [
        "Neu beim Flippern? Tippe auf Zeig's mir: Hops markiert den nächsten Schuss, setzt einen goldenen Punkt auf den Flipper und ruft, wann du flippern sollst. Angeleitete Spiele sind Übung und zählen nicht für den Rekord.",
        "Halte einen Flipper oben, um die Kugel zu fangen und anzuhalten. Dann kannst du in Ruhe zielen.",
        "Wo die Kugel auf dem Flipper liegt, bestimmt den Schuss: nah am Drehpunkt geht sie fast gerade hoch, nah an der Spitze quer über den Tisch.",
        "Die Seitenbahnen sind Querschüsse: der linke Flipper für die Teleskop-Bahn, der rechte für den linken Orbit, getroffen nah an der Spitze. Es reicht, die gestrichelte Platte am Fuß zu erreichen: Das Auswurfloch schießt die Kugel die Bahn hinauf.",
        "Folg der Missionsleiste über dem Tisch: Jede Mission zeigt dir die nächsten lohnenden Schüsse und bringt einen dicken Bonus, wenn sie geschafft ist.",
        "Heb nicht aus Gewohnheit beide Flipper gleichzeitig: das öffnet eine Lücke in der Mitte.",
        "Schieß mit genau der richtigen Kraft durch die blinkende Bahn oben: ein Skill Shot für 5.000 Punkte.",
        "Jeder Flipperschlag verschiebt die leuchtenden Bahnen. So bringst du die dunkle Bahn unter die Kugel.",
        "Bilde M-O-O-N mit den vier Zielen rechts, damit beide Kickbacks leuchten, die eine Kugel in den Außenbahnen retten.",
      ],
      faq: [
        ["Wie spielt man Flipper?", "Schieß die Kugel mit dem Abzug ab und halte sie mit den zwei Flippern unten im Spiel. Jeder Bumper, jedes Ziel und jede Bahn, die sie trifft, bringt Punkte. Fällt die Kugel an den Flippern vorbei, ist sie weg, und mit der letzten Kugel endet das Spiel. Ziel ist der höchste Punktestand."],
        ["Wie flippere ich auf dem Handy?", "Tippe und halte die linke Tischhälfte für den linken Flipper und die rechte für den rechten. Beide Daumen gleichzeitig gehen auch. Zum Abschießen nach unten ziehen und loslassen, oder auf die Abschussbahn rechts tippen."],
        ["Was ist Multiball?", "Wirf die drei Fallziele in der Mitte um, damit das Einsperren im Sternenstrudel aufleuchtet, und schieß die Kugel hinein, um sie einzusperren. Bei drei eingesperrten Kugeln kommen zwei weitere ins Spiel. Solange mehr als eine rollt, zahlt der Sternenstrudel einen Jackpot von 7.500 Punkten (mal Multiplikator), und ein Orbit oder ein Schuss in die Kometenbucht leuchtet ihn wieder auf."],
        ["Was ist ein Skill Shot?", "Eine der Bahnen oben blinkt, während die Kugel auf dem Abzug liegt. Schieß mit genau der richtigen Kraft, damit die Kugel durch diese Bahn rollt, und du bekommst 5.000 Punkte."],
        ["Hat dieser Flipper einen Tilt?", "Nein. Rütteln oder Anstoßen gibt es hier nicht, du verlierst also nie eine Kugel durch Tilt. Bei Leicht leuchtet der Kickback außerdem immer, und nach dem Abschuss bekommst du eine verlorene Kugel länger zurück."],
        ["Ist dieses Flipper-Spiel kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Kann ich online gegen jemanden flippern?", "Ja. Wähle Wettlauf für ein 3-Minuten-Punkterennen: ihr bekommt denselben Tisch und dasselbe Glück, und wer mehr Punkte hat, wenn die Zeit um ist, gewinnt. Schick einen Link, um mit Freunden zu spielen."],
      ],
    },
    whackamole: {
      intro:
        "Hau den Maulwurf ist das klassische Maulwurf-Spiel an einer Jahrmarktsbude bei Nacht: Die Maulwürfe schauen aus den Löchern der Theke, und du haust sie mit einem weichen Spielzeughammer, bevor sie wieder abtauchen. Goldene Maulwürfe zählen mehr, das schlafende Maulwurfbaby kostet Punkte, und jede Runde dauert 60 Sekunden. Spiel kostenlos am Handy oder PC, nimm die Tagesrunde oder lauf online ein Wettrennen mit einem Freund.",
      howTo: [
        "Tipp einen Maulwurf an (oder klick ihn an), solange er aus seinem Loch schaut. Am PC gehen auch die Tasten Q W E, A S D und Y X C, eine pro Loch, angeordnet wie die Löcher.",
        "Ein brauner Maulwurf bringt 10 Punkte, ein goldener Maulwurf mit Krone 50. Goldene verstecken sich schneller, also hau sie zuerst.",
        "Hau nicht das schlafende Maulwurfbaby mit der Schlafmütze: Es kostet 25 Punkte und beendet deine Combo. Lass es einfach wieder abtauchen.",
        "Triff Maulwürfe nacheinander für eine Combo: 5 am Stück verdoppeln deine Punkte, 10 verdreifachen sie und 20 vervierfachen sie. Entwischt ein Maulwurf, fängt die Combo von vorn an. Ein Schlag ins leere Loch kostet nichts.",
        "Je weiter die 60 Sekunden laufen, desto schneller kommen die Maulwürfe und desto früher verschwinden sie. Am Ende gibt es Sterne für deine Punkte: Leicht hat 6 Löcher, Mittel und Schwer haben 9.",
      ],
      tips: [
        "Halte Finger oder Hammer nah an der Mitte: Dann ist jedes Loch nur einen kurzen Weg entfernt.",
        "Sind zwei Maulwürfe draußen, hau zuerst den, der früher kam. Er versteckt sich zuerst.",
        "Schnapp dir immer zuerst den goldenen Maulwurf: Er zählt so viel wie fünf braune, mit Combo noch mehr.",
        "Schau hin, bevor du haust, wenn eine Schlafmütze auftaucht. Das Maulwurfbaby ist kleiner und heller als ein Maulwurf, hat die Augen zu und trägt eine blaue Schlafmütze.",
        "Die Combo zählt mehr als jeder einzelne Maulwurf: Bei einer 20er-Combo bringt jeder Maulwurf 40 Punkte.",
        "Klappt es nicht? Schalte Zeig's mir ein: Hops zeigt auf den nächsten Maulwurf, bevor er rauskommt, warnt dich vor dem Maulwurfbaby und macht die Runde etwas langsamer. Runden mit Hilfe sind Training und zählen nicht als Rekord.",
      ],
      faq: [
        ["Wie spielt man Hau den Maulwurf?", "Die Maulwürfe schauen kurz aus ihren Löchern, und du haust sie, bevor sie sich wieder verstecken. Jeder getroffene Maulwurf bringt Punkte. Auf GameLake dauert eine Runde 60 Sekunden, goldene Maulwürfe bringen 50 Punkte, braune 10, und das Maulwurfbaby zu hauen kostet 25."],
        ["Ist das Maulwurf-Spiel kostenlos?", "Ja. Es läuft kostenlos im Browser auf Handy, Tablet oder PC, ohne Download und ohne Konto."],
        ["Wie schafft man viele Punkte?", "Mit Combos. Fünf Treffer am Stück verdoppeln die Punkte, zwanzig vervierfachen sie. Keinen Maulwurf entkommen zu lassen bringt also mehr als Tempo allein. Nimm jeden goldenen Maulwurf mit und hau nie das Maulwurfbaby."],
        ["Was ist bei Leicht, Mittel und Schwer anders?", "Leicht hat 6 Löcher und langsame Maulwürfe, die fast zwei Sekunden draußen bleiben. Mittel hat 9 Löcher und bis zu drei Maulwürfe gleichzeitig. Schwer hat 9 Löcher, Maulwürfe, die gegen Ende nach einer halben Sekunde verschwinden, und mehr Maulwurfbabys."],
        ["Kann ich mit einem Freund spielen?", "Ja. Öffne den Tab Wettlauf und schick deinem Freund den Link, oder warte auf ein schnelles Spiel. Ihr bekommt 60 Sekunden lang genau dieselben Maulwürfe im selben Moment, seht die Punkte des anderen live, und wer mehr Punkte hat, gewinnt."],
        ["Was ist die Tagesrunde?", "Jeden Tag spielen alle dieselbe mittlere Runde, mit denselben Maulwürfen aus denselben Löchern. Spiel sie, um deine Tagesserie zu halten und Punkte zu vergleichen."],
      ],
    },
    airhockey: {
      intro:
        "Spiel Airhockey kostenlos online: Schieb deinen glänzenden Schläger über einen leuchtenden Neontisch und schieß den perlweißen Puck in Hops' Tor. Wer zuerst 7 Tore hat, gewinnt. Gib dem Puck Effet für Kurvenschüsse, hau Powerschüsse raus, sammel Extras im Party-Modus, spiel gegen Hops auf Leicht, Mittel oder Schwer, zu zweit an einem Gerät oder online in Echtzeit gegen einen Freund. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Zieh deinen Schläger (den limettengrünen) auf deiner Tischhälfte: auf dem Handy unten, am Computer links. Mit der Maus musst du sie nur bewegen; du kannst auch mit W A S D oder den Pfeiltasten steuern. Auf dem Handy macht der Vollbildmodus den Tisch größer.",
        "Schieß die Perle (den Puck) in Hops' Tor, die Lücke am anderen Ende des Tisches. Hops spielt mit dem pinken Schläger. Über die Mittellinie darfst du nicht, also warte, bis die Perle auf deine Seite kommt.",
        "Schlag durch die Perle hindurch, statt sie nur anzutippen: Das Tempo deines Schlägers geht auf die Perle über. Ein richtig harter Schlag ist ein Powerschuss: Die Perle leuchtet bernsteinfarben, zieht eine Spur hinter sich her, und ihr Tempo erscheint in km/h. Die Anzeige an der rechten Bande zeigt, wie hart du getroffen hast; der Spielstand leuchtet auf den Spielertafeln neben dem Tisch.",
        "Wisch beim Schlag zur Seite, dann bekommt die Perle Effet und fliegt eine Kurve. Der Effet lässt unterwegs nach, und eine Bande nimmt fast alles davon weg.",
        "Bewach zwischen den Schüssen dein Tor. Stell dich auf die Linie zwischen Perle und Tormitte, ein Stück davor.",
        "Jedes Tor ist ein Punkt, und wer das Tor kassiert hat, hat als Nächstes Anstoß. Wer zuerst 7 Tore hat, gewinnt das Spiel, und das Siegtor läuft noch einmal in Zeitlupe (tippen zum Überspringen).",
      ],
      tips: [
        "Bandenschüsse schlagen einen Torwart in der Mitte: Ziel auf eine Seitenbande, dann kommt die Perle in einem schwer zu haltenden Winkel.",
        "Spiel mit der Kurve um den Blocker herum: Ein seitlicher Schlag biegt die Perle, so kann ein Schuss, der auf Hops' Schläger zufliegt, an ihm vorbeiziehen. Schieß von näher dran, denn die Kurve lässt mit der Strecke nach.",
        "Heb dir Powerschüsse für eine freie Ecke auf. Eine Perle mit vollem Tempo ist schwer zu halten, kommt aber genauso schnell zurück, wenn sie seinen Schläger trifft.",
        "Jag der Perle nicht bis in Hops' Hälfte hinterher. Schlag zu und rutsch sofort zurück vor dein Tor.",
        "Schieb die Perle nie von vorn in Richtung deines eigenen Tors. Liegt sie hinter deinem Schläger, geh erst um sie herum.",
        "Auf Leicht kann Hops Bandenschüsse nicht lesen. Auf Schwer schon, also misch gerade Schüsse, Banden und Kurven.",
        "Im Party-Modus schießt du die Perle über die leuchtenden Marken: Zwei Perlen gibt dir 12 Sekunden lang eine zweite Perle, Riesentor macht Hops' Tor 10 Sekunden breiter, und Schild stellt eine Sperre vor dein Tor, die einen Schuss abhält.",
        "Am Lernen? Drück Zeig's mir: Hops markiert, wo du stehen oder welchen Schuss du spielen sollst, mit einer gepunkteten Linie für die Perle und einem Satz, warum. Die Perle ist etwas langsamer, und Spiele mit Hilfe sind Training, sie zählen nicht für deine Bilanz.",
      ],
      faq: [
        ["Wie spielt man Airhockey?", "Jeder Spieler hat einen Schläger auf seiner Tischhälfte. Schieß den Puck (hier die Perle) ins gegnerische Tor und lass ihn nicht in dein eigenes. Jedes Tor zählt einen Punkt, wer zuerst 7 hat, gewinnt."],
        ["Was sind die Grundregeln beim Airhockey?", "Bleib in deiner Hälfte, ein Tor zählt, wenn der Puck ganz im anderen Tor ist, und wer das Tor kassiert, hat Anstoß. Hier geht ein Spiel bis 7 Tore, so lang wie ein übliches Spiel an echten Tischen."],
        ["Wie gewinnt man beim Airhockey?", "Erst verteidigen: Halt den Schläger zwischen Puck und Tormitte. Dann angreifen, mit Bandenschüssen über die Seiten, Kurvenschüssen und schnellen geraden Schüssen auf die Torseite, die der Gegner nicht deckt."],
        ["Wie spielt man den Puck mit Kurve?", "Beweg den Schläger beim Schlag zur Seite. Diese Wischbewegung gibt der Perle Effet, und sie fliegt eine Kurve. Der Effet lässt langsam nach, und ein Abpraller an der Bande nimmt fast alles davon weg."],
        ["Kann ich online mit einem Freund Airhockey spielen?", "Ja. Wähl Online und dann Schnelles Spiel, um gegen die nächste Person zu spielen, die sucht, oder lad einen Freund mit dem Link oder Code eines privaten Tisches ein. Es läuft in Echtzeit, eins gegen eins, und wer zuerst 7 hat, gewinnt."],
        ["Was macht der Party-Modus?", "Party ist ein Spiel gegen Hops mit Extra-Marken auf dem Tisch. Triff eine mit der Perle und du bekommst Zwei Perlen (12 Sekunden lang eine zweite Perle), Riesentor (das gegnerische Tor wird 10 Sekunden breiter) oder Schild (10 Sekunden lang eine Sperre vor deinem Tor, die einen Schuss abhält). Normale Spiele haben keine Extras."],
        ["Können zwei Leute an einem Gerät spielen?", "Ja. Wähl 2 Spieler. Auf dem Handy nimmt einer die untere und einer die obere Hälfte. Am Computer spielt Spieler 1 mit Maus oder W A S D und Spieler 2 mit den Pfeiltasten."],
        ["Ist Airhockey kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Gibt es eine Version für Kinder?", "Ja. Auf Leicht ist Hops langsam und oft zu spät, so können auch Kinder gewinnen, und Zeig's mir zeigt, wo sie stehen und wohin sie schießen sollen."],
      ],
    },
    dinorun: {
      intro:
        "Spiel das Dino-Spiel kostenlos online: In Dino Run rennt ein niedlicher kleiner Dino einen Vulkanpfad entlang, immer weiter. Spring über Schilf, Steine und Baumstämme, duck dich unter Libellen und lauf so weit du kannst, während das Tempo steigt und der Tag zur Nacht wird. Läuft auf Handy und Computer.",
      howTo: [
        "Tippe auf den Pfad (oder drücke Leertaste oder ↑) zum Springen. Halte gedrückt für einen höheren, weiteren Sprung: Den brauchst du für lange Stämme und für zwei Hindernisse hintereinander.",
        "Wische nach unten (oder drücke ↓ oder die Duck-Taste am Handy) zum Ducken. Duck dich unter Libellen auf Kopfhöhe; tief fliegende überspringst du, hoch fliegende fliegen über dich hinweg.",
        "Duckst du dich in der Luft, fällt der Dino schnell nach unten, praktisch, wenn du zu früh gesprungen bist.",
        "Deine Punkte sind die gelaufenen Meter plus 10 Punkte für jede Beere. Manche Beeren schweben weit oben, für die musst du springen.",
        "Der Lauf wird immer schneller, und alle 700 m wird es eine Weile Nacht. Auf Leicht hast du 3 Herzen; auf Mittel, Schwer, im Tagesspiel und bei Online-Rennen beendet ein Zusammenstoß den Lauf.",
      ],
      tips: [
        "Schau auf die rechte Bildschirmseite, nicht auf deinen Dino: Je früher du ein Hindernis siehst, desto ruhiger springst du.",
        "Kurz tippen für Schilf und Steine, halten für lange Stämme. Der gehaltene Sprung bleibt länger in der Luft und schafft auch zwei Hindernisse auf einmal.",
        "Duck dich nur bei Libellen auf Kopfhöhe. Eine tiefe Libelle überspringst du wie einen Stein, eine hohe kannst du einfach ignorieren.",
        "Spring nicht zu früh: Ein zu früher Sprung landet auf dem Hindernis, ein schneller Sprung klappt dagegen bis zum letzten Moment. Und ein Sprung kurz vor der Landung wird ausgeführt, sobald die Füße den Boden berühren.",
        "Schalte Zeig's mir ein zum Üben: Hops markiert das nächste Hindernis und ruft im richtigen Moment „Spring“ oder „Ducken“, mit dem Grund. Läufe mit Hilfe zählen nicht als Rekord.",
      ],
      faq: [
        ["Wie spielt man das Dino-Spiel?", "Tippe oder drücke die Leertaste zum Springen und wische nach unten oder drücke ↓ zum Ducken. Spring über Schilf, Steine und Stämme, duck dich unter Libellen und lauf so lange wie möglich. Je weiter du kommst, desto höher die Punktzahl."],
        ["Hat das Dino-Spiel ein Ende?", "Nein, es ist ein Endlos-Lauf: Die Strecke hört nie auf. Das Tempo steigt bis zu einer Höchstgeschwindigkeit, und der Lauf endet, wenn du gegen etwas stößt."],
        ["Wie springt man höher?", "Halte den Sprung (Finger auf dem Bildschirm lassen oder Leertaste halten), statt nur kurz zu tippen. Je länger du kurz hältst, desto höher und weiter wird der Sprung."],
        ["Kann ich gegen Freunde laufen?", "Ja. Wähle Rennen und lauf gleichzeitig mit einem anderen Spieler dieselbe Strecke. Du siehst seinen Geister-Dino neben dir, und wer am weitesten kommt, gewinnt. Der Server spielt jeden Sprung nach und prüft die Strecke, Schummeln geht also nicht."],
        ["Ist das Spiel kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    pingpong: {
      intro:
        "Spiel Ping Pong kostenlos online: schnelle Arcade-Ballwechsel auf einem blauen Turniertisch in einer Vereinshalle, von oben gesehen. Schieb deinen Schläger, spiel den Ball mit dem Rand schräg, gib ihm mit einer Bewegung eine Kurve und punkte, wenn der Ball am anderen Schläger vorbeigeht. Spiel gegen Hops, die Schildkröte, auf Leicht, Mittel oder Schwer, gegen Freunde am selben Gerät oder online. Lieber den echten Sport, mit Aufsprung auf dem Tisch und Spin? Probier Tischtennis 3D.",
      howTo: [
        "Schieb deinen Schläger an deinem Tischende entlang: am Handy irgendwo wischen, am Computer mit der Maus (oder W/S, ↑/↓). Tippen, klicken oder Leertaste zum Aufschlag.",
        "Nimm den Ball mit dem Schläger an. Die Mitte spielt ihn gerade zurück; je näher am Rand er trifft, desto schräger fliegt er.",
        "Beweg den Schläger beim Schlag, damit der Ball eine Kurve fliegt. Ballwechsel werden schneller, je länger sie dauern.",
        "Du punktest, wenn der Ball am Schläger deines Gegners vorbeigeht. Wer zuerst 11 hat, mit 2 Punkten Vorsprung, gewinnt; der Aufschlag wechselt alle 2 Punkte, ab 10:10 nach jedem Punkt.",
      ],
      tips: [
        "Triff mit dem Rand, um den Ball in die Ecken zu spielen, und zieh den nächsten auf die andere Seite.",
        "Eine Bewegung beim Schlag biegt den Ball vom gegnerischen Schläger weg: super für Gewinnschläge, riskant unter Druck.",
        "Geh zwischen den Schlägen zurück in die Mitte, dann erreichst du beide Seiten.",
        "Am Lernen? Drück „Zeig's mir“ und Hops zeigt, wohin der Ball fliegt und wohin dein Schläger muss. Gecoachte Spiele sind Training und kommen nicht in die Bestenliste.",
      ],
      faq: [
        ["Wie spielt man Ping Pong online?", "Schieb deinen Schläger zum Ball und spiel ihn an deinem Gegner vorbei. Der Rand des Schlägers spielt den Ball schräg, eine Bewegung beim Schlag gibt ihm eine Kurve. Du punktest, wenn der Ball am anderen Schläger vorbeigeht; wer zuerst 11 hat, mit 2 Punkten Vorsprung, gewinnt."],
        ["Kann ich mit Freunden Ping Pong spielen?", "Ja. Wähl 2 Spieler für ein gemeinsames Gerät: am Handy wischt Spieler 1 in der unteren Hälfte und Spieler 2 in der oberen; am Computer nutzt Spieler 1 W und S, Spieler 2 die Pfeiltasten. Oder wähl Online, dann Mit Freunden spielen, und schick den Link; Schnelles Spiel findet dir einen zufälligen Gegner."],
        ["Was ist der Unterschied zwischen Ping Pong und Tischtennis 3D?", "Ping Pong ist das schnelle Arcade-Spiel von oben: Der Ball springt nicht auf dem Tisch auf, und du punktest, wenn er am anderen Schläger vorbeigeht. Tischtennis 3D ist der echte Sport in einem Neon-Club, von hinter deinem Schläger gesehen, mit Aufsprung, Netz, Topspin, Unterschnitt und Seitenschnitt und einer Tour gegen Rivalen."],
        ["Ist dieses Ping-Pong-Spiel kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    stickragdoll: {
      intro:
        "Spiel Ragdoll Ruckus, ein kostenloses Stickman-Ragdoll-Kampfspiel online: Acht wabbelige Strichmännchen, jedes mit eigenem Charakter, eigenem Spott und einem verrückten Spezialangriff, prügeln sich auf vier Schauplätzen. Verbinde Schläge mit Tritten, wirf den Gegner hoch und jongliere ihn in der Luft, pack zu und wirf, und schnapp dir die Waffen, die herunterfallen, vom Baseballschläger bis zum Gummihuhn. Schlag einen Gegner auf Leicht, Mittel oder Schwer oder kämpf online gegen einen Freund oder einen zufälligen Gegner.",
      howTo: [
        "Wähl deinen Kämpfer, einen Schauplatz und ob Waffen fallen. Jeder Kampf geht über bis zu 3 Runden: Gewinn eine Runde per K.O. oder mit mehr Leben, wenn die Zeit abläuft.",
        "Lauf nach links und rechts, spring und duck dich. Halt zurück (vom Gegner weg), um zu blocken; tippst du genau beim Treffer zurück, parierst du. Geduckt und zurück blockst du tiefe Tritte. Tipp zweimal in eine Richtung, um zu rennen.",
        "Mehrmals Schlag ergibt Jab, Jab, Gerade, Aufwärtshaken; Tritt beendet die Kette mit einem Drehtritt, der ihn von der Wand abprallen lässt; Hoch schleudert ihn hoch, du springst hinterher und jonglierst weiter.",
        "Greifen setzt ihn in den Schwitzkasten: Knie, dann Wurf. Griffe gehen durch jeden Block. Gepackt? Drück schnell Greifen, um dich zu befreien. Am Boden? Halt eine Richtung, um wegzurollen.",
        "Deine Chi-Leiste füllt sich im Kampf. Wenn sie leuchtet, drück Spezial. Sind Waffen an, fallen sie auf den Schauplatz: Stell dich drauf und drück Greifen zum Aufheben, Schlag oder Tritt zum Zuschlagen und noch mal Greifen zum Werfen.",
      ],
      tips: [
        "Blocken, dann bestrafen. Fast jede Kette endet mit einem dicken Treffer, den man kommen sieht: Block oder parier ihn und schlag zurück, bevor sich der Gegner fängt.",
        "Pack den, der nur blockt. Ein Griff geht durch die Deckung, und der Wurf schickt ihn in die Richtung, in die du schaust.",
        "Lern das Special deines Kämpfers. Scripts Lag-Spitze friert ein, teleportiert und der Schnitt kommt zu spät; Tricksters Huttrick schrumpft dich, dann kannst du nicht angreifen; Samon isst, um sich zu heilen, aber wer ihn beim Snacken trifft, kassiert einen Bauchstoß mit doppeltem Schaden; Syla lässt dich mit Innerem Frieden sitzen, während sie sich heilt.",
        "Waffen nutzen sich nach ein paar Schlägen ab, der Stuhl zerbricht beim ersten. Wirf eine Waffe, wenn sie fast hin ist, und pass auf Bananenschalen auf.",
        "Am Lernen? Schalte Trainer-Tipps im Startbildschirm oder in der Pause ein: Ein Tipp im Kampf sagt dir, wann du blocken, fegen, greifen oder dein Special einsetzen sollst. Kämpfe mit Hilfe sind Training und kommen nicht in die Bestenliste.",
      ],
      faq: [
        ["Wie spielt man Stickman-Ragdoll-Kampfspiele?", "Lauf, spring und duck dich, block, indem du vom Gegner weg hältst, und greif mit Schlag, Tritt, Hoch und Greifen an. Treffer werden zu Combos, und die Strichmännchen fliegen, prallen von Wänden ab und purzeln. Gewinn 2 Runden, um den Kampf zu gewinnen."],
        ["Wer sind die Kämpfer?", "Acht: Script, ernst und ständig am Laggen; Trickster, der Witzbold mit dem Zylinder; Syla, die nichts aus der Ruhe bringt; Samon, der immer Hunger hat; Kuro, der Zauberer; und drei Neue, die gerade aufgetaucht sind: Volt, Ronin und Juno. Alle kennen sich (bis auf die Neuen), also reden sie beim Kämpfen."],
        ["Welche Waffen gibt es?", "Je nach Schauplatz einen Baseballschläger, eine Pfanne, Nunchakus, ein Gummihuhn, einen Klappstuhl, eine Banane, ein Leithütchen, einen Schirm und einen Rechen. Jede schlägt anders zu und nutzt sich nach ein paar Treffern ab; werfen kannst du sie auch."],
        ["Kann ich Ragdoll Ruckus online mit einem Freund spielen?", "Ja. Wähl Online spielen im Startbildschirm, dann Mit Freunden spielen und schick den Link, oder Schnelles Spiel, um gegen den Nächsten zu kämpfen, der sucht. Jeder wählt seinen Kämpfer; Schauplatz und Waffen kommen aus den Einstellungen des Tischs."],
        ["Kann ich am Handy spielen?", "Ja. Am Handy gibt es unter dem Kampf ein Bedienfeld: einen Stick zum Laufen, Springen, Ducken und Blocken und Tasten für Schlag, Tritt, Hoch, Greifen, Spezial und Spott, damit deine Daumen die Kämpfer nie verdecken. Am Computer: A und D laufen, W springen, S ducken, J Schlag, K Tritt, U Hoch, O Greifen, I Spezial und E Spott."],
        ["Ist Ragdoll Ruckus kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble ist ein kostenloses Parkour-Spiel im Browser: ein Endless-Runner-Rennen über die Dächer der Stadt für bis zu 8 Spieler. Wechsle die Spur, spring über Absperrungen und Lücken, rutsch unter Wäscheleinen durch, bieg an jeder Ecke ab und bleib vor dem Taubenschwarm, der das Ende des Felds jagt. Spiel allein gegen Hops, im Team bei Duos, wo sich Partner gegenseitig nach vorn schleudern, oder mach eine Party auf und lauf online gegen deine Freunde.",
      howTo: [
        "Am Handy wischst du nach links oder rechts, um die Spur zu wechseln, nach oben zum Springen und nach unten zum Rutschen. Am Computer nimmst du ← → (A D) zum Bewegen, ↑ / W / Leertaste zum Springen und ↓ / S / Umschalt zum Rutschen.",
        "Jedes Dach endet an einer Ecke. Wisch (oder drück) beim Anlauf in Richtung der Kurve: Der Pfeil wird grün, sobald die Kurve zählt, und du kommst auf derselben Spur aus der Ecke, auf der du hineingelaufen bist. Verpasst du sie, läufst du gegen die Wand.",
        "Q bringt den Läufer neben dir oder direkt vor dir aus dem Gleichgewicht (bei Duos schleudert es deinen Partner nach vorn und kontert einen Schubser gegen dich). E benutzt dein Power-up, R gibt es jemand anderem.",
        "Power-ups: Speed-Boost, Blasenschild und Doppelsprung helfen dir; Klebegranate und Eisbahn bringen Verfolger zu Fall; Brottüte und Wasserbombe wirfst du auf jemanden vor dir (ein roter Ring zeigt, wo sie landen).",
        "Der Taubenschwarm jagt das Ende des Felds und wird mit der Zeit schneller. Fällst du zu weit zurück, erwischt er dich. Wer (oder welches Team) zuletzt noch läuft, gewinnt. Für Rennen mit Freunden tippst du auf Mit Freunden spielen, teilst die Einladung, alle tippen auf einen Platz und der Gastgeber startet; Hops besetzt die freien Plätze.",
      ],
      tips: [
        "Wisch für die Kurve etwa eine Sekunde vor der Ecke. Beim Anlauf kannst du trotzdem die Spur wechseln: Ein Wisch in Richtung Kurve bringt dich eine Spur weiter und zählt zugleich als Kurve.",
        "Brot lockt die Tauben auf den, den es trifft, und auf dich, wenn du durch deine eigenen Krümel läufst.",
        "Stell dich bei Duos direkt hinter deinen Partner und drück Q, um ihn mit einem weiten Satz nach vorn zu schleudern.",
        "Geschubst? Drück rechtzeitig Q zum Kontern, dann fällt dein Gegner.",
        "Kisten am Ende des Felds enthalten mehr Wurfsachen, hinten zu liegen ist also nicht das Aus.",
      ],
      faq: [
        ["Wie viele Leute können Rooftop Scramble zusammen spielen?", "Bis zu 8 in einer Party, online. Freie Plätze übernimmt Hops, ihr könnt also schon zu zweit loslegen."],
        ["Was ist Duos?", "Zweierteams: Du und dein Partner lauft durcheinander hindurch, deine Schubser treffen ihn nie und ihr könnt euch gegenseitig nach vorn schleudern. Das letzte Team, das noch läuft, gewinnt."],
        ["Kann ich Rooftop Scramble am Handy spielen?", "Ja. Es ist zum Wischen gemacht: links und rechts zum Spurwechsel und Abbiegen, hoch zum Springen, runter zum Rutschen, dazu Tasten für Schubser und Power-ups. Am Computer spielst du mit der Tastatur."],
        ["Ist Rooftop Scramble kostenlos?", "Ja. Spiel kostenlos im Browser, ohne Download und ohne Konto. Mit den Münzen aus deinen Läufen kaufst du unter Looks Hoodies und Schuhe."],
      ],
    },
    drift: {
      intro:
        "Spiel Drift Racing, ein kostenloses Drift Spiel online: acht Autos, zwei Runden und zwei 3D-Strecken, von hinter deinem Auto gesehen. Fahr auf dem Mitternachtskurs, einer Neon-Stadt bei Nacht, oder in Sakura City mit sonnigen Straßen unter Kirschbäumen. Wähl in der Garage ein GT-Coupé, einen Kompakten oder ein Muscle-Car, drifte durch die Kurven, um Punkte zu sammeln und dein Nitro zu füllen, zünde es auf den Geraden und halt dich von Wänden und anderen Autos fern: Jeder Treffer kostet Tempo und deine Kombo. Fahr gegen Hops und sechs Gegner auf Leicht, Mittel oder Schwer oder online gegen bis zu sieben andere Leute, am Handy oder Computer.",
      howTo: [
        "Am Handy gibt das Auto selbst Gas: lenk mit den Pfeiltasten. Am Computer: ↑ Gas, ↓ Bremse, ← → lenken.",
        "Halt Drift (am Computer die Leertaste) beim Einlenken in die Kurve und lenk weiter hinein: Das Heck bricht aus und das Auto rutscht durch. Lass los und lenk gerade, dann greifen die Reifen wieder.",
        "Driften gibt Punkte: mehr Winkel und mehr Tempo bringen mehr, und der Multiplikator steigt, je länger du den Drift hältst. Die Punkte werden gutgeschrieben, wenn der Drift endet.",
        "Driften füllt auch dein Nitro. Tipp auf einer Geraden auf Boost (Umschalt) für einen Tempostoß.",
        "Wände und Autos haben Folgen: Ein Treffer kostet Tempo, ein harter dreht dich und löscht die Kombo, die du aufgebaut hast, und ein Rempler hinten kann einen Gegner drehen. Die Pfützen in zwei Kurven haben weniger Grip, und die Auslaufzone neben der Straße ist langsam und rutschig. Fahr als Erster zwei Runden, um zu gewinnen.",
      ],
      tips: [
        "Lenk etwas früher ein, tipp auf Drift und lenk in den Rutscher. Zu viel Winkel bremst; ein gleichmäßiger Winkel von 30 bis 40 Grad ist am schnellsten.",
        "Heb dir das Nitro für die lange Start-Ziel-Gerade und den Ausgang der Haarnadel auf, dort wirkt es am längsten.",
        "Überhol auf der Innenseite der Kurve. Ein Rempler an der hinteren Ecke dreht den Gegner, aber ein harter Treffer löscht auch deine Kombo.",
        "Am Lernen? Drück „Zeig's mir“: Hops sagt die Kurven an und wann du driften und wann boosten solltest. Gecoachte Rennen sind Training und kommen nicht in die Bestenliste.",
      ],
      faq: [
        ["Wie driftet man in Drift Racing?", "Halt Drift (am Computer die Leertaste) beim Einlenken und lenk weiter in die Kurve. Das Heck rutscht weg; bleib auf dem Gas und lenk, um den Winkel zu halten, dann lass Drift los und lenk gerade, damit die Reifen wieder greifen."],
        ["Wofür ist das Nitro?", "Nitro gibt dir einen Tempostoß. Es füllt sich, während du driftest: Je mehr du rutschst, desto mehr Boost hast du. Tipp auf einer Geraden auf Boost (Umschalt); nach ein paar Sekunden ist es leer."],
        ["Was passiert, wenn ich einen Unfall baue?", "Ein Wandtreffer kostet Tempo, je nachdem wie hart er war; ein harter oder schräger Treffer dreht das Auto, kostet Nitro und löscht deine Drift-Kombo. Autos rempeln sich auch an: Ein Stoß von hinten schiebt den Vordermann, ein Treffer an der hinteren Ecke kann ihn drehen."],
        ["Ist Drift Racing kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Welche Strecken und Autos gibt es?", "Zwei Strecken: der Mitternachtskurs, eine Neon-Stadt bei Nacht mit Pfützen in zwei Kurven, und Sakura City, sonnige Straßen im Tokio-Stil. In der Garage wählst du ein GT-Coupé, einen Kompakten oder ein Muscle-Car, jedes mit eigenem Tempo, eigener Beschleunigung und eigenem Grip, in acht Lackfarben."],
        ["Kann ich dieses Drift Spiel online mit Freunden spielen?", "Ja. Wähl Online, dann Mit Freunden spielen und schick den Link, oder Schnelles Spiel, um gegen alle zu fahren, die gerade suchen. Bis zu acht Fahrer teilen sich die Strecke, jeder in seinem Auto, und Hops' Bots besetzen freie Plätze."],
        ["Ist Drift Racing unblocked?", "Es läuft im Browser auf gamelake.com, ohne Download, ohne Installation und ohne Konto. Du kannst es auch mit Für offline herunterladen am Player speichern, dann läuft es ohne Internet (Online-Rennen brauchen weiter eine Verbindung)."],
      ],
    },
    tabletennis: {
      intro:
        "Spiel Tischtennis kostenlos online in einem Neon-Club: Laser, ein Publikum mit Leuchtstäben und ein leuchtender Tisch, in 3D von hinter deinem Schläger gesehen. Der Ball hat echte Höhe: Er springt auf dem Tisch auf, streift das Netz und geht ins Aus, jeder Punkt läuft also wie im echten Sport. Spiel Topspin, Unterschnitt und Seitenschnitt, füll die Power-Anzeige und schmetter. Kletter in der endlosen Tour gegen Gegner mit eigenem Stil nach oben oder spiel gegen Hops, die Schildkröte, auf Leicht, Mittel oder Schwer.",
      howTo: [
        "Beweg deinen Schläger quer und vor oder zurück: nach oben wischen, um vorzugehen, nach unten, um zurückzugehen (am Handy irgendwo auf dem Bildschirm ziehen, am Computer mit der Maus oder den Pfeiltasten). Er trifft den Ball dort, wo er ihn nach dem Aufspringen erwischt, also geh vor, um ihn früh zu nehmen. Tippen, klicken oder Leertaste zum Aufschlag.",
        "Spiel den Ball so, dass er auf der anderen Seite des Netzes aufspringt. Die Mitte des Schlägers ist ein sicherer Rückschlag; der Rand spielt den Ball weit raus und kann den Tisch verfehlen.",
        "Der Spin kommt aus deiner Bewegung: Schieb den Schläger nach vorn in den Ball (nach oben wischen oder ↑ halten) für Topspin, schneller, flacher und länger, und zieh ihn zurück (↓) für Unterschnitt, langsamer, höher und kürzer. Wischst du beim Schlag nach rechts oder links, fliegt der Ball mit Seitenschnitt in diese Richtung und macht eine Kurve; schon ein kleines Zurückziehen gibt Unterschnitt.",
        "Du verlierst den Punkt, wenn dein Ball ins Netz oder ins Aus geht oder den Tisch verfehlt, oder wenn er zweimal auf deiner Seite aufspringt. Wisch beim Schlag diagonal (nach vorn und zur Seite), um zu schmettern; deine Rückschläge in einem Ballwechsel füllen außerdem die Power-Anzeige: Ist sie voll, tipp auf SCHMETTERN (oder drück S), und dein nächster Schlag wird ein schneller, langer Schmetterball.",
        "Gespielt wird bis 11, mit 2 Punkten Vorsprung. Der Aufschlag wechselt alle 2 Punkte, ab 10:10 nach jedem Punkt. Wähl die Tour oder Leicht, Mittel oder Schwer gegen Hops.",
      ],
      tips: [
        "Nimm unter Druck die Schlägermitte. Der Rand ist für Gewinnschläge: Er spielt den Ball weit raus, aber so landen Bälle auch neben dem Tisch.",
        "Ziel weg von deinem Gegner. Ein weiter Ball zieht ihn auf eine Seite, und der nächste kann auf die andere gehen.",
        "Misch den Spin. Topspin kommt schnell und lang, Unterschnitt fällt kurz und langsam. Wer zwischen beiden wechselt, bringt den Gegner aus dem Rhythmus.",
        "Heb dir den Schmetterball für den richtigen Ball auf. Die Anzeige füllt sich mit jedem Rückschlag im Ballwechsel, halt den Ball also erst im Spiel und schmetter, wenn du gut stehst. Ein Schmetterball ist kaum zurückzuspielen.",
        "Lern deine Tour-Gegner kennen: Pinch, die Krabbe, schneidet jeden Ball an, Hoot, die Eule, kriegt alles zurück (bleib geduldig und spiel weit), Zap, der Frosch, schmettert hohe Bälle (halt deine flach), und Dash, der Fuchs, spielt kurze Stoppbälle.",
        "Am Lernen? Drück „Zeig's mir“: Hops zeigt, wo der Ball aufspringt, und einen leuchtenden Ring, wohin dein Schläger muss, und erklärt die sichere Mitte, den Rand und den Spin. Gecoachte Spiele sind Training und kommen nicht in die Bestenliste.",
      ],
      faq: [
        ["Wie spielt man Ping Pong online?", "Schieb deinen Schläger zum Ball und spiel ihn so, dass er auf der anderen Seite aufspringt. Die Schlägermitte ist ein sicherer Rückschlag, mit dem Rand spielst du weit, und Vorschieben oder Zurückziehen beim Schlag gibt Spin. Du machst den Punkt, wenn dein Gegner verfehlt, ins Netz spielt oder der Ball ins Aus geht; wer zuerst 11 mit zwei Punkten Vorsprung hat, gewinnt."],
        ["Ist Ping Pong dasselbe wie Tischtennis?", "Ja. Tischtennis ist der offizielle Name des Sports, Ping Pong der Alltagsname; die Regeln sind dieselben. Dieses Spiel hält sich daran: Der Ball muss auf der anderen Seite aufspringen, zweimal Aufspringen auf deiner Seite kostet den Punkt, gespielt wird bis 11, und der Aufschlag wechselt alle 2 Punkte."],
        ["Wie gibt man dem Ball Spin?", "Der Spin kommt aus deiner Bewegung. Schieb den Schläger beim Schlag nach vorn in den Ball (nach oben wischen oder ↑ halten) für Topspin: Der Ball wird schneller, flacher und länger. Zieh ihn zurück (↓) für Unterschnitt: langsamer, mit höherem Bogen und kürzer. Wischst du beim Schlag nach rechts oder links, fliegt der Ball mit Seitenschnitt in einer Kurve dorthin."],
        ["Was ist die Tour?", "Eine endlose Leiter von Gegnern: Pip, der Pinguin, spielt von allem ein bisschen, Pinch, die Krabbe, schneidet jeden Ball an, Hoot, die Eule, kriegt alles zurück, Zap, der Frosch, schmettert hohe Bälle, und später spielt Dash, der Fuchs, kurze Stoppbälle. Jedes 5. Match geht gegen den Boss DJ Octo, auf zwei Gewinnsätze. Je höher du kommst, desto besser werden die Gegner. Jeder Sieg bringt 1 bis 3 Sterne (3, wenn der Gegner im Schnitt 3 Punkte oder weniger pro Satz macht, 2 bei 6 oder weniger), und auf der Tour-Karte kannst du jedes erreichte Match nochmal spielen."],
        ["Kann ich online mit Freunden Tischtennis spielen?", "Ja. Wähl Online, dann Mit Freunden spielen, und schick den Link, oder wähl Schnelles Spiel, um gegen die nächste Person zu spielen, die sucht. Du spielst auf deinem Bildschirm am nahen Tischende, dein Freund auf seinem, Schlag für Schlag in Echtzeit, mit demselben Spin und denselben Schmetterbällen. Bis 11, mit 2 Punkten Vorsprung."],
        ["Ist dieses Ping-Pong-Spiel kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto. Der Club hat seine eigene Musik, und im Vollbild wird der Tisch größer."],
      ],
    },
    mancala: {
      intro:
        "Spiel Kalaha kostenlos online auf einem geschnitzten Holzbrett. Nimm die Glassteine aus einer deiner Mulden und verteile sie reihum, in jede Mulde eine. Landet die letzte in deinem Speicher, bist du nochmal dran; landet sie in einer leeren Mulde auf deiner Seite, erbeutest du Steine. Spiel gegen Hops, die Schildkröte, auf Leicht, Mittel oder Schwer, zu zweit an einem Gerät oder online, oder löse das Tagesrätsel.",
      howTo: [
        "Das Brett hat zwei Reihen mit je sechs Mulden und vier Steinen darin, dazu an jedem Ende einen Speicher (die Kalaha). Deine Mulden sind die untere Reihe, dein Speicher ist der rechte.",
        "Tippe auf eine deiner Mulden, um alle Steine darin aufzunehmen. Sie werden einzeln in die folgenden Mulden verteilt: nach rechts durch deine Reihe, in deinen Speicher und weiter durch die obere Reihe. Den Speicher des Gegners überspringst du.",
        "Landet der letzte Stein in deinem Speicher, bist du nochmal dran.",
        "Landet der letzte Stein in einer leeren Mulde auf deiner Seite und liegen in der gegenüberliegenden Mulde Steine, erbeutest du sie alle samt deinem Stein und legst sie in deinen Speicher.",
        "Ist eine Reihe leer, endet das Spiel und jeder legt die Steine auf seiner Seite in seinen Speicher. Wer die meisten Steine hat, gewinnt.",
      ],
      tips: [
        "Such zuerst nach Extrazügen. Eine Mulde endet im Speicher, wenn ihre Steinzahl ihrem Abstand zum Speicher entspricht: 1 Stein in der Mulde direkt am Speicher, 2 in der davor und so weiter.",
        "Spiel die Mulde am nächsten zu deinem Speicher früh, wenn sie passt. Ziehst du zuerst die fernen Mulden, bekommt sie vielleicht einen Stein zu viel und der Extrazug ist weg.",
        "Behalte deine leeren Mulden im Blick. Eine leere Mulde gegenüber einer vollen ist eine Beute, die auf dich wartet, und das gilt auch für deinen Gegner.",
        "Lass keinen großen Haufen gegenüber einer leeren Mulde des Gegners liegen. Zieh ihn weg oder leg einen Stein in die leere Mulde, damit nichts erbeutet werden kann.",
        "Halte gegen Ende Steine auf deiner Seite. Wenn eine Reihe leer ist, gehören die übrigen Steine ihrem Besitzer, eine volle Reihe am Schluss bringt also Punkte.",
        "Nicht weiter? Drück auf Zeig's mir: Hops leuchtet die beste Mulde an und sagt, warum: Extrazug, Beute oder eine Mulde, die du schützen solltest. Spiele mit Hilfe zählen als Training.",
      ],
      faq: [
        ["Wie spielt man Kalaha?", "Wenn du dran bist, nimmst du alle Steine aus einer deiner sechs Mulden und verteilst sie einzeln gegen den Uhrzeigersinn auf die folgenden Mulden, auch in deinen Speicher, aber nicht in den des Gegners. Endet der letzte Stein in deinem Speicher, ziehst du nochmal; endet er in deiner leeren Mulde, erbeutest du die Steine gegenüber. Ist eine Seite leer, endet das Spiel und die meisten Steine gewinnen."],
        ["Wie gewinnt man Kalaha?", "Hänge Extrazüge aneinander, indem du Mulden spielst, die genau in deinem Speicher enden, bereite mit leeren Mulden Beutezüge vor und schütze deine großen Haufen vor den leeren Mulden des Gegners. Zeig's mir zeigt dir den besten Zug und den Grund."],
        ["Was passiert, wenn der letzte Stein in einer leeren Mulde landet?", "Ist es deine Mulde und liegen gegenüber Steine, erbeutest du diese Steine und deinen eigenen für deinen Speicher. Ist die Mulde gegenüber leer oder gehört die leere Mulde dem Gegner, passiert nichts und dein Zug ist vorbei."],
        ["Ist Kalaha dasselbe wie Mancala?", "Mancala ist der Name für eine ganze Familie solcher Spiele. Kalaha ist die Variante mit Speichern an beiden Enden, Extrazügen und Beute aus leeren Mulden. Genau diese Regeln mit 6 Mulden und 4 Steinen gelten hier."],
        ["Was ist das Kalaha-Tagesrätsel?", "Jeden Tag bekommen alle dieselbe Endspielstellung. Du ziehst zuerst und Hops spielt perfekt, aber es gibt immer einen Weg zum Sieg. Löse es, um deine Tagesserie zu halten; du kannst es so oft versuchen, wie du willst."],
        ["Kann ich Kalaha online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, und schick den Link. Dein Freund öffnet ihn und das Spiel beginnt; der Tisch prüft jeden Zug. Schnelles Spiel sucht dir einen zufälligen Gegner, und wenn in 20 Sekunden niemand kommt, übernimmt Hops den Platz."],
        ["Wie stark ist Hops?", "Auf Leicht wählt Hops oft eine zufällige Mulde, ideal für Kinder. Auf Mittel schaut er drei Züge voraus, auf Schwer etwa elf."],
        ["Ist Kalaha kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    hearts: {
      intro:
        "Spiele Hearts kostenlos gegen Hops, die Schildkröte, und seine Freunde Pip und Shelly. Gib drei Karten weiter, bediene die Farbe und weiche Herzen und der Pik-Dame aus: Jedes Herz zählt 1 Punkt, die Dame 13. Holst du alle 26, schießt du den Mond. Das Spiel endet, wenn jemand 100 Punkte erreicht, und der niedrigste Stand gewinnt. Wähle Leicht, Mittel oder Schwer, spiel das Tagesblatt oder online mit 2 bis 4 Freunden.",
      howTo: [
        "Jede Runde bekommst du 13 Karten. Tippe vor dem Spiel 3 Karten an und drücke Geben. Getauscht wird nach links, nach rechts und nach gegenüber; jede vierte Runde wird nicht getauscht.",
        "Wer die Kreuz-2 hat, spielt sie im ersten Stich aus. Reihum nach links legt jeder eine Karte.",
        "Du musst bedienen: Spiel eine Karte der ausgespielten Farbe, wenn du eine hast. Sonst darfst du jede Karte abwerfen, die Gelegenheit für die Pik-Dame oder ein Herz.",
        "Die höchste Karte der ausgespielten Farbe gewinnt den Stich, und der Gewinner spielt als Nächstes aus. Herz darf erst ausgespielt werden, wenn vorher ein Herz gefallen ist.",
        "Nach 13 Stichen zählt jedes gewonnene Herz 1 Punkt und die Pik-Dame 13. Holst du alle, schießt du den Mond: du bekommst 0, alle anderen 26. Bei 100 Punkten gewinnt der niedrigste Stand.",
      ],
      tips: [
        "Gib die Pik-Dame weiter, außer du hast vier oder mehr kleinere Pik, hinter denen sie sich verstecken kann. Gib auch Pik-Ass und Pik-König ab: Sie fangen am Ende oft die Dame.",
        "Gib eine kurze Farbe ab, zum Beispiel zwei Kreuz, damit du blank wirst. Kommt die Farbe, kannst du die Dame oder ein hohes Herz abwerfen.",
        "Drunter bleiben: Musst du bedienen, spiel die höchste Karte, die noch unter der Gewinnerkarte liegt. So verlierst du den Stich und eine gefährliche Karte.",
        "Im ersten Stich darf niemand Punkte abwerfen: eine gute Gelegenheit für dein höchstes Kreuz.",
        "Hast du die Dame nicht, spiel kleine Pik aus. Wer sie hält, muss sie vielleicht spielen, und du liegst sicher darunter.",
        "Achte auf die Punkte, die jeder in dieser Runde schon hat (die kleine Zahl neben dem Stand). Hat einer alle, nimm selbst ein Herz, um seinen Mond zu verhindern.",
        "Am Lernen? Drück Zeig's mir: Hops markiert die Karten zum Weitergeben oder Spielen und sagt warum. Gecoachte Spiele sind Übung und zählen nicht als Siege.",
      ],
      faq: [
        ["Wie spielt man Hearts?", "Jeder bekommt 13 Karten, gibt 3 weiter und legt dann pro Stich eine Karte, wobei er die ausgespielte Farbe bedient, wenn er kann. Jedes gewonnene Herz zählt 1 Punkt, die Pik-Dame 13. Erreicht jemand 100 Punkte, gewinnt der Spieler mit den wenigsten."],
        ["Was heißt den Mond schießen?", "Holst du in einer Runde alle 13 Herzen und die Pik-Dame, schießt du den Mond: Du bekommst 0 Punkte und jeder andere 26."],
        ["Wie viel zählt die Pik-Dame?", "13 Punkte, so viel wie alle Herzen zusammen. Deshalb geben die meisten sie weiter oder werfen sie in einen Stich, den sie nicht gewinnen können."],
        ["Wann darf man Herz ausspielen?", "Erst wenn Herz gebrochen ist, also in einem früheren Stich schon ein Herz abgeworfen wurde. Hast du nur noch Herzen, darfst du trotzdem eins ausspielen."],
        ["Was ist das Tagesblatt?", "Jeden Tag bekommen alle dieselben Karten und dieselben getauschten Karten. Par ist, wie viele Punkte Hops auf deinem Platz holt; schaffst du so viele oder weniger, schlägst du Par."],
        ["Kann ich Hearts online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, 2, 3 oder 4 Spieler, und schick den Link. Hops und seine Freunde füllen freie Plätze, und der Tisch prüft jeden Zug."],
      ],
    },
    spades: {
      intro:
        "Spiel Spades kostenlos online im Team mit Hops, der Schildkröte, gegen Pip und Shelly. Sag an, wie viele Stiche du machst, bediene die Farbe und stich mit Pik, das jede andere Farbe schlägt. Erfüllt euer Team die Ansage, gibt es 10 Punkte pro Stich; vermeide zu viele Überstiche oder sag Null an und mach gar keinen Stich. Das erste Team mit 500 Punkten gewinnt, im kurzen Spiel mit 250. Wähle Leicht, Mittel oder Schwer, probier das Tagesblatt oder spiel Spades online mit Freunden.",
      howTo: [
        "Jeder bekommt 13 Karten. Du sitzt unten, dein Partner Hops dir gegenüber; Pip und Shelly sind das andere Team.",
        "Sag an, wie viele Stiche du machen willst, von 1 bis 13, oder Null, wenn du keinen machen willst. Deine Ansage und die von Hops ergeben zusammen den Kontrakt eures Teams.",
        "Der Spieler links vom Geber spielt aus. Bediene die ausgespielte Farbe, wenn du kannst; sonst darfst du jede Karte spielen, auch ein Pik zum Stechen.",
        "Das höchste Pik gewinnt den Stich, oder wenn kein Pik fiel, die höchste Karte der ausgespielten Farbe. Pik darf erst ausgespielt werden, wenn schon einmal Pik auf eine andere Farbe gespielt wurde.",
        "Erfüllt ihr den Kontrakt, gibt es 10 Punkte pro angesagtem Stich und 1 Punkt pro Überstich. Verfehlt ihr ihn, verliert ihr 10 Punkte pro angesagtem Stich. Je 10 Überstiche kosten 100 Punkte.",
        "Eine Null bringt 100 Punkte, wenn der Spieler keinen Stich macht, und kostet 100, wenn er einen macht. Die blinde Null, angesagt ohne die Karten anzusehen, zählt 200 und ist nur erlaubt, wenn dein Team 100 Punkte oder mehr zurückliegt.",
      ],
      tips: [
        "Zähl sichere Stiche: Asse, geschützte Könige (mit einer weiteren Karte der Farbe) und hohe Pik. Für eine lange Pikfarbe kommt etwa einer dazu; sag lieber etwas zu wenig an als zu viel.",
        "Hör auf Hops' Ansage. Sagt er viel an, braucht euer Team weniger Stiche von dir; sagt er Null, nimm du die Stiche, die ihm zufallen könnten.",
        "Kurz in einer Farbe? Ist sie weg, kannst du sie mit einem kleinen Pik stechen. Eine oder zwei Karten einer Farbe sind einen Stich wert, wenn du Pik übrig hast.",
        "Sammle keine Überstiche, die du nicht brauchst. Steht der Kontrakt, spiel niedrig und lass das andere Team die Stiche machen.",
        "Bring die Gegner zu Fall: Brauchen sie jeden Stich, halte deine hohen Karten zurück und stich ihre Gewinner.",
        "Null ansagen? Das klappt am besten ohne Asse und Könige, mit wenig Pik und niedrigen Karten in jeder Farbe. Wirf deine höchsten Karten ab, wann immer du nicht bedienen kannst.",
        "Am Lernen? Drück Zeig's mir: Hops schlägt eine Ansage vor oder hebt die Karte zum Spielen hervor und sagt in einer Zeile, warum. Spiele mit Hilfe sind Übung und zählen nicht als Siege.",
      ],
      faq: [
        ["Wie spielt man Spades?", "Vier Spieler in zwei Zweierteams sagen an, wie viele Stiche sie machen. Dann werden 13 Stiche gespielt, wobei man bedient, wenn man kann; Pik ist immer Trumpf. Erfüllt euer Team die Ansage, gibt es 10 Punkte pro Stich. Das erste Team mit 500 Punkten gewinnt."],
        ["Wie wird bei Spades gezählt?", "Ein Team, das seine Ansage erfüllt, bekommt 10 Punkte pro angesagtem Stich und 1 Punkt pro Überstich. Ein Team, das sie verfehlt, verliert 10 Punkte pro angesagtem Stich. Null zählt +100 oder −100, blinde Null +200 oder −200."],
        ["Was sind Überstiche bei Spades?", "Überstiche (englisch Bags) sind die Stiche, die ein Team über seine Ansage hinaus macht. Jeder bringt 1 Punkt, aber je 10 Überstiche kosten 100 Punkte, deshalb lohnt es sich selten, sie absichtlich zu sammeln."],
        ["Wann darf man Pik ausspielen?", "Erst wenn Pik gebrochen ist, also jemand ein Pik auf eine andere Farbe gespielt hat, weil er nicht bedienen konnte. Hast du nur noch Pik, darfst du trotzdem eins ausspielen."],
        ["Was ist das Tagesblatt?", "Jeden Tag bekommen alle dieselben Spades-Karten und spielen eine Runde mit Hops. Par ist die Punktzahl, die Hops' Team auf deinem Platz schafft; erreiche sie oder schlag sie."],
        ["Kann ich Spades online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, und schick den Link. Zu zweit spielt ihr gegeneinander, jeder mit einem von Hops' Freunden als Partner; zu viert zwei gegen zwei. Hops und seine Freunde füllen freie Plätze. Schnelles Spiel findet dir einen anderen Spieler."],
      ],
    },
    pyramid: {
      intro:
        "Spiel Solitär Pyramide kostenlos online: 28 offene Karten bilden eine Pyramide aus sieben Reihen, und du räumst sie ab, indem du freie Kartenpaare mit der Summe 13 ablegst. Ein König zählt allein 13. Jedes Spiel hier wurde von einem Löser geprüft und ist lösbar. Wähle Leicht, Mittel oder Schwer (wie oft du durch den Stapel darfst) oder spiel das Tagesblatt.",
      howTo: [
        "Lege zwei freie Karten ab, die zusammen 13 ergeben. Ass zählt 1, Bube 11 und Dame 12, die Paare sind also Ass+Dame (Q), 2+Bube (J), 3+10, 4+9, 5+8 und 6+7. Ein König ist allein 13: Tippe ihn an, und er ist weg.",
        "Eine Pyramidenkarte ist frei, wenn keine Karte auf ihr liegt. Verdeckte Karten sind abgedunkelt, so siehst du sofort, was spielbar ist.",
        "Tippe eine Karte und dann ihre Partnerin an, oder zieh die eine auf die andere. Auf Leicht leuchten die Partner der gewählten Karte auf.",
        "Tippe auf den Stapel, um eine Karte auf die Ablage daneben zu legen. Die oberste Karte der Ablage ist auch spielbar: mit einer Pyramidenkarte als Paar oder allein, wenn es ein König ist.",
        "Ist der Stapel leer, tippe darauf, um die Ablage umzudrehen und noch einmal durchzugehen: auf Leicht beliebig oft, auf Mittel und im Tagesblatt zweimal, auf Schwer einmal. Das Abzeichen am Stapel zeigt, wie oft noch.",
        "Räum alle 28 Pyramidenkarten ab, um zu gewinnen. Karten, die im Stapel bleiben, zählen nicht.",
      ],
      tips: [
        "Lege zuerst Paare innerhalb der Pyramide ab. Ablagekarten kommen beim nächsten Durchgang wieder; Pyramidenkarten verschwinden nur, wenn du sie paarst.",
        "Arbeite dich von unten nach oben: Jede untere Karte verdeckt zwei darüber, also macht das Abräumen der unteren Reihen am meisten frei.",
        "Schau vor jedem Paar, was es freilegt. Gibt es zwei Möglichkeiten, nimm die, die mehr Karten oder genau die benötigten freilegt.",
        "Vorsicht bei zwei Karten eines Paars, die sich gegenseitig blockieren, etwa eine 4 auf der einzigen 9. Dafür brauchst du die anderen 4er und 9er, verschwende sie nicht anderswo.",
        "Auf Mittel und Schwer: Nutze eine passende Ablagekarte sofort, denn ohne Durchgänge kommt sie nicht wieder.",
        "Festgefahren? Drück Zeig's mir: Hops fragt den Löser nach einem Zug, der das Spiel lösbar hält, hebt ihn hervor und sagt in einer Zeile, warum. Gibt es keinen Weg mehr zum Sieg, rät er dir, ein paar Züge zurückzunehmen.",
      ],
      faq: [
        ["Wie spielt man Solitär Pyramide?", "Lege freie Kartenpaare mit der Summe 13 ab (Ass 1, Bube 11, Dame 12); Könige gehen allein. Zieh Karten vom Stapel, wenn du neue Partner brauchst, und räum alle 28 Pyramidenkarten ab, um zu gewinnen."],
        ["Welche Karten ergeben bei Solitär Pyramide 13?", "Ass und Dame, 2 und Bube, 3 und 10, 4 und 9, 5 und 8, 6 und 7. Ein König zählt allein 13."],
        ["Ist jedes Spiel Solitär Pyramide lösbar?", "Nein, viele zufällige Spiele sind nicht lösbar. Auf GameLake wurde jedes Spiel mit den Regeln seiner Stufe von einem Löser geprüft, also ist jedes lösbar."],
        ["Wie oft darf ich durch den Stapel?", "Auf Leicht beliebig oft, auf Mittel und im Tagesblatt zweimal, auf Schwer einmal."],
        ["Was ist die Tagespyramide?", "Jeden Tag bekommen alle dasselbe Spiel, mit den Regeln von Mittel. Räum es ab, um deine Serie zu halten und deine Zeit mit Freunden zu vergleichen."],
        ["Ist Solitär Pyramide kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
      ],
    },
    toepen: {"intro": "Spiel Toepen kostenlos online, das niederländische Kneipenspiel, bei dem nur der letzte Stich zählt und das Bluffen den halben Spaß ausmacht. Du trittst mit je vier Karten gegen Pip, Hops und Shelly an: Wer den vierten Stich macht, gewinnt die Runde, und alle anderen bekommen Strafpunkte. Klopfe (Toep!), um den Einsatz zu erhöhen, und beobachte, wer mitgeht und wer passt. Wer das Limit erreicht, ist raus; wer zuletzt übrig bleibt, gewinnt. Von leicht bis schwer, oder spiel Toepen online mit Freunden.", "howTo": ["32 Karten, von der 7 bis zum Ass. Jeder bekommt 4 Karten und spielt für sich allein; es wird im Uhrzeigersinn gespielt.", "Die Rangfolge in jeder Farbe lautet 10, 9, 8, 7, Ass, König, Dame, Bube: Die 10 ist die höchste Karte, der Bube die niedrigste. Trumpf gibt es nicht.", "Bediene die Farbe, wenn du kannst; sonst spielst du eine beliebige Karte. Die höchste Karte der ausgespielten Farbe macht den Stich und spielt den nächsten aus.", "Nur der vierte Stich zählt: Wer ihn macht, gewinnt die Runde, und alle anderen, die noch dabei sind, bekommen Strafpunkte in Höhe des Einsatzes.", "Wenn du dran bist, darfst du klopfen (Toep!): Der Einsatz steigt um 1. Die anderen gehen dann mit oder passen; Passen kostet den Einsatz von vor dem Klopfen. Zweimal hintereinander klopfen geht nicht.", "Schmutzige Wäsche: Bestehen deine vier Karten nur aus Assen und Bildern, darfst du sie zeigen und vor Spielbeginn vier neue Karten nehmen.", "Bei 10 Strafpunkten (oder 15) bist du raus. Wer als Letzter übrig bleibt, gewinnt das Spiel."], "tips": ["Heb dir deine stärkste Karte für den letzten Stich auf und wirf mit den ersten drei Stichen schwache Karten ab.", "Wer den dritten Stich macht, spielt den letzten aus: Mit einer 10 auf der Hand ist das oft schon die ganze Runde.", "Klopfe, wenn du die 10 einer Farbe hast, die du ausspielen kannst, oder um die anderen mit einem Bluff zum Passen zu bringen, solange der Einsatz noch niedrig ist.", "Pass früh, wenn der Einsatz günstig ist und deine Karten schlecht sind; mit einer schwachen Hand mitzugehen kann gleich mehrere Punkte kosten.", "Achte darauf, wer passt: Sind die starken Spieler erst raus, kann auch eine mittlere Karte den letzten Stich gewinnen.", "Du lernst noch? Drück auf Erklär's mir: Hops sagt dir, ob du klopfen, mitgehen oder passen sollst, oder markiert die Karte, die du spielen solltest, mit der Begründung in einer Zeile."], "faq": [["Wie spielt man Toepen?", "Jeder bekommt vier Karten, und es werden vier Stiche gespielt, wobei man die Farbe bedient, wenn man kann. Nur der letzte Stich zählt: Wer ihn macht, gewinnt die Runde, und die anderen bekommen Strafpunkte. Wer an der Reihe ist, darf klopfen und den Einsatz erhöhen; die anderen gehen mit oder passen. Bei 10 Strafpunkten ist man raus, und wer zuletzt übrig bleibt, gewinnt."], ["Was ist die höchste Karte beim Toepen?", "Die 10. Die Rangfolge lautet 10, 9, 8, 7, Ass, König, Dame, Bube, der Bube ist also die niedrigste Karte."], ["Was bedeutet Klopfen (Toepen)?", "Beim Klopfen steigt der Einsatz um einen Punkt. Alle anderen entscheiden dann, ob sie mitgehen und den höheren Einsatz riskieren oder passen und den Einsatz von vor dem Klopfen nehmen."], ["Was ist schmutzige Wäsche (vuile was)?", "Eine Hand nur aus Assen, Königen, Damen und Buben. Vor Spielbeginn darfst du sie zeigen und vier neue Karten nehmen."], ["Kann ich Toepen online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, und schick den Link weiter. Zwei bis vier Personen können mitspielen; Hops besetzt jeden freien Platz."], ["Ist Toepen kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."]]},
    plump: {"intro": "Spiel Oh Hell kostenlos online, das Kartenspiel, bei dem du genau ansagst, wie viele Stiche du machst. Gegen Pip, Hops und Shelly gibt es in jeder Runde eine Karte weniger, von 10 bis 1 und wieder zurück. Zähl deine Gewinnkarten, sag an und hol dann genau so viele Stiche: Ein Stich zu viel ist genauso schlecht wie einer zu wenig. Spiel Oh Hell mit aufgedecktem Trumpf oder wechsle zu den schwedischen Plump-Regeln (ohne Trumpf) oder zur niederländischen Boerenbridge, allein oder online mit Freunden.", "howTo": ["Gespielt wird mit einem normalen 52-Blatt, das Ass ist die höchste Karte. Jeder spielt für sich, reihum im Uhrzeigersinn.", "In Runde 1 bekommt jeder 10 Karten, in Runde 2 sind es 9, und so weiter bis 1, danach wieder hoch bis 10 (19 Runden, im kurzen Spiel 10).", "Die oberste Karte des Stapels wird aufgedeckt: Ihre Farbe ist in dieser Runde Trumpf (bei Plump gibt es keinen Trumpf).", "Links vom Geber beginnend sagt jeder an, wie viele Stiche er macht. Der Geber sagt zuletzt an und darf die Ansagen nicht so ergänzen, dass die Summe der Stichzahl entspricht.", "Bediene, wenn du kannst, sonst spiel eine beliebige Karte. Der höchste Trumpf sticht, sonst gewinnt die höchste Karte der ausgespielten Farbe.", "Erfüllst du deine Ansage genau, bekommst du 10 Punkte plus die Stiche. Verfehlst du sie, auch nur um einen Stich, gibt es in dieser Runde keine Punkte.", "Nach der letzten Runde gewinnt, wer die meisten Punkte hat."], "tips": ["Zähl Asse und hohe Trümpfe als sichere Stiche; Könige nur, wenn du in der Farbe noch Begleitkarten hast oder bei wenigen Karten.", "Mit lauter kleinen Karten ist eine Ansage von null oft das Beste: Wirf dann deine höchsten Karten ab, wenn du nicht stechen kannst.", "Hast du deine Stiche zusammen, unterspiele: Leg unter die stechende Karte und werde deine hohen Karten auf Stichen der anderen los.", "Wegen der Regel für den Geber verfehlt immer jemand am Tisch seine Ansage: Achte darauf, wer noch Stiche braucht und wer keine mehr will.", "Du lernst noch? Tippe auf „Zeig mir’s“: Hops schlägt dir eine Ansage samt Begründung vor oder markiert die Karte, die du spielen solltest."], "faq": [["Wie spielt man Oh Hell?", "In jeder Runde bekommen alle gleich viele Karten und sagen an, wie viele Stiche sie machen. Dann werden die Stiche gespielt, und man bedient, wenn man kann. Nur wer genau seine Ansage erreicht, punktet: 10 Punkte plus die Zahl der Stiche. Die Kartenzahl ändert sich in jeder Runde, und am Ende gewinnt die höchste Gesamtpunktzahl."], ["Warum darf der Geber nicht jede Zahl ansagen?", "Der Geber sagt zuletzt an und darf die Ansagen nicht so ergänzen, dass die Summe der Stichzahl entspricht. So verfehlt in jeder Runde mindestens ein Spieler am Tisch seine Ansage."], ["Was ist Plump?", "Die schwedische Variante: ohne Trumpf, wer am höchsten ansagt, spielt aus, eine genaue Ansage bringt 10 Punkte plus die Stiche, und eine erfüllte Null-Ansage bringt 5 Punkte."], ["Was ist Boerenbridge?", "Die niederländische Variante: mit aufgedecktem Trumpf, für eine genaue Ansage gibt es 10 Punkte plus 2 pro Stich, und für jeden Stich Abweichung werden 2 Punkte abgezogen."], ["Kann ich online mit Freunden spielen?", "Ja. Wähle Online, dann Gegen Freund spielen, und schick den Link weiter. Zwei bis vier Personen können mitspielen, Hops besetzt jeden freien Platz. Wer das Spiel erstellt, legt Regeln und Länge fest."], ["Ist das kostenlos?", "Ja. Du spielst gratis im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."]]},
    klaverjassen: {"intro": "Spiel Klaverjassen kostenlos online, das niederländische Kartenspiel aus dem Café, mit der Schildkröte Hops als Partner gegen Pip und Shelly. Wähle den Trumpf, bediene die Farbe, trumpfe und übertrumpfe und sammle Roem für Reihen, Stuk und vier Gleiche in einem Stich. Das Team, das den Trumpf gewählt hat, muss mehr als die Hälfte der Punkte holen, sonst ist es nat. Spiel ein ganzes Spiel über 16 Runden (oder 8) nach Rotterdam- oder Amsterdam-Regeln, von Leicht bis Schwer, oder spiel Klaverjassen online mit Freunden.", "howTo": ["32 Karten, von der 7 bis zum Ass. Du und Hops (gegenüber) spielt gegen Pip und Shelly. Jeder bekommt 8 Karten, gespielt wird im Uhrzeigersinn.", "Eine Farbe wird aufgedeckt. Reihum spielt jeder sie als Trumpf oder passt. Passen alle vier, muss der erste Spieler (links vom Geber) eine andere Farbe wählen. Bei der Option Zwang wählt immer der erste Spieler.", "Bediene die Farbe. Wird Trumpf ausgespielt, spiel einen höheren Trumpf, wenn du kannst. Kannst du nicht bedienen, musst du trumpfen, und übertrumpfen, falls schon jemand getrumpft hat. Untertrumpfen darfst du nur, wenn du ausschließlich Trümpfe hast.", "Rotterdam-Regeln: Wer nicht bedienen kann, muss immer trumpfen. Amsterdam-Regeln: Macht dein Partner gerade den Stich, darfst du jede Karte spielen.", "Trümpfe: Bube 20, 9 14, Ass 11, 10 10, König 4, Dame 3. Andere Farben: Ass 11, 10 10, König 4, Dame 3, Bube 2. Der letzte Stich bringt 10 extra: insgesamt 162 Punkte.", "Roem in einem Stich bekommt, wer ihn gewinnt: drei Karten in Folge 20, vier in Folge 50, König + Dame im Trumpf (Stuk) 20, vier Asse, Zehnen, Könige oder Damen 100, vier Buben 200.", "Das Team, das den Trumpf gewählt hat, muss mehr als die Hälfte aller Punkte holen, Roem eingeschlossen, sonst ist es nat: Die anderen bekommen 162 plus alle Roem-Punkte. Alle 8 Stiche zu holen ist ein Pit: 100 Roem extra. Nach 16 Runden gewinnt, wer insgesamt mehr Punkte hat."], "tips": ["Spiel mit dem Buben im Trumpf und mindestens zwei weiteren Trümpfen, am besten mit der 9. Ohne den Buben brauchst du ein sehr starkes Blatt.", "Hat dein Team den Trumpf gewählt, spiel früh Trümpfe aus, um sie den Gegnern aus der Hand zu ziehen, und hol dir dann deine Asse.", "Wenn Hops den Stich sicher hat, gib Punkte dazu: eine 10 oder ein Ass, das du entbehren kannst, oder eine Karte, die Roem bringt.", "Achte aufs Roem, wenn das andere Team den Stich holt: Gib ihm keine Reihe und kein Stuk, wenn du etwas anderes spielen kannst.", "Zähl die Trümpfe: Es gibt 8. Sind Bube und 9 gefallen, ist dein Trumpf-Ass der höchste Trumpf.", "Du lernst noch? Tipp auf „Erklär mir's“: Hops schlägt vor, ob du spielen oder passen sollst, oder markiert die Karte, die du spielen solltest, und sagt dir in einer Zeile, warum. Spiele mit Hilfe sind zum Üben da und zählen nicht als Siege."], "faq": [["Wie spielt man Klaverjassen?", "Klaverjassen spielen vier Spieler in zwei Teams mit 32 Karten. Ein Team wählt den Trumpf, dann spielen alle 8 Stiche, bedienen die Farbe und trumpfen, wenn sie nicht bedienen können. Die Kartenpunkte ergeben pro Runde 162, dazu kommt Roem. Das Team, das den Trumpf gewählt hat, muss mehr als die Hälfte holen, und nach 16 Runden gewinnt das Team mit den meisten Punkten."], ["Was ist Roem beim Klaverjassen?", "Bonuspunkte für Kombinationen in einem Stich, die das Team bekommt, das ihn gewinnt: drei Karten in Folge in einer Farbe 20, vier in Folge 50, König und Dame im Trumpf (Stuk) 20, vier Asse, Zehnen, Könige oder Damen 100 und vier Buben 200. Die Reihenfolge für Folgen ist 7 8 9 10 B D K A."], ["Was bedeutet nat?", "Holt das Team, das den Trumpf gewählt hat, nicht mehr als die Hälfte aller Punkte (Karten plus Roem), ist es nat: Es bekommt in dieser Runde nichts, und das andere Team bekommt alle 162 Punkte plus das gesamte Roem."], ["Was ist ein Pit?", "Alle 8 Stiche zu holen. Ein Pit bringt 100 Roem zusätzlich zu den 162 Kartenpunkten."], ["Was ist der Unterschied zwischen Rotterdam- und Amsterdam-Regeln?", "Nach Rotterdam-Regeln musst du immer trumpfen, wenn du nicht bedienen kannst. Nach Amsterdam-Regeln musst du nicht trumpfen, wenn dein Partner den Stich schon gewinnt. Untertrumpfen ist in beiden Varianten verboten, außer du hast nur noch Trümpfe."], ["Kann ich Klaverjassen online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, und schick den Link. Zu viert spielt ihr zwei gegen zwei; zu zweit oder zu dritt besetzen Hops und seine Freunde die freien Plätze. Online-Spiele gehen über 8 Runden (16, wenn der Gastgeber das wählt), nach Rotterdam- oder Amsterdam-Regeln."], ["Ist Klaverjassen kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."]]},
    belote: {
      intro:
        "Spiel Belote kostenlos online, das klassische französische Kartenspiel, im Team mit Hops, der Schildkröte, gegen Pip und Shelly. Nimm die Farbe der aufgedeckten Karte als Trumpf oder passe, bediene die Farbe, trumpfe, wenn du musst, und sag Belote und Rebelote mit König und Dame in Trumpf. Das Team, das genommen hat, muss mehr Punkte machen als die Verteidiger, sonst ist es dedans. Das erste Team mit 1000 Punkten gewinnt (oder 500 bzw. 1500). Wähle Leicht, Mittel oder Schwer, schalte Meldungen ein oder spiel Belote online mit Freunden.",
      howTo: [
        "32 Karten, 7 bis Ass. Du und Hops (gegenüber) gegen Pip und Shelly. Jeder bekommt 5 Karten, die nächste wird aufgedeckt.",
        "Nimm die Farbe der aufgedeckten Karte als Trumpf oder passe. Passen alle, darfst du in der zweiten Runde eine andere Farbe wählen.",
        "Wer nimmt, bekommt die aufgedeckte Karte und 2 weitere, die anderen 3. Gespielt wird nach rechts.",
        "Farbe bedienen. Sonst trumpfen, außer Hops liegt vorn. Einen Gegner übertrumpfen, wenn du kannst; bei Trumpf höher gehen.",
        "Trumpf: Bube 20, 9 14, Ass 11, 10 10, König 4, Dame 3. Sonst: Ass 11, 10 10, König 4, Dame 3, Bube 2. Letzter Stich +10: 162 insgesamt.",
        "König + Dame in Trumpf: Belote, +20. Die Nehmer müssen die Verteidiger übertreffen, sonst dedans (162 für die anderen). Alle 8 Stiche: Capot, 252.",
      ],
      tips: [
        "Nimm mit dem Trumpf-Buben und mindestens zwei weiteren Trümpfen, am besten der 9 oder dem Ass. Ohne Buben brauchst du ein sehr starkes Blatt.",
        "Hat dein Team genommen, spiel früh Trumpf, um den Gegnern die Trümpfe zu ziehen, und hol dann deine Asse.",
        "Macht Hops den Stich sicher, schmier ihm Punkte: wirf eine 10 oder ein Ass, das du nicht brauchst.",
        "Spiel keine 10 aus, solange das Ass der Farbe noch draußen ist: das wären 21 Punkte für die Gegner.",
        "Zähl die Trümpfe mit: es gibt 8. Sind Bube und 9 gefallen, ist dein Trumpf-Ass das höchste.",
        "Am Lernen? Drück Zeig's mir: Hops sagt, ob du nehmen oder passen sollst, oder hebt die Karte zum Spielen hervor, und erklärt in einer Zeile, warum. Spiele mit Hilfe sind Übung und zählen nicht als Siege.",
      ],
      faq: [
        ["Wie spielt man Belote?", "Belote spielen vier Personen in zwei Teams mit 32 Karten. Nachdem Trumpf bestimmt ist, werden 8 Stiche gespielt: Farbe bedienen, sonst trumpfen. Die Karten zählen 162 Punkte pro Spiel, und das Team, das genommen hat, muss mehr machen als das andere. Das erste Team mit 1000 Punkten gewinnt."],
        ["Was zählen die Karten bei Belote?", "In Trumpf: Bube 20, 9 14, Ass 11, 10 10, König 4, Dame 3, 8 und 7 nichts. In den anderen Farben: Ass 11, 10 10, König 4, Dame 3, Bube 2, 9, 8 und 7 nichts. Der letzte Stich bringt 10 Punkte extra."],
        ["Was bedeutet Belote und Rebelote?", "Wer König und Dame in Trumpf hat, bekommt 20 Punkte. Beim Ausspielen der ersten der beiden Karten sagt man Belote, bei der zweiten Rebelote."],
        ["Was heißt dedans bei Belote?", "Macht das Team, das Trumpf bestimmt hat, nicht mehr Punkte als die Verteidiger, ist es dedans: Die Verteidiger bekommen alle 162 Punkte (und die Meldungen). Bei Gleichstand schreiben die Verteidiger ihre Punkte, und die Punkte der Nehmer gehen an die Gewinner des nächsten Spiels."],
        ["Was ist ein Capot?", "Alle 8 Stiche machen. Das Team mit Capot bekommt 252 statt 162 Punkte."],
        ["Gibt es Meldungen?", "Standardmäßig wird ohne Meldungen gespielt, wie in den meisten Online-Räumen. Schalte sie vor dem Spiel ein, dann zählen Folgen von 3 (20), 4 (50) und 5 Karten (100) und vier Gleiche (100 bis 200 für vier Buben)."],
        ["Kann ich Belote online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, und schick den Link. Zu viert spielt ihr zwei gegen zwei; zu zweit oder zu dritt füllen Hops und seine Freunde die freien Plätze. Online-Spiele gehen bis 500 Punkte. Schnelles Spiel findet dir andere Spieler."],
      ],
    },
    chinesecheckers: {
      intro:
        "Spiel Sternhalma kostenlos online mit 2, 3, 4 oder 6 Spielern: Tippe auf Spielen und das Spiel findet deine Gegner, oder spielt alle an einem Gerät. Spring mit deinen zehn Murmeln über den sechszackigen Stern und füll als Erster das Dreieck auf der anderen Seite. Du kannst auch online mit Freunden spielen: Schick deinen Code, und sie machen auf jedem Handy oder Computer mit.",
      howTo: [
        "Wähle 2, 3, 4 oder 6 Spieler und tippe in der Mitte des Sterns auf Spielen: Die Spitze jedes Spielers leuchtet auf, sobald er sich setzt. Mit Ein Gerät spielen alle an einem Handy oder Computer.",
        "Zieh in deinem Zug eine Murmel: Tippe sie an (oder zieh sie) und dann auf einen goldenen Ring. Wählst du einen Sprung, ist jeder Sprung der Kette auf dem Brett nummeriert.",
        "Ein Schritt bringt die Murmel in ein freies Loch direkt daneben. Ein Sprung geht über eine Murmel beliebiger Farbe hinweg in das freie Loch direkt dahinter.",
        "Nach einem Sprung darfst du vom Landeplatz aus weiterspringen, so oft es geht und in jede Richtung. Übersprungene Murmeln bleiben liegen: Geschlagen wird nicht.",
        "Wer zuerst das Dreieck gegenüber seinem Start füllt, gewinnt. Stehen in deinem Ziel noch fremde Murmeln, gewinnst du, sobald alle Löcher dort besetzt sind und mindestens eine Murmel davon dir gehört.",
      ],
      tips: [
        "Bau Leitern: Murmeln in einer Reihe mit je einem Loch Abstand erlauben lange Sprungketten über den ganzen Stern.",
        "Lass keine Murmel zurück. Ein Nachzügler kostet am Ende viele langsame Schritte.",
        "Fremde Murmeln sind auch gute Sprungbretter: Jede Farbe darf übersprungen werden.",
        "Füll zuerst die Spitze deines Zieldreiecks, damit die nachrückenden Murmeln noch Platz haben.",
        "Hol deine Murmeln früh aus dem Startdreieck: Nach der modernen Regel können Murmeln, die zu Hause bleiben, einem Gegner beim Gewinnen helfen.",
        "Keine Idee? Tippe auf Zeig's mir, und Hops zeigt dir einen guten Zug und sagt, warum, zum Beispiel wie viele Reihen dich eine Sprungkette nach vorn bringt.",
        "Um online mit Freunden zu spielen, schick den Code vom Startbildschirm: Er ist fertig, sobald die Seite offen ist. Jeder Zug hat eine Uhr, und wenn jemand geht, übernimmt ein anderer Spieler den Platz.",
      ],
      faq: [
        ["Wie spielt man Sternhalma?", "Jeder Spieler hat 10 Murmeln in einer Spitze des Sterns. Reihum zieht man eine Murmel: einen Schritt in ein Nachbarloch oder Sprünge über einzelne Murmeln in die freien Löcher dahinter, so viele hintereinander wie möglich. Wer zuerst die gegenüberliegende Spitze füllt, gewinnt."],
        ["Darf man über die eigenen Murmeln springen?", "Ja. Du darfst über jede einzelne Murmel springen, eigene oder fremde, solange das Loch direkt dahinter frei ist. Geschlagen wird nicht."],
        ["Darf man in einem Zug erst gehen und dann springen?", "Nein. Ein Zug ist entweder ein Schritt oder ein oder mehrere Sprünge hintereinander. Nach einem Schritt ist der Zug vorbei."],
        ["Was, wenn ein Gegner Murmeln in meinem Zieldreieck stehen lässt?", "GameLake nutzt die übliche moderne Regel gegen Blockieren: Du gewinnst, sobald alle Löcher deines Zieldreiecks besetzt sind und mindestens eine dieser Murmeln dir gehört. Wer Murmeln im Ziel eines anderen parkt, kann ihn also nicht aufhalten."],
        ["Darf eine Murmel das Zieldreieck wieder verlassen?", "Nein. Hat eine Murmel dein Zieldreieck erreicht, darf sie sich darin noch bewegen, aber nicht mehr hinaus."],
        ["Wie viele können mitspielen?", "Zwei, drei, vier oder sechs. Zu zweit startet man in gegenüberliegenden Spitzen, zu dritt in jeder zweiten, zu viert in zwei gegenüberliegenden Paaren, und zu sechst ist der ganze Stern voll. Die Karte jedes Spielers steht an seiner Spitze, mit zehn Punkten für die Murmeln im Ziel."],
        ["Kommt Sternhalma aus China?", "Nein. Es wurde 1892 in Deutschland als Stern-Halma erfunden, eine sternförmige Version des älteren Spiels Halma. Den Namen Chinese Checkers gaben ihm amerikanische Händler Ende der 1920er-Jahre."],
        ["Gegen wen spiele ich?", "Tippe auf Spielen und das Spiel findet Gegner für die gewählte Spielerzahl. Jede Partie bringt neue Spieler auf deinem Niveau. Wähle Ein Gerät, um mit Freunden an einem Bildschirm zu spielen; dort kann Hops dir einen guten Zug zeigen."],
        ["Kann ich Sternhalma online mit Freunden spielen?", "Ja. Schick den Code oder den Link vom Startbildschirm; bis zu sechs Leute passen an einen Tisch. Ein Konto brauchst du nicht."],
        ["Ist Sternhalma kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto. Dein Spiel wird gespeichert, wenn du mittendrin aufhörst."],
      ],
    },
    batak: {
      intro:
        "Spiel Batak kostenlos online, das beliebteste Stichspiel der Türkei, gegen Hops, die Schildkröte, und seine Teichfreunde Shelly und Pip. Gewinne das Reizen, bestimme Trumpf und mach mindestens so viele Stiche, wie du geboten hast, sonst fällst du durch und verlierst dein Gebot. Spiel Batak mit Reizen (İhaleli Batak, jeder für sich) oder Batak zu zweit (Eşli Batak) mit Hops, wähle Leicht, Mittel oder Schwer, probier das Tagesblatt oder spiel online mit bis zu drei Freunden. Wer Spades oder Whist kennt, fühlt sich sofort zu Hause.",
      howTo: [
        "Jeder bekommt 13 Karten. Gespielt wird nach rechts (gegen den Uhrzeigersinn), wie in der Türkei, und der Spieler rechts vom Geber bietet zuerst.",
        "Das Reizen: Sag an, wie viele Stiche du machst, mehr als das letzte Gebot, oder passe. Gebote beginnen bei 4 (zu zweit bei 7) und gehen bis 13. Wer passt, ist raus; passen alle anderen, muss der Geber es mit 4 nehmen.",
        "Wer am höchsten bietet, bestimmt die Trumpffarbe und spielt zum ersten Stich aus. Trumpf darf erst ausgespielt werden, wenn schon einer gefallen ist, außer du hast nur noch Trümpfe.",
        "Bediene die ausgespielte Farbe und geh über die höchste Karte dieser Farbe auf dem Tisch, wenn du kannst. Ohne die Farbe musst du stechen, wenn möglich übertrumpfen. Hast du beides nicht, spiel eine beliebige Karte.",
        "Den Stich gewinnt der höchste Trumpf, sonst die höchste Karte der ausgespielten Farbe. Jeder Stich zählt 1 Punkt. Wer das Spiel hat und sein Gebot schafft, schreibt alle Stiche; wer es nicht schafft, fällt durch und verliert das Gebot. Die anderen schreiben ihre Stiche.",
        "Ein Spiel hat 3, 5 oder 10 Runden (zu Beginn 5). Die höchste Summe gewinnt; bei Gleichstand an der Spitze gibt es eine Runde mehr.",
      ],
      tips: [
        "Zähl Stiche mit deiner besten Farbe als Trumpf: Asse, Könige mit Ass daneben, die hohen Trümpfe und einen mehr für jeden Trumpf ab dem sechsten. Biete nur, was du zählen kannst.",
        "Das Spiel zu gewinnen ist viel wert: Du bestimmst Trumpf und spielst aus. Aber Durchfallen kostet das ganze Gebot; mit einem mittleren Blatt lass andere spielen und sammle deine Stiche.",
        "Hast du das Spiel, zieh früh Trümpfe: Sobald Trumpf gefallen ist, spiel deine hohen Trümpfe aus, bis die anderen keine mehr haben. Dann sind deine Asse und deine lange Farbe sicher.",
        "Nutze den Überstechzwang: Spiel eine kleine Karte aus, und alle, die die Farbe haben, müssen höher gehen, sodass ihre Könige und Damen früh fallen.",
        "Achte darauf, wer nicht höher kann: Wer mit einer kleinen Karte bedient, hat gezeigt, dass er in dieser Farbe nichts Höheres hat.",
        "Kurz in einer Farbe? Ist sie weg, musst du stechen, und deine kleinen Trümpfe machen Stiche.",
        "Am Lernen? Tippe auf Zeig's mir: Hops schlägt das Gebot, den Trumpf oder die Karte vor und sagt in einem Satz, warum. Spiele mit Hilfe zählen als Übung, nicht als Sieg.",
      ],
      faq: [
        ["Wie spielt man Batak?", "Vier Spieler bekommen je 13 Karten und bieten, wie viele Stiche sie machen. Wer am höchsten bietet, bestimmt Trumpf und spielt aus. Man muss bedienen und über die Karte auf dem Tisch gehen, wenn man kann, und stechen, wenn man die Farbe nicht hat. Der Spielmacher schreibt seine Stiche, wenn er sein Gebot schafft, sonst verliert er das Gebot; die anderen schreiben ihre Stiche."],
        ["Was ist İhaleli Batak?", "Das ist Batak mit Reizen, die beliebteste Variante in der Türkei: Man bietet um das Recht, Trumpf zu bestimmen, und jeder spielt für sich. Auf GameLake beginnen die Gebote bei 4, dem üblichen Online-Minimum."],
        ["Muss man bei Batak höher spielen?", "Ja. Hast du die ausgespielte Farbe, musst du über die höchste Karte dieser Farbe auf dem Tisch gehen, wenn du kannst. Ohne die Farbe musst du stechen, und übertrumpfen, wenn schon ein Trumpf liegt und du ihn schlagen kannst."],
        ["Wann darf man Trumpf ausspielen?", "Erst wenn in einem früheren Stich schon ein Trumpf gefallen ist, oder wenn du nur noch Trümpfe hast."],
        ["Was ist Batak zu zweit?", "Das ist Eşli Batak: du und Hops, einander gegenüber, gegen Shelly und Pip. Eure Stiche zählen zusammen, auch für den Vertrag, und Gebote beginnen bei 7."],
        ["Kann ich Batak online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, wähle 2, 3 oder 4 Spieler und schick den Link. Hops' Teichfreunde besetzen freie Plätze, und der Tisch prüft jedes Gebot und jede Karte."],
        ["Was ist das Tagesblatt?", "Jeden Tag bekommen alle dieselben Karten für eine Runde Batak mit Reizen. Par ist, was Hops auf deinem Platz schafft; erreiche mindestens so viel, um Par zu schlagen."],
      ],
    },
    farkle: {
      intro:
        "Spiel Farkle kostenlos online, das klassische Würfelspiel mit Nervenkitzel, das bei uns als Zehntausend bekannt ist. Wirf sechs Würfel, leg die punktenden beiseite und entscheide: weiterwürfeln für mehr Punkte oder sichern, bevor ein Farkle deinen ganzen Zug zunichtemacht. Würfle mit Hops, der Schildkröte, und seinen Freunden um die Wette bis 10.000, reicht das Handy unter 2 bis 4 Spielern weiter oder spiel Farkle online mit Freunden.",
      howTo: [
        "Wähle Leicht, Mittel oder Schwer, um gegen 1 bis 3 Bots zu spielen, oder Freunde, um ein Gerät unter 2 bis 4 Spielern weiterzureichen. Wähle die Spielerzahl und tippe auf Los.",
        "Tippe auf Würfeln, um sechs Würfel zu werfen, und tippe die punktenden Würfel an, um sie beiseitezulegen: jede 1 zählt 100, jede 5 zählt 50 und ein Drilling die Augenzahl × 100 (drei 1er zählen 1.000). Tippst du einen Würfel eines Drillings an, werden alle drei gewählt.",
        "Größere Kombinationen bringen mehr: vier, fünf oder sechs gleiche zählen 1.000, 2.000 oder 3.000; eine Straße 1–6, drei Paare oder ein Vierling mit Paar 1.500; zwei Drillinge 2.500. Tippe auf ? neben der Zugsumme für die ganze Liste.",
        "Dann tippst du auf Würfeln, um die restlichen Würfel zu werfen, oder auf Sichern, um die Punkte des Zugs zu deinem Stand zu addieren. Ein Wurf ohne punktenden Würfel ist ein Farkle, und der ganze Zug ist weg. Punkten alle sechs Würfel, hast du heiße Würfel: wirf alle sechs nochmal.",
        "Wer zuerst 10.000 erreicht, setzt die Marke, und alle anderen haben einen letzten Zug, um sie zu überbieten; die höchste Punktzahl gewinnt. In der täglichen Herausforderung bekommen alle dieselben Würfel: hol in 5 Zügen so viel wie möglich und schlag Hops.",
      ],
      tips: [
        "Mit 6 oder 5 Würfeln würfelst du weiter: ein Farkle kommt nur in etwa 2 % oder 8 % der Würfe. Mit 2 Würfeln sind es 44 %, mit 1 Würfel 67 %, also sichere, außer der Zug ist noch klein.",
        "Du musst nicht jeden punktenden Würfel beiseitelegen. Mit einer 1 und einer 5 lässt dir die 1 allein fünf Würfel statt vier: das ist sicherer und bringt im Schnitt mehr.",
        "Gegen Ende hinten? Geh mehr Risiko. Weit vorn? Sichere kleinere Züge und lass die anderen hinterherjagen.",
        "In der letzten Runde musst du den Führenden überholen, also würfle weiter, bis du vorbei bist: weniger zu sichern ist so gut wie verloren.",
        "Schalte Zeig's mir ein, und Hops sagt dir, welche Würfel du beiseitelegen und ob du würfeln oder sichern solltest, samt Farkle-Risiko.",
        "Lieber mit der Hausregel, dass die ersten gesicherten Punkte mindestens 500 sein müssen? Schalte 500 zum Einstieg ein, bevor du auf Los tippst.",
        "Um online mit Freunden zu spielen, öffne Online, wähle Mit Freund spielen, nimm 2, 3 oder 4 Spieler und schick den Link. Hops kann freie Plätze übernehmen. Der Tisch würfelt für alle, niemand kann schummeln, und jeder Zug hat eine 30-Sekunden-Uhr.",
      ],
      faq: [
        ["Wie spielt man Farkle?", "Wirf sechs Würfel und leg mindestens einen punktenden Würfel beiseite. Dann würfelst du den Rest, um deinen Zug zu vergrößern, oder sicherst die Punkte. Hat ein Wurf nichts, was punktet, ist das ein Farkle und die Punkte des Zugs sind weg. Wer zuerst 10.000 hat, löst eine letzte Runde aus, und die höchste Punktzahl gewinnt."],
        ["Was zählt bei Farkle?", "Jede 1 zählt 100 und jede 5 zählt 50. Ein Drilling zählt die Augenzahl × 100, nur drei 1er zählen 1.000. Vier, fünf und sechs gleiche zählen 1.000, 2.000 und 3.000. Eine Straße 1–6, drei Paare oder ein Vierling mit Paar zählen 1.500, zwei Drillinge 2.500. Punktende Würfel müssen aus demselben Wurf stammen."],
        ["Was ist ein Farkle?", "Ein Wurf, in dem kein Würfel punktet: keine 1, keine 5, kein Drilling und keine Kombination aus sechs Würfeln. Dein Zug endet sofort, und alle Punkte, die du in diesem Zug beiseitegelegt hast, sind verloren."],
        ["Was sind heiße Würfel?", "Hast du in einem Zug alle sechs Würfel als punktende Würfel beiseitegelegt, nimmst du sie alle wieder und wirfst sechs neue, ohne die gesammelten Punkte zu verlieren. Du kannst weitermachen, solange du keinen Farkle wirfst."],
        ["Wie wahrscheinlich ist ein Farkle?", "Das hängt davon ab, wie viele Würfel du wirfst: etwa 2,3 % mit 6 Würfeln, 7,7 % mit 5, 15,7 % mit 4, 27,8 % mit 3, 44,4 % mit 2 und 66,7 % mit 1."],
        ["Ist Farkle dasselbe wie Zehntausend?", "Ja, das sind Namen derselben Familie von Würfelspielen, und die Wertung unterscheidet sich von Tisch zu Tisch ein wenig. GameLake nutzt die gängigste moderne Wertung: Wer zuerst 10.000 hat, gewinnt nach einer letzten Runde."],
        ["Wie gut spielt Hops?", "Auf Leicht spielt er nach Gefühl und sichert bei groben Grenzen. Auf Mittel legt er jeden punktenden Würfel beiseite und sichert, wenn die durchschnittlichen Punkte es nahelegen. Auf Schwer spielt er auf Sieg: Manchmal behält er weniger Würfel, um mehr zu werfen, und wann er sichert, hängt von den übrigen Würfeln und allen Punkteständen ab."],
        ["Kann ich Farkle online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, nimm 2 bis 4 Spieler und schick den Link. Deine Freunde tippen darauf und spielen von jedem Handy oder Computer mit, ohne App und ohne Konto. Schnelles Spiel findet dir stattdessen einen Gegner."],
        ["Ist Farkle kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto. Dein Spiel wird gespeichert, wenn du mittendrin aufhörst."],
      ],
    },
    shutthebox: {
      intro:
        "Spiel das Klappenspiel (Shut the Box) kostenlos online: Würfle mit zwei Würfeln und klappe Zahlen zu, die zusammen den Wurf ergeben, bis nichts mehr passt. Die offenen Zahlen sind deine Punkte, also ist weniger besser, und wer alle zuklappt, gewinnt sofort. Spiel eine Runde allein, gegen Hops und seine Freunde, reih um am Handy, online oder mit den Würfeln des Tages.",
      howTo: [
        "Würfle. Solange eine Zahl ab 7 offen ist, würfelst du mit zwei Würfeln; sind alle zu, kannst du einen oder zwei wählen.",
        "Tippe offene Zahlen an, die zusammen genau den Wurf ergeben, so viele du willst (eine 9 kann 9, 8+1, 5+4 oder 6+2+1 sein).",
        "Würfle weiter und klappe weiter zu. Ergibt keine Kombination offener Zahlen deinen Wurf, ist deine Runde vorbei.",
        "Deine Punkte sind die Summe der offenen Zahlen. Jeder spielt eine Runde, die wenigsten Punkte gewinnen.",
        "Klappst du alle Zahlen zu, ist die Box zu: 0 Punkte und sofort gewonnen. Die lange Box hat Zahlen von 1 bis 12 für ein schwereres Spiel.",
      ],
      tips: [
        "Klappe zuerst die hohen Zahlen zu. Eine 9 oder 8 schließt nur ein großer Wurf, die kleinen lassen sich vielfach kombinieren.",
        "Hast du die Wahl, lass verschiedene Zahlen offen, damit mehr der nächsten Würfe passen.",
        "Sind 7, 8 und 9 zu, würfle mit einem Würfel, sobald alle offenen Zahlen 6 oder kleiner sind: Kleine Summen passen viel öfter.",
        "Zähl, was übrig bleibt: Eine Runde, die bei 4 endet, schlägt eine mit 12, also zählt jede Zahl, auch wenn die Box nicht zugeht.",
        "Du kommst nicht weiter? Tippe auf Zeig's mir: Hops zeigt die besten Zahlen für deinen Wurf und sagt, wie oft der nächste noch passt.",
      ],
      faq: [
        ["Wie spielt man das Klappenspiel?", "Würfle mit zwei Würfeln und klappe offene Zahlen zu, die zusammen die Augensumme ergeben, eine oder mehrere. Würfle weiter, bis nichts mehr passt. Die offenen Zahlen sind deine Punkte, die wenigsten gewinnen."],
        ["Wann darf man mit einem Würfel würfeln?", "Auf GameLake darfst du mit einem Würfel würfeln, sobald 7, 8 und 9 zu sind (in der langen Box auch die Zahlen darüber). Vorher würfelst du immer mit zwei."],
        ["Was heißt die Box zuklappen?", "Alle Zahlen zuklappen. Du hast 0 Punkte und gewinnst sofort, egal wie die anderen spielen."],
        ["Was ist die beste Strategie?", "Klappe die höchsten möglichen Zahlen zu, lass verschiedene Zahlen offen und wechsle zu einem Würfel, wenn nur noch kleine Zahlen übrig sind. Zeig's mir zeigt für jeden Wurf den besten Zug."],
        ["Kann ich mit Freunden spielen?", "Ja. Reich das Handy für 2 bis 4 Spieler herum oder wähle Online und schick einen Link. Du kannst auch gegen Hops und seine Freunde oder eine Runde allein spielen."],
      ],
    },
    morris: {
      intro:
        "Spiel Mühle kostenlos online, eines der ältesten Brettspiele der Welt. Setz deine neun Steine, zieh sie entlang der Linien und bring drei in eine Reihe: Das ist eine Mühle, und du nimmst der anderen Seite einen Stein. Tippe auf Spielen, um einen Gegner zu finden, spiel mit einem Freund am selben Gerät oder schick deinen Code für ein Online-Spiel.",
      howTo: [
        "Das Brett hat 24 Punkte auf drei ineinander liegenden Quadraten, verbunden durch vier Linien. Du spielst Weiß und fängst an; jede Seite hat 9 Steine.",
        "Zuerst setzt ihr abwechselnd je einen Stein auf einen freien Punkt, bis alle 18 auf dem Brett sind.",
        "Danach zieht ihr abwechselnd einen eigenen Stein entlang einer Linie auf den nächsten freien Punkt.",
        "Drei eigene Steine in einer Reihe sind eine Mühle: Tippe einen gegnerischen Stein an, um ihn zu nehmen. Steine in einer Mühle sind geschützt, außer alle stehen in Mühlen.",
        "Hat eine Seite nur noch drei Steine, darf sie auf jeden freien Punkt springen (schalte Springen auf dem Startbildschirm aus). Du gewinnst, wenn der andere nur noch zwei Steine oder keinen Zug mehr hat.",
      ],
      tips: [
        "Besetze beim Setzen die Kreuzungspunkte (die Mitte jeder Seite): Sie haben vier Nachbarn, die Ecken nur zwei.",
        "Bau beim Setzen nicht hastig eine Mühle. Ein Stein, der Hops' Zweierreihe blockt, ist oft mehr wert.",
        "Bau eine Zwickmühle: Ein Stein, der zwischen zwei Mühlen hin und her zieht, nimmt bei jedem Zug einen Stein.",
        "Halte deine Steine beweglich. Wer keinen Zug mehr hat, verliert, auch mit vielen Steinen.",
        "Du kommst nicht weiter? Tippe auf Zeig's mir: Hops zeigt einen guten Zug und erklärt warum, etwa eine Mühle blocken oder eine vorbereiten.",
      ],
      faq: [
        ["Wie gewinnt man Mühle?", "Lass dem anderen nur zwei Steine oder keinen Zug mehr. Jede Mühle, die du schließt, nimmt ihm einen Stein."],
        ["Was ist eine Mühle?", "Drei Steine derselben Farbe in einer Reihe auf einer Linie. Schließt du sie, nimmst du einen gegnerischen Stein, aber keinen aus einer Mühle, außer alle stehen in Mühlen."],
        ["Was heißt Springen?", "Hat eine Seite nur noch drei Steine, darf sie einen Stein auf jeden freien Punkt setzen statt entlang der Linien zu ziehen. Schalte Springen auf dem Startbildschirm aus, um ohne diese Regel zu spielen."],
        ["Kann Mühle unentschieden enden?", "Ja. Eine Stellung, die sich dreimal wiederholt, oder 50 Züge hintereinander ohne Mühle sind ein Remis."],
        ["Kann ich mit Freunden spielen?", "Ja. Wähle Ein Gerät für ein Handy oder einen Computer, oder schick deinen Code vom Startbildschirm, um online zu spielen."],
      ],
    },    truco: {
      intro:
        "Spiel Truco kostenlos online, das Bluff-Kartenspiel aus Argentinien und Uruguay. In jeder Hand bekommst du drei Karten aus dem spanischen Blatt: hol zwei der drei Stiche, sag Envido für dein bestes Paar einer Farbe an und sag Truco an, um den Wert der Hand zu erhöhen. Spiel gegen Hops auf Leicht, Mittel oder Schwer oder online mit Freunden.",
      howTo: [
        "Truco wird mit dem spanischen 40-Karten-Blatt gespielt: Schwerter, Stäbe, Münzen und Kelche, von 1 bis 7 und 10 bis 12. Jeder bekommt drei Karten.",
        "Die Karten haben eine besondere Reihenfolge. Von hoch nach niedrig: Schwerter-Ass, Stäbe-Ass, Schwerter-7, Münzen-7, alle 3er, alle 2er, die Asse in Münzen und Kelchen, die 12er, 11er, 10er, die übrigen 7er, die 6er, 5er und 4er.",
        "Jeder spielt eine Karte pro Stich, die höhere gewinnt. Wer zwei der drei Stiche holt, gewinnt die Hand. Gleich starke Karten sind ein Gleichstand (parda), dann entscheidet der nächste Stich.",
        "Im ersten Stich, bevor du deine Karte spielst, kannst du Envido ansagen: das höhere Envido punktet. Dein Envido ist 20 plus deine zwei besten Karten einer Farbe (10, 11 und 12 zählen 0), oder deine höchste Karte, wenn keine zwei Karten die gleiche Farbe haben.",
        "Wenn du dran bist, kannst du Truco ansagen: dann zählt die Hand 2. Der andere antwortet Quiero (annehmen), No quiero (du bekommst 1 und die Hand endet) oder erhöht auf Retruco (3); du kannst auf Vale cuatro (4) gehen. Wer zuerst 15 oder 30 hat, gewinnt.",
      ],
      tips: [
        "Zähl dein Envido, sobald die Karten liegen: ab 27 lohnt die Ansage, ab 30 ist es stark.",
        "Envido geht vor: Wird im ersten Stich Truco angesagt, kannst du noch mit Envido antworten, das Truco wartet.",
        "Spiel im ersten Stich eine mittlere Karte aus. Die beste für den zweiten Stich aufzuheben, gewinnt oft die Hand.",
        "Ein No quiero kostet nur, was die Hand vor der Ansage wert war: lehn eine große Erhöhung ab, wenn deine Karten schwach sind.",
        "Nicht weiter? Tippe auf Zeig's mir: Hops wählt eine Karte oder Ansage für dich und erklärt warum.",
      ],
      faq: [
        ["Was ist die höchste Karte beim Truco?", "Das Schwerter-Ass, dann das Stäbe-Ass, die Schwerter-7 und die Münzen-7. Danach kommen alle 3er und alle 2er."],
        ["Wie wird das Envido gezählt?", "Zwei Karten einer Farbe zählen 20 plus ihre Zahlen, wobei 10, 11 und 12 null zählen: das Maximum ist also 33 (die 7 und die 6 einer Farbe). Ohne zwei Karten einer Farbe ist dein Envido deine höchste Karte."],
        ["Was passiert bei einem Gleichstand im Stich?", "Ist der erste Stich gleich, entscheidet der zweite die Hand. Gewinnst du den ersten und der zweite ist gleich, gehört dir die Hand. Sind alle gleich, gewinnt, wer die Hand begonnen hat."],
        ["Was bedeuten Quiero und No quiero?", "Quiero nimmt die Ansage an, sie wird ausgespielt. No quiero lehnt ab: der Ansager bekommt, was die Hand oder das Envido vor der Ansage wert war, und ein abgelehntes Truco beendet die Hand."],
        ["Kann ich Truco mit Freunden spielen?", "Ja. Wähl Online und schick den Link an einen Freund; der Gastgeber wählt eine Partie bis 15 oder bis 30 Punkte."],
      ],
    },

    yatzy: {
      intro:
        "Spiel Yatzy kostenlos online, das klassische Würfelspiel mit fünf Würfeln: Würfle pro Zug bis zu dreimal, behalte die Würfel, die du willst, und füll die 13 Felder deines Spielblocks, von den Einsern bis zum Yatzy, fünf gleichen für 50 Punkte. Schlag Hops, die Schildkröte, auf Leicht, Mittel oder Schwer, reicht das Handy unter 2 bis 4 Spielern weiter, spiel online mit Freunden oder versuch das Tagesspiel mit denselben Würfeln für alle.",
      howTo: [
        "Wähle Leicht, Mittel oder Schwer, um gegen 1 bis 3 Bots zu spielen, oder Freunde, um ein Gerät unter 2 bis 4 Spielern weiterzugeben. Wähle die Spielerzahl und den Block (Klassisch oder Skandinavisch) und tippe auf Los.",
        "Tippe auf Würfeln, um fünf Würfel zu werfen. Tippe die Würfel an, die du behalten willst (sie heben sich und zeigen Halten), und würfle die anderen neu. Pro Zug darfst du bis zu dreimal würfeln; die Punkte auf dem Knopf zeigen, wie viele Würfe übrig sind.",
        "Nach jedem Wurf zeigen die freien Felder deines Blocks, was die Würfel dort bringen würden. Tippe ein Feld zum Eintragen. Jedes Feld zählt nur einmal, also musst du manchmal eine 0 eintragen: tippe das Feld zweimal, um es zu streichen.",
        "Oben: Einser bis Sechser zählen die Würfel dieser Zahl. Mit 63 oder mehr (drei von jeder Zahl) gibt es 35 Bonuspunkte. Unten: Dreier- und Viererpasch (alle fünf Würfel zusammen), Full House 25, Kleine Straße (vier in Folge) 30, Große Straße (fünf in Folge) 40, Yatzy 50 und Chance (jeder Wurf, alle Würfel zusammen).",
        "Jedes weitere Yatzy nach einer 50 bringt +100 und ist ein Joker. Sind alle 13 Felder voll, gewinnt die höchste Summe. Die Reiter oben zeigen die Summe aller Spieler; tippe einen an, um dessen Block zu sehen.",
      ],
      tips: [
        "Ziel oben: drei von jeder Zahl. Das ergibt genau 63 und den Bonus. Vier Fünfer oder Sechser oben gleichen ein schwaches Feld wieder aus.",
        "Jag keiner Straße aus einem Paar hinterher: Behalte 3-4-5 oder 2-3-4-5, aber bei einem Paar und drei einzelnen Würfeln ist das Paar meist besser.",
        "Heb dir die Chance als Netz für einen hohen Wurf auf, der nirgends passt, statt sie früh für eine kleine Summe zu verbrauchen.",
        "Läuft ein Zug schlecht, streich ein Feld, das dir wenig bringt, etwa die Einser oder gegen Ende das Yatzy, statt eines Felds, das im Schnitt viele Punkte gibt.",
        "Große Straße bringt 40 und Full House 25, egal mit welchen Zahlen: trag sie ein, sobald du sie würfelst.",
        "Schalte Zeig's mir ein, und Hops sagt dir, welche Würfel du behalten oder welches Feld du nehmen sollst, mit dem Grund in einer Zeile. Auf Schwer spielt Hops nach Erwartungswert und ist ein harter Gegner.",
        "Lieber die skandinavischen Regeln? Wähl diesen Block vor dem Start: Er hat Ein Paar und Zwei Paare, es zählen nur die gleichen Würfel, die Straßen sind 1-2-3-4-5 (15) und 2-3-4-5-6 (20), und der Bonus ist 50.",
      ],
      faq: [
        ["Wie spielt man Yatzy?", "In deinem Zug würfelst du bis zu dreimal mit fünf Würfeln, behältst zwischen den Würfen beliebige Würfel und trägst das Ergebnis in eines der 13 Felder deines Blocks ein. Jedes Feld zählt einmal; nach 13 Zügen ist der Block voll und die höchste Summe gewinnt."],
        ["Wie wird bei Yatzy gezählt?", "Einser bis Sechser zählen die Würfel dieser Zahl, mit 35 Bonus ab 63. Dreier- und Viererpasch zählen alle fünf Würfel, Full House 25, Kleine Straße 30, Große Straße 40, Yatzy (fünf gleiche) 50 und Chance alle fünf Würfel."],
        ["Wie bekommt man den Bonus?", "Ergeben deine Felder von den Einsern bis zu den Sechsern 63 oder mehr, gibt es 35 Extrapunkte (50 beim skandinavischen Yatzy). 63 sind genau drei von jeder Zahl."],
        ["Was passiert bei einem zweiten Yatzy?", "Steht in deinem Yatzy-Feld schon eine 50, bringt jedes weitere Yatzy +100. Es ist außerdem ein Joker: Es kommt in sein eigenes oberes Feld, wenn das frei ist, sonst in ein beliebiges unteres Feld, wo Full House und Straßen den vollen Wert zählen."],
        ["Ist Yatzy dasselbe wie Kniffel?", "Ja, es ist dasselbe Würfelspiel mit fünf Würfeln unter anderem Namen. Der klassische Block hat die bekannten 13 Felder, der skandinavische spielt die nordischen Regeln mit Paaren und festen Straßen."],
        ["Wie wahrscheinlich ist ein Yatzy?", "Mit drei Würfen und wenn man die häufigste Zahl behält, enden etwa 4,6 % der Züge mit fünf gleichen. Mit einem einzigen Wurf sind es nur 6 von 7.776, etwa 0,08 %."],
        ["Was ist die höchste Punktzahl?", "Ohne zusätzliche Yatzys 375 mit dem klassischen und 374 mit dem skandinavischen Block. Mit +100 für jedes weitere Yatzy geht es im klassischen Block noch viel höher."],
        ["Kann ich Yatzy online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, 2 bis 4 Spieler, und schick den Link. Der Tisch würfelt für alle, so kann niemand schummeln, und Hops besetzt freie Plätze."],
      ],
    },
    okey: {
      intro:
        "Spiel Okey kostenlos online, das türkische Steinspiel aus jedem Teehaus: 106 Steine und vier Spieler. Du spielst mit Hops, der Schildkröte, und seinen Teichfreunden Pip und Shelly. Zieh einen Stein, wirf einen ab und lege als Erster alle 14 Steine in Reihen und Gruppen oder in sieben Paaren aus. Der Okey ist ein Joker, und der Anzeiger verrät, welcher Stein es ist. Wähle Leicht, Mittel oder Schwer, oder spiel Okey online mit Freunden, bis zu vier Personen an einem Tisch.",
      howTo: [
        "Es gibt 106 Steine: die Zahlen 1 bis 13 in Rot, Gelb, Blau und Schwarz, jede zweimal, dazu zwei falsche Joker. Nach dem Austeilen wird ein Stein offen hingelegt: der Anzeiger.",
        "Der Okey ist der Stein eins über dem Anzeiger in derselben Farbe (nach der 13 kommt die 1). Beide Okeys sind Joker und zählen als jeder Stein; die falschen Joker zählen als Zahl und Farbe des Okeys selbst. In der Tischmitte siehst du den Okey mit goldenem Rand.",
        "Wer beginnt, bekommt 15 Steine und wirft einen ab; alle anderen haben 14. Gespielt wird nach rechts. Wenn du dran bist, nimm den obersten Stein aus der Mitte oder den Stein, den der Spieler links von dir gerade abgeworfen hat, und wirf dann einen Stein in deine Ecke.",
        "Sortiere deine Steinbank. Eine Reihe sind 3 oder mehr Steine einer Farbe in Folge (die 1 darf auf die 13 folgen, wie bei 12-13-1); eine Gruppe sind 3 oder 4 Steine mit derselben Zahl in verschiedenen Farben. Zieh Steine, um sie zu verschieben, oder tippe auf Reihen, Gruppen oder Paare zum Sortieren.",
        "Wenn 14 Steine Kombinationen oder sieben Paare bilden, tippe auf Beenden: Dein 15. Stein kommt in die Mitte und die Runde gehört dir. Alle anderen verlieren 2 Punkte, 4, wenn du mit dem Okey oder mit sieben Paaren beendest, und 8 für beides.",
        "Hast du in deinem ersten Zug den Zwilling des Anzeigers, tippe auf Zeigen: Alle anderen verlieren 1 Punkt. Alle beginnen mit 20 Punkten (10 im kurzen Spiel); fällt jemand auf 0, gewinnt der höchste Stand.",
      ],
      tips: [
        "Finde zuerst den Okey: Schau auf den Anzeiger, zähl in seiner Farbe eins weiter und behalte beide Okeys. Wer einen abwirft, schenkt dem rechten Nachbarn einen Joker.",
        "Behalte Paare, die an beiden Enden wachsen können (Rot 5-6 wartet auf die 4 oder die 7), statt Lücken (Rot 5-7 braucht genau die 6).",
        "Achte auf den Stein links von dir: Wer ihn nimmt, zeigt allen, was er sammelt. Nimm ihn, wenn er eine Kombination vollendet oder zu einem starken Paar passt.",
        "Füttere nicht den Spieler rechts von dir. Hat er vorhin eine blaue 8 genommen, überleg zweimal, bevor du eine blaue 7, eine blaue 9 oder eine andere 8 abwirfst.",
        "Zähl, was weg ist. Liegen beide Exemplare eines Steins in den Ecken, ist die Kombination, die darauf wartet, tot: Löse sie zuerst auf.",
        "Mit fünf oder mehr Paaren schon am Anfang sind sieben Paare oft schneller, und sie kosten alle anderen 4 Punkte.",
        "Heb den Okey fürs Ende auf: Mit dem Okey zu beenden verdoppelt deinen Gewinn.",
        "Am Lernen? Drück auf Zeig's mir: Hops zeigt dir den Stein zum Nehmen oder Abwerfen oder sagt dir, dass du beenden kannst, und erklärt in einem Satz, warum.",
      ],
      faq: [
        ["Wie spielt man Okey?", "Vier Spieler bekommen je 14 Steine, wer beginnt 15. Reihum nimmst du einen Stein aus der Mitte oder den, den dein linker Nachbar gerade abgeworfen hat, und wirfst einen ab. Wer zuerst 14 Steine in Reihen und Gruppen oder sieben Paare ordnet, legt den 15. Stein in die Mitte und gewinnt die Runde."],
        ["Welcher Stein ist der Okey?", "Der Okey ist der Stein eins über dem offenen Anzeiger, in derselben Farbe; nach der 13 kommt die 1. Beide Exemplare sind Joker. Die zwei falschen Joker (sahte okey) nehmen Zahl und Farbe des Okeys selbst an."],
        ["Dürfen 13 und 1 in einer Reihe zusammen liegen?", "Ja. Die 1 darf auf die 13 folgen, also ist 11-12-13-1 eine Reihe. Rundherum geht es aber nicht: 13-1-2 ist keine Reihe."],
        ["Wie wird beim Okey gezählt?", "Im klassischen Punktespiel beginnen alle mit 20 Punkten. Beendet jemand, verliert jeder andere 2. Mit dem Okey oder mit sieben Paaren zu beenden kostet alle 4, beides zusammen 8. Den Zwilling des Anzeigers im ersten Zug zu zeigen kostet alle anderen 1. Fällt ein Spieler auf 0, gewinnt der höchste Stand."],
        ["Was heißt, den Anzeiger zu zeigen?", "Hast du das zweite Exemplar des offenen Anzeigers, darfst du es in deinem ersten Zug zeigen, und alle anderen verlieren 1 Punkt. Nach deinem ersten Zug ist es zu spät."],
        ["Was passiert, wenn die Mitte leer ist?", "Beendet niemand, bevor der letzte Stein gezogen und abgeworfen ist, endet die Runde ohne Sieger, und niemand verliert Punkte."],
        ["Kann ich Okey online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, wähle 2, 3 oder 4 Spieler und schick den Link. Hops' Teichfreunde besetzen die freien Plätze, es gibt also immer vier Steinbänke. Schnelles Spiel findet dir einen anderen Spieler."],
        ["Ist das 101 Okey?", "Nein. Das ist das normale Okey, bei dem du mit einer vollständigen Hand beendest. 101 Okey, bei dem man mit Kombinationen im Wert von 101 Punkten auslegt, ist ein anderes Spiel."],
      ],
    },
    okey101: {
      intro:
        "Spiel 101 Okey kostenlos online, das türkische Steinspiel, bei dem du deine Hand auf dem Tisch eröffnest: 106 Steine, vier Spieler und ein Rennen, alles abzulegen. Du spielst mit Hops der Schildkröte und seinen Freunden Pip und Shelly, allein oder zu zweit (eşli), und nach der letzten Runde gewinnt die niedrigste Summe. Eröffne mit Reihen und Gruppen im Wert von 101 Punkten oder fünf Paaren und leg danach am Tisch an, bis deine Bank leer ist. Wähl Leicht, Mittel oder Schwer oder spiel online mit Freunden, bis zu vier an einem Tisch.",
      howTo: [
        "Es gibt 106 Steine: 1 bis 13 in Rot, Gelb, Blau und Schwarz, je zweimal, dazu zwei falsche Joker. Ein Stein wird als Anzeiger aufgedeckt; der nächsthöhere in seiner Farbe ist das Okey, und beide Okeys sind Joker. Die falschen Joker zählen als der Okey-Stein selbst.",
        "Wer beginnt, bekommt 22 Steine und spielt ohne zu ziehen; alle anderen haben 21. Bist du dran, ziehst du aus der Mitte oder nimmst den Stein, den der Spieler links von dir gerade abgeworfen hat, aber nur, wenn du ihn in diesem Zug auslegst.",
        "Kombinationen sind Reihen (mindestens drei Steine einer Farbe in Folge; die 1 ist nur unten, 12-13-1 zählt nicht), Gruppen (drei oder vier einer Zahl in verschiedenen Farben) und Paare (zwei gleiche Steine).",
        "Zum Eröffnen legst du in einem Zug Reihen und Gruppen mit mindestens 101 Punkten aus (die Zahlen zusammengezählt; ein Joker zählt wie der Stein, den er ersetzt) oder fünf Paare. Tipp Steine an, leg jede Kombination mit Auslegen in deine Ablage und tipp Eröffnen, wenn sie 101 zeigt.",
        "Wer eröffnet hat, legt weitere Kombinationen seiner Art aus und legt an jede Reihe oder Gruppe auf dem Tisch an: Stein antippen, dann die leuchtende Kombination. An Paare legt niemand an, und ein Joker auf dem Tisch bleibt liegen.",
        "Jeder Zug endet mit einem abgeworfenen Stein. Einen Joker oder einen Stein abzuwerfen, der an den Tisch passt, kostet 101 Punkte. Leg alle Steine bis auf einen aus und wirf den letzten ab, um die Runde zu gewinnen: −101 für dich, alle anderen zählen ihre Reststeine (202, wer nicht eröffnet hat). Mit dem Okey oder nach einer Paar-Eröffnung zu beenden verdoppelt alles; alles in einem Zug (elden) bringt −202.",
      ],
      tips: [
        "Zähl vor dem Eröffnen: Der Knopf Kombis sortiert deine besten Reihen und Gruppen, so siehst du, wie viel bis 101 fehlt.",
        "Hohe Steine eröffnen schneller: Eine Gruppe aus 13ern ist allein 39 wert. Übrig bleibende hohe Steine kosten aber am meisten, wenn jemand fertig wird.",
        "Heb das Okey für die Eröffnung auf: Es verbindet zwei halbe Reihen, und ein Joker, der in der Hand bleibt, kostet 101.",
        "Schau vor dem Abwerfen auf den Tisch: Ein Stein, der an eine Reihe oder Gruppe passt, ist ein 101-Punkte-Fehler. Das Spiel warnt dich und fragt nochmal.",
        "Achte auf den Stein links von dir. Du darfst ihn nur nehmen, wenn du ihn sofort auslegst, am besten, wenn er deine Eröffnung vollmacht.",
        "Mit Paaren zu eröffnen ist ein Wagnis: Wirst du fertig, zahlen alle doppelt, aber was in deiner Hand bleibt, zählt auch doppelt.",
        "Zu zweit hilfst du dem Team: Wirf dem Gegner rechts von dir nicht zu, was seine Kombinationen brauchen.",
        "Am Lernen? Tipp Zeig's mir: Hops zeigt dir den Stein zum Nehmen, die Kombination zum Auslegen oder den Stein zum Abwerfen und füllt deine Ablage, wenn du eröffnen kannst.",
      ],
      faq: [
        ["Wie spielt man 101 Okey?", "Jeder hat 21 Steine (wer beginnt, 22). Bist du dran, ziehst du, legst aus, wenn du kannst, und wirfst einen Stein ab. Du eröffnest, indem du in einem Zug Reihen und Gruppen mit mindestens 101 Punkten oder fünf Paare auslegst; danach darfst du am Tisch anlegen. Wer alles bis auf den abgeworfenen Stein auslegt, gewinnt die Runde, und die niedrigste Summe gewinnt das Spiel."],
        ["Wie viele Punkte braucht man zum Eröffnen?", "101 Punkte aus Reihen und Gruppen, die im selben Zug ausgelegt werden, gezählt nach der Zahl jedes Steins; ein Joker zählt wie der ersetzte Stein. Alternativ eröffnest du mit fünf Paaren."],
        ["Wie wird bei 101 Okey gezählt?", "Der Rundensieger schreibt −101. Alle anderen schreiben die Zahlen ihrer Reststeine, oder 202, wenn sie nicht eröffnet haben. Mit dem Okey abzuschließen oder nach einer Paar-Eröffnung verdoppelt die Punkte, beides zusammen vervierfacht sie. Einen Joker oder einen passenden Stein abzuwerfen bringt 101 Strafpunkte."],
        ["Was passiert, wenn die Mitte leer ist?", "Die Runde endet ohne Sieger: Jeder schreibt seine Reststeine (doppelt nach einer Paar-Eröffnung), 202, wer nicht eröffnet hat."],
        ["Darf auf die 13 eine 1 folgen?", "Nein. Bei 101 Okey ist die 1 nur unten: 1-2-3 ist eine Reihe, 12-13-1 nicht."],
        ["Was ist 101 zu zweit (eşli)?", "Du und Pip spielt gegen Hops und Shelly und sitzt euch gegenüber. Jeder wird wie gewohnt gezählt, der Partner des Rundensiegers schreibt 0, und das Team mit der niedrigeren Summe gewinnt."],
        ["Kann ich 101 Okey online mit Freunden spielen?", "Ja. Wähl Online und dann Mit Freund spielen, 2 bis 4 Spieler, einzeln oder zu zweit und 3, 5 oder 11 Runden, und schick den Link. Hops' Freunde spielen die freien Plätze, also gibt es immer vier Bänke."],
        ["Ist das dasselbe wie Okey?", "Nein. Beim normalen Okey beendest du, indem du 14 Steine auf deiner Bank ordnest. Bei 101 legst du deine Kombinationen auf den Tisch, brauchst 101 Punkte zum Eröffnen und zählst, was übrig bleibt: Die niedrigste Summe gewinnt."],
      ],
    },
    golf: {
      intro:
        "Spiel Golf-Solitär kostenlos online: 35 offene Karten liegen in sieben Spalten, und du räumst sie ab, indem du Karten einen Rang höher oder niedriger auf den Ablagestapel legst, egal welche Farbe. Gespielt wird über neun Löcher wie beim echten Golf: Jedes Loch zählt die Karten, die liegen bleiben, also ist weniger besser. Jedes Spiel hier wurde von einem Löser geprüft und lässt sich abräumen. Wähle Leicht, Mittel oder Schwer oder spiel das Loch des Tages.",
      howTo: [
        "Die unterste Karte jeder Spalte ist frei. Leg sie auf den Ablagestapel, wenn sie einen Rang höher oder niedriger ist als dessen oberste Karte: Eine 7 passt auf eine 6 oder eine 8. Die Farbe ist egal.",
        "Tippe eine freie Karte an oder zieh sie auf den Ablagestapel. Auf Leicht leuchten die passenden Karten auf.",
        "Passt nichts, tippe auf den Talon, um eine neue Karte auf den Ablagestapel zu legen. Das Abzeichen am Talon zeigt, wie viele Karten noch darin sind.",
        "Bei den Königen kommt es auf die Stufe an: Auf Leicht sind König und Ass Nachbarn (Q–K–A–2), auf Mittel darf eine Dame auf einen König, aber nichts geht rundherum, und auf Schwer kommt auf einen König gar nichts.",
        "Das Loch endet, wenn die Spalten leer sind oder der Talon aufgebraucht ist und nichts mehr passt. Es zählt die Karten, die in den Spalten bleiben; räumst du alle ab, zählt jede ungenutzte Talonkarte minus eins.",
        "Eine Runde hat neun Löcher, jedes mit Par 3, 4 oder 5. Deine Scorekarte kreist Birdies ein und rahmt Bogeys. Beende die Runde auf Par oder darunter, um zu gewinnen.",
      ],
      tips: [
        "Passen zwei Karten, nimm die, mit der die längere Serie beginnt. Eine 6, nach der du 5, 4 und 3 spielen kannst, ist besser als eine 6, die nirgendwohin führt.",
        "Nimm dir zuerst die hohen Spalten vor. Eine Fünferspalte verbirgt vier Karten, an die du noch nicht kommst; kurze Spalten sind später schnell erledigt.",
        "Zähl mit, was weg ist: Es gibt jeden Rang viermal. Liegen schon drei 8er auf dem Ablagestapel, braucht eine 7 oder 9, die auf eine 8 wartet, vielleicht einen anderen Weg.",
        "Geh sparsam mit dem Talon um: Sind die Spalten leer, zieht jede Talonkarte, die du nicht gebraucht hast, einen weiteren Schlag von deinem Ergebnis ab.",
        "Auf Schwer beendet ein König auf dem Ablagestapel deine Serie: Spiel Könige, wenn sonst ohnehin nichts passt.",
        "Festgefahren? Drück Zeig's mir: Hops fragt den Löser nach dem Zug, der den Tisch abräumbar hält, hebt ihn hervor und sagt in einer Zeile, warum.",
      ],
      faq: [
        ["Wie spielt man Golf-Solitär?", "Leg die unterste Karte einer der sieben Spalten auf den Ablagestapel, wenn sie einen Rang höher oder niedriger ist als dessen oberste Karte, egal welche Farbe. Passt nichts, zieh eine neue Karte vom Talon. Räum alle 35 Karten ab, um auf dem Loch das beste Ergebnis zu erzielen."],
        ["Wie wird beim Golf-Solitär gezählt?", "Wie beim Golf ist weniger besser. Ein Loch zählt die Karten, die in den Spalten bleiben; räumst du alle ab, zählt jede ungenutzte Talonkarte minus eins. Eine Runde hat neun Löcher, jedes mit Par 3, 4 oder 5."],
        ["Darf beim Golf-Solitär ein König auf ein Ass?", "Auf Leicht ja: König und Ass sind Nachbarn, also passen K auf A und A auf K. Auf Mittel nicht, aber eine Dame darf auf einen König. Auf Schwer kommt auf einen König gar nichts, die strengste traditionelle Regel."],
        ["Ist jedes Golf-Solitär lösbar?", "Nein. Mit den strengen Regeln lässt sich weniger als die Hälfte aller zufälligen Spiele abräumen. Jedes Spiel auf GameLake wurde von einem Löser nach den Regeln seiner Stufe geprüft und ist lösbar."],
        ["Was ist das Loch des Tages?", "Alle bekommen jeden Tag dasselbe Spiel, mit den Regeln von Mittel und einem eigenen Par. Räum es ab, um deine Tagesserie zu halten und dein Ergebnis mit Freunden zu vergleichen."],
        ["Ist Golf-Solitär kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
      ],
    },
    tripeaks: {
      intro:
        "Spiel TriPeaks-Solitär kostenlos online: 28 Karten bilden drei überlappende Gipfel, und du räumst sie ab, indem du Karten einen Rang höher oder niedriger als die Karte auf dem Ablagestapel spielst, egal welche Farbe. Lange Serien bringen immer mehr Punkte, und jede Gipfelkarte gibt einen Bonus. Jedes Spiel hier wurde von einem Löser geprüft und ist lösbar. Wähle Leicht, Mittel oder Schwer oder spiel das Tagesblatt.",
      howTo: [
        "Die untere Reihe mit zehn Karten liegt von Anfang an offen. Eine Karte ist spielbar, wenn nichts auf ihr liegt: Tippe sie an oder zieh sie auf den Ablagestapel.",
        "Sie muss einen Rang höher oder niedriger sein als die oberste Karte des Ablagestapels: Eine 9 passt auf eine 8 oder eine 10. Die Farbe ist egal. Auf Leicht und Mittel sind König und Ass Nachbarn (Q–K–A–2), auf Schwer nicht.",
        "Eine verdeckte Karte dreht sich um, sobald beide Karten darauf weg sind.",
        "Passt nichts, tippe auf den Talon, um eine neue Karte auf den Ablagestapel zu legen. Das Abzeichen am Talon zeigt, wie viele Karten noch darin sind.",
        "Jede Karte einer Serie bringt 10 Punkte mehr als die vorige, also lohnen sich lange Serien; eine gezogene Karte startet eine neue Serie. Jede Gipfelkarte gibt einen Bonus, und ungenutzte Talonkarten zählen beim Sieg.",
        "Räum alle drei Gipfel ab, um zu gewinnen. Ist der Talon leer und nichts passt, nimm ein paar Züge zurück oder spiel das Spiel noch einmal.",
      ],
      tips: [
        "Spiel zuerst Karten, die verdeckte Karten umdrehen: Jede neue Karte ist eine weitere Chance, die Serie fortzusetzen.",
        "Such vor einer Serie den längsten Weg: 7, 8, 9, 10 bringt viel mehr, als bei der 8 aufzuhören.",
        "Passen zwei Karten, heb die auf, die später die bessere Brücke ist, vor allem wenn sie die letzte ihres Rangs auf dem Tisch ist.",
        "Kümmere dich um alle drei Gipfel. Ein vergessener Gipfel hält seine verdeckten Karten bis zum Schluss fest.",
        "Zieh nur, wenn nichts Sinnvolles passt: Jede Talonkarte, die du nicht brauchst, bringt beim Sieg Punkte.",
        "Festgefahren? Drück Zeig's mir: Hops fragt den Löser nach einem Zug, der das Spiel lösbar hält, hebt ihn hervor und sagt in einer Zeile, warum, ohne eine verdeckte Karte zu verraten.",
      ],
      faq: [
        ["Wie spielt man TriPeaks-Solitär?", "Leg jede offene Karte, auf der nichts liegt, auf den Ablagestapel, wenn sie einen Rang höher oder niedriger ist als dessen oberste Karte, egal welche Farbe. Karten drehen sich um, sobald sie frei liegen. Passt nichts, zieh eine Karte vom Talon. Räum alle drei Gipfel ab, um zu gewinnen."],
        ["Darf beim TriPeaks ein König auf ein Ass?", "Auf Leicht und Mittel ja: Die Ränge gehen rundherum, also passt ein König auf ein Ass oder eine Dame und ein Ass auf einen König oder eine 2. Auf Schwer nicht."],
        ["Wie wird beim TriPeaks gezählt?", "Jede Karte einer Serie bringt 10 mehr als die vorige (10, 20, 30 …), also lohnen sich lange Serien; Ziehen vom Talon startet eine neue Serie. Jede Gipfelkarte gibt 150 Bonus, die letzte 500, und jede beim Sieg übrige Talonkarte 25. Ein schneller Sieg bringt einen Bonus, Mittel und das Tagesblatt verdoppeln die Summe, Schwer verdreifacht sie."],
        ["Ist jedes TriPeaks-Spiel lösbar?", "Nicht jedes zufällige Spiel, aber die meisten, wenn man weiß, wo jede Karte liegt. Jedes Spiel auf GameLake wurde von einem Löser nach den Regeln seiner Stufe geprüft und ist lösbar."],
        ["Was ist das TriPeaks-Tagesblatt?", "Alle bekommen jeden Tag dasselbe Spiel, mit den Regeln von Mittel. Räum es ab, um deine Tagesserie zu halten und dein Ergebnis mit Freunden zu vergleichen."],
        ["Ist TriPeaks-Solitär kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
      ],
    },
    backgammon: {
      intro:
        "Spiel Backgammon kostenlos online in einem hölzernen Spielkasten. Würfle, zieh deine 15 Steine einmal ums Brett, schlag einzelne Steine deines Gegners und trag als Erster alle ab. Spiel ein Match auf 1, 3 oder 5 Punkte gegen die Schildkröte Hops auf Leicht, Mittel oder Schwer, mit oder ohne Dopplerwürfel, oder gegen Freunde am selben Bildschirm oder online.",
      howTo: [
        "Du spielst die grünen Steine und ziehst sie in dein Heimfeld unten rechts, von Zunge 24 bis Zunge 1. Hops spielt die Holzsteine in die andere Richtung.",
        "Zu Beginn würfelt jeder einen Würfel. Die höhere Zahl beginnt und spielt beide Zahlen. Danach wird zu Beginn jedes Zuges automatisch für dich gewürfelt.",
        "Tippe einen Stein an und dann eine leuchtende Zunge, oder zieh ihn dorthin. Jeder Würfel zieht einen Stein um so viele Zungen, und beide Würfel dürfen denselben Stein ziehen. Ein Pasch zählt vierfach. Du musst beide Würfel setzen, wenn es geht, sonst den höheren, falls nur einer spielbar ist.",
        "Du darfst auf eine leere Zunge ziehen, auf deine eigenen Steine oder auf einen einzelnen gegnerischen Stein (einen Blot). Landest du auf einem Blot, ist er geschlagen: er kommt auf die Bar und muss über das gegnerische Heimfeld wieder einsteigen, bevor sich etwas anderes bewegt. Zwei oder mehr Steine auf einer Zunge sperren sie.",
        "Mit Rückgängig nimmst du einen Zug zurück, mit Fertig beendest du deinen Zug. Sind alle deine Steine im Heimfeld, trägst du sie in die Ablage rechts ab. Wer zuerst alle 15 abgetragen hat, gewinnt das Spiel.",
        "Ein Sieg zählt 1 Punkt, ein Gammon (der Verlierer hat noch keinen Stein abgetragen) 2 und ein Backgammon (er hat sogar noch einen Stein auf der Bar oder im Heimfeld des Siegers) 3. Mit Dopplerwürfel darfst du vor dem Würfeln verdoppeln: dein Gegner nimmt an und spielt um das Doppelte weiter, oder er gibt auf und verliert das Spiel zum aktuellen Wert.",
      ],
      tips: [
        "Besetze Punkte, vor allem deinen 5er-, 4er- und Barpunkt (7). Zwei Steine zusammen können nicht geschlagen werden und versperren Hops den Weg.",
        "Lass möglichst keine Blots in sechs oder weniger Zungen Abstand zu Hops' Steinen stehen: so ein Blot wird etwa bei jedem dritten Wurf getroffen. Weiter entfernt ist das Risiko viel kleiner.",
        "Bau eine Blockade. Sechs Punkte am Stück sperren einen Stein dahinter komplett ein, schon vier oder fünf machen die Flucht schwer.",
        "Bring deine hinteren Steine früh in Bewegung, oder bilde einen Anker auf Hops' 5er- oder 4er-Punkt, damit sie immer einen sicheren Halt haben.",
        "Achte auf die Pips in der Ablage. Klar vorn im Rennen? Hör auf zu kämpfen und lauf heim. Hinten? Halte deinen Anker und warte auf einen Treffer.",
        "Hinten und ein Gammon droht? Trag schnell wenigstens einen Stein ab: schon ein abgetragener Stein verhindert die doppelte Niederlage.",
        "Doppel, wenn du klar vorn liegst, das Spiel aber noch nicht gewonnen ist. Nimm ein Doppel an, wenn du noch etwa jedes vierte Spiel gewinnen würdest.",
        "Kommst du nicht weiter? Drück Zeig's mir: Hops leuchtet den besten Zug für deinen Wurf an und erklärt ihn in einem Satz, und er sagt dir auch, wann du doppeln, annehmen oder aufgeben solltest. Gecoachte Matches zählen als Übung.",
      ],
      faq: [
        ["Wie spielt man Backgammon?", "Jeder Spieler hat 15 Steine und zieht sie nach zwei Würfeln einmal ums Brett in sein Heimfeld. Auf eine Zunge mit zwei oder mehr gegnerischen Steinen darf man nicht ziehen; landet man auf einem einzelnen, wird er auf die Bar geschlagen. Sind alle eigenen Steine im Heimfeld, trägt man sie ab. Wer zuerst alle 15 abgetragen hat, gewinnt."],
        ["Wie gewinnt man beim Backgammon?", "Besetze Punkte, um den Gegner zu blockieren, schlag seine Blots, wenn es sicher ist, lass deine eigenen nicht in Reichweite stehen und lauf heim, wenn du bei den Pips vorn liegst. Eine Blockade aus mehreren Punkten am Stück kann gegnerische Steine bis zum Schluss einsperren."],
        ["Was sind Gammon und Backgammon?", "Trägst du alle Steine ab, bevor dein Gegner einen einzigen abgetragen hat, gewinnst du ein Gammon, das 2 Punkte zählt. Hat er außerdem noch einen Stein auf der Bar oder in deinem Heimfeld, ist es ein Backgammon und zählt 3. Der Dopplerwürfel vervielfacht diese Werte."],
        ["Wie funktioniert der Dopplerwürfel?", "Vor dem Würfeln darf der Spieler, der den Würfel hat (am Anfang beide), den Einsatz verdoppeln. Der Gegner nimmt an, spielt um das Doppelte weiter und bekommt den Würfel (nur er darf danach doppeln), oder er gibt auf und verliert das Spiel zum aktuellen Wert. Im Match wird im Crawford-Spiel, dem Spiel direkt nachdem jemand einen Punkt vor dem Sieg steht, nicht gedoppelt."],
        ["Was passiert, wenn ich nicht ziehen kann?", "Kann kein Stein mit deinem Wurf ziehen, setzt du aus. Ist nur eine der beiden Zahlen spielbar, spielst du diese; wäre jede einzeln spielbar, aber nicht beide, musst du die höhere spielen. Das Spiel lässt nur erlaubte Züge zu."],
        ["Kann ich online mit Freunden Backgammon spielen?", "Ja. Wähle Online, dann Mit Freund spielen, und schick den Link. Online wird ein Match auf 3 Punkte mit Dopplerwürfel gespielt; der Tisch würfelt und prüft jeden Zug. Du hast 60 Sekunden pro Zug. Schnelles Spiel findet dir einen Gegner, und kommt in 20 Sekunden niemand, setzt sich Hops an den Tisch."],
        ["Wie stark ist Hops?", "Auf Leicht spielt Hops locker und macht oft Fehler, ideal zum Lernen. Auf Mittel wägt er alle möglichen Züge seines Wurfs ab, auf Schwer schaut er zusätzlich, wie du auf jeden davon antworten könntest."],
        ["Ist Backgammon kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    dotsandboxes: {
      intro:
        "Spiel Käsekästchen kostenlos online gegen Hops, die Schildkröte, oder reicht das Handy weiter, zu zweit bis zu viert. Abwechselnd zieht ihr Linien zwischen Punkten; wer die vierte Seite eines Kästchens zieht, bekommt es und ist noch mal dran. Wähl ein kleines, mittleres oder großes Spielfeld, oder spiel Käsekästchen online mit Freunden: Link schicken, und sie machen von jedem Handy oder Computer aus mit.",
      howTo: [
        "Wähl Leicht, Mittel oder Schwer, um gegen Hops zu spielen (bei 3 oder 4 Spielern machen seine Freunde mit), oder Freunde, um auf einem Gerät zu spielen. Wähl ein Feld mit 3×3, 5×5 oder 7×7 Kästchen und tippe auf Los geht's.",
        "Wenn du dran bist, zieh eine Linie zwischen zwei benachbarten Punkten: Tippe in die Lücke dazwischen oder zieh von einem Punkt zum nächsten.",
        "Ziehst du die vierte Seite eines Kästchens, gehört es dir: Es färbt sich in deiner Farbe und du bist noch mal dran.",
        "Dein Zug endet mit einer Linie, die kein Kästchen schließt. Eine Linie, die einem Kästchen die dritte Seite gibt, schenkt es dem nächsten Spieler.",
        "Sind alle Kästchen vergeben, gewinnt, wer die meisten hat.",
      ],
      tips: [
        "Zieh am Anfang nie die dritte Seite eines Kästchens: Der nächste Spieler schnappt es sich einfach.",
        "Früher oder später verschenkt jede Linie Kästchen. Dann gib zuerst die kürzeste Kette her.",
        "Gib eine Kette aus zwei Kästchen mit ihrer mittleren Linie her, dann kann man sie dir nicht zurückgeben.",
        "Der Doppeltrick: Öffnet dein Gegner eine lange Kette, nimm alle Kästchen außer den letzten zwei und lass die beiden mit einer Linie dazwischen liegen. Er nimmt sie, muss dann aber die nächste Kette für dich öffnen.",
        "Lange-Ketten-Regel (zwei Spieler): Auf allen drei Feldern hier (gerade Anzahl Punkte) will, wer angefangen hat, eine gerade Zahl langer Ketten (3 oder mehr Kästchen), der andere eine ungerade. Kämpf darum, solange es sichere Linien gibt.",
        "Die Kontrolle über einen Ring kostet doppelt so viel: vier Kästchen statt zwei.",
        "Du hängst fest? Tippe auf Zeig's mir: Hops zeigt eine gute Linie und sagt, warum, zum Beispiel „Diese Linie verschenkt nichts“.",
        "Um online mit Freunden zu spielen, öffne den Tab Online, wähl Mit Freund spielen und 2, 3 oder 4 Spieler und schick den Link. Online wird auf dem 5×5-Feld gespielt, mit 30 Sekunden pro Linie.",
      ],
      faq: [
        ["Wie spielt man Käsekästchen?", "Man beginnt mit einem Gitter aus Punkten. Abwechselnd zieht jeder eine Linie zwischen zwei benachbarten Punkten. Wer die vierte Seite eines Kästchens zieht, bekommt es und ist noch mal dran. Sind alle Kästchen vergeben, gewinnt, wer die meisten hat."],
        ["Ist man nach einem Kästchen noch mal dran?", "Ja. Schließt du ein Kästchen (oder zwei auf einmal), musst du noch eine Linie ziehen. Dein Zug endet mit der ersten Linie, die kein Kästchen schließt."],
        ["Was ist die beste Strategie bei Käsekästchen?", "Verschenk keine dritte Seite, solange du es vermeiden kannst. Verschenkt jede Linie Kästchen, gib zuerst die kürzesten Ketten her und behalte die Kontrolle über die langen: Nimm von jeder Kette, die dein Gegner öffnet, alle außer zwei und gib ihm die letzten zwei zurück, damit er die nächste öffnen muss."],
        ["Was ist die Lange-Ketten-Regel?", "Eine Regel für zwei Spieler, die zeigt, wer die langen Ketten bekommt. Auf einem Feld mit einer geraden Anzahl Punkte, wie allen drei Feldern hier, will der erste Spieler eine gerade Zahl langer Ketten (3 oder mehr Kästchen), der zweite eine ungerade."],
        ["Was ist der Doppeltrick?", "Nimmst du alle Kästchen einer Kette außer den letzten zwei und lässt die beiden mit einer Linie dazwischen liegen, schließt dein Gegner beide mit einer Linie. Danach muss er noch mal ziehen und öffnet dir fast immer eine neue Kette."],
        ["Wie heißt Käsekästchen in anderen Sprachen?", "Auf Englisch heißt es Dots and Boxes, auf Spanisch Timbiriche, auf Portugiesisch Jogo dos Pontinhos, auf Türkisch Kutu Kapmaca und auf Französisch Pipopipette. Der französische Mathematiker Édouard Lucas hat das Spiel 1889 als Erster beschrieben."],
        ["Wie gut spielt Hops?", "Auf Leicht spielt er locker und verschenkt manchmal Kästchen. Auf Mittel nimmt er jedes freie Kästchen und vermeidet dritte Seiten. Auf Schwer zählt er Ketten und Ringe, kämpft mit der Lange-Ketten-Regel um die Kontrolle und spielt am Ende den Doppeltrick."],
        ["Kann ich Käsekästchen online mit Freunden spielen?", "Ja. Wähl Online, dann Mit Freund spielen und 2, 3 oder 4 Spieler und schick den Link. Hops und seine Freunde besetzen freie Plätze. Schnelles Spiel findet einen anderen Spieler für dich. Kein Konto nötig."],
        ["Ist Käsekästchen kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto. Gehst du mitten im Spiel, wird es gespeichert."],
      ],
    },
    cribbage: {
      intro:
        "Spiel Cribbage kostenlos online gegen Hops, mit einem echten Steckbrett auf dem See. Leg zwei Karten in die Krippe, sammle auf dem Weg zur 31 Punkte für Fünfzehner, Paare und Folgen und zähl danach deine Hand mit der Startkarte, während Hops laut mitzählt: Fünfzehn zwei, fünfzehn vier. Wer zuerst 121 erreicht, gewinnt. Wähle Leicht, Mittel oder Schwer oder spiel online mit Freunden.",
      howTo: [
        "Du und Hops bekommt je 6 Karten. Wähle 2 davon für die Krippe, eine zusätzliche Hand, die dem Geber gehört. Der Geber wechselt jedes Spiel.",
        "Eine Karte vom Stapel wird aufgedeckt: die Startkarte. Sie zählt als fünfte Karte für beide Hände und die Krippe. Ist sie ein Bube, bekommt der Geber 2 Punkte (His Heels).",
        "Das Auslegen: Beginnend mit dem, der nicht gibt, legt ihr abwechselnd je eine Karte und die Summe wächst. 15 oder 31 zu erreichen bringt 2, ein Paar 2, ein Drilling 6, ein Vierling 12 und eine Folge aus drei oder mehr Karten 1 pro Karte.",
        "Die Summe darf 31 nicht überschreiten. Kannst du nicht legen, ist es ein Go und der andere macht weiter; wer zuletzt gelegt hat, bekommt 1 (2 für genau 31). Dann beginnt die Summe wieder bei 0, und die allerletzte Karte bringt 1.",
        "Die Wertung: Zuerst zählt der Nicht-Geber, dann der Geber, dann die Krippe, jeweils mit der Startkarte. Jede Kartengruppe mit der Summe 15 bringt 2, jedes Paar 2, jede Folge 1 pro Karte, 4 Karten einer Farbe auf der Hand 4 (mit passender Startkarte 5; die Krippe braucht alle 5) und der Bube in der Farbe der Startkarte 1 (His Nobs).",
        "Dein hinterer Stecker springt um so viele Löcher vor den vorderen, wie du Punkte machst. Wer zuerst 121 erreicht, gewinnt sofort, auch mitten im Spiel. Gewinnst du, bevor Hops 91 erreicht, ist das ein Skunk, vor 61 ein Doppel-Skunk.",
      ],
      tips: [
        "In die eigene Krippe gehören Karten, die zusammenpassen: eine 5, ein Paar, zwei Karten mit der Summe 15 oder nahe beieinander liegende Karten. In Hops' Krippe legst du weit auseinander liegende Karten wie einen König und eine 9, und möglichst nie eine 5.",
        "Behalte die Karten, die punkten: Fünfen mit Zehnerkarten, Paare und Folgen. Zehnerkarten sind 10, Bube, Dame und König, also macht eine 5 mit vielen Startkarten 15.",
        "Spiel möglichst eine Karte unter 5 aus: Dann kann Hops' nächste Karte keine 15 machen.",
        "Lass die Summe nicht bei 5 oder 21 stehen: Sechzehn Karten im Stapel zählen 10 und würden Hops 15 oder 31 bringen.",
        "Überleg zweimal, bevor du Hops' Karte paarst: Er kann mit einem Drilling für 6 antworten.",
        "Heb dir eine kleine Karte für das Ende der Runde auf: Sie kann dir die 31 oder den Punkt fürs Go bringen.",
        "Am Lernen? Drück Zeig's mir: Hops wählt die zwei besten Karten für die Krippe oder die beste Karte zum Legen und sagt, warum. Gecoachte Partien zählen als Übung.",
        "Schalte Schnell ein für flottere Züge und Wertungen.",
      ],
      faq: [
        ["Wie spielt man Cribbage?", "Jeder Spieler bekommt 6 Karten und legt 2 in die Krippe des Gebers, dann wird eine Startkarte aufgedeckt. Abwechselnd werden Karten gelegt, ohne 31 zu überschreiten; Fünfzehner, Paare, Folgen und die letzte Karte bringen Punkte. Danach werden beide Hände und die Krippe mit der Startkarte gezählt. Die Punkte werden auf einem Brett gesteckt, und wer zuerst 121 erreicht, gewinnt."],
        ["Wie zählt man eine Cribbage-Hand?", "Jede Kartengruppe mit der Summe 15 bringt 2, jedes Paar 2, jede Folge aus drei oder mehr Karten 1 pro Karte, 4 Karten einer Farbe auf der Hand 4 (5, wenn die Startkarte passt) und der Bube in der Farbe der Startkarte 1. Man zählt laut mit: Fünfzehn zwei, fünfzehn vier, ein Paar sechs …"],
        ["Was ist die höchste Hand beim Cribbage?", "29 Punkte: drei Fünfen und der Bube der vierten Farbe auf der Hand, dazu die 5 dieser Farbe als Startkarte. Das sind acht Fünfzehner, ein Vierling und His Nobs."],
        ["Was ist ein Skunk beim Cribbage?", "Gewinnt man, bevor der Gegner 91 Punkte hat, ist das ein Skunk, vor 61 ein Doppel-Skunk. Beide Linien sind auf dem Brett markiert, und die Endkarte zeigt es an."],
        ["Was sind His Heels und His Nobs?", "His Heels: Ist die Startkarte ein Bube, bekommt der Geber sofort 2 Punkte. His Nobs: Der Bube in der Farbe der Startkarte bringt in einer Hand oder der Krippe 1 Punkt."],
        ["Was bedeutet Go beim Cribbage?", "Kannst du keine Karte legen, ohne über 31 zu kommen, sagst du Go. Der andere legt alle Karten, die noch gehen, und wer zuletzt gelegt hat, bekommt 1 (oder 2 für genau 31). Dann beginnt die Summe von vorn. Das Spiel sagt Go für dich."],
        ["Kann ich online mit Freunden Cribbage spielen?", "Ja. Wähle Online, dann Mit Freund spielen, und schick den Link, oder nutze Schnelles Spiel. Jede Partie bis 121 ist eine Runde. Der Tisch mischt und gibt, hält deine Karten bis zur Wertung verdeckt und prüft jeden Zug; du hast 30 Sekunden pro Zug. Kommt niemand, setzt sich Hops an den Platz."],
        ["Wie stark ist Hops?", "Auf Leicht behält Hops, was sofort punktet, und legt eher sorglos. Auf Mittel denkt er an die Startkarte und schenkt dir keine leichten Punkte. Auf Schwer rechnet er jedes Ablegen über alle 46 möglichen Startkarten durch, Krippe eingeschlossen, und plant sein Auslegen bis zum Ende des Spiels."],
        ["Ist Cribbage kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    burraco: {
      intro:
        "Spiel Burraco kostenlos gegen Hops: das italienische Rommé-artige Kartenspiel für zwei mit zwei Decks und vier Jokern. Leg Folgen und Sätze aus, bau einen Burraco aus sieben Karten, nimm dein Pozzetto und geh als Erster raus. Wähle ein kurzes Spiel bis 1005 oder ein volles bis 2005 und tippe auf Zeig's mir, damit Hops den besten Zug zeigt. Spiele eins gegen eins, im Team (zwei gegen zwei, Hops, Pip und Shelly besetzen die anderen Plätze) oder online mit Freunden und anderen Spielern.",
      howTo: [
        "Jeder bekommt 13 Karten. Zwei weitere Stapel zu 11 Karten, die Pozzetti, liegen bereit. Eine Karte eröffnet die Ablage, der Rest ist der Stapel.",
        "Zieh in deinem Zug eine Karte vom Stapel oder nimm die ganze Ablage, wenn ihre oberste Karte in eine Reihe passt (sie muss sofort verwendet werden).",
        "Leg Reihen aus: 3 oder mehr Karten gleichen Werts oder gleicher Farbe in Folge (das Ass kann niedrig oder hoch sein). Joker und 2er sind wild, aber nur einer pro Reihe.",
        "Eine Reihe mit 7 oder mehr Karten ist ein Burraco: +200 Punkte ohne wilde Karte (sauber), +100 mit (unsauber). Du kannst jederzeit Karten an deine Reihen anlegen.",
        "Beende den Zug mit einem Abwurf. Leerst du die Hand zum ersten Mal, nimmst du dein Pozzetto. Zum endgültigen Rausgehen brauchst du einen Burraco auf dem Tisch: +100 und die Runde wird gewertet. Wer zuerst das Ziel erreicht, gewinnt.",
      ],
      tips: [
        "Nimm die Ablage, wenn sie groß ist oder ihre oberste Karte eine Reihe verlängert: all diese Karten sind zusätzliches Material und Punkte.",
        "Strebe früh einen sauberen Burraco an: er zählt doppelt so viel wie ein unsauberer, spar Joker und 2er also für Lücken, die du anders nicht füllst.",
        "Wirf keine Karten ab, die an eine Reihe auf dem Tisch passen, und eine wilde Karte nur, wenn es nicht anders geht: Hops schnappt sich die Ablage.",
        "Beobachte, was Hops aufnimmt und abwirft. Nimmt er ständig die Ablage, vergrab die Karten, die zu seinen Reihen passen.",
        "Nimm dein Pozzetto früh. Endet die Runde ohne, verlierst du 100 Punkte.",
        "Karten auf der Hand zählen gegen dich, leg also hohe (Asse, Joker) aus, bevor die Runde endet.",
        "Du lernst noch? Tipp auf Zeig's mir: Hops zeigt, ob du ziehen oder die Ablage nehmen sollst, was auszulegen und was abzuwerfen ist, mit dem Grund in einer Zeile. Spiele mit Hilfe sind Übung und zählen nicht als Siege.",
      ],
      faq: [
        ["Wie spielt man Burraco?", "Zwei Spieler bekommen 13 Karten aus zwei Decks plus vier Jokern. In jedem Zug ziehst du (oder nimmst die Ablage), legst Folgen und Sätze aus und wirfst ab. Reihen mit 7 Karten sind Burracos und bringen große Boni. Nimm dein Pozzetto, wenn die Hand leer ist, und geh mit einem Burraco auf dem Tisch raus. Jede Runde wird gewertet, wer zuerst das Ziel erreicht, gewinnt."],
        ["Was ist ein Burraco?", "Eine Reihe aus sieben oder mehr Karten. Ein sauberer Burraco hat keine wilde Karte und bringt +200; ein unsauberer nutzt einen Joker oder eine 2 als Ersatz und bringt +100. Die Karten zählen zusätzlich."],
        ["Was ist das Pozzetto?", "Ein eigener Stapel aus 11 Karten für jede Seite. Leerst du die Hand (durch Auslegen oder Abwerfen), nimmst du dein Pozzetto und spielst weiter. Beendest du die Runde, ohne es genommen zu haben, verlierst du 100 Punkte."],
        ["Darf ich die Ablage jederzeit nehmen?", "Beim Ziehen, wenn die oberste Karte sofort ausgelegt werden kann: an eine eigene Reihe angelegt oder mit zwei Handkarten. Du nimmst den ganzen Stapel und musst diese Karte vor Zugende verwenden."],
        ["Wie wird Burraco gewertet?", "Jede ausgelegte Karte zählt ihren Wert: Ass 15, 2 20, Joker 30, 8 bis König 10, 3 bis 7 fünf. Dazu kommen Burraco-Boni (+200 sauber, +100 unsauber), +100 fürs Rausgehen; abgezogen werden die Restkarten und 100, wenn das Pozzetto nie genommen wurde."],
        ["Kann ich Burraco im Team oder online spielen?", "Ja. Wähle Team (2 gegen 2) für die Vierer-Partie: du und Hops gegen Pip und Shelly, jeder bekommt 11 Karten, das Team teilt seine Reihen und hat ein Pozzetto. Tippe auf Online, um mit einem Freund oder einer anderen Person an einem Tisch für zwei oder vier zu spielen; Hops besetzt leere Plätze."],
      ],
    },
    scopa: {
      "intro": "Spiele Scopa kostenlos online gegen Hops: das italienische Fangspiel für zwei Spieler oder zu viert mit Partner (2 gegen 2). Pro Zug spielst du eine Karte aus dem italienischen 40-Karten-Blatt, nimmst Tischkarten mit demselben Wert oder mit der passenden Summe und fegst den Tisch leer für eine Scopa (Besen). Hol die meisten Karten, die meisten Münzen, die 7 der Münzen (den Settebello) und die beste Primiera und erreiche 11 Punkte, um zu gewinnen. Wähle Leicht, Mittel oder Schwer, drück auf „Zeig mir den Zug“ für einen Tipp oder eröffne einen Online-Tisch mit einem Freund.",
      "howTo": [
        "Das italienische Blatt hat 40 Karten in vier Farben (Münzen, Kelche, Schwerter, Stäbe): Ass, 2 bis 7, Bube (8), Reiter (9) und König (10). Jeder bekommt 3 Karten, und 4 Karten werden offen auf den Tisch gelegt.",
        "Du spielst pro Zug eine Karte. Liegt auf dem Tisch eine Karte mit demselben Wert, musst du sie nehmen (eine davon, wenn es mehrere gibt).",
        "Sonst nimmst du Tischkarten, deren Werte zusammen deine Karte ergeben (du wählst, welche), zum Beispiel eine 3 und eine 4 mit einer 7. Kannst du nichts nehmen, bleibt deine Karte auf dem Tisch liegen.",
        "Wer alle Karten vom Tisch nimmt, macht eine Scopa und bekommt einen Punkt (nicht mit der letzten Karte einer Runde). Sind beide Hände leer, gibt es wieder je 3 Karten, bis der Stapel aufgebraucht ist; wer zuletzt genommen hat, bekommt auch die Karten, die noch auf dem Tisch liegen.",
        "Jede Runde bringt je einen Punkt für die meisten Karten, die meisten Münzen, die 7 der Münzen (Settebello) und die beste Primiera, dazu einen Punkt für jede Scopa. Wer zuerst 11 erreicht, gewinnt."
      ],
      "tips": [
        "Nimm die 7 der Münzen, wann immer du kannst: Sie ist allein schon einen Punkt wert, und die meisten Siebener sind es auch für die Primiera.",
        "Lass nie 10 oder weniger insgesamt auf dem Tisch liegen: Eine Karte mit dem passenden Wert fegt sie für eine Scopa ab.",
        "Leg Karten mit niedrigem Wert ab, die keine Münzen sind, und heb Siebener, Sechser und Münzen zum Nehmen auf.",
        "Kannst du auf zwei Arten nehmen, wähl die Kartengruppe mit den meisten Münzen und Siebenern, nicht die mit den meisten Karten.",
        "Zähl mit, welche Siebener und Münzen schon gespielt wurden: Sie entscheiden über die Primiera und den Münzpunkt.",
        "Du lernst noch? Drück auf „Zeig mir den Zug“: Hops zeigt dir den besten Zug und erklärt ihn. Mit Hilfe gespielte Partien sind Übung und zählen nicht als Siege."
      ],
      "faq": [
        [
          "Wie spielt man Scopa?",
          "Jeder hält 3 Karten, und 4 liegen auf dem Tisch. Du spielst eine Karte und nimmst eine Tischkarte mit demselben Wert oder Tischkarten, die zusammen ihren Wert ergeben; geht das nicht, bleibt sie auf dem Tisch. Den Tisch leer zu räumen ist eine Scopa. Punkte gibt es für die meisten Karten, die meisten Münzen, die 7 der Münzen, die Primiera und die Scope; wer zuerst 11 hat, gewinnt."
        ],
        [
          "Wie viele Karten bekommt man bei Scopa?",
          "Je 3 aus einem italienischen 40-Karten-Blatt, dazu 4 offene Karten auf dem Tisch. Sind die Hände leer, gibt es wieder je 3 Karten, bis der Stapel aufgebraucht ist."
        ],
        [
          "Was ist eine Scopa?",
          "Alle Karten vom Tisch in einem Zug zu nehmen. Das bringt einen Punkt, außer mit der allerletzten Karte der Runde."
        ],
        [
          "Was ist die Primiera?",
          "Ein Punkt für die beste Gruppe aus vier Karten, je eine pro Farbe: 7 = 21, 6 = 18, Ass = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 und Bildkarten = 10. Du brauchst eine Karte jeder Farbe, um mitzuhalten."
        ],
        [
          "Kann man Scopa zu viert spielen?",
          "Ja: 2 gegen 2 mit Partner, der Partner sitzt dir gegenüber. Partner legen ihre Karten und Punkte zusammen."
        ]
      ]
    },
    tressette: {
      "intro": "Spiel Tressette kostenlos online gegen Hops: der italienische Stichspiel-Klassiker ohne Trumpf, zu zweit oder zu viert mit Partner (2 gegen 2). Jeder hält 10 Karten aus dem italienischen 40-Karten-Blatt, die höchste Karte der ausgespielten Farbe sticht, und die Drei schlägt sogar das Ass. Zu zweit ziehst du nach jedem Stich vom Stapel nach; ist er leer, und zu viert immer, musst du Farbe bedienen. Hol Stiche voller Asse, Dreier und Zweier, spar dir einen sicheren Gewinner für den letzten Stich auf und erreiche 21 Punkte (oder 11 im kurzen Spiel). Wähl Leicht, Mittel oder Schwer, tipp auf „Zeig mir den Zug“ für einen Tipp oder eröffne einen Online-Tisch mit einem Freund.",
      "howTo": [
        "Das italienische Blatt hat 40 Karten in vier Farben (Münzen, Kelche, Schwerter, Stäbe): Ass, 2 bis 7, Bube, Reiter und König. Jeder bekommt 10 Karten; zu zweit bilden die übrigen 20 den Stapel.",
        "Du spielst pro Zug eine Karte, und die höchste Karte der ausgespielten Farbe sticht. Die Rangfolge ist 3, 2, Ass, König, Reiter, Bube, 7, 6, 5, 4. Es gibt keinen Trumpf: Eine Karte einer anderen Farbe sticht nie.",
        "Der Gewinner des Stichs nimmt die Karten, zieht (zu zweit) zuerst nach und spielt den nächsten Stich aus. Solange der Stapel reicht, darfst du jede Karte spielen; ist er leer, und zu viert immer, musst du Farbe bedienen, wenn du kannst.",
        "Die Punkte werden in Dritteln gezählt: Ass = 1 Punkt; 3, 2, König, Reiter und Bube = je ⅓; der letzte Stich = 1 Punkt. Am Ende der Runde lässt jedes Team den Bruch weg, sodass eine Runde insgesamt 11 Punkte wert ist.",
        "Es wird Runde um Runde gespielt, bis eine Seite 21 Punkte erreicht (11 im kurzen Spiel). Zu viert spielt ihr 2 gegen 2: Partner sitzen sich gegenüber und zählen ihre Punkte zusammen."
      ],
      "tips": [
        "Spiel kein Ass aus, solange die 3 und die 2 dieser Farbe noch draußen sind: Sie stechen es. Spiel es aus, wenn es die beste Karte ist, die noch übrig ist.",
        "Spar dir einen sicheren Gewinner für den letzten Stich auf: Er ist einen ganzen Punkt wert.",
        "Dein Partner gewinnt den Stich? Gib eine Karte mit Punkten dazu (ein Ass, eine 3, eine 2 oder ein Bild) und verschwende keine gute Karte auf einen Stich, der schon euch gehört.",
        "Wenn du einen Stich nicht gewinnen kannst, wirf deine schwächste Karte ab und heb dir die Dreier, Zweier und Asse für später auf.",
        "Du lernst noch? Tipp auf „Zeig mir den Zug“: Hops zeigt dir die beste Karte und erklärt sie. Partien mit Hilfe sind Übung und zählen nicht als Siege."
      ],
      "faq": [
        [
          "Wie spielt man Tressette?",
          "Jeder hält 10 Karten aus dem italienischen 40-Karten-Blatt. Du spielst pro Zug eine Karte, und die höchste Karte der ausgespielten Farbe sticht (3, 2, Ass, König, Reiter, Bube, 7, 6, 5, 4). Asse sind 1 Punkt wert, Dreier, Zweier und Bilder je ⅓, der letzte Stich 1 Punkt. Wer zuerst 21 hat, gewinnt."
        ],
        [
          "Ist die Drei bei Tressette wirklich höher als das Ass?",
          "Ja. Die Rangfolge ist 3, 2, Ass, König, Reiter, Bube, 7, 6, 5, 4, also ist die Drei die stärkste Karte und das Ass nur die dritte, obwohl es den vollen Punkt bringt."
        ],
        [
          "Muss man bei Tressette Farbe bedienen?",
          "Ja, sobald der Stapel leer ist. Zu zweit darfst du jede Karte spielen, solange noch Karten im Stapel liegen; zu viert gibt es keinen Stapel, also musst du ab dem ersten Stich Farbe bedienen."
        ],
        [
          "Wie viele Punkte ist eine Runde Tressette wert?",
          "11: Die vier Asse (4), zwanzig ⅓-Karten (6⅔) und der letzte Stich (1) ergeben 11⅔, und jede Seite lässt ihren Bruch weg. Das Spiel geht bis 21, im kurzen Spiel bis 11."
        ],
        [
          "Kann man Tressette zu viert spielen?",
          "Ja: 2 gegen 2 mit Partner, der Partner sitzt dir gegenüber. Jeder hat 10 Karten und es gibt keinen Stapel, also musst du jedes Mal Farbe bedienen."
        ]
      ]
    },
    wordquad: {
      "intro": "Spiel Vier Wörter raten kostenlos online: vier versteckte Wörter mit 5 Buchstaben gleichzeitig, eine Tastatur und 9 Versuche. Jedes Wort, das du tippst, landet auf allen vier Feldern, und jedes Feld färbt es für sein eigenes Lösungswort – ein guter Versuch kann also mehrere Wörter auf einmal aufdecken. Wechsle zu 8 Wörtern für die große Herausforderung mit 13 Versuchen, komm für das Tagesrätsel zurück (jeden Tag dieselben vier Wörter für alle) und drück auf „Zeig's mir“, wenn du feststeckst: Hops wählt das Feld, das der Lösung am nächsten ist, und zeigt dir ein passendes Wort.",
      "howTo": [
        "Tippe ein echtes Wort mit 5 Buchstaben und drück Enter. Es erscheint gleichzeitig auf allen vier Feldern.",
        "Jedes Feld färbt den Versuch für sein eigenes verstecktes Wort: Grün = richtiger Buchstabe an der richtigen Stelle, Gelb (mit Punkt) = in diesem Wort, aber an einer anderen Stelle, Dunkel = nicht in diesem Wort.",
        "Ein Feld ist gelöst, wenn du sein Wort tippst; dort ist dann Schluss, die anderen Felder laufen weiter.",
        "Löse alle vier in höchstens 9 Versuchen, um zu gewinnen. Im Modus mit 8 Wörtern hast du 13 Versuche für acht Felder.",
        "Die Tastatur zeigt pro Feld ein kleines Kästchen, so siehst du auf einen Blick, was jeder Buchstabe auf jedem Feld bewirkt hat."
      ],
      "tips": [
        "Starte mit zwei oder drei Wörtern aus verschiedenen häufigen Buchstaben, zum Beispiel HERAN, FOLGT und MUSIK: Zusammen testen sie fünfzehn Buchstaben auf jedem Feld.",
        "Löse nach den Startwörtern zuerst das Feld, auf das die wenigsten Wörter noch passen, und nutz das Gelernte dann für die anderen.",
        "Verschwende deine letzten Versuche nicht an Felder, die du noch nicht lösen kannst: Jeder Versuch sollte auf einem Feld die Lösung sein können.",
        "Achte auf die Kästchen auf der Tastatur: Ein Buchstabe, der auf drei Feldern dunkel und auf einem grün ist, verrät dir genau, wo er hingehört.",
        "Du lernst noch? Drück auf „Zeig's mir“: Hops sagt dir, an welchem Feld du arbeiten solltest, und nennt ein Wort, das zu allen Hinweisen passt. Spiele mit Hilfe zählen trotzdem als Sieg."
      ],
      "faq": [
        [
          "Wie spielt man Vier Wörter raten?",
          "Tippe ein Wort mit 5 Buchstaben und drück Enter. Der Versuch erscheint auf allen vier Feldern, und jedes färbt ihn für sein eigenes verstecktes Wort. Finde alle vier Wörter in 9 Versuchen, um zu gewinnen."
        ],
        [
          "Wie viele Versuche hat man?",
          "9 Versuche für vier Wörter und 13 Versuche für acht Wörter. Ein Feld stoppt, sobald du es gelöst hast."
        ],
        [
          "Gibt es ein tägliches Rätsel?",
          "Ja. Das Tagesrätsel hat vier Wörter, jeden Tag dieselben für alle, die in deiner Sprache spielen, mit einer Serie auf GameLake."
        ],
        [
          "Was zeigt die Tastatur?",
          "Jede Taste hat pro Feld ein kleines Kästchen: grün, gelb oder dunkel, je nachdem, was der Buchstabe auf diesem Feld bewirkt hat, und ein leeres Kästchen, sobald ein Feld gelöst ist."
        ],
        [
          "Ist das wie Quordle und Octordle?",
          "Es ist dieselbe Idee: mehrere Wörter mit 5 Buchstaben gleichzeitig mit gemeinsamen Versuchen lösen – mit GameLakes eigenen Wortlisten in 8 Sprachen und einem kostenlosen Tagesrätsel."
        ]
      ]
    },
    flags: {
      "intro": "Spiel das Flaggen-Quiz kostenlos online: Errate zu jeder Flagge das Land und steig Level für Level auf. Leicht zeigt die bekanntesten Länderflaggen mit 4 Antworten, Mittel alle 194 Länder mit ähnlichen Antworten aus demselben Kontinent, und bei Schwer tippst du den Namen selbst ein. Dazu kommt das tägliche Länderrätsel: Errate das Land des Tages an seinem Umriss in 6 Versuchen, mit Entfernung, Richtung und Nähe nach jedem Tipp. So lernst du die Flaggen der Welt ganz nebenbei.",
      "howTo": [
        "Wähle Leicht, Mittel oder Schwer. Eine Flagge erscheint, und du wählst (oder tippst) das Land, zu dem sie gehört.",
        "Jedes Level hat 10 Flaggen: Mit 8 richtigen Antworten schaffst du es und schaltest das nächste frei, die Flaggen werden dabei immer weniger bekannt. Nach drei Fehlern ist das Level vorbei.",
        "Bei Mittel stammen die falschen Antworten aus demselben Kontinent, deshalb sehen sich die Flaggen ähnlicher.",
        "Im Tagesrätsel tippst du ein beliebiges Land, um den Umriss des Tages zu erraten. Jeder Tipp zeigt dir, wie viele km die Lösung entfernt ist, einen Pfeil in ihre Richtung und einen Nähe-Wert (100 % = gefunden).",
        "Zeig's mir: Im Quiz nennt dir Hops den Kontinent und streicht zwei falsche Antworten, im Tagesrätsel verrät er erst den Kontinent, dann den Anfangsbuchstaben und zuletzt die Flagge."
      ],
      "tips": [
        "Lerne Flaggen in Familien: die nordischen Kreuze, die panarabischen Farben Rot, Weiß, Schwarz und Grün, die panafrikanischen Farben Grün, Gelb und Rot und die panslawischen Farben Weiß, Blau und Rot.",
        "Achte auf die Details, die Zwillinge unterscheiden: Tschad und Rumänien sind fast gleich, Andorra und Moldawien haben zusätzlich ein Wappen in der Mitte.",
        "Starte im Tagesrätsel mit einem großen Land in der Mitte der Karte, damit du schnell eine Richtung bekommst, und folge dann dem Pfeil.",
        "Ein Nähe-Wert über 90 % bedeutet ein Nachbarland: Überleg, welche Länder an deinen Tipp grenzen.",
        "Spiel das Tagesrätsel jeden Tag: Das Land ist für alle gleich, und deine Serie wächst."
      ],
      "faq": [
        [
          "Wie funktioniert das Flaggen-Quiz?",
          "Eine Flagge erscheint, und du wählst aus 4 Antworten das passende Land (bei Schwer tippst du es ein). Jedes Level hat 10 Flaggen; mit 8 richtigen schaffst du es und schaltest das nächste Level frei."
        ],
        [
          "Wie viele Länderflaggen gibt es im Quiz?",
          "194 Länder, von den größten bis zu den kleinsten. Leicht nutzt etwa 130 der größten und bekanntesten."
        ],
        [
          "Was ist das tägliche Länderrätsel?",
          "Du errätst ein Land an seinem Umriss in 6 Versuchen. Nach jedem Tipp siehst du die Entfernung in km, die Richtung und wie nah du dran bist. Jeden Tag ist es für alle dasselbe Land."
        ],
        [
          "Muss ich die Namen auf Englisch eingeben?",
          "Nein, du tippst sie auf Deutsch. Gängige Kurzformen wie USA, UK oder Großbritannien gehen auch, und die Liste schlägt dir schon beim Tippen Namen vor."
        ],
        [
          "Ist das wie Worldle?",
          "Das Tagesrätsel funktioniert genauso (Umriss, Entfernung und Richtung), und das Flaggen raten ist ein eigener Modus mit drei Stufen."
        ]
      ]
    },
    mapquiz: {
      "intro": "Spiel das Länder-Quiz kostenlos online: Ein Ländername erscheint und du tippst das Land auf der Karte an. Lerne Europa, Afrika, Asien, den Nahen Osten, Nord-, Mittel- und Südamerika, Ozeanien oder die ganze Welt Level für Level, erst die großen Länder, dann die kleinen. Auf Schwer leuchtet ein Land auf und du musst es raten, und im Tagesrätsel bekommen alle dieselben 10 Länder auf der Weltkarte.",
      "howTo": [
        "Wähle oben eine Karte: die Welt oder eine Region wie Europa oder Afrika.",
        "Über der Karte erscheint ein Ländername. Tippe das Land an. Du hast 3 Versuche pro Land, und nach einem Fehltipp siehst du, welches Land du getroffen hast.",
        "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen und das nächste freizuschalten. Die ersten Level nehmen die größten Länder, spätere die kleinen.",
        "Zoome mit zwei Fingern, dem Mausrad oder den Tasten + und −, und zieh die Karte, um sie zu verschieben. Sehr kleine Länder sind mit einem Kreis markiert, den du antippen kannst.",
        "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein, mit Vorschlägen beim Tippen. Zeig's mir zeichnet einen Ring um die Gegend, in der das Land liegt (auf Schwer verrät es den ersten Buchstaben)."
      ],
      "tips": [
        "Lerne eine Region zuerst über ihre großen Länder und setz die kleinen dazwischen: Slowenien liegt zwischen Italien, Österreich und Kroatien, Ruanda und Burundi zwischen Uganda, Tansania und der DR Kongo.",
        "Nutze Küsten und Meere als Orientierung: Welche Länder an der Ostsee, am Roten Meer oder an der Karibik liegen, merkt man sich leichter als Grenzen an Land.",
        "Wenn du danebentippst, lies den Namen des getroffenen Landes: Er zeigt dir, in welche Richtung du weitersuchen musst.",
        "Zoome hinein, bevor du ein kleines Land antippst, damit du es beim ersten Versuch triffst.",
        "Spiel jeden Tag das Tagesrätsel: 10 Länder aus der ganzen Welt, für alle gleich."
      ],
      "faq": [
        [
          "Wie funktioniert das Länder-Quiz?",
          "Ein Ländername erscheint und du tippst das Land auf der Karte an. Du hast 3 Versuche pro Land; finde 8 der 10 Länder eines Levels, um es zu schaffen."
        ],
        [
          "Welche Karten gibt es?",
          "Die Welt, Europa, Afrika, Asien, den Nahen Osten, Nordamerika, Mittelamerika und die Karibik, Südamerika und Ozeanien."
        ],
        [
          "Wie treffe ich ein sehr kleines Land?",
          "Zoome mit zwei Fingern, dem Mausrad oder der Taste + hinein. Winzige Länder wie Malta, Monaco oder die Inselstaaten im Pazifik haben außerdem einen Kreis, den du antippen kannst."
        ],
        [
          "Was ist der Modus Schwer?",
          "Ein Land leuchtet auf der Karte auf und du musst es raten: Tipp seinen Namen auf Deutsch ein. Beim Tippen erscheinen Vorschläge."
        ],
        [
          "Gibt es ein Tagesrätsel?",
          "Ja: 10 Länder auf der Weltkarte, jeden Tag für alle gleich. Teile dein Ergebnis und komm morgen für 10 neue Länder wieder."
        ]
      ]
    },
    briscola: {
      "intro": "Spiele Briscola kostenlos online gegen Hops: das italienische Stichspiel für zwei Spieler oder zu viert mit Partner (2 gegen 2). Pro Zug spielst du eine Karte aus dem italienischen 40-Karten-Blatt, gewinnst Stiche mit der höchsten Karte der ausgespielten Farbe oder mit Trumpf und sammelst die Asse und Dreier. Mit 61 von 120 Punkten hast du gewonnen. Wähle Leicht, Mittel oder Schwer, drück auf „Zeig mir den Zug“ für einen Tipp oder eröffne einen Online-Tisch mit einem Freund.",
      "howTo": [
        "Das italienische Blatt hat 40 Karten in vier Farben (Münzen, Kelche, Schwerter, Stäbe): Ass, 2 bis 7, Bube, Reiter und König. Jeder bekommt 3 Karten, und eine Karte wird unter den Stapel aufgedeckt: Ihre Farbe ist Trumpf.",
        "Der Spieler links vom Geber spielt aus (gegen Hops beginnst du). Alle spielen pro Stich eine Karte, und du musst keine Farbe bedienen.",
        "Die höchste Karte der ausgespielten Farbe gewinnt den Stich, es sei denn, es wurde Trumpf gespielt: Dann gewinnt der höchste Trumpf. Die Reihenfolge ist Ass, 3, König, Reiter, Bube, 7, 6, 5, 4, 2.",
        "Der Gewinner nimmt die Karten, zieht zuerst nach und spielt den nächsten Stich aus. Am Ende nimmt, wer zuletzt zieht, die aufgedeckte Trumpfkarte.",
        "Punkte: Ass 11, Drei 10, König 4, Reiter 3, Bube 2, der Rest 0 (insgesamt 120). Mit 61 oder mehr gewinnst du; bei 60 zu 60 gibt es ein Unentschieden."
      ],
      "tips": [
        "Spiel klein aus: Wirf eine Karte ohne Punkte und heb dir Trümpfe, Asse und Dreier für später auf.",
        "Nimm einen Stich mit einem kleinen Trumpf, wenn darin ein Ass oder eine Drei liegt, nicht für ein paar Pünktchen.",
        "Verschwende keinen Trumpf auf einen Stich ohne Punkte: Lass lieber eine billige Karte laufen.",
        "Zähle die Asse und Dreier mit: Sind sie alle weg, sind deine Könige die besten Karten.",
        "Gib deinem Partner eine Karte mit Punkten, wenn er den Stich schon gewinnt.",
        "Ist der Stapel leer, liegt alles offen: Zähl durch, was noch fehlt, und spiel die letzten drei Stiche mit Bedacht.",
        "Du lernst noch? Drück auf „Zeig mir den Zug“: Hops zeigt dir, welche Karte du spielen sollst und warum. Mit Hilfe gespielte Partien sind Übung und zählen nicht als Siege."
      ],
      "faq": [
        [
          "Wie spielt man Briscola?",
          "Jeder bekommt 3 Karten, und eine Trumpffarbe wird aufgedeckt. Ihr spielt abwechselnd eine Karte; die höchste Karte der ausgespielten Farbe sticht, außer jemand spielt Trumpf. Der Gewinner nimmt die Karten, zieht nach und spielt aus. Am Ende gewinnt, wer 61 oder mehr der 120 Punkte hat."
        ],
        [
          "Wie viele Karten bekommt man bei Briscola?",
          "Jeder bekommt 3 Karten aus einem italienischen 40-Karten-Blatt. Nach jedem Stich ziehst du wieder auf 3 nach, bis der Stapel leer ist."
        ],
        [
          "Wie viele Punkte ist jede Karte bei Briscola wert?",
          "Ass 11, Drei 10, König 4, Reiter 3, Bube 2. Die übrigen Karten (2, 4, 5, 6, 7) sind wertlos. Insgesamt gibt es 120 Punkte."
        ],
        [
          "Kann man Briscola zu viert spielen?",
          "Ja: 2 gegen 2 mit Partner, der Partner sitzt dir gegenüber. Du und dein Partner zählt eure Punkte zusammen."
        ],
        [
          "Was ist die Briscola?",
          "Die Trumpffarbe: Die unter den Stapel aufgedeckte Karte bestimmt sie. Jeder Trumpf sticht eine Karte einer anderen Farbe."
        ]
      ]
    },
    machiavelli: {
        "intro": "Spiele Machiavelli kostenlos online gegen Hops: das italienische Rommé für zwei bis vier Spieler, bei dem der Tisch gemeinsam genutzt wird und du ihn auseinandernehmen und neu aufbauen darfst. Spiele in jedem Zug mindestens eine Karte aus deiner Hand aus, teile Reihen, leihe dir Karten aus Sätzen und tausche Joker aus, solange am Ende jede Kombination gültig ist. Kannst du nicht ausspielen? Zieh eine Karte. Sei der Erste, der seine Hand leer hat.",
        "howTo": [
              "Jeder Spieler bekommt 13 Karten aus zwei Kartenspielen plus vier Joker (108 Karten). Der Rest bildet den Stapel, und der Tisch ist zu Beginn leer.",
              "In deinem Zug darfst du jede Kombination auf dem Tisch umbauen: Reihen teilen, zusammenfügen, Karten von einer Kombination in eine andere verschieben und Karten aus deiner Hand anlegen.",
              "Am Ende deines Zugs muss jede Kombination gültig sein: ein Satz aus 3 oder 4 Karten gleichen Werts in verschiedenen Farben oder eine Reihe aus 3+ Karten einer Farbe in Reihenfolge. Das Ass ist niedrig oder hoch, aber nie beides (D-K-A geht, K-A-2 nicht). Pro Kombination ist nur ein Joker erlaubt.",
              "Du musst mindestens eine Karte aus deiner Hand anlegen und darfst keine Karte vom Tisch verlieren. Wenn du nicht kannst (oder nicht willst), ziehst du eine Karte und dein Zug ist zu Ende.",
              "Wer zuerst keine Karten mehr auf der Hand hat, gewinnt. Wenn der Stapel aufgebraucht ist und niemand ausspielen kann, gewinnt, wer die wenigsten Punkte auf der Hand hat."
        ],
        "tips": [
              "Suche nach einer Möglichkeit, jeweils nur eine Karte zu spielen: Eine einzelne Karte an eine Kombination anzulegen, ist der sicherste Zug.",
              "Teile eine lange Reihe (7+ Karten) in zwei, um eine mittlere Karte für einen eigenen Satz freizubekommen.",
              "Nimm dir eine Karte aus einem Vierersatz oder vom Ende einer Reihe mit vier oder mehr Karten, um mit zwei Karten aus deiner Hand eine neue Kombination zu bilden.",
              "Heb dir einen Joker für den Zug auf, mit dem du auslegen kannst; mit einem Joker kannst du außerdem eine Karte vom Tisch nehmen.",
              "Tausche einen Joker in einer Kombination gegen die echte Karte aus und setze den Joker dann woanders ein.",
              "Wenn ein Gegner nur noch wenige Karten hat, spiele die Karten aus, die jetzt an den Tisch passen: Wenn du wartest, wird er vielleicht vor dir fertig.",
              "Du lernst noch? Drück auf Zeig mir's: Hops zeigt dir die nächste Karte, die du spielen kannst, und wohin damit. Spiele mit Hilfe sind Übungsspiele und zählen nicht als Siege."
        ],
        "faq": [
              [
                    "Wie spielt man Machiavelli?",
                    "Jeder Spieler bekommt 13 Karten aus zwei Kartenspielen plus vier Joker. In deinem Zug darfst du den ganzen Tisch umbauen, solange am Ende jede Kombination gültig ist und du mindestens eine Karte aus deiner Hand anlegst. Wenn du nicht kannst, ziehst du eine Karte. Wer zuerst keine Karten mehr auf der Hand hat, gewinnt."
              ],
              [
                    "Wie viele Karten werden bei Machiavelli ausgeteilt?",
                    "13 Karten pro Spieler, aus einem Pack mit 108 Karten (zwei Kartenspiele und vier Joker). Der Rest bildet den Stapel."
              ],
              [
                    "Darf ich Karten aus anderen Kombinationen nehmen?",
                    "Ja. Du kannst jede Karte von einer Kombination in eine andere verschieben, Reihen teilen und Kombinationen zusammenfügen, solange am Ende deines Zugs jede Kombination gültig ist."
              ],
              [
                    "Was macht ein Joker?",
                    "Er steht für jede beliebige Karte, einer pro Kombination. Wenn du die echte Karte auf der Hand hast, kannst du sie anstelle des Jokers legen und den Joker woanders einsetzen."
              ],
              [
                    "Was passiert, wenn niemand ausspielen kann?",
                    "Wenn der Stapel leer ist und alle passen müssen, gewinnt der Spieler mit den wenigsten Punkten auf der Hand (Ass 11, 10 und Bildkarten 10, Joker 25, alle anderen Karten ihr Augenwert)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Spiel Mau Mau kostenlos online, den Kartenspiel-Klassiker für alle: Bedien die Farbe oder den Wert der obersten Karte, wünsch dir mit dem Buben eine Farbe und werd als Erster alle Karten los. Spiel nach den Mau-Mau-Regeln mit 7 zieht 2 und 8 setzt aus, nach den polnischen Makao-Regeln oder als Crazy Eights, klassisch oder mit Action-Karten. Gegen Hops und seine Freunde auf Leicht, Mittel oder Schwer oder online mit bis zu drei Freunden.",
      howTo: [
        "Jeder bekommt 6 Karten (7 bei Crazy Eights, 5 bei Makao), eine Karte beginnt den Ablagestapel.",
        "Wenn du dran bist, leg eine Karte gleicher Farbe oder gleichen Werts wie die oberste. Tipp sie an oder tipp auf den Stapel zum Ziehen, wenn du nicht legen kannst (oder willst).",
        "Passt die gezogene Karte, darfst du sie gleich legen, sonst ist dein Zug vorbei.",
        "Joker wechseln die Farbe: bei Mau Mau der Bube, bei Crazy Eights die 8, bei Makao das Ass. Wähl die Farbe, nachdem du ihn gelegt hast.",
        "Sonderkarten: Bei Mau Mau zieht eine 7 zwei Karten und eine 8 lässt aussetzen; bei Action ziehen 2er zwei, die Dame lässt aussetzen und das Ass dreht die Richtung; bei Makao lassen 2, 3 und die Könige Herz und Pik ziehen, die 4 aussetzen und der Bube fordert einen Wert. Wehr eine Ziehkarte mit einer weiteren ab, dann geht die Strafe weiter.",
        "Nur noch eine Karte? Tipp vor dem Legen auf den Knopf (Mau! oder Makao!), sonst ziehst du Strafkarten. Wer zuerst die letzte Karte legt, gewinnt.",
      ],
      tips: [
        "Heb deinen Buben für den Notfall oder das Ende auf: Er ist dein Ausweg.",
        "Wünsch dir die Farbe, von der du am meisten hast, dann hast du weiter Züge.",
        "Behalt eine 7: Wenn dir jemand eine 7 legt, gibst du die Strafe weiter, statt zu ziehen.",
        "Achte auf die Kartenzahl der anderen: Wer nur noch ein, zwei Karten hat, bekommt deine 7 oder 8.",
        "Werd hohe Karten früh los: Die zählen, wenn ein anderer fertig wird.",
        "Am Lernen? Drück „Zeig's mir“: Hops zeigt dir die Karte und sagt, warum. Spiele mit Hilfe zählen als Übung, nicht als Sieg.",
      ],
      faq: [
        ["Wie spielt man Mau Mau?", "Bedien die oberste Karte des Ablagestapels in Farbe oder Wert. Der Bube ist Joker: Du legst ihn auf alles (nur nicht auf einen Buben) und wünschst dir eine Farbe. Eine 7 lässt den Nächsten 2 ziehen, eine 8 lässt ihn aussetzen. Kannst du nicht legen, ziehst du. Wer zuerst keine Karten mehr hat, gewinnt."],
        ["Ist Mau Mau dasselbe wie Uno?", "Uno ist ein Markenspiel, das auf diesen Spielen beruht. Hier spielst du mit einem normalen Blatt: Mau Mau oder die Action-Regeln haben Ziehkarten, Aussetzen und Richtungswechsel im gleichen Geist."],
        ["Wann muss ich „Mau“ sagen?", "Wenn du nur noch eine Karte hast: Tipp vor dem Legen deiner vorletzten Karte auf „Mau!“. Vergisst du es, ziehst du 2 Strafkarten (bei Makao 5)."],
        ["Was ist Makao?", "Die polnische Version: 2 und 3 lassen ziehen, König Herz lässt den Nächsten 5 ziehen, König Pik den Vorherigen, die 4 lässt aussetzen, der Bube fordert einen Wert von 5 bis 10 und das Ass wechselt die Farbe."],
        ["Kann ich mit Freunden spielen?", "Ja. Wähl Online, dann Mit Freunden spielen und schick den Link: bis zu vier Leute an einem Tisch, Hops' Freunde füllen freie Plätze. Der Gastgeber wählt die Regeln."],
        ["Ist das kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    scala40: {
      intro:
        "Spiele Scala 40 kostenlos gegen Hops: das italienische Rommé für zwei bis vier Spieler mit zwei Blättern und vier Jokern. Eröffne mit 40 Punkten, leg an jede Reihe auf dem Tisch an, tausche Joker gegen die echte Karte und geh zuerst raus. Ab 101 bist du raus, jede Runde zählt. Tippe auf Erklär's mir für den besten Zug oder spiel online mit Freunden.",
      howTo: [
        "Jeder bekommt 13 Karten aus zwei Blättern plus vier Jokern. Eine Karte eröffnet die Ablage.",
        "Zieh vom Stapel oder nimm die oberste Ablagekarte, wenn du sie sofort verwenden kannst (zum Eröffnen, oder in einer Reihe, wenn du schon eröffnet hast).",
        "Dein erstes Auslegen muss auf einmal 40 Punkte oder mehr wert sein: Sätze aus 3–4 Karten eines Werts in verschiedenen Farben oder Folgen aus 3+ Karten einer Farbe. Das Ass ist niedrig oder hoch, nie beides (D-K-A geht, K-A-2 nicht). Ass 11 (1 in A-2-3), Bilder 10, ein Joker zählt wie die Karte, die er ersetzt.",
        "Nach dem Eröffnen darfst du an jede Reihe auf dem Tisch anlegen, auch an die der Gegner, neue Reihen auslegen und einen Joker gegen die echte Karte tauschen (den Joker behältst du).",
        "Beende den Zug mit einem Abwurf. Wer die Hand leert, geht raus. Die anderen zählen ihre Restkarten (Ass 11, Bilder 10, Joker 25, 100 ohne Eröffnung). Bei 101 bist du raus; wer zuletzt übrig bleibt, gewinnt.",
      ],
      tips: [
        "Zähl deine Punkte vor dem Eröffnen: 40 gelingt leichter mit einem Satz hoher Karten (drei Könige sind 30) plus einer Folge.",
        "Eröffne nicht zu früh mit genau 40: mit mehr Karten legst du mehr auf einmal aus und gehst früher raus.",
        "Spar Joker für Folgen und Sätze, die du sonst nicht schaffst: auf der Hand kosten sie 25.",
        "Nimm die Ablage, wenn sie dich eröffnen lässt oder eine Reihe vervollständigt; nur zum Ansehen nehmen ist nicht erlaubt.",
        "Tausche einen Joker vom Tisch, sobald du die echte Karte hast: das gibt dir einen Joker.",
        "Wirf unbrauchbare hohe Karten früh ab: Asse und Könige auf der Hand sind teuer.",
        "Am Lernen? Tippe auf Erklär's mir: Hops zeigt, ob du ziehen oder die Ablage nehmen sollst, womit du eröffnest und was du abwirfst. Spiele mit Hilfe sind Übung und zählen nicht als Siege.",
      ],
      faq: [
        ["Wie spielt man Scala 40?", "Zwei bis vier Spieler bekommen je 13 Karten aus zwei Blättern plus vier Jokern. Du ziehst oder nimmst die oberste Ablagekarte, legst Reihen aus (Sätze eines Werts in verschiedenen Farben oder Folgen einer Farbe) und wirfst ab. Das erste Auslegen muss 40 Punkte erreichen. Wer zuerst seine Hand leert, gewinnt die Runde; die anderen zählen ihre Karten, und wer 101 erreicht, scheidet aus."],
        ["Warum heißt es Scala 40?", "Scala heißt Leiter oder Folge, und 40 sind die Punkte zum Eröffnen. Es ist ein klassisches Rommé aus Italien."],
        ["Darf ich an Reihen der Gegner anlegen?", "Ja, nach dem Eröffnen darfst du an jede Reihe auf dem Tisch anlegen, egal wer sie ausgelegt hat."],
        ["Was macht ein Joker?", "Er ersetzt jede Karte, einer pro Reihe. Hast du die echte Karte, tauschst du sie ein und behältst den Joker."],
        ["Wie wird eine Runde gewertet?", "Wer rausgeht, bekommt 0. Alle anderen zählen die Restkarten: Ass 11, 10 und Bilder 10, sonst Augenwert, Joker 25. Wer nie eröffnet hat, bekommt 100. Bei 101 bist du raus."],
      ],
    },
    pinochle: {
      intro:
        "Spiel Pinochle kostenlos online, den amerikanischen Kartenklassiker für zwei Teams mit 48 Karten. Pinochle stammt vom schwäbischen Binokel ab, auch hier bringen Pik-Dame und Karo-Bube zusammen Punkte. Du und deine Partnerin Shelly spielt gegen Hops und Pip. Reize, was dein Team schafft, bestimme Trumpf, leg deine Meldungen offen und hol die Stiche mit Assen, Zehnen und Königen. Wähle Leicht, Mittel oder Schwer, lern mit Zeig's mir oder spiel Pinochle online mit bis zu drei Freunden.",
      howTo: [
        "48 Karten: von jeder Farbe zwei 9, B, D, K, 10 und A, 12 für jeden. Reihenfolge: A, 10, K, D, B, 9. Dein Partner sitzt gegenüber.",
        "Reize, was dein Team mit Meldungen und Stichen schafft. Es geht bei 250 los und in Zehnern höher; wer passt, ist raus.",
        "Wer das Reizen gewinnt, bestimmt Trumpf, und alle legen ihre Meldungen offen, etwa Familie (150), vier Asse (100) oder Pinochle, D♠ B♦ (40).",
        "Bediene und stich die höchste Karte, wenn du kannst. Ohne die Farbe musst du trumpfen.",
        "Asse, Zehnen und Könige in Stichen zählen je 10, der letzte Stich 10 mehr. Schaff dein Gebot mit Meldungen und Punkten oder verlier es. Wer zuerst 1500 hat, gewinnt.",
      ],
      tips: [
        "Zähl vor dem Reizen: deine Meldungen mit der besten Farbe als Trumpf, etwa 100 bis 150 aus Stichen und ein bisschen für die Meldungen deines Partners.",
        "Eine lange Trumpffarbe mit Assen ist mehr wert, als sie aussieht: Zieh zuerst die Trümpfe der anderen, dann sind deine Asse und Zehnen sicher.",
        "Spiel deine Asse in den anderen Farben früh, bevor die anderen blank sind und sie abstechen.",
        "Holt dein Partner den Stich sicher, leg Punkte dazu: ein König oder eine Zehn sind 10 mehr fürs Team. Gewinnen die anderen, spiel eine 9, einen Buben oder eine Dame.",
        "Man muss die höchste Karte schlagen: Spielst du klein aus, müssen die nach dir ihre hohen Karten opfern.",
        "Merk dir die Meldungen: Diese Karten sind noch auf der Hand. Wer vier Asse gemeldet hat, hat in jeder Farbe ein Ass.",
        "Am Lernen? Tippe auf Zeig's mir: Hops schlägt ein Gebot, den Trumpf oder die Karte vor und sagt in einem Satz, warum. Spiele mit Hilfe zählen als Übung, nicht als Sieg.",
      ],
      faq: [
        ["Wie spielt man Pinochle?", "Vier Spieler in zwei Teams bekommen je 12 Karten aus einem Spiel mit 48. Sie reizen, was ihr Team schafft, der Höchstbietende bestimmt Trumpf, alle legen ihre Meldungen offen, dann werden 12 Stiche gespielt: bedienen, die höchste Karte schlagen, wenn möglich, trumpfen, wenn man blank ist. Asse, Zehnen und Könige in Stichen zählen 10. Der Spielmacher muss sein Gebot mit Meldungen und Punkten erreichen, sonst verliert er es."],
        ["Wie viele Karten hat ein Pinochle-Spiel?", "48: von jeder der vier Farben je zwei 9, Buben, Damen, Könige, Zehnen und Asse. Beim Pinochle steht die 10 über dem König, direkt unter dem Ass."],
        ["Was ist ein Pinochle?", "Die Pik-Dame zusammen mit dem Karo-Buben, 40 Punkte an Meldungen, wie der Binokel beim schwäbischen Verwandten. Beide Pik-Damen mit beiden Karo-Buben ergeben ein Doppel-Pinochle für 300."],
        ["Wie viel zählen die Meldungen beim Pinochle?", "Familie (A, 10, K, D, B in Trumpf) 150; vier Asse (eins je Farbe) 100, acht Asse 1000; vier Könige 80; vier Damen 60; vier Buben 40; Pinochle 40, doppelt 300; Trumpfpaar (K und D in Trumpf) 40; Paar (K und D einer anderen Farbe) 20; Dix (Trumpf-9) 10."],
        ["Was passiert, wenn der Spielmacher durchfällt?", "Erreichen Meldungen und Stichpunkte des Spielmacher-Teams das Gebot nicht, schreibt es in dieser Runde nichts, und das Gebot wird vom Punktestand abgezogen."],
        ["Muss man beim Pinochle höher spielen?", "Ja. Wenn du bedienen kannst, musst du die Karte, die den Stich gerade gewinnt, schlagen, sofern du kannst, auch die deines Partners. Ohne die Farbe musst du trumpfen und, wenn möglich, überstechen."],
        ["Kann ich Pinochle online mit Freunden spielen?", "Ja. Wähle Online, dann Mit Freund spielen, wähle 2, 3 oder 4 Spieler und schick den Link. Partner sitzen sich gegenüber, Hops und seine Freunde füllen freie Plätze, und der Tisch prüft jedes Gebot und jede Karte. Online wird bis 1000 gespielt."],
        ["Ist Pinochle kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto. Dein Spiel wird gespeichert, wenn du mittendrin aufhörst."],
      ],
    },
  },
};

export default de;
