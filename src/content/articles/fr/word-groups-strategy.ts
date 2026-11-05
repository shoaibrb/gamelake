import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-groups-strategy",
  slug: "strategie-groupes-de-mots",
  game: "groups",
  title: "Stratégie de Groupes de mots : comment résoudre chaque grille",
  seoTitle: "Stratégie de Groupes de mots : astuces | GameLake",
  description:
    "Astuces pour les jeux de connexions de mots : le mot à un seul groupe, compter les pièges, tester les expressions et regarder dans les mots.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La meilleure stratégie dans un jeu de groupes de mots est de **trouver un mot qui ne peut appartenir qu'à un seul groupe** et de bâtir ce groupe autour de lui, au lieu de valider les quatre premiers mots qui se ressemblent. Si **cinq mots ou plus** semblent aller dans un groupe, l'un d'eux est un piège qui va ailleurs. Pour les groupes les plus durs, **testez chaque mot dans une expression** (POISSON-___, PORTE-___) et **regardez à l'intérieur des mots longs**, qui peuvent en cacher de plus courts.",
  sections: [
    {
      heading: "1. Ne validez pas les quatre premiers venus",
      blocks: [
        {
          type: "p",
          text: "Le groupe évident est souvent un piège. Les auteurs placent cinq ou six mots qui conviennent à la catégorie la plus facile pour que l'un d'eux vole la place d'un groupe plus difficile. Avant de valider, **listez tous les mots qui pourraient convenir** au groupe repéré. S'il y en a exactement quatre, allez-y. S'il y en a cinq, continuez à réfléchir.",
        },
      ],
    },
    {
      heading: "2. Partez du mot qui n'a qu'une maison",
      blocks: [
        {
          type: "p",
          text: "Cherchez le mot bizarre : celui qui ne semble aller **nulle part** au début, ou à un seul endroit. Il appartient souvent au groupe orange ou violet. Demandez-vous ce qu'il pourrait avoir en commun avec trois autres mots de la grille, et le groupe apparaît souvent.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["MONNAIE", "BALEINE", "SCIE", "CLAVIER", "CLÉS", "ENGRENAGE", "PIEUVRE", "RÂTEAU", "ORDINATEUR", "DAUPHIN", "MANTEAU", "PEIGNE", "ACCORDÉON", "PAROLE", "REQUIN", "PIANO"],
            picked: ["ENGRENAGE"],
            mistakes: 0,
          },
          alt: "Une grille de 4 sur 4 : MONNAIE, BALEINE, SCIE, CLAVIER, CLÉS, ENGRENAGE, PIEUVRE, RÂTEAU, ORDINATEUR, DAUPHIN, MANTEAU, PEIGNE, ACCORDÉON, PAROLE, REQUIN, PIANO. ENGRENAGE est sélectionné en vert.",
          caption: "ENGRENAGE ne va presque nulle part… sauf dans « ont des dents ». Cherchez les autres : SCIE, RÂTEAU, PEIGNE… et REQUIN ?",
        },
      ],
    },
    {
      heading: "3. Comptez les candidats",
      blocks: [
        {
          type: "p",
          text: "Quand un groupe a plus de quatre candidats, ceux en trop appartiennent à un autre groupe. Dans la grille ci-dessus, ENGRENAGE, SCIE, RÂTEAU, PEIGNE **et** REQUIN ont des dents : cinq candidats pour un groupe de quatre. L'un d'eux est donc un piège.",
        },
        {
          type: "p",
          text: "Lequel ? Regardez ce qui reste après les touches (CLAVIER, ORDINATEUR, ACCORDÉON, PIANO) et PORTE-___ (MONNAIE, CLÉS, MANTEAU, PAROLE) : BALEINE, PIEUVRE et DAUPHIN, des **animaux marins**, ont besoin d'un quatrième. Le REQUIN en est un, il va donc là, et les dents sont ENGRENAGE, SCIE, RÂTEAU et PEIGNE. Trouver quels mots sont en trop dans chaque groupe est la clé des grilles difficiles.",
        },
        {
          type: "tip",
          text: "Notez les candidats quand une grille se corse. Voir cinq mots sous un même titre fait sauter le piège aux yeux.",
        },
      ],
    },
    {
      heading: "4. Testez un mot devant et derrière",
      blocks: [
        {
          type: "p",
          text: "Les groupes à compléter (orange sur GameLake) sont ceux qui échappent le plus. Dites chaque mot avec un mot courant devant ou derrière : POISSON-___, ___ DE MER, PORTE-___, PARA___. Si trois ou quatre mots forment soudain des expressions, vous tenez le groupe.",
        },
        {
          type: "table",
          head: ["Essayez…", "Mots qui pourraient convenir"],
          rows: [
            ["POISSON-___", "SCIE, CLOWN, CHAT, LUNE, ÉPÉE"],
            ["___ DE MER", "ÉTOILE, FRUITS, MAL, LOUP"],
            ["PORTE-___", "MONNAIE, CLÉS, MANTEAU, PAROLE"],
            ["PARA___", "PLUIE, SOL, CHUTE, TONNERRE"],
          ],
          caption: "Expressions courantes dans les grilles en français.",
        },
      ],
    },
    {
      heading: "5. Regardez à l'intérieur des mots longs",
      blocks: [
        {
          type: "p",
          text: "Le groupe violet est souvent un jeu de mots : un mot caché, un nombre, une lettre. Les mots longs qui ne vont nulle part sont le meilleur indice. Lisez-les lentement et cherchez des mots plus courts à l'intérieur : **RAT**ure, **LOUP**e, **PORC**elaine et **CHÂT**aigne cachent des animaux. D'autres groupes de jeux de mots utilisent des mots qui se lisent dans les deux sens (KAYAK, RADAR, ÉTÉ) ou qui commencent par un h muet.",
        },
      ],
    },
    {
      heading: "6. Résolvez le groupe facile en dernier",
      blocks: [
        {
          type: "p",
          text: "Cela paraît à l'envers, mais la catégorie la plus facile est celle qui contient le plus probablement un piège. Si vous trouvez d'abord le groupe le plus dur, le facile se résout tout seul à la fin, puisqu'il ne restera que quatre mots. En cas de doute, résolvez le groupe qui a **exactement quatre** candidats clairs, quelle que soit sa couleur.",
        },
      ],
    },
    {
      heading: "7. Profitez de « Il en manque un ! »",
      blocks: [
        {
          type: "p",
          text: "« Il en manque un ! » vous dit que trois de vos quatre mots sont justes. Ne changez pas au hasard : demandez-vous lequel de vos quatre pourrait aussi appartenir à un autre groupe, et quel mot libre pourrait le remplacer. Un échange réfléchi vaut mieux que trois à l'aveugle.",
        },
      ],
    },
    {
      heading: "8. Mélangez et regardez de nouveau",
      blocks: [
        {
          type: "p",
          text: "L'œil regroupe les mots voisins. **Mélanger** les change de place et casse les faux motifs. Si vous bloquez encore, **Apprends-moi** fait dire à Hops le groupe le plus facile qui reste et vous donne l'un de ses mots, sans le résoudre à votre place.",
        },
        {
          type: "p",
          text: "Vous débutez ? Commencez par [les règles de Groupes de mots](/fr/guides/regles-groupes-de-mots/) ou [jouez une grille maintenant](/fr/jeux/groupes-de-mots/). Une nouvelle grille du jour sort chaque jour.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie pour les jeux de connexions de mots ?",
      "Trouver un mot qui ne va que dans un groupe et partir de lui, compter combien de mots conviennent à chaque groupe et chercher les expressions à compléter et les mots cachés avant de valider l'évidence.",
    ],
    [
      "Comment repérer un piège ?",
      "Si cinq mots ou plus conviennent à un groupe, l'un d'eux appartient à un autre. Trouvez le groupe qui en a besoin, et le mot en trop devient évident.",
    ],
    [
      "Quel groupe est le plus difficile ?",
      "Généralement celui du jeu de mots (violet sur GameLake) : mots cachés, palindromes et autres astuces. Viennent ensuite les expressions à compléter (orange).",
    ],
    [
      "Faut-il tenter sa chance quand on n'est pas sûr ?",
      "Seulement une fois les options réduites. Vous avez quatre erreurs : un essai qui vous apprend quelque chose (comme « Il en manque un ! ») peut valoir le coup, mais les essais au hasard s'épuisent vite.",
    ],
  ],
  related: ["how-to-play-word-groups", "how-to-unscramble-words", "5-letter-word-game-strategy", "best-starting-words"],
};

export default article;
