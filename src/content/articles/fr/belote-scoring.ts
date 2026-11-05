import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "belote-scoring",
  slug: "compter-points-belote",
  game: "belote",
  title: "Comment compter les points à la belote",
  seoTitle: "Compter les points à la belote | GameLake",
  description:
    "Compter les points à la belote : valeur des cartes à l'atout et hors atout, dix de der, belote-rebelote, dedans, litige, capot et annonces.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Pour compter les points à la belote, chaque équipe additionne les cartes de ses plis : à l'atout, **valet 20, 9 14, as 11, 10 10, roi 4 et dame 3** ; hors atout, **as 11, 10 10, roi 4, dame 3 et valet 2**. L'équipe qui fait le dernier pli ajoute **10** (dix de der). Cela fait **162** par donne. **Belote-rebelote** ajoute 20. Si les preneurs font moins que la défense, ils sont **dedans** et la défense marque les 162 points.",
  sections: [
    {
      heading: "La valeur des cartes",
      blocks: [
        {
          type: "table",
          head: ["Carte", "Atout", "Hors atout"],
          rows: [
            ["Valet", "20", "2"],
            ["9", "14", "0"],
            ["As", "11", "11"],
            ["10", "10", "10"],
            ["Roi", "4", "4"],
            ["Dame", "3", "3"],
            ["8 et 7", "0", "0"],
          ],
          caption: "L'atout totalise 62 points, chaque autre couleur 30. Avec le dix de der : 62 + 3 × 30 + 10 = 162.",
        },
        {
          type: "tip",
          text: "Pour s'en souvenir : l'as, le 10, le roi et la dame valent partout la même chose (11, 10, 4, 3). Seuls le valet et le 9 changent : 20 et 14 à l'atout, 2 et 0 ailleurs.",
        },
      ],
    },
    {
      heading: "Compter une donne, étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "Chaque équipe **additionne les cartes** des plis qu'elle a remportés.",
            "L'équipe qui a fait le **dernier pli ajoute 10** (dix de der).",
            "Ajoutez **20 pour belote-rebelote** à l'équipe qui avait le roi et la dame d'atout.",
            "Ajoutez les **annonces**, si vous jouez avec.",
            "Vérifiez les preneurs : ont-ils marqué **plus que la défense** ?",
          ],
        },
        {
          type: "p",
          text: "Une astuce : ne comptez que les cartes d'une équipe et retirez-les de 162 pour l'autre. Beaucoup de joueurs arrondissent les scores à la dizaine à la fin de chaque donne, mais GameLake garde les points exacts.",
        },
      ],
    },
    {
      heading: "Fait, dedans et litige",
      blocks: [
        {
          type: "table",
          head: ["Preneurs", "Défense", "Résultat"],
          rows: [
            ["92", "70", "Fait : preneurs 92, défense 70"],
            ["72", "90", "Dedans : preneurs 0, défense 162"],
            ["81", "81", "Litige : défense 81, les 81 des preneurs vont au gagnant de la donne suivante"],
            ["92 + belote 20", "70", "Fait : preneurs 112, défense 70"],
          ],
          caption: "Les preneurs doivent faire plus que la défense, belote et annonces comprises.",
        },
        {
          type: "p",
          text: "Être **dedans**, c'est le grand risque quand on prend : la défense marque tous les points de la donne, plus toutes les annonces. Seule la belote-rebelote reste à l'équipe qui l'avait.",
        },
      ],
    },
    {
      heading: "Capot : les huit plis",
      blocks: [
        {
          type: "p",
          text: "Une équipe qui remporte **les 8 plis** fait **capot** et marque **252** au lieu de 162. L'autre équipe ne marque rien. C'est rare, mais ça vaut la peine d'essayer quand on a un très beau jeu à l'atout.",
        },
      ],
    },
    {
      heading: "Belote-rebelote",
      blocks: [
        {
          type: "p",
          text: "Le joueur qui a le **roi et la dame d'atout** ajoute **20 points** à son équipe, en annonçant « belote » avec la première carte et « rebelote » avec la seconde. Ces 20 points restent toujours à l'équipe qui les avait, même si elle est dedans.",
        },
      ],
    },
    {
      heading: "Les annonces",
      blocks: [
        {
          type: "table",
          head: ["Annonce", "Points"],
          rows: [
            ["Tierce : 3 cartes qui se suivent, même couleur", "20"],
            ["Cinquante : 4 qui se suivent", "50"],
            ["Cent : 5 qui se suivent", "100"],
            ["Carré de valets", "200"],
            ["Carré de 9", "150"],
            ["Carré d'as, de 10, de rois ou de dames", "100"],
          ],
          caption: "Les suites suivent l'ordre A R D V 10 9 8 7. Seule l'équipe qui a la meilleure annonce marque les siennes.",
        },
        {
          type: "p",
          text: "Les annonces sont facultatives. Sur GameLake, vous pouvez les activer avant la partie.",
        },
      ],
    },
    {
      heading: "Gagner la partie",
      blocks: [
        {
          type: "p",
          text: "Tenez un total cumulé. La première équipe à **1 000 points** à la fin d'une donne gagne ; si les deux dépassent ce score dans la même donne, le plus haut l'emporte. GameLake propose aussi des parties en 500 ou 1 500 et compte toutes les donnes pour vous. Pour les règles complètes, voyez [les règles de la belote](/fr/guides/regles-belote/), ou [jouez à la belote](/fr/jeux/belote/) avec Hops comme partenaire.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien vaut le valet d'atout à la belote ?",
      "20 points, plus que toute autre carte. Le 9 d'atout suit avec 14.",
    ],
    [
      "Combien de points y a-t-il dans une partie de belote ?",
      "162 par donne : 152 dans les cartes et 10 pour le dernier pli. Un capot vaut 252.",
    ],
    [
      "Que se passe-t-il si les deux équipes font 81 ?",
      "C'est un litige : la défense marque ses 81, et les 81 des preneurs vont à l'équipe qui gagne la donne suivante.",
    ],
    [
      "La belote compte-t-elle quand on est dedans ?",
      "Oui. La belote-rebelote reste toujours à l'équipe qui l'avait, même quand le reste de la donne va à la défense.",
    ],
    [
      "Combien de points faut-il pour gagner à la belote ?",
      "En général 1 000. Les parties courtes se jouent en 500, les longues en 1 500.",
    ],
  ],
  related: ["how-to-play-belote", "spades-scoring", "how-to-play-hearts"],
};

export default article;
