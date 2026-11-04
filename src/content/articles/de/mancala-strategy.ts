import type { TranslatedArticle } from "../types";

/** Your pits each one step further from the store need one more stone for an extra turn. */
const distances = { 0: "6", 1: "5", 2: "4", 3: "3", 4: "2", 5: "1" };

const article: TranslatedArticle = {
  source: "mancala-strategy",
  slug: "kalaha-strategie",
  game: "mancala",
  title: "Kalaha Strategie: 8 Tipps zum Gewinnen",
  seoTitle: "Kalaha Strategie: 8 Tipps zum Gewinnen | GameLake",
  description:
    "So gewinnst du bei Kalaha: Extrazüge aneinanderhängen, die Mulde am Speicher zuerst spielen, Beute planen, Haufen schützen, bis 25 zählen. Mit Bildern.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Um bei Kalaha zu gewinnen, **hängst du Extrazüge aneinander**: Spiel Mulden, deren letzter Stein genau in deinem Speicher landet, und fang mit der Mulde an, die **am nächsten am Speicher** liegt. Bereite mit deinen leeren Mulden **Beutezüge** vor und lass nie einen großen Haufen gegenüber einer leeren Mulde des Gegners liegen. Und zähl mit: Es gibt 48 Steine, **25 in deinem Speicher reichen zum Sieg**.",
  sections: [
    {
      heading: "1. Zähl die Schritte bis zu deinem Speicher",
      blocks: [
        {
          type: "p",
          text: "Bei Kalaha fängt alles mit ein bisschen Zählen an. Deine Mulden sind 1 bis 6 Schritte von deinem Speicher entfernt, von rechts gezählt: Die Mulde direkt am Speicher ist 1 Schritt entfernt, die äußerste 6. **Liegen in einer Mulde genau so viele Steine, wie sie Schritte entfernt ist, landet der letzte genau in deinem Speicher**, und das heißt: ein Extrazug geschenkt. Geh vor jedem Zug deine sechs Mulden durch und such nach solchen Treffern.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            labels: distances,
            good: [2, 4, 5],
          },
          alt: "Ein Brett, unter jeder deiner Mulden steht die Zahl der Schritte bis zu deinem Speicher: von links nach rechts 6, 5, 4, 3, 2, 1. Drei Mulden haben einen limettengrünen Ring, weil ihre Steinzahl passt: die dritte (4 Steine), die fünfte (2) und die sechste (1).",
          caption:
            "Die limettengrünen Zahlen sind die Schritte bis zum Speicher. Drei Mulden passen genau (eingekreist), jede ist also ein Extrazug.",
        },
        {
          type: "p",
          text: "Mulden mit **mehr** Steinen, als sie Schritte entfernt sind, laufen über auf die Seite des Gegners und schenken ihm Steine. Mulden mit **weniger** Steinen bleiben auf deiner Seite stehen und können eine Beute vorbereiten. Beides ist nicht schlecht, aber die Extrazüge stecken in den genauen Treffern.",
        },
      ],
    },
    {
      heading: "2. Häng Extrazüge von rechts aneinander",
      blocks: [
        {
          type: "p",
          text: "Sind mehrere Mulden bereit, kommt es auf die **Reihenfolge** an. Jede Mulde, die du verteilst, legt einen Stein in jede Mulde rechts von ihr und ändert damit deren Zahl. Spiel deshalb **zuerst die passende Mulde, die am nächsten am Speicher liegt**: Sie berührt keine der anderen. Dann die nächste und so weiter.",
        },
        {
          type: "p",
          text: "Auf dem Brett oben bekommst du von rechts nach links so **fünf Züge hintereinander**: erst die Mulde mit 1 Stein, dann die mit 2 (danach liegt in der Mulde am Speicher wieder genau 1 Stein), noch einmal die mit 1, dann die mit 4 (sie legt wieder 1 Stein in die Mulde am Speicher) und zum Schluss noch einmal die Mulde am Speicher. Das sind 5 Steine im Speicher, bevor du überhaupt einen normalen Zug machst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            sow: 2,
            bad: [4, 5],
          },
          alt: "Dasselbe Brett, diesmal wird zuerst die dritte Mulde verteilt. Ihre 4 Steine landen in den nächsten drei Mulden und im Speicher. Die fünfte Mulde hat jetzt 3 und die sechste 2: Keine von beiden bringt mehr einen Extrazug (orange eingekreist).",
          caption:
            "Spielst du zuerst die Mulde mit 4 Steinen, bekommst du zwar einen Extrazug, aber sie legt je einen Stein in die beiden passenden Mulden rechts davon und verdirbt beide.",
        },
      ],
    },
    {
      heading: "3. Eröffne mit der dritten Mulde, dann die sechste",
      blocks: [
        {
          type: "p",
          text: "Am Anfang liegen in jeder Mulde 4 Steine, und die einzige Mulde, die 4 Schritte von deinem Speicher entfernt ist, ist deine **dritte Mulde von links**. Spielst du sie, landet der letzte Stein im Speicher: 1 Stein ist sicher, und du bist nochmal dran. Ein starker zweiter Zug ist die **sechste Mulde** (direkt am Speicher), in der jetzt 5 Steine liegen. Sie bringt einen weiteren Stein in den Speicher und schickt vier auf die Seite des Gegners, weg von deinen eigenen Mulden. Auch Hops rechnet auf Schwer voraus und landet bei genau dieser klassischen Eröffnung.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "Die Startstellung, deine dritte Mulde wird verteilt: Ihre vier Steine landen in den Mulden vier, fünf und sechs, der letzte in deinem Speicher, der für den Extrazug limettengrün eingekreist ist.",
          caption: "Der bekannteste erste Zug: 4 Steine, 4 Schritte, Extrazug.",
        },
      ],
    },
    {
      heading: "4. Bereite Beute mit leeren Mulden vor",
      blocks: [
        {
          type: "p",
          text: "Beute machst du, wenn dein letzter Stein in einer **leeren Mulde auf deiner Seite** landet und gegenüber Steine liegen. Die besten Beutezüge sind geplant: eine leere Mulde gegenüber einem **großen Haufen** und links davon eine Mulde mit genau so vielen Steinen, dass ihr letzter dort landet.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Deine erste Mulde hat 2 Steine, deine dritte ist leer, gegenüber liegt Hops' Mulde mit 5. Beim Verteilen der ersten Mulde landet der letzte Stein in der leeren dritten Mulde, und orange Pfeile bringen die 5 Steine gegenüber plus deinen Stein in deinen Speicher.",
          caption:
            "2 Steine, 2 Schritte, in eine leere Mulde gegenüber von 5 Steinen: 6 Steine Beute.",
        },
        {
          type: "ul",
          items: [
            "Leere eine Mulde mit Absicht, indem du sie verteilst, und ziel im nächsten Zug mit einer anderen Mulde darauf.",
            "Eine Mulde mit **13 Steinen** geht einmal ganz herum und landet wieder in sich selbst, und die ist jetzt leer: eine Beute aus der Ferne, egal was sich gegenüber angesammelt hat.",
            "Nach einer Beute ist dein Zug vorbei. Nimm also **zuerst** deine Extrazüge mit und hol dir die Beute mit dem letzten Zug.",
          ],
        },
      ],
    },
    {
      heading: "5. Schütze deine großen Haufen",
      blocks: [
        {
          type: "p",
          text: "Dein Gegner sucht dieselben Beutezüge. Bevor du deinen Zug beendest, prüf jede **leere Mulde auf seiner Seite**: Liegt gegenüber ein großer Haufen von dir, und kann eine seiner Mulden genau dort landen? Wenn ja, hast du zwei Möglichkeiten.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 2, 0, 9, 3, 1, 8, 2, 1, 0, 3, 2, 2, 14],
            sow: 7,
            side: 1,
            bad: [3],
          },
          alt: "Hops' Mulde ganz rechts in der oberen Reihe hat 2 Steine. Verteilt er sie, landet der letzte Stein in seiner leeren Mulde gegenüber deiner Mulde mit 9 Steinen, und orange Pfeile bringen deine 9 Steine plus seinen einen in Hops' Speicher links.",
          caption:
            "Gefahr: Hops' Mulde mit 2 Steinen endet in seiner leeren Mulde, genau gegenüber deinen 9 Steinen. Lässt du das so, holt er sich 10.",
        },
        {
          type: "ol",
          items: [
            "**Zieh den Haufen weg.** Verteilst du die 9 Steine, landen sie in deiner Reihe und auf Hops' Seite, und einer davon füllt seine leere Mulde.",
            "**Blockier die Landestelle.** Leg einen Stein in die leere Mulde, die er braucht (oder in die Mulde, aus der er ziehen würde, damit sie zu weit läuft). Eine Mulde, die nicht leer ist, bringt keine Beute.",
          ],
        },
        {
          type: "tip",
          text: "Drückst du auf GameLake auf „Zeig's mir“, während ein Haufen von dir in Gefahr ist, leuchtet Hops die Mulde an, die du spielen solltest, und sagt dir, ob sie den Haufen in Sicherheit bringt oder die Landestelle blockiert.",
        },
      ],
    },
    {
      heading: "6. Achte auf die Extrazüge deines Gegners",
      blocks: [
        {
          type: "p",
          text: "Der Zähltrick funktioniert auch für deinen Gegner. Seine Mulden sind 1 bis 6 Schritte von **seinem** Speicher entfernt, gezählt von seiner rechten Seite (deiner linken). Hat er mehrere Mulden für Extrazüge bereit, kannst du ihm mit einem Stein die Rechnung verderben: Eine Mulde, die bis auf seine Seite reicht, legt in jede Mulde, an der sie vorbeikommt, einen Stein, und aus einer passenden 2 wird eine nutzlose 3.",
        },
      ],
    },
    {
      heading: "7. Horte gegen Ende Steine und zähl bis 25",
      blocks: [
        {
          type: "p",
          text: "Ist eine Reihe leer, ist das Spiel vorbei, und die Steine, die noch auf jeder Seite liegen, gehören ihrem Besitzer. Gegen Ende sind **Steine auf deiner Seite also fast so gut wie Steine in deinem Speicher**, während Steine, die du auf die Seite des Gegners verteilst, am Ende vielleicht ihm gehören. Ein bewährter Plan: Lass in einer deiner linken Mulden, weit weg vom Speicher, einen Haufen wachsen und vermeide Züge, die die andere Reihe füttern.",
        },
        {
          type: "p",
          text: "Zähl laufend mit. Es gibt 48 Steine, also sind **25 in deinem Speicher ein sicherer Sieg**: Bist du so weit, spiel auf Sicherheit und verhindere nur noch, dass dein Gegner Beute macht. Liegst du hinten, such nach einer Beute oder einer langen Kette von Extrazügen; mit ruhigen Zügen holst du nicht auf.",
        },
      ],
    },
    {
      heading: "8. Denk bei jeder Mulde einen Zug voraus",
      blocks: [
        {
          type: "p",
          text: "Bevor du dich festlegst, stell dir zu der Mulde, die du spielen willst, drei Fragen: **Wo landet der letzte Stein?** (Speicher, leere Mulde oder irgendwo harmlos). **Was gebe ich meinem Gegner?** (Steine auf seiner Seite, eine passende Mulde, eine Beute). **Was bleibt mir für den nächsten Zug?** (eine neue passende Mulde, eine neue leere Mulde zum Zielen). Starkes Spiel heißt vor allem: das für alle sechs Mulden durchgehen, in jedem Zug.",
        },
        {
          type: "p",
          text: "Am Anfang ist das viel Zählerei. Deshalb zeigt [Kalaha auf GameLake](/de/spiele/kalaha-spiel/) auf jeder Mulde die Zahl der Steine und beim Verteilen in Limettengrün, wie viele du noch in der Hand hast. Spiel auf Leicht gegen Hops, um das Zählen zu üben, drück auf **Zeig's mir**, wenn du unsicher bist, und wechsle dann auf Schwer: Dort rechnet Hops etwa elf Züge voraus. Kennst du die Grundlagen, wartet im Tagesrätsel jeden Tag ein neues Endspiel auf dich.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist der beste erste Zug bei Kalaha?",
      "Spiel deine dritte Mulde von links. Mit 4 Steinen und 4 Schritten bis zum Speicher landet ihr letzter Stein im Speicher, und du bist nochmal dran. Ein üblicher zweiter Zug ist die Mulde direkt am Speicher.",
    ],
    [
      "Gibt es einen Trick, mit dem man bei Kalaha immer gewinnt?",
      "Einen Trick, der jede Partie gewinnt, gibt es nicht, aber Anfangen hilft: Computeranalysen zeigen, dass beim Standardspiel mit 6 Mulden und 4 Steinen der erste Spieler bei perfektem Spiel den Sieg erzwingen kann. In der Praxis gewinnst du gegen Gelegenheitsspieler die meisten Partien, wenn du Extrazüge aneinanderhängst und keine Beute zulässt.",
    ],
    [
      "Lohnt es sich, bei Kalaha Steine zu horten?",
      "Gegen Ende ja. Die Steine, die auf deiner Seite liegen, wenn eine Reihe leer wird, kommen in deinen Speicher, ein großer Haufen kann also viel wert sein. Halte ihn aber von den leeren Mulden des Gegners fern, sonst wird er zu seiner Beute.",
    ],
    [
      "Wie viele Steine braucht man, um bei Kalaha zu gewinnen?",
      "25. Es gibt insgesamt 48 Steine, mit 25 oder mehr in deinem Speicher kann dein Gegner dich also nicht mehr einholen.",
    ],
    [
      "Wie verhindere ich, dass mein Gegner Steine erbeutet?",
      "Zieh den Haufen weg, auf den er es abgesehen hat, oder leg einen Stein in die leere Mulde, in der sein letzter Stein landen würde. Sobald in einer leeren Mulde ein Stein liegt, ist sie keine Gefahr mehr.",
    ],
  ],
  related: [
    "how-to-play-mancala",
    "how-to-win-at-reversi",
    "how-to-win-checkers",
    "dominoes-strategy",
  ],
};

export default article;
