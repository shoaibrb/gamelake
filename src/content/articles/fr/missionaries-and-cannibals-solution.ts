import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "missionaries-and-cannibals-solution",
  slug: "missionnaires-et-cannibales-solution",
  game: "rivercrossing",
  title: "Missionnaires et cannibales : la solution en 11 traversées, pas à pas",
  seoTitle: "Solution missionnaires et cannibales (11 étapes) | GameLake",
  description:
    "Missionnaires et cannibales : la solution en 11 traversées, pas à pas et en images. Avec le renard, la poule et le maïs, et des barques plus grandes.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Dans le casse-tête classique, **trois missionnaires et trois cannibales** doivent traverser une rivière dans une **barque de deux places**. Les cannibales ne doivent **jamais être plus nombreux que les missionnaires** sur une rive où se trouve au moins un missionnaire. La solution la plus courte compte **11 traversées** : envoyez deux cannibales, faites revenir l'un d'eux, renvoyez deux cannibales, faites revenir l'un d'eux, puis envoyez deux missionnaires, ramenez un missionnaire et un cannibale, et ainsi de suite. La liste complète, avec une image de chaque traversée, se trouve ci-dessous.",
  sections: [
    {
      heading: "Le casse-tête et son unique règle",
      blocks: [
        {
          type: "p",
          text: "Trois missionnaires et trois cannibales se tiennent sur une rive. Il n'y a qu'une barque, qui porte **deux personnes au maximum**. Il faut que quelqu'un rame : la barque ne peut donc jamais traverser vide. Le but est d'amener les six sur la rive opposée.",
        },
        {
          type: "p",
          text: "La règle : **si les cannibales sont plus nombreux que les missionnaires sur une rive, les missionnaires qui s'y trouvent sont mangés**. Une rive sans missionnaire ne pose jamais de problème, pas plus que la barque pendant qu'elle navigue. Cette seule règle rend le casse-tête difficile, car les moments dangereux surviennent sur les *rives*, une fois la barque partie.",
        },
        {
          type: "p",
          text: "Les images ci-dessous utilisent la version plus sympathique du même casse-tête, celle que vous jouez dans [Traversée du fleuve](/fr/jeux/traversee-du-fleuve/) : **les poules sont les missionnaires et les renards sont les cannibales**. Les renards ne doivent jamais être plus nombreux que les poules sur une rive où il y a des poules.",
        },
      ],
    },
    {
      heading: "La solution, traversée après traversée",
      blocks: [
        {
          type: "p",
          text: "Chaque ligne montre qui est sur chaque rive pendant que la barque navigue, qui est dans la barque et dans quel sens elle va. Il y a 11 traversées. Voici les six premières :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Rive de départ",
            safe: "Rive opposée",
            rows: [
              { l: [3, 1, 0], r: [0, 0, 0], load: [0, 2, 0], dir: "r" },
              { l: [3, 1, 0], r: [0, 1, 0], load: [0, 1, 0], dir: "l" },
              { l: [3, 0, 0], r: [0, 1, 0], load: [0, 2, 0], dir: "r" },
              { l: [3, 0, 0], r: [0, 2, 0], load: [0, 1, 0], dir: "l" },
              { l: [1, 1, 0], r: [0, 2, 0], load: [2, 0, 0], dir: "r", ring: "lime" },
              { l: [1, 1, 0], r: [1, 1, 0], load: [1, 1, 0], dir: "l", ring: "lime" },
            ],
          },
          alt: "Six lignes, une par traversée. Ligne 1 : trois poules et un renard sur la rive de départ, deux renards dans la barque qui part vers la droite. Ligne 2 : un renard sur la rive opposée, un renard dans la barque qui revient vers la gauche. Ligne 3 : deux renards repartent vers la droite. Ligne 4 : un renard revient vers la gauche. Ligne 5 : deux poules partent vers la droite, entourées en vert clair. Ligne 6 : une poule et un renard reviennent vers la gauche, entourés en vert clair.",
          caption: "Traversées 1 à 6 : les renards passent d'abord, les poules suivent, puis une poule et un renard reviennent ensemble.",
        },
        {
          type: "p",
          text: "Et les cinq dernières. Après la traversée 11, tout le monde est sur la rive opposée :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Rive de départ",
            safe: "Rive opposée",
            rows: [
              { l: [0, 2, 0], r: [1, 1, 0], load: [2, 0, 0], dir: "r" },
              { l: [0, 2, 0], r: [3, 0, 0], load: [0, 1, 0], dir: "l" },
              { l: [0, 1, 0], r: [3, 0, 0], load: [0, 2, 0], dir: "r" },
              { l: [0, 1, 0], r: [3, 1, 0], load: [0, 1, 0], dir: "l" },
              { l: [0, 0, 0], r: [3, 1, 0], load: [0, 2, 0], dir: "r" },
              { l: [0, 0, 0], r: [3, 3, 0], load: [0, 0, 0], ring: "lime" },
            ],
          },
          alt: "Six lignes. Ligne 1 : deux poules partent vers la droite. Ligne 2 : un renard revient vers la gauche. Ligne 3 : deux renards partent vers la droite. Ligne 4 : un renard revient vers la gauche. Ligne 5 : les deux derniers renards partent vers la droite. Ligne 6 : les trois poules et les trois renards sont sur la rive opposée, entourés en vert clair.",
          caption: "Traversées 7 à 11, et le casse-tête terminé.",
        },
        {
          type: "p",
          text: "La même solution sous forme de liste (M = missionnaire, C = cannibale) :",
        },
        {
          type: "ol",
          items: [
            "Deux **C** traversent vers la rive opposée.",
            "Un **C** revient à la rame.",
            "Deux **C** traversent à nouveau. Les trois cannibales sont maintenant sur la rive opposée.",
            "Un **C** revient à la rame.",
            "Deux **M** traversent. La rive opposée compte maintenant deux missionnaires et deux cannibales ; la rive de départ en compte un de chaque.",
            "Un **M** et un **C** reviennent ensemble à la rame.",
            "Deux **M** traversent. Les trois missionnaires sont maintenant sur la rive opposée, et la rive de départ ne compte plus que deux cannibales.",
            "Un **C** revient à la rame.",
            "Deux **C** traversent.",
            "Un **C** revient à la rame.",
            "Les deux derniers **C** traversent. Tout le monde est de l'autre côté.",
          ],
        },
        {
          type: "tip",
          text: "11 est le **nombre minimal** de traversées. Il existe quatre solutions différentes en 11 traversées (deux d'entre elles commencent par envoyer ensemble un missionnaire et un cannibale), mais aucune n'est plus courte, et vos étoiles dans Traversée du fleuve comparent votre nombre de traversées à ce par.",
        },
      ],
    },
    {
      heading: "Comment raisonner",
      blocks: [
        {
          type: "p",
          text: "Presque toutes les erreurs viennent du fait qu'on ne regarde que la barque. Vérifiez **les deux rives après chaque traversée** : celle que la barque vient de quitter et celle qu'elle vient de rejoindre.",
        },
        {
          type: "ul",
          items: [
            "**Faire passer les cannibales en premier est sans risque**, car une rive sans missionnaire peut accueillir autant de cannibales qu'on veut. C'est pourquoi la solution commence par trois traversées de cannibales.",
            "**L'échange au milieu est le cœur du casse-tête.** La traversée 6 ramène ensemble un missionnaire et un cannibale, pour qu'aucune rive ne voie jamais les cannibales passer devant.",
            "**Ramener quelqu'un n'est pas une erreur.** Toutes les solutions comptent des traversées dans le mauvais sens. Un retour sert à protéger les deux rives, pas à avancer.",
            "**Quand vous êtes coincé, annulez.** Comptez les animaux sur chaque rive. Si ce sont les renards qui sont en tête sur une rive avec des poules, revenez d'une traversée en arrière et essayez l'autre combinaison.",
          ],
        },
      ],
    },
    {
      heading: "Les autres versions du casse-tête",
      blocks: [
        {
          type: "h3",
          text: "Le renard, la poule et le maïs",
        },
        {
          type: "p",
          text: "Un casse-tête plus ancien, de la même forme : un fermier doit faire traverser un **renard, une poule et un sac de maïs** dans une barque qui porte le fermier et **un seul** passager. Laissé seul, le renard mange la poule et la poule mange le maïs. Il faut **7 traversées** : la poule passe, retour à vide, le maïs passe, **la poule revient**, le renard passe, retour à vide, la poule passe.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Rive de départ",
            safe: "Rive opposée",
            rows: [
              { l: [0, 1, 1], r: [0, 0, 0], load: [1, 0, 0], dir: "r" },
              { l: [0, 1, 1], r: [1, 0, 0], load: [0, 0, 0], dir: "l" },
              { l: [0, 1, 0], r: [1, 0, 0], load: [0, 0, 1], dir: "r" },
              { l: [0, 1, 0], r: [0, 0, 1], load: [1, 0, 0], dir: "l", ring: "lime" },
              { l: [1, 0, 0], r: [0, 0, 1], load: [0, 1, 0], dir: "r" },
              { l: [1, 0, 0], r: [0, 1, 1], load: [0, 0, 0], dir: "l" },
              { l: [0, 0, 0], r: [0, 1, 1], load: [1, 0, 0], dir: "r" },
              { l: [0, 0, 0], r: [1, 1, 1], load: [0, 0, 0] },
            ],
          },
          alt: "Huit lignes. La poule traverse d'abord, le fermier revient seul à la rame, le maïs traverse, la poule est ramenée (entourée en vert clair), le renard traverse, le fermier revient seul à la rame, et la poule traverse en dernier. Sur la dernière ligne, le renard, la poule et le maïs sont tous sur la rive opposée.",
          caption: "Renard, poule et maïs : ramener la poule à la traversée 4 est l'astuce.",
        },
        {
          type: "h3",
          text: "Plus de monde, une barque plus grande",
        },
        {
          type: "p",
          text: "Avec **deux couples** et une barque de deux places, le casse-tête ne demande que 5 traversées. Avec **trois couples**, il en faut 11. Avec **quatre couples ou plus** et une barque de deux places, il n'y a **aucune solution** : c'est pourquoi les niveaux plus difficiles vous donnent une barque plus grande. Quatre couples demandent une barque de trois places (9 traversées), cinq couples une barque de trois (11), six couples une barque de quatre (9).",
        },
        {
          type: "table",
          head: ["Couples", "Places dans la barque", "Traversées au minimum"],
          rows: [
            ["2", "2", "5"],
            ["3", "2", "11"],
            ["4", "2", "Aucune solution"],
            ["4", "3", "9"],
            ["5", "3", "11"],
            ["6", "4", "9"],
          ],
          caption: "Nombre minimal de traversées avec la règle classique (les cannibales ne doivent pas être plus nombreux que les missionnaires sur une rive où il y a des missionnaires).",
        },
      ],
    },
    {
      heading: "Essayez vous-même",
      blocks: [
        {
          type: "p",
          text: "[Traversée du fleuve](/fr/jeux/traversee-du-fleuve/) propose sept niveaux, du fermier et du renard jusqu'à six couples, un fleuve du jour identique pour tout le monde et un bouton **Apprends-moi** qui vous indique la prochaine traversée quand vous êtes bloqué. Trois étoiles, c'est égaler le nombre minimal de traversées ci-dessus.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la solution du casse-tête des missionnaires et des cannibales ?",
      "Onze traversées : deux cannibales passent, un revient, deux cannibales passent, un revient, deux missionnaires passent, un missionnaire et un cannibale reviennent, deux missionnaires passent, un cannibale revient, deux cannibales passent, un revient, deux cannibales passent. Chaque traversée est illustrée ci-dessus.",
    ],
    [
      "Quel est le nombre minimal de traversées ?",
      "Onze, pour trois missionnaires, trois cannibales et une barque de deux places. Aucune solution n'est plus courte.",
    ],
    [
      "Pourquoi les cannibales ne peuvent-ils pas être plus nombreux que les missionnaires ?",
      "C'est la règle du casse-tête : sur toute rive où se trouve au moins un missionnaire, les cannibales ne doivent pas être plus nombreux que les missionnaires, sinon les missionnaires sont mangés. Une rive sans missionnaire est toujours sûre.",
    ],
    [
      "La barque peut-elle traverser à vide ?",
      "Pas dans le casse-tête classique. Quelqu'un doit ramer : chaque traversée transporte donc une ou deux personnes. Dans la version du fermier, le fermier rame et peut traverser seul.",
    ],
    [
      "Existe-t-il une solution avec quatre missionnaires et quatre cannibales ?",
      "Pas avec une barque de deux places. Avec quatre couples, la barque doit en porter trois, et la solution la plus courte compte alors 9 traversées.",
    ],
    [
      "Combien de traversées pour le casse-tête du renard, de la poule et du maïs ?",
      "Sept : passer la poule, revenir seul, passer le maïs, ramener la poule, passer le renard, revenir seul et passer la poule une dernière fois.",
    ],
    [
      "Peut-on y jouer gratuitement en ligne ?",
      "Oui. Traversée du fleuve est gratuit sur GameLake, dans votre navigateur, avec sept niveaux, un fleuve du jour et un bouton Apprends-moi. Sans téléchargement ni compte.",
    ],
  ],
  related: ["how-to-play-water-sort-puzzle", "how-to-solve-nonograms", "how-to-win-minesweeper"],
};

export default article;
