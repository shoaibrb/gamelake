import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "endless-runner-games",
  "slug": "jogos-endless-runner",
  "game": "rooftop",
  "title": "Jogos de correr infinitos (endless runner): o que são e onde jogar grátis",
  "seoTitle": "Jogos de correr infinitos: o que são, onde jogar | GameLake",
  "description": "Jogos de correr infinitos (endless runner): o que são, de onde vêm, seus tipos e quais jogar grátis no navegador, sozinho ou com amigos.",
  "answer": "Um **endless runner** (ou corredor infinito) é um jogo em que seu personagem corre para a frente sozinho e nunca chega a uma linha de chegada: você só vira, pula e desliza para desviar do que vem, e a partida dura até você bater ou ser pego. No GameLake dá para jogar dois de graça no navegador: [Rooftop Scramble](/pt/jogos/rooftop-scramble/), uma corrida de parkour de três faixas para até 8 jogadores, e o [Jogo do Dinossauro](/pt/jogos/jogo-do-dinossauro/), um corredor de um botão só para pular e abaixar.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. O que é um endless runner?",
      "blocks": [
        {
          "type": "p",
          "text": "Num endless runner o personagem corre por você. O percurso não para de vir, quase sempre cada vez mais rápido, e seu trabalho é reagir: trocar de faixa, pular, abaixar ou deslizar para passar por cada obstáculo. Não existe última fase nem linha de chegada. A partida acaba quando você bate, cai ou é pego, e a pontuação é a distância que você percorreu. Por isso esses jogos se aprendem rápido, se jogam com um dedo e são difíceis de largar. Em [Rooftop Scramble](/pt/jogos/rooftop-scramble/) a novidade é que você corre contra outras pessoas, e vence o último que continua correndo."
        },
        {
          "type": "ul",
          "items": [
            "**Corrida automática:** você nunca aperta para andar; só reage.",
            "**Sem chegada:** o percurso continua até você bater ou ser pego.",
            "**Partidas curtas:** duram de segundos a minutos, então sempre dá vontade de mais uma.",
            "**Cada vez mais rápido:** quase todos aceleram quanto mais você dura."
          ]
        }
      ]
    },
    {
      "heading": "2. Os dois tipos principais",
      "blocks": [
        {
          "type": "p",
          "text": "Os endless runners têm duas formas principais. Os **de rolagem lateral** mostram você de lado e só pedem para pular ou abaixar na hora certa. Os **de faixas** mostram você por trás numa pista de três faixas: você desliza para a esquerda e a direita para trocar de faixa, para cima para pular e para baixo para deslizar, e a pista vira nas esquinas. Os de rolagem lateral testam o tempo; os de faixas, a leitura do caminho."
        },
        {
          "type": "diagrams",
          "items": [
            {
              "diagram": {
                "kind": "rooftop",
                "len": 30,
                "things": [
                  {
                    "k": "low",
                    "lane": -1,
                    "d": 12
                  },
                  {
                    "k": "high",
                    "lane": 0,
                    "d": 18
                  },
                  {
                    "k": "block",
                    "lane": 1,
                    "d": 14
                  }
                ],
                "runners": [
                  {
                    "lane": 0,
                    "d": 4,
                    "tone": "you"
                  }
                ],
                "path": [
                  [
                    0,
                    6
                  ],
                  [
                    0,
                    26
                  ]
                ],
                "maxWidth": 300
              },
              "alt": "Um corredor de faixas visto de cima: três faixas com uma barreira listrada, uma barra e caixas, e o corredor na faixa do meio.",
              "caption": "Corredor de faixas (Rooftop Scramble): escolha a faixa e pule ou deslize."
            },
            {
              "diagram": {
                "kind": "dinorun",
                "window": [
                  20,
                  330
                ],
                "obstacles": [
                  {
                    "kind": "reed",
                    "x": 120,
                    "n": 2,
                    "ring": "lime"
                  }
                ],
                "jumps": [
                  {
                    "x": 40,
                    "v": 5.6
                  }
                ],
                "ghosts": [
                  {
                    "x": 40,
                    "h": 0,
                    "pose": "run"
                  },
                  {
                    "x": 90,
                    "h": 67
                  },
                  {
                    "x": 186,
                    "h": 62
                  }
                ],
                "dino": {
                  "x": 135,
                  "h": 87,
                  "pose": "air"
                }
              },
              "alt": "Um corredor de rolagem lateral: o arco do pulo do dinossauro sobre dois juncos, com cópias esmaecidas ao longo do arco.",
              "caption": "Rolagem lateral (Jogo do Dinossauro): acerte um pulo ou abaixe."
            }
          ]
        }
      ]
    },
    {
      "heading": "3. Uma breve história do gênero",
      "blocks": [
        {
          "type": "p",
          "text": "Jogos de corrida com a tela rolando sozinha vêm dos fliperamas dos anos 80, mas o endless runner moderno tomou forma em 2009, quando o jogo de navegador Canabalt mandou um corredor solitário saltar pelos telhados de uma cidade desabando, com um botão só. Os celulares fizeram o gênero explodir: Temple Run (2011) pôs a câmera atrás do corredor e trouxe os deslizes e as esquinas, e Subway Surfers (2012) tornou a pista de três faixas o padrão. Os jogos de navegador mantiveram viva a rolagem lateral, e o dinossauro que aparece quando a internet cai é provavelmente o corredor mais jogado de todos."
        },
        {
          "type": "ul",
          "items": [
            "**Rooftop Scramble** volta aos telhados, com três faixas, curvas nas esquinas e até 8 corredores ao mesmo tempo fugindo de um bando de pombos. [Jogue aqui](/pt/jogos/rooftop-scramble/).",
            "**Jogo do Dinossauro** é o clássico de rolagem lateral com um botão: pule os obstáculos, abaixe do que voa e bata sua melhor distância. [Jogue aqui](/pt/jogos/jogo-do-dinossauro/)."
          ]
        }
      ]
    },
    {
      "heading": "4. Dicas que valem para qualquer endless runner",
      "blocks": [
        {
          "type": "p",
          "text": "Os mesmos hábitos fazem você durar mais em todos eles:"
        },
        {
          "type": "ul",
          "items": [
            "**Olhe à frente, não para o seu corredor.** Decida o que fazer com o próximo obstáculo enquanto ainda passa por este.",
            "**Mexa-se cedo.** Trocar de faixa ou pular um pouco antes quase sempre é mais seguro que um pouco depois.",
            "**Não corra atrás de toda moeda.** Uma moeda numa faixa perigosa não vale a partida.",
            "**Fique no meio quando der.** Da faixa do meio você desvia para os dois lados.",
            "**Guarde os poderes para o aperto.** Um escudo vale mais no trecho difícil do que no primeiro obstáculo fácil."
          ]
        },
        {
          "type": "tip",
          "text": "Em Rooftop Scramble você não precisa liderar: o bando só pega o último, então ficar à frente de um único corredor mantém você na corrida."
        }
      ]
    },
    {
      "heading": "5. Mais jogos infinitos grátis",
      "blocks": [
        {
          "type": "p",
          "text": "Se você gosta de jogos que seguem até você errar, experimente o [Jogo da Cobrinha](/pt/jogos/jogo-da-cobrinha/), em que cada maçã deixa você maior, ou as fases geradas sem fim do [Quebra-Blocos](/pt/jogos/quebra-blocos/) e do [Bubble Shooter](/pt/jogos/bubble-shooter/). Todos são grátis no navegador, no celular ou no computador, sem download."
        }
      ]
    }
  ],
  "faq": [
    [
      "O que é um jogo endless runner?",
      "Um jogo em que seu personagem corre para a frente sozinho e o percurso nunca acaba. Você vira, pula ou desliza para desviar dos obstáculos, e a partida dura até você bater ou ser pego."
    ],
    [
      "Qual foi o primeiro endless runner?",
      "Jogos de corrida com rolagem vêm dos fliperamas dos anos 80, mas Canabalt (2009) costuma ser apontado como o jogo que começou o endless runner moderno."
    ],
    [
      "Dá para jogar endless runner no navegador?",
      "Sim. No GameLake você joga Rooftop Scramble e o Jogo do Dinossauro de graça no navegador do celular ou do computador, sem download e sem conta."
    ],
    [
      "Existe endless runner multijogador?",
      "Sim. Rooftop Scramble é uma corrida endless runner para até 8 pessoas online: todos correm ao mesmo tempo e vence o último que continua à frente do bando de pombos."
    ]
  ],
  "related": [
    "how-to-play-rooftop-scramble",
    "dinosaur-game-high-score-tips",
    "how-to-play-dinosaur-game"
  ]
};

export default article;
