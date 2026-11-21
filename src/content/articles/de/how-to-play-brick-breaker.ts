import type { TranslatedArticle } from "../types";

/** An example level from later on: colour bricks, steel, crystal, coin bricks, TNT, two baskets and a moving brick. */
const level = [
  "............",
  "SSIaaaaaaISS",
  "abbGbbbbGbba",
  "accCccccCcca",
  "dddddTTddddd",
  "#eeeeeeeeee#",
  "............",
  "...3.....3..",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "brick-breaker-regeln",
  game: "brickbreaker",
  title: "Brick Breaker spielen: Regeln, Steine und Extras",
  seoTitle: "Brick Breaker spielen: Regeln und Extras | GameLake",
  description:
    "So spielst du Brick Breaker: Schläger bewegen, Ball abprallen lassen, Steine knacken. Regeln, Steinarten, Extras, Combos, Levelziele, Sterne und das Tageslevel.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Bei Brick Breaker schiebst du einen Schläger am unteren Bildschirmrand hin und her und lässt einen Ball nach oben in eine Wand aus Steinen prallen. Jeder Stein, den der Ball trifft, bekommt einen Riss oder zerbricht; erfüllst du das Ziel des Levels (meist: Feld leer räumen), hast du es geschafft. Fällt der Ball unten raus, verlierst du ein Leben. Es geht also darum, **den Ball im Spiel zu halten** und dabei **auf die restlichen Steine zu zielen**.",
  sections: [
    {
      heading: "Das Ziel bei Brick Breaker",
      blocks: [
        {
          type: "p",
          text: "Ein Brick-Breaker-Level ist eine Wand aus Steinen oben, ein Schläger unten und ein Ball dazwischen. Der Ball fliegt von selbst und prallt von den Wänden, der Decke, den Steinen und deinem Schläger ab. Deine Hauptaufgabe: den Schläger so bewegen, dass der Ball nie an ihm vorbeifällt.",
        },
        {
          type: "p",
          text: "Auf GameLake hat das Spiel einen gemütlichen Look wie ein **Eckcafé**: eine cremefarbene Wand mit Fliesen, eine Holztheke, ein **cremefarbener Ball**, ein **Holztablett** als Schläger und **Steine in Pastellfarben**, jede Farbe mit ihrer eigenen kleinen Form. Jedes Level hat ein Ziel: **Feld leer räumen**, **Kätzchen befreien**, **Münzen sammeln**, **den Boss besiegen** oder **eine Punktzahl erreichen**. Schaffst du es, gibt es 1 bis 3 Sterne und das nächste Level geht auf.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Ein Brick-Breaker-Feld: Stahlsteine in den oberen Ecken mit zwei Kristallsteinen, Reihen mit Farbsteinen und zwei goldenen Münzsteinen, zwei Körbchen mit je einem schlafenden Kätzchen, zwei rote TNT-Steine in der Mitte, zwei dunkle, unzerstörbare Mauern an den Enden einer Reihe und weiter unten zwei wandernde Steine mit Pfeilen auf beiden Seiten, dazu Ball und Schläger.",
          caption:
            "Ein Beispiellevel von später: Stahl, Kristall, Münzsteine, Körbchen, TNT, Mauern und zwei wandernde Steine.",
        },
      ],
    },
    {
      heading: "So wird gespielt, Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "**Schläger bewegen.** Zieh irgendwo, um ihn zu verschieben. Am Handy gibt es außerdem einen Streifen unter dem Spielfeld für den Daumen, so verdeckt er nie den Ball. Am Computer bewegst du die Maus (der Schläger folgt ihr direkt) oder nimmst die Pfeiltasten oder A und D.",
            "**Ball starten.** Der Ball liegt am Anfang auf dem Schläger. Tippe, klick oder drück die Leertaste, um ihn loszuschicken.",
            "**Im Spiel halten.** Bring den Schläger jedes Mal unter den Ball, wenn er herunterkommt. Wo er auf dem Schläger landet, bestimmt, wohin er als Nächstes fliegt (siehe unten).",
            "**Ziel erfüllen.** Feld leer räumen, Kätzchen befreien, Münzen sammeln, den Boss besiegen oder die Punktzahl erreichen, je nachdem, was das Level verlangt. Dann geht das nächste auf.",
            "**Leben nicht verspielen.** Jeder Ball, der unten rausfällt, kostet ein Leben. Pro Level hast du 5 Leben auf Leicht und 3 auf Mittel und Schwer. P oder Esc pausiert, und im Vollbild wird das Spielfeld größer.",
          ],
        },
      ],
    },
    {
      heading: "So lenkt der Schläger den Ball",
      blocks: [
        {
          type: "p",
          text: "Der Ball prallt nicht einfach wie von einem Spiegel ab. Die Stelle, auf der er landet, bestimmt seine neue Richtung: Die **Mitte** schickt ihn fast gerade nach oben, und je weiter zu einem **Ende** hin, desto schräger fliegt er zu dieser Seite. Das ist die wichtigste Regel im Spiel, denn so zielst du.",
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
          alt: "Der Schläger mit fünf Pfeilen: gerade nach oben aus der Mitte, leicht schräg auf halbem Weg und steil schräg an beiden Enden.",
          caption:
            "Wo der Ball auf dem Schläger landet, bestimmt den Winkel: gerade hoch aus der Mitte, zu den Enden hin immer schräger.",
        },
        {
          type: "tip",
          text: "Lieber ganz in Ruhe zielen? Fang eine **Klebeschläger**-Kapsel: Der Ball bleibt beim Landen kleben, du schiebst zur gewünschten Stelle und tippst zum Starten.",
        },
      ],
    },
    {
      heading: "Steinarten",
      blocks: [
        {
          type: "table",
          head: ["Stein", "Treffer zum Knacken", "Gut zu wissen"],
          rows: [
            ["Farbstein", "1", "Der normale Stein."],
            ["Stahlstein", "2", "Bekommt nach dem ersten Treffer einen Riss."],
            ["Kristallstein", "3", "Der härteste Stein, den man knacken kann."],
            ["Münzstein (golden)", "1", "Lässt immer eine Kapsel fallen."],
            [
              "TNT",
              "1",
              "Sprengt die Steine drumherum. Anderes TNT in der Explosion geht auch hoch, als Kettenreaktion.",
            ],
            [
              "Körbchen",
              "2",
              "Knackst du es, kommt ein kleines Kätzchen frei. Manche Level wollen, dass du alle befreist.",
            ],
            ["Wandernder Stein", "Unterschiedlich", "Gleitet hin und her, also pass den Moment ab."],
            ["Mauer", "Bricht nie", "Ziel um sie herum."],
          ],
          caption:
            "Harte Steine zeigen bei jedem Treffer Risse, so siehst du, wie wenig noch fehlt.",
        },
        {
          type: "p",
          text: "Mauern musst du nicht knacken. Sie sind im Weg: Der Ball prallt von ihnen ab, sie schützen Lücken und ändern die Winkel, die du brauchst. Jedes 10. Level ist ein **Boss**: ein großes Steinwesen, das viele Treffer aushält, oben hin und her gleitet und dir fiese Kapseln entgegenwirft.",
        },
      ],
    },
    {
      heading: "Extras",
      blocks: [
        {
          type: "p",
          text: "Manche Steine lassen beim Zerbrechen eine Kapsel fallen, jeder Münzstein tut es. Fang die Kapsel mit dem Schläger, um ihre Kraft zu bekommen; verpasst du sie, fällt sie unten raus. Die meisten helfen dir, aber zwei sind schlecht: Weich ihnen aus.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 80,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
              { kind: "fire", x: 36, y: 58 },
              { kind: "shield", x: 78, y: 58 },
              { kind: "magnet", x: 120, y: 58 },
              { kind: "shrink", x: 162, y: 58 },
              { kind: "fast", x: 204, y: 58 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "Alle zehn Extra-Kapseln in zwei Reihen, jede mit eigener Farbe und eigenem Symbol; die letzten beiden in der unteren Reihe sind dunkelrot.",
          caption:
            "Von links nach rechts, obere Reihe: Breiter Schläger, Drei Bälle, Langsamer Ball, Klebeschläger und Laser; untere Reihe: Feuerball, Schild, Magnet und die zwei, denen du ausweichen solltest, Schrumpfen und Schneller Ball.",
        },
        {
          type: "table",
          head: ["Kapsel", "Was sie macht"],
          rows: [
            ["Breiter Schläger", "Macht den Schläger breiter."],
            ["Drei Bälle", "Gibt dir drei Bälle auf einmal."],
            ["Langsamer Ball", "Bremst den Ball."],
            [
              "Klebeschläger",
              "Der Ball bleibt beim Landen am Schläger kleben, so kannst du dich bewegen und zielen, bevor du ihn startest.",
            ],
            ["Laser", "Der Schläger schießt Laser auf die Steine darüber."],
            ["Feuerball", "Der Ball fliegt durch Steine hindurch, statt abzuprallen."],
            ["Schild", "Eine Linie unter dem Schläger, die einen Ball rettet."],
            ["Magnet", "Zieht fallende Kapseln zum Schläger."],
            ["Schrumpfen (schlecht)", "Macht den Schläger kleiner. Ausweichen!"],
            ["Schneller Ball (schlecht)", "Macht den Ball schneller. Ausweichen!"],
          ],
        },
      ],
    },
    {
      heading: "Punkte und Combos",
      blocks: [
        {
          type: "p",
          text: "Jeder Stein bringt Punkte, wenn er zerbricht. Knackst du mehrere hintereinander, ohne dass der Ball den Schläger berührt, baust du eine **Combo** auf: ab dem 4. Stein zählen sie **×2**, ab dem 7. **×3**, und es geht weiter bis **×5**. Sobald der Ball den Schläger berührt, fängt die Combo von vorn an.",
        },
        {
          type: "p",
          text: "Deine Punkte entscheiden über deine **Sterne**, von 1 bis 3. Lange Combos und übrige Leben am Ende heben sie an, also führt ein sauberes Level mit großen Combos zu drei Sternen.",
        },
      ],
    },
    {
      heading: "Leicht, Mittel, Schwer, Täglich und Wettlauf",
      blocks: [
        {
          type: "ul",
          items: [
            "**Leicht, Mittel und Schwer**: Jede Stufe hat endlos viele Level. Die ersten 5 sind handgebaut, danach entstehen neue Level, und Level 25 ist für alle dasselbe. Je weiter du kommst, desto schwerer wird es: mehr Reihen, härtere Steine und ein etwas schnellerer Ball.",
            "**Leben**: 5 pro Level auf Leicht, 3 auf Mittel und Schwer.",
            "**Levelkarte**: Spiel jedes erreichte Level noch mal, um mehr Sterne zu holen.",
            "**Täglich**: jeden Tag ein neues Level, für alle gleich.",
            "**Wettlauf**: Spiel gegen einen Freund (oder mit Schnelles Spiel gegen jemand Fremdes) auf denselben Leveln mit denselben Extras. Wer beim Zeitende die meisten Punkte hat, gewinnt.",
          ],
        },
        {
          type: "tip",
          text: "Neu im Spiel? Drück **Zeig's mir**. Hops zeigt dir, wo der Ball landet, wo du den Schläger zum Fangen hinstellst und welchen Stein er als Nächstes trifft.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist das Ziel bei Brick Breaker?",
      "Den Ball mit dem Schläger abprallen lassen und Steine knacken, ohne dass der Ball unten rausfällt. Jedes Level hat ein Ziel: Feld leer räumen, Kätzchen befreien, Münzen sammeln, den Boss besiegen oder eine Punktzahl erreichen.",
    ],
    [
      "Wie steuere ich den Schläger am Handy?",
      "Zieh irgendwo im Spiel oder schieb den Daumen im Streifen unter dem Spielfeld. So verdeckt dein Daumen nie den Ball. Zum Starten tippst du.",
    ],
    [
      "Muss ich die Mauern knacken?",
      "Nein. Mauern brechen nicht und zählen nicht. Ziel um sie herum oder nutz die Lücken dazwischen, um den Ball über die anderen Steine zu bringen.",
    ],
    [
      "Was passiert, wenn ich ein Extra verpasse?",
      "Es fällt unten raus und ist weg. Extras sind ein Bonus, also lässt du lieber eins fallen, als für die Jagd den Ball zu verlieren. Schrumpfen und Schneller Ball lässt du am besten absichtlich fallen.",
    ],
    [
      "Wie viele Level gibt es?",
      "Sie hören nie auf. Leicht, Mittel und Schwer beginnen mit 5 handgebauten Leveln, danach kommen immer neue, die nach und nach schwerer werden. Jedes 10. Level ist ein Boss, und jeden Tag gibt es ein neues Tageslevel.",
    ],
    [
      "Wie bekomme ich 3 Sterne?",
      "Mit mehr Punkten. Lange Combos und übrige Leben am Ende heben deine Punktzahl, also bring den Ball über die Steine, fang die guten Kapseln und lass den Ball nicht fallen. Über die Levelkarte kannst du jedes Level wiederholen.",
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
