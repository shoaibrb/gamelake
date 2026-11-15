import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "ragdoll-fight-tips",
  "slug": "astuces-combat-ragdoll",
  "game": "stickragdoll",
  "title": "Astuces de combat ragdoll : comment gagner les combats de stickman",
  "seoTitle": "Astuces de combat ragdoll : gagner en stickman | GameLake",
  "description": "Gagner un combat ragdoll : parez au bon moment, saisissez ceux qui bloquent, enchaînez coups et projections, utilisez les armes et gardez la Spéciale.",
  "answer": "Pour gagner un combat ragdoll, **défendez d'abord et ripostez ensuite** : reculez pour parer, touchez arrière pile au moment du coup pour le dévier, puis punissez. **Saisissez celui qui pare sans arrêt**, enchaînez les coups de poing avec un envol pour jongler en l'air et **gardez votre Spéciale** pour une ouverture. Dans [Ragdoll Ruckus](/fr/jeux/jeu-de-combat-stickman/), deux rounds gagnés remportent le combat.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Comment on gagne un combat ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque combat de [Ragdoll Ruckus](/fr/jeux/jeu-de-combat-stickman/) se joue en 3 rounds maximum. Vous gagnez un round par K.-O. ou en ayant plus de vie à la fin des 60 secondes. Trois jauges comptent :"
        },
        {
          "type": "ul",
          "items": [
            "**La vie.** Chaque coup propre en retire un peu ; les coups parés presque rien.",
            "**Le chi.** Il se remplit quand vous frappez et quand vous êtes touché. Quand il brille, la Spéciale est prête (le goûter de Samon demande deux barres).",
            "**Les rounds.** Deux rounds gagnent le combat : avec une belle avance en fin de round, protégez-la en parant jusqu'à la fin du temps."
          ]
        }
      ]
    },
    {
      "heading": "2. Les combos : poing, envol et jongle",
      "blocks": [
        {
          "type": "p",
          "text": "Poing plusieurs fois : jab, jab, direct, uppercut ; l'uppercut fait décoller. Pied termine n'importe quel enchaînement par un coup de pied retourné qui fait rebondir l'adversaire sur le mur. Projeter l'envoie en l'air pour que vous sautiez après lui et continuiez à frapper."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "street",
            "cols": 3,
            "panels": [
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.25,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Poing ×4"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Projeter"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  },
                  {
                    "a": [
                      "up"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.12
                  }
                ],
                "words": true,
                "tag": "3",
                "label": "Sautez après lui"
              }
            ]
          },
          "alt": "Trois images du jeu. 1 : Script enchaîne quatre coups de poing, des traînées montrent chaque pas, et Trickster recule. 2 : l'envol de Script expédie Trickster en l'air. 3 : Script saute après lui pour le frapper de nouveau en l'air.",
          "caption": "Un combo de base : poing, poing, poing, envol, puis sautez après lui pour continuer."
        },
        {
          "type": "ul",
          "items": [
            "**Commencez par un jab.** C'est le coup le plus rapide, et l'enchaînement continue tant que vous appuyez sur Poing.",
            "**Finissez au Pied près d'un mur.** Le coup de pied retourné le fait rebondir vers vous.",
            "**Envoyez-le en l'air quand il est proche et sonné.** En l'air il ne peut pas parer : tout passe."
          ]
        }
      ]
    },
    {
      "heading": "3. Garde, parade et garde basse",
      "blocks": [
        {
          "type": "p",
          "text": "Maintenez arrière (loin de l'adversaire) pour vous protéger. Touchez arrière pile au moment du coup et vous faites une **parade** : il reste sonné et à découvert. Accroupi en maintenant arrière, vous bloquez les coups de pied bas ; debout, ils passent."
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
          "type": "tip",
          "text": "Presque tous les enchaînements finissent par un gros coup lent qu'on voit venir. Bloquez les premiers coups, placez une parade sur le dernier et ripostez pendant qu'il est sonné."
        }
      ]
    },
    {
      "heading": "4. Saisissez celui qui bloque trop",
      "blocks": [
        {
          "type": "p",
          "text": "Une saisie traverse la garde. Approchez-vous et appuyez sur Saisir : clé au cou, coup de genou, puis projection du côté où vous regardez. Si on vous saisit, appuyez vite sur Saisir pour vous libérer. Mais la saisie est lente à partir : ne la tentez pas contre quelqu'un qui frappe."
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
      "heading": "5. Servez-vous des armes",
      "blocks": [
        {
          "type": "p",
          "text": "Avec les armes activées, il en tombe régulièrement sur le décor. Placez-vous dessus et appuyez sur Saisir pour la prendre, Poing ou Pied pour frapper, et Saisir à nouveau pour la lancer. Chacune casse après quelques coups : lancez-la quand elle est presque usée."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Ronin",
                "b": "Script",
                "gap": 130,
                "weapon": "bat",
                "steps": [
                  {
                    "a": [
                      "kick"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  }
                ],
                "words": true,
                "label": "Batte"
              },
              {
                "a": "Script",
                "b": "Volt",
                "gap": 130,
                "weapon": "pan",
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Poêle"
              }
            ]
          },
          "alt": "Deux images du jeu sur la Porte de la Lune de Sang. Ronin frappe Script avec une batte de baseball ; Script frappe Volt avec une poêle et BONK ! s'affiche.",
          "caption": "Les armes frappent plus fort que les poings, mais elles s'usent."
        },
        {
          "type": "table",
          "head": [
            "Arme",
            "À quoi elle sert"
          ],
          "rows": [
            [
              "Batte de baseball",
              "Au Pied, c'est un home run qui le fait rebondir sur le mur"
            ],
            [
              "Poêle",
              "Donne le tournis ; une poêle en métal peut aussi parer"
            ],
            [
              "Nunchakus",
              "Petits coups très rapides"
            ],
            [
              "Poulet en caoutchouc",
              "Fait à peine mal, mais l'envoie voler"
            ],
            [
              "Chaise pliante",
              "Un énorme coup, puis elle casse"
            ],
            [
              "Banane",
              "En frappant, vous lâchez la peau devant lui pour qu'il glisse (Samon, lui, la mange)"
            ],
            [
              "Cône",
              "Bonk, et il peut finir sur sa tête (Ruelle)"
            ],
            [
              "Parapluie",
              "Ouvert, il arrête ce qu'on vous lance et ralentit votre chute (Ruelle)"
            ],
            [
              "Râteau",
              "Longue portée ; marcher sur un râteau au sol, ça fait mal (Maison de Thé)"
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Connaissez la Spéciale de votre combattant",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Combattant",
            "Spéciale",
            "Comment l'utiliser"
          ],
          "rows": [
            [
              "Script",
              "Pic de Lag",
              "Il se fige, se téléporte et le coup arrive en retard : utilisez-la de près"
            ],
            [
              "Trickster",
              "Tour du Chapeau",
              "Le chapeau rétrécit l'adversaire, qui ne peut plus attaquer"
            ],
            [
              "Syla",
              "Paix Intérieure",
              "Elle se soigne et force l'autre à s'asseoir"
            ],
            [
              "Samon",
              "Pause Goûter",
              "Il se soigne en mangeant ; le frapper en plein goûter vous vaut un coup de bidon à dégâts doubles"
            ],
            [
              "Kuro",
              "Numéro de Disparition",
              "Un long combo de magie absurde"
            ],
            [
              "Volt",
              "Appel du Tonnerre",
              "Trois éclairs tombent là où vous étiez : bougez"
            ],
            [
              "Ronin",
              "Paume du Tonnerre",
              "Un énorme coup de paume"
            ],
            [
              "Juno",
              "Croc Montant",
              "Un uppercut montant rapide"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Entraînez-vous avec les **Conseils du coach** : un conseil sur le combat vous dit quand parer, balayer, saisir ou lancer la Spéciale. Ensuite, [jouez à Ragdoll Ruckus](/fr/jeux/jeu-de-combat-stickman/) en Facile, Moyen ou Difficile, ou affrontez un ami en ligne."
        }
      ]
    }
  ],
  "faq": [
    [
      "Comment gagner aux jeux de combat ragdoll ?",
      "Défendez d'abord et ripostez quand l'adversaire rate ou s'arrête. Saisissez ceux qui parent, enchaînez coups de poing et envols, et gardez la Spéciale pour une vraie ouverture. Dans Ragdoll Ruckus, deux rounds gagnés remportent le combat."
    ],
    [
      "Comment faire des combos dans Ragdoll Ruckus ?",
      "Appuyez plusieurs fois sur Poing pour un enchaînement de quatre coups qui finit en uppercut, terminez au Pied pour le faire rebondir sur le mur, ou utilisez Projeter et sautez après lui pour jongler."
    ],
    [
      "Pourquoi je ne peux plus attaquer après le chapeau de Trickster ?",
      "Le Tour du Chapeau vous rétrécit quelques secondes, et un combattant rétréci a trop peur pour attaquer. Fuyez et parez jusqu'à retrouver votre taille."
    ],
    [
      "Comment faire une parade ?",
      "Touchez arrière (loin de l'adversaire) pile au moment du coup. Maintenir arrière bloque ; une touche bien placée dévie le coup et sonne l'adversaire."
    ],
    [
      "Peut-on faire des combats ragdoll avec un ami ?",
      "Oui. Dans Ragdoll Ruckus, choisissez En ligne, puis Jouer avec un ami et envoyez le lien, ou Partie rapide pour affronter quelqu'un qui cherche."
    ]
  ],
  "related": [
    "what-is-a-parry",
    "what-is-ragdoll-physics",
    "air-hockey-tips"
  ]
};

export default article;
