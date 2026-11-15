import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-set-up-solitaire",
  slug: "mise-en-place-solitaire",
  game: "solitaire",
  title: "Mise en place du solitaire avec un vrai jeu de cartes",
  seoTitle: "Mise en place du solitaire (Klondike) | GameLake",
  description:
    "Disposer le solitaire avec un vrai jeu : 7 colonnes, 28 cartes, celles du dessus face visible, 24 dans la pioche. Pas à pas, avec un schéma et les règles.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mélangez un jeu classique de 52 cartes et distribuez **sept colonnes** de gauche à droite : 1 carte dans la première, 2 dans la deuxième, jusqu'à 7 dans la dernière, soit **28 cartes**. Seule la carte du dessus de chaque colonne est face visible. Les **24 cartes** restantes forment la pioche, face cachée, et vous laissez de la place au-dessus des colonnes pour quatre fondations.",
  sections: [
    {
      heading: "Le matériel",
      blocks: [
        {
          type: "p",
          text: "Le jeu qu'on appelle d'habitude le solitaire (ou la patience) est le **Klondike**, la version que la plupart des gens connaissent sur ordinateur. Il vous faut un jeu classique de 52 cartes sans les jokers, et une table assez grande pour une rangée de sept cartes plus une rangée au-dessus. C'est tout.",
        },
      ],
    },
    {
      heading: "Comment distribuer le solitaire, étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "**Mélangez** bien le jeu. Après une partie terminée, les cartes sont triées par couleur : mélangez-les donc plusieurs fois.",
            "**Premier passage :** posez une carte **face visible** pour commencer la première colonne, à gauche. Puis posez une carte **face cachée** sur chacun des six emplacements à sa droite. Vous avez maintenant sept colonnes d'une carte.",
            "**Deuxième passage :** sautez la première colonne. Posez une carte **face visible** sur la deuxième colonne, puis une **face cachée** sur chacune des colonnes trois à sept.",
            "**Continuez :** chaque passage commence une colonne plus à droite, avec la première carte face visible et les autres face cachée. Au septième passage, vous posez une seule carte face visible sur la septième colonne.",
            "**Vérifiez :** les colonnes doivent contenir 1, 2, 3, 4, 5, 6 et 7 cartes, chacune avec exactement une carte face visible sur le dessus. Cela fait 28 cartes.",
            "**Le talon (la pioche) :** posez les 24 cartes restantes face cachée au-dessus de la première colonne. Laissez à côté un espace pour la défausse (les cartes que vous retournez).",
            "**Les fondations :** laissez quatre emplacements au-dessus des colonnes de droite, un par couleur. Ils sont vides au départ.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "setup" },
          alt: "Disposition du solitaire. Rangée du haut : la pioche de 24 cartes face cachée, une défausse vide et quatre emplacements de fondation vides. En dessous : sept colonnes de 1 à 7 cartes de gauche à droite, chacune avec seulement sa carte du dessus face visible.",
          caption:
            "Une nouvelle donne : sept colonnes de 1 à 7 cartes (seule celle du dessus est visible), la pioche de 24 cartes en haut à gauche et quatre fondations vides en haut à droite.",
        },
        {
          type: "tip",
          text: "Distribuer une carte par colonne à chaque passage est la méthode traditionnelle. Si vous préférez distribuer chaque colonne d'un coup, c'est aussi bien avec un jeu bien mélangé : posez les cartes face cachée et retournez celle du dessus à la fin.",
        },
      ],
    },
    {
      heading: "Le nom de chaque partie",
      blocks: [
        {
          type: "table",
          head: ["Partie", "Où", "À quoi elle sert"],
          rows: [
            [
              "Colonnes (le tableau)",
              "Les sept colonnes",
              "C'est là que se joue l'essentiel. On y descend en alternant les couleurs.",
            ],
            [
              "Talon (pioche)",
              "Tas face cachée, en haut à gauche",
              "Les 24 cartes non distribuées. On les retourne quand on n'a plus de coups.",
            ],
            [
              "Défausse",
              "À côté de la pioche",
              "Les cartes retournées depuis la pioche. Sa carte du dessus est jouable.",
            ],
            [
              "Fondations",
              "Quatre emplacements, en haut à droite",
              "Une par couleur, montée de l'As au Roi. Remplissez les quatre pour gagner.",
            ],
          ],
        },
        {
          type: "p",
          text: "Donc, quand on demande **combien il y a de rangées au solitaire**, la réponse est **sept colonnes** dans le tableau (certains disent rangées ou piles), plus le talon (la pioche), la défausse et les quatre fondations au-dessus.",
        },
      ],
    },
    {
      heading: "Comment jouer une fois tout installé",
      blocks: [
        {
          type: "ul",
          items: [
            "**But :** placer les 52 cartes sur les quatre fondations, chaque couleur de l'As au Roi.",
            "**Construire dans les colonnes :** posez une carte sur une carte visible d'un rang au-dessus et de **couleur opposée**. Un 9 rouge va sur un 10 noir ; un 6 noir sur un 7 rouge.",
            "**Déplacer des suites :** vous pouvez déplacer toute une suite de cartes visibles d'un coup, du moment que sa carte du bas convient à l'endroit où vous la posez.",
            "**Retourner des cartes :** quand vous retirez la dernière carte visible d'une colonne, retournez la carte cachée qui se trouve dessous.",
            "**Colonnes vides :** seul un Roi, ou une suite qui commence par un Roi, peut aller dans une colonne vide.",
            "**La pioche :** retournez des cartes de la pioche sur la défausse. La carte du dessus de la défausse peut aller dans les colonnes ou sur une fondation. Quand la pioche est épuisée, retournez la défausse pour reformer une pioche.",
          ],
        },
        {
          type: "h3",
          text: "Tirer 1 ou tirer 3 ?",
        },
        {
          type: "p",
          text: "En **tirer 1**, vous retournez une carte de la pioche à la fois, et toutes les cartes apparaissent à chaque passage. En **tirer 3**, vous en retournez trois à la fois et seule celle du dessus est jouable : certaines cartes restent donc enfouies tant que l'ordre ne change pas. Tirer 1 est plus facile et c'est le meilleur choix pour apprendre. Certaines règles maison, et des systèmes de score comme celui de Las Vegas, limitent aussi le nombre de passages dans la pioche.",
        },
      ],
    },
    {
      heading: "Les erreurs de mise en place fréquentes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Trop de cartes face visible.** Seule la carte du dessus de chaque colonne commence face visible.",
            "**Le mauvais compte.** Si la pioche ne fait pas 24 cartes, une colonne a le mauvais nombre. Recomptez : de 1 à 7.",
            "**Les colonnes dans le mauvais sens.** La colonne d'une carte est à gauche et celle de sept à droite (l'inverser ne change rien au jeu, mais c'est la disposition standard que tout le monde décrit).",
            "**Garder les jokers.** Le solitaire classique se joue avec 52 cartes.",
          ],
        },
        {
          type: "p",
          text: "Envie d'éviter le mélange ? GameLake distribue pour vous, en tirer 1 en Facile et en Quotidien, en tirer 3 en Moyen et en Difficile, et chaque donne est vérifiée par un solveur pour pouvoir être gagnée. Quand vous serez prêt pour la stratégie, lisez [comment gagner au solitaire](/fr/guides/comment-gagner-au-solitaire/). Le [solitaire 3 cartes](/fr/jeux/solitaire-3-cartes/) a aussi sa propre page, uniquement avec des donnes en tirage par trois.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien de cartes distribue-t-on au solitaire ?",
      "28 cartes en sept colonnes (1, 2, 3, 4, 5, 6 et 7 cartes), avec la carte du dessus de chaque colonne face visible. Les 24 autres forment la pioche.",
    ],
    [
      "Combien y a-t-il de rangées au solitaire ?",
      "Sept colonnes dans le tableau, parfois appelées rangées ou piles. Au-dessus se trouvent le talon (la pioche), la défausse et les quatre emplacements de fondation.",
    ],
    [
      "Quelles cartes sont face visible au solitaire ?",
      "Au départ, seulement la carte du dessus de chacune des sept colonnes. On retourne la carte suivante chaque fois que les cartes visibles d'une colonne sont déplacées.",
    ],
    [
      "Combien de cartes y a-t-il dans la pioche ?",
      "24 : un jeu de 52 cartes moins les 28 distribuées dans les colonnes.",
    ],
    [
      "Peut-on jouer au solitaire avec deux jeux ?",
      "Le Klondike classique se joue avec un seul jeu. Le [Spider Solitaire](/fr/jeux/spider-solitaire/) est le jeu à deux paquets le plus populaire, avec dix colonnes.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-win-solitaire",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
