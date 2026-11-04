import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-do-a-jigsaw-puzzle",
  slug: "comment-faire-un-puzzle",
  game: "jigsaw",
  title: "Comment faire un puzzle : le guide du débutant",
  seoTitle: "Comment faire un puzzle : guide du débutant | GameLake",
  description:
    "Vous débutez ? Ce qu'est un puzzle, combien de pièces choisir, comment s'installer et trier, et l'ordre pas à pas qui permet de finir chaque puzzle.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour faire un puzzle, retournez toutes les pièces côté image, **trouvez les coins et les pièces à bord droit et montez le cadre**, puis **triez le reste par groupes de couleur** et remplissez l'image zone par zone, en commençant par les parties les plus reconnaissables. Les débutants s'en sortent mieux avec un petit puzzle, une surface plane bien éclairée et l'image de la boîte (ou de l'écran) à portée de vue.",
  sections: [
    {
      heading: "Qu'est-ce qu'un puzzle ?",
      blocks: [
        {
          type: "p",
          text: "Un puzzle est une image découpée en petites pièces qui s'emboîtent et qu'on remet ensemble. La plupart des pièces se relient à leurs voisines par des **tenons** arrondis (les parties qui dépassent) et des **creux** (les encoches où ils s'insèrent). Chaque pièce a exactement une place : le puzzle est terminé quand l'image est de nouveau entière.",
        },
        {
          type: "diagram",
          diagram: { kind: "jigsaw", layout: "kinds" },
          alt: "Trois pièces de puzzle côte à côte : une pièce de coin avec deux côtés droits, une pièce de bord avec un côté droit et une pièce du milieu avec des tenons et des creux sur ses quatre côtés. Les côtés droits sont marqués en vert clair.",
          caption:
            "Les trois sortes de pièces. Les côtés droits sont le premier indice de la place d'une pièce.",
        },
        {
          type: "p",
          text: "Le nom anglais, jigsaw puzzle, vient des fines scies qui servaient à découper les puzzles en bois ; les premiers, fabriqués à Londres vers 1760, étaient des cartes découpées pour enseigner la géographie. Aujourd'hui, la plupart sont en carton imprimé, et de plus en plus se jouent sur écran, comme les puzzles en ligne gratuits de GameLake.",
        },
      ],
    },
    {
      heading: "Choisir son premier puzzle",
      blocks: [
        {
          type: "p",
          text: "Le nombre de pièces compte le plus, mais ce n'est pas la seule chose qui rend un puzzle difficile. Une image nette avec beaucoup de couleurs et d'objets différents est bien plus facile qu'une image avec de grandes zones de ciel, de mer ou de neige unies, car ces zones ne laissent que les formes comme indices.",
        },
        {
          type: "ul",
          items: [
            "**Commencez petit.** En carton, quelques centaines de pièces font un premier projet confortable ; en ligne, une douzaine à quelques dizaines de pièces suffisent pour une première séance.",
            "**Choisissez une image chargée et colorée** avec des objets bien distincts : animaux, bâtiments, bateaux, fleurs.",
            "**Évitez les grandes zones unies, les dégradés et les motifs répétitifs** tant que vous n'avez pas quelques puzzles à votre actif.",
            "**Progressez peu à peu.** Quand un puzzle commence à sembler facile, doublez à peu près le nombre de pièces pour le suivant.",
          ],
        },
        {
          type: "p",
          text: "Les modes de GameLake suivent la même échelle. Chaque image est une large scène illustrée, découpée en une grille de pièces :",
        },
        {
          type: "table",
          head: ["Mode", "Grille", "Pièces", "Pièces de bord", "Modèle"],
          rows: [
            ["Facile", "4 × 3", "12", "10", "Activé"],
            ["Puzzle du jour", "6 × 5", "30", "18", "Au choix"],
            ["Moyen", "7 × 5", "35", "20", "Au choix"],
            ["Difficile", "9 × 7", "63", "28", "Aucun"],
          ],
          caption:
            "Les pièces de bord sont les quatre coins plus les bords. Sur un petit plateau, la plupart des pièces sont des pièces de bord ; sur un grand, la plupart sont des pièces du milieu.",
        },
      ],
    },
    {
      heading: "Installez-vous",
      blocks: [
        {
          type: "p",
          text: "Pour un puzzle sur table, un peu de préparation évite beaucoup de recherches ensuite :",
        },
        {
          type: "ul",
          items: [
            "**Une surface plane plus grande que le puzzle fini,** avec de la place autour pour les tas triés.",
            "**Une bonne lumière, bien répartie.** Les ombres et les reflets font paraître identiques des couleurs voisines.",
            "**Le couvercle de la boîte ou une image** que vous voyez sans déplacer de pièces.",
            "**Quelques plateaux, assiettes ou couvercles** pour séparer les groupes de couleur.",
            "Si le puzzle doit être déplacé avant d'être fini, une planche ou un tapis à rouler en dessous permet de le soulever sans le défaire.",
          ],
        },
        {
          type: "p",
          text: "Sur téléphone ou ordinateur, l'installation est faite pour vous. Sur GameLake, le plateau tient dans votre écran, les pièces libres attendent dans un bac qu'on fait défiler, et l'image est à un toucher sous **Modèle**, qui en affiche une copie transparente sur le plateau même.",
        },
      ],
    },
    {
      heading: "Pas à pas : comment assembler un puzzle",
      blocks: [
        {
          type: "ol",
          items: [
            "**Retournez toutes les pièces côté image.** On ne peut pas trier ce qu'on ne voit pas. Sur écran, les pièces arrivent déjà retournées et dans le bon sens.",
            "**Trouvez les coins.** Ils ont deux côtés droits, et il n'y en a que quatre.",
            "**Rassemblez les pièces de bord** (un côté droit) et assemblez-les en cadre. Le cadre vous donne la taille de l'image et offre à toutes les autres pièces un point d'accroche.",
            "**Triez les pièces du milieu par couleur** en grands groupes : ciel, eau, herbe, détails vifs.",
            "**Remplissez d'abord les parties reconnaissables :** visages, écritures, contours marqués et couleurs vives, en vous servant de l'image comme d'une carte.",
            "**Avancez à partir de ce qui est posé.** Un emplacement avec des voisines sur deux ou trois côtés est bien plus facile à remplir qu'un espace vide.",
            "**Gardez les zones unies pour la fin,** et triez ces pièces par forme : comptez les tenons et les creux de chaque côté.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "jigsaw",
            layout: "board",
            cols: 7,
            rows: 5,
            placed: "frame",
            highlight: [8, 12],
          },
          alt: "Un plateau de puzzle de 7 sur 5 avec tout le cadre de 20 pièces de bord en place : ciel en haut, eau sur les côtés, herbe en bas. Les 15 emplacements du milieu sont vides, et les deux coins intérieurs du haut sont entourés en vert clair.",
          caption:
            "Un plateau de taille Moyen avec le cadre terminé. Les emplacements entourés dans les coins intérieurs touchent deux pièces posées : ce sont les plus faciles ensuite.",
        },
        {
          type: "tip",
          text: "Deux pièces libres qui vont manifestement ensemble peuvent être assemblées avant de savoir où elles vont. Sur GameLake, posez-en une à côté de sa partenaire : elles s'emboîtent et se déplacent ensemble.",
        },
      ],
    },
    {
      heading: "Quand vous êtes bloqué",
      blocks: [
        {
          type: "ul",
          items: [
            "**Changez de méthode.** Si vous cherchiez la pièce qui va dans un emplacement, prenez plutôt une pièce et cherchez son emplacement.",
            "**Regardez la forme, pas seulement la couleur.** Un emplacement avec des creux des deux côtés demande une pièce avec des tenons de ces deux côtés.",
            "**Faites une petite pause.** Revenir avec un regard neuf suffit souvent.",
            "**Servez-vous de l'image.** Sur GameLake, activez le Modèle (toujours actif en Facile), touchez **Bords** pour ne voir que les pièces à côté droit, ou touchez **Apprends-moi** pour que Hops mette une pièce en évidence et montre où elle va.",
          ],
        },
        {
          type: "p",
          text: "Une fois les bases maîtrisées, l'étape suivante, c'est la vitesse. [Comment faire un puzzle plus vite](/fr/guides/comment-faire-un-puzzle-rapidement/) donne dix astuces pour cela, et sur GameLake, finir vite sans Apprends-moi rapporte trois étoiles : environ 6 secondes par pièce en Facile, 7 en Moyen et pour le puzzle du jour, et 8 en Difficile.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qu'est-ce qu'un puzzle ?",
      "Une image découpée en nombreuses pièces qui s'emboîtent et qu'on remet ensemble. Les pièces se relient par des tenons arrondis qui s'insèrent dans les creux correspondants de leurs voisines.",
    ],
    [
      "Quelle est la première étape pour faire un puzzle ?",
      "Retourner toutes les pièces côté image, puis trouver les quatre coins et les pièces à bord droit pour monter le cadre.",
    ],
    [
      "Avec combien de pièces commencer quand on débute ?",
      "Un puzzle que vous pouvez finir en une ou deux séances : quelques centaines de pièces en carton, ou 12 à 35 pièces en ligne. Une image colorée et chargée rend n'importe quelle taille plus facile.",
    ],
    [
      "Pourquoi appelle-t-on les puzzles « jigsaw » en anglais ?",
      "À cause des fines scies (jigsaws) qui servaient à découper les puzzles en bois. Les premiers, vers 1760, étaient des cartes collées sur du bois et découpées le long des frontières.",
    ],
    [
      "Faut-il faire pivoter les pièces dans les puzzles de GameLake ?",
      "Non. Chaque pièce est déjà dans le bon sens : il suffit de trouver où elle va.",
    ],
  ],
  related: [
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
