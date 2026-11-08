import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-rules",
  slug: "burraco-spielregeln",
  game: "burraco",
  title: "Burraco-Spielregeln: Reihen, wilde Karten, Ablage und Rausgehen",
  seoTitle: "Burraco-Spielregeln: Reihen, Joker, Rausgehen | GameLake",
  description:
    "Die kompletten Burraco-Regeln für zwei Spieler: Geben, Folgen und Sätze, Joker und 2er, die Ablage nehmen, das Pozzetto und wie eine Runde endet.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Burraco wird mit 108 Karten gespielt (zwei Decks und vier Joker).** Jeder bekommt 13 Karten und ein Pozzetto mit 11. In deinem Zug ziehst du oder nimmst die Ablage, darfst auslegen und musst abwerfen. Reihen sind Sätze gleichen Werts oder Folgen einer Farbe, **mindestens 3 Karten mit höchstens einer wilden** (Joker und 2er). Rausgehen darfst du erst, wenn du dein Pozzetto genommen hast und ein Burraco (7+ Karten) auf dem Tisch liegt.",
  sections: [
    {
      heading: "Das Geben",
      blocks: [
        {
          type: "p",
          text: "Mische beide Decks zusammen mit den vier Jokern. Gib **jedem Spieler 13 Karten**, dann zwei getrennte Stapel zu **11 Karten** (die Pozzetti). Deck eine Karte auf, sie eröffnet die Ablage. Der Rest bildet den Stapel. Es beginnt der Spieler, der nicht gegeben hat.",
        },
      ],
    },
    {
      heading: "Ein Zug",
      blocks: [
        {
          type: "ol",
          items: [
            "**Zieh** eine Karte vom Stapel oder nimm die gesamte Ablage.",
            "**Leg aus**, so viel du willst, oder nichts.",
            "**Wirf** genau eine Karte **ab** (außer es war deine letzte Karte und du gehst raus).",
          ],
        },
        {
          type: "p",
          text: "Ist der Stapel aufgebraucht und die oberste Ablagekarte nicht verwendbar, endet die Runde und wird gewertet.",
        },
      ],
    },
    {
      heading: "Gültige Reihen",
      blocks: [
        {
          type: "table",
          head: ["Reihe", "Regel", "Beispiel"],
          rows: [
            [
              "Satz",
              "3 oder mehr Karten gleichen Werts, beliebige Farben",
              "7♠ 7♥ 7♦",
            ],
            [
              "Folge",
              "3 oder mehr Karten einer Farbe in Reihenfolge; Ass niedrig (A-2-3) oder hoch (D-K-A), nicht beides",
              "8♣ 9♣ 10♣ B♣",
            ],
            [
              "Wilde Karte",
              "Ein Joker oder eine 2 ersetzt jede Karte; nur eine pro Reihe",
              "9♥ 10♥ 2♠ D♥",
            ],
          ],
          caption:
            "Eine 2 an ihrem eigenen Platz in einer Folge ihrer eigenen Farbe ist eine normale Karte.",
        },
        {
          type: "p",
          text: "Du darfst in deinem Zug jederzeit Karten an deine eigenen Reihen anlegen. An die Reihen deines Gegners kannst du nicht anlegen. Eine Folge kann bis zu 14 Karten lang werden.",
        },
      ],
    },
    {
      heading: "Die Ablage nehmen",
      blocks: [
        {
          type: "p",
          text: "Du darfst die ganze Ablage **nur nehmen, wenn ihre oberste Karte sofort verwendet werden kann**: an eine schon vorhandene Reihe angelegt oder zusammen mit zwei Handkarten ausgelegt. Diese Reihe musst du im selben Zug bilden. Ist die oberste Karte eine wilde Karte, muss sie trotzdem in einer gültigen Reihe landen.",
        },
        {
          type: "tip",
          text: "Ein großer Stapel bringt viele Karten, aber wer ihn nimmt, lässt dem Gegner eine frische Ablage. Prüf, wie viele Karten du gewinnst, bevor du zugreifst.",
        },
      ],
    },
    {
      heading: "Burracos",
      blocks: [
        {
          type: "p",
          text: "Eine Reihe aus **7 oder mehr Karten ist ein Burraco**. Ohne wilde Karte ist es ein **sauberer Burraco**, mit einer ein **unsauberer Burraco**. Die Boni findest du in [Burraco-Punkte zählen](/de/ratgeber/burraco-punkte-zaehlen/).",
        },
      ],
    },
    {
      heading: "Das Pozzetto",
      blocks: [
        {
          type: "p",
          text: "Jede Seite hat ein Pozzetto. Sobald deine Hand zum ersten Mal leer wird (durch Auslegen oder Abwerfen der letzten Karte), nimmst du es auf und spielst weiter. Endet eine Runde und du hast dein Pozzetto nie genommen, verlierst du **100 Punkte**.",
        },
      ],
    },
    {
      heading: "Rausgehen",
      blocks: [
        {
          type: "p",
          text: "Um die Runde zu beenden, musst du dein **Pozzetto genommen** haben und **mindestens einen Burraco** auf dem Tisch haben. Leg deine letzte Karte aus oder wirf sie ab, um rauszugehen. Solange du keinen Burraco hast, kannst du deine Hand nicht leeren: Das Spiel lässt dich nicht so auslegen oder abwerfen, dass dir keine Karte zum Abwerfen bleibt.",
        },
        {
          type: "p",
          text: "Wenn die Runde endet, zählt jeder seine Reihen, addiert die Boni und zieht die Karten ab, die noch auf der Hand sind. Wer zuerst das Ziel erreicht (2005 oder 1005 im Schnellspiel), gewinnt. Probier es gegen Hops in [Burraco](/de/spiele/burraco/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Karten hat ein Burraco-Spiel?",
      "108: zwei normale Decks mit je 52 Karten plus vier Joker.",
    ],
    [
      "Darf eine Reihe zwei wilde Karten enthalten?",
      "Nein. Jede Reihe darf höchstens einen Joker oder eine 2 als wilde Karte enthalten.",
    ],
    [
      "Darf ich an die Reihen meines Gegners anlegen?",
      "Nein. In dieser Version legst du nur an deine eigenen Reihen an.",
    ],
    [
      "Kann das Ass in einer Folge niedrig und hoch zugleich sein?",
      "Nein. Eine Folge darf das Ass niedrig (A-2-3) oder hoch (D-K-A) nutzen, aber nicht um den König herumlaufen.",
    ],
    [
      "Wann endet eine Runde?",
      "Wenn ein Spieler mit einem Burraco und genommenem Pozzetto rausgeht, oder wenn der Stapel leer ist und die oberste Ablagekarte nicht verwendet werden kann.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-scoring", "burraco-strategy"],
};

export default article;
