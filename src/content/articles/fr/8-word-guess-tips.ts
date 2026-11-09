import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "mot-mystere-x8-astuces",
  "source": "8-word-guess-tips",
  "game": "wordquad",
  "title": "Mot mystère à 8 mots : comment trouver 8 mots en 13 essais",
  "seoTitle": "Mot mystère à 8 mots : astuces pour 13 essais | GameLake",
  "description": "Astuces pour le jeu de 8 mots mystères : pourquoi trois mots d'ouverture, comment choisir la grille suivante, lire les pastilles et garder des essais pour la fin.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Pour trouver 8 mots en 13 essais, ouvrez avec trois mots qui couvrent les lettres les plus fréquentes (par exemple TEMPS, CARGO et LUNDI), puis résolvez une grille par essai.** Il vous reste alors 10 essais pour huit grilles : vous ne pouvez en gaspiller que deux. Choisissez toujours ensuite la grille qui a le moins de réponses possibles, et faites de chaque proposition un vrai candidat pour une grille.",
  "sections": [
    {
      "heading": "Le défi",
      "blocks": [
        {
          "type": "p",
          "text": "En mode **8 mots** de [Mot mystère x4](/fr/jeux/mot-mystere-x4/), vous avez **13 essais pour huit grilles**. Chaque proposition s'inscrit sur les huit grilles encore ouvertes. Le jeu le plus connu de ce genre est Octordle ; les couleurs et les règles sont les mêmes que dans le jeu à 4 mots."
        }
      ]
    },
    {
      "heading": "1. Trois mots d'ouverture, sans répétition",
      "blocks": [
        {
          "type": "p",
          "text": "Utilisez trois mots avec quinze lettres fréquentes différentes, comme **TEMPS, CARGO et LUNDI**. Avec huit grilles, chaque proposition d'exploration est huit fois plus utile, et trois mots d'ouverture vous montrent en général la plupart des lettres de chaque mot."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "HOMME",
            "guesses": [
              "TEMPS",
              "CARGO",
              "LUNDI"
            ]
          },
          "alt": "Mots d'ouverture sur la grille HOMME : M orange avec TEMPS, E turquoise avec TEMPS, O turquoise avec CARGO.",
          "caption": "Sur HOMME, les trois mots d'ouverture placent M en 3e position et montrent E et O ailleurs."
        }
      ]
    },
    {
      "heading": "2. Une grille par essai",
      "blocks": [
        {
          "type": "p",
          "text": "Après les mots d'ouverture, il vous reste 10 essais pour huit grilles. Visez à **résoudre une grille à chaque proposition** : prenez la grille où il reste le moins de mots et tapez l'un d'eux. Même s'il est faux, les nouvelles couleurs aident cette grille et les autres."
        }
      ]
    },
    {
      "heading": "3. Servez-vous des pastilles",
      "blocks": [
        {
          "type": "p",
          "text": "Sur le clavier à 8 mots, chaque touche a huit petites pastilles, une par grille, sur deux rangées de quatre. Examinez une touche avant de l'utiliser : une lettre foncée sur la plupart des grilles ne vaut la peine d'être tapée que là où elle est orange ou turquoise."
        }
      ]
    },
    {
      "heading": "4. Gardez deux essais de réserve",
      "blocks": [
        {
          "type": "p",
          "text": "Essayez d'arriver aux trois dernières grilles avec au moins quatre essais en poche. Si deux grilles n'ont plus que deux mots chacune, proposez le mot qui peut aussi aider l'autre grille."
        }
      ]
    },
    {
      "heading": "5. Laissez Hops vous montrer",
      "blocks": [
        {
          "type": "p",
          "text": "Vous bloquez ? Touchez **Apprends-moi** : Hops met en évidence la grille la plus proche d'être résolue et propose un mot qui respecte tous les indices de cette grille."
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien d'essais a-t-on pour 8 mots ?",
      "13 essais. Une grille s'arrête dès que vous la résolvez."
    ],
    [
      "Quel est un bon départ pour 8 mots ?",
      "Trois mots d'ouverture avec quinze lettres fréquentes différentes, comme TEMPS, CARGO et LUNDI."
    ],
    [
      "Comment choisir la prochaine grille à résoudre ?",
      "Prenez celle où il reste le moins de mots possibles, en général celle qui a le plus de cases orange."
    ],
    [
      "Le mode 8 mots est-il plus difficile que le mode 4 mots ?",
      "Oui : 13 essais pour huit grilles laissent environ deux essais de réserve, alors que 9 essais pour quatre grilles en laissent environ trois."
    ],
    [
      "Y a-t-il un Quotidien à 8 mots ?",
      "Le Quotidien se joue à quatre mots ; le mode 8 mots est un mode d'entraînement auquel vous pouvez jouer autant que vous voulez."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "word-guess-quad-strategy"
  ]
};

export default article;
