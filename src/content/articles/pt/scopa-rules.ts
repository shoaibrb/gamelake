import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regras-scopa",
  "source": "scopa-rules",
  "game": "scopa",
  "title": "Regras da Scopa: Capturas, Pontos e Como Ganhar",
  "seoTitle": "Regras da Scopa: Capturas, Pontos e Vitória | GameLake",
  "description": "As regras da Scopa: baralho italiano de 40 cartas, como levar cartas, o que é uma scopa, os pontos de cartas, ouros, 7 de ouros e primiera, e como vencer.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**A Scopa é um jogo italiano de captura para dois jogadores (ou quatro em duplas) com um baralho de 40 cartas.** Cada jogador segura 3 cartas e 4 ficam viradas para cima na mesa. Você joga uma carta e leva uma carta da mesa do mesmo valor, ou cartas da mesa que somem o valor dela; se não der, ela fica na mesa. **Limpar a mesa é uma scopa. Cada distribuição pontua para quem tiver mais cartas, mais ouros, o 7 de ouros, a melhor primiera e cada scopa; quem chegar primeiro a 11 pontos vence.**",
  "sections": [
    {
      "heading": "O baralho italiano e o valor das cartas",
      "blocks": [
        {
          "type": "p",
          "text": "A Scopa usa um **baralho italiano de 40 cartas** com quatro naipes: **ouros, copas, espadas e paus**. Cada naipe tem um Ás, os números de 2 a 7 e três figuras. Na hora de somar, o Ás vale **1**, os números valem o que está escrito e as figuras são o **Valete 8, o Cavalo 9 e o Rei 10**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8d",
                "tag": "Valete = 8"
              },
              {
                "code": "9d",
                "tag": "Cavalo = 9"
              },
              {
                "code": "10d",
                "tag": "Rei = 10"
              },
              {
                "code": "1d",
                "tag": "Ás = 1"
              }
            ],
            "note": "As figuras valem 8, 9 e 10 na soma"
          },
          "alt": "O Valete, o Cavalo e o Rei de ouros e o Ás, com seus valores 8, 9, 10 e 1.",
          "caption": "As figuras valem 8, 9 e 10 quando você soma."
        },
        {
          "type": "p",
          "text": "Você pode jogar no GameLake: [Scopa](/pt/jogos/scopa/)."
        }
      ]
    },
    {
      "heading": "A distribuição",
      "blocks": [
        {
          "type": "p",
          "text": "Cada jogador recebe **3 cartas** e **4 cartas são colocadas viradas para cima** na mesa. Quando todos jogaram as 3 cartas, são dadas mais 3 para cada um, e assim por diante até o baralho acabar: com dois jogadores são 6 mãos. Se saírem três Reis na mesa no começo, as cartas são embaralhadas de novo."
        }
      ]
    },
    {
      "heading": "Como levar cartas",
      "blocks": [
        {
          "type": "p",
          "text": "Na sua vez você joga uma carta da mão. Há três resultados possíveis."
        },
        {
          "type": "ol",
          "items": [
            "Se houver na mesa uma carta do **mesmo valor**, você é obrigado a levá-la. Se houver duas, você escolhe uma.",
            "Se não houver, você é obrigado a levar **um conjunto de cartas da mesa que somem o valor da sua carta** (você escolhe quais): um 7 pode levar um 3 e um 4, ou um 2 e um 5, ou um Ás e um 6.",
            "Se não der para levar nada, a carta é **deixada na mesa** e fica ali."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "sua mão"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "leva"
              },
              {
                "code": "2b"
              },
              {
                "code": "9d"
              }
            ],
            "note": "Uma carta leva uma carta da mesa do mesmo valor"
          },
          "alt": "Um 7 de espadas na mão leva o 7 de copas que está na mesa.",
          "caption": "Uma carta leva uma carta da mesa de mesmo valor."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "sua mão"
              },
              {
                "code": "3b",
                "ring": "lime",
                "tag": "3"
              },
              {
                "code": "4c",
                "ring": "lime",
                "tag": "+ 4"
              },
              {
                "code": "10d"
              }
            ],
            "note": "3 + 4 = 7: leve as duas com o 7"
          },
          "alt": "Um 7 de espadas leva o 3 de paus e o 4 de copas, que somam 7.",
          "caption": "3 + 4 = 7: leve as duas com o 7."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "sua mão"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "obrigatória"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "Uma carta de mesmo valor é obrigatória: não o 3 + 4"
          },
          "alt": "Com um 7 de espadas na mão e, na mesa, um 7 de copas, um 3 e um 4, é obrigatório levar o 7 de copas.",
          "caption": "Se há uma carta de mesmo valor na mesa, você é obrigado a levar essa, não uma soma."
        }
      ]
    },
    {
      "heading": "Scopa: varrer a mesa",
      "blocks": [
        {
          "type": "p",
          "text": "Se a sua captura **leva todas as cartas da mesa**, isso é uma **scopa** (vassoura, em italiano) e vale **1 ponto**. A scopa não conta com a **última carta de uma distribuição**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "sua mão"
              },
              {
                "code": "3b",
                "ring": "lime"
              },
              {
                "code": "4c",
                "ring": "lime"
              }
            ],
            "note": "Só restam o 3 e o 4: o 7 leva os dois e limpa a mesa. Scopa!"
          },
          "alt": "Um 7 de ouros leva as duas últimas cartas da mesa, um 3 e um 4: uma scopa.",
          "caption": "Uma scopa: não sobra nada na mesa."
        }
      ]
    },
    {
      "heading": "O que pontua numa distribuição",
      "blocks": [
        {
          "type": "p",
          "text": "Quando as últimas cartas são jogadas, quem **levou por último** fica com as cartas que ainda estão na mesa. Depois vem a contagem, e cada um destes itens vale **1 ponto**:"
        },
        {
          "type": "ul",
          "items": [
            "**Mais cartas** (a dupla ou o jogador com mais cartas levadas; em caso de empate, ninguém pontua).",
            "**Mais ouros** (seis ou mais dos dez ouros).",
            "O **7 de ouros** (o settebello, o sete de ouros).",
            "A **melhor primiera**: a melhor carta que você tem de cada naipe, somadas. 7 = 21, 6 = 18, Ás = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 e figuras = 10. Você precisa de uma carta de cada naipe.",
            "Cada **scopa** que você fez."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "21"
              },
              {
                "code": "6d",
                "tag": "18"
              },
              {
                "code": "1d",
                "tag": "16"
              },
              {
                "code": "5d",
                "tag": "15"
              },
              {
                "code": "4d",
                "tag": "14"
              },
              {
                "code": "3d",
                "tag": "13"
              },
              {
                "code": "2d",
                "tag": "12"
              },
              {
                "code": "10d",
                "tag": "10"
              }
            ],
            "note": "Valores da primiera: 7 = 21, 6 = 18, Ás = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figuras = 10"
          },
          "alt": "Os ouros 7, 6, Ás, 5, 4, 3, 2 e Rei com seus valores de primiera 21, 18, 16, 15, 14, 13, 12 e 10.",
          "caption": "Valores da primiera: 7 = 21, 6 = 18, Ás = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figuras = 10."
        }
      ]
    },
    {
      "heading": "Como vencer a partida",
      "blocks": [
        {
          "type": "p",
          "text": "Vocês jogam distribuição após distribuição até alguém chegar a **11 pontos**; se os dois passarem de 11 na mesma distribuição e houver empate, mais uma distribuição decide. No jogo 2 contra 2, a dupla soma as cartas, as scope e os pontos."
        },
        {
          "type": "p",
          "text": "Experimente na [Scopa contra o Hops](/pt/jogos/scopa/) e aperte **Me ensina**, ou leia [como jogar Scopa](/pt/guias/como-jogar-scopa/) e o [guia de estratégia](/pt/guias/como-ganhar-scopa/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quantas cartas tem a Scopa?",
      "40: o baralho italiano com quatro naipes (ouros, copas, espadas, paus), cada um com Ás, 2 a 7, Valete, Cavalo e Rei."
    ],
    [
      "Quanto vale cada carta na Scopa?",
      "O Ás vale 1, os números de 2 a 7 valem o próprio número, e o Valete vale 8, o Cavalo 9 e o Rei 10."
    ],
    [
      "O que quer dizer scopa?",
      "Quer dizer vassoura. Uma scopa é quando você leva todas as cartas da mesa numa só jogada; vale 1 ponto."
    ],
    [
      "O que é o settebello na Scopa?",
      "É o 7 de ouros. Quem o leva marca 1 ponto."
    ],
    [
      "Até quantos pontos se joga a Scopa?",
      "Até 11 pontos no jogo como é jogado no GameLake; alguns grupos jogam até 21."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-strategy"
  ]
};

export default article;
