import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-pool",
  "slug": "regles-billard-americain",
  "game": "pool",
  "title": "Billard américain : les règles du jeu de la 8",
  "seoTitle": "Billard américain : règles du jeu de la 8 | GameLake",
  "description": "Règles du billard américain (jeu de la 8) : le triangle, la casse, pleines et rayées, annoncer la 8, rentrer la blanche et toutes les fautes, en images.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Au billard américain, dans le jeu de la 8, un joueur prend les **pleines (1–7)** et l'autre les **rayées (9–15)**. Tu continues à jouer tant que tu empoches une de tes billes. Quand ta série est finie, tu annonces une poche et tu y rentres la **8** pour gagner. Si tu rentres la 8 trop tôt, dans la mauvaise poche ou avec une faute, tu perds.",
  "sections": [
    {
      "heading": "Ce qu'il faut savoir d'abord",
      "blocks": [
        {
          "type": "p",
          "text": "Le billard américain se joue sur une table à **six poches** : quatre dans les coins et deux au milieu des grandes bandes. Il y a 15 billes numérotées et une **bille blanche**, la seule que tu frappes avec la queue. Les billes 1 à 7 sont pleines, les billes 9 à 15 ont une rayure de couleur, et la 8 noire décide de la partie."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "pool",
            "kitchen": true,
            "spots": true,
            "rack": [
              1,
              11,
              5,
              2,
              8,
              10,
              9,
              7,
              14,
              4,
              6,
              15,
              13,
              3,
              12
            ],
            "balls": [
              [
                0,
                18,
                25
              ]
            ],
            "labels": [
              {
                "x": 12.5,
                "y": 46,
                "text": "Zone de casse"
              },
              {
                "x": 25,
                "y": 4.5,
                "text": "Ligne de tête"
              },
              {
                "x": 75,
                "y": 4.5,
                "text": "Mouche"
              }
            ]
          },
          "alt": "Une table de billard américain vue de dessus : à gauche la zone de casse ombrée derrière la ligne de tête avec la blanche, à droite les 15 billes dans le triangle sur la mouche.",
          "caption": "Prêt pour la casse : la blanche derrière la ligne, le triangle sur la mouche."
        },
        {
          "type": "ul",
          "items": [
            "**Zone de casse** : le bout de la table derrière la ligne de tête. Tu casses depuis là.",
            "**Mouche** : l'endroit où se place la bille de tête du triangle.",
            "[Joue au billard en ligne](/fr/jeux/billard/) contre Hops, à deux sur le même appareil ou contre quelqu'un en ligne, et essaie chaque règle."
          ]
        }
      ]
    },
    {
      "heading": "La casse",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Place les billes dans un triangle bien serré, la 8 au centre de la troisième rangée, une pleine et une rayée dans les coins du fond.",
            "Pose la blanche n'importe où dans la zone de casse.",
            "Frappe la bille de tête aussi fort et droit que tu peux contrôler. Une bonne casse écarte les billes et en empoche souvent une."
          ]
        },
        {
          "type": "p",
          "text": "Si tu empoches une bille à la casse, tu rejoues. **Après la casse, la table reste ouverte** : rentrer une pleine à la casse ne fait pas de toi le joueur des pleines. Si la 8 tombe à la casse, elle est replacée sur la mouche et la partie continue."
        }
      ]
    },
    {
      "heading": "Pleines ou rayées : ta série",
      "blocks": [
        {
          "type": "p",
          "text": "Tant que la table est ouverte, tu peux viser n'importe quelle bille. **La première bille que tu empoches correctement après la casse décide de ta série** : tu rentres la 3, tu as les pleines, ton adversaire les rayées. Ensuite, à chaque coup, tu dois toucher d'abord une de tes billes."
        },
        {
          "type": "table",
          "head": [
            "Série",
            "Billes"
          ],
          "rows": [
            [
              "Pleines",
              "1, 2, 3, 4, 5, 6, 7"
            ],
            [
              "Rayées",
              "9, 10, 11, 12, 13, 14, 15"
            ],
            [
              "Personne",
              "8, la dernière bille de celui qui finit sa série en premier"
            ]
          ]
        }
      ]
    },
    {
      "heading": "À qui de jouer ?",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Tu empoches une de tes billes sans faute : **tu rejoues**.",
            "Tu rates, ou tu ne rentres qu'une bille adverse : **la main passe**.",
            "Une bille adverse rentrée avec une des tiennes compte : tu continues, et sa bille reste dans la poche."
          ]
        }
      ]
    },
    {
      "heading": "Fautes et bille en main",
      "blocks": [
        {
          "type": "p",
          "text": "Une faute met fin à ton tour et donne à ton adversaire **bille en main** : il peut placer la blanche où il veut sur la table avant de jouer. Voici les fautes :"
        },
        {
          "type": "table",
          "head": [
            "Faute",
            "Ce qui s'est passé"
          ],
          "rows": [
            [
              "Blanche rentrée",
              "La bille blanche est tombée dans une poche."
            ],
            [
              "Aucune bille touchée",
              "La blanche n'a touché aucune bille."
            ],
            [
              "Mauvaise bille d'abord",
              "La première bille touchée n'était pas à toi (ou c'était la 8 avant la fin de ta série)."
            ],
            [
              "Pas de bande",
              "Rien n'est rentré et aucune bille n'a touché une bande après le contact."
            ],
            [
              "Bille hors table",
              "Une bille a sauté hors de la table."
            ]
          ]
        },
        {
          "type": "tip",
          "text": "**Rentrer la blanche** sur un coup normal n'est qu'une faute (bille en main pour l'adversaire). Sur le coup qui rentre la 8, tu perds la partie."
        }
      ]
    },
    {
      "heading": "Gagner avec la 8",
      "blocks": [
        {
          "type": "p",
          "text": "Quand tes sept billes sont rentrées, la 8 est à toi. **Annonce la poche** que tu vises, puis rentre la 8 dedans pour gagner."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "pool",
            "balls": [
              [
                0,
                58,
                32
              ],
              [
                8,
                80,
                14
              ],
              [
                11,
                30,
                40
              ],
              [
                14,
                42,
                10
              ]
            ],
            "lines": [
              {
                "from": [
                  58,
                  32
                ],
                "to": [
                  78.2,
                  15.2
                ],
                "ghost": true
              },
              {
                "from": [
                  81.5,
                  12.8
                ],
                "to": [
                  98,
                  1.5
                ]
              }
            ],
            "pocket": 2
          },
          "alt": "La blanche vise la 8, qui file vers la poche du coin en haut à droite, entourée ; deux rayées sont encore sur la table.",
          "caption": "Annonce la poche, puis rentre la 8 dedans."
        },
        {
          "type": "p",
          "text": "Tu **perds** si tu :"
        },
        {
          "type": "ul",
          "items": [
            "rentres la 8 avant d'avoir fini ta série,",
            "rentres la 8 dans une poche non annoncée,",
            "rentres la blanche ou fais une autre faute sur le coup qui rentre la 8."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Que se passe-t-il si la blanche tombe avec la 8 ?",
      "Tu perds. Toute faute sur le coup qui rentre la 8 est une défaite, même si la 8 est rentrée dans la bonne poche."
    ],
    [
      "La 8 peut-elle tomber à la casse ?",
      "Oui. Elle est replacée sur la mouche et la partie continue."
    ],
    [
      "Faut-il annoncer chaque coup ?",
      "En partie amicale et en ligne, sur GameLake aussi, tu n'annonces que la poche de la 8. Certaines ligues font annoncer chaque bille."
    ],
    [
      "Que veut dire table ouverte ?",
      "Personne n'a encore de série : tu peux toucher d'abord une pleine ou une rayée. La table reste ouverte après la casse jusqu'à ce que quelqu'un rentre une bille correctement."
    ],
    [
      "Qu'est-ce que la bille en main ?",
      "Après une faute, l'adversaire peut placer la blanche n'importe où sur la table avant de jouer."
    ]
  ],
  "related": [
    "how-to-rack-pool-balls",
    "air-hockey-tips",
    "how-to-play-dominoes"
  ]
};

export default article;
