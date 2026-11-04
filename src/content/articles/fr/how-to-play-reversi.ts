import type { TranslatedArticle } from "../types";

const before = [
  "........",
  "........",
  "..GGG...",
  "...PP...",
  "..PPPG..",
  "...GP...",
  "....P...",
  "........",
];

const after = [
  "........",
  "........",
  "..GGG...",
  "...GP...",
  "..PPGG..",
  "...GGG..",
  "....P...",
  "........",
];

const pass = [
  "..PPP...",
  ".G.P....",
  "..GG....",
  "...GG...",
  "...GG...",
  "....G...",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-play-reversi",
  slug: "regles-du-reversi",
  game: "reversi",
  title: "Règles du Reversi : comment jouer quand on débute",
  seoTitle: "Règles du Reversi pour débutants | GameLake",
  description:
    "Les règles du Reversi simplement : les quatre pions de départ, encercler et retourner, passer son tour, la fin de partie et le décompte, avec schémas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Le Reversi se joue sur un plateau de 8×8 qui commence avec **quatre pions au centre**, deux de chaque couleur. Chacun son tour, on pose un pion qui **encercle une ligne droite** de pions adverses entre le nouveau pion et l'un des siens ; tous les pions encerclés prennent sa couleur. Si vous ne pouvez rien encercler, vous passez. Quand plus personne ne peut jouer, celui qui a **le plus de pions** gagne.",
  sections: [
    {
      heading: "Le plateau et le départ",
      blocks: [
        {
          type: "p",
          text: "Il vous faut un plateau de 8×8 (64 cases) et 64 pions dont chaque face est d'une couleur différente. Les colonnes portent les lettres de a à h et les rangées les chiffres de 1 à 8 : chaque case a un nom, comme d3.",
        },
        {
          type: "p",
          text: "La partie commence avec quatre pions sur les quatre cases du centre, disposés en diagonale : les deux pions de chaque joueur ne se touchent que par un coin. La couleur la plus foncée commence. Dans [le Reversi de GameLake](/fr/jeux/reversi/), vous jouez les nénuphars verts et commencez, et Hops la grenouille joue les fleurs de lotus roses.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "La position de départ du Reversi : pions roses en d4 et e5, pions verts en e4 et d5. Des points marquent les quatre premiers coups possibles du vert : d3, c4, f5 et e6.",
          caption:
            "La position de départ. Les quatre premiers coups possibles du vert sont marqués d'un point, et chacun retourne un pion rose.",
        },
      ],
    },
    {
      heading: "Comment se joue un coup",
      blocks: [
        {
          type: "p",
          text: "À votre tour, posez un pion sur une case vide. Le coup n'est permis que s'il **encercle** au moins un pion adverse :",
        },
        {
          type: "ul",
          items: [
            "Regardez dans les huit directions à partir du nouveau pion : gauche, droite, haut, bas et les quatre diagonales.",
            "Une ligne est encerclée quand un ou plusieurs pions adverses forment une suite continue entre votre nouveau pion et un autre de vos pions.",
            "Pas de trou : une case vide au milieu coupe la ligne.",
          ],
        },
        {
          type: "p",
          text: "Tous les pions encerclés prennent votre couleur, **dans toutes les directions à la fois**. Impossible de n'en retourner qu'une partie.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "reversi",
                rows: before,
                dots: ["b4", "f4", "b5", "b6", "d7", "e8", "f8"],
                good: ["f6"],
              },
              alt: "Une position de milieu de partie, au vert de jouer. Des points marquent les coups possibles du vert ; f6 est entouré en vert clair.",
              caption:
                "Au vert de jouer. Les points montrent tous les coups possibles ; nous jouons f6 (entouré).",
            },
            {
              diagram: {
                kind: "reversi",
                rows: after,
                flips: ["d4", "e5", "e6"],
              },
              alt: "La même position après f6. Trois pions qui viennent de passer au vert sont soulignés : d4 et e5 sur la diagonale, et e6 à côté du nouveau pion.",
              caption:
                "f6 encercle deux lignes : e5 et d4 sur la diagonale jusqu'à c3, et e6 sur la rangée jusqu'à d6. Les trois se retournent.",
            },
          ],
        },
        {
          type: "p",
          text: "Les retournements ne s'enchaînent pas. Seules les lignes qui partent du pion que vous venez de poser comptent : un pion retourné n'encercle rien d'autre, même s'il entoure maintenant une ligne à son tour.",
        },
      ],
    },
    {
      heading: "Quand on ne peut pas jouer : passer",
      blocks: [
        {
          type: "p",
          text: "Si aucune case vide ne vous permet d'encercler un pion, vous **passez** et l'adversaire rejoue. Passer n'est pas un choix : si vous avez un coup possible, vous devez le jouer. Sur GameLake, les points montrent vos coups possibles, et s'il n'y en a aucun le jeu passe pour vous.",
        },
        {
          type: "diagram",
          diagram: { kind: "reversi", rows: pass, dots: ["a3", "b4", "d6"] },
          alt: "Une position de Reversi avec huit pions verts et quatre pions roses. Des points marquent trois cases, a3, b4 et d6 : ce sont les coups possibles du rose.",
          caption:
            "Le vert a deux fois plus de pions mais aucun coup possible, car aucune case vide n'encercle de pion rose. Le vert passe, et le rose joue l'une des cases marquées.",
        },
        {
          type: "p",
          text: "Cette position est une leçon à elle seule : avoir plus de pions ne veut pas dire qu'on gagne. Ce qui compte, c'est d'avoir **des coups**. Notre [guide de stratégie au Reversi](/fr/guides/comment-gagner-au-reversi/) repose sur cette idée.",
        },
      ],
    },
    {
      heading: "La fin de partie et le gagnant",
      blocks: [
        {
          type: "p",
          text: "La partie est terminée quand **plus personne ne peut jouer**. En général, c'est parce que les 64 cases sont pleines, mais cela peut arriver plus tôt, par exemple quand un joueur n'a plus aucun pion (un blanchissage).",
        },
        {
          type: "p",
          text: "Comptez les pions de chaque couleur. Celui qui en a le plus gagne, et 32 à 32 fait un nul. En tournoi, les cases restées vides à la fin s'ajoutent au total du gagnant. GameLake compte simplement les pions sur le plateau.",
        },
      ],
    },
    {
      heading: "Les règles en bref",
      blocks: [
        {
          type: "table",
          head: ["Règle", "Ce que ça veut dire"],
          rows: [
            [
              "Départ",
              "Quatre pions au centre, en diagonale. La couleur foncée (le vert sur GameLake) commence.",
            ],
            [
              "Coup permis",
              "Doit encercler au moins une ligne droite de pions adverses.",
            ],
            [
              "Retournement",
              "Tous les pions encerclés dans toutes les directions se retournent. Pas de choix, pas de réaction en chaîne.",
            ],
            [
              "Passer",
              "Seulement quand vous n'avez aucun coup possible. L'adversaire rejoue alors.",
            ],
            ["Fin", "Quand plus personne ne peut jouer, en général plateau plein."],
            ["Gagnant", "Le plus de pions. À égalité, c'est un nul."],
          ],
        },
      ],
    },
    {
      heading: "Le Reversi, hier et aujourd'hui",
      blocks: [
        {
          type: "p",
          text: "Le Reversi remonte à l'Angleterre victorienne, où deux hommes, Lewis Waterman et John W. Mollett, ont chacun affirmé l'avoir inventé dans les années 1880. Dans les premières versions, le plateau commençait vide et les joueurs posaient eux-mêmes leurs premiers pions sur les quatre cases du centre. Le départ en diagonale fixe utilisé aujourd'hui vient de la version lancée au Japon dans les années 1970 sous la marque Othello. Les règles de GameLake sont les règles modernes standard.",
        },
      ],
    },
    {
      heading: "Jouer au Reversi sur GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Touchez un point** pour poser votre nénuphar. Les points montrent toujours tous les coups possibles.",
            "**Facile, Moyen ou Difficile.** Facile fait beaucoup d'erreurs et offre souvent les coins, Moyen voit deux coups à l'avance, et Difficile cinq, en jouant parfaitement les dix dernières cases.",
            "**2 joueurs.** Passez-vous l'appareil à chaque tour pour affronter un ami.",
            "**Apprends-moi.** Touchez-le pour un conseil : Hops marque un bon coup et explique pourquoi avec des mots simples.",
          ],
        },
      ],
    },
    {
      heading: "Trois conseils pour vos premières parties",
      blocks: [
        {
          type: "ol",
          items: [
            "**Prenez les coins.** Un pion dans un coin ne peut jamais être retourné.",
            "**Évitez les cases voisines d'un coin vide**, surtout celle en diagonale. Elles offrent souvent le coin à l'adversaire.",
            "**Ne retournez pas le maximum de pions.** Les gros retournements en début de partie donnent en général plus de coups à l'adversaire. Limitez plutôt ses choix.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Comment joue-t-on au Reversi ?",
      "On commence avec quatre pions au centre. Chacun son tour, on pose un pion qui encercle une ligne droite de pions adverses contre l'un des siens ; les pions encerclés prennent sa couleur. Quand plus personne ne peut jouer, celui qui a le plus de pions gagne.",
    ],
    [
      "Qui commence au Reversi ?",
      "La couleur foncée, traditionnellement le noir. Sur GameLake, ce sont les nénuphars verts qui commencent.",
    ],
    [
      "Peut-on passer son tour au Reversi ?",
      "Seulement quand on n'a aucun coup possible. Si un coup encercle un pion, il faut jouer.",
    ],
    [
      "Faut-il retourner tous les pions encerclés ?",
      "Oui. Tous les pions encerclés dans toutes les directions se retournent. On ne peut pas choisir.",
    ],
    [
      "Que se passe-t-il si plus personne ne peut jouer ?",
      "La partie se termine, même s'il reste des cases vides. On compte les pions ; celui qui en a le plus gagne.",
    ],
    [
      "Le Reversi a-t-il toujours commencé avec quatre pions au centre ?",
      "Non. Dans les toutes premières versions, le plateau commençait vide et les joueurs posaient eux-mêmes leurs premiers pions sur les quatre cases du centre. Le départ en diagonale fixe est venu plus tard et il est aujourd'hui la norme, y compris sur GameLake.",
    ],
  ],
  related: [
    "how-to-win-at-reversi",
    "how-to-play-four-in-a-row",
    "tic-tac-toe-strategy",
  ],
};

export default article;
