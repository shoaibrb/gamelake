import type { TranslatedArticle } from "../types";

/** A Golf hole in progress, column by column from the top card to the bottom (playable) one. */
const MID = [
  ["Q♣", "3♦", "9♠"],
  ["K♦", "5♣", "6♠", "7♦"],
  ["2♣", "J♥", "6♣"],
  ["A♦", "10♠", "4♥", "5♦"],
  ["8♣", "3♠", "4♣"],
  ["J♠", "10♦"],
  ["K♥", "2♦", "Q♥", "3♣"],
];

const article: TranslatedArticle = {
  source: "golf-solitaire-strategy",
  slug: "strategie-solitaire-golf",
  game: "golf",
  title: "Stratégie au Solitaire Golf : 7 astuces pour vider plus de trous",
  seoTitle: "Stratégie Solitaire Golf : 7 astuces | GameLake",
  description:
    "Solitaire Golf : préparez la plus longue série, attaquez les hautes colonnes, comptez les rangs, gardez vos cartes pont et piochez au bon moment.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Le secret du Solitaire Golf, c'est de **préparer toute la série avant de jouer la première carte**. Quand deux cartes vont sur la défausse, suivez chacune quelques cartes plus loin et prenez celle qui mène le plus loin. Attaquez d'abord les **colonnes les plus hautes**, **comptez combien de cartes de chaque rang il reste** et gardez les **cartes pont** pour plus tard. Ne piochez que lorsqu'aucun coup n'aide, car chaque carte de pioche économisée est un coup de moins sur votre score.",
  sections: [
    {
      heading: "1. Suivez chaque choix jusqu'au bout de sa série",
      blocks: [
        {
          type: "p",
          text: "Au Golf, tout se joue sur les choix. Souvent, deux ou trois cartes du bas vont sur la défausse, et chacune ouvre un chemin différent, puisqu'elle change la carte du dessus et dégage une nouvelle carte dans sa colonne. Avant de toucher, suivez chaque chemin de tête jusqu'à ce qu'il s'arrête. La carte qui lance la plus longue série est généralement la bonne.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 9 }, { card: "8♥" }, null, null, null, null, null],
            topLabels: [
              { from: 0, to: 0, text: "Pioche" },
              { from: 1, to: 1, text: "Défausse" },
            ],
            columns: MID.map((up) => ({ up })),
            ring: ["c1"],
            warn: ["c0"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "Un trou de Golf en cours avec le 8 de cœur sur la défausse. Le 9 de pique en bas de la colonne 1 est entouré en orange ; le 7 de carreau en bas de la colonne 2 est entouré en vert citron, avec une flèche vers la défausse.",
          caption: "Le 9♠ et le 7♦ vont tous deux sur le 8♥. Le 9♠ mène au 10♦ et au J♠, puis s'arrête. Le 7♦ lance une série de neuf.",
        },
        {
          type: "p",
          text: "Voici la série à partir du 7♦ (règles du niveau Moyen) : **7♦, 6♠, 5♣, 6♣, 5♦, 4♥, 3♣, 4♣, 3♠**. Elle descend, remonte, redescend et prend des cartes dans cinq colonnes. La chaîne 9♠, 10♦, J♠ ne disparaît pas : elle attend un 8 ou un 10 qui sortira plus tard de la pioche.",
        },
        {
          type: "tip",
          text: "N'oubliez pas qu'une série peut changer de sens à tout moment. Après un 5 sur un 6 peut venir un autre 6 : une colonne de 5 et de 6 peut fondre en zigzag.",
        },
      ],
    },
    {
      heading: "2. Attaquez d'abord les hautes colonnes",
      blocks: [
        {
          type: "p",
          text: "Une colonne de cinq cache quatre cartes inaccessibles, alors qu'une colonne d'une ou deux cartes est presque finie. Quand deux coups se valent, prenez la carte de la **colonne la plus haute** : elle dégage une carte que vous ne pouviez pas encore utiliser et laisse les colonnes courtes pour finir le trou. Les colonnes qui restent hautes jusqu'au bout sont la cause la plus fréquente de cartes en trop.",
        },
      ],
    },
    {
      heading: "3. Comptez les rangs qui restent",
      blocks: [
        {
          type: "p",
          text: "Chaque rang compte exactement **quatre cartes**. Jetez un œil à la défausse en jouant : si trois 8 sont déjà partis, un 9 en bas d'une colonne n'a plus qu'un seul 8 dans tout le jeu où se poser, en plus des 10. Les cartes dont les voisines s'épuisent sont celles qui restent bloquées : sortez-les tant que vous le pouvez.",
        },
        {
          type: "ul",
          items: [
            "Surveillez les **lacunes** : une fois les quatre 6 partis, un 5 ne peut plus aller que sur un 4 et un 7 que sur un 8, donc les petites et les grandes cartes ne peuvent plus se rejoindre dans une même série.",
            "Une carte recouverte par sa propre voisine ne pose pas de problème : dans une colonne avec un 7 juste au-dessus d'un 8, jouer le 8 permet au 7 de suivre aussitôt.",
            "En Moyen et en Difficile, les rois et les as sont les plus durs à placer : un as ne va que sur un 2, et un roi que sur une dame.",
          ],
        },
      ],
    },
    {
      heading: "4. Gardez vos cartes pont",
      blocks: [
        {
          type: "p",
          text: "Certaines cartes sont des **ponts** : le seul moyen de relier deux parties de la table. Si le seul 9 libre est ce qui relie les 8 d'un côté aux 10 de l'autre, le jouer trop tôt dans une courte série peut couper la table en deux. Parfois, le meilleur coup est de **piocher alors qu'une carte convient** et de garder le pont pour le moment où il lancera une longue série.",
        },
        {
          type: "p",
          text: "C'est le coup que les débutants voient le moins, et c'est exactement ce que signale **Apprends-moi** quand il dit qu'une carte convient, mais que la jouer maintenant vous bloquera plus tard.",
        },
      ],
    },
    {
      heading: "5. Quand piocher",
      blocks: [
        {
          type: "p",
          text: "La pioche est votre seule source de nouveaux points de départ, et elle ne se parcourt qu'une fois. Utilisez-la avec soin :",
        },
        {
          type: "ol",
          items: [
            "Avant de piocher, comparez **toutes** les cartes du bas avec la défausse. On rate facilement une carte dans la colonne 7 en fixant la colonne 1.",
            "Piochez quand **rien ne convient**, ou quand le seul coup gaspillerait une carte pont.",
            "Pas de panique quand la pioche s'amenuise : une table vidée fait un bon score même avec une seule carte de pioche restante.",
            "Une fois les colonnes vides, chaque carte de pioche inutile vaut **moins un**. Un trou vidé avec 6 cartes en réserve fait −6, souvent bien sous le par.",
          ],
        },
      ],
    },
    {
      heading: "6. Prévoyez les rois",
      blocks: [
        {
          type: "p",
          text: "La façon de gérer les rois dépend du niveau. En **Facile**, le roi et l'as se suivent : un roi n'est qu'un maillon de plus (Q–K–A–2). En **Moyen** et dans le mode **Du jour**, seule une dame va sur un roi, donc les rois sont presque en bout de chemin. En **Difficile**, rien ne va sur un roi : en jouer un arrête votre série sur-le-champ.",
        },
        {
          type: "tip",
          text: "En Difficile, jouez le roi comme **dernière carte d'une série**, quand vous alliez piocher de toute façon. Joué au milieu, il gâche le reste de la série.",
        },
      ],
    },
    {
      heading: "7. Apprenez avec Apprends-moi et Annuler",
      blocks: [
        {
          type: "p",
          text: "Chaque donne de GameLake a été vérifiée par un solveur : les 35 cartes peuvent toujours être vidées. En cas de doute, touchez **Apprends-moi** : Hops met en évidence le coup qui vide encore la table et l'explique en une ligne. Quand un trou se retrouve sans coup possible, utilisez **Annuler** pour revenir au dernier grand choix et essayez l'autre carte. Après quelques trous comme ça, vous verrez les séries par vous-même.",
        },
        {
          type: "p",
          text: "Vous débutez ? Commencez par [les règles du Solitaire Golf](/fr/guides/regles-solitaire-golf/). Pour d'autres parties au rang près, essayez la [stratégie du Solitaire TriPeaks](/fr/guides/strategie-solitaire-tripeaks/), ou planifiez autrement avec la [stratégie du solitaire Pyramide](/fr/guides/strategie-pyramide-solitaire/) et les [astuces du Spider Solitaire](/fr/guides/astuces-spider-solitaire/). Puis [jouez au Solitaire Golf](/fr/jeux/solitaire-golf/) et voyez jusqu'où vous descendez sous le par.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie au Solitaire Golf ?",
      "Préparez chaque série avant de la commencer : quand deux cartes conviennent, suivez-les toutes les deux quelques cartes plus loin et prenez celle qui mène le plus loin. Videz d'abord les hautes colonnes, surveillez les rangs qui s'épuisent et gardez les cartes pont pour les longues séries.",
    ],
    [
      "Quand faut-il piocher au Solitaire Golf ?",
      "Quand aucune carte du bas ne convient, ou quand la seule qui convient est un pont dont vous aurez besoin plus tard. Chaque carte de pioche inutilisée compte moins un une fois les colonnes vidées.",
    ],
    [
      "Faut-il parfois piocher alors qu'une carte convient ?",
      "Oui. Si jouer la carte maintenant ne lance qu'une courte série et en coupe une plus longue plus tard, piocher d'abord la préserve. Apprends-moi signale ces moments-là.",
    ],
    [
      "Qu'est-ce qu'un bon score au Solitaire Golf ?",
      "Tout score égal ou inférieur au par du trou (3, 4 ou 5). Vider les 35 cartes donne 0 ou moins, donc toute table vidée bat le par.",
    ],
    [
      "Le Solitaire Golf, c'est de la chance ou de l'adresse ?",
      "Les deux. L'ordre de la pioche relève de la chance, mais la carte que vous choisissez quand plusieurs conviennent relève de l'adresse, et c'est elle qui décide de la plupart des trous. Sur GameLake, chaque donne peut être vidée : en planifiant bien, chaque trou peut être gagné.",
    ],
  ],
  related: ["how-to-play-golf-solitaire", "tripeaks-solitaire-strategy", "pyramid-solitaire-strategy", "spider-solitaire-strategy"],
};

export default article;
