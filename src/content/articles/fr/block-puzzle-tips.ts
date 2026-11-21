import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "block-puzzle-tips",
  slug: "astuces-block-puzzle",
  game: "blockpuzzle",
  title: "Astuces Block Puzzle : comment faire un gros score",
  seoTitle: "Astuces Block Puzzle : faire un gros score | GameLake",
  description:
    "Marquez plus à Block Puzzle : centre libre, trois pièces prévues, grosses pièces d'abord, pas de trous isolés, combos et séries enchaînés.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour faire un gros score à Block Puzzle, **gardez le milieu de la grille libre** pour que les grosses pièces rentrent toujours, **regardez les trois pièces avant d'en poser une** et jouez en général la plus grosse d'abord, et **ne laissez jamais de case vide isolée**. Les points viennent des lignes effacées : préparez des **combos** (plusieurs lignes avec une seule pièce) et effacez coup après coup pour faire monter le multiplicateur de **série**.",
  sections: [
    {
      heading: "Comment marche le score",
      blocks: [
        {
          type: "p",
          text: "La grille fait 9×9 et se divise en neuf carrés de 3×3. Vous recevez trois pièces à la fois et les faites glisser sur la grille ; on ne peut pas les faire pivoter. Remplissez toute une **ligne**, toute une **colonne** ou tout un **carré 3×3** et ces blocs s'effacent. Une fois les trois pièces posées, vous en recevez trois nouvelles. La partie se termine quand **aucune** des pièces restantes ne rentre nulle part.",
        },
        {
          type: "p",
          text: "Sur GameLake, chaque bloc posé rapporte 1 point, mais les vrais points viennent des lignes effacées, et ils grimpent vite quand vous en effacez plusieurs d'un coup :",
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
          caption:
            "Lignes, colonnes et carrés 3×3 comptent tous comme des lignes. Une série multiplie ces points.",
        },
        {
          type: "p",
          text: "Effacez à chaque coup et vous construisez une **série** : le deuxième coup gagnant d'affilée compte ×1,5, le troisième ×2, et ainsi de suite jusqu'à ×4. Vous pouvez poser jusqu'à deux pièces qui n'effacent rien entre deux sans perdre la série ; une troisième y met fin.",
        },
      ],
    },
    {
      heading: "1. Gardez le centre libre",
      blocks: [
        {
          type: "p",
          text: "Le problème, ce sont les grosses pièces. La barre de 5 a besoin de cinq cases vides alignées, et le grand coin, la croix et le grand T ont chacun besoin d'une zone de 3×3. Le milieu de la grille est le seul endroit où elles rentrent toujours, et le plus difficile à nettoyer une fois encombré. Construisez depuis les bords et les coins vers l'intérieur, et gardez le carré central pour la fin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "112223344",
              "1.......4",
              "5.......4",
              "5..ooo...",
              "5..ooo..6",
              "...ooo..6",
              "2.......6",
              "2........",
              "22.113355",
            ],
            tray: [["#####"], ["#..", "#..", "###"], ["##", "##"]],
          },
          alt: "Une grille de Block Puzzle avec des blocs le long des bords et le carré 3×3 du milieu laissé vide. En dessous, le plateau contient une barre de cinq, un grand coin en L et un carré de 2×2, et les trois rentreraient.",
          caption:
            "Une grille en bonne santé : les blocs longent les bords, le centre (teinté) est libre, et même la barre de 5 et le grand coin rentrent sans peine.",
        },
      ],
    },
    {
      heading: "2. Regardez d'abord les trois pièces",
      blocks: [
        {
          type: "p",
          text: "Avant de poser quoi que ce soit, regardez tout le plateau et demandez-vous : **où va aller chacune de ces trois pièces ?** L'ordre compte. Une petite pièce posée à la légère peut prendre la seule place restante pour une grosse, et vous voilà coincé avec une pièce qui ne rentre pas : la partie est finie.",
        },
        {
          type: "ul",
          items: [
            "**Posez d'abord la pièce la plus grosse ou la plus encombrante,** tant qu'elle a de la place.",
            "**Les petites pièces sont vos bouche-trous.** Gardez-les pour les espaces que les grosses ne peuvent pas utiliser.",
            "**Si une pose efface une ligne,** comptez la place qu'elle libère : parfois, jouer d'abord une petite pièce pour effacer une ligne, c'est justement ce qui fait de la place pour la grosse.",
          ],
        },
      ],
    },
    {
      heading: "3. Ne laissez pas de trous isolés",
      blocks: [
        {
          type: "p",
          text: "Une case vide entourée de blocs sur ses quatre côtés ne peut être remplie que par la pièce d'un seul bloc (ou en effaçant une ligne qui passe par elle). Deux ou trois trous comme ça disséminés sur la grille, et chaque ligne et colonne où ils se trouvent devient presque impossible à compléter.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "1.2.33..4",
              "11h2.3.44",
              "..5.6.3..",
              ".55.66h6.",
              "...2..1..",
              ".44.2...5",
              "44h12.3.5",
              "..1..6...",
              "1...66.22",
            ],
          },
          alt: "Une grille de Block Puzzle en désordre, avec des pièces éparpillées partout et trois cases vides isolées, entourées en orange, bloquées sur leurs quatre côtés.",
          caption:
            "Une grille en difficulté : des blocs éparpillés au milieu et trois trous enfermés (entourés) que seul un bloc unique peut combler.",
        },
        {
          type: "p",
          text: "Posez les pièces bien calées contre le bord de la grille ou contre d'autres blocs, côtés plats contre côtés plats. Une grille nette aux bords droits laisse de la place pour n'importe quelle forme ; une grille en dents de scie n'en laisse presque pour aucune.",
        },
      ],
    },
    {
      heading: "4. Préparez des combos",
      blocks: [
        {
          type: "p",
          text: "Effacer une ligne à la fois vous maintient en vie, mais rapporte peu. Construisez plutôt deux lignes à qui il manque des cases **au même endroit**, une ligne et une colonne qui se croisent, ou une ligne et un carré 3×3, puis terminez les deux avec une seule pièce.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "22..c....",
              "2...c..3.",
              "....c..33",
              "5...c....",
              "55..c..1.",
              "5...c..1.",
              "4...c.611",
              "44..p.66.",
              "cccppcccc",
            ],
          },
          alt: "Une grille de Block Puzzle où une petite pièce en coin de trois blocs, en vert clair, vient de combler les derniers trous de la ligne du bas et de la colonne du milieu. Les blocs de cette ligne et de cette colonne sont mis en évidence car ils vont s'effacer.",
          caption:
            "Une seule petite pièce en coin (vert clair) complète la ligne du bas et la colonne du milieu d'un coup : deux lignes, 50 points au lieu de 20.",
        },
        {
          type: "p",
          text: "N'oubliez pas les carrés 3×3. Ce sont souvent les lignes les plus rapides à compléter, et une pièce qui termine un carré et une ligne à la fois offre un combo à bon compte.",
        },
      ],
    },
    {
      heading: "5. Entretenez votre série",
      blocks: [
        {
          type: "p",
          text: "Comme la série survit à deux poses qui n'effacent rien, le meilleur rythme est : effacer, poser, poser, effacer. Ayez toujours au moins une ligne à une pièce d'être complète, pour avoir un effacement prêt quand votre série en a besoin. Plusieurs lignes à moitié remplies sur la grille valent mieux qu'une ligne parfaite qui attend une barre de 5.",
        },
      ],
    },
    {
      heading: "6. Effacez avant que la grille se remplisse",
      blocks: [
        {
          type: "p",
          text: "Quand la grille est remplie à plus de la moitié environ, arrêtez de construire des combos et effacez tout ce que vous pouvez. Un combo ne vaut rien si vous manquez de place avant de le terminer. À ce stade, effacer des lignes au milieu de la grille est particulièrement précieux, car cela rouvre l'espace dont les grosses pièces ont besoin.",
        },
      ],
    },
    {
      heading: "Facile, Moyen, Difficile et le défi du jour",
      blocks: [
        {
          type: "ul",
          items: [
            "**Facile** donne surtout de petites pièces, essaie de vous proposer des plateaux qui rentrent en entier et permet d'annuler un coup. Objectif : 1 000 points.",
            "**Moyen** donne des pièces plus grosses et s'assure qu'au moins une pièce de chaque nouveau plateau rentre. Objectif : 1 500 points.",
            "**Difficile** donne davantage de formes encombrantes, mais s'assure aussi qu'au moins une pièce de chaque plateau rentre. Objectif : 1 200 points.",
            "**Le défi du jour** donne à tout le monde les mêmes pièces dans le même ordre, pour comparer les scores équitablement. Objectif : 1 200 points.",
          ],
        },
        {
          type: "p",
          text: "Atteignez l'objectif pour que la partie compte comme une victoire, et doublez-le ou triplez-le pour gagner plus d'étoiles. Si vous ne voyez pas de bon coup, touchez **Apprends-moi** : Hops met un emplacement en évidence et explique pourquoi il est bon, par exemple parce qu'il efface une ligne, en complète presque une ou place une grosse pièce tant qu'il reste de la place. Vous aimez ce genre de casse-tête ? Essayez nos [astuces Bubble Shooter](/fr/guides/astuces-bubble-shooter/) ou [le sudoku pour débutants](/fr/guides/comment-jouer-au-sudoku/), qui utilise la même grille de 9×9 en carrés de 3×3.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment faire un gros score à Block Puzzle ?",
      "Effacez plusieurs lignes avec une seule pièce pour faire des combos, et effacez coup après coup pour le multiplicateur de série. Gardez le milieu libre et évitez les trous isolés pour tenir longtemps.",
    ],
    [
      "Quand se termine une partie de Block Puzzle ?",
      "Quand aucune des pièces de votre plateau ne rentre nulle part sur la grille. Laisser de la place aux grosses pièces est la clé des longues parties.",
    ],
    [
      "Peut-on faire pivoter les pièces à Block Puzzle ?",
      "Non. Les pièces gardent leur forme : il faut donc prévoir où chacune va rentrer avant de la poser.",
    ],
    [
      "Qu'est-ce qui compte comme une ligne à Block Puzzle ?",
      "Une ligne complète, une colonne complète ou un carré 3×3 complet. Les trois s'effacent de la même façon, et en effacer plusieurs avec une seule pièce fait un combo.",
    ],
    [
      "Comment fonctionne la série ?",
      "Chaque coup gagnant d'affilée augmente le multiplicateur : ×1,5 pour le deuxième, ×2 pour le troisième, jusqu'à ×4. Jusqu'à deux poses sans effacement entre deux n'interrompent pas la série.",
    ],
    [
      "Faut-il poser la plus grosse pièce d'abord ?",
      "En général, oui. Les grosses pièces ont besoin du plus de place : posez-les tant qu'elles rentrent et gardez les petites pour combler les trous.",
    ],
  ],
  related: [
    "how-to-play-block-puzzle",
    "bubble-shooter-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
