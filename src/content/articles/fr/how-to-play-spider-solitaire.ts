import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spider-solitaire",
  slug: "regles-spider-solitaire",
  game: "spider",
  title: "Comment jouer au Spider Solitaire : règles et mise en place",
  seoTitle: "Spider Solitaire : règles et mise en place | GameLake",
  description:
    "Règles et mise en place du Spider Solitaire : deux jeux, dix colonnes, 1, 2 ou 4 couleurs. Distribuer, construire, déplacer les suites et vider la table.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Le Spider Solitaire se joue avec **deux jeux** (104 cartes). Distribuez **54 cartes en dix colonnes**, six dans chacune des quatre premières et cinq dans les six autres, avec seulement la carte du dessus face visible ; les **50** autres forment la pioche. On descend par rang sans tenir compte de la couleur, mais seules **les suites d'une même couleur** se déplacent ensemble. Une suite complète **du Roi à l'As dans une seule couleur** quitte la table, et en vider huit fait gagner.",
  sections: [
    {
      heading: "Le matériel",
      blocks: [
        {
          type: "p",
          text: "Le Spider se joue avec deux jeux classiques de 52 cartes mélangés ensemble, sans jokers. Ici, « couleur » désigne l'enseigne (pique, cœur, carreau, trèfle). Le jeu existe en trois versions, selon le nombre de couleurs en jeu :",
        },
        {
          type: "ul",
          items: [
            "**1 couleur :** les 104 cartes sont des piques (huit séries de l'As au Roi). La version la plus facile.",
            "**2 couleurs :** piques et cœurs, quatre séries de chaque.",
            "**4 couleurs :** deux jeux complets, deux séries de chaque couleur. La version classique, et bien plus difficile.",
          ],
        },
        {
          type: "p",
          text: "Avec de vraies cartes, on joue presque toujours à 4 couleurs, puisque les autres versions demandent huit séries de piques. Sur écran, vous pouvez choisir : sur GameLake, **Facile** se joue à 1 couleur, **Moyen** à 2 couleurs et **Difficile** à 4 couleurs.",
        },
      ],
    },
    {
      heading: "Comment installer le Spider Solitaire",
      blocks: [
        {
          type: "ol",
          items: [
            "Mélangez bien les deux jeux ensemble.",
            "Distribuez **dix colonnes** de gauche à droite, face cachée, en refaisant le tour de la rangée encore et encore jusqu'à avoir distribué **54 cartes**. Les quatre premières colonnes ont alors **6 cartes** et les six autres **5**.",
            "Retournez la **carte du dessus** de chaque colonne.",
            "Posez les **50 cartes** restantes face cachée : c'est la pioche. Elles seront distribuées en **cinq tournées de dix**, une carte sur chaque colonne.",
            "Laissez de la place pour les suites terminées. Il n'y a pas de fondations à construire : les suites complètes du Roi à l'As quittent simplement la table.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Pioche : 50 cartes = 5 tournées de 10" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "Une donne de Spider Solitaire : la pioche de 50 cartes en haut à gauche et dix colonnes en dessous. Les colonnes 1 à 4 ont cinq cartes cachées et une carte visible ; les colonnes 5 à 10 en ont quatre cachées et une visible. Les cartes visibles sont la Dame, le 8, le 6, la Dame, le Valet, le 7, le 4, le 10, le 4 et le 5 de pique.",
          caption:
            "Une vraie donne à 1 couleur de GameLake : 6 cartes dans chacune des quatre premières colonnes, 5 dans les autres, 54 en tout. Les schémas notent les cartes à l'anglaise (K Roi, Q Dame, J Valet).",
        },
        {
          type: "tip",
          text: "Vérification rapide : 4 × 6 + 6 × 5 = 54 sur la table, et 104 − 54 = 50 dans la pioche. Si votre pioche ne fait pas 50, une colonne est incomplète.",
        },
      ],
    },
    {
      heading: "Les règles",
      blocks: [
        {
          type: "h3",
          text: "Descendre par rang",
        },
        {
          type: "p",
          text: "Vous pouvez poser une carte visible sur n'importe quelle carte **d'un rang au-dessus**, quelle que soit sa couleur : un 7 de cœur sur un 8 de pique, c'est permis. Rien ne va sur un As, et un Roi ne peut aller que dans une colonne vide.",
        },
        {
          type: "h3",
          text: "Déplacer des suites : une seule couleur",
        },
        {
          type: "p",
          text: "C'est la règle qui fait toute la différence au Spider. Vous pouvez prendre un groupe de cartes et le déplacer d'un coup, mais **seulement si c'est une suite d'une seule couleur**, comme 8♠ 7♠ 6♠. Une suite mélangée comme 9♥ 8♠ peut rester dans une colonne, mais elle ne peut pas bouger en groupe : il faudrait d'abord déplacer le 8♠.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ bougent ensemble ; le 9♥ coupe la suite",
          },
          alt: "La colonne 1 a deux cartes cachées sous le 10♠, le 9♥, le 8♠ et le 7♠. Le 8♠ et le 7♠ sont entourés en vert clair et une flèche les pose sur le 9♠ de la colonne 2. Le 9♥ est entouré en orange.",
          caption:
            "Le 8♠ et le 7♠ sont de la même couleur : ils se déplacent ensemble sur le 9♠. Le 9♥ est d'une autre couleur, il ne peut pas suivre.",
        },
        {
          type: "h3",
          text: "Retourner les cartes et les colonnes vides",
        },
        {
          type: "p",
          text: "Quand vous retirez la dernière carte visible d'une colonne, la carte cachée en dessous se retourne. Quand une colonne est entièrement vide, **n'importe quelle** carte ou suite d'une même couleur peut y aller, pas seulement un Roi comme au solitaire classique. Les colonnes vides sont ce qu'il y a de plus utile dans le jeu.",
        },
        {
          type: "h3",
          text: "Distribuer depuis la pioche",
        },
        {
          type: "p",
          text: "Quand vous n'avez plus de coups utiles, distribuez dix cartes de la pioche, **une face visible sur chaque colonne**. Impossible de distribuer tant qu'une colonne est vide : comblez d'abord les trous. (Seule exception, sur GameLake : tout à la fin, quand il reste moins de dix cartes sur la table.) Après cinq distributions, la pioche est épuisée.",
        },
        {
          type: "h3",
          text: "Terminer une suite",
        },
        {
          type: "p",
          text: "Dès qu'une colonne se termine par **les treize cartes d'une même couleur, du Roi à l'As**, cette suite quitte la table. Sur GameLake, elle s'envole toute seule. Faites-le huit fois (8 × 13 = 104 cartes) et vous avez gagné.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "Du Roi à l'As dans une couleur : la suite quitte la table",
          },
          alt: "La colonne 1 contient une suite de cœur du Roi au 6 sur une carte cachée. La colonne 2 contient le 5, le 4, le 3, le 2 et l'As de cœur, et une flèche les pose sur le 6 de cœur.",
          caption:
            "Poser 5♥ à A♥ sur le 6♥ complète la suite de cœur du Roi à l'As : les treize cartes partent et la carte cachée se retourne.",
        },
      ],
    },
    {
      heading: "1, 2 ou 4 couleurs : laquelle choisir ?",
      blocks: [
        {
          type: "table",
          head: ["Couleurs", "Sur GameLake", "À quoi ça ressemble"],
          rows: [
            [
              "1 couleur",
              "Facile",
              "Toutes les suites sont de la même couleur, donc toutes peuvent bouger. L'endroit idéal pour apprendre les coups.",
            ],
            [
              "2 couleurs",
              "Moyen et le défi du jour",
              "Il faut séparer piques et cœurs pour déplacer de longues suites. Le niveau que la plupart des joueurs trouvent le plus satisfaisant.",
            ],
            [
              "4 couleurs",
              "Difficile",
              "Les longues suites d'une même couleur sont rares : les colonnes vides et Annuler comptent beaucoup. Beaucoup de donnes sont perdues même en jouant soigneusement.",
            ],
          ],
        },
        {
          type: "p",
          text: "On joue au Spider avec de vraies cartes depuis au moins le milieu du XXe siècle, et il est devenu immensément populaire quand Microsoft l'a livré pour Windows (d'abord dans le pack Plus! 98), avec les mêmes niveaux à 1, 2 et 4 couleurs. Si vous débutez, commencez à 1 couleur : les règles sont les mêmes, il y a simplement moins à démêler.",
        },
      ],
    },
    {
      heading: "Comment se termine une partie",
      blocks: [
        {
          type: "ul",
          items: [
            "**Vous gagnez** quand les huit suites ont quitté la table.",
            "**Vous êtes bloqué** quand la pioche est vide et qu'aucun coup n'aide. Avec de vraies cartes, c'est la fin ; sur GameLake, vous pouvez annuler jusqu'à 40 coups et essayer une autre voie.",
          ],
        },
        {
          type: "p",
          text: "Sur GameLake, touchez une carte pour l'envoyer au meilleur endroit (une carte de même couleur d'abord), ou faites-la glisser. Avec **Apprends-moi**, Hops surligne un bon coup et dit pourquoi, par exemple parce qu'il retourne une carte cachée ou vide une colonne. Vous pouvez aussi activer le Look classique pour un tapis de feutre vert. Une fois les règles connues, lisez [la stratégie du Spider Solitaire](/fr/guides/astuces-spider-solitaire/) pour gagner plus de parties.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment installer le Spider Solitaire ?",
      "Mélangez deux jeux ensemble et distribuez 54 cartes en dix colonnes : 6 cartes dans chacune des quatre premières, 5 dans les six autres. Retournez la carte du dessus de chaque colonne et gardez les 50 autres cartes comme pioche, à distribuer dix par dix.",
    ],
    [
      "Peut-on déplacer n'importe quelle suite au Spider Solitaire ?",
      "Non. On peut poser n'importe quelle carte sur une carte d'un rang au-dessus, mais seules les suites d'une même couleur se déplacent ensemble. Les suites mélangées doivent être défaites carte par carte.",
    ],
    [
      "Que peut-on mettre dans une colonne vide au Spider ?",
      "N'importe quelle carte ou suite d'une même couleur. Contrairement au solitaire classique, pas besoin que ce soit un Roi.",
    ],
    [
      "Pourquoi ne puis-je pas distribuer de nouvelles cartes au Spider ?",
      "Chaque colonne doit contenir au moins une carte avant de distribuer. Déplacez d'abord une carte ou une suite dans la colonne vide, puis distribuez.",
    ],
    [
      "Le Spider Solitaire est-il plus difficile que le solitaire classique ?",
      "À 1 couleur, il est souvent plus facile. À 2 ou 4 couleurs, il est plus difficile, car seules les suites d'une même couleur bougent ensemble et on ne voit pas ce que les cinq distributions vont apporter.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
