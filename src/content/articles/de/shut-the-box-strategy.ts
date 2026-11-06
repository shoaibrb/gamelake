import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "shut-the-box-strategy",
  slug: "klappenspiel-strategie",
  game: "shutthebox",
  title: "Klappenspiel Strategie: Welche Klappen zuerst?",
  seoTitle: "Klappenspiel Strategie und Wahrscheinlichkeiten | GameLake",
  description: "Klappenspiel-Strategie mit echten Wahrscheinlichkeiten: warum die höchste Klappe zuerst fällt, wann ein Würfel besser ist und wie oft die Box zugeht.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Die beste Strategie beim Klappenspiel ist einfach: **Schließe die höchste Klappe, die allein passt** (eine 9 gewürfelt, schließe die 9, nicht 5 + 4), und **wechsle zu einem Würfel**, sobald die offenen Klappen zusammen 6 oder weniger ergeben. Hohe Klappen sind später am schwersten zu schließen, und viele offene kleine Klappen geben dir mehr Möglichkeiten für jeden Wurf. Mit perfektem Spiel schließt du die Box in etwa **9,8 % der Partien**.",
  sections: [
    {
      heading: "Zuerst die hohen Klappen",
      blocks: [
        { type: "p", text: "Nur wenige Würfe können eine 9 schließen (die 9 selbst oder eine Summe, die sie enthält), und sobald 7, 8 und 9 zu sind, wird alles leichter. Wenn dein Wurf also genau einer offenen Klappe entspricht, **schließe diese eine Klappe**, statt ihn auf kleine Klappen aufzuteilen." },
        {
          type: "table",
          head: ["Du würfelst", "Bester Zug", "Chance, danach die Box zu schließen", "Zweitbester"],
          rows: [
            ["9", "9 schließen", "14,5 %", "1 + 8: 6,5 %"],
            ["8", "8 schließen", "11,9 %", "3 + 5: 5,8 %"],
            ["7", "7 schließen", "9,8 %", "2 + 5: 4,8 %"],
            ["6", "6 schließen", "9,0 %", "1 + 5: 4,3 %"],
            ["10", "1 + 9", "8,7 %", "2 + 8: 7,4 %"],
            ["12", "3 + 9", "10,7 %", "4 + 8: 9,7 %"],
          ],
          caption: "Erster Wurf, volle Box, danach perfektes Spiel (genau berechnet).",
        },
        { type: "tip", text: "Eine 6 in 1 + 2 + 3 aufzuteilen verschenkt deine besten kleinen Klappen: Deine Chance fällt von 9,0 % auf 1,5 %." },
      ],
    },
    {
      heading: "Wenn der Wurf 10 oder mehr ist",
      blocks: [{ type: "p", text: "Keine einzelne Klappe passt. Nimm also die **9 (oder deine höchste Klappe) plus die kleine Klappe, die den Rest ergibt**: 10 = 9 + 1, 11 = 9 + 2, 12 = 9 + 3. Eine hohe Klappe zu schließen ist immer noch mehr wert, als eine 1 oder 2 zu behalten." }],
    },
    {
      heading: "Ein Würfel oder zwei?",
      blocks: [
        { type: "p", text: "Sind 7, 8 und 9 zu, darfst du mit einem Würfel würfeln. Zwei Würfel ergeben nie eine 1 und nur 1-mal in 36 eine 2, also gilt: **Sind nur kleine Klappen offen, gewinnt ein Würfel**." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Zwei Würfel", dice: [1, 2], pts: "6 % fertig" }, { label: "Ein Würfel", dice: [1], pts: "22 % fertig" }] },
          alt: "Offen sind noch die Klappen 1 und 2. Mit zwei Würfeln geht die Box in 6 % der Fälle zu, mit einem Würfel in 22 %.",
          caption: "Mit nur 1 und 2 offen ist ein Würfel fast viermal besser.",
        },
        {
          type: "table",
          head: ["Noch offene Klappen", "Zwei Würfel", "Ein Würfel"],
          rows: [
            ["1, 2", "6 %", "22 %"],
            ["1, 2, 3", "19 %", "33 %"],
            ["1, 5", "16 %", "22 %"],
            ["1, 2, 4", "24 %", "19 %"],
            ["3, 4", "19 %", "6 %"],
          ],
          caption: "Chance, die Box von dort aus zu schließen, bei perfektem Spiel. Ein Würfel ist besser, außer die Klappen ergeben zusammen 7 oder mehr.",
        },
        { type: "p", text: "Die Faustregel: **ein Würfel, wenn die offenen Klappen zusammen 6 oder weniger ergeben**, zwei Würfel ab 7." },
      ],
    },
    {
      heading: "Wie oft geht die Box zu?",
      blocks: [
        { type: "p", text: "Mit perfekten Entscheidungen bei jedem Wurf in etwa **1 von 10 Partien** (9,8 %). Die meisten Partien enden mit ein paar offenen kleinen Klappen, der eigentliche Wettkampf ist also ein niedriger Punktestand: Wer nur mit 1 und 2 offen endet (3 Punkte), schlägt fast jeden." },
        { type: "p", text: "Übe gegen Hops beim [Klappenspiel](/de/spiele/klappenspiel/): Tippe auf **Zeig's mir**, und er zeigt die besten Klappen für deinen Wurf und erklärt, warum." },
      ],
    },
  ],
  faq: [
    ["Was ist der beste erste Zug beim Klappenspiel?", "Schließe die Klappe, die genau deinem Wurf entspricht. Bei 10, 11 oder 12 schließe die 9 plus die kleine Klappe, die den Unterschied ausgleicht."],
    ["Soll ich mit einem oder zwei Würfeln würfeln?", "Mit einem Würfel, wenn die offenen Klappen zusammen 6 oder weniger ergeben, mit zwei ab 7."],
    ["Wie groß ist die Chance, die Box zu schließen?", "Etwa 9,8 % bei perfektem Spiel und mit der Ein-Würfel-Regel. Ohne die Ein-Würfel-Option ist sie geringer."],
    ["Ist das Klappenspiel reines Glück?", "Die Würfel sind Glück, aber deine Entscheidungen verändern deine Chancen stark: Wer Würfe immer auf kleine Klappen aufteilt, kann seine Chance, die Box zu schließen, mehr als halbieren."],
  ],
  related: ["how-to-play-shut-the-box", "farkle-strategy", "farkle-scoring"],
};

export default article;
