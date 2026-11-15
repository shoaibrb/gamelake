import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-rooftop-scramble",
  "slug": "comment-jouer-a-rooftop-scramble",
  "game": "rooftop",
  "title": "Comment jouer à Rooftop Scramble : commandes et mouvements du jeu de parkour",
  "seoTitle": "Comment jouer à Rooftop Scramble : commandes | GameLake",
  "description": "Comment jouer à Rooftop Scramble, un jeu de parkour gratuit : change de couloir, saute, glisse, tourne aux angles, franchis les vides et utilise les bonus.",
  "answer": "Pour jouer à [Rooftop Scramble](/fr/jeux/rooftop-scramble/), **glisse à gauche ou à droite pour changer de couloir, vers le haut pour sauter et vers le bas pour glisser** (flèches ou WASD sur ordinateur). Chaque toit se termine par un angle : **glisse vers le virage en arrivant**. Saute les barrières et les vides, glisse sous les barres et les cordes à linge, contourne les caisses et garde ton avance sur la nuée de pigeons. Le dernier encore en course gagne.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Les bases : trois couloirs et une nuée derrière toi",
      "blocks": [
        {
          "type": "p",
          "text": "[Rooftop Scramble](/fr/jeux/rooftop-scramble/) est à la fois un jeu de parkour et un runner infini : jusqu'à 8 coureurs foncent en même temps sur les toits de la ville, et il n'y a pas de ligne d'arrivée. Une nuée de pigeons chasse l'arrière de la course et accélère au fil de la manche ; celui qu'elle rattrape est éliminé. Le dernier coureur (ou, en Duos, la dernière équipe) encore en course gagne."
        },
        {
          "type": "ul",
          "items": [
            "**Trois couloirs.** Chaque toit a un couloir de gauche, du milieu et de droite. La plupart des obstacles en bloquent un ou deux : il y a toujours un passage.",
            "**Les angles.** Chaque toit se termine par un angle vers la gauche ou la droite. Il faut tourner là, sinon tu fonces dans le mur.",
            "**Pièces et caisses.** Les pièces achètent sweats, baskets et traînées dans Looks. Une caisse jaune te donne un bonus."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "low",
                "lane": -1,
                "d": 10
              },
              {
                "k": "block",
                "lane": 1,
                "d": 13
              },
              {
                "k": "high",
                "lane": 0,
                "d": 19
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 24
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 26
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 28
              },
              {
                "k": "box",
                "lane": 0,
                "d": 31
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 4,
                "tone": "you",
                "label": "Toi"
              }
            ],
            "path": [
              [
                0,
                6
              ],
              [
                0,
                36
              ]
            ],
            "tags": [
              {
                "lane": -1,
                "d": 6.5,
                "text": "Saute la barrière"
              },
              {
                "lane": 1,
                "d": 9.5,
                "text": "Contourne les caisses"
              },
              {
                "lane": 0,
                "d": 22,
                "text": "Glisse sous la barre"
              },
              {
                "lane": 0,
                "d": 35,
                "text": "Caisse bonus"
              }
            ]
          },
          "alt": "Un toit vu du dessus avec trois couloirs : une barrière rayée à gauche, des caisses à droite, une barre au milieu, des pièces à droite et une caisse bonus au milieu. Ton coureur est en bas, dans le couloir du milieu.",
          "caption": "Lis le toit devant : saute la barrière rayée, contourne les caisses et glisse sous la barre jaune."
        }
      ]
    },
    {
      "heading": "2. Les commandes : sauter, glisser ou changer de couloir",
      "blocks": [
        {
          "type": "p",
          "text": "Sur téléphone, on joue en glissant : gauche et droite changent de couloir, haut fait sauter, bas fait glisser (et te ramène vite au sol si tu es en l'air). Sur ordinateur, utilise ← → ou A D pour bouger, ↑, W ou Espace pour sauter, et ↓, S ou Maj pour glisser. Chaque obstacle demande un de ces gestes :"
        },
        {
          "type": "table",
          "head": [
            "Ce qu'il y a sur le toit",
            "Ce qu'il faut faire"
          ],
          "rows": [
            [
              "Barrière rayée (basse)",
              "Sauter"
            ],
            [
              "Barre jaune, corde à linge ou panneau tournant",
              "Glisser dessous"
            ],
            [
              "Caisses, blocs de clim ou pile de fûts",
              "Changer de couloir (un saut normal est trop bas ; seul le Double saut passe)"
            ],
            [
              "Fût qui roule ou bras de turbine",
              "Sauter ou changer de couloir"
            ],
            [
              "Vide entre deux toits",
              "Sauter, ou prendre la planche ou la tyrolienne (plus bas)"
            ],
            [
              "Trappe ou bouche de vapeur",
              "Sauter par-dessus (la vapeur sort en rythme, tu peux aussi attendre)"
            ],
            [
              "Verrière",
              "Glisse dessus pour un coup de vitesse ; en courant, tu glisses et chutes"
            ]
          ]
        },
        {
          "type": "tip",
          "text": "Tu as sauté un poil trop tôt ? Le jeu garde l'appui un instant et saute dès que tu touches le sol : deux appuis rapides passent une série de barrières."
        }
      ]
    },
    {
      "heading": "3. Tourner aux angles",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque toit se termine par un angle carré, avec le toit suivant à gauche ou à droite. Glisse (ou appuie) vers le virage en arrivant. Quand le virage est pris en compte, la flèche à l'écran passe au vert avec un ✓. Un glissement pile dans l'angle te fait tourner tout de suite ; plus tôt, le virage attend l'angle. Tu ressors dans le couloir où tu es entré : la gauche reste à gauche, le milieu au milieu, la droite à droite."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 30,
            "turn": "R",
            "window": 18,
            "runners": [
              {
                "lane": -1,
                "d": 5,
                "tone": "you",
                "label": "Toi"
              }
            ],
            "path": [
              [
                -1,
                7
              ],
              [
                -1,
                35.900000000000006
              ],
              [
                2.7,
                35.900000000000006
              ]
            ],
            "tags": [
              {
                "lane": 0,
                "d": 21,
                "text": "Glisse à droite ici"
              },
              {
                "lane": 0,
                "d": 9,
                "text": "Tu peux encore changer de couloir"
              }
            ]
          },
          "alt": "Un toit qui se termine par un angle vers la droite. Les 18 derniers mètres avant l'angle sont ombrés. Ton coureur est dans le couloir de gauche ; une ligne pointillée monte jusqu'à l'angle puis tourne à droite, en restant dans le couloir de gauche du toit suivant.",
          "caption": "Glisse vers le virage n'importe où dans la zone ombrée. Tu gardes ton couloir dans l'angle."
        },
        {
          "type": "ul",
          "items": [
            "**Tu peux encore changer de couloir en arrivant.** Glisser vers le virage te décale d'un couloir de ce côté et compte aussi comme virage. Dans le couloir côté virage, ça compte seulement comme virage.",
            "**Raté ?** Tu percutes le mur au bout de l'angle, tu tombes et te relèves dans la bonne direction, mais tu perds du temps et la nuée se rapproche."
          ]
        }
      ]
    },
    {
      "heading": "4. Vides, planches, tyroliennes et gouttières",
      "blocks": [
        {
          "type": "p",
          "text": "Les toits sont séparés par des vides qu'on saute. Certains ont une **planche** dans un couloir : cours dessus, pas besoin de sauter. Les vides larges ont des **tyroliennes** au-dessus des deux couloirs extérieurs : entre dans l'un d'eux et tu traverses à toute vitesse ; le couloir du milieu n'a pas de câble, tu tombes. Si le toit d'en face est plus haut, cours vers le mur : tu attrapes la gouttière et tu grimpes. Tombé dans un vide ? Tu remontes juste après, plus lentement."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "gap",
                "d": 13,
                "len": 5
              },
              {
                "k": "plank",
                "lane": 1,
                "d": 13,
                "len": 5
              },
              {
                "k": "gap",
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": -1,
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": 1,
                "d": 30,
                "len": 6
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "jump": true
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 5,
                "text": "Saute le vide"
              },
              {
                "lane": 1,
                "d": 20,
                "text": "Planche : cours"
              },
              {
                "lane": 0,
                "d": 37,
                "text": "Tyroliennes sur les côtés"
              }
            ]
          },
          "alt": "Deux vides sur un toit. Le premier a une planche dans le couloir de droite et ton coureur le saute par le milieu. Le second, plus large, a des tyroliennes au-dessus des couloirs de gauche et de droite.",
          "caption": "Saute les vides ou prends la planche. Sur les grands vides, choisis un couloir extérieur pour la tyrolienne."
        }
      ]
    },
    {
      "heading": "5. Bonus, poussées et parties entre amis",
      "blocks": [
        {
          "type": "p",
          "text": "Cours à travers une caisse jaune pour obtenir un bonus. Appuie sur E (ou touche son bouton) pour l'utiliser, ou sur R pour le donner à quelqu'un."
        },
        {
          "type": "ul",
          "items": [
            "**Turbo, Bouclier bulle, Double saut :** une accélération, un bouclier qui encaisse un coup à ta place et un second saut en l'air qui passe là où les autres échouent.",
            "**Grenade gluante, Patinoire :** lâchées derrière toi pour faire tomber ceux qui suivent.",
            "**Sac de pain, Ballon d'eau :** lancés sur quelqu'un devant. Un anneau rouge montre où ils tombent, la cible peut donc changer de couloir.",
            "**Pousser (Q) :** déséquilibre le coureur à côté de toi ou juste devant. S'il appuie sur Q à temps, il contre et c'est toi qui tombes."
          ]
        },
        {
          "type": "p",
          "text": "Pour courir entre amis, touche **Jouer avec des amis** et partage l'invitation. Chacun touche une place (en Duos, deux places côte à côte forment une équipe) et l'hôte lance la course ; Hops court aux places libres. Prêt ? [Joue à Rooftop Scramble](/fr/jeux/rooftop-scramble/) ou lis les [astuces pour la course de parkour](/fr/guides/astuces-course-de-parkour/) pour commencer à gagner."
        }
      ]
    }
  ],
  "faq": [
    [
      "Comment tourner dans Rooftop Scramble ?",
      "Glisse (ou appuie sur la flèche) vers le virage en arrivant à un angle. La flèche passe au vert quand le virage compte, et tu ressors dans le couloir où tu es entré."
    ],
    [
      "Comment passer les caisses et les fûts ?",
      "On ne les saute pas : un saut normal est trop bas. Change de couloir, ou utilise le bonus Double saut, dont le second saut monte assez haut."
    ],
    [
      "Que se passe-t-il si on tombe dans un vide ?",
      "Tu remontes juste après le vide, mais tu perds du temps et la nuée de pigeons se rapproche. Avec un Bouclier bulle, tu rebondis hors du vide."
    ],
    [
      "Peut-on jouer à Rooftop Scramble au clavier ?",
      "Oui. ← → ou A D pour bouger et tourner, ↑, W ou Espace pour sauter, ↓, S ou Maj pour glisser, Q pour pousser, E pour utiliser un bonus et R pour le donner."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "dinosaur-game-high-score-tips",
    "how-to-drift"
  ]
};

export default article;
