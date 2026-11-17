import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "seesaw-game-tips",
  "slug": "jeu-de-bascule-astuces",
  "game": "seesaw",
  "title": "Astuces du jeu de bascule : propulser plus haut et décrocher 3 étoiles",
  "seoTitle": "Jeu de bascule : astuces pour 3 étoiles | GameLake",
  "description": "Comment marche le jeu de bascule et comment gagner : où se placer, quand piquer, comment propulser votre partenaire plus haut et décrocher 3 étoiles.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Dans [Bascule](/fr/jeux/jeu-de-bascule/), votre partenaire monte d'autant plus haut que **votre atterrissage est rapide** et qu'**il se tient loin du centre**. Celui qui va s'envoler se place donc presque au bout du côté bas, et celui qui saute atterrit loin sur le côté haut en piquant (bas en l'air) pour frapper la planche plus fort. Un piqué loin du centre envoie votre partenaire presque deux fois plus haut qu'un petit saut près de l'axe. Ensuite, échangez les rôles : celui qui a volé propulse à son tour.",
  "sections": [
    {
      "heading": "Comment la bascule propulse",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque planche pivote sur un axe. Quand l'un de vous atterrit sur le bout haut, la planche bascule jusqu'à l'autre butée et celui qui se tient sur le bout qui remonte est projeté en l'air. Deux choses décident de la hauteur : la vitesse de l'atterrissage et la distance entre l'axe et celui qui s'envole."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "seesaw",
            "panels": [
              {
                "tilt": -1,
                "label": "1",
                "riders": [
                  {
                    "p": 0,
                    "side": "l",
                    "at": 0.85
                  },
                  {
                    "p": 1,
                    "side": "r",
                    "at": 0.85,
                    "air": 0.7
                  }
                ],
                "slam": true
              },
              {
                "tilt": 1,
                "label": "2",
                "riders": [
                  {
                    "p": 1,
                    "side": "r",
                    "at": 0.85
                  },
                  {
                    "p": 0,
                    "side": "l",
                    "at": 0.85,
                    "air": 0.1
                  }
                ],
                "arc": {
                  "side": "l",
                  "h": 1,
                  "to": 0.3
                },
                "fish": [
                  {
                    "x": 0.47,
                    "y": 0.11
                  }
                ]
              }
            ]
          },
          "alt": "Deux images d'une bascule en bois sur la banquise, la nuit. Dans la première, le pingouin à l'écharpe rose est sur le bout bas à gauche et le pingouin à l'écharpe bleue est bien au-dessus du bout droit, avec une flèche dorée vers le bas. Dans la seconde, la planche a basculé : le pingouin bleu est sur le bout droit et le rose s'envole le long d'un arc doré en pointillés vers un poisson.",
          "caption": "Placez-vous au bout et laissez votre partenaire piquer de haut : la planche bascule et vous filez vers le poisson."
        },
        {
          "type": "table",
          "head": [
            "Ce que vous faites",
            "Ce qui se passe"
          ],
          "rows": [
            [
              "Celui qui s'envole se tient tout au bout",
              "Le saut le plus haut. Près du centre, à peine un sautillement."
            ],
            [
              "Celui qui saute atterrit loin sur le bout haut",
              "La planche bascule entièrement et vite."
            ],
            [
              "Celui qui saute pique (bas en l'air)",
              "Un atterrissage bien plus rapide, donc un saut bien plus haut."
            ],
            [
              "Une planche sans personne dessus",
              "Se remet doucement à plat."
            ],
            [
              "Une caisse sur un bout",
              "Fait descendre ce côté : servez-vous-en comme contrepoids."
            ]
          ]
        }
      ]
    },
    {
      "heading": "Sept astuces pour passer les niveaux",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Parlez avant de sauter.** Dites qui propulse et qui s'envole. La plupart des échecs viennent de deux sauts en même temps.",
            "**Montez avant de piquer.** Un piqué depuis une corniche haute ou après une propulsion frappe plus fort qu'après un petit saut. Utilisez le point le plus haut près de la planche.",
            "**Visez avec les pieds.** Vous partez tout droit depuis votre position, avec l'inclinaison de la planche. Pour atteindre une friandise à gauche, placez-vous plus à gauche.",
            "**Dirigez en l'air.** Vous pouvez encore aller à gauche et à droite en vol : la propulsion n'a besoin d'être qu'à peu près juste.",
            "**Ramassez en montant.** Les friandises comptent dès que vous les touchez : une propulsion qui traverse deux poissons vaut mieux que deux propulsions.",
            "**Attention à l'atterrissage.** Tomber à l'eau, dans les ronces ou sur une plaque brûlante vous renvoie au départ et fait perdre du temps. Prévoyez où vous atterrirez avant de monter.",
            "**Échangez les rôles.** Les niveaux à deux côtés demandent que vous soyez tous les deux en haut à un moment. Après une propulsion, celui qui a volé devient le sauteur."
          ]
        },
        {
          "type": "tip",
          "text": "Recommencer est instantané (touche R) : tentez d'abord le trajet audacieux. Les étoiles dépendent du temps, et le trajet le plus rapide est souvent celui du plus gros piqué."
        }
      ]
    },
    {
      "heading": "Les trois mondes",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Banquise** : des planches au-dessus de la mer entre les blocs de glace. Petits écarts, glace glissante, et chaque raté finit en plouf. Les 12 premiers niveaux apprennent la propulsion et le piqué.",
            "**Prairie printanière** : des planches sur des rochers, un bout posé sur l'herbe, des champignons rebondissants, des ronces et des plateformes mobiles. Les sauts s'allongent et vous les enchaînerez.",
            "**Plan de travail** : des planches sur des bocaux et des casseroles, des caisses comme contrepoids et des plaques qui s'allument et s'éteignent. Le monde le plus dur : tout est question de timing."
          ]
        },
        {
          "type": "p",
          "text": "Choisissez pingouins, lapins ou sel et poivre pour n'importe quel monde dans la liste des niveaux : les personnages ne changent que l'apparence, jamais le saut. D'autres jeux à deux dans [jeux en ligne pour couple](/fr/guides/jeux-en-ligne-pour-couple/) et [jeux d'équilibre](/fr/guides/jeux-d-equilibre/)."
        }
      ]
    },
    {
      "heading": "Décrocher 3 étoiles",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque niveau a un temps cible. Finissez près de ce temps pour trois étoiles, un peu plus lentement pour deux, et toute arrivée en rapporte une. Pour gagner des secondes : prévoyez tout le trajet avant le premier saut, que celui qui attend soit déjà au bout de la planche, et qu'un gros piqué fasse le travail de deux petits sauts."
        }
      ]
    }
  ],
  "faq": [
    [
      "Comment propulser plus haut dans le jeu de bascule ?",
      "Placez-vous tout au bout du côté bas, et que votre partenaire atterrisse loin sur le côté haut avec un **piqué** (bas pendant qu'il est en l'air). Un atterrissage rapide loin de l'axe donne la propulsion la plus haute."
    ],
    [
      "Comment piquer dans Bascule ?",
      "Appuyez vers le bas en l'air : S sur la partie gauche du clavier, la flèche du bas sur la droite, ou le bouton du bas sur téléphone. Vous tombez tout droit bien plus vite."
    ],
    [
      "Peut-on jouer à Bascule seul ?",
      "Non, c'est un jeu à deux : sur un seul clavier (WASD et les flèches) ou en ligne, chacun sur son appareil."
    ],
    [
      "Combien de niveaux compte Bascule ?",
      "36, répartis en trois mondes de 12 : Banquise, Prairie printanière et Plan de travail."
    ],
    [
      "Comment décrocher 3 étoiles ?",
      "Finissez plus vite que le temps cible du niveau. Prévoyez d'abord le trajet et utilisez un gros piqué plutôt que plusieurs petits sauts."
    ]
  ],
  "related": [
    "balance-games",
    "online-games-for-couples"
  ]
};

export default article;
