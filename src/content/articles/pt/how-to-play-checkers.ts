import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-checkers",
  slug: "como-jogar-damas",
  game: "checkers",
  title: "Como jogar damas: regras, montagem e dama",
  seoTitle: "Como jogar damas: regras e montagem | GameLake",
  description:
    "Aprenda damas em 5 minutos: como montar o tabuleiro com 12 peças cada, como as peças andam e capturam, como funciona a dama e como vencer. Com diagramas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "O jogo de damas é jogado num tabuleiro 8×8 por dois jogadores com **12 peças cada**, colocadas nas casas escuras das três fileiras mais próximas de cada um. As pedras andam **uma casa na diagonal para a frente**, e você captura **pulando por cima** de uma peça adversária até a casa vazia logo atrás dela. Se dá para capturar, é obrigatório. Chegou ao outro lado, a pedra vira **dama** e passa a andar para trás também. Você vence quando o adversário fica sem peças ou sem lances.",
  sections: [
    {
      heading: "Do que você precisa",
      blocks: [
        {
          type: "p",
          text: "O jogo de damas usa o mesmo tabuleiro do xadrez: 64 casas em 8 fileiras de 8, alternando escuras e claras. Só as **32 casas escuras** são usadas. Cada jogador tem 12 peças redondas e achatadas da sua cor, então são **24 peças** no total. Os jogos de tabuleiro costumam ter peças brancas e pretas (ou vermelhas e pretas); no GameLake você joga com as peças turquesa e o Hops com as cor de marfim, e as peças ficam nas casas escuras cor de ameixa.",
        },
        {
          type: "p",
          text: "Uma peça comum se chama **pedra** (ou peão). Uma pedra que chega ao outro lado vira **dama**. Este guia usa as regras clássicas 8×8 (damas inglesas, ou americanas). As damas brasileiras mais jogadas por aqui têm algumas diferenças, como a dama que anda várias casas, e elas aparecem no fim do guia de regras.",
        },
      ],
    },
    {
      heading: "Como montar o tabuleiro de damas",
      blocks: [
        {
          type: "ol",
          items: [
            "**Vire o tabuleiro do jeito certo.** Cada jogador deve ter uma **casa escura no canto inferior esquerdo** (e uma casa clara no canto inferior direito).",
            "**Coloque as suas 12 peças** nas casas escuras das três fileiras mais próximas de você: 4 peças por fileira.",
            "**O adversário faz o mesmo** do lado dele.",
            "**Deixe vazias as duas fileiras do meio.** É ali que acontecem os primeiros lances.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w.w.w.w",
              "w.w.w.w.",
              ".w.w.w.w",
              "........",
              "........",
              "g.g.g.g.",
              ".g.g.g.g",
              "g.g.g.g.",
            ],
            sides: true,
          },
          alt: "Um tabuleiro de damas no início da partida. Doze peças marfim ocupam as casas escuras das três fileiras de cima e doze peças turquesa ocupam as casas escuras das três fileiras de baixo. As duas fileiras do meio estão vazias, e a casa do canto inferior esquerdo é escura.",
          caption:
            "A posição inicial: 12 peças de cada lado nas casas escuras, duas fileiras vazias no meio e uma casa escura no canto inferior esquerdo de cada jogador.",
        },
        {
          type: "tip",
          text: "Conferência rápida: se a casa do canto à sua direita for escura, o tabuleiro está virado errado. Para lembrar: \"casa clara à direita\".",
        },
        {
          type: "h3",
          text: "Quem começa?",
        },
        {
          type: "p",
          text: "Nas regras oficiais americanas, quem joga com as **peças mais escuras começa**. Nas partidas em família, muita gente simplesmente escolhe uma cor ou tira no cara ou coroa e depois vai alternando. No GameLake, o turquesa sempre começa, e contra um amigo você pode pedir revanche quantas vezes quiser.",
        },
      ],
    },
    {
      heading: "Como as peças andam",
      blocks: [
        {
          type: "p",
          text: "Os jogadores se alternam, movendo uma peça por vez. Uma pedra anda **uma casa na diagonal para a frente**, para uma casa escura vazia. Ela não anda reto para a frente, nem para o lado, nem (até virar dama) para trás, e não pode parar em cima de outra peça.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "...w....",
                  "........",
                  "........",
                  "..g.....",
                  "........",
                  "........",
                ],
                highlight: ["5,2"],
                dots: ["4,1", "4,3"],
              },
              alt: "Uma pedra turquesa com dois pontos verde-limão nas duas casas escuras na diagonal à frente dela.",
              caption:
                "Uma pedra tem no máximo dois lances: uma casa na diagonal para a frente, à esquerda ou à direita.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...w....",
                  "..g.....",
                  "........",
                  "........",
                ],
                paths: [["5,2", "3,4"]],
                captures: ["4,3"],
              },
              alt: "Uma pedra turquesa pula na diagonal por cima de uma peça marfim que está logo à frente dela e para na casa vazia depois. A peça marfim está circulada em laranja.",
              caption:
                "Uma captura: pule por cima da peça adversária até a casa vazia logo atrás dela. A peça pulada sai do tabuleiro.",
            },
          ],
        },
      ],
    },
    {
      heading: "Como capturar (pulando)",
      blocks: [
        {
          type: "p",
          text: "Se uma peça adversária está na diagonal ao lado da sua e a casa **logo atrás dela** está vazia, você pode pular por cima dela e tirá-la do tabuleiro. Três regras fazem do jogo de damas o que ele é:",
        },
        {
          type: "ul",
          items: [
            "**A captura é obrigatória.** Se você pode capturar, precisa capturar, mesmo que seja uma armadilha. Se houver várias capturas, você escolhe qual.",
            "**Continue pulando enquanto der.** Se a peça que acabou de pular puder pular de novo a partir da nova casa, ela é obrigada a continuar. É a captura dupla (ou tripla, ou mais).",
            "**Pedras só capturam para a frente.** Só a dama pode capturar para trás.",
          ],
        },
        {
          type: "p",
          text: "Essas regras são as que mais surpreendem quem está começando, então explicamos cada uma com diagramas em [regras do jogo de damas: capturas, dama e andar para trás](/pt/guias/regras-do-jogo-de-damas/).",
        },
      ],
    },
    {
      heading: "A dama",
      blocks: [
        {
          type: "p",
          text: "Quando uma das suas pedras chega à fileira do outro lado do tabuleiro, ela é **coroada**: num jogo de verdade o adversário coloca em cima dela uma das suas peças capturadas, e no GameLake ela ganha uma coroinha dourada. Ser coroada encerra aquele lance, mesmo que a peça tenha chegado no meio de uma sequência de capturas.",
        },
        {
          type: "p",
          text: "A dama anda e captura **na diagonal para a frente ou para trás**, mas ainda uma casa de cada vez (nas damas americanas, a dama não desliza pelo tabuleiro como um bispo do xadrez). Essa liberdade faz a dama valer muito mais do que uma pedra.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "..g.....",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["1,2", "0,1"]],
              },
              alt: "Uma pedra turquesa a uma fileira do outro lado anda na diagonal até a fileira de cima.",
              caption: "Chegou à última fileira, a sua pedra é coroada dama.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...G....",
                  "........",
                  "........",
                  "........",
                ],
                dots: ["3,2", "3,4", "5,2", "5,4"],
              },
              alt: "Uma dama turquesa no meio do tabuleiro, com pontos verde-limão nas quatro casas diagonais em volta dela.",
              caption:
                "A dama anda uma casa em qualquer uma das quatro diagonais.",
            },
          ],
        },
      ],
    },
    {
      heading: "Como vencer (e quando dá empate)",
      blocks: [
        {
          type: "p",
          text: "Você vence quando o adversário **não consegue fazer nenhum lance** na vez dele. Isso acontece ou porque você capturou todas as peças dele, ou porque todas as peças que sobraram estão bloqueadas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "......w.",
              ".....g.g",
              "....g...",
              "........",
              "........",
              ".g......",
              "........",
            ],
            highlight: ["1,6"],
          },
          alt: "O marfim tem só uma pedra, perto do canto superior direito. As duas casas à frente dela têm peças turquesa, e a casa para onde ela pularia também está ocupada, então ela não pode se mexer.",
          caption:
            "Vez do marfim, mas a última pedra está bloqueada: as duas casas da frente estão ocupadas e ela também não pode capturar. O turquesa vence.",
        },
        {
          type: "p",
          text: "A partida também pode terminar **empatada**: se os dois jogadores concordarem, ou se nenhum lado conseguir avançar. As regras de torneio limitam quanto tempo uma partida pode seguir sem capturas. No GameLake, 40 lances de cada lado sem captura e sem nenhuma pedra andar, ou a mesma posição repetida três vezes, terminam a partida em empate.",
        },
      ],
    },
    {
      heading: "Damas para iniciantes e crianças: as regras em seis linhas",
      blocks: [
        {
          type: "ol",
          items: [
            "12 peças para cada um, nas casas escuras das suas três primeiras fileiras.",
            "Ande uma casa na diagonal para a frente, para uma casa vazia.",
            "Pule por cima de uma peça adversária para capturá-la, e continue pulando se puder.",
            "Se dá para capturar, você tem que capturar.",
            "Chegue ao outro lado para fazer uma dama, que anda para trás também.",
            "Capture todas as peças do adversário, ou deixe-as travadas, para vencer.",
          ],
        },
        {
          type: "p",
          text: "O jeito mais rápido de aprender é jogar algumas partidas. No GameLake, o nível **Fácil** do Hops erra de propósito, o jogo mostra todos os lances válidos quando você pega uma peça, as peças que precisam capturar ganham um anel laranja tracejado e o **Me ensina** destaca um bom lance e explica o porquê em palavras simples. Quando estiver pronto para começar a ganhar, leia [como ganhar no jogo de damas](/pt/guias/como-ganhar-no-jogo-de-damas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas peças tem o jogo de damas?",
      "24 no total: 12 para cada jogador. Elas começam nas casas escuras das três fileiras mais próximas de cada um.",
    ],
    [
      "Como se monta o tabuleiro de damas?",
      "Vire o tabuleiro de modo que cada jogador tenha uma casa escura no canto inferior esquerdo. Coloque as suas 12 peças nas casas escuras das suas três primeiras fileiras e deixe vazias as duas fileiras do meio.",
    ],
    [
      "Qual cor começa no jogo de damas?",
      "Nas regras oficiais, as peças mais escuras (normalmente as pretas) começam. Nas partidas informais, muita gente simplesmente combina ou tira no cara ou coroa. No GameLake, o turquesa começa.",
    ],
    [
      "As peças de damas podem andar para trás?",
      "Só a dama. Uma peça comum (pedra) só anda e captura na diagonal para a frente. Depois de coroada, ela vai para os dois lados.",
    ],
    [
      "O que acontece quando uma pedra chega ao outro lado?",
      "Ela é coroada dama e o lance termina ali. A dama anda e captura na diagonal para a frente e para trás.",
    ],
    [
      "As damas americanas são iguais às damas brasileiras?",
      "Quase. As duas usam o tabuleiro 8×8 com 12 peças de cada lado, mas este guia segue as regras americanas (damas inglesas): a pedra só captura para a frente e a dama anda uma casa por vez. Nas damas brasileiras a pedra também captura para trás e a dama anda várias casas.",
    ],
  ],
  related: [
    "checkers-rules-jumps-kings",
    "how-to-win-checkers",
    "how-to-play-ludo",
    "how-to-play-dominoes",
  ],
};

export default article;
