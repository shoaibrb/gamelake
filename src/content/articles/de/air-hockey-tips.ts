import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "air-hockey-tips",
  slug: "airhockey-tipps",
  game: "airhockey",
  title: "Airhockey Tipps: So gewinnst du mehr Spiele",
  seoTitle: "Airhockey Tipps und Taktik: So gewinnst du | GameLake",
  description:
    "Airhockey-Tipps zum Gewinnen: richtig verteidigen, den Puck vor dem Schuss kontrollieren, auf die offene Seite zielen, über Bande den Torwart schlagen.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Um beim Airhockey zu gewinnen, **verteidigst du zuerst**: Halte deinen Schläger auf der Linie zwischen Puck und Mitte deines Tors, ein kleines Stück davor. Dann **kontrollierst du den Puck, bevor du schießt**, und zielst auf die Seite des Tors, die dein Gegner nicht deckt, oder **spielst über eine Seitenbande**, wenn er die Mitte blockiert. Schießen, dann sofort zurück auf deinen Verteidigungsplatz.",
  sections: [
    {
      heading: "1. Verteidige vom richtigen Platz aus",
      blocks: [
        {
          type: "p",
          text: "Die meisten Tore beim Airhockey unter Freunden fallen, weil ein Schläger falsch steht, nicht wegen eines unhaltbaren Schusses. Gute Spieler verbringen den Großteil des Spiels an einem Ort: **auf der Linie von der Mitte ihres Tors zum Puck**, etwa ein bis zwei Schlägerbreiten vor dem Tor. Von dort trifft ein gerader Schuss deinen Schläger, und gegen einen Bandenschuss musst du nur ein wenig zur Seite rutschen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [276, 688],
            hop: [400, 214],
            puck: [372, 270],
            guardLine: true,
            spots: [[276, 688]],
            window: [160, 800],
            maxWidth: 320,
          },
          alt: "Hops will gleich von rechts schießen. Eine gestrichelte Linie führt von der Mitte deines Tors zur Perle, und dein limettengrüner Schläger wartet auf dieser Linie, etwas vor deinem Tor.",
          caption:
            "Bewegt sich der Puck, rutschst du mit, damit du auf der Linie zwischen ihm und der Mitte deines Tors bleibst.",
        },
        {
          type: "ul",
          items: [
            "**Beweg dich mit dem Puck.** Wandert er nach links, rutsch nach links; die Linie wandert mit.",
            "**Stell dich nicht auf die Torlinie.** Zu tief, und dir bleibt keine Zeit zu reagieren; zu weit vorn, und ein Bandenschuss rutscht hinter dich.",
            "**Blocken statt schlagen, wenn ein schneller Schuss kommt.** Ein ruhiger Schläger an der richtigen Stelle hält mehr Schüsse als ein wilder Hieb.",
          ],
        },
      ],
    },
    {
      heading: "2. Kontrollier den Puck, dann schieß",
      blocks: [
        {
          type: "p",
          text: "Jeden Puck sofort zu schlagen, sobald er bei dir ist, fühlt sich nach viel Action an, bringt aber selten Tore. Ein Puck, der schnell von deinem Schläger zurückprallt, fliegt dorthin, wohin der Abpraller ihn schickt. Lass ihn stattdessen **auf deiner Seite langsamer werden**, stell dich hinter ihn und schieß gezielt. Nach den offiziellen Regeln hast du sieben Sekunden, um ihn zurückzuschicken, das ist reichlich Zeit.",
        },
        {
          type: "p",
          text: "Zum Ausrichten bringst du deinen Schläger auf die Seite des Pucks, die von deinem Ziel wegzeigt, und schlägst dann durch den Puck hindurch aufs Ziel zu. Der Puck übernimmt Tempo und Richtung deines Schlägers, ein gerader, schneller Schlag ergibt also einen geraden, schnellen Schuss.",
        },
      ],
    },
    {
      heading: "3. Ziel auf die offene Seite des Tors",
      blocks: [
        {
          type: "p",
          text: "Dein Gegner kann nicht das ganze Tor abdecken. Schau, wo sein Schläger steht, und schieß **an der Seite vorbei, auf der er nicht ist**. Ein gerader Schuss ist der schnellste Weg ins Tor und deshalb die beste Wahl, wann immer der Weg frei ist.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [168, 640],
            hop: [318, 112],
            puck: [184, 570],
            shot: { aim: [205, 0], speed: 1300 },
            window: [0, 700],
            maxWidth: 320,
          },
          alt: "Hops bewacht die rechte Seite seines Tors. Eine limettengrüne gepunktete Linie führt gerade von der Perle auf deiner Seite in den linken Teil von Hops' Tor.",
          caption:
            "Mit der Physik des Spiels nachgezeichnet: Hops steht rechts, also geht ein gerader Schuss auf die linke Seite rein.",
        },
      ],
    },
    {
      heading: "4. Spiel über Bande, wenn die Mitte zu ist",
      blocks: [
        {
          type: "p",
          text: "Sitzt dein Gegner direkt vor seinem Tor, lass den Puck stattdessen von einer **Seitenbande** abprallen. Er kommt dann schräg und von der Seite aufs Tor zu, und das ist viel schwerer zu blocken als ein Schuss gerade durch die Mitte.",
        },
        {
          type: "p",
          text: "So zielst du: Stell dir das Tor **gespiegelt auf der anderen Seite der Bande** vor, wie in einem Spiegel. Ziel auf dieses Spiegeltor, und der Puck prallt von der Bande ins echte Tor. (Am echten Tisch dämpft die Bande den Abpraller etwas, also ziel ein kleines Stück hinter die Mitte des Spiegeltors.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [232, 640],
            hop: [250, 116],
            puck: [250, 560],
            shot: { aim: [706, 0], speed: 1300 },
            mirror: "right",
            window: [-30, 700],
            maxWidth: 420,
          },
          alt: "Hops blockiert die Mitte seines Tors. Eine gestrichelte cremefarbene Linie führt von der Perle zu einer Kopie des Tors hinter der rechten Bande. Der gepunktete limettengrüne Weg der Perle trifft die rechte Bande auf halber Höhe des Tischs und prallt an Hops' pinkem Schläger vorbei in sein echtes Tor.",
          caption:
            "Ziel auf das Spiegelbild des Tors hinter der Bande: Der Abpraller bringt den Puck ins echte Tor (mit der Physik des Spiels nachgezeichnet).",
        },
        {
          type: "tip",
          text: "Bandenschüsse sind langsamer als gerade Schüsse, weil der Puck einen längeren Weg hat, ein guter Torwart kann sie also lesen. Misch beides: Ein paar Bandenschüsse ziehen deinen Gegner zur Seite, und dann ist der gerade Schuss frei.",
        },
      ],
    },
    {
      heading: "5. Spiel den Puck mit Effet um die Kurve",
      blocks: [
        {
          type: "p",
          text: "Am echten Tisch biegt ein drehender Puck kaum ab, aber beim [Airhockey auf GameLake](/de/spiele/airhockey/) ist Effet eine Waffe. **Wisch beim Schlag zur Seite**, dann bringt diese Bewegung die Perle zum Drehen, und sie fliegt eine Kurve. Ein Schuss, der auf den Schläger des Gegners zufliegt, kann so um ihn herum ins Tor ziehen.",
        },
        {
          type: "ul",
          items: [
            "**Schieß von näher dran.** Der Effet lässt nach, während die Perle unterwegs ist, also ist die Kurve direkt nach dem Schlag am stärksten.",
            "**Banden nehmen den Effet weg.** Ein Bandenschuss prallt gerade ab; nach der Bande behält er seine Kurve nicht.",
            "**Wisch quer, nicht nur nach vorn.** Je seitlicher sich dein Schläger im Moment des Schlags bewegt, desto mehr Effet bekommst du.",
            "**Misch es unter.** Ein Torwart, der zwei gerade Schüsse gesehen hat, lehnt sich in die falsche Richtung, wenn der dritte eine Kurve fliegt.",
          ],
        },
      ],
    },
    {
      heading: "6. Heb dir Powerschüsse für eine freie Ecke auf",
      blocks: [
        {
          type: "p",
          text: "Triffst du die Perle richtig hart, wird sie zum **Powerschuss**: Sie leuchtet bernsteinfarben, zieht eine Spur hinter sich her, und ihr Tempo erscheint in km/h, während die Anzeige an der rechten Bande zeigt, wie hart du getroffen hast. Powerschüsse sind sehr schwer zu halten, haben aber einen Haken: Trifft einer den Schläger des Gegners, kommt er genauso schnell zu dir zurück.",
        },
        {
          type: "ul",
          items: [
            "**Schieß hart, wenn der Weg frei ist**, auf die Torseite, die der Gegner nicht deckt.",
            "**Schieß kontrolliert, wenn er im Weg steht.** Eine weichere Bande oder Kurve ist besser als eine Rakete in seinen Schläger.",
            "**Geh nach einem harten Schlag zurück.** Je schneller der Schuss, desto schneller ist ein Abpraller an deinem Tor.",
          ],
        },
        {
          type: "tip",
          text: "Um zu lernen, wie hart ein Schwung sein muss, schau beim Schlagen auf die Tempoanzeige an der rechten Bande: Ist sie fast voll, leuchtet die Perle als Powerschuss auf.",
        },
      ],
    },
    {
      heading: "7. Geh nicht zu weit nach vorn",
      blocks: [
        {
          type: "p",
          text: "Nach deinem Schuss kann der Puck sofort zurückkommen. Am häufigsten kassierst du ein Tor, wenn du deinem Schuss nach vorn folgst und dein Tor leer lässt. **Schieß und rutsch sofort zurück** auf deinen Verteidigungsplatz, bevor der Puck zurückkommt.",
        },
        {
          type: "p",
          text: "Schieb den Puck außerdem nie von vorn Richtung eigenes Tor. Kommt er hinter deinen Schläger, geh erst um ihn herum. Viele Eigentore passieren, wenn jemand einen Puck wegschaufeln will, der zwischen ihm und seinem Tor liegt.",
        },
      ],
    },
    {
      heading: "8. Übe gegen Hops",
      blocks: [
        {
          type: "p",
          text: "[Airhockey auf GameLake](/de/spiele/airhockey/) ist ein guter Ort, um diese Gewohnheiten zu üben. Hops spielt auf jedem Level anders:",
        },
        {
          type: "table",
          head: ["Level", "Wie Hops spielt", "Was ihn schlägt"],
          rows: [
            [
              "Leicht",
              "Langsam, einen Tick zu spät, und Bandenschüsse kann er nicht lesen",
              "Ruhige Schüsse auf die offene Seite; jeder Bandenschuss",
            ],
            [
              "Mittel",
              "Schneller, liest einen Abpraller, zielt besser",
              "Kontrollierte Schüsse und gut gezielte Bandenschüsse",
            ],
            [
              "Schwer",
              "Schnell, liest Bandenschüsse und spielt sie selbst",
              "Erst gute Verteidigung, dann eine Mischung aus geraden Schüssen und Bandenschüssen",
            ],
          ],
          caption:
            "So spielt Hops, die Schildkröte, auf jedem Level von Airhockey auf GameLake.",
        },
        {
          type: "p",
          text: "Schalte **Zeig's mir** ein, und Hops zeigt dir beim Spielen, wo du stehen sollst und welchen Schuss du nehmen solltest, gerade oder über Bande, mit einer gepunkteten Linie für die Perle und einem Satz, der erklärt, warum. Solange er erklärt, wird das Spiel etwas langsamer, und Matches mit Hilfe sind Training und zählen nicht für deine Bilanz.",
        },
        {
          type: "p",
          text: "Wenn du eine andere Herausforderung willst, probier den **Party**-Modus, in dem Extra-Marken auf dem Tisch dir eine zweite Perle, ein breiteres Tor zum Zielen oder einen Schild für dein eigenes geben, oder wähl **Online**, um in Echtzeit gegen eine andere Person zu spielen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie beim Airhockey?",
      "Erst verteidigen, dann kontrolliert schießen. Halte deinen Schläger auf der Linie zwischen Puck und Mitte deines Tors, lass den Puck auf deiner Seite langsamer werden und schieß dann auf die Seite des Tors, die dein Gegner nicht deckt, oder spiel über Bande.",
    ],
    [
      "Wie spielt man beim Airhockey über Bande?",
      "Schieß den Puck gegen eine Seitenbande, sodass er ins Tor abprallt. Zum Zielen stellst du dir das Tor gespiegelt hinter der Bande vor und zielst auf dieses Spiegelbild; der Abpraller bringt den Puck ins echte Tor.",
    ],
    [
      "Wo sollte ich meinen Schläger beim Verteidigen halten?",
      "Auf der Linie von der Mitte deines Tors zum Puck, ein kleines Stück vor dem Tor. Beweg dich mit dem Puck, damit du auf dieser Linie bleibst.",
    ],
    [
      "Wie schießt man den Puck härter?",
      "Schlag durch ihn hindurch. Der Puck übernimmt das Tempo deines Schlägers, eine schnelle, gerade Bewegung durch die Mitte des Pucks ergibt also einen schnellen Schuss, während eine sanfte Berührung ihn nur anschubst.",
    ],
    [
      "Warum schieße ich ständig Eigentore?",
      "Meistens, weil der Puck hinter deinen Schläger gekommen ist und du ihn von vorn geschoben hast. Liegt der Puck zwischen dir und deinem Tor, geh um ihn herum, bevor du schießt.",
    ],
    [
      "Wie spielt man beim Airhockey eine Kurve?",
      "Beweg den Schläger beim Schlag zur Seite. Im Spiel auf GameLake gibt das der Perle Effet, und sie fliegt eine Kurve. Der Effet lässt mit der Strecke nach, und eine Bande nimmt fast alles davon weg, also klappen Kurvenschüsse aus der Nähe am besten.",
    ],
    [
      "Was ist ein Powerschuss?",
      "Ein Schlag nahe am Höchsttempo. Die Perle leuchtet bernsteinfarben, zieht eine Spur hinter sich her und zeigt ihr Tempo in km/h. Er ist sehr schwer zu halten, prallt aber genauso schnell zurück, wenn er einen Schläger trifft, also heb ihn dir für eine freie Ecke auf.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-history",
    "brick-breaker-tips",
    "mini-golf-tips",
  ],
};

export default article;
