import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "watermelon-game-tips",
  "slug": "jeu-de-la-pasteque-astuces",
  "game": "fruitmerge",
  "title": "Jeu de la pastèque : astuces pour obtenir la pastèque",
  "seoTitle": "Jeu de la pastèque : astuces pour la pastèque | GameLake",
  "description": "Astuces du jeu de la pastèque : le plus gros fruit dans un coin, une chaîne du plus gros au plus petit, ne jamais enterrer les petits fruits.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Pour obtenir la pastèque, **gardez votre plus gros fruit dans un coin du bas**, alignez les autres **du plus gros au plus petit** à côté, et **ne lâchez jamais un petit fruit là où un gros va le recouvrir**. Regardez le fruit **Suivant** et lâchez chaque fruit **sur son jumeau** ou dans le creux le plus bas, pour que les fusions se fassent le long de votre chaîne et pas en haut de la caisse.",
  "sections": [
    {
      "heading": "Comment marche le jeu de la pastèque",
      "blocks": [
        {
          "type": "p",
          "text": "Vous lâchez des fruits dans une caisse. Quand deux fruits identiques se touchent, ils fusionnent en fruit de la taille au-dessus, qui peut fusionner à son tour. Le but est le plus gros fruit, la **pastèque**. La partie s'arrête quand un fruit reste au-dessus de la ligne rouge pendant 2 secondes."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Onze fruits alignés du plus petit au plus gros : cerise, fraise, raisin, citron, orange, pomme, poire, pêche, ananas, melon, pastèque.",
          "caption": "Les 11 fruits, du plus petit au plus gros. Deux pareils donnent le suivant."
        },
        {
          "type": "p",
          "text": "Vous ne lâchez que les cinq plus petits fruits (de la cerise à l'orange) : une pastèque demande donc beaucoup de fusions, elle vaut **1 024 cerises**."
        }
      ]
    },
    {
      "heading": "1. Le gros fruit dans un coin, puis du plus gros au plus petit",
      "blocks": [
        {
          "type": "p",
          "text": "Choisissez un coin du bas pour votre plus gros fruit et gardez-le là. À côté, alignez les tailles suivantes en descendant, comme un escalier. Chaque fusion avance alors vers le coin : deux pêches donnent un ananas juste à côté de votre ananas."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                8,
                16,
                116
              ],
              [
                7,
                45.7,
                118.2
              ],
              [
                6,
                71.7,
                119.8
              ],
              [
                5,
                89.4,
                105.5
              ],
              [
                4,
                91.2,
                86.2
              ],
              [
                2,
                60.7,
                105
              ],
              [
                1,
                33.2,
                104.4
              ],
              [
                0,
                3.6,
                100.8
              ]
            ]
          },
          "alt": "Une caisse avec un ananas en bas à gauche, puis une pêche, une poire et une pomme le long du fond, de plus en plus petites vers la droite, et de petits fruits au-dessus.",
          "caption": "Une bonne caisse : le plus gros fruit dans le coin, les autres de plus en plus petits le long du fond."
        },
        {
          "type": "tip",
          "text": "C'est la même idée que garder la plus grosse tuile dans un coin au [2048](/fr/guides/technique-2048/)."
        }
      ]
    },
    {
      "heading": "2. N'enterrez jamais un petit fruit",
      "blocks": [
        {
          "type": "p",
          "text": "Une cerise sous une poire reste coincée jusqu'à ce que la poire fusionne, et prend de la place toute la partie. Lâchez les petits fruits **en haut du tas ou sur leur jumeau**, jamais dans un creux où un gros fruit va tomber."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                1,
                50,
                127.2
              ],
              [
                6,
                22,
                119.8
              ],
              [
                7,
                74,
                118.2
              ],
              [
                0,
                50,
                118.9
              ],
              [
                5,
                50,
                104.7
              ]
            ],
            "ring": [
              0,
              3
            ]
          },
          "alt": "Une caisse où une petite fraise et une cerise sont coincées au fond entre une poire et une pêche, sous une pomme ; les fruits coincés sont entourés en rouge.",
          "caption": "Mauvais : la fraise et la cerise sont coincées sous la pomme."
        }
      ]
    },
    {
      "heading": "3. Servez-vous du fruit suivant",
      "blocks": [
        {
          "type": "p",
          "text": "La case **Suivant** montre ce qui vient après ce lâcher. Si c'est le jumeau d'un fruit du dessus, gardez-lui la place. Si c'est une cerise, prévoyez une paire de cerises, pas une cerise seule au milieu."
        }
      ]
    },
    {
      "heading": "4. Petites astuces utiles",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Lâchez un fruit **à côté** de son jumeau, pas sur un autre fruit entre les deux : ils roulent l'un vers l'autre.",
            "Une fusion peut **pousser** les fruits voisins : pensez à la réaction en chaîne avant de lâcher.",
            "Gardez le **milieu** dégagé : une pomme posée au milieu coupe la caisse en deux.",
            "Rien ne presse : il y a une courte attente entre deux fruits, mais pas de limite de temps."
          ]
        }
      ]
    },
    {
      "heading": "Entraînez-vous gratuitement",
      "blocks": [
        {
          "type": "p",
          "text": "Le [Jeu de la Pastèque](/fr/jeux/jeu-de-la-pasteque/) est la version gratuite de GameLake : **Apprends-moi** montre le meilleur lâcher selon Hops (une fusion, le creux le plus bas ou le bord) et pourquoi. La **Caisse du jour** donne à tous les mêmes fruits, en un seul essai."
        }
      ]
    }
  ],
  "faq": [
    [
      "Comment obtenir la pastèque dans le jeu de la pastèque ?",
      "En fusionnant deux melons. Pour y arriver, gardez votre plus gros fruit dans un coin et formez une chaîne du plus gros au plus petit, pour que chaque fusion nourrisse la suivante."
    ],
    [
      "Quel est l'ordre des fruits dans le jeu de la pastèque ?",
      "Dans le Jeu de la Pastèque : cerise, fraise, raisin, citron, orange, pomme, poire, pêche, ananas, melon, pastèque. Voir [l'ordre complet des fruits](/fr/guides/ordre-fruits-jeu-pasteque/)."
    ],
    [
      "Que se passe-t-il quand deux pastèques se touchent ?",
      "Elles éclatent et quittent la caisse : 66 points et beaucoup de place libérée."
    ],
    [
      "Quand la partie s'arrête-t-elle ?",
      "Quand un fruit reste au-dessus de la ligne rouge pendant 2 secondes."
    ]
  ],
  "related": [
    "fruit-merge-fruit-order",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
