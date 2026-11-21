import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "tic-tac-toe-strategy",
  slug: "tic-tac-toe-strategie",
  game: "tictactoe",
  title: "Tic Tac Toe Strategie: Jede Eröffnung erklärt",
  seoTitle: "Tic Tac Toe Strategie: Jede Eröffnung erklärt | GameLake",
  description:
    "Ecke, Mitte oder Rand: jeder erste Zug bei Tic Tac Toe, die Antworten, die halten, und die, die verlieren. Dazu: Zwickmühlen bauen und verhindern.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bei Tic Tac Toe gibt es drei Arten von ersten Zügen: eine **Ecke**, die **Mitte** oder einen **Rand**. Alle drei enden bei perfektem Spiel unentschieden, aber sie unterscheiden sich darin, wie viele Antworten verlieren. Gegen eine Ecke verlieren 7 der 8 Antworten, nur die Mitte hält. Gegen die Mitte verlieren die 4 Randfelder. Gegen einen Rand verlieren 4 der 8 Antworten. Jeder Sieg kommt aus einer **Zwickmühle**, und jede sichere Verteidigung verhindert sie, bevor sie entsteht.",
  sections: [
    {
      heading: "Die drei Eröffnungen im Überblick",
      blocks: [
        {
          type: "p",
          text: "Wegen der Symmetrie gibt es nur drei verschiedene erste Züge: Die vier Ecken sind gedreht derselbe Zug, die vier Randfelder ebenso. Wir haben jede Antwort auf jeden davon mit einem Minimax-Programm geprüft, derselben Art vollständiger Suche, die Hops, die Schildkröte, auf Schwer nutzt, und die Antworten sortiert: die, die das Unentschieden halten, und die, die gegen richtiges Spiel verlieren.",
        },
        {
          type: "table",
          head: [
            "X eröffnet …",
            "Antworten von O, die das Unentschieden halten",
            "Antworten von O, die verlieren",
          ],
          rows: [
            ["**In einer Ecke**", "Die Mitte (1 von 8)", "Alle 7 anderen"],
            ["**In der Mitte**", "Jede Ecke (4 von 8)", "Jeder Rand (4)"],
            [
              "**Am Rand**",
              "Die Mitte, die zwei Ecken neben X oder der gegenüberliegende Rand (4 von 8)",
              "Die zwei Randfelder neben X oder die zwei fernen Ecken (4)",
            ],
          ],
          caption:
            "Per Computersuche über jede Stellung geprüft. X fängt immer an.",
        },
        {
          type: "p",
          text: "Die Ecke ist also die beste Eröffnung für die Praxis: Sie ist genauso sicher wie die Mitte und lässt deinem Gegner den schmalsten Weg. Spielst du als Zweiter, ist die Tabelle dein ganzer Verteidigungsplan in drei Zeilen. Dieser Ratgeber geht jede Eröffnung der Reihe nach durch. Die Kurzfassung findest du in [Tic Tac Toe gewinnen](/de/ratgeber/tic-tac-toe-gewinnen/).",
        },
      ],
    },
    {
      heading: "Eröffnung in der Ecke: wie die falschen Antworten verlieren",
      blocks: [
        {
          type: "p",
          text: "Jede verlierende Antwort auf eine Ecke geht auf dieselbe Weise unter: X stellt eine Drohung auf, O muss blocken, und der nächste Zug von X droht zwei Reihen gleichzeitig. Zwei Beispiele, die du in den meisten Anleitungen nicht findest:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "O2", "O4", "", "", "X3", "", "X5"],
                highlight: [4, 7],
              },
              alt: "X1 oben links, O2 oben rechts, X3 unten links, O4 links in der Mitte, X5 unten rechts. Die Mitte und das Feld unten in der Mitte sind als die zwei Gewinnfelder von X markiert.",
              caption:
                "O nimmt die **andere Ecke** auf derselben Seite. X3 droht die linke Spalte, O4 blockt, und X5 baut eine Zwickmühle aus unterer Reihe und Diagonale.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "X5", "", "X3", "O2", "", "", "O4"],
                highlight: [1, 6],
              },
              alt: "X1 oben links, O2 rechts in der Mitte, X3 in der Mitte, O4 unten rechts, X5 oben rechts. Das Feld oben in der Mitte und die Ecke unten links sind als die zwei Gewinnfelder von X markiert.",
              caption:
                "O nimmt einen **fernen Rand**. X3 in der Mitte droht die Diagonale, O4 blockt, und X5 baut eine Zwickmühle aus oberer Reihe und anderer Diagonale.",
            },
          ],
        },
        {
          type: "p",
          text: "Die anderen verlierenden Antworten funktionieren genauso. Gegen die gegenüberliegende Ecke nimmt X eine dritte Ecke, erzwingt einen Block am Rand dazwischen und baut die Zwickmühle mit der letzten Ecke. Gegen einen Rand neben X nimmt X die Mitte, erzwingt einen Block in der fernen Ecke und baut die Zwickmühle entlang der Seite.",
        },
        {
          type: "tip",
          text: "Als O ist die Eröffnung in der Ecke einfach: **Nimm die Mitte, jedes Mal.** Nimmt X dann die gegenüberliegende Ecke, antworte mit einem Randfeld, nie mit einer Ecke.",
        },
      ],
    },
    {
      heading: "Eröffnung in der Mitte: die Antwort in der Ecke und eine spiegelverkehrte Falle",
      blocks: [
        {
          type: "p",
          text: "Beginnt X in der Mitte, muss O in einer Ecke antworten, und das hält das Unentschieden. Der kniffligste nächste Zug von X ist die **gegenüberliegende Ecke**. Jetzt dreht sich der Rat um: In dieser Stellung muss O **eine weitere Ecke** nehmen. Jedes Randfeld verliert.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "O4", "X5", "", "X1", "", "", "", "X3"],
            highlight: [5, 6],
          },
          alt: "X1 in der Mitte, O2 oben links, X3 unten rechts, O4 oben in der Mitte, X5 oben rechts. Das Feld rechts in der Mitte und die Ecke unten links sind als die zwei Gewinnfelder von X markiert.",
          caption:
            "O4 am Rand droht die obere Reihe, aber X5 blockt sie und baut im selben Zug eine Zwickmühle aus rechter Spalte und Diagonale.",
        },
        {
          type: "p",
          text: "Vergleich das mit der Eröffnung in der Ecke, wo O in der Mitte zwischen zwei Ecken von X steht und ein Randfeld spielen muss. Die Stellungen sehen ähnlich aus, aber wem die Mitte gehört, entscheidet über die richtige Antwort. Der Test ist in beiden Fällen derselbe: Kann X nach deinem Zug einen Zug machen, der dich blockt **und** zwei Drohungen aufstellt? Wenn ja, wähl ein anderes Feld.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "", "", "", "X1", "", "", "", "X3"],
            highlight: [2, 6],
            warn: [1, 3, 5, 7],
          },
          alt: "X1 in der Mitte, O2 oben links, X3 unten rechts. Die zwei leeren Ecken sind grün als sicher markiert; die vier Randfelder orange als verlierend.",
          caption:
            "O ist am Zug nach Mitte, Ecke, gegenüberliegende Ecke. Jede der beiden leeren Ecken (grün) hält. Jedes Randfeld (orange) verliert.",
        },
      ],
    },
    {
      heading: "Eröffnung am Rand: selten, und genau das ist die Gefahr",
      blocks: [
        {
          type: "p",
          text: "Kaum jemand eröffnet am Rand, deshalb kennt kaum jemand die Antwort. Die Hälfte der Antworten von O ist sicher: die Mitte, eine der Ecken, die das Zeichen von X berühren, oder der direkt gegenüberliegende Rand. Die andere Hälfte verliert, und die zwei Antworten, die sich am natürlichsten anfühlen, die Randfelder direkt neben X, gehören dazu.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["", "X1", "", "", "", "", "", "", ""],
                highlight: [0, 2, 4, 7],
                warn: [3, 5, 6, 8],
              },
              alt: "X1 am oberen Rand in der Mitte. Grüne Ringe auf den oberen Ecken, der Mitte und dem unteren Randfeld in der Mitte; orange Ringe auf den Randfeldern links und rechts in der Mitte und den beiden unteren Ecken.",
              caption:
                "Gegen eine Eröffnung am oberen Rand halten die grünen Antworten das Unentschieden, die orangen verlieren.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X3", "X1", "O4", "O2", "X5", "", "", "", ""],
                highlight: [7, 8],
              },
              alt: "X1 oben in der Mitte, O2 links in der Mitte, X3 oben links, O4 oben rechts, X5 in der Mitte. Das Feld unten in der Mitte und die Ecke unten rechts sind als die zwei Gewinnfelder von X markiert.",
              caption:
                "O2 am Rand neben X verliert: X3 droht die obere Reihe, O4 blockt, und X5 baut eine Zwickmühle aus mittlerer Spalte und Diagonale.",
            },
          ],
        },
        {
          type: "p",
          text: "Dieselben drei Züge (Ecke, erzwungener Block, Mitte) schlagen auch eine Antwort in einer der fernen Ecken. Das solltest du dir als X merken: Eine Eröffnung am Rand ist eine gute Überraschungswaffe gegen jemanden, der nur die Regeln für Ecke und Mitte kennt.",
        },
      ],
    },
    {
      heading: "Zwickmühlen: So wird jede Partie gewonnen",
      blocks: [
        {
          type: "p",
          text: "Eine Zwickmühle ist ein einziger Zug, nach dem du zwei Reihen hast, denen jeweils nur noch ein Zeichen fehlt. Dein Gegner kann eine blocken, also vervollständigst du die andere. In einer Partie zwischen zwei sorgfältigen Spielern gewinnt man nur mit einer Zwickmühle.",
        },
        {
          type: "p",
          text: "Zwickmühlen entstehen auf Feldern, die auf vielen Reihen liegen. Die Mitte liegt auf 4 der 8 Reihen, jede Ecke auf 3 und jedes Randfeld nur auf 2. Deshalb nutzt fast jede Zwickmühle die Mitte oder zwei Ecken. Schau dir die Diagramme nochmal an: Jedes siegreiche X5 steht dort, wo sich zwei Reihen von X kreuzen.",
        },
        {
          type: "p",
          text: "Die andere Zutat ist der **erzwungene Zug**. Eine Zwickmühle braucht zwei freie Züge zur Vorbereitung, und dein Gegner ist dazwischen dran. Eine Drohung löst das: Sie legt seine Antwort für ihn fest und setzt sein Zeichen auf ein Feld, das deinen Plan nicht stört.",
        },
      ],
    },
    {
      heading: "So verhinderst du eine Zwickmühle, bevor sie entsteht",
      blocks: [
        {
          type: "p",
          text: "Eine Zweierreihe zu blocken, merkt man sich leicht. Eine Zwickmühle einen Zug früher zu erkennen, ist die eigentliche Kunst der Verteidigung. Könnte dein Gegner im nächsten Zug eine Zwickmühle bauen, hast du zwei Auswege:",
        },
        {
          type: "ol",
          items: [
            "**Nimm das Zwickmühlenfeld selbst**, wenn es nur eins gibt.",
            "**Stell selbst eine Drohung auf**, die ihn zwingt, auf einem Feld zu blocken, das für ihn **kein** Zwickmühlenfeld ist.",
          ],
        },
        {
          type: "p",
          text: "Der zweite Weg hat einen Haken. In der Stellung Ecke, Mitte, gegenüberliegende Ecke stellt O mit einer Ecke zwar eine Drohung auf, aber der erzwungene Block von X landet auf der letzten Ecke, und genau das ist das Zwickmühlenfeld. X blockt und baut im selben Zug eine Zwickmühle. Eine Drohung über ein Randfeld zwingt X dagegen auf einen Rand, wo der Zug nichts bewirkt.",
        },
      ],
    },
    {
      heading: "Eine Checkliste, die nie verliert",
      blocks: [
        {
          type: "p",
          text: "Geh diese Liste vor jedem Zug durch und nimm den ersten Punkt, der passt. Wir haben sie gegen jede mögliche Zugfolge des Gegners getestet, als erster und als zweiter Spieler, und sie hat nie eine Partie verloren.",
        },
        {
          type: "ol",
          items: [
            "**Gewinnen**: Vervollständige deine eigene Dreierreihe.",
            "**Blocken**: Stopp seine Zweierreihe.",
            "**Zwickmühle**: Stell zwei Drohungen gleichzeitig auf.",
            "**Seine Zwickmühle verhindern**: Nimm das Zwickmühlenfeld oder stell eine Drohung auf, deren Block für ihn kein Zwickmühlenfeld ist.",
            "**Die Mitte**, wenn sie frei ist.",
            "**Die Ecke gegenüber** einer seiner Ecken.",
            "**Irgendeine freie Ecke.**",
            "**Irgendein freies Randfeld.**",
          ],
        },
      ],
    },
    {
      heading: "Übe die Eröffnungen gegen Hops",
      blocks: [
        {
          type: "p",
          text: "Bei [Tic Tac Toe auf GameLake](/de/spiele/tic-tac-toe/) spielst du das weiße Kreide-X und Hops das gelbe Kreide-O, und der erste Zug wechselt nach jeder Partie, so übst du beide Seiten jeder Eröffnung. Auf **Leicht** macht Hops öfter einen zufälligen Zug als nicht, und auf **Mittel** ist etwa jeder vierte Zug zufällig. Auf diesen Stufen zahlen sich die Fallen aus diesem Ratgeber aus. Auf **Schwer** durchsucht Hops jede Stellung, ein Unentschieden dort heißt also, dass du perfekt verteidigt hast. Du kannst auch **2 Spieler** wählen, um die Eröffnung am Rand an einem Freund auszuprobieren.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist der beste Eröffnungszug bei Tic Tac Toe?",
      "Eine Ecke. Wie jede Eröffnung endet sie bei perfektem Spiel unentschieden, aber 7 der 8 Antworten verlieren, sie gibt deinem Gegner also die meisten Chancen für Fehler.",
    ],
    [
      "Was tun, wenn der Gegner zuerst eine Ecke nimmt?",
      "Nimm die Mitte. Das ist die einzige Antwort, die nicht verliert. Nimmt er dann die gegenüberliegende Ecke, spiel ein Randfeld, keine Ecke.",
    ],
    [
      "Was tun, wenn der Gegner in der Mitte anfängt?",
      "Nimm eine Ecke; jedes Randfeld verliert. Nimmt er dann die Ecke gegenüber deiner, nimm eine der beiden übrigen Ecken.",
    ],
    [
      "Was, wenn der erste Spieler am Rand anfängt?",
      "Nimm die Mitte, eine Ecke, die sein Zeichen berührt, oder den direkt gegenüberliegenden Rand. Die zwei Randfelder neben seinem Zeichen und die zwei fernen Ecken verlieren alle.",
    ],
    [
      "Wie viele mögliche Tic-Tac-Toe-Partien gibt es?",
      "255.168 verschiedene Partien, wenn man jede Zugreihenfolge zählt und aufhört, sobald jemand gewinnt. Drehungen und Spiegelungen verringern das stark, und bei perfektem Spiel endet jede der drei Eröffnungen unentschieden.",
    ],
    [
      "Kann der zweite Spieler bei Tic Tac Toe gewinnen?",
      "Nur wenn der erste Spieler einen Fehler macht. Der erste Spieler kann immer mindestens ein Unentschieden erzwingen, der zweite auch.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-play-four-in-a-row",
    "how-to-win-connect-4",
  ],
};

export default article;
