import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "fruit-merge-fruit-order",
  "slug": "ordem-frutas-jogo-melancia",
  "game": "fruitmerge",
  "title": "Ordem das frutas no jogo da melancia: as 11 frutas",
  "seoTitle": "Ordem das frutas do jogo da melancia | GameLake",
  "description": "A ordem das frutas no jogo da melancia, da cereja à melancia, com os pontos de cada fusão e quais frutas você pode soltar.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "A ordem das frutas no jogo da melancia do GameLake, da menor para a maior, é: **cereja, morango, uva, limão, laranja, maçã, pera, pêssego, abacaxi, melão e melancia**. Duas frutas iguais viram a seguinte. Você só solta as cinco primeiras (da cereja à laranja); todas as maiores vêm das fusões.",
  "sections": [
    {
      "heading": "As 11 frutas em ordem",
      "blocks": [
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "As onze frutas em fila, numeradas de 1 a 11, da cereja à melancia.",
          "caption": "1 cereja → 11 melancia."
        },
        {
          "type": "table",
          "head": [
            "#",
            "Fruta",
            "Pontos ao formar"
          ],
          "rows": [
            [
              "1",
              "Cereja",
              "1 (solta)"
            ],
            [
              "2",
              "Morango",
              "3"
            ],
            [
              "3",
              "Uva",
              "6"
            ],
            [
              "4",
              "Limão",
              "10"
            ],
            [
              "5",
              "Laranja",
              "15"
            ],
            [
              "6",
              "Maçã",
              "21"
            ],
            [
              "7",
              "Pera",
              "28"
            ],
            [
              "8",
              "Pêssego",
              "36"
            ],
            [
              "9",
              "Abacaxi",
              "45"
            ],
            [
              "10",
              "Melão",
              "55"
            ],
            [
              "11",
              "Melancia",
              "66"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Quais frutas caem na caixa",
      "blocks": [
        {
          "type": "p",
          "text": "A fruta que você solta é sempre uma das **cinco menores**: cereja, morango, uva, limão ou laranja (as pequenas aparecem mais). A maçã e todas as maiores só surgem com fusões."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain",
            "from": 0,
            "to": 4
          },
          "alt": "As cinco frutas que você pode soltar: cereja, morango, uva, limão e laranja.",
          "caption": "As cinco frutas que podem cair."
        }
      ]
    },
    {
      "heading": "Quantas fusões fazem uma melancia?",
      "blocks": [
        {
          "type": "p",
          "text": "Cada fruta vale duas da anterior, então uma melancia são **2 melões**, 4 abacaxis, 8 pêssegos… **1.024 cerejas**. Por isso as [dicas para fazer a melancia](/pt/guias/jogo-da-melancia-dicas/) são todas sobre manter uma fileira arrumada."
        }
      ]
    },
    {
      "heading": "Outras versões, outras frutas",
      "blocks": [
        {
          "type": "p",
          "text": "A ideia vem de um jogo chinês de navegador e ficou famosa como o japonês **Suika Game**, cuja ordem tem um dekopon (um cítrico) e um caqui onde o GameLake tem o limão e a laranja. A regra é a mesma em todas as versões: duas iguais formam a próxima. Jogue grátis a versão do GameLake, o [Jogo da Melancia](/pt/jogos/jogo-da-melancia/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "O que vem depois do pêssego?",
      "O abacaxi, depois o melão e depois a melancia."
    ],
    [
      "Qual é a maior fruta do jogo da melancia?",
      "A melancia, a número 11. Duas melancias que se encostam estouram e saem da caixa em vez de crescer."
    ],
    [
      "Quais frutas você pode soltar?",
      "Só cereja, morango, uva, limão e laranja."
    ]
  ],
  "related": [
    "watermelon-game-tips",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
