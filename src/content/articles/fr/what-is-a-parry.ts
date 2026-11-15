import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-parry",
  "slug": "qu-est-ce-qu-une-parade",
  "game": "stickragdoll",
  "title": "Qu'est-ce qu'une parade ? Bloquer et parer dans les jeux de combat",
  "seoTitle": "Qu'est-ce qu'une parade (parry) ? Garde ou parade | GameLake",
  "description": "Une parade est une défense au moment exact qui arrête le coup et laisse l'attaquant à découvert. Fonctionnement, garde ou parade, garde basse, saisies.",
  "answer": "Une **parade** (parry) est une défense parfaitement synchronisée : au lieu d'encaisser le coup comme avec une garde, vous le prenez au bon moment, l'attaque est déviée et **l'attaquant reste à découvert**. Dans [Ragdoll Ruckus](/fr/jeux/jeu-de-combat-stickman/), vous parez **en touchant arrière pile au moment du coup** ; maintenir arrière, c'est une garde normale.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Garde ou parade",
      "blocks": [
        {
          "type": "p",
          "text": "Les deux arrêtent les dégâts. La différence tient au timing et à la suite :"
        },
        {
          "type": "table",
          "head": [
            "",
            "Garde",
            "Parade"
          ],
          "rows": [
            [
              "Comment",
              "Maintenir arrière avant le coup",
              "Toucher arrière au moment du coup"
            ],
            [
              "Timing",
              "Facile : n'importe quand avant",
              "Difficile : une courte fenêtre"
            ],
            [
              "Dégâts",
              "Presque aucun",
              "Aucun"
            ],
            [
              "Ensuite",
              "Chacun peut rejouer",
              "L'attaquant est sonné : ripostez"
            ],
            [
              "Risque",
              "Une saisie la traverse",
              "Mal synchronisée, vous prenez le coup"
            ]
          ]
        }
      ]
    },
    {
      "heading": "2. Bloquer et parer dans Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "La défense marche pareil pour tous les combattants. Ici, Syla contre Volt :"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "dusk",
            "cols": 3,
            "panels": [
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.06
                  }
                ],
                "words": true,
                "label": "Arrière : garde"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "punch"
                    ],
                    "s": 0.04
                  },
                  {
                    "a": [
                      "back"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.06
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Toucher au coup : parade"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down",
                      "kick"
                    ],
                    "s": 0.12
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.1
                  }
                ],
                "words": true,
                "label": "Accroupi + arrière"
              }
            ]
          },
          "alt": "Trois images du jeu. Syla bloque debout le coup de poing de Volt ; puis elle touche arrière pile au moment du coup et PARADE ! s'affiche pendant que Volt titube ; puis elle s'accroupit et bloque son coup de pied bas.",
          "caption": "Garde, parade et garde basse, avec les mouvements du jeu."
        },
        {
          "type": "ol",
          "items": [
            "**Garde :** maintenez arrière, loin de l'adversaire, avant que le coup arrive. Sur téléphone, poussez le stick vers l'arrière.",
            "**Parade :** relâchez, puis touchez arrière pile au moment du coup. Regardez le début du geste, pas la fin.",
            "**Garde basse :** accroupissez-vous en maintenant arrière. Debout, vous n'arrêtez ni les coups de pied bas ni les balayages.",
            "**Punissez :** après une parade, il est sonné un instant ; ripostez tout de suite par un enchaînement ou un envol."
          ]
        }
      ]
    },
    {
      "heading": "3. Pourquoi la saisie bat la garde",
      "blocks": [
        {
          "type": "p",
          "text": "Une saisie traverse la garde et la parade : parer en permanence est donc un piège. Si on vous saisit, appuyez vite sur Saisir pour vous libérer. Si l'adversaire ne fait que parer, saisissez-le."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "garden",
            "cols": 2,
            "panels": [
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Saisir"
              },
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  },
                  {
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35,
                    "ghost": true
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Projection"
              }
            ]
          },
          "alt": "Deux images du jeu. Juno saisit Ronin pendant qu'il bloque et lui fait une clé au cou ; puis elle le projette et il s'envole en roulant.",
          "caption": "La saisie bat la garde : clé, puis projection."
        }
      ]
    },
    {
      "heading": "4. Conseils de parade",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Apprenez le dernier coup.** Les enchaînements finissent par un gros coup lent (l'uppercut, le coup de pied retourné). Bloquez les premiers coups rapides et parez celui-là.",
            "**Ne devinez pas.** Trop tôt, c'est juste une courte garde ; trop tard, vous prenez le coup.",
            "**Le métal pare aussi.** Une poêle en main, un coup bien placé fait CLANG ! et écarte l'attaque.",
            "**Les objets lancés.** Un parapluie ouvert arrête tout ce qu'on vous lance."
          ]
        },
        {
          "type": "tip",
          "text": "Activez les **Conseils du coach** dans [Ragdoll Ruckus](/fr/jeux/jeu-de-combat-stickman/) : un conseil sur le combat vous dit quand parer et quand balayer ou saisir."
        }
      ]
    }
  ],
  "faq": [
    [
      "Que veut dire parry dans les jeux de combat ?",
      "Une parade (parry) est une défense au moment exact qui dévie une attaque et laisse l'attaquant à découvert un instant pour une contre-attaque. C'est plus risqué qu'une garde, mais ça récompense le bon timing."
    ],
    [
      "Quelle différence entre garde et parade ?",
      "La garde se tient avant le coup et arrête presque tous les dégâts ; la parade se fait à l'instant du coup, arrête tout et sonne l'attaquant."
    ],
    [
      "Peut-on tout parer ?",
      "Dans Ragdoll Ruckus, vous parez les coups de poing, de pied et d'arme, mais pas les saisies. Les attaques basses se bloquent ou se parent accroupi."
    ],
    [
      "Une parade, c'est une contre-attaque ?",
      "Pas tout à fait. La parade dévie l'attaque ; la contre-attaque, c'est le coup que vous portez ensuite, pendant qu'il est à découvert."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-ragdoll-physics",
    "ping-pong-tips"
  ]
};

export default article;
