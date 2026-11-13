import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "crazy-eights-rules",
  "slug": "regras-oito-maluco",
  "game": "crazyeights",
  "title": "Regras do Oito maluco: como jogar (e ganhar)",
  "seoTitle": "Regras do Oito maluco: como jogar | GameLake",
  "description": "Regras do Oito maluco: a distribuição, combinar naipe ou número, os oitos coringa, comprar, avisar a última carta, os pontos e as cartas de ação.",
  "published": "2026-11-13",
  "updated": "2026-11-13",
  "answer": "No **Oito maluco** cada jogador recebe 7 cartas (5 quando há mais de dois, em muitas casas). Na sua vez você joga uma carta que **combine com a de cima do monte pelo naipe ou pelo número**. **Os oitos são coringas**: jogue sobre qualquer carta e diga o próximo naipe. Se não puder jogar, **compre uma carta**. Vence quem fica sem cartas primeiro e soma as cartas que sobraram com os outros.",
  "sections": [
    {
      "heading": "1. O que você precisa e a distribuição",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Jogadores:** de 2 a 7, com um baralho comum de 52 cartas (dois baralhos para grupos grandes).",
            "**A distribuição:** 7 cartas para cada um com dois jogadores; com três ou mais é comum dar 5. No GameLake todos recebem 7.",
            "**O início:** o resto do baralho fica virado para baixo como monte de compra, e a carta de cima é virada para começar o monte de descarte. Se for um 8, muita gente põe de volta e vira outra."
          ]
        }
      ]
    },
    {
      "heading": "2. Como é uma vez",
      "blocks": [
        {
          "type": "p",
          "text": "Joga-se em volta da mesa. Na sua vez, ponha **uma** carta no descarte que combine com a de cima **pelo naipe ou pelo número**: sobre um 9♣ vale qualquer carta de paus ou qualquer 9."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "9♣"
              }
            ],
            "columns": [
              {
                "up": [
                  "9♥"
                ]
              },
              {
                "up": [
                  "4♣"
                ]
              },
              {
                "up": [
                  "K♦"
                ]
              },
              {
                "up": [
                  "8♠"
                ]
              },
              {
                "up": [
                  "2♥"
                ]
              }
            ],
            "ring": [
              "c0",
              "c1",
              "c3"
            ],
            "warn": [
              "c2",
              "c4"
            ],
            "note": "Sobre um 9♣: o 9♥, o 4♣ e o 8 coringa"
          },
          "alt": "Uma mão de cinco cartas sob um monte de descarte com o nove de paus. O nove de copas, o quatro de paus e o oito de espadas estão circulados em verde-limão; o rei de ouros e o dois de copas, em laranja.",
          "caption": "O 9♥ combina no número, o 4♣ no naipe e o 8 serve em tudo. O K♦ e o 2♥ não podem ser jogados."
        },
        {
          "type": "ul",
          "items": [
            "**Os oitos são coringas.** Ponha um 8 sobre qualquer carta e diga o naipe seguinte. O próximo precisa seguir esse naipe (ou jogar outro 8).",
            "**Não dá para jogar?** Compre do monte. Na versão do GameLake você compra uma carta; se servir, pode jogar na hora, senão sua vez acaba. (Em algumas casas se compra até sair uma que sirva.)",
            "**O monte acabou?** Embaralhe o descarte, menos a carta de cima, e faça um novo monte."
          ]
        }
      ]
    },
    {
      "heading": "3. Avisar a última carta",
      "blocks": [
        {
          "type": "p",
          "text": "Ao jogar a penúltima carta, avise a mesa: **«Última!»** Se te pegarem sem avisar, você compra de castigo, normalmente duas cartas. No jogo, toque no botão **Última!** antes de jogar."
        }
      ]
    },
    {
      "heading": "4. Vencer e contar pontos",
      "blocks": [
        {
          "type": "p",
          "text": "Vence a mão quem fica sem cartas. Numa partida longa, o vencedor soma as cartas que sobraram com os outros, e ganha quem chegar primeiro a um total combinado (muitas vezes 100 com dois jogadores):"
        },
        {
          "type": "table",
          "head": [
            "Carta",
            "Pontos"
          ],
          "rows": [
            [
              "Cada 8",
              "50"
            ],
            [
              "K, Q, J",
              "10"
            ],
            [
              "Ás",
              "1"
            ],
            [
              "Do 2 ao 10",
              "O número da carta"
            ]
          ],
          "caption": "A contagem mais comum do Oito maluco para as cartas que sobram na mão."
        }
      ]
    },
    {
      "heading": "5. Oito maluco com cartas de ação",
      "blocks": [
        {
          "type": "p",
          "text": "Muita gente joga com poderes extras em alguns números, a mesma ideia dos jogos de cartas coloridas de loja. No GameLake são as regras de **Ação**:"
        },
        {
          "type": "table",
          "head": [
            "Carta",
            "O que faz"
          ],
          "rows": [
            [
              "8",
              "Coringa: muda o naipe"
            ],
            [
              "2",
              "O próximo compra 2, a não ser que responda com outro 2 (aí o seguinte compra 4, e assim por diante)"
            ],
            [
              "Q",
              "Pula: o próximo perde a vez"
            ],
            [
              "A",
              "Inverte o sentido"
            ]
          ],
          "caption": "As regras de Ação do Oito maluco do GameLake."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "2♣"
              }
            ],
            "columns": [
              {
                "up": [
                  "2♥"
                ]
              },
              {
                "up": [
                  "7♣"
                ]
              },
              {
                "up": [
                  "Q♣"
                ]
              }
            ],
            "ring": [
              "c0"
            ],
            "arrows": [
              [
                "c0",
                "t1"
              ]
            ],
            "note": "Responda ao 2♣ com o seu 2♥"
          },
          "alt": "Um dois de paus no descarte e uma mão de três cartas. Uma seta vai do dois de copas, circulado em verde-limão, até o monte.",
          "caption": "Alguém jogou um 2: responda com o seu 2 e a punição cresce e passa adiante."
        },
        {
          "type": "p",
          "text": "Parentes próximos são o **Mau Mau** alemão e o **Makao** polonês: dá para escolher essas regras embaixo da mesa no [Oito maluco](/pt/jogos/oito-maluco/)."
        }
      ]
    },
    {
      "heading": "6. Dicas para ganhar no Oito maluco",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Guarde o seu 8.** É a sua saída quando nada serve e a última carta perfeita. Não gaste cedo só porque pode.",
            "**Mude para o seu naipe mais longo.** Depois de um 8, peça o naipe de que você tem mais cartas.",
            "**Repare em quem compra.** Quem compra sobre paus provavelmente não tem paus: mude para paus quando for a vez dele.",
            "**Livre-se primeiro das cartas altas.** Se outro sair, figuras e 8 são o que mais custa.",
            "**Guarde um 2 nas regras de Ação.** Ele transforma o +2 que chega em problema do próximo."
          ]
        },
        {
          "type": "p",
          "text": "Treine contra o Hops: [jogue Oito maluco](/pt/jogos/oito-maluco/) grátis no Fácil, Médio ou Difícil, aperte **Me ensina** para receber dicas em cada jogada ou chame até três amigos online."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quantas cartas se dá no Oito maluco?",
      "Sete para cada um com dois jogadores. Com três ou mais, muita gente dá cinco; o GameLake dá sete para os quatro jogadores."
    ],
    [
      "Pode jogar um 8 sobre outro 8?",
      "Sim. O 8 é coringa e vai sobre qualquer carta, até sobre outro 8, e você escolhe o naipe de novo."
    ],
    [
      "E se eu não puder jogar no Oito maluco?",
      "Você compra uma carta. Na versão do GameLake você compra uma e pode jogá-la se servir; em algumas casas se compra até poder jogar."
    ],
    [
      "Pode terminar com um 8?",
      "Sim. A sua última carta pode ser qualquer uma que possa ser jogada, inclusive um 8."
    ],
    [
      "Oito maluco é igual ao Uno?",
      "O Uno é um jogo de marca baseado no Oito maluco, com cartas especiais próprias. O Oito maluco usa um baralho comum; as regras de Ação acrescentam compra dois, pular e inverter no mesmo espírito."
    ],
    [
      "Como ganhar no Oito maluco?",
      "Sendo o primeiro a jogar todas as cartas. Guarde o 8 para o fim, mude para o seu naipe mais longo e solte cedo as cartas altas."
    ]
  ],
  "related": [
    "mau-mau-rules",
    "makao-rules",
    "hearts-strategy"
  ]
};

export default article;
