import type { GuideSet } from "./types";

const de: GuideSet = {
  labels: { howToPlay: "So wird gespielt", tips: "Tipps zum Gewinnen", faq: "Häufige Fragen", controls: "Steuerung", modes: "Spielmodi" },
  games: {
    wordguess: {
      intro:
        "Spiele Wörter raten kostenlos: Finde das geheime Wort mit 5 Buchstaben in 6 Versuchen, mit Farbhinweisen nach jedem Tipp. Jeden Tag ein neues Tageswort und Trainingsrunden, so oft du willst.",
      howTo: [
        "Tippe ein echtes Wort mit 5 Buchstaben auf der Bildschirmtastatur (oder deiner Tastatur) und drücke Enter.",
        "Jedes Feld bekommt eine Farbe: Orange heißt, der Buchstabe steht richtig, Türkis (mit kleinem Punkt) heißt, er ist im Wort, aber an anderer Stelle, und Dunkel heißt, er kommt nicht vor.",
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
        ["Was bedeuten die Farben?", "Orange: richtiger Buchstabe am richtigen Platz. Türkis mit Punkt: Der Buchstabe ist im Wort, aber woanders. Dunkel: nicht im Wort."],
        ["Zählen Umlaute als eigene Buchstaben?", "Ja. Ä, Ö und Ü sind eigene Tasten und eigene Buchstaben. Ein A im Tipp passt also nicht auf ein Ä im Lösungswort."],
        ["Kann ich mehr als ein Wort am Tag spielen?", "Ja. Das Tageswort gibt es einmal am Tag, aber Leicht, Mittel und Schwer geben dir jederzeit ein neues Übungswort."],
      ],
    },
    battleship: {
      intro:
        "Schiffe versenken kostenlos online spielen, gegen Hops, den Frosch: Versteck deine Holzboote auf dem See und dann schießt ihr abwechselnd, bis eine Flotte versenkt ist. Das klassische Ratespiel zur See, gemacht fürs Handy. Schiffe versenken kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Du und Hops versteckt je fünf Boote auf einem 10×10-See, mit den Längen 5, 4, 3, 3 und 2. Die Boote berühren sich nie.",
        "Tippe auf Boote mischen, bis dir die Aufstellung gefällt, und dann auf Schlacht starten.",
        "Tippe auf ein Feld in Hops' See, um zu schießen. Eine orange Markierung bedeutet Treffer, ein weißer Ring bedeutet Wasser.",
        "Nach einem Treffer (oder wenn du ein Boot versenkst) darfst du gleich noch mal schießen. Nach einem Fehlschuss ist Hops dran und schießt auf deinen See.",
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
        ["Ist das der Klassiker, bei dem man Schiffe versenkt?", "Ja. Es ist das klassische Ratespiel zur See, nur auf einem friedlichen See mit Spielzeugbooten."],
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
        "Spiel Block Puzzle kostenlos online: Zieh Holzblöcke auf einen 9×9-Seerosenteich, füll Reihen, Spalten und 3×3-Felder, um sie abzuräumen, und hol dir mit Kombos einen Highscore. Ohne Download, fürs Handy gemacht, mit täglichem Rätsel.",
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
      ],
    },
    mahjong: {
      intro:
        "Mahjong kostenlos spielen, online und ohne Download: das klassische Mahjong-Solitaire zum Paare-Finden, mit GameLake-Twist. Lotus-, Seerosenblatt- und Koi-Steine liegen auf einem See im Mondlicht, und jedes Spielfeld ist so gebaut, dass es sich komplett abräumen lässt.",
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
        ["Welche Steine kann ich paaren?", "Gleiche Steine, zum Beispiel zwei Lotus-5er. Die vier Blumen passen alle zueinander, die vier Jahreszeiten ebenso."],
        ["Ist dieses Mahjong kostenlos?", "Ja. Du spielst Mahjong kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
        ["Gibt es ein tägliches Mahjong?", "Ja. Das Spielfeld im Modus Täglich ist an diesem Tag für alle gleich und hat eine eigene Bestenliste."],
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
      ],
    },
    minesweeper: {
      intro:
        "Minesweeper, der Klassiker, neu gebaut fürs Handy: Räume den See, ohne die Kugelfische unter den Seerosenblättern zu wecken. Jedes Spielfeld lässt sich rein logisch lösen, Raten ist also nie nötig.",
      howTo: [
        "Tippe auf ein beliebiges Seerosenblatt, um zu graben. Der erste Tipp ist immer sicher und deckt meist gleich eine große Wasserfläche auf.",
        "Eine Zahl zeigt dir, wie viele Kugelfische an dieses Feld grenzen, diagonal mitgezählt.",
        "Bist du sicher, dass unter einem Blatt ein Kugelfisch steckt, drück lange darauf (oder wechsle in den Modus Flagge), um es zu markieren.",
        "Deck alle sicheren Blätter auf, dann ist der See geräumt. Erwischst du einen Kugelfisch, ist das Spiel vorbei.",
        "Wähle Leicht (9×9, 10 Kugelfische), Mittel (14×10, 21) oder Schwer (18×12, 36) oder spiel das Tagesrätsel, das für alle gleich ist.",
      ],
      tips: [
        "Fang an den Rändern der offenen Wasserflächen an: Grenzt eine 1 nur an ein einziges geschlossenes Blatt, liegt genau dort ein Kugelfisch.",
        "Sind um eine Zahl schon alle Kugelfische mit Flaggen markiert, sind alle übrigen Blätter drumherum sicher.",
        "Achte entlang von Wänden auf die Muster 1-2-1 und 1-2-2-1. Sie lösen sich immer auf dieselbe Weise auf.",
        "Du kommst nicht weiter? Tippe auf Zeig's mir: Hops markiert die Zahlen, auf die es ankommt, und die Blätter, die sie bestimmen, und erklärt warum, und der Rettungsring bewahrt dich einmal pro Spiel vor dem Aus.",
      ],
      faq: [
        ["Ist Minesweeper hier kostenlos?", "Ja. Minesweeper auf GameLake kannst du kostenlos im Browser spielen, auf Handy, Tablet und Computer, ohne Download und ohne Anmeldung."],
        ["Muss ich jemals raten?", "Nein. Jedes Spielfeld wird so erzeugt, dass es sich ab deinem ersten Tipp logisch lösen lässt."],
        ["Wie setze ich auf dem Handy eine Flagge?", "Drück lange auf ein Seerosenblatt oder stell den Modus-Button auf Flagge und tippe dann."],
        ["Was ist das Tagesrätsel?", "Ein Spielfeld pro Tag, für alle Spieler gleich. Deine Zeit und deine Punkte landen in der heutigen Bestenliste, und wenn du es jeden Tag löst, wächst deine Serie."],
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
      ],
    },
    wordsearch: {
      intro:
        "Wortsuche kostenlos online, mit Rätseln zu verschiedenen Themen in sechs Sprachen. Finde alle versteckten Wörter im Buchstabensalat, von entspannten 8×8-Feldern bis zu kniffligen 12×12-Gittern, in denen die Wörter in alle Richtungen laufen.",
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
    groups: {
      intro:
        "Wortgruppen ist ein kostenloses Wortspiel mit versteckten Verbindungen: In sechzehn Wörtern stecken vier Gruppen zu je vier, und du findest heraus, was sie verbindet. Manche Wörter passen in zwei Gruppen, also erst denken, dann prüfen. Nach vier Fehlern ist die Runde vorbei. Mit Stufen von Leicht bis Schwer, jeden Tag einem neuen Tagesrätsel und Wettläufen gegen Freunde.",
      howTo: [
        "Schau dir die sechzehn Wörter an und such vier mit einer Gemeinsamkeit: eine Art von Ding, ein Wort, das in eine Lücke passt, oder ein verstecktes Muster.",
        "Tippe die vier Wörter an, dann Prüfen. Ist es richtig, werden sie zu einem farbigen Balken mit dem Namen der Gruppe.",
        "Jeder Fehler kostet eines deiner vier Seerosenblätter. Waren drei der vier richtig, sagt dir Hops, dass nur eins fehlt.",
        "Es gibt vier Gruppenstufen: Limettengrün (am leichtesten), Türkis, Orange und Violett (Wortspiel). Leicht nutzt die ersten beiden, Mittel eine von jeder, Schwer die kniffligsten.",
        "Mischen ordnet die Wörter neu an und zeigt oft eine übersehene Verbindung. Bei Zeig's mir nennt Hops die leichteste übrige Gruppe und eines ihrer Wörter.",
      ],
      tips: [
        "Such zuerst ein Wort, das nur in eine Gruppe passen kann, und bau die Gruppe darum herum.",
        "Vorsicht vor Fallen: Passen fünf Wörter in eine Gruppe, gehört eines woandershin.",
        "Sprich die Wörter mit einer Lücke davor oder dahinter, etwa ___FISCH oder HAUS___. Gerade im Deutschen stecken viele Gruppen in zusammengesetzten Wörtern.",
        "Schau in lange Wörter hinein: Sie verstecken manchmal Tiere, Zahlen oder andere Wörter. Die violette Gruppe ist meist ein Wortspiel.",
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
        "Ein kostenloses Mini-Kreuzworträtsel jeden Tag, dazu unbegrenzt neue Rätsel in Leicht, Mittel und Schwer. Kurze, freundliche Hinweise in deiner Sprache, in wenigen Minuten auf Handy oder Computer gelöst.",
      howTo: [
        "Tippe auf ein Feld, um es auszuwählen, und gib die Buchstaben über die Bildschirmtastatur oder deine normale Tastatur ein.",
        "Tippe nochmal auf dasselbe Feld, um zwischen Waagerecht und Senkrecht zu wechseln. Der aktuelle Hinweis steht über der Tastatur.",
        "Mit den Pfeilen neben dem Hinweis oder mit Tab und Enter springst du zum nächsten Hinweis.",
        "Prüfen markiert falsche Buchstaben rot. Aufdecken trägt einen Buchstaben ein, das geht dreimal pro Rätsel.",
        "Füll das ganze Gitter richtig aus, um das Rätsel zu lösen. Je weniger du aufdeckst und je schneller du bist, desto mehr Sterne gibt es.",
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
      ],
    },
    bubbleshooter: {
      intro:
        "Spiele Bubble Shooter kostenlos online: Zielen, über die Wände abprallen lassen und drei Blasen derselben Farbe verbinden, damit sie platzen. Räume den ganzen Teich leer, bevor die Decke die Blasen über die Linie drückt. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Ziehe (oder halte) über der Schleuder, um zu zielen. Die gepunktete Linie zeigt, wohin die Blase fliegt, einschließlich eines Abpralls an der Wand. Loslassen zum Schießen.",
        "Die Blase bleibt dort hängen, wo sie eine andere Blase oder die Decke berührt. Drei oder mehr gleiche Farben platzen.",
        "Blasen, die nicht mehr an der Decke hängen, fallen herunter und bringen Bonuspunkte. Ziele also auf die Blasen, an denen große Trauben hängen.",
        "Tippe auf die Schleuder (oder auf Tauschen), um die nächste Blase zu nehmen. Es kommen nur Farben, die noch auf dem Feld sind.",
        "Alle paar Schüsse sinkt die Decke um eine Reihe; die Punkte unter der Schleuder zählen herunter. Überquert eine Blase die Linie unten, ist das Spiel vorbei. Lass alle Blasen platzen, um zu gewinnen.",
      ],
      tips: [
        "Suche Schüsse, die ganze Trauben abwerfen: Drei Blasen oben an einer Traube zum Platzen zu bringen, kann zehn weitere fallen lassen.",
        "Nutze die Wände. Ein Bandenschuss kommt hinter Hindernisse und in Lücken, die du gerade nicht erreichst.",
        "Passt die Blase in der Schleuder nirgends, tausche sie oder lege sie dort ab, wo ihre Farbe schon wächst.",
        "Halte die Mitte niedrig: Blasen, die sich in der Mitte stapeln, erreichen die Linie zuerst, wenn die Decke sinkt.",
        "Jede Farbe hat ihr eigenes Symbol (Herz, Stern, Blatt, Tropfen, Mond und Blume), du kannst also auch nach Form sortieren.",
      ],
      faq: [
        ["Wie gewinnt man bei Bubble Shooter?", "Lass alle Blasen platzen, bevor eine davon die Linie unten überquert. Ziele auf Blasen, an denen große Gruppen hängen: Alles darunter fällt auf einmal herunter und bringt Bonuspunkte."],
        ["Ist Bubble Shooter kostenlos?", "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Was ist der Unterschied zwischen Leicht, Mittel und Schwer?", "Leicht hat 4 Farben, eine volle Ziellinie, die zeigt, wo die Blase hängen bleibt, und eine langsame Decke. Mittel bringt eine fünfte Farbe, Schwer eine sechste, mit kürzerer Ziellinie und schnellerer Decke."],
        ["Gibt es ein tägliches Level?", "Ja. Das Tageslevel ist für alle gleich, wechselt um Mitternacht und hat eine eigene Bestenliste."],
        ["Können farbenblinde Spieler mitspielen?", "Ja. Jede Blasenfarbe trägt zusätzlich ein eigenes Symbol, du kannst also nach Form verbinden."],
      ],
    },
    watersort: {
      intro:
        "Spiel Water Sort kostenlos online: Gieß farbiges Wasser zwischen Gläsern hin und her, bis in jedem Glas nur noch eine Farbe ist. Ein ruhiges Farben-sortieren-Spiel mit Hunderten Levels, Tagesrätsel, einem Extra-Glas, wenn du es brauchst, und einem Zeig's-mir-Knopf, der den nächsten Zug zeigt. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Tipp ein Glas an, um es hochzunehmen, dann tipp ein anderes Glas an, um hineinzugießen.",
        "Wasser passt nur auf dieselbe Farbe oder in ein leeres Glas. Alle Schichten der obersten Farbe fließen zusammen, so viele hineinpassen.",
        "Jedes Glas fasst 4 Schichten. Ein Glas voll mit einer Farbe bekommt einen Seerosen-Korken und ist fertig.",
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
    snake: {
      intro:
        "Das klassische Snake-Spiel auf einem gemalten See. Steuere die Schlange, friss Äpfel, Beeren und goldene Lotusblüten und werde so lang wie möglich, ohne dir in den eigenen Schwanz zu beißen.",
      howTo: [
        "Wische über das Spielfeld, nutze die Pfeiltasten oder WASD, oder tippe auf das Steuerkreuz am Bildschirm, um abzubiegen.",
        "Äpfel und Beeren bringen 10 Punkte und machen dich ein Stück länger. Eine goldene Lotusblüte bringt 50 Punkte und lässt dich um drei Stücke wachsen.",
        "Friss schnell hintereinander, um einen Kombo-Multiplikator bis ×5 aufzubauen.",
        "Bei Leicht und Mittel kommst du am gegenüberliegenden Rand wieder heraus. Bei Schwer sind die Ränder Wände, und die Schlange ist am schnellsten.",
        "Das Spiel endet, wenn sich die Schlange selbst beißt (oder bei Schwer gegen eine Wand stößt). Ab Länge 10 zählt die Runde als Sieg.",
      ],
      tips: [
        "Bleib am Rand des Spielfelds, wenn du schon lang bist, und halte die Mitte frei.",
        "Plane deine Kurve schon vor dem Futter, nicht erst daran. Scharfe Kurven bei hohem Tempo beenden die meisten Runden.",
        "Goldene Lotusblüten bleiben nicht lange liegen. Hol sie dir, wenn der Weg frei ist, nicht durch eine enge Lücke.",
      ],
      faq: [
        ["Kann ich Snake auf dem Handy spielen?", "Ja. Wische irgendwo über das Spielfeld, um abzubiegen, oder nutze das Steuerkreuz am Bildschirm."],
        ["Ist Snake kostenlos?", "Ja. Du spielst kostenlos im Browser, ohne Download. Dein Rekord wird für jedes Tempo gespeichert."],
        ["Was ist der Unterschied zwischen den Tempos?", "Leicht ist langsam und ohne feste Ränder, Mittel ist schneller, und Schwer ist am schnellsten, mit festen Wänden und mehr Punkten."],
      ],
    },
    tictactoe: {
      intro:
        "Tic Tac Toe auf einem Bambusbrett: Spiel gegen Hops, den Frosch, in drei Stufen, oder gib das Handy weiter und spiel gegen einen Freund am selben Bildschirm. Tic Tac Toe kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Du bist das Bambus-X, Hops spielt die orangen Ringe. Ihr setzt abwechselnd ein Zeichen in ein freies Feld.",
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
    connect4: {
      intro:
        "Vier in einer Reihe kostenlos online spielen, gegen Hops, den Frosch, oder gegen einen Freund. Lass deine Steine fallen, blocke deinen Gegner und bring als Erster vier in eine Reihe. Es ist das klassische Spiel, das viele als „Vier gewinnt“ kennen. Vier in einer Reihe kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Tippe auf eine Spalte, um einen Stein fallen zu lassen. Er landet auf dem untersten freien Platz.",
        "Du spielst die grünen Steine, Hops die orangen. Ihr setzt abwechselnd je einen Stein.",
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
    reversi: {
      intro:
        "Spiele Reversi kostenlos online gegen Hops den Frosch oder gegen einen Freund am selben Bildschirm. Setze deine Seerosenblätter so, dass du Hops' rosa Lotusblüten einschließt, dreh sie auf deine Seite und hab am Ende die meisten Steine auf dem Brett. Leicht, Mittel und Schwer, dazu ein Zeig's-mir-Knopf, der einen guten Zug zeigt und erklärt, warum. Reversi kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Das Brett hat 8×8 Wasserfelder und beginnt mit vier Steinen in der Mitte, zwei von jeder Farbe. Du spielst die grünen Seerosenblätter und fängst an; Hops spielt die rosa Lotusblüten.",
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
        "Um online mit einem Freund zu spielen, öffne den Tab Online, wähle Mit Freund spielen und schick den Link. Das Spiel startet, sobald er ihn öffnet. Die Farben wechseln jede Partie, und jeder hat 10 Minuten auf der Uhr plus 5 Sekunden pro Zug. Du kannst Remis anbieten oder aufgeben. Mit Schnelles Spiel spielst du gegen die nächste Person, die sucht; kommt in 20 Sekunden niemand, setzt sich Hops hin.",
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
        "Spiele Dame online kostenlos gegen Hops den Frosch in drei Stufen oder gegen einen Freund am selben Bildschirm. Gespielt wird die klassische 8×8-Dame nach englischen Regeln (amerikanische Dame): Schlagpflicht, Mehrfachsprünge und gekrönte Damen. Dame kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
      howTo: [
        "Du spielst die grünen Seerosenblätter unten und fängst an; Hops spielt die dunklen Holzscheiben. Die Steine stehen nur auf den Wasserfeldern.",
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
        "Spiele Ludo kostenlos online gegen Hops den Frosch und seine Teichfreunde oder reich das Handy weiter für 2 bis 4 Spieler. Würfle, lass deine vier Figuren über den Seerosenweg hüpfen und bring sie als Erster ins Ziel. Ludo kannst du auch online mit Freunden spielen, zu zweit bis zu viert: Schick einen Link, und deine Freunde sind vom Handy oder Computer aus dabei.",
      howTo: [
        "Wähle Leicht, Mittel oder Schwer für 1 bis 3 Computergegner oder Freunde für 2 bis 4 Leute an einem Gerät. Wähle die Spielerzahl und tippe auf Los.",
        "Tippe auf den Würfel, um zu würfeln. Mit einer 6 kommt eine Figur aus deinem Teich auf ihr Startfeld.",
        "Tippe auf eine leuchtende Figur, um sie um die gewürfelte Zahl zu ziehen. Gibt es nur einen möglichen Zug, zieht sie von selbst.",
        "Eine 6 darf nochmal würfeln, aber drei 6er hintereinander kosten den Zug. Landest du auf einer fremden Figur, muss sie zurück in ihren Teich. Sterne und Startfelder sind sicher.",
        "Lauf einmal um den See und dann in deine farbige Zielgerade. Ins Ziel kommst du nur mit der genauen Zahl. Wer zuerst alle vier Figuren im Ziel hat, gewinnt.",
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
        ["Wie viele können mitspielen?", "Zwei bis vier. Gegen 1, 2 oder 3 Computergegner (Hops, Pip die Ente und Shelly die Schildkröte) oder wähle Freunde und gebt das Gerät reihum weiter."],
        ["Wie stark sind die Computergegner?", "Leicht zieht fast zufällig, Mittel spielt vernünftig mit gelegentlichen Patzern, und Schwer sucht immer nach Schlagmöglichkeiten, sicheren Feldern und dem schnellsten Weg ins Ziel."],
        ["Ist Ludo kostenlos?", "Ja. Spiele kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto. Verlässt du das Spiel, wird es gespeichert."],
        ["Kann ich Ludo online mit Freunden spielen?", "Ja. Wähle Online und dann Mit Freund spielen und schick den Link per Nachricht. Dein Freund tippt darauf, und das Spiel startet auf seinem Handy oder Computer. An einem Tisch haben bis zu vier Leute Platz. Schnelles Spiel sucht dir einen zufälligen Gegner, und deine Siege gegen echte Menschen kommen in die Online-Bestenliste."],
        ["Brauche ich ein Konto, um online zu spielen?", "Nein. Es ist kostenlos und ohne Anmeldung: GameLake gibt jedem Spieler automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur ein paar freundliche Emojis. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst."],
      ],
    },
    dominoes: {
      intro:
        "Spiele Domino online kostenlos gegen Hops, den Frosch. Klassisches Domino mit Ziehen und Doppel-Sechs-Set: Leg passend an, werde deine Steine vor ihm los und erreiche 100 Punkte, auf Leicht, Mittel oder Schwer. Lieber ohne Ziehen? Wechsle zum Block-Domino. Für das Handy gemacht, ohne Download. Domino kannst du auch online mit Freunden spielen: Schick einen Link, und dein Freund ist vom Handy oder Computer aus dabei.",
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
        "Weltraumfelsen ist ein kostenloses Raumschiff-Spiel: Flieg Hops' kleines Seerosen-Raumschiff durch den Sternenhimmel über dem Teich und zerschlage die Felsen, bevor sie dich treffen. Große Felsen zerbrechen in mittlere, mittlere in kleine, und Untertassen kommen vorbei und schießen zurück. Spiel am Handy oder Computer, versuch die Tageswelle oder tritt online gegen einen Freund an.",
      howTo: [
        "Mit den Pfeiltasten links und rechts (oder A und D) drehen, mit Pfeil nach oben (oder W) fliegen und mit der Leertaste schießen. Am Handy wählst du Zielen (tippe in den Himmel, wohin du schießen willst, und Hops dreht sich und schießt von selbst) oder Tasten (Drehen und Fliegen links, Feuer rechts).",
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
        ["Ist das der originale Arcade-Klassiker?", "Nein. Weltraumfelsen ist ein eigenes GameLake-Spiel im Stil des Arcade-Klassikers Asteroids von 1979, mit ähnlichen Regeln: Trägheit, Ränder, die ineinander übergehen, zerbrechende Felsen, Untertassen und Extraschiffe. Schalte den Klassischen Look ein für weiße Vektorlinien auf schwarzem Bildschirm."],
        ["Wie viele Punkte bringt jeder Felsen?", "Große 20, mittlere 50 und kleine 100. Untertassen bringen 200 (groß) oder 1.000 (klein)."],
        ["Was ist bei Leicht, Mittel und Schwer anders?", "Leicht hat 5 Schiffe, langsamere Felsen, sanfte Untertassen und eine kleinere Trefferzone. Mittel spielt sich wie in der Spielhalle. Schwer beginnt mit mehr und schnelleren Felsen und treffsicheren kleinen Untertassen ab Welle 2."],
        ["Was ist die Tageswelle?", "Jeden Tag spielen alle dasselbe Spiel auf Mittel, mit denselben Felsen in jeder Welle. Spiel sie, um deine Tagesserie zu halten und Punkte zu vergleichen."],
      ],
    },
    minigolf: {
      intro:
        "Minigolf kostenlos online spielen: Putte den Ball über Seerosenblätter, Holzstege und Steinwege, spiel über die Bande und loche mit so wenigen Schlägen wie möglich ein. Neun Bahnen pro Platz mit treibenden Baumstämmen, Windmühlen, Schrägen, Pfosten, Sand und Wasser. Spiel allein oder reich das Handy an bis zu 4 Spieler weiter. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Zieh von irgendwo auf dem Platz nach hinten, wie bei einer Steinschleuder. Der Pfeil zeigt Richtung und Stärke: Je weiter du ziehst, desto fester der Schlag. Loslassen zum Schlagen.",
        "Bring den Ball mit möglichst wenigen Schlägen ins Loch. Jede Bahn hat ein Par: so viele Schläge braucht ein guter Spieler.",
        "Wasser kostet einen Schlag: Der Ball kommt zurück an die Stelle, von der du geschlagen hast, und ein Strafschlag kommt dazu. Sand bremst stark, Schrägen schieben den Ball bergab und Pfosten schleudern ihn weg.",
        "Pass den richtigen Moment ab, um an den treibenden Baumstämmen und den Windmühlenflügeln vorbeizukommen: Treffen sie den Ball, schlagen sie ihn zurück.",
        "Spiel alle neun Bahnen. Die Scorekarte zeigt jede Bahn im Vergleich zum Par. Auf Leicht zeigt eine gepunktete Linie, wohin der Ball zuerst rollt; auf Mittel und Schwer schätzt du selbst.",
      ],
      tips: [
        "Nutze die Banden. Der Ball prallt im selben Winkel ab, in dem er auftrifft, so kommst du um Ecken und Hindernisse herum.",
        "Lieber nah ans Loch rollen als draufhauen. Ein langsamer Ball fällt ins Loch, ein schneller hüpft darüber.",
        "Ist Wasser in der Nähe, spiel sicher in die Mitte. Zwei Schläge sind besser als Platsch und Strafschlag.",
        "Schau einem Baumstamm oder der Windmühle eine Runde zu, bevor du schlägst, und spiel kurz nachdem sie vorbei ist.",
        "Bergauf braucht mehr Kraft als gedacht, bergab viel weniger.",
        "Feststeckt? Drück auf Zeig's mir: Hops zeichnet eine gute Linie mit der richtigen Stärke und erklärt, warum sie funktioniert.",
      ],
      faq: [
        ["Wie spielt man Minigolf?", "Du bringst den Ball vom Abschlag mit möglichst wenigen Schlägen ins Loch. Jede Bahn hat ein Par, das Ergebnis, das ein guter Spieler schaffen sollte. Nach neun Bahnen gewinnt das niedrigste Gesamtergebnis."],
        ["Was bedeutet Par beim Minigolf?", "Par ist die Zahl der Schläge, die ein guter Spieler für eine Bahn brauchen sollte, beim Minigolf meist 2 oder 3. Einer weniger ist ein Birdie, zwei weniger ein Eagle, einer mehr ein Bogey. Mit dem ersten Schlag einlochen ist ein Ass."],
        ["Was passiert, wenn der Ball ins Wasser fällt?", "Du bekommst einen Strafschlag und spielst noch einmal von der Stelle, von der du geschlagen hast. Ein Wasserball kostet also zwei Schläge: den Schlag selbst und die Strafe."],
        ["Wie gelingt ein Ass beim Minigolf?", "Such dir Bahnen mit freiem Weg zum Loch oder mit einem Bandenabpraller, der direkt dorthin führt, und spiel so sanft, dass der Ball knapp hinter dem Loch liegen bliebe. Schnelle Bälle hüpfen übers Loch."],
        ["Kann ich mit Freunden Minigolf spielen?", "Ja. Wähle 2–4 Spieler und reicht ein Handy oder einen Computer weiter: Jeder spielt die Bahn der Reihe nach zu Ende, und die Scorekarte zählt alle Schläge."],
        ["Gibt es einen täglichen Minigolfplatz?", "Ja. Der Tagesplatz ist jeden Tag ein neuer Platz mit neun Bahnen, für alle gleich: drei leichte, drei mittlere und drei schwere Bahnen."],
        ["Ist dieses Minigolf kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    brickbreaker: {
      intro:
        "Spiel Brick Breaker kostenlos online: Schieb den Baumstamm, lass die Perle abprallen und knack jede Muschel, jeden Stein und jeden Eisblock im See. Handgebaute Level von Leicht bis Schwer, fünf Extras, Combos, jeden Tag ein neues Tageslevel und Online-Punkterennen mit Freunden. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Zieh irgendwo auf dem See, um den Baumstamm nach links und rechts zu schieben. Am Computer bewegst du die Maus oder nimmst die Pfeiltasten.",
        "Lass den Finger los, klick oder drück die Leertaste, um die Perle zu starten. Wo sie den Stamm trifft, bestimmt den Winkel: Die Mitte schickt sie gerade nach oben, die Enden zur Seite.",
        "Knack alle Muscheln, Steine und Eisblöcke, um das Level zu schaffen. Muscheln brechen mit einem Treffer, Steine mit zwei, Eis mit drei. Bemooste Felsen brechen nie: Spiel um sie herum.",
        "Fang die Blasen, die aus geknackten Steinen fallen: Langer Stamm, Drei Perlen, Langsame Perle, Klebestamm und Laserfrosch. Verpasst du eine, versinkt sie im See.",
        "Fällt die Perle am Stamm vorbei, verlierst du ein Leben. Schaff alle fünf Level einer Stufe oder das Tageslevel, bevor dir die Perlen ausgehen.",
      ],
      tips: [
        "Ziel mit den Enden des Stamms. Triffst du die Perle nah am Rand, fliegt sie steil zur Seite, so erreichst du die Ränder und die Lücken zwischen den Felsen.",
        "Bring die Perle über die Steine. Wenn sie zwischen oberer Wand und der Rückseite der Reihen hin und her springt, knackt sie viele von allein und baut eine große Combo auf.",
        "Die Combo wächst, solange die Perle Steine knackt, ohne den Stamm zu berühren: alle drei Steine steigt der Multiplikator, bis ×5.",
        "Jag nicht jeder Blase hinterher. Behalte zuerst die Perle im Blick und schnapp dir ein Extra nur, wenn die Perle weit oben ist.",
        "Der Klebestamm hält die Perle fest, damit du zielen kannst: Stamm verschieben, dann loslassen und sie dorthin schicken, wo du willst.",
        "Am Lernen? Drück Zeig's mir: Hops zeichnet, wo die Perle landet, einen blassen Stamm, wo du sie fängst, und die Linie zum Stein, den sie trifft. Die Perle ist etwas langsamer, und gecoachte Runden sind Training, also nicht in der Bestenliste.",
        "Schalt den Klassischen Look ein für einen Retro-Automatenbildschirm mit bunten Steinreihen, flachem Schläger und eckigem Ball.",
      ],
      faq: [
        ["Wie spielt man Brick Breaker?", "Schieb den Stamm unter die Perle, damit sie nach oben zurückprallt, und knack alle Steine darüber. Wo die Perle auf dem Stamm landet, bestimmt ihren Winkel. Fällt sie in den See, verlierst du ein Leben."],
        ["Wie zielt man bei Brick Breaker?", "Mit der Stelle des Stamms, auf der die Perle landet. Die Mitte schickt sie fast gerade hoch; je näher am Ende, desto schräger fliegt sie zu dieser Seite, bis etwa 60 Grad."],
        ["Was machen die Extras?", "Langer Stamm macht den Stamm breiter, Drei Perlen teilt die Perle in drei, Langsame Perle bremst sie, Klebestamm hält sie zum Zielen fest und Laserfrosch setzt sich auf den Stamm und schießt auf die Steine."],
        ["Ist Brick Breaker kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Gibt es ein tägliches Brick-Breaker-Level?", "Ja. Jeden Tag um Mitternacht kommt ein neues Tageslevel. Es ist für alle gleich, so kannst du deine Punkte mit Freunden und in der Bestenliste vergleichen."],
        ["Kann ich gegen Freunde spielen?", "Ja. Wähl Wettlauf, dann Mit Freund spielen, und schick den Link. Ihr bekommt zweieinhalb Minuten lang dieselben Level und dieselben Extras, und wer bei Zeitende die meisten Punkte hat, gewinnt."],
      ],
    },
    pinball: {
      intro:
        "Ein kostenloses Flipper-Spiel auf einem gemalten See, gemacht für Handy und Computer. Schieß die Kugel in die Lotus-Bumper, auf die Seerosen und durch die drei Bahnen oben, leuchte H-O-P für Multiball auf und jag den Highscore. Drei Stufen, ein Tisch des Tages für alle und ein 3-Minuten-Punkterennen online.",
      howTo: [
        "Schieß die Kugel mit dem Abzug ab: auf dem Tisch nach unten ziehen und loslassen (oder Leertaste halten und loslassen). Je weiter du ziehst, desto fester.",
        "Tippe auf die linke oder rechte Tischhälfte, um diesen Flipper zu heben; halte den Finger, damit er oben bleibt. Auf der Tastatur: ← und → (oder Z und M).",
        "Punkte gibt es für Lotus-Bumper, Schleudern und Ziele. Roll durch alle drei Seerosen-Bahnen oben, um den Multiplikator zu erhöhen, bis ×5.",
        "Triff die Ziele H, O und P, um Multiball aufzuleuchten, und versenk die Kugel in Hops' Baumstamm. Zwei Kugeln kommen dazu, und der Stamm zahlt einen Jackpot.",
        "Fällt die Kugel zwischen oder neben den Flippern durch, ist sie verloren. Du hast 3 Kugeln (5 auf Leicht); das Spiel endet, wenn die letzte durchfällt.",
      ],
      tips: [
        "Neu beim Flippern? Tippe auf Zeig's mir: Hops markiert den nächsten Schuss, setzt einen grünen Punkt auf den Flipper und ruft, wann du flippern sollst. Angeleitete Spiele sind Übung und zählen nicht für den Rekord.",
        "Halte einen Flipper oben, um die Kugel zu fangen und anzuhalten. Dann kannst du in Ruhe zielen.",
        "Wo die Kugel auf dem Flipper liegt, bestimmt den Schuss: nah am Drehpunkt geht sie fast gerade hoch, nah an der Spitze quer über den Tisch.",
        "Heb nicht aus Gewohnheit beide Flipper gleichzeitig: das öffnet eine Lücke in der Mitte.",
        "Schieß mit genau der richtigen Kraft durch die blinkende Bahn oben: ein Skill Shot für 3.000 Punkte.",
        "Jeder Flipperschlag verschiebt die leuchtenden Bahnen. So bringst du die dunkle Bahn unter die Kugel.",
        "Wirf alle vier Seerosen um, damit die Kickbacks leuchten, die eine Kugel in den Außenbahnen retten.",
      ],
      faq: [
        ["Wie spielt man Flipper?", "Schieß die Kugel mit dem Abzug ab und halte sie mit den zwei Flippern unten im Spiel. Jeder Bumper, jedes Ziel und jede Bahn, die sie trifft, bringt Punkte. Fällt die Kugel an den Flippern vorbei, ist sie weg, und mit der letzten Kugel endet das Spiel. Ziel ist der höchste Punktestand."],
        ["Wie flippere ich auf dem Handy?", "Tippe und halte die linke Tischhälfte für den linken Flipper und die rechte für den rechten. Beide Daumen gleichzeitig gehen auch. Zum Abschießen nach unten ziehen und loslassen, oder auf die Abschussbahn rechts tippen."],
        ["Was ist Multiball?", "Leuchte H-O-P auf, indem du die drei Ziele links triffst, und versenk die Kugel in Hops' Baumstamm. Zwei weitere Kugeln kommen ins Spiel, und solange mehr als eine rollt, zahlt der Stamm einen Jackpot von 5.000 Punkten (mal Multiplikator)."],
        ["Was ist ein Skill Shot?", "Eine der Bahnen oben blinkt, während die Kugel auf dem Abzug liegt. Schieß mit genau der richtigen Kraft, damit die Kugel durch diese Bahn rollt, und du bekommst 3.000 Punkte."],
        ["Hat dieser Flipper einen Tilt?", "Nein. Rütteln oder Anstoßen gibt es hier nicht, du verlierst also nie eine Kugel durch Tilt. Bei Leicht leuchten die Kickbacks außerdem immer, und nach dem Abschuss bekommst du eine verlorene Kugel länger zurück."],
        ["Ist dieses Flipper-Spiel kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Kann ich online gegen jemanden flippern?", "Ja. Wähle Wettlauf für ein 3-Minuten-Punkterennen: ihr bekommt denselben Tisch und dasselbe Glück, und wer mehr Punkte hat, wenn die Zeit um ist, gewinnt. Schick einen Link, um mit Freunden zu spielen."],
      ],
    },
    whackamole: {
      intro:
        "Hau den Maulwurf ist das klassische Maulwurf-Spiel am sonnigen Seeufer: Die Maulwürfe schauen aus ihren Erdlöchern, und du haust sie mit einem weichen Spielzeughammer, bevor sie wieder abtauchen. Goldene Maulwürfe zählen mehr, die schlafende Schildkröte kostet Punkte, und jede Runde dauert 60 Sekunden. Spiel kostenlos am Handy oder PC, nimm die Tagesrunde oder lauf online ein Wettrennen mit einem Freund.",
      howTo: [
        "Tipp einen Maulwurf an (oder klick ihn an), solange er aus seinem Loch schaut. Am PC gehen auch die Tasten Q W E, A S D und Y X C, eine pro Loch, angeordnet wie die Löcher.",
        "Ein brauner Maulwurf bringt 10 Punkte, ein goldener Maulwurf mit Krone 50. Goldene verstecken sich schneller, also hau sie zuerst.",
        "Hau nicht die schlafende Schildkröte mit der Schlafmütze: Sie kostet 25 Punkte und beendet deine Combo. Lass sie einfach wieder abtauchen.",
        "Triff Maulwürfe nacheinander für eine Combo: 5 am Stück verdoppeln deine Punkte, 10 verdreifachen sie und 20 vervierfachen sie. Entwischt ein Maulwurf, fängt die Combo von vorn an. Ein Schlag ins leere Loch kostet nichts.",
        "Je weiter die 60 Sekunden laufen, desto schneller kommen die Maulwürfe und desto früher verschwinden sie. Am Ende gibt es Sterne für deine Punkte: Leicht hat 6 Löcher, Mittel und Schwer haben 9.",
      ],
      tips: [
        "Halte Finger oder Hammer nah an der Mitte: Dann ist jedes Loch nur einen kurzen Weg entfernt.",
        "Sind zwei Maulwürfe draußen, hau zuerst den, der früher kam. Er versteckt sich zuerst.",
        "Schnapp dir immer zuerst den goldenen Maulwurf: Er zählt so viel wie fünf braune, mit Combo noch mehr.",
        "Schau hin, bevor du haust, wenn etwas Grünes auftaucht. Die Schildkröte ist breiter als ein Maulwurf und trägt eine blaue Schlafmütze.",
        "Die Combo zählt mehr als jeder einzelne Maulwurf: Bei einer 20er-Combo bringt jeder Maulwurf 40 Punkte.",
        "Klappt es nicht? Schalte Zeig's mir ein: Hops zeigt auf den nächsten Maulwurf, bevor er rauskommt, warnt dich vor der Schildkröte und macht die Runde etwas langsamer. Runden mit Hilfe sind Training und zählen nicht als Rekord.",
      ],
      faq: [
        ["Wie spielt man Hau den Maulwurf?", "Die Maulwürfe schauen kurz aus ihren Löchern, und du haust sie, bevor sie sich wieder verstecken. Jeder getroffene Maulwurf bringt Punkte. Auf GameLake dauert eine Runde 60 Sekunden, goldene Maulwürfe bringen 50 Punkte, braune 10, und die Schildkröte zu hauen kostet 25."],
        ["Ist das Maulwurf-Spiel kostenlos?", "Ja. Es läuft kostenlos im Browser auf Handy, Tablet oder PC, ohne Download und ohne Konto."],
        ["Wie schafft man viele Punkte?", "Mit Combos. Fünf Treffer am Stück verdoppeln die Punkte, zwanzig vervierfachen sie. Keinen Maulwurf entkommen zu lassen bringt also mehr als Tempo allein. Nimm jeden goldenen Maulwurf mit und hau nie die Schildkröte."],
        ["Was ist bei Leicht, Mittel und Schwer anders?", "Leicht hat 6 Löcher und langsame Maulwürfe, die fast zwei Sekunden draußen bleiben. Mittel hat 9 Löcher und bis zu drei Maulwürfe gleichzeitig. Schwer hat 9 Löcher, Maulwürfe, die gegen Ende nach einer halben Sekunde verschwinden, und mehr Schildkröten."],
        ["Kann ich mit einem Freund spielen?", "Ja. Öffne den Tab Wettlauf und schick deinem Freund den Link, oder warte auf ein schnelles Spiel. Ihr bekommt 60 Sekunden lang genau dieselben Maulwürfe im selben Moment, seht die Punkte des anderen live, und wer mehr Punkte hat, gewinnt."],
        ["Was ist die Tagesrunde?", "Jeden Tag spielen alle dieselbe mittlere Runde, mit denselben Maulwürfen aus denselben Löchern. Spiel sie, um deine Tagesserie zu halten und Punkte zu vergleichen."],
        ["Gibt es einen klassischen Spielautomaten-Look?", "Schalte unter dem Spiel Klassischer Look ein: Dann siehst du einen roten Spielautomaten mit leuchtend roten Ziffern für Punkte und Zeit. Die Regeln bleiben gleich."],
      ],
    },
    airhockey: {
      intro:
        "Spiel Airhockey kostenlos online: Schieb dein Seerosenblatt über einen gläsernen Seetisch und schieß die Perle in Hops' Tor. Wer zuerst 7 Tore hat, gewinnt. Hops auf Leicht, Mittel und Schwer, 2 Spieler an einem Handy oder Computer, ein Zeig's-mir-Coach und ein klassischer Retro-Look. Ohne Download, fürs Handy gemacht.",
      howTo: [
        "Zieh dein Seerosenblatt auf deiner Tischhälfte (auf dem Handy unten, am Computer links). Mit der Maus musst du sie nur bewegen; du kannst auch mit W A S D oder den Pfeiltasten steuern.",
        "Schieß die Perle in Hops' Tor, die Lücke am anderen Ende des Tisches. Über die Mittellinie darfst du nicht, also warte, bis die Perle auf deine Seite kommt.",
        "Schlag durch die Perle hindurch, statt sie nur anzutippen: Das Tempo deines Blatts geht auf die Perle über, ein schneller Schwung gibt einen schnellen Schuss.",
        "Bewach zwischen den Schüssen dein Tor. Stell dich auf die Linie zwischen Perle und Tormitte, ein Stück davor.",
        "Jedes Tor ist ein Punkt, und wer das Tor kassiert hat, hat als Nächstes Anstoß. Wer zuerst 7 Tore hat, gewinnt das Spiel.",
      ],
      tips: [
        "Bandenschüsse schlagen einen Torwart in der Mitte: Ziel auf eine Seitenbande, dann kommt die Perle in einem schwer zu haltenden Winkel.",
        "Jag der Perle nicht bis in Hops' Hälfte hinterher. Schlag zu und rutsch sofort zurück vor dein Tor.",
        "Schieb die Perle nie von vorn in Richtung deines eigenen Tors. Liegt sie hinter deinem Blatt, geh erst um sie herum.",
        "Eine langsame Perle auf deiner Seite ist ein Freischuss: Stell dich dahinter, ziel auf die Torseite, die Hops nicht deckt, und schlag zu.",
        "Auf Leicht kann Hops Bandenschüsse nicht lesen. Auf Schwer schon, also misch gerade Schüsse und Banden.",
        "Am Lernen? Drück Zeig's mir: Hops markiert, wo du stehen oder welchen Schuss du spielen sollst, mit einer gepunkteten Linie für die Perle und einem Satz, warum. Die Perle ist etwas langsamer, und Spiele mit Hilfe sind Training, sie zählen nicht für deine Bilanz.",
        "Schalt den klassischen Look ein für einen weißen Spielhallentisch mit Luftlöchern, roten und blauen Schlägern und LED-Anzeige.",
      ],
      faq: [
        ["Wie spielt man Airhockey?", "Jeder Spieler hat einen Schläger (hier ein Seerosenblatt) auf seiner Tischhälfte. Schieß den Puck (die Perle) ins gegnerische Tor und lass ihn nicht in dein eigenes. Jedes Tor zählt einen Punkt, wer zuerst 7 hat, gewinnt."],
        ["Was sind die Grundregeln beim Airhockey?", "Bleib in deiner Hälfte, ein Tor zählt, wenn der Puck ganz im anderen Tor ist, und wer das Tor kassiert, hat Anstoß. Hier geht ein Spiel bis 7 Tore, so lang wie ein übliches Spiel an echten Tischen."],
        ["Wie gewinnt man beim Airhockey?", "Erst verteidigen: Halt den Schläger zwischen Puck und Tormitte. Dann angreifen, mit Bandenschüssen über die Seiten und schnellen geraden Schüssen auf die Torseite, die der Gegner nicht deckt."],
        ["Können zwei Leute an einem Gerät spielen?", "Ja. Wähl 2 Spieler. Auf dem Handy nimmt einer die untere und einer die obere Hälfte. Am Computer spielt Spieler 1 mit Maus oder W A S D und Spieler 2 mit den Pfeiltasten."],
        ["Ist Airhockey kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
        ["Gibt es eine Version für Kinder?", "Ja. Auf Leicht ist Hops langsam und oft zu spät, so können auch Kinder gewinnen, und Zeig's mir zeigt, wo sie stehen und wohin sie schießen sollen."],
      ],
    },
    dinorun: {
      intro:
        "Spiel das Dino-Spiel kostenlos online: In Dino Run rennt ein niedlicher kleiner Dino am Seeufer entlang, immer weiter. Spring über Schilf, Steine und Baumstämme, duck dich unter Libellen und lauf so weit du kannst, während das Tempo steigt und der Tag zur Nacht wird. Läuft auf Handy und Computer, mit klassischem Pixel-Look.",
      howTo: [
        "Tippe aufs Ufer (oder drücke Leertaste oder ↑) zum Springen. Halte gedrückt für einen höheren, weiteren Sprung: Den brauchst du für lange Stämme und für zwei Hindernisse hintereinander.",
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
        ["Gibt es einen klassischen Look?", "Ja. Schalte den klassischen Look ein für graue Pixel auf weißem Grund, im Stil des bekannten Offline-Dino-Spiels in Webbrowsern, mit eigenem Pixel-Dino und eigenen Hindernissen. Nachts kehren sich die Farben um."],
        ["Kann ich gegen Freunde laufen?", "Ja. Wähle Rennen und lauf gleichzeitig mit einem anderen Spieler dieselbe Strecke. Du siehst seinen Geister-Dino neben dir, und wer am weitesten kommt, gewinnt. Der Server spielt jeden Sprung nach und prüft die Strecke, Schummeln geht also nicht."],
        ["Ist das Spiel kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    pingpong: {
      intro:
        "Spiel Ping Pong kostenlos online gegen Hops den Frosch, an einem Tisch, der auf dem See schwimmt. Schieb den Schläger, gib dem Ball mit der Kante einen Winkel, wisch für Effet und gewinn den Ballwechsel, während der Ball immer schneller wird. Wer zuerst 11 Punkte mit zwei Punkten Vorsprung hat, gewinnt. Wähl Leicht, Mittel oder Schwer, spiel zu zweit an einem Handy oder einer Tastatur oder online in Echtzeit gegen Freunde.",
      howTo: [
        "Wisch irgendwo auf dem Tisch, um deinen Schläger zu schieben. Am Computer nimmst du die Maus, W/S oder die Pfeiltasten.",
        "Spiel den Ball an Hops' Schläger vorbei zurück. Wo er deinen Schläger trifft, bestimmt den Winkel: die Mitte schickt ihn gerade, die Kanten zur Seite.",
        "Beweg den Schläger beim Schlag, dann bekommt der Ball Effet und fliegt eine Kurve. Der Ballwechsel wird mit jedem Schlag schneller.",
        "Kommt der Ball an einem Schläger vorbei, bekommt der andere Spieler den Punkt. Der Aufschlag wechselt alle zwei Punkte, ab 10:10 nach jedem Punkt.",
        "Wer zuerst 11 Punkte hat, gewinnt, aber nur mit zwei Punkten Vorsprung. Wähl Leicht, Mittel oder Schwer, 2 Spieler an einem Gerät oder Online.",
      ],
      tips: [
        "Achte auf die Seitenbanden: Der Ball prallt im gleichen Winkel ab, also geh dorthin, wo er zurückkommt, nicht dorthin, wo er gerade hinfliegt.",
        "Nutz die Kanten deines Schlägers. Ein steil abprallender Ball ist für Hops viel schwerer zu erreichen als einer durch die Mitte.",
        "Ziel weg von Hops. Steht sein Schläger links, spiel den Ball auf die rechte Tischseite.",
        "Geh nach jedem Schlag zurück in die Mitte. Von dort erreichst du beide Seiten.",
        "In langen Ballwechseln wird der Ball immer schneller, also beweg dich, sobald Hops schlägt.",
        "Noch am Lernen? Drück „Zeig's mir“: Hops zeichnet den Weg des Balls, einen leuchtenden Punkt, wo er ankommt, und einen Geisterschläger, wo deiner hinmuss, mit einem Satz zum Warum. Das Spiel läuft etwas langsamer, und begleitete Spiele sind Training: Sie zählen nicht als Sieg.",
        "Schalt den Klassischen Look ein für einen schwarz-weißen Arcade-Bildschirm mit flachen Schlägern, eckigem Ball und großen Pixelzahlen.",
      ],
      faq: [
        ["Wie spielt man Ping Pong online?", "Beweg deinen Schläger so, dass der Ball davon abprallt und am Schläger des Gegners vorbeifliegt. Am Handy wischen, am Computer Maus, W/S oder Pfeiltasten. Jedes Mal, wenn der Ball am anderen Schläger vorbeikommt, gibt es einen Punkt; wer zuerst 11 mit zwei Punkten Vorsprung hat, gewinnt."],
        ["Wie gibt man dem Ball Effet?", "Beweg den Schläger seitlich in dem Moment, in dem er den Ball trifft. Je schneller du wischst, desto stärker kurvt der Ball."],
        ["Können zwei Spieler an einem Gerät spielen?", "Ja. Wähl 2 Spieler: Am Handy wischt Spieler 1 in der unteren Hälfte und Spieler 2 in der oberen. Am Computer dreht sich der Tisch zur Seite, Spieler 1 nimmt W und S, Spieler 2 die Pfeiltasten."],
        ["Kann ich online mit Freunden Ping Pong spielen?", "Ja. Wähl Online, dann „Mit Freund spielen“, und schick den Link. Ihr spielt gleichzeitig, jeder auf seinem Bildschirm; der Tisch zählt die Punkte und entscheidet jeden Schlag, damit es auch bei langsamer Verbindung fair bleibt. „Schnelles Spiel“ sucht dir einen zufälligen Gegner."],
        ["Wie schwer ist Hops?", "Auf Leicht ist Hops langsam und schätzt den Ball oft falsch ein, gut zum Einstieg. Mittel ist ein ausgeglichenes Spiel, und auf Schwer reagiert er schnell, zielt weg von dir und spielt mit Effet."],
        ["Ist dieses Ping-Pong-Spiel kostenlos?", "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
      ],
    },
    mancala: {
      intro:
        "Spiel Kalaha kostenlos online auf einem geschnitzten Holzbrett, das auf dem See treibt. Nimm die Perlen aus einer deiner Mulden und verteile sie reihum, in jede Mulde eine. Landet die letzte in deinem Speicher, bist du nochmal dran; landet sie in einer leeren Mulde auf deiner Seite, erbeutest du Steine. Spiel gegen Hops den Frosch auf Leicht, Mittel oder Schwer, zu zweit an einem Gerät oder online, oder löse das Tagesrätsel.",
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
        "Schalte den klassischen Look ein für ein dunkles Holzbrett mit Glassteinen.",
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
        "Spiele Hearts kostenlos gegen Hops den Frosch und seine Freunde Pip und Shelly. Gib drei Karten weiter, bediene die Farbe und weiche Herzen und der Pik-Dame aus: Jedes Herz zählt 1 Punkt, die Dame 13. Holst du alle 26, schießt du den Mond. Das Spiel endet, wenn jemand 100 Punkte erreicht, und der niedrigste Stand gewinnt. Wähle Leicht, Mittel oder Schwer, spiel das Tagesblatt oder online mit 2 bis 4 Freunden.",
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
        "Schalte den klassischen Look ein: grüner Filz, weiße Karten, ein graues Punktefenster und hüpfende Karten, wenn du gewinnst.",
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
        "Spiel Spades kostenlos online im Team mit Hops dem Frosch gegen Pip und Shelly. Sag an, wie viele Stiche du machst, bediene die Farbe und stich mit Pik, das jede andere Farbe schlägt. Erfüllt euer Team die Ansage, gibt es 10 Punkte pro Stich; vermeide zu viele Überstiche oder sag Null an und mach gar keinen Stich. Das erste Team mit 500 Punkten gewinnt, im kurzen Spiel mit 250. Wähle Leicht, Mittel oder Schwer, probier das Tagesblatt oder spiel Spades online mit Freunden.",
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
        "Schalte den klassischen Look ein für einen grünen Filztisch, weiße Karten und ein graues Punktefenster.",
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
        "Spiel Solitär Pyramide kostenlos online: 28 offene Karten bilden eine Pyramide aus sieben Reihen, und du räumst sie ab, indem du freie Kartenpaare mit der Summe 13 ablegst. Ein König zählt allein 13. Jedes Spiel hier wurde von einem Löser geprüft und ist lösbar. Wähle Leicht, Mittel oder Schwer (wie oft du durch den Stapel darfst), spiel das Tagesblatt oder schalte den klassischen Look ein.",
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
        "Schalte den klassischen Look ein für grünen Filz, weiße Karten und hüpfende Karten, wenn du die Pyramide abgeräumt hast.",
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
  },
};

export default de;
