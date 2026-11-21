import type { TranslatedArticle } from "../types";

/*
 * Diagrams copied verbatim from the English guide (checked there with the game engine).
 */

const article: TranslatedArticle = {
  source: "how-to-play-block-puzzle",
  slug: "regles-block-puzzle",
  game: "blockpuzzle",
  title: "Règles du Block Puzzle : comment jouer quand on débute",
  seoTitle: "Règles du Block Puzzle pour débutants | GameLake",
  description:
    "Les règles du Block Puzzle pour débuter : poser les pièces, effacer lignes, colonnes et carrés 3×3, le score et les séries, et quand la partie se termine.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Au Block Puzzle, vous faites glisser des pièces sur une grille de 9×9. Remplissez toute une **ligne**, une **colonne** ou un **carré 3×3** et il s'efface, ce qui libère de la place. Vous recevez trois pièces à la fois, on ne peut pas les faire pivoter, et la partie se termine quand **aucune pièce de votre plateau ne rentre** nulle part. Effacer plusieurs lignes d'un coup, ou effacer coup après coup, rapporte le plus de points.",
  sections: [
    {
      heading: "La grille et les pièces",
      blocks: [
        {
          type: "p",
          text: "La grille fait 9×9 cases, divisée par des traits plus épais en neuf carrés de 3×3, comme une grille de sudoku. En dessous se trouve un plateau avec **trois pièces**. Chaque pièce est une forme fixe de 1 à 5 blocs : blocs seuls, barres courtes et longues, petits et grands coins, carrés, formes en T, L, P, S et en croix, un U, et même une paire de blocs qui ne se touchent que par un coin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
            ],
            tray: [["###"], ["##", "##"], ["#..", "#..", "###"]],
          },
          alt: "Une grille de Block Puzzle vide de 9 sur 9, divisée en neuf carrés de 3 sur 3. En dessous, le plateau contient trois pièces : une barre de trois blocs, un carré de 2 sur 2 et un grand coin en L.",
          caption: "Une nouvelle partie : une grille vide et trois pièces sur le plateau.",
        },
        {
          type: "p",
          text: "Les pièces **ne peuvent pas pivoter ni être retournées**. Une barre couchée reste couchée : la même forme dans des orientations différentes apparaît comme des pièces distinctes. C'est une grande partie du défi : il faut trouver une place à chaque pièce exactement telle qu'elle arrive.",
        },
      ],
    },
    {
      heading: "Comment poser une pièce",
      blocks: [
        {
          type: "ol",
          items: [
            "**Faites glisser** une pièce du plateau vers la grille. Une ombre montre où elle va se poser.",
            "**Lâchez-la** là où l'ombre rentre. Si une case en dessous est déjà prise, la pièce revient sur le plateau.",
            "**Posez les trois** pièces, dans l'ordre que vous voulez, et trois nouvelles arrivent.",
          ],
        },
        {
          type: "p",
          text: "Vous pouvez aussi toucher une pièce pour la prendre, puis toucher la grille là où elle doit aller. Sur ordinateur, appuyez sur 1, 2 ou 3 pour choisir une pièce, déplacez-la avec les flèches et appuyez sur Entrée pour la poser.",
        },
      ],
    },
    {
      heading: "Effacer des lignes",
      blocks: [
        {
          type: "p",
          text: "Une **ligne**, c'est une rangée complète, une colonne complète ou un carré 3×3 complet. Dès qu'une pièce en complète une, tous ses blocs disparaissent. Les pièces ne tombent pas ensuite : le reste de la grille reste exactement à sa place.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              "...2.....",
              ".........",
              ".........",
              "....3....",
              "...33....",
              "1.......2",
              "ccccccppp",
            ],
          },
          alt: "Une grille presque vide. Une barre de trois blocs, en vert clair, vient de combler les trois dernières cases de la rangée du bas, et toute la rangée du bas est mise en évidence car elle va s'effacer.",
          caption:
            "Une barre de trois blocs (vert clair) termine la rangée du bas, qui s'efface : 3 points pour les blocs plus 20 pour la ligne.",
        },
        {
          type: "p",
          text: "Rangées, colonnes et carrés 3×3 peuvent s'effacer ensemble. Complétez-en plusieurs avec une seule pièce et vous faites un **combo**, qui vaut bien plus que les mêmes lignes effacées une à une.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".......4.",
              ".......44",
              ".........",
              "....5....",
              "...555...",
              "ccc......",
              "ccp..4...",
              "ccpcccccc",
            ],
          },
          alt: "Une grille où une barre verticale de deux blocs, en vert clair, comble les derniers trous de la rangée du bas et du carré 3 sur 3 en bas à gauche. Les deux sont mis en évidence car ils s'effacent ensemble.",
          caption:
            "Une petite barre complète la rangée du bas et le carré en bas à gauche : deux lignes, 50 points plus 2 pour les blocs.",
        },
      ],
    },
    {
      heading: "Le score et les séries",
      blocks: [
        {
          type: "p",
          text: "Chaque bloc posé rapporte 1 point. Effacer des lignes rapporte beaucoup plus, et encore plus quand elles s'effacent ensemble :",
        },
        {
          type: "table",
          head: ["Lignes effacées par une pièce", "Points"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
        },
        {
          type: "p",
          text: "Effacez sur plusieurs coups d'affilée et vous construisez une **série**. Votre deuxième coup gagnant compte ×1,5, le troisième ×2, et cela monte d'une moitié à chaque fois, jusqu'à ×4. La série pardonne un peu : vous pouvez poser jusqu'à **deux pièces qui n'effacent rien** entre deux effacements, mais la troisième y met fin.",
        },
      ],
    },
    {
      heading: "Quand la partie se termine",
      blocks: [
        {
          type: "p",
          text: "Pas de chronomètre ni de limite de coups. La partie se termine seulement quand **aucune des pièces encore sur votre plateau ne rentre** nulle part sur la grille. Une seule pièce qui rentre suffit pour continuer : une seule case vide peut vous sauver si une pièce d'un bloc attend.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "234.51.46",
              ".44646..5",
              "1.164..26",
              "16.6..6..",
              "...11..35",
              ".4434.4..",
              "..55..54.",
              "3..2.6.41",
              "66.231..4",
            ],
            tray: [["#####"], ["##", "##"], [".#.", "###", ".#."]],
          },
          alt: "Une grille encombrée, avec des blocs éparpillés partout et seulement de petits trous entre eux. Le plateau contient une barre de cinq blocs, un carré de 2 sur 2 et une croix, et aucune ne rentre dans un trou.",
          caption:
            "Partie terminée : beaucoup de cases vides, mais aucune suite droite de cinq, aucun 2×2 libre et pas de place pour la croix.",
        },
        {
          type: "p",
          text: "Voilà pourquoi les blocs éparpillés sont dangereux. Cette grille n'est remplie qu'un peu plus qu'à moitié, et pourtant rien ne rentre. En Facile, s'il vous reste votre annulation, le jeu s'arrête et vous laisse reprendre votre dernier coup avant la fin.",
        },
      ],
    },
    {
      heading: "Votre première partie : un plan simple",
      blocks: [
        {
          type: "ol",
          items: [
            "**Regardez les trois pièces avant de jouer.** Demandez-vous où ira chacune, pas seulement la première.",
            "**Commencez dans un coin ou le long d'un bord.** Les pièces calées contre le bord laissent le milieu libre pour les grosses formes plus tard.",
            "**Posez d'abord les grosses pièces,** tant qu'elles ont de la place, et gardez les petites pour combler les trous.",
            "**Visez les lignes que vous pouvez finir bientôt.** Une rangée ou un carré 3×3 à qui il ne manque qu'une ou deux cases, c'est un effacement qui attend.",
            "**Évitez les trous isolés.** Une case entourée de blocs sur ses quatre côtés ne peut être comblée que par une pièce d'un bloc.",
          ],
        },
        {
          type: "p",
          text: "Garder les blocs groupés le long des bords, avec le milieu libre, c'est le cœur de toute bonne stratégie. Quand vous serez prêt pour les combos, les séries et les gros scores, lisez [les astuces Block Puzzle](/fr/guides/astuces-block-puzzle/).",
        },
      ],
    },
    {
      heading: "Les modes de GameLake",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Pièces", "Aide", "Objectif"],
          rows: [
            [
              "Facile",
              "Surtout petites ; le jeu essaie de donner des plateaux qui rentrent en entier",
              "Une annulation",
              "1 000",
            ],
            [
              "Moyen",
              "Plus grosses ; le jeu essaie d'en faire rentrer au moins une",
              "Aucune",
              "1 500",
            ],
            ["Difficile", "Plus de formes encombrantes, au moins une rentre", "Aucune", "1 200"],
            ["Défi du jour", "Les mêmes pièces pour tout le monde", "Aucune", "1 200"],
          ],
          caption:
            "Atteignez l'objectif pour gagner ; doublez-le pour deux étoiles et triplez-le pour trois. Apprends-moi fonctionne dans tous les modes.",
        },
        {
          type: "p",
          text: "Le principe vous semblera familier si vous avez joué à Block Blast ou à d'autres jeux de blocs : poser des formes, remplir des lignes, faire de la place. La version de GameLake utilise une grille de 9×9 où les carrés 3×3 comptent aussi comme des lignes. Si vous hésitez sur l'endroit où jouer, touchez **Apprends-moi** : Hops met un emplacement en évidence et explique pourquoi il est bon, qu'il efface une ligne, en rapproche une de l'effacement ou case une grosse pièce tant qu'il reste de la place.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment joue-t-on au Block Puzzle ?",
      "Faites glisser les trois pièces de votre plateau sur la grille de 9×9. Remplissez une rangée, une colonne ou un carré 3×3 pour l'effacer. La partie se termine quand aucune de vos pièces ne rentre.",
    ],
    [
      "Peut-on faire pivoter les pièces au Block Puzzle ?",
      "Non. Les pièces gardent la forme et l'orientation dans lesquelles elles arrivent : il faut trouver une place qui leur convient telles quelles.",
    ],
    [
      "Les blocs tombent-ils après l'effacement d'une ligne ?",
      "Non. Seule la ligne effacée disparaît ; tous les autres blocs restent à leur place.",
    ],
    [
      "Comment marche le score au Block Puzzle ?",
      "1 point par bloc posé, 20 points pour une ligne, 50 pour deux d'un coup, 90 pour trois et 140 pour quatre, multipliés par votre bonus de série.",
    ],
    [
      "Quand une partie de Block Puzzle se termine-t-elle ?",
      "Quand aucune des pièces restantes sur votre plateau ne rentre nulle part sur la grille. Il n'y a pas de chronomètre.",
    ],
    [
      "Qu'est-ce qui compte comme une ligne ?",
      "Une rangée complète, une colonne complète ou un carré 3×3 complet. Les trois s'effacent de la même façon.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
