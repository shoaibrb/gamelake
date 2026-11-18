import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "fruit-merge-fruit-order",
  "slug": "ordre-fruits-jeu-pasteque",
  "game": "fruitmerge",
  "title": "Ordre des fruits du jeu de la pastèque : les 11 fruits",
  "seoTitle": "Ordre des fruits du jeu de la pastèque | GameLake",
  "description": "L'ordre des fruits du jeu de la pastèque, de la cerise à la pastèque, avec les points de chaque fusion et les fruits que vous pouvez lâcher.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Dans le jeu de la pastèque de GameLake, l'ordre des fruits, du plus petit au plus gros, est : **cerise, fraise, raisin, citron, orange, pomme, poire, pêche, ananas, melon, pastèque**. Deux fruits identiques fusionnent en fruit suivant. Vous ne lâchez que les cinq premiers (de la cerise à l'orange) ; tous les plus gros viennent des fusions.",
  "sections": [
    {
      "heading": "Les 11 fruits dans l'ordre",
      "blocks": [
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Les onze fruits alignés, numérotés de 1 à 11, de la cerise à la pastèque.",
          "caption": "1 cerise → 11 pastèque."
        },
        {
          "type": "table",
          "head": [
            "#",
            "Fruit",
            "Points pour le former"
          ],
          "rows": [
            [
              "1",
              "Cerise",
              "1 (lâché)"
            ],
            [
              "2",
              "Fraise",
              "3"
            ],
            [
              "3",
              "Raisin",
              "6"
            ],
            [
              "4",
              "Citron",
              "10"
            ],
            [
              "5",
              "Orange",
              "15"
            ],
            [
              "6",
              "Pomme",
              "21"
            ],
            [
              "7",
              "Poire",
              "28"
            ],
            [
              "8",
              "Pêche",
              "36"
            ],
            [
              "9",
              "Ananas",
              "45"
            ],
            [
              "10",
              "Melon",
              "55"
            ],
            [
              "11",
              "Pastèque",
              "66"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Quels fruits tombent dans la caisse",
      "blocks": [
        {
          "type": "p",
          "text": "Le fruit que vous lâchez est toujours l'un des **cinq plus petits** : cerise, fraise, raisin, citron ou orange (les petits reviennent plus souvent). La pomme et tous ceux au-dessus n'apparaissent qu'en fusionnant."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain",
            "from": 0,
            "to": 4
          },
          "alt": "Les cinq fruits que vous pouvez lâcher : cerise, fraise, raisin, citron et orange.",
          "caption": "Les cinq fruits qui peuvent tomber."
        }
      ]
    },
    {
      "heading": "Combien de fusions pour une pastèque ?",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque fruit vaut deux du précédent : une pastèque, c'est **2 melons**, 4 ananas, 8 pêches… **1 024 cerises**. C'est pour ça que les [astuces pour obtenir la pastèque](/fr/guides/jeu-de-la-pasteque-astuces/) parlent toutes de garder une chaîne bien rangée."
        }
      ]
    },
    {
      "heading": "Autres versions, autres fruits",
      "blocks": [
        {
          "type": "p",
          "text": "L'idée vient d'un jeu chinois sur navigateur et s'est rendue célèbre avec le japonais **Suika Game**, dont l'ordre a un dekopon (un agrume) et un kaki à la place du citron et de l'orange de GameLake. La règle est la même partout : deux pareils donnent le suivant. Jouez gratuitement à la version de GameLake, le [Jeu de la Pastèque](/fr/jeux/jeu-de-la-pasteque/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Qu'est-ce qui vient après la pêche ?",
      "L'ananas, puis le melon, puis la pastèque."
    ],
    [
      "Quel est le plus gros fruit du jeu de la pastèque ?",
      "La pastèque, le numéro 11. Deux pastèques qui se touchent éclatent et quittent la caisse au lieu de grossir."
    ],
    [
      "Quels fruits peut-on lâcher ?",
      "Seulement la cerise, la fraise, le raisin, le citron et l'orange."
    ]
  ],
  "related": [
    "watermelon-game-tips",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
