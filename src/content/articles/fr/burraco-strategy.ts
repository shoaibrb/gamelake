import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-strategy",
  slug: "comment-gagner-au-burraco",
  game: "burraco",
  title: "Comment gagner au Burraco : conseils de stratégie",
  seoTitle: "Comment gagner au Burraco : 7 conseils | GameLake",
  description:
    "Comment gagner au Burraco : quand prendre la défausse, bâtir un burraco propre, quand prendre le pozzetto, que défausser et comment fermer le premier.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Pour gagner au Burraco, bâtissez tôt un burraco propre, prenez la défausse quand elle prolonge une combinaison et prenez votre pozzetto avant la fin de la manche.** Un burraco propre vaut 200, le double d'un sale. Gardez jokers et 2 pour les trous que vous ne pouvez pas combler autrement, défaussez les cartes qui n'aident pas Hops et posez vos cartes hautes avant de fermer.",
  sections: [
    {
      heading: "1. Visez un burraco propre",
      blocks: [
        {
          type: "p",
          text: "Un burraco propre (sans joker) rapporte **+200** ; un sale rapporte +100. Commencez une suite d'une couleur et ajoutez des cartes naturelles. N'utilisez un joker que pour combler un trou que vous ne pouvez pas attendre, et réfléchissez à deux fois avant d'en mettre un dans une suite qui compte déjà 6 cartes.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["5♠", "6♠", "7♠", "8♠", "9♠", "10♠", "J♠"],
              },
            ],
          },
          alt: "Une suite de sept piques, du cinq au valet.",
          caption: "Sept piques naturels : un burraco propre.",
        },
      ],
    },
    {
      heading: "2. Prenez la pile quand ça vaut le coup",
      blocks: [
        {
          type: "p",
          text: "Une grosse défausse, ce sont des cartes en plus et des points en plus. Prenez-la quand sa carte du dessus **prolonge une combinaison** que vous avez déjà, ou en forme une nouvelle avec deux cartes de votre main. Méfiez-vous des petites piles qui ne vous donnent qu'une seule carte gênante.",
        },
        {
          type: "tip",
          text: "Hops prend en général une pile quand la carte du dessus va dans l'une de ses combinaisons. Ne défaussez pas de cartes qui vont dans les siennes.",
        },
      ],
    },
    {
      heading: "3. Ne jetez pas ce qui aide Hops",
      blocks: [
        {
          type: "p",
          text: "Avant de défausser, regardez les combinaisons de son côté. Une carte qui en prolonge une est un cadeau. Jetez une carte qui ne va nulle part sur la table et n'a pas de partenaire dans votre main. Ne défaussez jamais un joker sauf si vous y êtes vraiment obligé : cela offre une combinaison.",
        },
      ],
    },
    {
      heading: "4. Prenez tôt le pozzetto",
      blocks: [
        {
          type: "p",
          text: "Vider une fois votre main vous donne 11 cartes fraîches. Faites-le **avant** que la manche ne soit presque finie, car vous perdez **100 points** si elle se termine sans que vous l'ayez pris. Cela vous donne aussi plus de matière pour un burraco.",
        },
      ],
    },
    {
      heading: "5. Préparez votre fermeture",
      blocks: [
        {
          type: "p",
          text: "Il vous faut un burraco sur la table et votre pozzetto pris. Comptez les cartes de votre main : avec un burraco posé, vous pouvez poser toutes les cartes sauf une et défausser la dernière pour fermer et gagner **+100**. Sans burraco, gardez au moins deux cartes en main.",
        },
      ],
    },
    {
      heading: "6. Débarrassez-vous des cartes hautes",
      blocks: [
        {
          type: "p",
          text: "Chaque carte restant en main compte contre vous à sa valeur : un joker coûte 30, un 2 coûte 20, un as 15. Quand l'adversaire semble près de fermer, posez d'abord les as, les jokers et les figures, même dans de petites combinaisons.",
        },
      ],
    },
    {
      heading: "7. Utilisez Apprends-moi",
      blocks: [
        {
          type: "p",
          text: "Entraînez-vous contre Hops en Difficile dans [Burraco](/fr/jeux/burraco/) et appuyez sur **Apprends-moi** pour voir s'il faut piocher ou prendre la pile, quelles cartes poser et laquelle défausser, avec la raison en une ligne. Les règles sont nouvelles pour vous ? Commencez par [comment jouer au Burraco](/fr/guides/comment-jouer-au-burraco/) et [les points du Burraco](/fr/guides/points-burraco/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment gagner au Burraco ?",
      "Bâtissez un burraco propre, prenez tôt votre pozzetto, prenez la défausse quand elle prolonge une combinaison et fermez avant votre adversaire.",
    ],
    [
      "Quand dois-je prendre la défausse ?",
      "Quand sa carte du dessus va dans une combinaison existante ou en complète une nouvelle, surtout quand la pile est grosse.",
    ],
    [
      "Faut-il utiliser tôt les jokers et les 2 ?",
      "En général non. Gardez-les pour combler les trous que vous ne pouvez pas combler naturellement, afin que votre burraco reste propre.",
    ],
    [
      "Quelles cartes dois-je défausser ?",
      "Celles qui ne vont avec rien dans votre main ni dans les combinaisons de votre adversaire. Évitez de défausser des jokers.",
    ],
    [
      "Vaut-il la peine de fermer vite ?",
      "Oui, si vous avez un burraco : fermer rapporte +100 et laisse à votre adversaire des cartes en main qui comptent contre lui.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-scoring"],
};

export default article;
