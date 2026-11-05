import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-scoring",
  slug: "points-du-farkle",
  game: "farkle",
  title: "Points du Farkle : ce que vaut chaque lancer",
  seoTitle: "Points du Farkle : le tableau pour chaque lancer | GameLake",
  description:
    "Tableau des points du Farkle : 1 et 5, brelan, carré, cinq et six identiques, suite, trois paires et deux brelans, avec exemples et variantes courantes.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Au Farkle, **chaque 1 vaut 100** et **chaque 5 vaut 50**. Un **brelan** vaut la valeur du dé × 100 (trois 4 = 400), sauf **trois 1, qui valent 1 000**. Quatre, cinq et six dés identiques valent **1 000, 2 000 et 3 000**. Une **suite (1–6)**, **trois paires** ou un **carré avec une paire** valent chacun **1 500**, et **deux brelans** valent **2 500**. Seuls, les 2, 3, 4 et 6 ne marquent rien.",
  sections: [
    {
      heading: "Le tableau complet des points du Farkle",
      blocks: [
        {
          type: "table",
          head: ["Combinaison", "Exemple", "Points"],
          rows: [
            ["Un 1", "1", "100"],
            ["Un 5", "5", "50"],
            ["Trois 1", "1 1 1", "1 000"],
            ["Trois 2", "2 2 2", "200"],
            ["Trois 3", "3 3 3", "300"],
            ["Trois 4", "4 4 4", "400"],
            ["Trois 5", "5 5 5", "500"],
            ["Trois 6", "6 6 6", "600"],
            ["Carré", "4 4 4 4", "1 000"],
            ["Cinq identiques", "6 6 6 6 6", "2 000"],
            ["Six identiques", "2 2 2 2 2 2", "3 000"],
            ["Suite", "1 2 3 4 5 6", "1 500"],
            ["Trois paires", "2 2 4 4 6 6", "1 500"],
            ["Carré + paire", "3 3 3 3 5 5", "1 500"],
            ["Deux brelans", "2 2 2 5 5 5", "2 500"],
          ],
          caption: "Le barème moderne du Farkle, celui de GameLake. Les combinaisons doivent sortir d'un seul lancer.",
        },
      ],
    },
    {
      heading: "Les dés seuls : les 1 et les 5",
      blocks: [
        {
          type: "p",
          text: "Les 1 et les 5 sont les seuls dés qui marquent seuls. C'est pour ça qu'ils comptent autant : presque tous les lancers qui ne sont pas un Farkle contiennent un 1 ou un 5. Un lancer 1, 5, 5, 3, 4, 6 rapporte **200** si vous gardez les trois (100 + 50 + 50), mais vous n'êtes pas obligé de tout garder.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Tout garder", dice: [1, 5, 5, 3, 4, 6], keep: [0, 1, 2], pts: "200" },
              { label: "Garder le 1", dice: [1, 5, 5, 3, 4, 6], keep: [0], pts: "100" },
            ],
          },
          alt: "Deux rangées avec le même lancer : 1, 5, 5, 3, 4, 6. Dans la première, le 1 et les deux 5 sont entourés, 200 points. Dans la seconde, seul le 1 est entouré, 100 points.",
          caption: "Gardez tout pour 200 et lancez trois dés, ou gardez seulement le 1 pour 100 et lancez-en cinq.",
        },
      ],
    },
    {
      heading: "Le brelan et au-delà",
      blocks: [
        {
          type: "p",
          text: "Un brelan vaut la valeur du dé × 100 : trois 6 font donc 600 et trois 2 font 200. Trois 1 font exception et valent **1 000**. Quatre, cinq et six dés identiques valent un forfait de **1 000, 2 000 et 3 000** dans les règles modernes courantes, quelle que soit la valeur.",
        },
        {
          type: "p",
          text: "Une combinaison et des dés seuls se comptent ensemble dans un même lancer : 4, 4, 4, 1, 5, 2 fait 400 + 100 + 50 = **550**, avec un dé (le 2) à relancer.",
        },
      ],
    },
    {
      heading: "Les combinaisons de six dés",
      blocks: [
        {
          type: "p",
          text: "Quatre combinaisons demandent les six dés dans un seul lancer, et elles rapportent gros :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Suite", dice: [1, 2, 3, 4, 5, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1 500" },
              { label: "Trois paires", dice: [2, 2, 4, 4, 6, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1 500" },
              { label: "4 + paire", dice: [3, 3, 3, 3, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "1 500" },
              { label: "2 brelans", dice: [2, 2, 2, 5, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "2 500" },
            ],
          },
          alt: "Quatre rangées de six dés, tous entourés : une suite de 1 à 6 pour 1 500, trois paires 2-2-4-4-6-6 pour 1 500, quatre 3 et deux 5 pour 1 500, et deux brelans 2-2-2-5-5-5 pour 2 500.",
          caption: "Les combinaisons de six dés. Comme les six dés marquent, chacune vous donne aussi des dés chauds : relancez les six.",
        },
      ],
    },
    {
      heading: "Exemples chiffrés",
      blocks: [
        {
          type: "table",
          head: ["Lancer", "Meilleur score", "Comment"],
          rows: [
            ["1 1 1 5 2 3", "1 050", "Trois 1 (1 000) + un 5 (50)"],
            ["5 5 5 5 2 6", "1 000", "Carré"],
            ["2 3 4 6 6 2", "0", "Farkle : rien ne marque"],
            ["1 1 5 5 3 3", "1 500", "Trois paires (mieux que 300 pour les 1 et les 5)"],
            ["6 6 6 1 1 1", "2 500", "Deux brelans (mieux que 600 + 1 000)"],
            ["2 2 2 2 1", "1 100", "Carré (1 000) + un 1 (100)"],
          ],
          caption: "Cherchez toujours d'abord la plus grosse combinaison.",
        },
        {
          type: "tip",
          text: "Sur GameLake, touchez un dé d'un brelan et toute la combinaison est choisie pour vous ; le ? à côté du total du tour ouvre la liste complète des points.",
        },
      ],
    },
    {
      heading: "Les erreurs de comptage les plus courantes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Les combinaisons ne se construisent pas d'un lancer à l'autre.** Deux 4 maintenant et un 4 au lancer suivant ne font pas un brelan.",
            "**Chaque dé gardé doit marquer.** Vous ne pouvez pas mettre un 3 de côté pour lancer moins de dés.",
            "**Un Farkle efface le tour**, pas votre total encaissé.",
            "**Les dés chauds gardent les points.** Quand les six dés ont marqué, vous relancez six dés en plus de ce que vous avez déjà.",
          ],
        },
      ],
    },
    {
      heading: "Les variantes de barème",
      blocks: [
        {
          type: "p",
          text: "Le barème du Farkle change un peu d'une famille à l'autre. Différences courantes : trois paires à 750, un carré qui vaut le double du brelan (quatre 4 = 800), cinq et six identiques qui doublent encore, et une pénalité de 1 000 points pour trois Farkle de suite. Quel que soit votre choix, décidez-le avant le premier lancer.",
        },
        {
          type: "p",
          text: "Maintenant que vous savez ce qui marque, découvrez [quand relancer et quand encaisser](/fr/guides/strategie-farkle/), relisez les [règles du Farkle](/fr/guides/regles-du-farkle/), ou [jouez au Farkle](/fr/jeux/farkle/) avec les points comptés pour vous.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien vaut un brelan au Farkle ?",
      "La valeur du dé × 100 : trois 2 valent 200, trois 6 valent 600. Trois 1 font exception et valent 1 000.",
    ],
    [
      "Combien vaut une suite au Farkle ?",
      "1 500 points pour 1-2-3-4-5-6 en un seul lancer. Une suite de cinq dés ne marque pas dans les règles courantes.",
    ],
    [
      "Combien valent trois paires au Farkle ?",
      "1 500 dans les règles modernes courantes, même si certaines familles les comptent 750.",
    ],
    [
      "Les 2, 3, 4 et 6 marquent-ils au Farkle ?",
      "Pas seuls. Ils ne marquent que dans un brelan ou une combinaison plus grande, ou dans une combinaison de six dés.",
    ],
    [
      "Quel est le meilleur score possible en un lancer au Farkle ?",
      "Six identiques pour 3 000, puis deux brelans pour 2 500. Avec les dés chauds, vous pouvez continuer à lancer et marquer encore plus en un seul tour.",
    ],
  ],
  related: ["farkle-rules", "farkle-strategy", "how-to-keep-score-in-dominoes"],
};

export default article;
