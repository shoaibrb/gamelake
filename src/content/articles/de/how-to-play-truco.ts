import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-truco",
  slug: "truco-regeln",
  game: "truco",
  title: "Truco Regeln: das argentinische Kartenspiel",
  seoTitle: "Truco Regeln für Anfänger | GameLake",
  description: "Lerne argentinisches Truco: das spanische Blatt, die Rangfolge der Karten, Stiche, die Ansagen Envido und Truco, Quiero und No quiero und die Punkte.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Truco spielt man mit dem **spanischen Blatt aus 40 Karten**, drei Karten für jeden. **Gewinne zwei der drei Stiche**, dann gehört dir das Spiel. Im ersten Stich kannst du **Envido** ansagen, um Punkte für deine zwei besten Karten einer Farbe zu bekommen, und jederzeit in deinem Zug **Truco** ansagen, um das Spiel von 1 auf 2 Punkte zu heben (dann Retruco 3, Vale cuatro 4). Dein Gegner antwortet **Quiero** (angenommen) oder **No quiero** (abgelehnt). Wer zuerst 15 oder 30 Punkte hat, gewinnt.",
  sections: [
    {
      heading: "Das Blatt und die Rangfolge",
      blocks: [
        { type: "p", text: "Das spanische Blatt hat vier Farben: **Schwerter (espadas), Stäbe (bastos), Münzen (oros) und Kelche (copas)**, nummeriert von 1 bis 7 und von 10 bis 12. Die Rangfolge beim Truco ist besonders und muss gelernt werden:" },
        {
          type: "table",
          head: ["Rang", "Karten"],
          rows: [
            ["1 (höchste)", "Schwert-Ass (ancho de espadas)"],
            ["2", "Stab-Ass (ancho de bastos)"],
            ["3", "Schwert-7"],
            ["4", "Münz-7"],
            ["5", "alle 3er"],
            ["6", "alle 2er"],
            ["7", "Münz-Ass, Kelch-Ass"],
            ["8", "alle 12er"],
            ["9", "alle 11er"],
            ["10", "alle 10er"],
            ["11", "Stab-7, Kelch-7"],
            ["12", "alle 6er"],
            ["13", "alle 5er"],
            ["14 (niedrigste)", "alle 4er"],
          ],
          caption: "Karten mit gleichem Rang ergeben ein Unentschieden (parda).",
        },
        { type: "p", text: "[Spiel Truco online](/de/spiele/truco/) gegen Hops oder einen Freund; die Karten sind mit ihren Farben gezeichnet, so lernst du die Rangfolge beim Spielen." },
      ],
    },
    {
      heading: "Ein Spiel spielen",
      blocks: [
        {
          type: "ol",
          items: [
            "Jeder bekommt drei Karten. Wer nicht gegeben hat (die mano), spielt aus.",
            "In jedem Stich spielen beide eine Karte; die höhere gewinnt.",
            "Gewinne **zwei Stiche**, um das Spiel zu gewinnen.",
            "Gleichstand: Ist der erste Stich gleich, entscheidet der zweite; gewinnst du den ersten und der zweite ist gleich, gewinnst du; sind alle drei gleich, gewinnt die mano.",
          ],
        },
      ],
    },
    {
      heading: "Envido",
      blocks: [
        { type: "p", text: "Nur im ersten Stich, bevor du deine Karte spielst, darfst du **Envido** ansagen. Wird es angenommen, nennen beide ihren Envido-Wert, und der höhere gewinnt (bei Gleichstand die mano)." },
        {
          type: "table",
          head: ["Deine Karten", "Envido"],
          rows: [
            ["Schwert-7 und -6 + beliebig", "33 (das beste)"],
            ["Münz-5 und -2 + beliebig", "27"],
            ["Kelch-12 und -11 + beliebig", "20 (Bildkarten zählen 0)"],
            ["3, 7 und 12 verschiedener Farben", "7 (die höchste einzelne Karte)"],
          ],
          caption: "Zwei Karten einer Farbe: 20 + ihre Zahlen. Sonst: deine höchste Karte.",
        },
        {
          type: "table",
          head: ["Ansage", "Wenn angenommen", "Wenn abgelehnt"],
          rows: [
            ["Envido", "2", "1"],
            ["Envido + Envido", "4", "2"],
            ["Real envido", "3 mehr", "was vorher stand"],
            ["Falta envido", "was dem Führenden zum Sieg fehlt", "was vorher stand"],
          ],
        },
      ],
    },
    {
      heading: "Truco",
      blocks: [
        { type: "p", text: "In deinem Zug darfst du **Truco** ansagen: Das Spiel ist jetzt 2 wert. Der Gegner antwortet **Quiero**, **No quiero** (du bekommst 1 und das Spiel endet) oder erhöht auf **Retruco** (3). Wer zuerst angesagt hat, darf dann auf **Vale cuatro** (4) erhöhen. Erhöhen darf immer nur die Seite, die die letzte Erhöhung nicht gemacht hat." },
        { type: "tip", text: "Envido geht vor: Sagt dein Gegner im ersten Stich Truco an, kannst du noch mit Envido antworten; das Truco wartet, bis das Envido entschieden ist." },
      ],
    },
    {
      heading: "Aufgeben",
      blocks: [{ type: "p", text: "In deinem Zug darfst du aufgeben (zum Stapel gehen, irse al mazo): Der Gegner bekommt, was das Spiel wert ist. Gibst du im ersten Stich vor jedem Envido auf, bekommt er einen Punkt mehr." }],
    },
  ],
  faq: [
    ["Was ist die beste Karte beim Truco?", "Das Schwert-Ass (ancho de espadas), dann das Stab-Ass, die Schwert-7 und die Münz-7."],
    ["Wie zählt man Envido?", "Zwei Karten derselben Farbe: 20 plus ihre Zahlen (10, 11 und 12 zählen 0). Ohne zwei Karten einer Farbe zählt deine höchste Karte."],
    ["Wie viele Punkte hat eine Partie Truco?", "Meist 30 (zwei Hälften zu 15, „malas“ und „buenas“). Auf GameLake spielst du bis 15 oder bis 30."],
    ["Ist Truco in Brasilien dasselbe?", "Nein. Das brasilianische Truco (Paulista oder Mineiro) nutzt ein anderes Blatt und eine aufgedeckte Karte. GameLake spielt nach argentinischen Regeln."],
  ],
  related: ["truco-strategy", "how-to-play-pinochle", "how-to-play-hearts"],
};

export default article;
