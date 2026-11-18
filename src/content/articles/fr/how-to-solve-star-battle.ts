import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-solve-star-battle",
  "slug": "comment-resoudre-star-battle",
  "game": "starbattle",
  "title": "Comment résoudre un Star Battle : règles et 5 techniques",
  "seoTitle": "Résoudre un Star Battle : règles et astuces | GameLake",
  "description": "Les règles du Star Battle et les cinq techniques qui résolvent toutes les grilles : uniques, étoiles qui se touchent, étau et astuce des lignes, en images.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Pour résoudre un Star Battle, placez **une étoile dans chaque ligne, chaque colonne et chaque région colorée**, sans jamais laisser deux étoiles se **toucher**, même par un coin. Commencez par la **plus petite région**, pointez chaque case qu'une étoile élimine, et cherchez les groupes où **il ne reste qu'une seule case libre**. Quand cela ne suffit plus, repérez une case que **toutes les cases libres d'une région bloqueraient** et pointez-la.",
  "sections": [
    {
      "heading": "Les règles",
      "blocks": [
        {
          "type": "p",
          "text": "Le Star Battle est une grille découpée en régions colorées. Sur les grilles de GameLake (6×6 en **Facile**, 8×8 en **Moyen**, 10×10 en **Difficile**), vous placez une étoile :"
        },
        {
          "type": "ul",
          "items": [
            "dans chaque **ligne**,",
            "dans chaque **colonne**,",
            "dans chaque **région** (chaque couleur),",
            "et deux étoiles ne doivent jamais se **toucher**, ni côte à côte ni en diagonale."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0",
              "2,2",
              "3,4",
              "4,1",
              "5,3"
            ]
          },
          "alt": "Une grille de Star Battle 6 sur 6 résolue, en six couleurs de vitrail, avec une étoile dorée dans chaque ligne, colonne et région ; aucune étoile n'en touche une autre.",
          "caption": "Une grille 6×6 résolue : une étoile par ligne, colonne et couleur, sans contact."
        },
        {
          "type": "p",
          "text": "Chaque grille a une seule solution et se résout par la logique seule : inutile de deviner. Touchez une case une fois pour un **point** (pas d'étoile ici), deux fois pour une **étoile** ; glissez pour tracer des points."
        }
      ]
    },
    {
      "heading": "1. Commencez par la plus petite région",
      "blocks": [
        {
          "type": "p",
          "text": "Une région d'une seule case doit contenir l'étoile. Une région de deux ou trois cases alignées laisse très peu de choix. C'est dans les petites régions que s'ouvre chaque grille."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "ring": [
              "0,5"
            ],
            "focus": "a"
          },
          "alt": "La même grille, avec seulement la région d'une case en haut à droite éclairée ; cette case est entourée d'un cercle doré.",
          "caption": "La région en haut à droite n'a qu'une case : l'étoile y va."
        }
      ]
    },
    {
      "heading": "2. Pointez autour de chaque étoile",
      "blocks": [
        {
          "type": "p",
          "text": "Dès qu'une étoile est posée, pointez **sa ligne, sa colonne, sa région et les huit cases qui l'entourent**. C'est l'étape où naissent la plupart des erreurs : faites-la à chaque fois, car ce sont les points qui font apparaître l'étoile suivante."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,4",
              "1,5",
              "2,5",
              "3,5",
              "4,5",
              "5,5"
            ]
          },
          "alt": "Une étoile dans le coin supérieur droit, avec des points sur toute la ligne du haut, toute la colonne de droite et les cases voisines de l'étoile.",
          "caption": "Une étoile élimine sa ligne, sa colonne et ses voisines."
        }
      ]
    },
    {
      "heading": "3. Cherchez les uniques",
      "blocks": [
        {
          "type": "p",
          "text": "Après les points, passez en revue chaque ligne, colonne et région : si l'une d'elles **n'a pas d'étoile et n'a qu'une seule case libre**, l'étoile va là. Sur les grilles Faciles, l'essentiel de la résolution se résume à des points et des uniques, l'un après l'autre."
        }
      ]
    },
    {
      "heading": "4. L'étau : les cases que toutes les options bloquent",
      "blocks": [
        {
          "type": "p",
          "text": "Si chaque case libre d'une région (ou d'une ligne, ou d'une colonne) **touche la même case extérieure**, cette case ne peut pas porter d'étoile : quelle que soit la case qui reçoit l'étoile, elle la toucherait. Pointez-la."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,1",
              "1,2",
              "1,3",
              "1,4",
              "1,5",
              "2,0",
              "2,1",
              "2,5",
              "3,0",
              "3,5",
              "4,0",
              "4,5",
              "5,0",
              "5,5"
            ],
            "ring": [
              "4,2"
            ],
            "lines": [
              "c1"
            ]
          },
          "alt": "La deuxième colonne a encore trois cases libres dans sa moitié basse ; la case à leur droite, dans la cinquième ligne, est entourée d'un cercle doré car les trois la touchent.",
          "caption": "La colonne 2 a trois cases libres, et toutes touchent la case cerclée : elle reçoit un point."
        },
        {
          "type": "tip",
          "text": "Les étaux sont les plus fréquents près des régions longues et fines et dans les dernières cases libres d'une ligne : vérifiez-les en premier."
        }
      ]
    },
    {
      "heading": "5. L'astuce des lignes : k régions dans k lignes",
      "blocks": [
        {
          "type": "p",
          "text": "Si deux régions tiennent entièrement dans les **deux mêmes lignes**, les étoiles de ces deux lignes leur appartiennent. Toutes les autres cases de ces lignes reçoivent donc un point. Cela marche aussi avec trois régions dans trois lignes, et avec les colonnes."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbaaaaa",
              "bbbbbada",
              "cbbeeadd",
              "eeeeeeed",
              "ffeeeeeh",
              "gfffeeeh",
              "ggfffffh",
              "gggfffhh"
            ],
            "stars": [
              "2,0"
            ],
            "dots": [
              "0,0",
              "0,3",
              "0,7",
              "1,0",
              "1,1",
              "1,7",
              "2,1",
              "2,2",
              "2,3",
              "2,4",
              "2,5",
              "2,6",
              "2,7",
              "3,0",
              "3,1",
              "3,6",
              "4,0",
              "4,6",
              "5,0",
              "6,0",
              "6,2",
              "7,0"
            ],
            "ring": [
              "1,6"
            ],
            "focus": "ab",
            "lines": [
              "r0",
              "r1"
            ]
          },
          "alt": "Une grille 8 sur 8 où deux régions n'occupent que les deux lignes du haut ; ces lignes sont éclairées et une case d'une autre région, dans la deuxième ligne, est cerclée.",
          "caption": "Les régions a et b n'atteignent que les deux lignes du haut : la case cerclée d'une autre région reçoit un point."
        },
        {
          "type": "p",
          "text": "C'est la technique qui ouvre la plupart des grilles **Moyen** et **Difficile**. Comptez les lignes libres des régions proches d'un bord ; quand le compte tombe juste, pointez le reste."
        }
      ]
    },
    {
      "heading": "Bloqué ? Utilisez Apprends-moi",
      "blocks": [
        {
          "type": "p",
          "text": "Dans [Star Battle](/fr/jeux/star-battle/), Hops peut vous montrer la prochaine étape logique : touchez **Apprends-moi** et les cases s'illuminent avec l'explication (un unique, un étau ou l'astuce des lignes). Une nouvelle grille **du jour** vous attend chaque jour."
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien d'étoiles par ligne dans un Star Battle ?",
      "Sur les grilles de GameLake, une étoile par ligne, par colonne et par région. Les grandes grilles de compétition (10×10 et plus) utilisent souvent deux étoiles par ligne, colonne et région, avec les mêmes règles."
    ],
    [
      "Les étoiles peuvent-elles se toucher en diagonale ?",
      "Non. Deux étoiles ne peuvent être voisines dans aucune direction, diagonales comprises."
    ],
    [
      "Faut-il parfois deviner ?",
      "Non. Chaque grille a une solution que la logique seule permet d'atteindre : uniques, points autour des étoiles, étaux et astuce des lignes."
    ],
    [
      "Quelle est la plus grande taille de grille Star Battle ?",
      "Sur GameLake, le niveau Difficile est une grille 10×10 avec dix régions. Les grilles plus grandes demandent l'astuce des lignes avec trois ou quatre régions à la fois."
    ]
  ],
  "related": [
    "logic-puzzles-for-adults",
    "how-to-solve-nonograms",
    "sudoku-when-stuck"
  ]
};

export default article;
