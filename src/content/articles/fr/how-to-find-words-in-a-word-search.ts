import type { TranslatedArticle } from "../types";

/*
 * Localized: a real French Hard puzzle from GameLake's own generator
 * (src/games/wordsearch/engine.ts, generate("fr", "hard", mulberry32(6), 0), theme "Vie du lac").
 * The word positions below are the generator's placements.
 */
const grid = [
  "RELNENUPHARP",
  "HOOLAEIVARAL",
  "EUSNOENPRGLC",
  "BELEGURGIDAO",
  "AOROARTLYSSE",
  "RELECUHRTCIU",
  "CSOEALEOEUHT",
  "NLAUHERONIGR",
  "CHVDRANACLNO",
  "ELLIUONERGST",
  "KUCANNLERRUR",
  "TPPOISSONSTC",
];

const article: TranslatedArticle = {
  source: "how-to-find-words-in-a-word-search",
  slug: "astuces-mots-meles",
  game: "wordsearch",
  title: "Mots mêlés : comment trouver les mots plus vite",
  seoTitle: "Mots mêlés : trouver les mots plus vite | GameLake",
  description:
    "Des astuces de mots mêlés qui marchent : la lettre la plus rare, les lettres doublées, le balayage ligne par ligne et les huit directions.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour trouver vite les mots d'une grille de mots mêlés, ne relisez pas la grille lettre par lettre pour chaque mot. Prenez la **lettre la plus rare** du mot (comme Y, K, Z, X ou W) ou une **paire caractéristique** comme une lettre doublée, balayez la grille pour la trouver, puis vérifiez les **huit directions** autour de chaque occurrence. Commencez par les mots longs et barrez chaque mot au fur et à mesure.",
  sections: [
    {
      heading: "D'abord, sachez dans quels sens vont les mots",
      blocks: [
        {
          type: "p",
          text: "Un mot caché est toujours une ligne droite de lettres qui se touchent, mais cette ligne peut aller dans huit directions : à l'horizontale, à la verticale, sur deux diagonales, et ces quatre-là à l'envers. Le nombre de directions utilisées fait la difficulté d'une grille : vérifiez-le avant de commencer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: ["RELNE", "HOOLA", "EUSNO", "BELEG", "AOROA"],
            compass: "2,2",
          },
          alt: "Un bloc de 5 sur 5 lettres avec huit flèches qui partent de la lettre centrale : haut, bas, gauche, droite et les quatre diagonales.",
          caption: "À partir de n'importe quelle lettre, un mot peut partir dans huit directions.",
        },
        {
          type: "table",
          head: ["Niveau GameLake", "Grille", "Mots", "Directions"],
          rows: [
            ["Facile", "8×8", "6", "Horizontale et verticale"],
            [
              "Moyen (et la grille du jour)",
              "10×10",
              "8",
              "Horizontale, verticale, et en diagonale vers le bas à droite et vers le haut à droite",
            ],
            ["Difficile", "12×12", "11", "Les huit, y compris à l'envers"],
          ],
        },
      ],
    },
    {
      heading: "Technique 1 : commencez par la lettre la plus rare",
      blocks: [
        {
          type: "p",
          text: "Chercher la première lettre est lent quand c'est une lettre courante comme E, A ou S, car elle apparaît partout. Cherchez plutôt **la lettre la moins courante du mot**. Des lettres comme J, Q, X, Z, K, Y et W sont bien plus rares en français : il n'y a que quelques endroits à vérifier.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            focus: ["4,8"],
            found: [["5,9", "1,5"]],
          },
          alt: "Une grille de mots mêlés de 12 sur 12. Il n'y a qu'un seul Y dans toute la grille, entouré en vert clair, et le mot CYGNE est surligné : il part en diagonale vers le haut à gauche en passant par lui.",
          caption:
            "Vous cherchez CYGNE ? Il n'y a qu'un seul Y dans cette grille : CYGNE passe forcément par là. Il part en diagonale, à l'envers.",
        },
        {
          type: "p",
          text: "Une fois la lettre rare trouvée, regardez ses huit voisines pour la lettre qui vient après (ou avant) dans le mot, puis suivez cette ligne. Deux lettres qui correspondent à la suite vous donnent la direction ; le reste n'est que vérification.",
        },
      ],
    },
    {
      heading: "Technique 2 : cherchez les paires et les lettres doublées",
      blocks: [
        {
          type: "p",
          text: "Si un mot n'a pas de lettre rare, cherchez plutôt une paire. Les **lettres doublées** sautent aux yeux : le LL de GRENOUILLE, le SS de POISSON. Les paires inhabituelles marchent aussi, comme GN, PH, CH ou QU. L'œil repère deux lettres ensemble bien plus vite qu'une lettre parmi 144.",
        },
        {
          type: "tip",
          text: "Méfiez-vous des leurres. Les lettres de remplissage sont aléatoires, donc une paire peut apparaître par hasard (cette grille a un SS isolé au milieu de la cinquième ligne). Vérifiez toujours le mot entier avant de le sélectionner.",
        },
      ],
    },
    {
      heading: "Technique 3 : balayez la grille dans l'ordre",
      blocks: [
        {
          type: "p",
          text: "Jeter des coups d'œil au hasard fait regarder les mêmes endroits encore et encore. Balayez plutôt : parcourez des yeux (ou du doigt) chaque ligne de gauche à droite, de haut en bas, en ne cherchant qu'une lettre ou une paire. Puis balayez les colonnes de haut en bas pour les mots verticaux. Ça semble plus lent, mais vous ne ratez jamais un endroit.",
        },
        {
          type: "p",
          text: "Une version plus rapide pour les joueurs expérimentés : gardez **toute la liste de mots** en tête pendant le balayage, et arrêtez-vous dès que vous voyez la lettre rare de n'importe quel mot de la liste.",
        },
      ],
    },
    {
      heading: "Technique 4 : trouvez d'abord les mots longs",
      blocks: [
        {
          type: "p",
          text: "Un mot long a bien moins d'endroits où il peut tenir, et il contient en général au moins une lettre caractéristique. Le trouver tôt aide aussi pour la suite : ses lettres sont souvent partagées avec des mots plus courts qui le croisent, et une fois les grands mots entourés, la grille paraît moins chargée. Gardez les mots de trois ou quatre lettres pour la fin.",
        },
      ],
    },
    {
      heading: "Technique 5 : lisez les mots à l'envers… à l'envers",
      blocks: [
        {
          type: "p",
          text: "En Difficile, les mots peuvent aller de droite à gauche et de bas en haut. Notre cerveau est entraîné à lire de gauche à droite : un mot à l'envers passe facilement inaperçu. Deux astuces aident :",
        },
        {
          type: "ul",
          items: [
            "Épelez le mot à l'envers dans votre tête (TORTUE devient EUTROT) et cherchez cela dans les lignes.",
            "Partez de la **dernière** lettre : si un mot se termine par une lettre inhabituelle, cherchez-la et lisez à rebours à partir de là.",
          ],
        },
      ],
    },
    {
      heading: "Technique 6 : barrez au fur et à mesure",
      blocks: [
        {
          type: "p",
          text: "Marquez chaque mot trouvé, dans la grille et dans la liste, pour ne jamais le chercher deux fois. Sur GameLake, les mots trouvés sont entourés au surligneur et barrés automatiquement dans la liste. Les entourages montrent aussi quelles lettres sont déjà utilisées, ce qui aide à repérer les trous où se cachent les derniers mots.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            found: [
              ["9,9", "9,0"],
              ["0,3", "0,10"],
              ["11,2", "11,8"],
              ["2,11", "7,6"],
              ["0,0", "5,5"],
              ["8,8", "8,3"],
              ["9,11", "4,11"],
              ["1,3", "6,8"],
              ["6,0", "2,0"],
              ["7,4", "7,8"],
              ["5,9", "1,5"],
            ],
          },
          alt: "La même grille de 12 sur 12 avec les 11 mots surlignés de différentes couleurs : GRENOUILLE, NENUPHAR, POISSON, CASTOR, ROSEAU, CANARD, TORTUE, LOUTRE, CRABE, HERON et CYGNE, à l'horizontale, à la verticale, en diagonale et à l'envers.",
          caption:
            "Résolu : GRENOUILLE, NENUPHAR, POISSON, CASTOR, ROSEAU, CANARD, TORTUE, LOUTRE, CRABE, HERON et CYGNE. Six d'entre eux sont à l'envers.",
        },
      ],
    },
    {
      heading: "Quand vous êtes bloqué",
      blocks: [
        {
          type: "ul",
          items: [
            "**Changez de technique.** Si la première lettre ne donne rien, passez à la lettre la plus rare ou à une paire.",
            "**Vérifiez les directions que vous avez négligées**, en général l'envers et les diagonales.",
            "**Regardez ailleurs un instant.** Un regard neuf trouve souvent un mot que vous avez fixé sans le voir.",
            "**Utilisez un indice.** GameLake en donne trois par grille ; chacun montre la première lettre d'un mot pas encore trouvé.",
          ],
        },
        {
          type: "p",
          text: "La vitesse compte pour les étoiles. Vous gagnez trois étoiles en finissant **sans indice** dans le temps de référence (1 minute 30 en Facile, 3 minutes en Moyen, 5 en Difficile), et deux étoiles en finissant en moins du double de ce temps.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la façon la plus rapide de résoudre des mots mêlés ?",
      "Cherchez la lettre la plus rare ou une lettre doublée de chaque mot plutôt que sa première lettre, vérifiez les huit directions autour de chaque occurrence et trouvez d'abord les mots longs.",
    ],
    [
      "Dans quels sens peuvent aller les mots dans des mots mêlés ?",
      "À l'horizontale, à la verticale et en diagonale, et dans les grilles plus difficiles aussi à l'envers dans chacun de ces sens : huit en tout. Sur GameLake, Facile utilise l'horizontale et la verticale, Moyen ajoute deux diagonales, et Difficile utilise les huit.",
    ],
    [
      "Faut-il chercher la première lettre d'un mot ?",
      "Seulement si c'est une lettre peu courante. Les lettres fréquentes comme E, A ou S sont partout dans la grille : une lettre rare ou une paire de lettres se trouve plus vite.",
    ],
    [
      "Les mots peuvent-ils se croiser dans des mots mêlés ?",
      "Oui. Deux mots peuvent partager une lettre là où ils se croisent : une lettre déjà entourée peut donc appartenir à un autre mot.",
    ],
    [
      "Comment marchent les indices dans les mots mêlés de GameLake ?",
      "Vous avez trois indices par grille. Chacun entoure la première lettre d'un mot pas encore trouvé. Il faut finir sans indice pour obtenir trois étoiles.",
    ],
  ],
  related: [
    "word-search-for-kids",
    "how-to-do-a-crossword-puzzle",
    "best-starting-words",
  ],
};

export default article;
