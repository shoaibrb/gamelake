import type { GuideSet } from "./types";

const de: GuideSet = {
  labels: { howToPlay: "So wird gespielt", tips: "Tipps zum Gewinnen", faq: "Häufige Fragen", controls: "Steuerung", modes: "Spielmodi" },
  games: {
    minesweeper: {
      intro:
        "Minesweeper, der Klassiker, neu gebaut fürs Handy: Räume den See, ohne die Kugelfische unter den Seerosenblättern zu wecken. Jedes Spielfeld lässt sich rein logisch lösen, Raten ist also nie nötig.",
      howTo: [
        "Tippe auf ein beliebiges Seerosenblatt, um zu graben. Der erste Tipp ist immer sicher und deckt meist gleich eine große Wasserfläche auf.",
        "Eine Zahl zeigt dir, wie viele Kugelfische an dieses Feld grenzen, diagonal mitgezählt.",
        "Bist du sicher, dass unter einem Blatt ein Kugelfisch steckt, drück lange darauf (oder wechsle in den Modus Flagge), um es zu markieren.",
        "Deck alle sicheren Blätter auf, dann ist der See geräumt. Erwischst du einen Kugelfisch, ist das Spiel vorbei.",
        "Wähle Leicht (9×9, 10 Kugelfische), Mittel (14×10, 24) oder Schwer (18×12, 42) oder spiel das Tagesrätsel, das für alle gleich ist.",
      ],
      tips: [
        "Fang an den Rändern der offenen Wasserflächen an: Grenzt eine 1 nur an ein einziges geschlossenes Blatt, liegt genau dort ein Kugelfisch.",
        "Sind um eine Zahl schon alle Kugelfische mit Flaggen markiert, sind alle übrigen Blätter drumherum sicher.",
        "Achte entlang von Wänden auf die Muster 1-2-1 und 1-2-2-1. Sie lösen sich immer auf dieselbe Weise auf.",
        "Du kommst nicht weiter? Der Tipp-Button zeigt dir ein Blatt, das du sicher bestimmen kannst, und der Rettungsring bewahrt dich einmal pro Spiel vor dem Aus.",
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
        "Eine falsche Zahl kostet ein Leben, du hast drei. Tipps erklären dir den nächsten logischen Schritt, statt einfach die Lösung einzutragen.",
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
      ],
      faq: [
        ["Ist die Wortsuche kostenlos?", "Ja, du spielst kostenlos im Browser, ohne Download. Jedes Spiel bringt ein neues Rätsel, und es gibt auch ein Tagesrätsel."],
        ["Welche Themen gibt es?", "Die Rätsel haben Themen wie Leben am See, Tiere, Obst, Wetter und Sport, mit Wörtern in deiner Sprache."],
        ["Kann ich auf dem Handy spielen?", "Ja. Die Wortsuche ist für Touchscreens gemacht: Zieh über ein Wort oder tippe auf seinen ersten und letzten Buchstaben."],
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
        "Tic Tac Toe auf einem Bambusbrett: Spiel gegen Hop, den Frosch, in drei Stufen, oder gib das Handy weiter und spiel gegen einen Freund am selben Bildschirm.",
      howTo: [
        "Du bist das Bambus-X, Hop spielt die orangen Ringe. Ihr setzt abwechselnd ein Zeichen in ein freies Feld.",
        "Bring drei deiner Zeichen in eine Reihe (waagerecht, senkrecht oder diagonal), um zu gewinnen.",
        "Sind alle neun Felder voll, ohne dass jemand drei in einer Reihe hat, endet das Spiel unentschieden.",
        "Wähle Leicht, Mittel oder Schwer gegen Hop, oder 2 Spieler, um auf einem Gerät gegen einen Freund zu spielen.",
      ],
      tips: [
        "Nimm beim ersten Zug die Mitte, wenn du kannst. Sie gehört zu vier möglichen Reihen.",
        "Ist die Mitte schon weg, nimm eine Ecke, keinen Rand.",
        "Prüf immer zuerst, ob Hop kurz vor drei in einer Reihe steht, bevor du an deiner eigenen Reihe baust.",
        "Bau eine Zwickmühle: zwei Reihen, denen jeweils nur noch ein Zeichen fehlt. Hop kann nur eine davon blocken.",
      ],
      faq: [
        ["Kann man Hop auf Schwer schlagen?", "Auf Schwer spielt Hop perfekt, mehr als ein Unentschieden ist also nicht drin. Bei Leicht und Mittel macht Hop Fehler, die du ausnutzen kannst."],
        ["Kann ich gegen einen Freund spielen?", "Ja. Wähle 2 Spieler und spielt abwechselnd am selben Handy oder Computer."],
        ["Ist Tic Tac Toe kostenlos?", "Ja, du spielst kostenlos im Browser, ohne Download."],
      ],
    },
    connect4: {
      intro:
        "Vier gewinnt kostenlos online spielen, gegen Hop, den Frosch, oder gegen einen Freund. Lass deine Steine fallen, blocke deinen Gegner und bring als Erster vier in eine Reihe.",
      howTo: [
        "Tippe auf eine Spalte, um einen Stein fallen zu lassen. Er landet auf dem untersten freien Platz.",
        "Du spielst die grünen Steine, Hop die orangen. Ihr setzt abwechselnd je einen Stein.",
        "Verbinde vier deiner Steine waagerecht, senkrecht oder diagonal, um zu gewinnen.",
        "Ist das Brett voll, ohne dass jemand vier in einer Reihe hat, ist es unentschieden. Wähle Leicht, Mittel oder Schwer oder 2 Spieler auf einem Gerät.",
      ],
      tips: [
        "Spiel früh in die mittlere Spalte. Sie gehört zu den meisten möglichen Reihen.",
        "Prüf vor jedem Zug, ob Hop im nächsten Zug gewinnen kann, und blocke das.",
        "Achte auf Drohungen, die übereinander liegen: Brauchst du dieselbe Spalte zweimal, muss dir dein Gegner den zweiten Platz unter Umständen überlassen.",
        "Setz keinen Stein direkt unter ein Feld, das dein Gegner braucht.",
      ],
      faq: [
        ["Wie stark ist Hop?", "Auf Leicht rechnet Hop ein paar Züge voraus, auf Mittel vier und auf Schwer sechs. Das ist eine echte Herausforderung."],
        ["Kann ich Vier gewinnt zu zweit spielen?", "Ja. Wähle 2 Spieler und gebt das Gerät nach jedem Zug weiter."],
        ["Ist es kostenlos?", "Ja. Du spielst kostenlos im Browser, auf Handy oder Computer, ohne Download."],
      ],
    },
    chess: {
      intro:
        "Schach kostenlos online spielen, gegen Hop in drei Spielstärken oder gegen einen Freund am selben Bildschirm. Mit allen Regeln, inklusive Rochade, en passant und Bauernumwandlung.",
      howTo: [
        "Du spielst Weiß und hast den ersten Zug. Tippe eine Figur an, um ihre erlaubten Züge zu sehen, und dann ein markiertes Feld, um zu ziehen.",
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
      ],
      faq: [
        ["Kann ich Schach gegen den Computer spielen?", "Ja. Hop spielt auf Leicht, Mittel und Schwer. Auf Schwer rechnet Hop tiefer, und Züge lassen sich nicht rückgängig machen."],
        ["Können zwei Personen an einem Gerät spielen?", "Ja. Wähle 2 Spieler, dann teilt ihr euch das Brett auf einem Bildschirm."],
        ["Ist dieses Schachspiel kostenlos?", "Ja. Du spielst kostenlos im Browser, ohne Download und ohne Konto."],
      ],
    },
  },
};

export default de;
