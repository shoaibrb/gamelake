import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "farbkugeln-regeln",
  game: "colorlines",
  title: "Farbkugeln: Regeln, Punkte und Tipps",
  seoTitle: "Farbkugeln: Regeln und Tipps | GameLake",
  description: "So geht Farbkugeln (Color Lines): Kugeln über freie Wege ziehen, fünf einer Farbe in eine Reihe bringen, die drei neuen Kugeln, Punkte und die Challenge.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Bei Farbkugeln ziehst du **eine Kugel pro Zug** auf ein beliebiges freies Feld, das sie über **leere Felder** erreicht (hoch, runter, links oder rechts). Bringst du **fünf oder mehr einer Farbe** in eine Reihe, Spalte oder Diagonale, **verschwinden sie und bringen Punkte**. Ein Zug ohne Reihe lässt **drei neue Kugeln** herein, und das Spiel endet, wenn das 9 × 9 Felder große Brett **voll** ist.",
  sections: [
    {
      "heading": "Das Brett und die Kugeln",
      "blocks": [
        {
          "type": "p",
          "text": "Gespielt wird auf einem Brett mit 9 × 9 Feldern, auf dem ein paar Glaskugeln liegen. Drei weitere warten in der Reihe Die nächsten drei: Du siehst immer, welche Farben nach deinem Zug kommen. Leicht spielt mit fünf Farben, Normal mit sechs und Schwer mit sieben; weniger Farben machen Reihen leichter."
        },
        {
          "type": "ul",
          "items": [
            "Tippe eine Kugel an, um sie hochzuheben, dann ein leeres Feld. Die Kugel rollt auf dem kürzesten Weg dorthin.",
            "Sie zieht nur, wenn **ein Weg aus leeren Feldern** beide verbindet. Kugeln springen nie über andere und ziehen nie schräg.",
            "[Spiel Farbkugeln](/de/spiele/farbkugeln/) kostenlos und ohne Download."
          ]
        }
      ]
    },
    {
      "heading": "Reihen bilden und punkten",
      "blocks": [
        {
          "type": "p",
          "text": "Fünf oder mehr Kugeln einer Farbe in gerader Linie verschwinden auf einmal: waagerecht, senkrecht oder auf einer der beiden Diagonalen. Ein Zug, der eine Reihe bildet, bringt keine neuen Kugeln, eine gute Serie hält das Brett also frei."
        },
        {
          "type": "ul",
          "items": [
            "Fünf Kugeln: **10 Punkte**. Sechs: 12. Sieben: 16. Acht: 22. Neun: 30.",
            "Ein **Kreuz** (zwei Reihen durch dieselbe Kugel) räumt alle Kugeln beider Reihen ab und zählt als ein großer Zug.",
            "Fallen die neuen Kugeln zufällig zu einer Fünferreihe, verschwindet sie auch und zählt für dich."
          ]
        }
      ]
    },
    {
      "heading": "Tipps",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Halt die Mitte frei.** Eine Kugel in der Mitte kommt fast überallhin; in Ecken gedrängte Kugeln stecken fest.",
            "**Bau mehrere Reihen gleichzeitig.** Zwei oder drei Reihen, denen ein oder zwei Kugeln fehlen, geben den neuen Kugeln gute Chancen zu helfen.",
            "**Lies Die nächsten drei.** Kommt eine Farbe, die du sammelst, lass neben deiner Reihe Platz für sie.",
            "**Verbau dir keine Wege.** Prüf vor dem Zug, ob die Kugeln, die du später brauchst, noch herauskommen.",
            "**Frag Hops.** Tippe auf sein Gesicht für einen guten Zug (das Spiel zählt dann als Übung und kommt nicht in die Bestenlisten)."
          ]
        }
      ]
    },
    {
      "heading": "Das Brett des Tages und die Challenge",
      "blocks": [
        {
          "type": "p",
          "text": "Das Brett des Tages ist jeden Tag für alle gleich, auf Normal, und du hast einen Versuch. In der Challenge bekommen du und ein Freund denselben Startwert, also landen dieselben Kugeln an denselben Stellen. Jeder spielt 75 Züge, die höhere Punktzahl gewinnt. Schick den Link oder nutz das Schnellspiel."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["Kann eine Kugel schräg ziehen?", "Nein. Eine Kugel zieht über leere Felder nach oben, unten, links oder rechts. Die Reihen, die verschwinden, dürfen aber diagonal sein."], ["Werden die neuen Kugeln so gelegt, dass es schwerer wird?", "Nein. Sie fallen nach dem Startwert des Spiels zufällig auf leere Felder. Wie du spielst, schauen sie sich nie an."], ["Ist Farbkugeln kostenlos?", "Ja. Es ist kostenlos auf Handy und Computer, ohne Konto und ohne Download."], ["Was ist eine gute Punktzahl?", "Auf Normal sind ein paar hundert Punkte ein gutes Spiel; über 700 gibt es drei Sterne. Leicht und Schwer haben eigene Marken."]],
};

export default article;
