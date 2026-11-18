import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mahjong-solitaire",
  slug: "mahjong-regeln",
  game: "mahjong",
  title: "Mahjong Regeln: So spielst du Mahjong Solitaire",
  seoTitle: "Mahjong Regeln: Steine, Paare und Anleitung | GameLake",
  description:
    "Mahjong Solitaire Regeln: Paare freier Steine finden, bis das Feld leer ist. Wann ein Stein frei ist, welche Steine passen und der Unterschied zu Mahjong.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mahjong Solitaire ist ein Paare-Spiel für eine Person: Du räumst ein gestapeltes Spielfeld ab, indem du **Paare gleicher Steine** entfernst. Nehmen darfst du nur **freie** Steine, also solche, auf denen **nichts liegt** und deren **linke oder rechte Seite frei** ist. Jede Blume passt zu jeder Blume und jede Jahreszeit zu jeder Jahreszeit. Es nutzt Mahjong-Steine, hat aber nichts mit den Regeln des Mahjong für vier Spieler zu tun.",
  sections: [
    {
      heading: "Mahjong Solitaire ist nicht Mahjong",
      blocks: [
        {
          type: "p",
          text: "Die Namen sorgen für viel Verwirrung. **Mahjong** ist ein Spiel für vier Personen, das im 19. Jahrhundert in China entstand: Du ziehst und wirfst Steine ab, um eine Gewinnhand zu bilden, ein bisschen wie beim Kartenspiel Rommé. **Mahjong Solitaire** leiht sich nur die Steine. Du spielst allein, es gibt keine Hände, und das ganze Spiel besteht darin, Paare zu entdecken.",
        },
        {
          type: "p",
          text: "Es ist auch viel jünger. Die erste Version war ein Computerspiel namens Mah-Jongg, das Brodie Lockard 1981 für das PLATO-System schrieb, und berühmt wurde es als Shanghai, das Activision 1986 herausbrachte. Heute heißt es oft einfach Mahjong, auch auf GameLake, wo das Spiel unter Mahjong läuft.",
        },
      ],
    },
    {
      heading: "Die Regeln",
      blocks: [
        {
          type: "ol",
          items: [
            "Die Steine liegen zu Beginn in einem Muster aus mehreren Schichten.",
            "Wähle **zwei gleiche Steine**, die beide **frei** sind. Sie verlassen das Spielfeld.",
            "Bilde weiter Paare, bis das Spielfeld leer ist. Dann hast du gewonnen.",
            "Gibt es kein freies Paar mehr, steckst du fest. In den strengsten Versionen ist dann Schluss; viele, auch GameLake, lassen dich die übrigen Steine **mischen**.",
          ],
        },
        {
          type: "p",
          text: "Es gibt kein Zeitlimit und keine Reihenfolge, an die du dich halten musst. Die einzige Regel, die du wirklich lernen musst, ist also, wann ein Stein frei ist.",
        },
      ],
    },
    {
      heading: "Wann ist ein Stein frei?",
      blocks: [
        {
          type: "p",
          text: "Ein Stein ist frei, wenn beides zutrifft:",
        },
        {
          type: "ul",
          items: [
            "**Auf ihm liegt nichts**, auch nicht teilweise.",
            "**Seine linke oder seine rechte Seite ist frei**: Auf mindestens einer dieser beiden Seiten berührt ihn kein Stein. Steine über und unter ihm im Bild zählen nicht.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 P2 K3 L4 P5", "F3 L6 G1 K7 F1"],
              [". . S1 . .", ". . . . ."],
            ],
            pick: ["0,1,0", "4,1,0"],
          },
          alt: "Zwei Reihen mit je fünf Steinen, auf der Mitte der oberen Reihe liegt ein weiterer Stein, eine Frühlings-Jahreszeit. Die Steine an den Enden jeder Reihe und der Stein obendrauf sind hell; die mittleren Steine sind abgedunkelt. Die zwei Blumensteine an den Enden der unteren Reihe sind hellgrün umrandet.",
          caption:
            "Helle Steine sind frei: die Enden der Reihen und der Stein obendrauf. Die zwei Blumen an den Enden der unteren Reihe bilden ein Paar, obwohl es verschiedene Blumen sind.",
        },
        {
          type: "p",
          text: "Im Bild ist die Bambus-3 in der Mitte der oberen Reihe doppelt blockiert: Ein Stein liegt auf ihr, und beide Seiten sind belegt. Die Steine daneben, etwa die Kreis-2, sind nur von ihren Nachbarn blockiert: Nimm die Zeichen-1 am Ende der Reihe weg, und die Kreis-2 wird frei.",
        },
        {
          type: "tip",
          text: "Auf der Stufe Leicht auf GameLake werden blockierte Steine genau so abgedunkelt, du siehst also auf einen Blick, was spielbar ist. Auf Mittel und Schwer musst du das selbst erkennen.",
        },
      ],
    },
    {
      heading: "Welche Steine passen zusammen?",
      blocks: [
        {
          type: "p",
          text: "Die meisten Steine passen nur zu einem **genauen Zwilling**: gleiches Bild, gleiche Zahl. Die Ausnahmen sind die Bonussteine: Die **vier Blumen passen alle zueinander**, und die **vier Jahreszeiten** ebenso.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              [
                "L1 L2 L3 L4 L5 L6 L7 L8 L9",
                "P1 P2 P3 P4 P5 P6 P7 P8 P9",
                "K1 K2 K3 K4 K5 K6 K7 K8 K9",
                "WN WE WS WW G1 G2 G3 . .",
                "F1 F2 F3 F4 S1 S2 S3 S4 .",
              ],
            ],
            dim: false,
          },
          alt: "Jede Art von Mahjong-Stein auf GameLake: Zeichen 1 bis 9, Kreise 1 bis 9, Bambus 1 bis 9, vier Winde, drei Drachen (rot, grün, weiß), vier Blumen und vier Jahreszeiten.",
          caption:
            "Die Steine auf GameLake, gemalt wie blau-weißes Porzellan: drei Farben zu je neun (Zeichen, Kreise, Bambus), vier Winde, drei Drachen, vier Blumen und vier Jahreszeiten.",
        },
        {
          type: "table",
          head: ["Gruppe", "Klassisches Set", "GameLake", "Passt zu"],
          rows: [
            [
              "Farben",
              "Kreise, Bambus, Zeichen, 1–9",
              "Zeichen, Kreise, Bambus, 1–9, mit einer kleinen Zahl in der Ecke",
              "Gleicher Farbe und Zahl",
            ],
            [
              "Winde",
              "Osten, Süden, Westen, Norden",
              "Die vier Winde",
              "Gleichem Wind",
            ],
            ["Drachen", "Rot, Grün, Weiß", "Rotes 中, grünes 發, weißer Rahmen", "Gleichem Drachen"],
            ["Blumen", "Vier Blumen", "Vier Blumen", "Jeder Blume"],
            ["Jahreszeiten", "Vier Jahreszeiten", "Vier Jahreszeiten", "Jeder Jahreszeit"],
          ],
          caption:
            "Ein volles Set hat 144 Steine: je vier von jedem Farben-, Wind- und Drachenstein, dazu je einen jeder Blume und Jahreszeit.",
        },
      ],
    },
    {
      heading: "Spielfelder und Stufen",
      blocks: [
        {
          type: "p",
          text: "Das klassische Spielfeld ist die **Schildkröte**: alle 144 Steine in einer breiten Form, mehrere Schichten hoch. GameLake nutzt höhere, schmalere Pyramiden, die auf einen Handybildschirm passen:",
        },
        {
          type: "table",
          head: ["Stufe", "Steine", "Schichten", "Hilfe"],
          rows: [
            ["Leicht", "72", "2", "Blockierte Steine abgedunkelt"],
            ["Mittel (und Täglich)", "108", "3", "Kein Abdunkeln"],
            ["Schwer", "144", "3", "Kein Abdunkeln"],
          ],
        },
        {
          type: "p",
          text: "Schwer nutzt das volle Set, jeder Stein hat also genau drei Zwillinge irgendwo. Leicht und Mittel nutzen einen Teil des Sets, manche Steine kommen also nur zweimal vor. Jedes Spielfeld auf GameLake entsteht, indem eine Partie rückwärts gespielt wird, es lässt sich also immer abräumen.",
        },
      ],
    },
    {
      heading: "Dein erstes Spielfeld",
      blocks: [
        {
          type: "p",
          text: "Fang auf Leicht an, wo das Abdunkeln dir zeigt, was frei ist. Schau dir vor jedem Paar **alle** freien Steine an, statt den ersten Treffer zu nehmen, den du siehst, und bevorzuge Steine, die oben auf einem Stapel oder am Ende einer langen Reihe liegen: Sie geben die meisten neuen Steine frei. Sind drei oder vier gleiche Steine gleichzeitig frei, halte kurz inne und wähle die zwei, die am meisten öffnen.",
        },
        {
          type: "p",
          text: "Sieht das Spielfeld festgefahren aus, prüf nochmal die oberste Schicht und die Enden jeder Reihe. Oft versteckt sich ein Paar direkt vor deinen Augen, und das Spiel sagt dir, wenn es wirklich keins mehr gibt.",
        },
      ],
    },
    {
      heading: "Mischen, Zurück, Zeig's mir und Punkte",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mischen** verteilt die übrigen Steine neu, und zwar so, dass sich das Spielfeld immer noch abräumen lässt. Nutz es, wenn keine Paare mehr übrig sind; es kostet 50 Punkte und das Ergebnis mit drei Sternen.",
            "**Zurück** nimmt dein letztes Paar zurück (bis zu 40 hintereinander), für 10 Punkte.",
            "Bei **Zeig's mir** markiert Hops ein Paar und erklärt, warum es gut ist, nachdem er kurz geprüft hat, dass das Spielfeld danach nicht festsitzt.",
            "**Kombos:** Jedes Paar bringt 10 Punkte, und Paare innerhalb von vier Sekunden nacheinander vervielfachen das, bis zum Fünffachen.",
          ],
        },
        {
          type: "p",
          text: "Bereit, Spielfelder schneller und ohne Mischen abzuräumen? Lies die [Mahjong Strategie](/de/ratgeber/mahjong-strategie/). Du magst Paare- und Sortierrätsel? [Water Sort Tipps](/de/ratgeber/water-sort-tipps/) und [Minesweeper Tricks](/de/ratgeber/minesweeper-tricks/) sind gute nächste Stationen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie lauten die Regeln von Mahjong Solitaire?",
      "Räum alle Steine ab, indem du Paare gleicher freier Steine bildest. Ein Stein ist frei, wenn nichts auf ihm liegt und seine linke oder rechte Seite frei ist. Blumen passen zu jeder Blume und Jahreszeiten zu jeder Jahreszeit.",
    ],
    [
      "Ist Mahjong Solitaire dasselbe wie Mahjong?",
      "Nein. Mahjong ist ein Spiel für vier Personen, bei dem man Steine zieht und abwirft, um eine Hand zu bilden. Mahjong Solitaire ist ein Paare-Rätsel für eine Person, das nur dieselben Steine nutzt.",
    ],
    [
      "Warum kann ich bei Mahjong einen Stein nicht auswählen?",
      "Er ist nicht frei. Entweder liegt ein anderer Stein auf ihm, oder seine linke und rechte Seite werden beide von Steinen berührt. Räum zuerst einen davon ab.",
    ],
    [
      "Müssen Blumen und Jahreszeiten genau zueinander passen?",
      "Nein. Jede Blume passt zu jeder anderen Blume, und jede Jahreszeit passt zu jeder anderen Jahreszeit.",
    ],
    [
      "Lässt sich jede Mahjong-Partie gewinnen?",
      "Bei zufälliger Verteilung nicht: Manche Spielfelder lassen sich nicht abräumen. Jedes Spielfeld auf GameLake ist so gebaut, dass es sich abräumen lässt, und Mischen ändert daran nichts.",
    ],
  ],
  related: [
    "mahjong-solitaire-strategy",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
