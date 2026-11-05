import type { TranslatedArticle } from "../types";

/** Medium level 1 of the game, as the diagram's example field. */
const level = [
  "............",
  "SSSSSSSSSSSS",
  "aaaaaGaaaaaa",
  "bbbbbbbbbbbb",
  "SSSSSSSSSSSS",
  "ccccccGccccc",
  "dddddddddddd",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "brick-breaker-regeln",
  game: "brickbreaker",
  title: "Brick Breaker spielen: Regeln, Steine und Extras",
  seoTitle: "Brick Breaker spielen: Regeln und Extras | GameLake",
  description:
    "So spielst du Brick Breaker: Schläger bewegen, Ball abprallen lassen, alle Steine knacken. Regeln, Steinarten, Extras, Punkte, Leben und das Tageslevel.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Bei Brick Breaker schiebst du einen Schläger am unteren Bildschirmrand hin und her und lässt einen Ball nach oben in eine Wand aus Steinen prallen. Jeder Stein, den der Ball trifft, bekommt einen Riss oder zerbricht; räumst du alle ab, hast du das Level geschafft. Fliegt der Ball an deinem Schläger vorbei, verlierst du ein Leben. Im ganzen Spiel geht es also darum, **den Ball im Spiel zu halten** und ihn dabei **auf die übrigen Steine zu lenken**.",
  sections: [
    {
      heading: "Das Ziel bei Brick Breaker",
      blocks: [
        {
          type: "p",
          text: "Ein Brick-Breaker-Level besteht aus einer Wand von Steinen oben auf dem Bildschirm, einem Schläger unten und einem Ball dazwischen. Der Ball bewegt sich von selbst und prallt von den Wänden, der Decke, den Steinen und deinem Schläger ab. Deine einzige Aufgabe ist, den Schläger so zu bewegen, dass der Ball nie an ihm vorbeifällt.",
        },
        {
          type: "p",
          text: "Auf GameLake ist der Schläger ein schwimmender **Baumstamm**, der Ball eine **Perle**, und die Steine sind **Muscheln, Steine und Eisblöcke** auf einem See. Ein Level ist geschafft, wenn jeder zerbrechliche Stein zerbrochen ist. Schaffst du alle fünf Level auf Leicht, Mittel oder Schwer, hast du die Runde gewonnen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Ein Brick-Breaker-Spielfeld: oben eine Reihe grauer Steine, darunter Reihen rosa, gelber, grauer, grüner und blauer Muscheln mit zwei goldenen Muscheln, eine Perle mitten im Wasser und unten ein Baumstamm als Schläger.",
          caption:
            "Level 1 auf Mittel: oben Steine, Reihen von Muscheln, zwei goldene Muscheln und unten der wartende Baumstamm.",
        },
      ],
    },
    {
      heading: "So wird gespielt, Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "**Beweg den Schläger.** Auf dem Handy ziehst du irgendwo auf dem See: Der Baumstamm folgt der Bewegung deines Fingers, so verdeckt dein Daumen nie die Perle. Am Computer bewegst du die Maus oder hältst die Pfeiltasten gedrückt.",
            "**Schick den Ball los.** Die Perle liegt anfangs auf dem Baumstamm. Heb den Finger, klick oder drück die Leertaste, um sie nach oben zu schicken. Wartest du, startet sie nach ein paar Sekunden von selbst.",
            "**Halt sie in Bewegung.** Bring den Baumstamm jedes Mal unter die Perle, wenn sie herunterkommt. Wo sie auf dem Stamm landet, bestimmt, wohin sie als Nächstes fliegt (siehe unten).",
            "**Knack jeden Stein.** Wenn der letzte zerbrechliche Stein weg ist, ist das Level geschafft, und das nächste beginnt mit der Perle wieder auf dem Stamm.",
            "**Verlier nicht alle Leben.** Eine Perle, die am Baumstamm vorbeifällt, versinkt im See und kostet ein Leben. Du startest mit 5 Leben auf Leicht und 3 auf Mittel und Schwer.",
          ],
        },
      ],
    },
    {
      heading: "So lenkt der Schläger den Ball",
      blocks: [
        {
          type: "p",
          text: "Der Ball prallt nicht einfach spiegelverkehrt vom Schläger ab. Die Stelle, auf der er landet, bestimmt seine neue Richtung: Die **Mitte** schickt ihn fast senkrecht nach oben, und je weiter außen zu einem **Ende** hin, desto schräger fliegt er zu dieser Seite, bis zu etwa 62 Grad von der Senkrechten. Das ist die wichtigste Regel im Spiel, denn so zielst du.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "Der Baumstamm-Schläger mit fünf Pfeilen, die von ihm aufsteigen: senkrecht nach oben aus der Mitte, leicht schräg von der halben Strecke und stark schräg von jedem Ende.",
          caption:
            "Wo die Perle auf dem Stamm landet, bestimmt ihren Winkel: senkrecht aus der Mitte, immer schräger zu den Enden hin.",
        },
        {
          type: "tip",
          text: "Der Ball kann nie flach fliegen. Egal wie er abprallt, er steigt oder fällt immer in einem gleichmäßigen Winkel, und wenn er einmal in einer Schleife festhängt, die nichts zerbricht, schubst ihn das Spiel auf eine neue Bahn.",
        },
      ],
    },
    {
      heading: "Steinarten",
      blocks: [
        {
          type: "table",
          head: ["Stein", "Treffer bis zum Zerbrechen", "Punkte"],
          rows: [
            ["Muschel (rosa, gelb, grün, blau, lila, orange)", "1", "10"],
            ["Stein (grau)", "2", "25"],
            ["Eisblock", "3", "40"],
            [
              "Goldene Muschel (mit Perle)",
              "1, und sie lässt immer ein Extra fallen",
              "50",
            ],
            ["Bemooster Felsen", "Zerbricht nie", "0"],
          ],
          caption:
            "Steine bekommen nach dem ersten Treffer einen Riss, und Eis zeigt mit jedem Treffer tiefere Risse, so siehst du, wie kurz sie vor dem Zerbrechen sind.",
        },
        {
          type: "p",
          text: "Bemooste Felsen musst du nicht zerbrechen, um ein Level zu schaffen. Sie stehen nur im Weg: Der Ball prallt von ihnen ab, sie bewachen also Lücken und verändern die Winkel, die du nutzen musst.",
        },
      ],
    },
    {
      heading: "Extras",
      blocks: [
        {
          type: "p",
          text: "Manche Steine lassen beim Zerbrechen eine Blase fallen, und jede goldene Muschel tut das. Fang die Blase mit dem Baumstamm, um ihr Extra zu bekommen; verpasst du sie, versinkt sie im See.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 44,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "Fünf Extra-Blasen in einer Reihe: gelb mit Doppelpfeil, rosa mit drei Punkten, blau mit einer Spirale, limettengrün mit einer Becherform und grün mit einem kleinen Schildkrötengesicht.",
          caption:
            "Von links nach rechts: Langer Stamm, Drei Perlen, Langsame Perle, Klebestamm und Laserschildkröte.",
        },
        {
          type: "table",
          head: ["Extra", "Was es bewirkt", "Wie lange"],
          rows: [
            [
              "Langer Stamm",
              "Der Baumstamm wird etwa um die Hälfte länger",
              "14 Sekunden",
            ],
            [
              "Drei Perlen",
              "Jede Perle im Spiel teilt sich in drei (bis zu 6 gleichzeitig)",
              "Bis sie herunterfallen",
            ],
            [
              "Langsame Perle",
              "Die Perle fliegt mit etwa 60 % ihres Tempos",
              "10 Sekunden",
            ],
            [
              "Klebestamm",
              "Die Perle bleibt beim Landen am Stamm kleben, sodass du sie verschieben und zielen kannst, bevor du loslässt",
              "12 Sekunden",
            ],
            [
              "Laserschildkröte",
              "Eine kleine Schildkröte sitzt auf dem Stamm und schießt zweimal pro Sekunde auf die Steine über ihm",
              "8 Sekunden",
            ],
          ],
        },
        {
          type: "p",
          text: "Kleine Blasen in der oberen Ecke des Sees zeigen, welche Extras aktiv sind und wie viel Zeit jedes noch hat. Verlierst du ein Leben, enden alle.",
        },
      ],
    },
    {
      heading: "Punkte und Combos",
      blocks: [
        {
          type: "p",
          text: "Jeder Stein bringt seine Punkte, wenn er zerbricht. Zerbrichst du mehrere hintereinander, ohne dass der Ball den Stamm berührt, baust du eine **Combo** auf: Der 4. bis 6. Stein zählt doppelt, der 7. bis 9. dreifach und so weiter bis **×5**. Ein geschafftes Level bringt 200 Punkte extra, und am Ende einer ganzen Runde gibt es 100 für jedes Leben, das dir noch bleibt.",
        },
        {
          type: "p",
          text: "Außerdem wird der Ball mit jedem zerbrochenen Stein etwas schneller, das Ende eines Levels ist also flotter als der Anfang. Auf Leicht und Mittel bekommst du für jedes geschaffte Level ein Leben zurück (bis zu einer Grenze), damit eine komplette Runde über fünf Level auch für Anfänger fair ist.",
        },
      ],
    },
    {
      heading: "Leicht, Mittel, Schwer, Täglich und Wettlauf",
      blocks: [
        {
          type: "ul",
          items: [
            "**Leicht**: ein breiter Stamm, eine langsame Perle, 5 Leben und freundliche Muschel-Level. Gut für junge Spieler.",
            "**Mittel**: ein normaler Stamm, 3 Leben, mehr Steine und Eis und die ersten bemoosten Felsen.",
            "**Schwer**: ein kurzer Stamm, eine schnelle Perle, keine Extraleben und Level, in denen Felsen die Steine hinter schmalen Lücken verstecken.",
            "**Täglich**: jeden Tag ein neues Level, für alle gleich, mit den Regeln von Mittel und einer eigenen Bestenliste.",
            "**Wettlauf**: Spiel gegen einen Freund (oder mit Schnelles Spiel gegen jemand Fremdes) auf derselben Abfolge von Levels mit denselben Extras. Die beste Punktzahl nach zweieinhalb Minuten gewinnt.",
          ],
        },
        {
          type: "p",
          text: "Unter dem Spiel gibt es außerdem den Schalter **Klassischer Look**: Er macht aus dem See einen Retro-Arcade-Bildschirm mit bunten Steinreihen auf Schwarz, einem flachen Schläger und einem eckigen Ball.",
        },
        {
          type: "tip",
          text: "Neu im Spiel? Drück auf **Zeig's mir**. Jedes Mal, wenn die Perle fällt, zeichnet Hops ein, wo sie herunterkommt, einen blassen Stamm, der zeigt, wo du sie fangen solltest, und die Linie, die sie dann zu einem Stein nimmt, den er ausgesucht hat, und sagt es in einem Satz. Die Perle fliegt etwas langsamer, und eine Runde mit Hilfe zählt als Training und taucht deshalb nicht in der Bestenliste auf.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist das Ziel bei Brick Breaker?",
      "Zerbrich jeden Stein auf dem Bildschirm, indem du einen Ball von deinem Schläger abprallen lässt, ohne dass er am Schläger vorbeifällt. Jeder verlorene Ball kostet ein Leben; schaff das Level, bevor sie aufgebraucht sind.",
    ],
    [
      "Wie steuert man den Schläger auf dem Handy?",
      "Zieh irgendwo im Spiel. Der Schläger folgt der Bewegung deines Fingers, statt unter ihm zu sitzen, so kannst du mit dem Daumen weit unten auf dem Bildschirm steuern und siehst trotzdem den Ball.",
    ],
    [
      "Muss ich die grauen Felsen zerbrechen?",
      "Nein. Bemooste Felsen lassen sich nicht zerbrechen und zählen nicht. Ein Level ist geschafft, wenn alle Muscheln, Steine, Eisblöcke und goldenen Muscheln weg sind.",
    ],
    [
      "Was passiert, wenn ich ein Extra verpasse?",
      "Es versinkt im See und ist weg. Extras sind ein Bonus, deshalb ist es meistens besser, eins fallen zu lassen, als beim Hinterherjagen den Ball zu verlieren.",
    ],
    [
      "Wie viele Level gibt es?",
      "Je fünf von Hand gebaute Level auf Leicht, Mittel und Schwer, dazu jeden Tag ein neues Level im Modus Täglich. Online-Wettläufe nutzen die Level von Mittel und Schwer in gemischter Reihenfolge.",
    ],
  ],
  related: [
    "brick-breaker-tips",
    "brick-breaker-history",
    "how-to-play-bubble-shooter",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
