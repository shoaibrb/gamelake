import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-rooftop-scramble",
  "slug": "como-jogar-rooftop-scramble",
  "game": "rooftop",
  "title": "Como jogar Rooftop Scramble: controles e movimentos do jogo de parkour",
  "seoTitle": "Como jogar Rooftop Scramble: controles | GameLake",
  "description": "Como jogar Rooftop Scramble, um jogo de parkour grátis: troque de faixa, pule, deslize, vire nas esquinas, atravesse vãos e use poderes. Com imagens.",
  "answer": "Para jogar [Rooftop Scramble](/pt/jogos/rooftop-scramble/), **deslize para a esquerda ou para a direita para trocar de faixa, para cima para pular e para baixo para deslizar** (setas ou WASD no computador). Todo telhado termina numa esquina: **deslize para o lado da curva ao chegar perto**. Pule barreiras e vãos, deslize por baixo de barras e varais, desvie das caixas e fique à frente do bando de pombos. Vence o último que continuar correndo.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. O básico: três faixas e um bando atrás de você",
      "blocks": [
        {
          "type": "p",
          "text": "[Rooftop Scramble](/pt/jogos/rooftop-scramble/) é um jogo de parkour e um corredor infinito ao mesmo tempo: até 8 corredores disputam os telhados da cidade e não existe linha de chegada. Um bando de pombos persegue os últimos e acelera com o passar da rodada; quem ele alcança está fora. Vence o último corredor (ou, nas Duplas, o último time) que continuar correndo."
        },
        {
          "type": "ul",
          "items": [
            "**Três faixas.** Cada telhado tem faixa da esquerda, do meio e da direita. Quase todo obstáculo fecha uma ou duas, então sempre tem passagem.",
            "**Esquinas.** Todo telhado termina numa esquina para a esquerda ou para a direita. Você precisa virar ali ou bate na parede.",
            "**Moedas e caixas.** As moedas compram moletons, tênis e rastros em Visual. Uma caixa amarela dá um poder."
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
                "label": "Você"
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
                "text": "Pule a barreira"
              },
              {
                "lane": 1,
                "d": 9.5,
                "text": "Desvie das caixas"
              },
              {
                "lane": 0,
                "d": 22,
                "text": "Deslize sob a barra"
              },
              {
                "lane": 0,
                "d": 35,
                "text": "Caixa de poder"
              }
            ]
          },
          "alt": "Um telhado visto de cima com três faixas: uma barreira listrada na faixa da esquerda, caixas na da direita, uma barra na do meio, moedas à direita e uma caixa de poder no meio. Seu corredor está embaixo, na faixa do meio.",
          "caption": "Leia o telhado à frente: pule a barreira listrada, desvie das caixas e deslize por baixo da barra amarela."
        }
      ]
    },
    {
      "heading": "2. Controles: pular, deslizar ou trocar de faixa",
      "blocks": [
        {
          "type": "p",
          "text": "No celular você joga deslizando: esquerda e direita trocam de faixa, para cima pula, para baixo desliza (e puxa você para baixo rápido se estiver no ar). No computador use ← → ou A D para se mover, ↑, W ou Espaço para pular, e ↓, S ou Shift para deslizar. Cada obstáculo pede um desses movimentos:"
        },
        {
          "type": "table",
          "head": [
            "O que tem no telhado",
            "O que fazer"
          ],
          "rows": [
            [
              "Barreira listrada (baixa)",
              "Pular"
            ],
            [
              "Barra amarela, varal ou o outdoor giratório",
              "Deslizar por baixo"
            ],
            [
              "Caixas, aparelhos de ar ou uma pilha de barris",
              "Trocar de faixa (o pulo normal é baixo demais; só o Pulo duplo passa)"
            ],
            [
              "Barril rolando ou o braço de uma turbina",
              "Pular ou ir para outra faixa"
            ],
            [
              "Vão entre telhados",
              "Pular, ou usar a tábua ou a tirolesa (abaixo)"
            ],
            [
              "Alçapão ou saída de vapor",
              "Pular por cima (o vapor sai no ritmo, então dá para esperar uma brecha)"
            ],
            [
              "Claraboia de vidro",
              "Deslize por cima para ganhar velocidade; correndo nela, você escorrega"
            ]
          ]
        },
        {
          "type": "tip",
          "text": "Apertou pular um pouco cedo? O jogo guarda o toque por um instante e pula assim que você aterrissa, então dois toques rápidos funcionam numa fila de barreiras."
        }
      ]
    },
    {
      "heading": "3. Virando nas esquinas",
      "blocks": [
        {
          "type": "p",
          "text": "Todo telhado termina numa esquina quadrada, com o próximo telhado indo para a esquerda ou para a direita. Deslize (ou aperte) para o lado da curva ao chegar perto. Quando a curva conta, a seta na tela fica verde com um ✓. Deslizando bem na esquina, você vira na hora; antes disso, a curva espera a esquina. Você sai da esquina na mesma faixa em que entrou: esquerda continua esquerda, meio continua meio, direita continua direita."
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
                "label": "Você"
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
                "text": "Deslize para a direita aqui"
              },
              {
                "lane": 0,
                "d": 9,
                "text": "Ainda dá para trocar de faixa"
              }
            ]
          },
          "alt": "Um telhado que termina numa esquina para a direita. Os últimos 18 metros antes da esquina estão sombreados. Seu corredor está na faixa da esquerda e uma linha tracejada sobe até a esquina e vira à direita, seguindo na faixa da esquerda do próximo telhado.",
          "caption": "Deslize para o lado da curva em qualquer ponto da área sombreada. Você mantém sua faixa na esquina."
        },
        {
          "type": "ul",
          "items": [
            "**Ainda dá para trocar de faixa na chegada.** Deslizar para o lado da curva move você uma faixa para lá e já conta como curva. Na faixa do lado da curva, conta só como curva.",
            "**Perdeu a curva?** Você bate na parede no fim da esquina, cai e levanta virado para o lado certo, mas perde tempo e o bando chega mais perto."
          ]
        }
      ]
    },
    {
      "heading": "4. Vãos, tábuas, tirolesas e canos",
      "blocks": [
        {
          "type": "p",
          "text": "Os telhados são separados por vãos que você pula. Alguns têm uma **tábua** em uma faixa: passe por cima, sem pular. Os vãos largos têm **tirolesas** sobre as duas faixas de fora: entre numa delas e atravesse rápido; a do meio não tem cabo, então você cai. Quando o telhado do outro lado é mais alto, corra para a parede que você agarra o cano e escala. Caiu num vão? Você sobe de novo logo depois dele, mais devagar."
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
                "text": "Pule o vão"
              },
              {
                "lane": 1,
                "d": 20,
                "text": "Tábua: é só correr"
              },
              {
                "lane": 0,
                "d": 37,
                "text": "Tirolesas nas faixas de fora"
              }
            ]
          },
          "alt": "Dois vãos num telhado. O primeiro tem uma tábua na faixa da direita e seu corredor pulando pelo meio. O segundo, mais largo, tem tirolesas sobre as faixas da esquerda e da direita.",
          "caption": "Pule os vãos ou use a tábua. Nos largos, escolha uma faixa de fora para a tirolesa."
        }
      ]
    },
    {
      "heading": "5. Poderes, empurrões e jogar com amigos",
      "blocks": [
        {
          "type": "p",
          "text": "Passe por uma caixa amarela para pegar um poder. Aperte E (ou toque no botão) para usar, ou R para dar a outra pessoa."
        },
        {
          "type": "ul",
          "items": [
            "**Turbo, Escudo de bolha, Pulo duplo:** um arranque, um escudo que leva um golpe por você e um segundo pulo no ar que passa por onde os outros não passam.",
            "**Granada grudenta, Pista de gelo:** soltas atrás de você para derrubar quem vem depois.",
            "**Saco de pão, Balão de água:** jogados em alguém à frente. Um anel vermelho mostra onde vai cair, então o alvo pode trocar de faixa.",
            "**Empurrar (Q):** desequilibra o corredor ao seu lado ou logo à frente. Se ele apertar Q a tempo, contra-ataca e quem cai é você."
          ]
        },
        {
          "type": "p",
          "text": "Para correr com amigos, toque em **Jogar com amigos** e compartilhe o convite. Cada um toca numa vaga (nas Duplas, vagas lado a lado são um time) e o anfitrião começa a corrida; o Hops corre nas vagas livres. Pronto? [Jogue Rooftop Scramble](/pt/jogos/rooftop-scramble/) ou leia as [dicas de corrida de parkour](/pt/guias/dicas-corrida-de-parkour/) para começar a vencer."
        }
      ]
    }
  ],
  "faq": [
    [
      "Como virar em Rooftop Scramble?",
      "Deslize (ou aperte a seta) para o lado da curva ao chegar numa esquina. A seta fica verde quando a curva conta, e você sai na mesma faixa em que entrou."
    ],
    [
      "Como passar por caixas e barris?",
      "Não dá para pular: o pulo normal é baixo demais. Troque de faixa ou use o poder Pulo duplo, cujo segundo pulo vai alto o bastante."
    ],
    [
      "O que acontece se eu cair num vão?",
      "Você sobe de novo logo depois do vão, mas perde tempo e o bando chega mais perto. Com o Escudo de bolha, você quica para fora."
    ],
    [
      "Dá para jogar Rooftop Scramble no teclado?",
      "Sim. Use ← → ou A D para se mover e virar, ↑, W ou Espaço para pular, ↓, S ou Shift para deslizar, Q para empurrar, E para usar um poder e R para dá-lo."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "dinosaur-game-high-score-tips",
    "how-to-drift"
  ]
};

export default article;
