import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-solve-star-battle",
  "slug": "como-resolver-star-battle",
  "game": "starbattle",
  "title": "Como resolver Star Battle: regras e 5 técnicas",
  "seoTitle": "Como resolver Star Battle: regras e dicas | GameLake",
  "description": "As regras de Star Battle e as cinco técnicas que resolvem qualquer desafio: únicas, estrelas que se tocam, aperto e truque das linhas, com imagens.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Para resolver Star Battle, coloque **uma estrela em cada linha, em cada coluna e em cada região colorida**, e nunca deixe duas estrelas **se tocarem**, nem na diagonal. Comece pela **menor região**, marque com um ponto cada casa que uma estrela elimina e procure grupos com **só uma casa livre**. Quando isso acabar, ache uma casa que **todas as casas livres de uma região bloqueariam** e marque um ponto nela.",
  "sections": [
    {
      "heading": "As regras",
      "blocks": [
        {
          "type": "p",
          "text": "Star Battle é uma grade dividida em regiões coloridas. Nas grades do GameLake (6×6 no **Fácil**, 8×8 no **Médio**, 10×10 no **Difícil**) você coloca uma estrela:"
        },
        {
          "type": "ul",
          "items": [
            "em cada **linha**,",
            "em cada **coluna**,",
            "em cada **região** (cada cor),",
            "e duas estrelas nunca podem se **tocar**, nem lado a lado nem na diagonal."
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
          "alt": "Uma grade 6 por 6 de Star Battle resolvida, em seis cores de vitral, com uma estrela dourada em cada linha, coluna e região; nenhuma estrela se toca.",
          "caption": "Uma grade 6×6 resolvida: uma estrela por linha, coluna e cor, sem nenhuma se tocar."
        },
        {
          "type": "p",
          "text": "Todo desafio tem exatamente uma resposta e dá para resolver só com lógica, então você nunca precisa chutar. Toque numa casa uma vez para um **ponto** (aqui não há estrela) e duas vezes para uma **estrela**; arraste para pintar pontos."
        }
      ]
    },
    {
      "heading": "1. Comece pela menor região",
      "blocks": [
        {
          "type": "p",
          "text": "Uma região de uma só casa tem de guardar a estrela. Uma região de duas ou três casas em fila deixa pouquíssimas escolhas. É nas regiões pequenas que todo desafio começa a abrir."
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
          "alt": "A mesma grade com só a região de uma casa, no canto superior direito, iluminada; essa casa está circulada em dourado.",
          "caption": "A região do canto superior direito tem uma casa só, então a estrela vai ali."
        }
      ]
    },
    {
      "heading": "2. Marque pontos em volta de cada estrela",
      "blocks": [
        {
          "type": "p",
          "text": "Assim que uma estrela é colocada, marque com ponto **a linha dela, a coluna, a região e as oito casas em volta**. É nesse passo que vêm a maioria dos erros, então faça sempre: são os pontos que fazem a próxima estrela aparecer."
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
          "alt": "Uma estrela no canto superior direito com pontos ao longo de toda a linha de cima, de toda a coluna da direita e nas casas vizinhas à estrela.",
          "caption": "Uma estrela elimina a sua linha, a sua coluna e as casas vizinhas."
        }
      ]
    },
    {
      "heading": "3. Procure as únicas",
      "blocks": [
        {
          "type": "p",
          "text": "Depois dos pontos, varra cada linha, coluna e região: se alguma **não tem estrela e só uma casa livre**, a estrela vai ali. Nas grades Fáceis, quase todo o desafio é só pontos e únicas, uma atrás da outra."
        }
      ]
    },
    {
      "heading": "4. O aperto: casas que toda opção bloqueia",
      "blocks": [
        {
          "type": "p",
          "text": "Se todas as casas livres de uma região (ou linha, ou coluna) **tocam a mesma casa de fora**, essa casa não pode ter estrela: onde quer que a estrela fique, ela encostaria nela. Marque um ponto."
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
          "alt": "A segunda coluna tem três casas livres na metade de baixo; a casa à direita delas, na quinta linha, está circulada em dourado porque as três encostam nela.",
          "caption": "A coluna 2 tem três casas livres e todas encostam na casa circulada, então ela leva um ponto."
        },
        {
          "type": "tip",
          "text": "Apertos são mais comuns ao lado de regiões longas e finas e nas últimas casas livres de uma linha: confira esses lugares primeiro."
        }
      ]
    },
    {
      "heading": "5. O truque das linhas: k regiões em k linhas",
      "blocks": [
        {
          "type": "p",
          "text": "Se duas regiões cabem inteiras dentro das **mesmas duas linhas**, as estrelas dessas duas linhas pertencem a elas. Então todas as outras casas dessas linhas são pontos. Vale o mesmo com três regiões em três linhas, e também com colunas."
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
          "alt": "Uma grade 8 por 8 em que duas regiões ficam só nas duas primeiras linhas; essas linhas estão iluminadas e uma casa de outra região na segunda linha está circulada.",
          "caption": "As regiões a e b só alcançam as duas primeiras linhas, então a casa circulada de outra região é um ponto."
        },
        {
          "type": "p",
          "text": "É a técnica que abre a maioria das grades **Médias** e **Difíceis**. Conte as linhas livres das regiões perto de uma borda; quando a conta bate, marque pontos no resto."
        }
      ]
    },
    {
      "heading": "Travou? Use o «Me ensina»",
      "blocks": [
        {
          "type": "p",
          "text": "No [Star Battle](/pt/jogos/star-battle/), Hops aponta o próximo passo lógico: toque em **Me ensina** e as casas se acendem com o motivo (uma única, um aperto ou o truque das linhas). Todo dia tem uma grade nova no **Desafio do dia**."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quantas estrelas vão em cada linha no Star Battle?",
      "Nas grades do GameLake, uma estrela por linha, por coluna e por região. Grades maiores de campeonato (10×10 ou mais) costumam usar duas estrelas por linha, coluna e região, com as mesmas regras."
    ],
    [
      "As estrelas podem se tocar na diagonal?",
      "Não. Duas estrelas não podem ficar lado a lado em nenhuma direção, diagonais incluídas."
    ],
    [
      "Alguma vez é preciso chutar?",
      "Não. Todo desafio tem uma solução que a lógica sozinha alcança: únicas, pontos em volta das estrelas, apertos e o truque das linhas."
    ],
    [
      "Qual é o tamanho mais difícil de Star Battle?",
      "No GameLake, o Difícil é 10×10 com dez regiões. Grades maiores pedem o truque das linhas com três ou quatro regiões ao mesmo tempo."
    ]
  ],
  "related": [
    "logic-puzzles-for-adults",
    "how-to-solve-nonograms",
    "sudoku-when-stuck"
  ]
};

export default article;
