import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-okey",
  slug: "regles-okey",
  game: "okey",
  title: "Règles de l'Okey : comment jouer au jeu de tuiles turc",
  seoTitle: "Règles de l'Okey : tuiles, okey et points | GameLake",
  description:
    "Règles de l'Okey pour débutants : les 106 tuiles, l'indicateur et l'okey joker, la donne, prendre et jeter, suites, séries, sept paires, finir et compter.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "L'Okey est un jeu de tuiles turc pour **quatre joueurs** avec **106 tuiles** : les nombres de 1 à 13 en quatre couleurs, deux de chaque, plus deux faux jokers. Chaque joueur reçoit 14 tuiles (le premier joueur 15). À votre tour, vous **prenez une tuile** au centre ou celle que le joueur à votre gauche vient de jeter, puis vous **en jetez une**. Le premier à ranger ses **14 tuiles en suites et en séries**, ou en **sept paires**, gagne la manche. L'**okey**, la tuile qui suit l'indicateur retourné, est joker.",
  sections: [
    {
      heading: "Les tuiles",
      blocks: [
        {
          type: "p",
          text: "Un jeu d'Okey compte **106 tuiles** : les nombres de **1 à 13** en **quatre couleurs** (rouge, jaune, bleu et noir), **deux de chaque**, soit 104, plus **deux faux jokers** (en turc, sahte okey). Les joueurs s'installent autour d'une table, chacun avec son chevalet (ıstaka).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Rouge", tiles: ["r1", "r2", "r3", "r4", "r5", "r6", "r7"] },
              { label: "Jaune", tiles: ["y1", "y2", "y3", "y4", "y5", "y6", "y7"] },
              { label: "Bleu", tiles: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"] },
              { label: "Noir", tiles: ["k1", "k2", "k3", "k4", "k5", "k6", "k7"] },
              { label: "Faux jokers", tiles: ["J", "J"] },
            ],
          },
          alt: "Des tuiles d'Okey de 1 à 7 dans les quatre couleurs : rouge avec un point, jaune avec un triangle, bleu avec un carré et noir avec un losange, et en dessous deux faux jokers avec une étoile verte.",
          caption: "Quatre couleurs de 1 à 13 (ici de 1 à 7), deux exemplaires de chaque tuile et deux faux jokers.",
        },
      ],
    },
    {
      heading: "L'indicateur et l'okey",
      blocks: [
        {
          type: "p",
          text: "Après la donne, une tuile est retournée face visible : l'**indicateur** (gösterge). La tuile **suivante dans la même couleur** est l'**okey** de la manche, et ses deux exemplaires sont des **jokers** : ils remplacent n'importe quelle tuile dont vous avez besoin. Après 13 vient 1 : si l'indicateur est un 13 noir, l'okey est le 1 noir.",
        },
        {
          type: "diagram",
          diagram: { kind: "okey", indicator: "y7", okey: "y8", rows: [{ tiles: ["b4", "b5", "y8", "b7"], sets: [[0, 3]] }], wild: ["0,2"] },
          alt: "L'indicateur, un 7 jaune, avec une flèche vers l'okey, un 8 jaune cerclé d'or. En dessous, une suite de 4 bleu, 5 bleu, le 8 jaune qui joue le 6 bleu, et 7 bleu, soulignée en vert anis.",
          caption: "Indicateur 7 jaune, donc l'okey est le 8 jaune. Ici, il remplace le 6 bleu qui manque.",
        },
        {
          type: "p",
          text: "Les deux **faux jokers** ne sont pas des jokers : chacun vaut **le nombre et la couleur de l'okey lui-même**. Si l'okey est le 8 jaune, un faux joker est tout simplement un 8 jaune.",
        },
      ],
    },
    {
      heading: "La donne",
      blocks: [
        {
          type: "p",
          text: "Toutes les tuiles sont mélangées face cachée puis empilées. Le premier joueur reçoit **15 tuiles** et les autres **14**. Les tuiles restantes forment la pioche du centre. Le premier joueur ouvre la partie en **jetant** une tuile, il lui en reste donc 14 aussi.",
        },
      ],
    },
    {
      heading: "Un tour : prendre une tuile, en jeter une",
      blocks: [
        {
          type: "ol",
          items: [
            "**Prenez une tuile** : celle du dessus de la pioche du centre, ou celle que le joueur à votre **gauche** vient de jeter.",
            "**Rangez votre chevalet.** Regroupez vos tuiles en combinaisons au fil du jeu.",
            "**Jetez une tuile** face visible à votre droite. Le joueur suivant peut la prendre.",
          ],
        },
        {
          type: "p",
          text: "On joue vers la **droite** (dans le sens inverse des aiguilles d'une montre), comme le veut l'usage en Turquie. Vous finissez toujours votre tour avec 14 tuiles.",
        },
      ],
    },
    {
      heading: "Suites, séries et paires",
      blocks: [
        {
          type: "ul",
          items: [
            "**Suite (seri) :** 3 tuiles ou plus **d'une même couleur qui se suivent**, comme 4-5-6 rouge. Le 1 peut suivre le 13 (12-13-1), mais une suite ne fait pas le tour (13-1-2 n'est pas permis).",
            "**Série (per) :** 3 ou 4 tuiles du **même nombre dans des couleurs différentes**, comme 9 rouge, 9 bleu, 9 noir. Deux tuiles de la même couleur ne peuvent pas être dans une même série.",
            "**Sept paires (çift) :** au lieu de suites et de séries, vous pouvez terminer avec **sept paires** de tuiles identiques.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Suite", tiles: ["r4", "r5", "r6", "r7"], sets: [[0, 3]] },
              { label: "Suite (13-1)", tiles: ["b12", "b13", "b1"], sets: [[0, 2]] },
              { label: "Série", tiles: ["r9", "b9", "k9"], sets: [[0, 2]] },
              { label: "Pas une série", tiles: ["y3", "y3", "k3"] },
            ],
            warn: ["3,0", "3,1"],
          },
          alt: "Quatre rangées. Une suite de 4, 5, 6, 7 rouges. Une suite de 12, 13, 1 bleus. Une série de 9 rouge, bleu et noir. Et 3 jaune, 3 jaune, 3 noir, avec les deux 3 jaunes cerclés d'orange.",
          caption: "Une suite, c'est une couleur qui se suit ; une série, un nombre en couleurs différentes. Deux 3 jaunes ne peuvent pas aller dans la même série.",
        },
      ],
    },
    {
      heading: "Terminer la manche",
      blocks: [
        {
          type: "p",
          text: "Si, après avoir pris une tuile, vos **14 tuiles forment toutes des combinaisons** (ou sept paires), posez votre 15e tuile face cachée sur la pioche du centre et montrez votre chevalet : vous avez **terminé** (bitirmek) et gagné la manche.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            indicator: "k10",
            okey: "k11",
            rows: [
              { tiles: ["r3", "r4", "r5", "", "y7", "b7", "k7", "r7"], sets: [[0, 2], [4, 7]] },
              { tiles: ["b10", "k11", "b12", "b13", "", "k1", "k2", "k3"], sets: [[0, 3], [5, 7]], note: "✓" },
            ],
            wild: ["1,1"],
          },
          alt: "Un chevalet complet avec l'indicateur 10 noir et l'okey 11 noir. Rangée du haut : 3-4-5 rouges et quatre 7 de quatre couleurs. Rangée du bas : 10 bleu, l'okey 11 noir qui joue le 11 bleu, 12 bleu, 13 bleu, puis 1-2-3 noirs. Chaque combinaison est soulignée.",
          caption: "Quatorze tuiles en quatre combinaisons, l'okey comblant le trou de la suite bleue. Il est temps de terminer.",
        },
        {
          type: "p",
          text: "Si la pioche du centre est vide avant que quelqu'un termine, la manche est nulle et personne ne perd de points.",
        },
      ],
    },
    {
      heading: "Compter les points",
      blocks: [
        {
          type: "p",
          text: "L'Okey se compte de bien des façons selon les cafés. La partie aux points la plus courante, celle de GameLake, fonctionne ainsi :",
        },
        {
          type: "table",
          head: ["Ce qui s'est passé", "Chaque autre joueur perd"],
          rows: [
            ["Une fin normale", "2 points"],
            ["Terminer en jetant l'okey", "4 points"],
            ["Terminer avec sept paires", "4 points"],
            ["Sept paires et l'okey jeté", "8 points"],
            ["Montrer le jumeau de l'indicateur à son premier tour", "1 point"],
          ],
          caption: "Tout le monde commence avec 20 points (10 en partie courte).",
        },
        {
          type: "p",
          text: "La partie s'arrête quand quelqu'un tombe à **0**, et le joueur au **meilleur score** gagne.",
        },
      ],
    },
    {
      heading: "Montrer l'indicateur",
      blocks: [
        {
          type: "p",
          text: "Si vous avez **l'autre exemplaire de la tuile indicatrice**, vous pouvez la montrer à votre **premier tour** : chaque autre joueur perd 1 point. Après votre premier tour, c'est trop tard.",
        },
      ],
    },
    {
      heading: "Jouer à l'Okey en ligne",
      blocks: [
        {
          type: "p",
          text: "[L'Okey de GameLake](/fr/jeux/okey/) vous installe à une table avec Hops la grenouille et ses amis de la mare, Pip et Shelly, sur trois niveaux. Touchez **Suites**, **Séries** ou **Paires** pour trier votre chevalet, faites glisser les tuiles pour les ranger et appuyez sur **Apprends-moi** pour que Hops vous montre la tuile à prendre ou à jeter. Vous pouvez aussi inviter jusqu'à trois amis en ligne. Notre [guide de stratégie de l'Okey](/fr/guides/strategie-okey/) explique comment gagner plus de manches.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien y a-t-il de tuiles à l'Okey ?",
      "106 : les nombres de 1 à 13 en quatre couleurs, deux de chaque (104), plus deux faux jokers.",
    ],
    [
      "Comment trouver la tuile okey ?",
      "Regardez l'indicateur retourné. L'okey est la tuile suivante dans la même couleur ; après 13 vient 1. Les deux exemplaires de l'okey sont des jokers.",
    ],
    [
      "Qu'est-ce que le faux joker à l'Okey ?",
      "Une tuile marquée d'une étoile ou d'un trèfle qui vaut le nombre et la couleur de l'okey lui-même. Ce n'est pas un joker.",
    ],
    [
      "Le 13 et le 1 peuvent-ils être dans la même suite ?",
      "Oui, 12-13-1 est une suite. Mais une suite ne fait pas le tour : 13-1-2 n'est pas permis.",
    ],
    [
      "Combien de tuiles faut-il pour terminer à l'Okey ?",
      "Quatorze tuiles en suites et en séries (ou sept paires), plus une quinzième tuile que vous posez au centre pour terminer.",
    ],
    [
      "L'Okey, c'est la même chose que l'Okey 101 ?",
      "Non. À l'Okey 101, on pose ses combinaisons sur la table dès qu'elles totalisent 101 points. L'Okey classique se gagne en complétant tout son chevalet.",
    ],
  ],
  related: ["okey-strategy", "how-to-play-dominoes", "how-to-play-mahjong-solitaire"],
};

export default article;
