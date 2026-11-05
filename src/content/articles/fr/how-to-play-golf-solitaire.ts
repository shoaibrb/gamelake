import type { CardsDiagram, TranslatedArticle } from "../types";

/** A Golf deal, column by column from the top card to the bottom (playable) one. */
const DEAL = [
  ["K♠", "4♦", "9♣", "2♥", "7♣"],
  ["3♣", "J♥", "6♠", "Q♦", "5♥"],
  ["8♦", "A♠", "10♣", "4♥", "9♦"],
  ["6♦", "Q♣", "2♠", "J♣", "8♠"],
  ["A♥", "7♦", "K♣", "3♥", "10♠"],
  ["5♣", "9♠", "4♣", "7♥", "J♦"],
  ["10♥", "2♣", "8♣", "A♦", "6♥"],
];

const piles: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [{ backs: 16 }, { card: "6♣" }, null, null, null, null, null],
  topLabels: [
    { from: 0, to: 0, text: "Pioche" },
    { from: 1, to: 1, text: "Défausse" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-golf-solitaire",
  slug: "regles-solitaire-golf",
  game: "golf",
  title: "Règles du Solitaire Golf : comment jouer, score et par",
  seoTitle: "Règles du Solitaire Golf : comment jouer | GameLake",
  description:
    "Règles du Solitaire Golf : sept colonnes de cinq, une carte au-dessus ou en dessous sur la défausse, la pioche, rois et as, le par et neuf trous.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Au Solitaire Golf, on pose **35 cartes face visible en sept colonnes de cinq** et on les vide sur une seule défausse. La carte du bas de n'importe quelle colonne peut aller sur la défausse si elle est **d'un rang au-dessus ou en dessous** de la carte du dessus, quelle que soit la couleur : un 7 va sur un 6 ou un 8. Si rien ne va, vous retournez une nouvelle carte de la pioche. Comme au vrai golf, **moins, c'est mieux** : chaque trou compte les cartes que vous laissez.",
  sections: [
    {
      heading: "La mise en place",
      blocks: [
        {
          type: "p",
          text: "Le Golf se joue avec un jeu de 52 cartes. Posez **sept colonnes de cinq cartes**, toutes face visible et décalées pour qu'on les lise toutes : 35 cartes en tout. Les **17 autres cartes** forment la pioche. Retournez la première pour commencer la **défausse**, ce qui laisse 16 cartes dans la pioche.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", ...piles, columns: DEAL.map((up) => ({ up })), numbers: true },
          alt: "Une donne de Solitaire Golf : sept colonnes de cinq cartes face visible. Au-dessus, la pioche face cachée et la défausse avec le 6 de trèfle sur le dessus.",
          caption: "Une nouvelle donne : sept colonnes de cinq, la pioche, et le 6♣ qui commence la défausse.",
        },
        {
          type: "p",
          text: "Sur GameLake, la pioche et la défausse sont sous les colonnes, et un petit badge sur la pioche indique combien de cartes il lui reste.",
        },
      ],
    },
    {
      heading: "La règle : un rang au-dessus ou en dessous",
      blocks: [
        {
          type: "p",
          text: "Seule **la carte du bas de chaque colonne** (celle que rien ne recouvre) peut bouger. Elle va sur la défausse si elle est **exactement d'un rang au-dessus ou en dessous** de la carte du dessus. Ni la couleur (pique, cœur…) ni le rouge ou le noir ne comptent. Elle devient alors la nouvelle carte du dessus, et la suivante doit aller sur elle.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...piles,
            columns: DEAL.map((up) => ({ up })),
            ring: ["c0", "c1"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "La même donne. Le 7 de trèfle en bas de la colonne 1 et le 5 de cœur en bas de la colonne 2 sont entourés en vert citron, et une flèche pose le 5 de cœur sur le 6 de trèfle de la défausse.",
          caption: "Sur le 6♣, vous pouvez jouer le 7♣ ou le 5♥. Chaque carte jouée dégage celle qui est au-dessus.",
        },
        {
          type: "p",
          text: "Vous pouvez donc monter et descendre à votre guise : 6, 5, 6, 7, 8, 7… Chaque carte jouée, c'est une carte de moins sur la table, et une suite de coups sans toucher à la pioche s'appelle une **série**. Touchez une carte libre pour la jouer, ou faites-la glisser sur la défausse. En **Facile**, les cartes qui conviennent s'allument.",
        },
      ],
    },
    {
      heading: "Rois et as à chaque niveau",
      blocks: [
        {
          type: "p",
          text: "Les deux bouts du jeu sont l'endroit où les règles du Golf varient le plus d'une table à l'autre. GameLake utilise une règle du roi différente à chaque niveau, de la plus douce à la plus stricte des règles traditionnelles :",
        },
        {
          type: "table",
          head: ["Niveau", "Sur un roi", "Sur un as", "La règle"],
          rows: [
            ["Facile", "Dame ou as", "2 ou roi", "Le roi et l'as se suivent (Q–K–A–2)"],
            ["Moyen", "Dame", "2", "Rien ne boucle"],
            ["Difficile", "Rien", "2", "Un roi sur la défausse arrête la série"],
          ],
          caption: "Le trou du jour suit les règles du niveau Moyen. Un roi peut toujours aller sur une dame.",
        },
        {
          type: "tip",
          text: "En Difficile, un roi sur la défausse vous oblige à piocher ensuite. Jouez les rois quand rien d'autre ne va de toute façon.",
        },
      ],
    },
    {
      heading: "La pioche",
      blocks: [
        {
          type: "p",
          text: "Quand aucune carte du bas ne convient, touchez la pioche : sa carte du dessus se retourne sur la défausse et devient la carte sur laquelle jouer. La pioche ne se parcourt **qu'une seule fois**, il n'y a pas de redistribution. Vous pouvez aussi piocher alors qu'une carte convient, et c'est parfois le coup le plus malin (voir le [guide de stratégie](/fr/guides/strategie-solitaire-golf/)).",
        },
        {
          type: "p",
          text: "Le trou se termine quand les colonnes sont vides, ou quand la pioche est épuisée et qu'aucune carte du bas ne va sur la défausse.",
        },
      ],
    },
    {
      heading: "Le score d'un trou",
      blocks: [
        {
          type: "p",
          text: "Le Golf se compte comme le golf : **moins, c'est mieux**. Un trou compte **un point par carte restée dans les colonnes**. Si vous videz les 35, il compte **moins un par carte de pioche dont vous n'avez pas eu besoin**.",
        },
        {
          type: "table",
          head: ["Comment le trou s'est terminé", "Score"],
          rows: [
            ["4 cartes restent dans les colonnes", "4"],
            ["1 carte reste dans les colonnes", "1"],
            ["Colonnes vidées avec la dernière carte de la pioche", "0"],
            ["Colonnes vidées avec 5 cartes de pioche en réserve", "−5"],
          ],
          caption: "Le meilleur trou possible fait −16 : toutes les cartes parties sans retourner une seule carte de la pioche.",
        },
        {
          type: "p",
          text: "Chaque trou a aussi un **par de 3, 4 ou 5** : à peu près le score d'un joueur régulier sur cette donne. Faites un de moins et le jeu parle de **Birdie**, deux de moins d'**Eagle** ; un de plus, c'est un **Bogey**, deux de plus un **Double bogey**.",
        },
      ],
    },
    {
      heading: "Un parcours de neuf trous",
      blocks: [
        {
          type: "p",
          text: "Un parcours fait **neuf trous**, chacun avec une donne différente. La barre au-dessus de la table indique le **Trou** (1/9, 2/9…), son **Par** et votre score par rapport au par jusqu'ici (E veut dire à égalité). La **Carte de score** sous la table se remplit trou après trou : les trous sous le par sont entourés, ceux au-dessus du par encadrés, et le **Total** est au bout. Après chaque trou, touchez **Trou suivant**.",
        },
        {
          type: "ul",
          items: [
            "Finissez le parcours **dans le par ou en dessous** pour le gagner. Au-dessus du par, le parcours compte quand même comme terminé.",
            "**Annuler** reprend des coups pendant un trou. Si un trou se retrouve sans coup possible, vous pouvez encore annuler et essayer autrement ; un trou vidé est inscrit pour de bon.",
            "**Nouveau parcours** distribue neuf nouveaux trous.",
          ],
        },
      ],
    },
    {
      heading: "Niveaux, trou du jour et Apprends-moi",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Règle du roi", "Donnes"],
          rows: [
            ["Facile", "Le roi et l'as se suivent", "Les donnes les plus douces ; les cartes qui conviennent s'allument"],
            ["Moyen", "Une dame peut aller sur un roi", "Toutes les donnes que le solveur peut vider"],
            ["Difficile", "Rien sur un roi", "Des donnes plus dures, par 4 ou 5"],
            ["Du jour", "Comme Moyen", "Un trou, le même pour tout le monde chaque jour"],
          ],
        },
        {
          type: "p",
          text: "Beaucoup de donnes de Golf au hasard ne peuvent pas être vidées. Chaque donne de GameLake a été **vérifiée par un solveur** selon les règles de son niveau : les 35 cartes peuvent toujours partir. Le **trou du jour** ne compte comme réussi que si vous videz toutes les cartes ; si vous êtes bloqué, rejouez le trou ou annulez quelques coups.",
        },
        {
          type: "p",
          text: "Bloqué ? Touchez **Apprends-moi**. Hops demande au solveur le coup qui garde la table vidable, le met en évidence et explique pourquoi en une ligne, par exemple qu'il lance la série la plus longue ou dégage une carte utile. S'il n'est plus possible de tout vider, il montre le coup qui laisse le moins de cartes.",
        },
      ],
    },
    {
      heading: "Un premier trou, pas à pas",
      blocks: [
        {
          type: "ol",
          items: [
            "Regardez la carte du dessus de la défausse et repérez toutes les cartes du bas qui sont d'un rang au-dessus ou en dessous.",
            "Avant de toucher, suivez chaque choix quelques cartes plus loin : lequel prolonge la série le plus longtemps ?",
            "Jouez la série jusqu'à ce que rien ne convienne.",
            "Retournez une carte de la pioche et regardez de nouveau.",
            "Recommencez jusqu'à ce que les colonnes soient vides ou la pioche épuisée, puis touchez **Trou suivant**.",
          ],
        },
        {
          type: "p",
          text: "Envie d'aller plus loin ? La [stratégie du Solitaire Golf](/fr/guides/strategie-solitaire-golf/) explique comment préparer de longues séries et quand piocher. Si ce genre de jeu vous plaît, le [Solitaire TriPeaks](/fr/guides/regles-solitaire-tripeaks/) utilise la même règle du rang au-dessus ou en dessous sur trois pics, et le [solitaire Pyramide](/fr/guides/regles-pyramide-solitaire/) associe des cartes dont la somme fait 13. Ou [jouez au Solitaire Golf](/fr/jeux/solitaire-golf/) tout de suite.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment jouer au Solitaire Golf ?",
      "Posez sept colonnes de cinq cartes face visible et retournez une carte de la pioche sur la défausse. Posez la carte du bas de n'importe quelle colonne sur la défausse si elle est d'un rang au-dessus ou en dessous de la carte du dessus, quelle que soit la couleur. Si rien ne va, retournez une nouvelle carte. Videz les colonnes pour le meilleur score.",
    ],
    [
      "Comment se compte le score au Solitaire Golf ?",
      "Moins, c'est mieux. Un trou compte un point par carte restée dans les colonnes. Si vous les videz toutes, chaque carte de pioche inutilisée compte moins un. Sur GameLake, un parcours fait neuf trous, chacun avec un par de 3, 4 ou 5.",
    ],
    [
      "Peut-on poser un roi sur un as au Solitaire Golf ?",
      "Seulement en Facile, où le roi et l'as se suivent. En Moyen (et dans le mode Du jour) rien ne boucle, mais une dame peut aller sur un roi. En Difficile, rien ne va sur un roi.",
    ],
    [
      "La couleur compte-t-elle au Solitaire Golf ?",
      "Non. Seul le rang compte : n'importe quel 8 va sur n'importe quel 7 ou 9.",
    ],
    [
      "Peut-on parcourir la pioche plusieurs fois ?",
      "Non. Au Golf, chaque carte de la pioche ne se retourne qu'une fois. Quand la pioche est vide et qu'aucune carte du bas ne convient, le trou est terminé.",
    ],
    [
      "Toutes les parties de Solitaire Golf sont-elles gagnables ?",
      "Pas toutes les donnes au hasard, surtout avec des règles strictes pour le roi. Chaque donne de GameLake a été vérifiée par un solveur selon les règles de son niveau : toutes les cartes peuvent toujours être vidées.",
    ],
  ],
  related: ["golf-solitaire-strategy", "how-to-play-tripeaks-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-solitaire"],
};

export default article;
