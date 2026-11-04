import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-four-in-a-row",
  slug: "regles-du-4-en-ligne",
  game: "connect4",
  title: "Règles du 4 en ligne : comment jouer quand on débute",
  seoTitle: "Règles du 4 en ligne pour débutants | GameLake",
  description:
    "Les règles du 4 en ligne simplement : la grille de 7×6, lâcher un jeton, les quatre façons de gagner, qui commence, les nuls et les questions fréquentes.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Le 4 en ligne se joue sur une grille verticale de **7 colonnes et 6 rangées**. Deux joueurs lâchent chacun leur tour un jeton dans une colonne qui n'est pas pleine, et le jeton tombe sur **la case libre la plus basse**. Le premier qui aligne **quatre jetons**, à l'horizontale, à la verticale ou en diagonale, gagne. Si les 42 cases se remplissent sans alignement de quatre, la partie est nulle.",
  sections: [
    {
      heading: "Le matériel",
      blocks: [
        {
          type: "p",
          text: "Une grille debout de 7 colonnes et 6 rangées (42 cases), et 21 jetons de chacune des deux couleurs. C'est exactement de quoi remplir toutes les cases : on n'en manque jamais. Le jeu a été vendu sous de nombreux noms, le plus connu en France étant Puissance 4, la version sortie par Milton Bradley en 1974. Les règles ci-dessous sont les règles standard qu'elles partagent toutes.",
        },
        {
          type: "p",
          text: "Pas besoin de plateau pour apprendre : [le 4 en ligne de GameLake](/fr/jeux/4-en-ligne/) utilise la même grille de 7×6, avec des jetons verts pour vous et orange pour Hops la grenouille ou pour un ami.",
        },
      ],
    },
    {
      heading: "Les règles, étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "Chaque joueur choisit une couleur. Décidez qui commence (voir plus bas).",
            "À votre tour, lâchez **un jeton** par le haut de n'importe quelle colonne qui a encore de la place.",
            "Le jeton tombe tout droit jusqu'à la case libre la plus basse de cette colonne. Impossible de le placer plus haut ou au milieu de la grille.",
            "Jouez chacun votre tour. On ne peut pas passer son tour, déplacer un jeton déjà joué ni en jouer deux à la fois.",
            "Le premier joueur qui a **quatre jetons alignés** gagne aussitôt.",
            "Si la grille se remplit sans que personne ait aligné quatre jetons, la partie est **nulle**.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              "...O...",
              "..GGO..",
            ],
            arrows: [3],
            highlight: ["3,3"],
          },
          alt: "Une grille de 4 en ligne avec cinq jetons en bas. Une flèche pointe vers la colonne du milieu, et un anneau marque la case vide juste au-dessus du jeton orange de cette colonne.",
          caption:
            "Le vert lâche un jeton dans la colonne du milieu. Il traverse les cases vides et s'arrête sur le jeton orange (entouré).",
        },
        {
          type: "p",
          text: "C'est cette règle de la gravité qui fait tout le jeu. On ne peut jouer que par-dessus ce qui est déjà là : chaque jeton lâché rend aussi jouable la case du dessus, pour vous ou pour l'adversaire.",
        },
      ],
    },
    {
      heading: "Les quatre façons de gagner",
      blocks: [
        {
          type: "p",
          text: "Un alignement de quatre peut aller dans quatre directions : **à l'horizontale** sur une rangée, **à la verticale** dans une colonne, ou le long de l'une des deux **diagonales**. Toutes comptent pareil. Cinq jetons alignés ou plus gagnent aussi, puisqu'ils contiennent un alignement de quatre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  ".......",
                  ".......",
                  ".OOO...",
                  ".GGGG..",
                ],
                highlight: ["5,1", "5,2", "5,3", "5,4"],
              },
              alt: "Quatre jetons verts côte à côte sur la rangée du bas, entourés, avec trois jetons orange par-dessus.",
              caption: "À l'horizontale.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..GO...",
                  "..GO...",
                  "..GO...",
                ],
                highlight: ["2,2", "3,2", "4,2", "5,2"],
              },
              alt: "Quatre jetons verts empilés dans une colonne, entourés, à côté de trois jetons orange dans la colonne voisine.",
              caption: "À la verticale.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "....G..",
                  "...GO..",
                  "..GGO..",
                  ".GOOGO.",
                ],
                highlight: ["5,1", "4,2", "3,3", "2,4"],
              },
              alt: "Quatre jetons verts qui montent en diagonale du bas à gauche vers le haut à droite, entourés, posés sur d'autres jetons.",
              caption: "En diagonale, montante vers la droite.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..OG...",
                  "..OGG..",
                  ".OGOOG.",
                ],
                highlight: ["2,2", "3,3", "4,4", "5,5"],
              },
              alt: "Quatre jetons verts qui descendent en diagonale du haut à gauche vers le bas à droite, entourés, posés sur d'autres jetons.",
              caption: "En diagonale, descendante vers la droite.",
            },
          ],
        },
        {
          type: "p",
          text: "En comptant toutes les positions de la grille, il existe **69 alignements de quatre possibles** : 24 horizontaux, 21 verticaux et 24 diagonaux. Ce sont les diagonales que les débutants ratent le plus souvent, en attaque comme en défense : vérifiez-les à chaque tour.",
        },
      ],
    },
    {
      heading: "Qui commence ?",
      blocks: [
        {
          type: "p",
          text: "Les règles ne le fixent pas : mettez-vous d'accord avant de commencer. Tirez à pile ou face, laissez commencer le plus jeune ou le perdant de la partie précédente. Mieux vaut alterner, car commencer est un vrai avantage. Une analyse informatique de 1988 a montré que le premier joueur gagne toujours avec un jeu parfait en commençant dans la colonne du milieu.",
        },
        {
          type: "p",
          text: "Mais personne ne joue parfaitement : en pratique, le second joueur gagne bien des parties. Sur GameLake, le premier coup change de camp à chaque partie, pour vous entraîner des deux côtés.",
        },
      ],
    },
    {
      heading: "Comment se termine une partie",
      blocks: [
        {
          type: "ul",
          items: [
            "**Une victoire.** La partie s'arrête dès que quelqu'un aligne quatre jetons, même si le coup bloque aussi l'autre joueur. La victoire la plus rapide possible, c'est le 4e jeton du premier joueur, le 7e jeton de la partie.",
            "**Un nul.** Les 42 cases sont pleines et aucun joueur n'a aligné quatre jetons. Les nuls sont rares entre débutants, qui laissent en général une ligne ouverte quelque part, mais ils deviennent plus fréquents quand les deux joueurs bloquent mieux.",
          ],
        },
      ],
    },
    {
      heading: "Les questions de règles des débutants",
      blocks: [
        {
          type: "table",
          head: ["Question", "Réponse"],
          rows: [
            [
              "Puis-je poser un jeton n'importe où ?",
              "Non. Il tombe toujours dans la case libre la plus basse de la colonne choisie.",
            ],
            [
              "Puis-je jouer dans une colonne pleine ?",
              "Non. Une fois qu'une colonne contient 6 jetons, elle est fermée pour le reste de la partie.",
            ],
            ["Les diagonales comptent-elles ?", "Oui, dans les deux sens."],
            [
              "Cinq jetons alignés, ça gagne ?",
              "Oui. Toute ligne qui contient quatre de vos jetons à la suite gagne.",
            ],
            [
              "Suis-je obligé de bloquer l'adversaire ?",
              "Aucune règle ne l'impose, mais s'il a trois jetons alignés avec une quatrième case jouable, il gagne au tour suivant si vous ne bloquez pas.",
            ],
            ["Puis-je passer ?", "Non. Vous devez lâcher un jeton à chaque tour."],
          ],
        },
      ],
    },
    {
      heading: "Jouer sur GameLake",
      blocks: [
        {
          type: "p",
          text: "Touchez (ou cliquez) une colonne pour lâcher votre jeton vert. Affrontez **Hops la grenouille** en Facile, Moyen ou Difficile : en Facile il voit deux coups à l'avance, en Moyen quatre et en Difficile six, ce qui fait du Difficile un vrai défi. Choisissez **2 joueurs** pour affronter un ami sur le même téléphone ou ordinateur, en vous le passant à chaque tour. C'est gratuit, ça marche dans le navigateur et sans téléchargement.",
        },
      ],
    },
    {
      heading: "Trois conseils pour vos premières parties",
      blocks: [
        {
          type: "ol",
          items: [
            "**Commencez dans la colonne du milieu.** Les cases centrales appartiennent à plus de lignes possibles que celles des bords : elles vous donnent plus de façons d'aligner quatre jetons.",
            "**Cherchez les menaces avant chaque coup.** Repérez tout alignement de trois jetons adverses dont la quatrième case ne peut pas être ignorée, et bloquez-le.",
            "**Ne lâchez pas un jeton juste sous une case dont l'adversaire a besoin.** Il pourrait jouer par-dessus et gagner.",
          ],
        },
        {
          type: "p",
          text: "Quand vous serez prêt pour la suite, notre [stratégie gagnante au 4 en ligne](/fr/guides/comment-gagner-au-4-en-ligne/) explique les doubles menaces et l'idée des rangées paires et impaires qu'utilisent les bons joueurs.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment joue-t-on au 4 en ligne ?",
      "Les joueurs lâchent chacun leur tour un jeton dans une colonne d'une grille verticale de 7×6. Chaque jeton tombe sur la case libre la plus basse. Le premier à aligner quatre jetons, à l'horizontale, à la verticale ou en diagonale, gagne.",
    ],
    [
      "Combien de jetons a chaque joueur ?",
      "21 chacun. La grille compte 42 cases : à eux deux, les joueurs peuvent la remplir exactement.",
    ],
    [
      "Les diagonales comptent-elles au 4 en ligne ?",
      "Oui. Quatre jetons alignés en diagonale, dans un sens ou dans l'autre, gagnent comme une rangée ou une colonne.",
    ],
    [
      "Que se passe-t-il si la grille est pleine ?",
      "Si les 42 cases sont pleines et que personne n'a aligné quatre jetons, la partie est nulle.",
    ],
    [
      "Qui doit commencer ?",
      "Mettez-vous d'accord avant de commencer, et alternez d'une partie à l'autre. Le premier joueur a un avantage : avec un jeu parfait, commencer dans la colonne du milieu gagne toujours.",
    ],
    [
      "Peut-on jouer au 4 en ligne tout seul ?",
      "Oui. Sur GameLake, vous pouvez affronter Hops la grenouille en Facile, Moyen ou Difficile, ou choisir 2 joueurs pour jouer avec un ami sur un seul appareil.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "tic-tac-toe-strategy",
    "how-to-play-reversi",
  ],
};

export default article;
