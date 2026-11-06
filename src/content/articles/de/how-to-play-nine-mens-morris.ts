import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-nine-mens-morris",
  slug: "muehle-spielregeln",
  game: "morris",
  title: "Mühle Spielregeln: Brett, Setzen, Ziehen und Springen",
  seoTitle: "Mühle Spielregeln für Anfänger | GameLake",
  description: "Die Mühle Spielregeln für Anfänger: das Brett, Steine setzen und ziehen, Mühlen bilden, Steine schlagen, Springen mit drei Steinen und wie man gewinnt.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Bei Mühle hat jeder Spieler **9 Steine**. Zuerst **setzt** ihr sie abwechselnd auf die 24 Punkte des Bretts, dann **zieht** ihr sie entlang der Linien auf einen freien Nachbarpunkt. Drei deiner Steine in einer Reihe auf einer Linie bilden eine **Mühle**, und du darfst **einen Stein des Gegners wegnehmen**. Du gewinnst, wenn dein Gegner nur noch **zwei Steine** hat oder **nicht mehr ziehen kann**.",
  sections: [
    {
      heading: "Das Brett",
      blocks: [
        { type: "p", text: "Das Brett besteht aus drei ineinanderliegenden Quadraten, die durch vier Linien durch die Seitenmitten verbunden sind: **24 Punkte**, auf denen die Steine stehen. Punkte in den Seitenmitten haben bis zu vier Nachbarn, Ecken nur zwei." },
        {
          type: "ul",
          items: [
            "Zwei Spieler: Weiß und Schwarz, je 9 Steine.",
            "Weiß beginnt.",
            "[Spiel Mühle online](/de/spiele/muehle/) gegen Hops oder gegen einen Freund.",
          ],
        },
      ],
    },
    {
      heading: "Phase 1: Setzen",
      blocks: [{ type: "p", text: "Setzt abwechselnd je einen Stein auf einen beliebigen freien Punkt, bis alle 18 Steine auf dem Brett sind. Schon beim Setzen ergeben drei in einer Reihe eine Mühle." }],
    },
    {
      heading: "Phase 2: Ziehen",
      blocks: [{ type: "p", text: "Jetzt zieht ihr abwechselnd einen eurer Steine entlang einer Linie auf einen **freien Nachbarpunkt**. Über Steine springen darf man nicht. Hast du am Zug keinen erlaubten Zug, verlierst du." }],
    },
    {
      heading: "Mühlen und Steine schlagen",
      blocks: [
        {
          type: "ul",
          items: [
            "Eine **Mühle** sind drei deiner Steine in einer Reihe auf derselben Linie (waagerecht oder senkrecht, nie schräg).",
            "Wenn du eine Mühle **schließt**, nimmst du einen Stein des Gegners vom Brett.",
            "Einen Stein **in einer Mühle** darfst du nicht nehmen, außer alle seine Steine stehen in Mühlen.",
            "Eine Mühle öffnen und in einem späteren Zug wieder schließen zählt als neue Mühle.",
          ],
        },
      ],
    },
    {
      heading: "Springen",
      blocks: [{ type: "p", text: "Hat ein Spieler nur noch **drei Steine**, darf er **springen**: einen Stein auf jeden beliebigen freien Punkt setzen, nicht nur auf einen Nachbarpunkt. Springen macht das Endspiel viel schwerer zu gewinnen, deshalb spielen viele ohne diese Regel (GameLake hat dafür den Schalter Ohne Springen)." }],
    },
    {
      heading: "Wie das Spiel endet",
      blocks: [
        {
          type: "table",
          head: ["Ende", "Ergebnis"],
          rows: [
            ["Der Gegner hat 2 Steine", "Du gewinnst"],
            ["Der Gegner kann nicht ziehen", "Du gewinnst"],
            ["Dieselbe Stellung dreimal", "Unentschieden"],
            ["50 Züge ohne Mühle", "Unentschieden"],
          ],
        },
      ],
    },
  ],
  faq: [
    ["Wie viele Steine hat jeder Spieler?", "Neun; daher heißt das Spiel auf Englisch Nine Men's Morris. Die Zwölfer-Mühle wird mit zwölf Steinen auf einem Brett mit Diagonalen gespielt."],
    ["Darf man einen Stein aus einer Mühle nehmen?", "Nur wenn alle Steine des Gegners in Mühlen stehen."],
    ["Was bedeutet Springen bei Mühle?", "Mit nur drei Steinen darf ein Spieler einen Stein auf jeden freien Punkt setzen. Viele Spieler schalten diese Regel aus."],
    ["Wer fängt an?", "Weiß. Auf GameLake spielst du Weiß gegen Hops; online wechseln die Farben jede Partie."],
  ],
  related: ["nine-mens-morris-strategy", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
