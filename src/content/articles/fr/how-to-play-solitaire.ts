import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "comment-jouer-au-solitaire",
  game: "solitaire",
  title: "Comment jouer au solitaire : les règles pour débuter",
  seoTitle: "Comment jouer au solitaire : règles pour débuter | GameLake",
  description:
    "Les règles du solitaire classique (Klondike) et une vraie première partie coup par coup : fondations, colonnes alternées, talon et colonnes vides.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Au solitaire, on essaie de ranger les 52 cartes sur **quatre fondations**, une par couleur, de **l'As au Roi**. Dans les sept colonnes, on descend **en alternant rouge et noir** (un 6 rouge sur un 7 noir), on retourne chaque carte cachée qu'on libère, et on ne remplit une colonne vide qu'avec un **Roi**. Quand on n'a plus de coups, on retourne des cartes du talon.",
  sections: [
    {
      heading: "Le but du jeu",
      blocks: [
        {
          type: "p",
          text: "Le jeu de cartes que la plupart des gens appellent solitaire (ou patience) est le **Klondike**. On y joue seul avec un jeu classique de 52 cartes. On gagne quand toutes les cartes sont rangées sur les quatre fondations : tous les piques de l'As au Roi sur une pile, tous les cœurs sur une autre, et ainsi de suite.",
        },
        {
          type: "p",
          text: "Au départ, 28 cartes sont distribuées en sept colonnes (le **tableau**), avec seulement la carte du dessus de chaque colonne face visible, et les 24 autres attendent face cachée dans le **talon**. Si vous jouez avec de vraies cartes, [la mise en place du solitaire](/fr/guides/mise-en-place-solitaire/) détaille la distribution. Ce guide s'occupe de la suite : les règles, et une première partie jouée coup par coup.",
        },
      ],
    },
    {
      heading: "Les règles du solitaire",
      blocks: [
        {
          type: "table",
          head: ["Où", "Ce qu'on peut faire"],
          rows: [
            [
              "Fondations",
              "Commencez chaque pile par un As, puis ajoutez le 2, le 3, le 4… de la **même couleur** (pique, cœur, carreau ou trèfle), jusqu'au Roi.",
            ],
            [
              "Colonnes du tableau",
              "Posez une carte sur une carte visible **d'un rang au-dessus** et de **couleur opposée** : un 9 noir sur un 10 rouge.",
            ],
            [
              "Suites",
              "Déplacez une suite de cartes visibles d'un coup, du moment que sa première carte convient à l'endroit où elle va.",
            ],
            [
              "Cartes cachées",
              "Quand la dernière carte visible quitte une colonne, retournez la carte du dessous.",
            ],
            [
              "Colonnes vides",
              "Seul un Roi, ou une suite qui commence par un Roi, peut y aller.",
            ],
            [
              "Talon et défausse",
              "Retournez des cartes du talon sur la défausse. Seule la carte du dessus de la défausse est jouable.",
            ],
          ],
          caption: "Les six règles qui couvrent tout le jeu.",
        },
        {
          type: "p",
          text: "Deux détails piègent les débutants. D'abord, dans les colonnes, **c'est le rouge et le noir qui alternent, l'enseigne ne compte pas** : le 8 de cœur comme le 8 de carreau peuvent aller sur le 9 de trèfle. Ensuite, l'ordre est fixe : une Dame va sur un Roi, un Valet sur une Dame, et rien ne va sur un As dans les colonnes. Les As ont leur place sur les fondations.",
        },
        {
          type: "p",
          text: "Quand le talon est vide, retournez la défausse : elle redevient le talon. Dans le jeu classique, comme sur GameLake, on peut passer le talon autant de fois qu'on veut. Certains systèmes de score, comme celui de Las Vegas, limitent le nombre de passages.",
        },
      ],
    },
    {
      heading: "Votre première partie, coup par coup",
      blocks: [
        {
          type: "p",
          text: "Voici une vraie donne du niveau Facile de GameLake, où l'on retourne une carte à la fois. Chaque coup ci-dessous a été vérifié avec les règles du jeu : vous pouvez le suivre avec un paquet de cartes ou simplement le lire. Les schémas notent les cartes à l'anglaise : K pour le Roi, Q pour la Dame, J pour le Valet et A pour l'As.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Talon" },
              { from: 1, to: 1, text: "Défausse" },
              { from: 3, to: 6, text: "Fondations" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "Une nouvelle donne de solitaire. Les colonnes 1 à 7 montrent K♠, 7♠, A♠, J♥, J♣, Q♦ et A♣ face visible. Des flèches envoient l'As de pique et l'As de trèfle sur les fondations, et la Dame de carreau sur le Roi de pique.",
          caption:
            "La position de départ. Les deux As montent tout de suite, et la Dame rouge va sur le Roi noir.",
        },
        {
          type: "ol",
          items: [
            "**A♠ sur une fondation.** Les As montent toujours tout de suite. La colonne 3 révèle un 5♥.",
            "**A♣ sur une fondation.** La colonne 7 révèle un 8♦.",
            "**Q♦ sur K♠.** Dame rouge sur Roi noir. La colonne 6 révèle un K♣.",
            "**J♣ sur Q♦.** Valet noir sur Dame rouge : la suite de la colonne 1 s'allonge. La colonne 5 révèle un 6♦.",
            "**7♠ sur 8♦.** La colonne 2 perd sa seule carte cachée et montre un 6♠.",
            "**6♦ sur 7♠.** La suite de la colonne 7 devient 8♦ 7♠ 6♦, et la colonne 5 révèle un 6♣.",
            "**5♥ sur 6♠.** La colonne 3 révèle sa dernière carte cachée, un J♠.",
          ],
        },
        {
          type: "p",
          text: "Sept coups, sept cartes cachées retournées, et le talon n'a pas été touché. Voilà le réflexe à prendre : **regardez d'abord les colonnes**, et ne piochez que quand elles n'ont plus rien à offrir.",
        },
        {
          type: "p",
          text: "Il ne reste rien d'utile dans le tableau (la Q♦ et le J♣ pourraient aller sur le K♣, mais ce serait juste les déplacer), c'est donc l'heure du talon. La première carte est le 7♥, qui ne va nulle part : il lui faut un 8 noir, et aucun n'est visible. La suivante est le 5♠, qui va sur le 6♦. Puis le 2♥, qui attend son As, et le 4♠, qui va sur le 5♥.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Talon" },
              { from: 1, to: 1, text: "Défausse" },
              { from: 3, to: 6, text: "Fondations" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "La même partie quelques coups plus tard. Les As de pique et de trèfle sont sur les fondations, le 2 de cœur est sur la défausse, la colonne 1 contient K♠ Q♦ J♣, la colonne 2 contient 6♠ 5♥ 4♠, et la colonne 7 a cinq cartes cachées sous la suite 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Neuf coups et quatre cartes piochées plus tard. Le 2♥ attend son As ; la colonne 7 cache encore cinq cartes : c'est là qu'il faut creuser ensuite.",
        },
        {
          type: "p",
          text: "La partie continue ainsi : retournez des cartes du talon, jouez ce qui va, et chaque fois qu'une carte cachée apparaît, regardez à nouveau toute la table. Cette donne peut être gagnée, comme toutes les donnes de GameLake.",
        },
      ],
    },
    {
      heading: "Comment se termine une partie",
      blocks: [
        {
          type: "ul",
          items: [
            "**Vous gagnez** quand les 52 cartes sont sur les fondations. Une fois toutes les cartes visibles et le talon vide, le reste n'est qu'une formalité : sur GameLake, un bouton **Terminer** apparaît et range toutes les cartes pour vous.",
            "**Vous êtes bloqué** quand vous avez parcouru tout le talon sans pouvoir jouer une seule carte. Avec de vraies cartes, la partie est finie ; sur GameLake, vous pouvez annuler des coups et essayer un autre chemin.",
          ],
        },
        {
          type: "tip",
          text: "Vous avez envoyé une carte sur une fondation trop tôt ? Sur GameLake, vous pouvez la faire glisser de nouveau sur une colonne, ce que beaucoup de débutants ignorent. C'est souvent le coup qui débloque une partie.",
        },
      ],
    },
    {
      heading: "Jouer au solitaire seul avec de vraies cartes",
      blocks: [
        {
          type: "p",
          text: "Les règles sont exactement les mêmes avec un paquet en carton. Quelques astuces rendent le jeu plus agréable :",
        },
        {
          type: "ul",
          items: [
            "**Faites chevaucher les colonnes** vers le bas pour lire chaque carte visible. Les cartes cachées peuvent être presque superposées.",
            "**Gardez le talon en main** et retournez les cartes sur la défausse une à une (ou trois par trois pour la version plus difficile).",
            "**Fixez vos règles maison** avant de commencer : tirer 1 ou tirer 3, et combien de passages du talon vous vous autorisez. Les deux se valent ; ne les changez simplement pas en cours de route.",
            "**Pas d'annulation.** Avec de vraies cartes, chaque coup est définitif : réfléchissez avant les coups irréversibles, comme envoyer une carte sur une fondation.",
          ],
        },
        {
          type: "p",
          text: "Toutes les donnes mélangées ne peuvent pas être gagnées, même avec un jeu parfait : une partie perdue avec de vraies cartes n'est donc pas toujours votre faute. En ligne sur GameLake, chaque donne est d'abord vérifiée par un solveur.",
        },
      ],
    },
    {
      heading: "Les erreurs de débutant à éviter",
      blocks: [
        {
          type: "ul",
          items: [
            "**Piocher avant de regarder les colonnes.** Les colonnes d'abord, le talon ensuite.",
            "**Construire dans la même couleur.** Un 5 rouge ne peut pas aller sur un 6 rouge, même si c'est tentant.",
            "**Vider une colonne sans Roi pour l'occuper.** Seul un Roi peut utiliser la place.",
            "**Oublier les colonnes de droite.** Ce sont elles qui cachent le plus de cartes, jusqu'à six dans la colonne 7.",
          ],
        },
        {
          type: "p",
          text: "Prêt pour la suite ? [Comment gagner au solitaire](/fr/guides/comment-gagner-au-solitaire/) propose dix stratégies, du choix du bon Roi au moment de retenir des cartes avant les fondations. Envie d'un jeu de cartes plus difficile ? Essayez [le Spider Solitaire](/fr/guides/regles-spider-solitaire/) ou [le FreeCell](/fr/guides/regles-freecell/). Pour la version traditionnelle, jouez au [solitaire 3 cartes](/fr/jeux/solitaire-3-cartes/) : la pioche retourne trois cartes à la fois.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment jouer au solitaire étape par étape ?",
      "Distribuez sept colonnes (de 1 à 7 cartes, celle du dessus face visible) et gardez 24 cartes comme talon. Montez les As sur les fondations, descendez dans les colonnes en alternant les couleurs, retournez les cartes cachées que vous libérez et piochez dans le talon quand vous n'avez plus de coups. Rangez chaque enseigne de l'As au Roi pour gagner.",
    ],
    [
      "Peut-on mettre n'importe quelle carte dans une colonne vide ?",
      "Non. Au Klondike classique, seul un Roi, ou une suite de cartes qui commence par un Roi, peut aller dans une colonne vide.",
    ],
    [
      "L'enseigne compte-t-elle dans les colonnes ?",
      "Seule la couleur compte. On descend en alternant rouge et noir : le 8 de cœur comme le 8 de carreau peuvent aller sur un 9 noir. Les enseignes ne comptent que sur les fondations.",
    ],
    [
      "Combien de fois peut-on passer le talon au solitaire ?",
      "Au solitaire classique, comme sur GameLake, autant de fois qu'on veut. Certains systèmes de score, comme celui de Las Vegas, limitent à un ou trois passages.",
    ],
    [
      "Peut-on reprendre une carte des fondations ?",
      "Beaucoup de versions le permettent, dont GameLake : faites glisser la carte du dessus d'une fondation sur une colonne où elle va. Certaines règles maison strictes l'interdisent avec de vraies cartes.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
