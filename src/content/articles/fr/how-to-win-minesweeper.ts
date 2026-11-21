import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-minesweeper",
  slug: "comment-gagner-au-demineur",
  game: "minesweeper",
  title: "Comment gagner au démineur : motifs, drapeaux et ouverture groupée",
  seoTitle: "Comment gagner au démineur : motifs et astuces | GameLake",
  description:
    "Lisez les chiffres, apprenez les motifs 1-1, 1-2, 1-2-1 et 1-2-2-1, posez des drapeaux, ouvrez par groupes et sachez quand il faut vraiment deviner.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Le démineur est surtout une affaire de logique. Chaque chiffre indique combien de mines touchent sa case : comparez les chiffres voisins pour trouver les cases qui sont **forcément** des mines ou **forcément** sûres. Apprenez les motifs courants (1-1, 1-2, 1-2-1, 1-2-2-1), marquez d'un drapeau les mines dont vous êtes sûr et pratiquez l'**ouverture groupée** (cliquer sur un chiffre complet) pour ouvrir vite les cases sûres.",
  sections: [
    {
      heading: "Lire les chiffres",
      blocks: [
        {
          type: "p",
          text: "Un chiffre compte les mines dans les **huit cases qui l'entourent**, diagonales comprises. Toutes les déductions du démineur viennent de deux questions simples posées à un chiffre :",
        },
        {
          type: "ul",
          items: [
            "**A-t-il exactement autant de voisines fermées que sa valeur ?** Alors toutes sont des mines. Un 1 qui ne touche qu'une seule case fermée a trouvé sa mine.",
            "**A-t-il déjà autant de drapeaux que sa valeur ?** Alors toutes ses autres voisines fermées sont sûres.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["M1.", "11.", "..."],
            focus: ["0,1"],
          },
          alt: "Un coin de 3 cases sur 3. La case en haut à gauche est fermée, toutes les autres sont ouvertes. Le 1 à côté d'elle n'a que cette voisine fermée : c'est donc une mine.",
          caption:
            "Le 1 entouré ne touche qu'une seule case fermée : cette case est une mine.",
        },
        {
          type: "p",
          text: "Les motifs ne sont que des raccourcis de ces deux questions appliquées à deux ou trois chiffres alignés. Dans les schémas, les marqueurs orange à pointes sont des cases dont on a prouvé qu'elles sont des mines, et les coches vertes des cases prouvées sûres.",
        },
      ],
    },
    {
      heading: "Motif 1-1 : partir du bord",
      blocks: [
        {
          type: "p",
          text: "Quand une rangée de chiffres longe une ligne de cases fermées et que le premier chiffre est collé au **bord de la grille**, regardez les deux premiers chiffres. Si ce sont deux 1, la mine du premier 1 est dans l'une de ses deux cases, et ces deux cases touchent aussi le second 1. Le second 1 est donc « servi » : la **troisième case de la ligne est sûre**.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["####", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Une rangée de quatre cases fermées au-dessus de quatre 1, avec de l'eau dégagée en dessous, entre les bords gauche et droit de la grille.",
              caption: "Une rangée de 1 entre deux bords.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["MSSM", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "La même rangée résolue : depuis le bord gauche, la troisième case fermée est sûre ; depuis le bord droit, la deuxième est sûre ; les mines sont donc dans les deux cases des extrémités.",
              caption:
                "1-1 depuis chaque bord : les deux du milieu sont sûres, donc les extrémités sont des mines.",
            },
          ],
        },
      ],
    },
    {
      heading: "Motif 1-2 : la case éloignée du 2 est une mine",
      blocks: [
        {
          type: "p",
          text: "Quand un 1 et un 2 sont côte à côte le long d'une ligne de cases fermées, le 2 touche une case que le 1 ne touche pas (du côté opposé). Le 1 autorise au plus une mine dans les cases qu'ils partagent, donc le 2 doit trouver son autre mine dans cette **case éloignée**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["###M#", "11211", "....."],
            focus: ["1,1", "1,2"],
          },
          alt: "Des cases fermées au-dessus des chiffres 1, 1, 2, 1, 1. La paire entourée est le deuxième 1 et le 2. La case fermée en haut à droite du 2, que le 1 ne touche pas, est marquée comme une mine.",
          caption:
            "Lisez le 1-2 entouré : le 1 partage deux cases avec le 2, donc la troisième case du 2 est une mine.",
        },
      ],
    },
    {
      heading: "Motif 1-2-1 : les mines face aux 1",
      blocks: [
        {
          type: "p",
          text: "C'est le motif le plus célèbre. Le long d'une ligne droite de cases fermées, un 1-2-1 signifie toujours : **mines face aux 1, case sûre face au 2.** Vous pouvez le vérifier avec la règle du 1-2 des deux côtés : chaque paire 1-2 impose une mine du côté éloigné du 2.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["#####", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Cinq cases fermées au-dessus des chiffres 1, 1, 2, 1, 1. Le 1-2-1 du milieu est entouré.",
              caption: "Un 1-2-1 le long d'un mur de cases fermées.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["SMSMS", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Résolu : les cases au-dessus de chaque 1 du 1-2-1 sont des mines, la case au-dessus du 2 est sûre, et les cases extérieures aussi.",
              caption:
                "Résolu : mines au-dessus des 1, la case au-dessus du 2 est sûre.",
            },
          ],
        },
      ],
    },
    {
      heading: "Motif 1-2-2-1 : les mines face aux 2",
      blocks: [
        {
          type: "p",
          text: "Allongez-le d'une case et la réponse s'inverse : le long d'une ligne droite, **un 1-2-2-1 place les deux mines face aux 2**, et les cases face aux 1 sont sûres. Là encore, ce sont deux lectures 1-2, une depuis chaque extrémité.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["########", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Une rangée de huit cases fermées au-dessus des chiffres 1, 1, 1, 2, 2, 1, 1, 1, avec le 1-2-2-1 du milieu entouré.",
              caption: "Un 1-2-2-1 au milieu d'une rangée plus longue.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["##SMMS##", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Résolu : les deux cases au-dessus des 2 sont des mines, et les cases au-dessus des 1 de part et d'autre sont sûres.",
              caption: "Résolu : mines au-dessus des 2, cases sûres au-dessus des 1.",
            },
          ],
        },
      ],
    },
    {
      heading: "Drapeaux et ouverture groupée",
      blocks: [
        {
          type: "p",
          text: "**Poser un drapeau** marque une case dont vous êtes sûr qu'elle cache une mine. Sur ordinateur, c'est en général un clic droit ; sur GameLake, vous pouvez aussi faire un appui long sur une case ou passer le bouton de mode sur Drapeau. Les drapeaux sont facultatifs (on gagne en ouvrant toutes les cases sûres, pas en marquant toutes les mines), mais ils rendent possible l'étape suivante.",
        },
        {
          type: "p",
          text: "**L'ouverture groupée** (le « chording » des joueurs anglophones) ouvre d'un coup toutes les voisines restantes d'un chiffre. Quand un chiffre a déjà autour de lui autant de drapeaux que sa valeur, cliquez dessus (ou touchez-le sur GameLake) et toutes les autres cases fermées autour s'ouvrent. C'est ainsi que les joueurs rapides nettoient une grille, mais cela fait entièrement confiance à vos drapeaux : un seul drapeau faux, et l'ouverture tombe sur une mine.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["FSF", "S2S", "SSS"],
            focus: ["1,1"],
          },
          alt: "Un 2 entouré de huit cases fermées, dont deux portent un drapeau. Comme le 2 a déjà ses deux drapeaux, les six autres cases sont sûres et marquées d'une coche.",
          caption:
            "Le 2 a ses deux drapeaux : le toucher ouvre d'un coup les six autres cases.",
        },
      ],
    },
    {
      heading: "Le démineur, c'est de la chance ? Quand il faut vraiment deviner",
      blocks: [
        {
          type: "p",
          text: "Dans le démineur classique, la plupart du temps non, mais parfois oui. La grille est générée au hasard et il arrive que les chiffres ne permettent pas de savoir où est une mine. Le cas typique : deux cases fermées qui partagent exactement les mêmes chiffres, avec une seule mine entre elles. C'est un vrai 50/50, et aucune logique ne peut les départager.",
        },
        {
          type: "p",
          text: "Avant d'accepter de deviner, assurez-vous que c'est vraiment nécessaire :",
        },
        {
          type: "ol",
          items: [
            "Vérifiez tous les chiffres de la frontière, pas seulement celui que vous fixez. Une déduction faite ailleurs finit souvent par se propager.",
            "Utilisez le **compteur de mines**. En fin de partie, le nombre de mines restantes peut régler une zone que les chiffres seuls ne suffisent pas à résoudre.",
            "S'il faut deviner, faites-le tôt plutôt que tard, et choisissez la case qui révélerait le plus d'informations si elle est sûre.",
          ],
        },
        {
          type: "p",
          text: "Sur GameLake, vous n'avez jamais à deviner. Chaque grille est générée pour pouvoir être résolue par la logique dès le premier coup : si vous êtes bloqué, il y a toujours une déduction à trouver. Touchez **Apprends-moi** et Hops la tortue éclaire les chiffres à lire et les cases qu'ils décident, en expliquant pourquoi avec des mots simples. Vous avez aussi un trèfle porte-bonheur qui vous sauve une fois par partie.",
        },
      ],
    },
    {
      heading: "Une routine pour chaque grille",
      blocks: [
        {
          type: "ol",
          items: [
            "Commencez au milieu de la grille ; sur GameLake, le premier coup est toujours sûr et dégage en général une zone.",
            "Faites le tour des bords de l'eau dégagée en cherchant des 1 qui n'ont qu'une seule voisine fermée.",
            "Posez un drapeau sur ce dont vous êtes sûr, puis ouvrez par groupes les chiffres complets.",
            "Parcourez les bords droits à la recherche de 1-1, 1-2, 1-2-1 et 1-2-2-1. Notre mémo des [motifs du démineur](/fr/guides/motifs-demineur/) en montre d'autres, y compris les motifs cachés derrière les drapeaux.",
            "Toujours bloqué ? Comparez deux chiffres voisins et demandez-vous quelles cases un seul des deux touche. C'est ce qui se cache derrière chaque motif.",
          ],
        },
        {
          type: "p",
          text: "Envie des règles complètes et de l'histoire du jeu ? Lisez [les règles du démineur et son histoire](/fr/guides/regles-du-demineur/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Le démineur est-il un jeu de hasard ?",
      "Surtout de logique. Les grilles aléatoires classiques imposent parfois un 50/50, mais l'essentiel du jeu est de la déduction. Sur GameLake, aucune grille n'oblige à deviner.",
    ],
    [
      "Comment poser un drapeau au démineur ?",
      "Clic droit sur une case sur ordinateur. Sur GameLake, vous pouvez aussi faire un appui long sur une case, ou passer le bouton de mode sur Drapeau puis toucher la case.",
    ],
    [
      "Que signifie 1-2-1 au démineur ?",
      "Le long d'une ligne droite de cases fermées, les mines sont face aux deux 1 et la case face au 2 est sûre.",
    ],
    [
      "Qu'est-ce que l'ouverture groupée au démineur ?",
      "Cliquer sur un chiffre qui a déjà le bon nombre de drapeaux autour de lui, ce qui ouvre d'un coup toutes ses autres voisines.",
    ],
    [
      "Faut-il marquer toutes les mines pour gagner ?",
      "Non. On gagne en ouvrant toutes les cases qui ne sont pas des mines. Les drapeaux servent juste à s'y retrouver et à ouvrir par groupes.",
    ],
  ],
  related: [
    "minesweeper-patterns",
    "minesweeper-rules-and-history",
    "sudoku-when-stuck",
  ],
};

export default article;
