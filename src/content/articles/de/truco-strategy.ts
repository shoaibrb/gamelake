import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "truco-strategy",
  slug: "truco-strategie",
  game: "truco",
  title: "Truco Strategie: Envido, Truco und Bluffen",
  seoTitle: "Truco Strategie: Envido, Truco und Bluff | GameLake",
  description: "Truco Strategie: wann du Envido ansagst und annimmst, wann Truco, welche Karte zuerst kommt und wie du bluffst, ohne dich zu ruinieren.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Gute Truco-Strategie beginnt mit Zahlen: **Sag Envido ab 27 an und nimm ab 28 an** (darunter kostet ein No quiero nur 1 Punkt). **Sag Truco an, wenn du zwei der Top-Karten hast** (Schwert- oder Stab-Ass, Schwert- oder Münz-7 oder 3er). Spiel im ersten Stich eine **mittlere Karte**, heb dir die beste für den zweiten auf, und bluffe ab und zu, damit deine Ansagen glaubwürdig bleiben.",
  sections: [
    {
      heading: "Envido nach Zahlen",
      blocks: [
        {
          type: "table",
          head: ["Dein Envido", "Ansagen?", "Annehmen?"],
          rows: [
            ["31–33", "Ja, denk an Real envido", "Immer"],
            ["28–30", "Ja", "Ja"],
            ["26–27", "Manchmal, als mano", "Riskant"],
            ["25 oder weniger", "Nur als Bluff", "No quiero"],
          ],
          caption: "Die mano gewinnt bei Gleichstand, darf also mit einem Punkt weniger spielen.",
        },
        { type: "tip", text: "Rechne dein Envido aus, sobald die Karten liegen. Ansagen kannst du es nur, bevor du deine erste Karte spielst." },
      ],
    },
    {
      heading: "Wann du Truco ansagst",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zwei Top-Karten** (Schwert-Ass, Stab-Ass, Schwert-7, Münz-7 oder 3er): früh Truco ansagen.",
            "**Eine Top-Karte und ein gewonnener Stich**: nach dem ersten Stich ansagen.",
            "**Nichts über einer 2**: nicht ansagen; ihr Truco ablehnen, außer du hast schon einen Stich.",
          ],
        },
      ],
    },
    {
      heading: "Welche Karte zuerst",
      blocks: [{ type: "p", text: "Spiel im ersten Stich eine **mittlere Karte** (eine 2 oder 3, wenn du etwas Besseres hast). Gewinnt sie, fehlt dir nur noch ein Stich; verliert sie, hast du deine beste Karte noch für den zweiten Stich. Wer das Schwert-Ass zuerst spielt, gewinnt einen Stich, steht aber für die nächsten zwei schwach da." }],
    },
    {
      heading: "Bluffen",
      blocks: [
        { type: "p", text: "Truco ist ein Bluffspiel. Sagst du nur mit starken Karten an, lehnt ein guter Spieler einfach ab. Sag mit einer schwachen Hand **ab und zu** Truco an, besonders nachdem du den ersten Stich gewonnen hast, weil es dann natürlich wirkt. Ablehnen bringt deinem Gegner nur 1 Punkt, also sind Bluffs billig, wenn das Spiel wenig wert ist." },
        { type: "p", text: "Übe gegen Hops auf Schwer bei [Truco](/de/spiele/truco/): Er blufft auch ein bisschen. Tippe auf **Zeig's mir** für eine empfohlene Karte oder Ansage samt Grund." },
      ],
    },
  ],
  faq: [
    ["Welches Envido reicht zum Annehmen?", "Ab 28 ist ein Quiero sicher; mit 25 oder weniger kostet No quiero nur einen Punkt."],
    ["Wann soll ich Truco ansagen?", "Mit zwei Top-Karten, oder nachdem du den ersten Stich gewonnen hast und noch eine starke Karte hast."],
    ["Soll ich meine beste Karte zuerst spielen?", "Meist nicht. Spiel eine mittlere Karte aus und heb die beste für den zweiten Stich auf."],
    ["Funktioniert Bluffen beim Truco?", "Ja, wenn du es selten tust. Eine Ansage, die ein Bluff sein könnte, sorgt dafür, dass deine echten Ansagen öfter angenommen werden."],
  ],
  related: ["how-to-play-truco", "pinochle-bidding-strategy", "hearts-strategy"],
};

export default article;
