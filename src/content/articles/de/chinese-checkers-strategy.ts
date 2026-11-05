import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "chinese-checkers-strategy",
  slug: "sternhalma-strategie",
  game: "chinesecheckers",
  title: "Sternhalma Strategie: 7 Tipps zum Gewinnen",
  seoTitle: "Sternhalma Strategie: 7 Tipps zum Gewinnen | GameLake",
  description:
    "Öfter Sternhalma gewinnen: Leitern für lange Sprungketten bauen, als Gruppe ziehen, keine Nachzügler lassen und das Ziel von der Spitze her füllen.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Die wichtigste Idee bei Sternhalma ist die **Leiter**: Murmeln mit je einem Loch Abstand in einer Reihe erlauben **lange Sprungketten** quer über das Brett in einem einzigen Zug. Zieh deine Murmeln **als Gruppe**, damit sie einander immer neue Leitern bauen, lass keinen **Nachzügler** zurück, nutze **fremde Murmeln als Trittsteine** und füll dein Zieldreieck **von der hinteren Spitze her**, damit die letzten Murmeln noch Platz haben.",
  sections: [
    {
      heading: "1. Leitern bauen",
      blocks: [
        {
          type: "p",
          text: "Eine Leiter ist eine Reihe von Murmeln mit **je einem freien Loch dazwischen**. Eine Murmel am einen Ende kann über jede Sprosse springen und gewinnt pro Sprung zwei Reihen. Eine Leiter mit vier Sprossen bringt eine Murmel in einem Zug acht Reihen weit, ein Schritt nur eine.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [{ camp: 3, color: 1 }],
            marbles: ["-2,5:0", "-2,4:0", "-2,2:0", "-2,0:0", "-2,-2:0", "-4,5:0", "-3,5:0", "-1,5:0", "-4,6:0", "-3,6:0"],
            path: ["-2,5", "-2,3", "-2,1", "-2,-1", "-2,-3"],
          },
          alt: "Das Sternbrett. Rosa Murmeln liegen mit je einem Loch Abstand in einer geraden Linie durch die Mitte. Eine rosa Murmel unten springt viermal über sie hinweg; eine gestrichelte Linie endet oben in einem hellgrünen Ring.",
          caption: "Vier Sprossen, vier Sprünge: Eine Murmel überquert in einem Zug fast das ganze Brett.",
        },
      ],
    },
    {
      heading: "2. Als Gruppe ziehen",
      blocks: [
        {
          type: "p",
          text: "Murmeln, die zusammen reisen, bauen einander immer wieder Leitern. Ein guter Rhythmus: die **hinterste** Murmel über die anderen nach vorn springen lassen und sie dann als Sprosse für die nächste nutzen. Eine einzelne Murmel weit vorn hat niemanden zum Überspringen.",
        },
      ],
    },
    {
      heading: "3. Keine Nachzügler",
      blocks: [
        {
          type: "p",
          text: "Die häufigste Art, ein knappes Spiel zu verlieren: neun Murmeln im Ziel und eine weit hinten, die sich Schritt für Schritt vorkämpft, ohne etwas zum Überspringen. Hol deine letzten Murmeln früh nach, solange die anderen ihnen noch helfen können.",
        },
      ],
    },
    {
      heading: "4. Fremde Murmeln nutzen",
      blocks: [
        {
          type: "p",
          text: "Jede Farbe darf übersprungen werden. Gegner, die in die andere Richtung ziehen, hinterlassen in der Mitte oft perfekte Sprossen. Such vor jedem Zug nach Ketten, die auch ihre Murmeln nutzen.",
        },
      ],
    },
    {
      heading: "5. Keine Leitern für den Gegner bauen",
      blocks: [
        {
          type: "p",
          text: "Deine Sprossen funktionieren für alle. Im Spiel zu zweit kann eine Leiter in die falsche Richtung deinen Gegner übers Brett schicken. Wenn ein Zug dir wenig und ihm viel hilft, wähle einen anderen.",
        },
      ],
    },
    {
      heading: "6. Raus aus dem Startdreieck",
      blocks: [
        {
          type: "p",
          text: "Nach der modernen Regel gilt ein Ziel als gefüllt, wenn alle Löcher besetzt sind und mindestens eine Murmel dem Besitzer gehört. Murmeln, die du zu Hause lässt, können also **einem Gegner beim Gewinnen helfen**. Räum dein Startdreieck früh.",
        },
      ],
    },
    {
      heading: "7. Das Ziel von der Spitze her füllen",
      blocks: [
        {
          type: "p",
          text: "Schick deine ersten Murmeln in die **hintere Spitze** des Zieldreiecks. Füllst du zuerst die vordere Reihe, müssen sich die anderen vorbeidrängeln, und die letzten Züge werden langsame Einzelschritte.",
        },
        {
          type: "p",
          text: "Probier alles gegen Hops aus, beim [Sternhalma auf GameLake](/de/spiele/sternhalma/). **Zeig's mir** zeigt einen guten Zug und wie viele Reihen er bringt. Neu im Spiel? Fang mit den [Sternhalma Regeln](/de/ratgeber/sternhalma-regeln/) an.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie bei Sternhalma?",
      "Leitern bauen (Murmeln mit je einem Loch Abstand in einer Reihe) für lange Sprungketten, als Gruppe ziehen und keine Murmel weit zurücklassen.",
    ],
    [
      "Wie kommt man bei Sternhalma schneller voran?",
      "Mit Sprungketten. Jeder Sprung bringt zwei Reihen, und eine Kette kann viele Sprünge in einem Zug enthalten.",
    ],
    [
      "Sollte man andere Spieler blockieren?",
      "Selten. Nach der modernen Regel halten Murmeln im fremden Ziel den Gegner nicht auf, und übersprungene Murmeln werden nie geschlagen.",
    ],
    [
      "Wie füllt man das Zieldreieck schnell?",
      "Die ersten Murmeln in die hintere Spitze, damit die späteren direkt in die restlichen Löcher springen können.",
    ],
  ],
  related: ["how-to-play-chinese-checkers", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
