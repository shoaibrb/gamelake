import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-burraco",
  slug: "burraco-spielen",
  game: "burraco",
  title: "Burraco spielen: einfache Anleitung für zwei Spieler",
  seoTitle: "Burraco spielen: einfache Anleitung für 2 | GameLake",
  description:
    "Burraco zu zweit spielen: geben, ziehen, Folgen und Sätze auslegen, einen Burraco aus 7 Karten bauen, das Pozzetto nehmen und rausgehen. Mit Bildern.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Burraco ist ein Kartenspiel im Rommé-Stil: In deinem Zug ziehst du eine Karte (oder nimmst die Ablage), legst Reihen aus und wirfst eine Karte ab.** Eine Reihe besteht aus 3 oder mehr Karten gleichen Werts oder gleicher Farbe in Folge. Eine **Reihe aus 7 Karten ist ein Burraco** und bringt einen großen Bonus. Leere deine Hand, nimm deine zweite Hand mit 11 Karten (das Pozzetto) und geh mit einem Burraco auf dem Tisch raus, um die Runde zu beenden. Wer zuerst 2005 Punkte hat, gewinnt.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [
        {
          type: "p",
          text: "Burraco wird mit **zwei Decks und vier Jokern gespielt: 108 Karten**. Zu zweit bekommt jeder **13 Karten**. Zwei weitere Stapel zu **11 Karten** (die *Pozzetti*, Einzahl *Pozzetto*) liegen bereit, einer für jeden Spieler. Eine Karte wird aufgedeckt und eröffnet die Ablage, der Rest ist der Stapel.",
        },
        {
          type: "p",
          text: "Ziel ist es, mit ausgelegten Reihen Punkte zu sammeln und dann rauszugehen. Gespielt wird bis **2005 Punkte** (oder als Schnellspiel bis 1005). Beides kannst du in [Burraco](/de/spiele/burraco/) gegen Hops ausprobieren.",
        },
      ],
    },
    {
      heading: "Ein Zug in drei Schritten",
      blocks: [
        {
          type: "ol",
          items: [
            "**Ziehen.** Nimm die oberste Karte vom Stapel oder die **ganze Ablage**, wenn ihre oberste Karte sofort in einer Reihe verwendet werden kann.",
            "**Auslegen (optional).** Leg neue Reihen aus deiner Hand aus oder lege Karten an die Reihen an, die schon auf deiner Seite des Tisches liegen.",
            "**Abwerfen.** Leg eine Karte offen auf die Ablage. Damit endet dein Zug.",
          ],
        },
        {
          type: "tip",
          text: "Wenn du die Ablage nimmst, musst du ihre oberste Karte im selben Zug in einer Reihe verwenden. Alle anderen Karten des Stapels wandern auf deine Hand.",
        },
      ],
    },
    {
      heading: "Was eine Reihe ist",
      blocks: [
        {
          type: "p",
          text: "Eine Reihe besteht aus **drei oder mehr Karten**. Es gibt zwei Arten:",
        },
        {
          type: "ul",
          items: [
            "**Ein Satz:** gleicher Wert, beliebige Farben (zum Beispiel drei Könige).",
            "**Eine Folge:** gleiche Farbe in Reihenfolge (zum Beispiel 4♥ 5♥ 6♥). Das Ass kann niedrig (A-2-3) oder hoch (D-K-A) liegen.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "cards",
                columns: [
                  {
                    up: ["K♠", "K♥", "K♦"],
                  },
                ],
              },
              alt: "Drei Könige: ein Satz.",
              caption: "Ein Satz aus Königen.",
            },
            {
              diagram: {
                kind: "cards",
                columns: [
                  {
                    up: ["4♥", "5♥", "6♥", "7♥"],
                  },
                ],
              },
              alt: "Herz vier bis sieben: eine Folge.",
              caption: "Eine Folge in Herz.",
            },
          ],
        },
      ],
    },
    {
      heading: "Wilde Karten: Joker und 2er",
      blocks: [
        {
          type: "p",
          text: "**Joker und 2er sind wild** (die *Pinella*). Eine wilde Karte kann jede beliebige Karte ersetzen, aber eine Reihe darf **nur eine wilde Karte** enthalten. Eine 2, die in einer Folge ihrer eigenen Farbe an ihrem eigenen Platz liegt (die 2♥ zwischen A♥ und 3♥), ist eine normale Karte und nicht wild.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["4♠", "5♠", "2♦", "7♠"],
              },
            ],
          },
          alt: "Pik vier und fünf, ein Karo-Zweier als Ersatz für die Sechs, dann die Pik-Sieben.",
          caption:
            "Die 2♦ steht für die 6♠. Diese Folge ist „unsauber“: Sie enthält eine wilde Karte.",
        },
      ],
    },
    {
      heading: "Burraco: die Reihe aus 7 Karten",
      blocks: [
        {
          type: "p",
          text: "Hat eine Reihe **7 Karten**, ist sie ein **Burraco**. Dafür gibt es einen Bonus: **+200 ohne wilde Karte (sauber)** und **+100 mit einer (unsauber)**. An eine Folge kannst du bis zu 14 Karten anlegen.",
        },
        {
          type: "p",
          text: "Halte deine Burracos möglichst sauber. Ein sauberer Burraco ist doppelt so viel wert wie ein unsauberer.",
        },
      ],
    },
    {
      heading: "Das Pozzetto und das Rausgehen",
      blocks: [
        {
          type: "p",
          text: "Sobald deine Hand zum ersten Mal leer ist (durch Auslegen oder Abwerfen der letzten Karte), nimmst du dein **Pozzetto** (11 Karten) und spielst weiter. Endet die Runde und du hast es nie genommen, **verlierst du 100 Punkte**.",
        },
        {
          type: "p",
          text: "Um endgültig **rauszugehen**, brauchst du ein **genommenes Pozzetto und mindestens einen Burraco** auf dem Tisch. Dann legst du deine letzte Karte aus oder wirfst sie ab: Du bekommst **+100** und die Runde wird gewertet. Karten, die dein Gegner noch auf der Hand hat, zählen gegen ihn.",
        },
        {
          type: "tip",
          text: "Du weißt nicht weiter? Tipp im Spiel auf **Zeig's mir**: Hops zeigt dir, ob du ziehen oder die Ablage nehmen sollst, welche Karten du auslegst und was du abwirfst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Karten bekommt man beim Burraco zu zweit?",
      "Jeder bekommt 13 Karten, dazu ein eigenes Pozzetto mit 11 Karten für jeden Spieler.",
    ],
    [
      "Darf ich die Ablage jederzeit nehmen?",
      "Nur, wenn ihre oberste Karte sofort in einer Reihe verwendet werden kann: entweder an eine deiner Reihen angelegt oder mit Karten aus deiner Hand kombiniert.",
    ],
    [
      "Wie viele wilde Karten darf eine Reihe haben?",
      "Eine. Joker und 2er sind wild, aber eine Reihe darf nicht zwei davon enthalten.",
    ],
    [
      "Was brauche ich zum Rausgehen?",
      "Du musst dein Pozzetto genommen haben und mindestens einen Burraco (eine Reihe aus 7 oder mehr Karten) auf dem Tisch haben.",
    ],
    [
      "Was ist der Unterschied zwischen sauber und unsauber?",
      "Ein sauberer Burraco hat keine wilde Karte und bringt +200, ein unsauberer hat eine wilde Karte und bringt +100.",
    ],
  ],
  related: ["burraco-rules", "burraco-scoring", "burraco-strategy"],
};

export default article;
