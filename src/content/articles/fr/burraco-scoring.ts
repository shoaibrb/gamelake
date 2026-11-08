import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-scoring",
  slug: "points-burraco",
  game: "burraco",
  title: "Les points du Burraco : valeur des cartes, bonus et pénalités",
  seoTitle: "Points du Burraco : valeur des cartes, bonus | GameLake",
  description:
    "Comment compter au Burraco : valeur des cartes, +200 burraco propre, +100 sale, +100 pour la fermeture, -100 sans pozzetto et total d'une manche.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Au Burraco, vous marquez la valeur de chaque carte de vos combinaisons, plus les bonus, moins les cartes restant en main.** Les cartes valent **As 15, 2 20, joker 30, du 8 au Roi 10 et du 3 au 7 cinq**. Un burraco propre ajoute **200**, un sale **100**, la fermeture **100**, et vous perdez **100 si vous n'avez jamais pris votre pozzetto**. Le premier à 2005 (1005 en partie rapide) gagne.",
  sections: [
    {
      heading: "Valeur des cartes",
      blocks: [
        {
          type: "table",
          head: ["Carte", "Points"],
          rows: [
            ["Joker", "30"],
            ["2", "20"],
            ["As", "15"],
            ["Roi, Dame, Valet, 10, 9, 8", "10"],
            ["7, 6, 5, 4, 3", "5"],
          ],
          caption:
            "Les mêmes valeurs comptent pour vous dans une combinaison et contre vous dans votre main.",
        },
      ],
    },
    {
      heading: "Bonus et pénalités",
      blocks: [
        {
          type: "table",
          head: ["Événement", "Points"],
          rows: [
            ["Burraco propre (7 cartes ou plus, sans joker)", "+200"],
            ["Burraco sale (7 cartes ou plus avec un joker)", "+100"],
            ["Fermeture (fin de la manche)", "+100"],
            ["Pozzetto jamais pris", "−100"],
            ["Chaque carte restant en main", "− sa valeur"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["4♥", "5♥", "6♥", "7♥", "8♥", "9♥", "10♥"],
              },
            ],
          },
          alt: "Une suite de sept cœurs, du quatre au dix.",
          caption:
            "Un burraco propre : 5+5+5+5+10+10+10 = 50 pour les cartes, plus 200 = 250.",
        },
      ],
    },
    {
      heading: "Une manche calculée",
      blocks: [
        {
          type: "p",
          text: "Supposons que vous fermiez avec un burraco propre (250 comme ci-dessus), un brelan de trois rois (30) et une combinaison supplémentaire 8♠ 9♠ 10♠ (30). Vous avez aussi pris votre pozzetto et il ne vous reste aucune carte.",
        },
        {
          type: "ul",
          items: [
            "Cartes dans les combinaisons : 50 + 30 + 30 = **110**",
            "Bonus du burraco propre : **+200**",
            "Fermeture : **+100**",
            "Total : **410**",
          ],
        },
        {
          type: "p",
          text: "Votre adversaire ajoute ses propres combinaisons et bonus, puis retire chaque carte encore en main. Une grosse main de figures et de jokers peut lui coûter cher.",
        },
      ],
    },
    {
      heading: "Gagner la partie",
      blocks: [
        {
          type: "p",
          text: "Les scores se cumulent d'une manche à l'autre. La partie se termine quand quelqu'un atteint **2005** (ou **1005** en partie rapide) ; le meilleur score gagne. Jouez-y dans [Burraco](/fr/jeux/burraco/), et consultez [comment gagner au Burraco](/fr/guides/comment-gagner-au-burraco/) pour marquer plus vite.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien vaut un burraco ?",
      "Un burraco propre rapporte +200 et un sale +100, en plus de la valeur de ses cartes.",
    ],
    [
      "Combien vaut un joker au Burraco ?",
      "30 points, la carte la plus précieuse. Un 2 vaut 20 et un as 15.",
    ],
    [
      "Que se passe-t-il si je ne prends jamais le pozzetto ?",
      "Vous perdez 100 points à la fin de la manche.",
    ],
    [
      "Les cartes de ma main comptent-elles contre moi ?",
      "Oui, à leur valeur. C'est pourquoi il faut poser les cartes hautes avant la fin de la manche.",
    ],
    [
      "Jusqu'à quel score joue-t-on ?",
      "2005 pour une partie complète, ou 1005 pour une partie rapide.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-strategy"],
};

export default article;
