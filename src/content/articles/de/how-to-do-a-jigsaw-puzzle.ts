import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-do-a-jigsaw-puzzle",
  slug: "puzzle-legen-anleitung",
  game: "jigsaw",
  title: "Puzzle legen: Anleitung für Anfänger",
  seoTitle: "Puzzle legen: Anleitung für Anfänger | GameLake",
  description:
    "Neu beim Puzzeln? Was ein Puzzle ist, mit wie vielen Teilen du anfängst, wie du sortierst und die Reihenfolge, mit der jedes Puzzle fertig wird.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um ein Puzzle zu legen, drehst du jedes Teil mit dem Bild nach oben, **suchst die Ecken und Randteile und baust den Rahmen**, dann **sortierst du den Rest nach Farben** und füllst das Bild Bereich für Bereich, angefangen mit den auffälligsten Stellen. Anfänger kommen am besten mit einem kleinen Puzzle, einer gut beleuchteten, ebenen Fläche und dem Bild auf der Schachtel (oder dem Bildschirm) in Reichweite zurecht.",
  sections: [
    {
      heading: "Was ist ein Puzzle?",
      blocks: [
        {
          type: "p",
          text: "Ein Puzzle ist ein Bild, das in kleine, ineinandergreifende Teile geschnitten ist, die du wieder zusammensetzt. Die meisten Teile verbinden sich mit ihren Nachbarn über runde **Nasen** (die herausstehenden Stücke) und **Löcher** (die Aussparungen, in die sie passen). Jedes Teil gehört an genau eine Stelle, das Puzzle ist also fertig, wenn das Bild wieder ganz ist.",
        },
        {
          type: "diagram",
          diagram: { kind: "jigsaw", layout: "kinds" },
          alt: "Drei Puzzleteile nebeneinander: ein Eckteil mit zwei geraden Seiten, ein Randteil mit einer geraden Seite und ein Mittelteil mit Nasen und Löchern auf allen vier Seiten. Die geraden Seiten sind hellgrün markiert.",
          caption:
            "Die drei Arten von Teilen. Gerade Seiten sind der erste Hinweis darauf, wohin ein Teil gehört.",
        },
        {
          type: "p",
          text: "Der englische Name „jigsaw puzzle“ kommt von den feinen Sägen, mit denen früher Holzpuzzles ausgesägt wurden; die ersten, um 1760 in London hergestellt, waren zerschnittene Landkarten für den Geografieunterricht. Heute sind die meisten aus bedrucktem Karton, und immer mehr werden am Bildschirm gespielt, wie die kostenlosen Online-Puzzles auf GameLake.",
        },
      ],
    },
    {
      heading: "Dein erstes Puzzle auswählen",
      blocks: [
        {
          type: "p",
          text: "Am meisten zählt die Zahl der Teile, aber sie ist nicht das Einzige, was ein Puzzle schwer macht. Ein klares Bild mit vielen verschiedenen Farben und Gegenständen ist viel leichter als eines mit großen Flächen aus einfarbigem Himmel, Meer oder Schnee, denn bei einfarbigen Flächen bleiben dir nur die Formen als Hinweis.",
        },
        {
          type: "ul",
          items: [
            "**Fang klein an.** Auf Papier ist ein Puzzle mit ein paar hundert Teilen ein angenehmes erstes Projekt; online sind ein Dutzend bis ein paar Dutzend Teile eine gute erste Runde.",
            "**Wähl ein buntes, volles Bild** mit klar erkennbaren Dingen: Tiere, Gebäude, Boote, Blumen.",
            "**Meide große einfarbige Flächen, Farbverläufe und Wiederholungsmuster**, bis du ein paar Puzzles hinter dir hast.",
            "**Steigere dich langsam.** Fühlt sich ein Puzzle leicht an, nimm beim nächsten ungefähr doppelt so viele Teile.",
          ],
        },
        {
          type: "p",
          text: "Die Modi auf GameLake folgen derselben Leiter. Jedes Bild ist eine breite, gezeichnete Szene, in ein Raster aus Teilen geschnitten:",
        },
        {
          type: "table",
          head: ["Modus", "Raster", "Teile", "Randteile", "Vorlage"],
          rows: [
            ["Leicht", "4 × 3", "12", "10", "An"],
            ["Tagespuzzle", "6 × 5", "30", "18", "Optional"],
            ["Mittel", "7 × 5", "35", "20", "Optional"],
            ["Schwer", "9 × 7", "63", "28", "Keine"],
          ],
          caption:
            "Randteile sind die vier Ecken plus die Ränder. Auf einem kleinen Brett sind die meisten Teile Randteile; auf einem großen die meisten Mittelteile.",
        },
      ],
    },
    {
      heading: "Bereite deinen Platz vor",
      blocks: [
        {
          type: "p",
          text: "Bei einem Puzzle auf dem Tisch spart ein bisschen Vorbereitung später viel Suchen:",
        },
        {
          type: "ul",
          items: [
            "**Eine ebene Fläche, größer als das fertige Puzzle,** mit Platz drumherum für sortierte Häufchen.",
            "**Gutes, gleichmäßiges Licht.** Schatten und Spiegelungen lassen ähnliche Farben gleich aussehen.",
            "**Der Schachteldeckel oder ein Bild**, das du siehst, ohne Teile verschieben zu müssen.",
            "**Ein paar Schalen, Teller oder Deckel**, um Farbgruppen getrennt zu halten.",
            "Muss das Puzzle vor dem Fertigwerden umziehen, kannst du es mit einem Brett oder einer Rollmatte darunter anheben, ohne dass es auseinanderfällt.",
          ],
        },
        {
          type: "p",
          text: "Am Handy oder Computer ist die Vorbereitung schon erledigt. Auf GameLake passt das Brett auf deinen Bildschirm, die losen Teile warten in einer Ablage, durch die du wischen kannst, und das Bild ist mit einem Tipp auf **Vorlage** da, die eine blasse Kopie direkt auf dem Brett zeigt.",
        },
      ],
    },
    {
      heading: "Schritt für Schritt: so legst du ein Puzzle",
      blocks: [
        {
          type: "ol",
          items: [
            "**Dreh jedes Teil mit dem Bild nach oben.** Was du nicht siehst, kannst du nicht sortieren. Am Bildschirm liegen die Teile schon richtig herum.",
            "**Such die Ecken.** Sie haben zwei gerade Seiten, und es gibt nur vier.",
            "**Sammle die Randteile** (eine gerade Seite) und setz sie zum Rahmen zusammen. Der Rahmen zeigt dir die Größe des Bildes und gibt jedem anderen Teil etwas zum Anschließen.",
            "**Sortier die Mittelteile nach Farben** in grobe Gruppen: Himmel, Wasser, Gras, bunte Details.",
            "**Füll zuerst die auffälligen Stellen:** Gesichter, Schrift, kräftige Umrisse und leuchtende Farben, mit dem Bild als Landkarte.",
            "**Bau an dem weiter, was schon liegt.** Eine Lücke mit Nachbarn auf zwei oder drei Seiten ist viel leichter zu füllen als ein freier Raum.",
            "**Heb dir einfarbige Flächen bis zum Schluss auf** und sortier diese Teile nach Form: Zähl die Nasen und Löcher an jeder Seite.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "jigsaw",
            layout: "board",
            cols: 7,
            rows: 5,
            placed: "frame",
            highlight: [8, 12],
          },
          alt: "Ein Puzzlebrett mit 7 mal 5 Teilen, der ganze Rahmen aus 20 Randteilen liegt, oben Himmel, an den Seiten Wasser und unten Gras. Die 15 mittleren Plätze sind leer, und die zwei inneren Ecken oben sind hellgrün umrandet.",
          caption:
            "Ein Brett in Mittel-Größe mit fertigem Rahmen. Die umrandeten Lücken in den inneren Ecken berühren zwei gelegte Teile, deshalb sind sie die leichtesten nächsten Teile.",
        },
        {
          type: "tip",
          text: "Zwei lose Teile, die offensichtlich zusammengehören, kannst du verbinden, bevor du weißt, wohin sie gehören. Auf GameLake legst du eins neben seinen Partner, dann rasten sie ein und bewegen sich gemeinsam.",
        },
      ],
    },
    {
      heading: "Wenn du feststeckst",
      blocks: [
        {
          type: "ul",
          items: [
            "**Wechsle die Methode.** Hast du das Teil für eine Lücke gesucht, nimm stattdessen ein Teil und such seine Lücke.",
            "**Achte auf die Form, nicht nur auf die Farbe.** Eine Lücke mit Löchern auf beiden Seiten braucht ein Teil mit Nasen auf genau diesen Seiten.",
            "**Mach eine kurze Pause.** Mit frischen Augen zurückzukommen, reicht oft schon.",
            "**Nutz das Bild.** Schalte auf GameLake die Vorlage ein (in Leicht ist sie immer an), tippe auf **Ränder**, um nur Teile mit gerader Kante zu sehen, oder auf **Zeig's mir**, damit Hops ein Teil markiert und zeigt, wohin es gehört.",
          ],
        },
        {
          type: "p",
          text: "Sitzen die Grundlagen, ist der nächste Schritt Tempo. [Puzzle schneller legen](/de/ratgeber/puzzle-schneller-legen/) hat zehn Tipps dafür, und auf GameLake bringt ein schnelles Ende ohne Zeig's mir drei Sterne: etwa 6 Sekunden pro Teil auf Leicht, 7 auf Mittel und beim Tagespuzzle und 8 auf Schwer.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist ein Puzzle?",
      "Ein Bild, das in viele ineinandergreifende Teile geschnitten ist, die du wieder zusammensetzt. Die Teile verbinden sich mit runden Nasen, die in passende Löcher der Nachbarteile greifen.",
    ],
    [
      "Was ist der erste Schritt beim Puzzeln?",
      "Dreh alle Teile mit dem Bild nach oben, such dann die vier Ecken und die Teile mit gerader Kante und bau den Rahmen.",
    ],
    [
      "Mit wie vielen Teilen sollte ein Anfänger anfangen?",
      "Mit so vielen, dass du in ein oder zwei Sitzungen fertig wirst: ein paar hundert Teile auf Papier oder 12 bis 35 Teile online. Ein buntes, volles Bild macht jede Größe leichter.",
    ],
    [
      "Warum heißen Puzzles auf Englisch jigsaws?",
      "Nach den feinen Sägen, mit denen Holzpuzzles ausgesägt wurden. Die frühesten, um 1760, waren Landkarten, die auf Holz geklebt und entlang der Grenzen zersägt wurden.",
    ],
    [
      "Muss man bei GameLake Puzzleteile drehen?",
      "Nein. Jedes Teil liegt schon richtig herum, du musst nur herausfinden, wohin es gehört.",
    ],
  ],
  related: [
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
