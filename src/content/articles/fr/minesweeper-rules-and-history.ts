import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "minesweeper-rules-and-history",
  slug: "regles-du-demineur",
  game: "minesweeper",
  title: "Règles du démineur et histoire : qui l'a inventé ?",
  seoTitle: "Règles du démineur et histoire du jeu | GameLake",
  description:
    "Comment jouer au démineur expliqué simplement, les tailles de grille classiques et la vraie histoire : Mined-Out, Mines et la version Windows de 1990.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Au démineur, on ouvre les cases d'une grille en évitant des mines cachées. Chaque case ouverte indique combien de mines la touchent, et on gagne en ouvrant toutes les cases qui ne sont pas des mines. La version la plus connue, le **Démineur de Microsoft**, a été écrite par **Curt Johnson et Robert Donner** et publiée pour la première fois en **1990** dans le Microsoft Entertainment Pack, puis intégrée à Windows 3.1 en 1992.",
  sections: [
    {
      heading: "Les règles du démineur",
      blocks: [
        {
          type: "ol",
          items: [
            "**La grille** est faite de cases fermées. Un nombre fixe de mines est caché sous certaines d'entre elles.",
            "**Ouvrez une case** en cliquant ou en touchant dessus. Si c'est une mine, la partie est perdue.",
            "**Lisez le chiffre.** Une case sûre indique combien de mines se trouvent dans les huit cases autour d'elle (au-dessus, en dessous, à gauche, à droite et les quatre diagonales).",
            "**Les cases vides** n'ont aucune mine autour d'elles, alors le jeu ouvre automatiquement toutes leurs voisines : c'est pourquoi un seul clic peut dégager une grande zone.",
            "**Posez un drapeau** sur les cases qui, selon vous, cachent une mine (en général clic droit ; sur téléphone, appui long ou mode drapeau). Une case marquée ne peut pas être ouverte par accident.",
            "**Gagnez** en ouvrant toutes les cases qui ne sont pas des mines. Inutile de marquer les mines.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#F##", "1221", "....", "...."],
            focus: ["1,1"],
          },
          alt: "Une petite grille de démineur. La rangée du haut est fermée, avec un drapeau sur la deuxième case. En dessous, les chiffres 1, 2, 2, 1, puis des cases vides ouvertes. Le 2 entouré touche deux mines parmi les cases fermées au-dessus de lui.",
          caption:
            "Les chiffres comptent les mines dans les huit cases voisines. Le 2 entouré touche la mine marquée et une autre.",
        },
        {
          type: "p",
          text: "La plupart des versions ont aussi un **compteur de mines** (mines moins drapeaux posés) et un **chronomètre**. Beaucoup rendent le premier clic sûr, et certaines permettent l'**ouverture groupée** : cliquer sur un chiffre dont les mines sont déjà marquées ouvre le reste de ses voisines.",
        },
      ],
    },
    {
      heading: "Tailles de grille et niveaux de difficulté",
      blocks: [
        {
          type: "p",
          text: "Les niveaux classiques de Windows sont devenus la norme que copient la plupart des versions :",
        },
        {
          type: "table",
          head: ["Niveau", "Grille", "Mines"],
          rows: [
            ["Débutant", "8×8 ou 9×9", "10"],
            ["Intermédiaire", "16×16", "40"],
            ["Expert", "30×16", "99"],
          ],
        },
        {
          type: "p",
          text: "Les niveaux de GameLake sont pensés pour les écrans de téléphone : **Facile** fait 9×9 avec 10 poissons-globes (les mines version lac), **Moyen** 14×10 avec 21, et **Difficile** 18×12 avec 36. Il y a aussi une grille du jour, la même pour tous les joueurs.",
        },
      ],
    },
    {
      heading: "Qui a inventé le démineur ?",
      blocks: [
        {
          type: "p",
          text: "Il n'y a pas d'inventeur unique. L'idée de découvrir une grille en évitant des mines cachées est apparue dans plusieurs jeux avant la version célèbre :",
        },
        {
          type: "ul",
          items: [
            "**Mined-Out** (1983), un jeu pour l'ordinateur familial ZX Spectrum signé Ian Andrew et édité par Quicksilva, faisait traverser un champ de mines en indiquant combien de mines se trouvaient à côté du joueur, mais pas où.",
            "**Mines** (1987), de Tom Anderson, pour les stations de travail Unix, est un autre des premiers jeux de déminage.",
          ],
        },
        {
          type: "p",
          text: "La version qui a rendu le jeu célèbre dans le monde entier est le **Démineur de Microsoft**. Il a été créé par **Curt Johnson** et **Robert Donner**, tous deux employés de Microsoft à l'époque. Johnson l'a d'abord écrit pour OS/2 d'IBM, et Donner l'a porté sur Windows. Johnson a expliqué que le principe venait d'un autre jeu (mais pas, selon lui, de Mined-Out), et lequel n'a jamais été établi : méfiez-vous donc de toute source qui désigne un « inventeur » unique.",
        },
      ],
    },
    {
      heading: "Quand le démineur a-t-il été créé ?",
      blocks: [
        {
          type: "table",
          head: ["Année", "Ce qui s'est passé"],
          rows: [
            ["1983", "Sortie de Mined-Out sur ZX Spectrum."],
            ["1987", "Apparition de Mines, un jeu de déminage pour Unix."],
            [
              "1990",
              "Première sortie du Démineur de Microsoft, dans le Microsoft Entertainment Pack pour Windows.",
            ],
            [
              "1992",
              "Le Démineur est inclus dans l'installation standard de Windows 3.1, à la place de Reversi.",
            ],
            [
              "2000",
              "Un article de mathématiques montre que savoir si une position de démineur est cohérente est un problème NP-complet, l'un des problèmes difficiles de l'informatique.",
            ],
            [
              "2007",
              "La refonte de Windows Vista ajoute un thème « Jardin fleuri » avec des fleurs à la place des mines.",
            ],
            [
              "2012",
              "Windows 8 n'inclut plus le Démineur ; Microsoft le publie à la place comme application gratuite dans sa boutique.",
            ],
          ],
        },
        {
          type: "p",
          text: "Le démineur s'est autant répandu parce qu'il était fourni gratuitement avec Windows pendant deux décennies. On dit souvent qu'il a eu un effet secondaire utile : tout comme le Solitaire a habitué les gens à faire glisser avec la souris, le Démineur a appris aux nouveaux utilisateurs à faire des clics gauche et droit précis.",
        },
      ],
    },
    {
      heading: "Pourquoi il vaut toujours la peine d'y jouer",
      blocks: [
        {
          type: "p",
          text: "Sous les mines, le démineur est un casse-tête logique, plus proche du sudoku que d'un jeu de hasard. Dès que vous apprenez à lire les chiffres ensemble, des motifs comme le 1-2-1 sautent aux yeux et vous pouvez dégager des grilles entières sans un seul clic risqué. Notre guide [comment gagner au démineur](/fr/guides/comment-gagner-au-demineur/) détaille ces motifs avec des schémas.",
        },
        {
          type: "p",
          text: "Le Démineur de GameLake est conçu pour les écrans tactiles, et chaque grille se résout par la logique seule : vous n'avez jamais à deviner. Si vous êtes bloqué, **Apprends-moi** vous montre quels chiffres lire et explique le coup suivant.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelles sont les règles du démineur ?",
      "Ouvrir toutes les cases qui ne sont pas des mines. Chaque case ouverte indique combien de mines la touchent, diagonales comprises. Servez-vous de ces chiffres pour trouver les mines, marquez-les d'un drapeau et évitez de les ouvrir.",
    ],
    [
      "Qui a inventé le démineur ?",
      "Personne en particulier. Parmi les jeux de chasse aux mines plus anciens, on trouve Mined-Out (1983) et Mines (1987). Le Démineur de Microsoft, la version célèbre, a été créé par Curt Johnson et Robert Donner.",
    ],
    [
      "Quand le démineur a-t-il été créé ?",
      "Le Démineur de Microsoft est sorti en 1990 dans le Microsoft Entertainment Pack et a fait partie de Windows 3.1 dès 1992. Des jeux semblables existaient depuis 1983.",
    ],
    [
      "Que signifient les chiffres au démineur ?",
      "Le nombre de mines dans les huit cases autour de ce chiffre. Une case vide signifie zéro.",
    ],
    [
      "Le démineur est-il toujours sur Windows ?",
      "Il n'est plus inclus depuis Windows 8, en 2012. Microsoft propose une application Démineur gratuite dans sa boutique, et vous pouvez y jouer dans n'importe quel navigateur, par exemple sur GameLake.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-play-sudoku",
    "how-to-set-up-solitaire",
  ],
};

export default article;
