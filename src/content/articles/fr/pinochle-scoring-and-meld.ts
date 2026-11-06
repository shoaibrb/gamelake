import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-scoring-and-meld",
  slug: "comptage-des-points-pinochle",
  game: "pinochle",
  title: "Pinochle : décompte des points et tableau des combinaisons",
  seoTitle: "Pinochle : points et combinaisons | GameLake",
  description: "Le décompte au Pinochle expliqué : le tableau des combinaisons avec les doubles, les points des plis, quand l'équipe preneuse chute et un exemple détaillé.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Au Pinochle, chaque donne rapporte **combinaisons + points des plis**. Les combinaisons se comptent avec les cartes de votre main une fois l'atout choisi (une séquence A-10-R-D-V d'atout vaut **150**, un pinochle **40**, quatre as **100**). Les plis rapportent des points : chaque **as, dix et roi remporté vaut 10**, plus **10 pour le dernier pli**, 250 en tout. L'équipe preneuse doit faire son contrat ou **perd sa mise**.",
  sections: [
    {
      heading: "Le tableau des combinaisons",
      blocks: [
        {
          type: "table",
          head: ["Classe", "Combinaison", "Simple", "Double"],
          rows: [
            ["Atout", "Séquence (A 10 R D V d'atout)", "150", "1 500"],
            ["Atout", "Mariage royal (R D d'atout)", "40", "80"],
            ["Atout", "Dix (9 d'atout)", "10 chacun", "20"],
            ["Carrés", "Quatre as", "100", "1 000"],
            ["Carrés", "Quatre rois", "80", "800"],
            ["Carrés", "Quatre dames", "60", "600"],
            ["Carrés", "Quatre valets", "40", "400"],
            ["Pinochle", "D♠ + V♦", "40", "300"],
            ["Mariage", "R D d'une couleur non atout", "20", "40"],
          ],
          caption: "Valeurs courantes aux États-Unis. Une carte peut compter dans des classes différentes, mais pas deux fois dans la même.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["A♥", "10♥", "K♥", "Q♥", "J♥"] }] },
          alt: "As, dix, roi, dame et valet de cœur.",
          caption: "Une séquence à cœur quand cœur est atout : 150. Son roi et sa dame ne comptent pas en plus comme mariage royal.",
        },
      ],
    },
    {
      heading: "Les points des plis",
      blocks: [{ type: "p", text: "Après les plis, comptez **10 points par as, dix et roi** remporté par votre équipe. Il y a 24 cartes qui comptent (240) plus **10 pour le dernier pli** : les deux équipes se partagent donc 250 à chaque donne." }],
    },
    {
      heading: "Faire son contrat ou chuter",
      blocks: [
        {
          type: "table",
          head: ["Situation", "Équipe preneuse", "Autre équipe"],
          rows: [
            ["Combinaisons + plis ≥ contrat", "Marque combinaisons + plis", "Marque ses combinaisons + plis"],
            ["Combinaisons + plis < contrat", "Chute (−contrat)", "Marque ses combinaisons + plis"],
            ["Une équipe ne fait aucun pli", "Perd aussi ses combinaisons", "—"],
          ],
        },
      ],
    },
    {
      heading: "Un exemple détaillé",
      blocks: [
        { type: "p", text: "Votre équipe annonce **300** avec cœur atout. Vous posez une séquence (150) et votre partenaire un pinochle (40) : **190 de combinaisons**. Dans les plis, vous gagnez 13 cartes qui comptent plus le dernier pli : **140**. Total 330 ≥ 300, vous marquez donc 330. Avec seulement 100 en plis (290 en tout), vous auriez chuté et marqué **−300**." },
        { type: "tip", text: "Avant d'enchérir, additionnez vos combinaisons et comptez 20 à 40 de plus chez votre partenaire. Entre équipes de même niveau, les points des plis se partagent à peu près 125–125." },
      ],
    },
  ],
  faq: [
    ["Combien vaut une séquence au Pinochle ?", "150 points : as, dix, roi, dame et valet d'atout. Deux séquences (double séquence) valent 1 500."],
    ["Combien vaut un pinochle ?", "La dame de pique avec le valet de carreau vaut 40 ; un double pinochle, 300."],
    ["Que veut dire chuter ?", "L'équipe preneuse n'a pas atteint son contrat : elle perd sa mise et ne marque rien d'autre pour la donne."],
    ["Combien y a-t-il de cartes qui comptent ?", "Vingt-quatre as, dix et rois à 10 points chacun, plus 10 pour le dernier pli : 250 par donne."],
  ],
  related: ["how-to-play-pinochle", "pinochle-bidding-strategy", "spades-scoring"],
};

export default article;
