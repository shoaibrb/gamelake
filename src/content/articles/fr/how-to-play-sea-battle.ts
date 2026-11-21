import type { TranslatedArticle } from "../types";

const fleet = [
  { r: 1, c: 1, len: 5 },
  { r: 3, c: 8, len: 4, vertical: true },
  { r: 4, c: 1, len: 3 },
  { r: 6, c: 4, len: 3, vertical: true },
  { r: 9, c: 7, len: 2 },
];

const article: TranslatedArticle = {
  source: "how-to-play-sea-battle",
  slug: "regles-bataille-navale",
  game: "battleship",
  title: "Règles de la bataille navale : mise en place et déroulement",
  seoTitle: "Règles de la bataille navale | GameLake",
  description:
    "Les règles de la bataille navale pour débuter : grille de 10×10, flotte de cinq bateaux, placement, tirs, touché, à l'eau, coulé, et comment gagner.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "À la bataille navale, deux joueurs cachent chacun une flotte de bateaux sur une **grille de 10×10**, puis annoncent chacun leur tour des cases où tirer sur la grille de l'autre. Le défenseur répond **touché** ou **à l'eau**, et un bateau est **coulé** quand toutes ses cases ont été touchées. Le premier qui coule toute la flotte adverse gagne.",
  sections: [
    {
      heading: "Le matériel",
      blocks: [
        {
          type: "p",
          text: "La bataille navale est un jeu de devinette à deux qui se joue avec un papier et un crayon depuis des générations. Chaque joueur a besoin de deux grilles de 10×10 : une pour ses propres bateaux et une pour noter les tirs qu'il fait chez l'adversaire. Les colonnes portent en général les lettres **A à J** et les rangées les numéros **1 à 10**, si bien que chaque case a un nom comme B2 ou I7.",
        },
        {
          type: "p",
          text: "En ligne, le jeu tient les comptes pour vous. Sur GameLake, vous jouez contre **Hops la tortue** : vos eaux s'affichent avec vos bateaux, celles de Hops sont cachées, et chaque tir touché ou à l'eau est noté automatiquement.",
        },
      ],
    },
    {
      heading: "La flotte",
      blocks: [
        {
          type: "table",
          head: ["Longueur du bateau", "Combien", "Cases"],
          rows: [
            ["5 cases", "1", "5"],
            ["4 cases", "1", "4"],
            ["3 cases", "2", "6"],
            ["2 cases", "1", "2"],
            ["**Total**", "**5 bateaux**", "**17**"],
          ],
          caption: "La flotte de GameLake, la même pour les deux camps.",
        },
        {
          type: "p",
          text: "C'est la flotte la plus courante : 17 des 100 cases cachent un bateau. Certaines versions sur papier utilisent davantage de bateaux plus petits ; mettez-vous d'accord sur la flotte avant de commencer.",
        },
      ],
    },
    {
      heading: "Placer ses bateaux",
      blocks: [
        {
          type: "ol",
          items: [
            "Placez chaque bateau **en ligne droite**, à l'horizontale ou à la verticale. Pas de bateau en diagonale.",
            "Toutes les cases d'un bateau doivent être **dans la grille**, et les bateaux ne peuvent pas se chevaucher.",
            "Sur GameLake, les bateaux **ne se touchent jamais**, même pas par un coin : il y a toujours au moins une case d'eau autour de chaque bateau. Beaucoup de joueurs sur papier appliquent la même règle.",
            "Gardez votre disposition secrète. Sur papier, installez-vous pour que l'adversaire ne voie pas votre grille.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: Array(10).fill(".........."),
            boats: fleet,
          },
          alt: "Une grille de 10 sur 10 avec les lettres A à J en travers et les numéros 1 à 10 vers le bas. Un bateau de 5 cases va de B2 à F2. Un bateau de 4 cases descend de I4 à I7. Un bateau de 3 cases va de B5 à D5, un autre descend de E7 à E9, et un bateau de 2 cases va de H10 à I10. Aucun bateau n'en touche un autre.",
          caption:
            "Une flotte réglementaire : cinq bateaux droits, aucun ne touchant un autre, même en diagonale.",
        },
        {
          type: "p",
          text: "Sur GameLake, pas besoin de faire glisser les bateaux un par un. Appuyez sur **Mélanger les bateaux** jusqu'à ce que la disposition vous plaise, puis sur **Lancer la bataille**. Chaque mélange respecte les règles ci-dessus.",
        },
      ],
    },
    {
      heading: "Chacun son tour : comment se passent les tirs",
      blocks: [
        {
          type: "ol",
          items: [
            "À votre tour, **annoncez une case** de la grille adverse (sur GameLake, touchez-la).",
            "L'adversaire répond **à l'eau** s'il n'y a que de l'eau, ou **touché** si une partie de bateau s'y trouve. Notez le résultat : GameLake affiche un bateau touché avec un marqueur orange et un tir à l'eau avec un anneau blanc.",
            "Quand toutes les cases d'un bateau ont été touchées, le défenseur annonce **coulé**. GameLake dévoile alors le bateau coulé sur la grille.",
            "Sur GameLake, **un tir touché ou coulé fait rejouer**. Après un tir à l'eau, c'est au tour de Hops de tirer sur vos eaux.",
            "Vous tirez en premier. La partie continue jusqu'à ce qu'une flotte ait disparu.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: [
              "....o.....",
              ".......o..",
              "..o.......",
              "eeeee...t.",
              "exxxe...x.",
              "eeeee...x.",
              "......o.t.",
              ".o........",
              "......o...",
              ".........o",
            ],
            boats: [{ r: 4, c: 1, len: 3, sunk: true }],
          },
          alt: "Les eaux de Hops en cours de partie. Un bateau de 3 cases coulé va de B5 à D5, et les cases autour sont barrées car vides. Deux tirs touchés sont l'un au-dessus de l'autre en I5 et I6, et les cases au-dessus et en dessous, I4 et I7, sont entourées comme prochains tirs. Des anneaux blancs marquent les tirs à l'eau ailleurs.",
          caption:
            "En cours de partie : un bateau coulé (les cases barrées autour sont forcément de l'eau) et deux touchés dans une colonne. Tirez ensuite en I4 ou en I7.",
        },
      ],
    },
    {
      heading: "Tenir les comptes sur papier",
      blocks: [
        {
          type: "p",
          text: "Si vous jouez avec papier et crayon, bien noter évite les disputes. Marquez vos tirs sur votre deuxième grille : une croix pour un touché, un point pour un tir à l'eau. Marquez les tirs de l'adversaire sur votre propre grille de la même façon, pour que vous sachiez toujours tous les deux quelles cases ont été annoncées. Gardez la liste de la flotte et cochez chaque bateau quand il coule.",
        },
        {
          type: "p",
          text: "Annoncez chaque tir à voix haute par sa lettre et son numéro (« C7 »), et répondez honnêtement et tout de suite. Le jeu ne marche que si les deux joueurs se font confiance, c'est une des raisons pour lesquelles jouer en ligne contre Hops est pratique : l'ordinateur ne peut pas tricher.",
        },
      ],
    },
    {
      heading: "Comment gagner",
      blocks: [
        {
          type: "p",
          text: "Coulez les cinq bateaux adverses, soit les 17 cases, avant qu'il ne coule les vôtres. Sur GameLake, l'écran de fin indique combien de tirs vous avez faits et votre précision, pour essayer de gagner en moins de tirs la fois suivante.",
        },
      ],
    },
    {
      heading: "Les différences de règles que vous croiserez",
      blocks: [
        {
          type: "p",
          text: "La bataille navale se joue sur papier depuis si longtemps que chaque famille et chaque pays y joue un peu différemment. Voici les différences habituelles :",
        },
        {
          type: "table",
          head: ["Règle", "GameLake", "Variante courante"],
          rows: [
            [
              "Après un touché",
              "On rejoue",
              "Un tir par tour, touché ou à l'eau (la règle habituelle du jeu de société en boîte)",
            ],
            [
              "Bateaux qui se touchent",
              "Interdit, même en diagonale",
              "Permis, tant que les bateaux ne se chevauchent pas",
            ],
            [
              "Dire quel bateau a coulé",
              "Le bateau coulé apparaît sur la grille",
              "Le défenseur annonce « coulé » et nomme souvent le bateau",
            ],
            [
              "Tirs par tour",
              "Un à la fois",
              "Variante salve : un tir pour chacun de vos bateaux encore à flot",
            ],
          ],
        },
        {
          type: "p",
          text: "La règle des bateaux qui ne se touchent pas fait du jeu un vrai casse-tête : dès qu'un bateau coule, vous savez que toutes les cases autour sont vides.",
        },
      ],
    },
    {
      heading: "Trois conseils pour débuter",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cherchez en damier.** Le plus petit bateau fait deux cases : il couvre toujours une case de chaque couleur du damier. Tirer seulement sur une couleur trouve tous les bateaux avec deux fois moins de tirs.",
            "**Après un touché, essayez les quatre cases autour.** Dès que vous avez deux touchés alignés, continuez sur cette ligne jusqu'à ce que le bateau coule.",
            "**Ignorez l'eau autour des bateaux coulés.** Sur GameLake, les bateaux ne se touchent jamais : ces cases sont toujours vides.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            rows: [
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
            ],
            boats: fleet,
          },
          alt: "La même flotte avec des points sur une case sur deux, en damier. Chaque bateau couvre au moins un point.",
          caption:
            "Des points sur la moitié des cases, et chaque bateau en couvre au moins un.",
        },
        {
          type: "p",
          text: "Les trois niveaux de Hops jouent aussi différemment. En **Facile**, il tire au hasard mais achève les bateaux qu'il touche ; en **Moyen**, il chasse en damier ; en **Difficile**, il calcule où vos bateaux ont le plus de chances de se trouver.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien y a-t-il de bateaux à la bataille navale ?",
      "Sur GameLake, cinq : un de 5 cases, un de 4, deux de 3 et un de 2, soit 17 cases en tout. Les versions sur papier utilisent parfois une autre flotte.",
    ],
    [
      "Les bateaux peuvent-ils se toucher à la bataille navale ?",
      "Pas sur GameLake : chaque bateau a au moins une case d'eau autour de lui, diagonales comprises. Certaines versions sur papier ou en boîte permettent qu'ils se touchent.",
    ],
    [
      "Rejoue-t-on après un touché ?",
      "Sur GameLake, oui : un tir touché ou coulé vous permet de tirer à nouveau. Dans certaines versions, dont la règle habituelle du jeu en boîte, chaque joueur tire une fois par tour quoi qu'il arrive.",
    ],
    [
      "La bataille navale, c'est le même jeu que le jeu en boîte « touché-coulé » ?",
      "C'est le même grand classique du jeu de devinette naval que beaucoup connaissent en boîte, joué ici sur une carte marine avec des bateaux en bois. La grille, la flotte et le principe sont les mêmes ; quelques petites règles changent.",
    ],
    [
      "Qui commence à la bataille navale ?",
      "Sur GameLake, vous tirez toujours en premier. Sur papier, on tire en général à pile ou face, ou on alterne.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
