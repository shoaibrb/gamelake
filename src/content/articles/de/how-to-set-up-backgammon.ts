import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "backgammon-aufstellung",
  game: "backgammon",
  title: "Backgammon Aufbau: So stellst du die Steine richtig auf",
  seoTitle: "Backgammon Aufbau und Aufstellung der Steine | GameLake",
  description:
    "Backgammon Aufbau in vier Schritten: 2 Steine auf Zunge 24, 5 auf Zunge 13, 3 auf Zunge 8 und 5 auf Zunge 6, mit Bild und Merkhilfe.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Für den Backgammon-Aufbau (die Aufstellung) stellt jeder Spieler seine **15 Steine** so auf, von der eigenen Seite aus gezählt: **2 auf Zunge 24, 5 auf Zunge 13, 3 auf Zunge 8 und 5 auf Zunge 6**. Die Steine deines Gegners stehen spiegelbildlich dazu. Dein **Heimfeld** (Zungen 1 bis 6) liegt rechts von dir, wenn du gegen den Uhrzeigersinn ziehst, und die beiden Farben ziehen in entgegengesetzte Richtungen.",
  sections: [
    {
      heading: "Die Startaufstellung auf einen Blick",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Ein Backgammon-Brett, fertig aufgestellt. Deine grünen Steine stehen auf vier hellgrün markierten Zungen: 2 auf Zunge 24, 5 auf Zunge 13, 3 auf Zunge 8 und 5 auf Zunge 6. Hops' braune Steine stehen spiegelbildlich auf den Zungen 1, 12, 17 und 19.",
          caption: "Grün (du): 2 auf 24, 5 auf 13, 3 auf 8, 5 auf 6. Braun ist das Spiegelbild.",
        },
        {
          type: "table",
          head: ["Zunge (von deiner Seite)", "Deine Steine", "Bezeichnung"],
          rows: [
            ["24", "2", "Hintere Steine (Läufer), tief im Heimfeld deines Gegners"],
            ["13", "5", "Der Mittelpunkt, im Außenfeld deines Gegners"],
            ["8", "3", "In deinem Außenfeld, direkt neben der Bar"],
            ["6", "5", "In deinem Heimfeld"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 Steine.",
        },
      ],
    },
    {
      heading: "Schritt für Schritt aufstellen",
      blocks: [
        {
          type: "ol",
          items: [
            "**Setzt euch gegenüber**, das Brett zwischen euch. Legt fest, in welche Richtung du ziehst: Üblich ist, dass dein Heimfeld rechts von dir liegt.",
            "**Nummeriere die Zungen** im Kopf von 1 (deine rechte Ecke, dir am nächsten) bis 24 (deine rechte Ecke, am weitesten weg), einmal um das Brett herum.",
            "**Stell 5 Steine auf Zunge 6**, die sechste Zunge von deiner Ecke aus, direkt an der Bar.",
            "**Stell 3 Steine auf Zunge 8**, gleich auf der anderen Seite der Bar.",
            "**Stell 5 Steine auf Zunge 13**, am fernen Ende des Bretts links von dir.",
            "**Stell 2 Steine auf Zunge 24**, in der fernen Ecke rechts.",
            "Dein Gegner macht dasselbe von seiner Seite aus. Prüfe, dass jeder deiner Stapel **genau gegenüber** einem seiner Stapel steht.",
          ],
        },
      ],
    },
    {
      heading: "Eine Merkhilfe: 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Lies die Stapel von der fernen Ecke zurück zu deinem Heimfeld: **2, 5, 3, 5** auf den Zungen **24, 13, 8, 6**. Oder stell es dir so vor: Die Hälfte des Bretts, die dir am nächsten ist, trägt **8** deiner Steine (5 und 3, links und rechts der Bar), die ferne Hälfte **7** (5 und 2). Nach ein- oder zweimal Aufstellen sitzt es bei den meisten.",
        },
        {
          type: "tip",
          text: "Schnelltest: Auf einem richtig aufgestellten Brett steht jeder deiner Stapel genau gegenüber einem Stapel deines Gegners, und die beiden 5er-Stapel jedes Spielers liegen auf verschiedenen Seiten des Bretts.",
        },
      ],
    },
    {
      heading: "In welche Richtung ziehen die Steine?",
      blocks: [
        {
          type: "p",
          text: "Du ziehst deine Steine von Zunge 24 hinunter zu Zunge 1, in einem Hufeisen um das Brett, und trägst sie dann ab. Dein Gegner zieht in die andere Richtung. Dein Heimfeld kann rechts oder links liegen, solange beide Spieler spiegelbildlich stehen; auf GameLake liegt dein Heimfeld immer unten rechts.",
        },
      ],
    },
    {
      heading: "Häufige Fehler beim Aufstellen",
      blocks: [
        {
          type: "ul",
          items: [
            "**3 und 5 vertauschen** nahe deinem Heimfeld: Es sind 5 Steine auf Zunge 6 und 3 auf Zunge 8.",
            "**Die 5er-Stapel beider Spieler auf dieselbe Zunge stellen**: Die Stapel stehen sich über das Brett gegenüber und teilen sich nie eine Zunge.",
            "**Falsche Richtung**: Stehen deine 2 hinteren Steine in *deinem* Heimfeld, ist das Brett für die andere Richtung aufgestellt.",
          ],
        },
        {
          type: "p",
          text: "Bei [Backgammon auf GameLake](/de/spiele/backgammon/) stellt sich das Brett von selbst auf, du kannst also sofort loslegen. Die Spielregeln findest du unter [Backgammon Regeln](/de/ratgeber/backgammon-regeln/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Steine kommen beim Backgammon auf welche Zunge?",
      "2 auf Zunge 24, 5 auf Zunge 13, 3 auf Zunge 8 und 5 auf Zunge 6, von deiner eigenen Seite aus gezählt: insgesamt 15.",
    ],
    [
      "Wo liegt beim Backgammon das Heimfeld?",
      "Meist rechts, auf deiner Seite. Es kann auch links liegen, wenn beide Spieler es spiegeln; wichtig ist, dass du darauf zuziehst.",
    ],
    [
      "Stellen beide Spieler gleich auf?",
      "Ja, jeder von seiner eigenen Seite aus. So sind die beiden Aufstellungen Spiegelbilder, und jeder Stapel steht einem Stapel des Gegners gegenüber.",
    ],
    [
      "Wie merkt man sich die Backgammon-Aufstellung?",
      "2-5-3-5 auf den Zungen 24, 13, 8 und 6, von der fernen Ecke zurück zu deinem Heimfeld gelesen.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
