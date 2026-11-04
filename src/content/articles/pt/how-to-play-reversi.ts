import type { TranslatedArticle } from "../types";

const before = [
  "........",
  "........",
  "..GGG...",
  "...PP...",
  "..PPPG..",
  "...GP...",
  "....P...",
  "........",
];

const after = [
  "........",
  "........",
  "..GGG...",
  "...GP...",
  "..PPGG..",
  "...GGG..",
  "....P...",
  "........",
];

const pass = [
  "..PPP...",
  ".G.P....",
  "..GG....",
  "...GG...",
  "...GG...",
  "....G...",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-play-reversi",
  slug: "como-jogar-reversi",
  game: "reversi",
  title: "Como jogar Reversi: regras para iniciantes",
  seoTitle: "Como jogar Reversi: regras para iniciantes | GameLake",
  description:
    "As regras do Reversi sem complicação: as quatro peças iniciais, como cercar e virar, passar a vez, como a partida acaba e como contar o vencedor.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "O Reversi é jogado num tabuleiro 8×8 que começa com **quatro peças no meio**, duas de cada cor. Os jogadores se revezam colocando uma peça de modo que ela **cerque uma linha reta** de peças do adversário entre a peça nova e outra sua; todas as peças cercadas viram para a sua cor. Se não der para cercar nada, você passa a vez. Quando nenhum dos dois pode jogar, vence quem tiver **mais peças**.",
  sections: [
    {
      heading: "O tabuleiro e o começo",
      blocks: [
        {
          type: "p",
          text: "Você precisa de um tabuleiro 8×8 (64 casas) e 64 peças com uma cor diferente de cada lado. As colunas têm letras de a até h e as linhas números de 1 a 8, então cada casa tem um nome, como d3.",
        },
        {
          type: "p",
          text: "A partida começa com quatro peças nas quatro casas do centro, dispostas na diagonal: as duas peças de cada jogador só se tocam pela ponta. A cor mais escura começa. No [Reversi do GameLake](/pt/jogos/reversi/) você joga com as vitórias-régias verdes e começa, e o sapo Hops joga com as flores de lótus cor-de-rosa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "A posição inicial do Reversi: peças cor-de-rosa em d4 e e5, peças verdes em e4 e d5. Pontos marcam as quatro primeiras jogadas válidas do verde: d3, c4, f5 e e6.",
          caption:
            "A posição inicial. As quatro primeiras jogadas possíveis do verde estão marcadas com pontos, e cada uma vira uma peça cor-de-rosa.",
        },
      ],
    },
    {
      heading: "Como funciona uma jogada",
      blocks: [
        {
          type: "p",
          text: "Na sua vez, coloque uma peça numa casa vazia. A jogada só vale se **cercar** pelo menos uma peça do adversário:",
        },
        {
          type: "ul",
          items: [
            "Olhe nas oito direções a partir da peça nova: esquerda, direita, cima, baixo e as quatro diagonais.",
            "Uma linha está cercada quando uma ou mais peças do adversário ficam numa fileira contínua entre a sua peça nova e outra peça sua.",
            "Sem buracos: uma casa vazia no meio quebra a linha.",
          ],
        },
        {
          type: "p",
          text: "Todas as peças cercadas viram para a sua cor, **em todas as direções ao mesmo tempo**. Você não pode escolher virar só algumas.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "reversi",
                rows: before,
                dots: ["b4", "f4", "b5", "b6", "d7", "e8", "f8"],
                good: ["f6"],
              },
              alt: "Uma posição de meio de partida no Reversi, vez do verde. Pontos marcam as jogadas válidas do verde; f6 está marcada em verde-limão.",
              caption:
                "Vez do verde. Os pontos são todas as jogadas válidas; vamos jogar em f6 (marcada).",
            },
            {
              diagram: {
                kind: "reversi",
                rows: after,
                flips: ["d4", "e5", "e6"],
              },
              alt: "A mesma posição depois que o verde joga em f6. Três peças que acabaram de virar verdes estão contornadas: d4 e e5 na diagonal, e e6 ao lado da peça nova.",
              caption:
                "f6 cerca duas linhas: e5 e d4 na diagonal até c3, e e6 na linha até d6. As três viram.",
            },
          ],
        },
        {
          type: "p",
          text: "As viradas não se encadeiam. Só contam as linhas que saem da peça que você acabou de colocar, então uma peça que vira não passa a cercar mais nada, mesmo que agora ela feche uma linha própria.",
        },
      ],
    },
    {
      heading: "Quando não dá para jogar: passar a vez",
      blocks: [
        {
          type: "p",
          text: "Se nenhuma casa vazia deixa você cercar uma peça, você **passa a vez** e o adversário joga de novo. Passar não é uma escolha: se você tem uma jogada válida, precisa jogar. No GameLake os pontos mostram as suas jogadas válidas, e se não houver nenhuma o jogo passa a vez por você.",
        },
        {
          type: "diagram",
          diagram: { kind: "reversi", rows: pass, dots: ["a3", "b4", "d6"] },
          alt: "Uma posição de Reversi com oito peças verdes e quatro peças cor-de-rosa. Pontos marcam três casas, a3, b4 e d6, que são as jogadas válidas do rosa.",
          caption:
            "O verde tem o dobro de peças, mas nenhuma jogada válida, porque nenhuma casa vazia cerca uma peça cor-de-rosa. O verde passa, e o rosa joga numa das casas com ponto.",
        },
        {
          type: "p",
          text: "Essa posição já é uma boa lição: ter mais peças não quer dizer que você está ganhando. O que conta é ter **jogadas**. O nosso [guia de estratégia de Reversi](/pt/guias/como-ganhar-no-reversi/) é todo construído em cima dessa ideia.",
        },
      ],
    },
    {
      heading: "Como a partida acaba e quem vence",
      blocks: [
        {
          type: "p",
          text: "A partida acaba quando **nenhum dos dois jogadores pode jogar**. Normalmente isso acontece porque as 64 casas estão cheias, mas pode acontecer antes, por exemplo quando um jogador fica sem nenhuma peça (uma varrida).",
        },
        {
          type: "p",
          text: "Conte as peças de cada cor. Vence quem tiver mais, e 32 a 32 é empate. Em torneios, as casas vazias que sobram no fim são somadas à contagem do vencedor. O GameLake simplesmente conta as peças no tabuleiro.",
        },
      ],
    },
    {
      heading: "As regras em resumo",
      blocks: [
        {
          type: "table",
          head: ["Regra", "O que significa"],
          rows: [
            [
              "Começo",
              "Quatro peças no centro, dispostas na diagonal. A cor mais escura (o verde, no GameLake) começa.",
            ],
            [
              "Jogada válida",
              "Precisa cercar pelo menos uma linha reta de peças do adversário.",
            ],
            [
              "Virar",
              "Todas as peças cercadas, em todas as direções, viram. Sem escolher e sem reação em cadeia.",
            ],
            [
              "Passar a vez",
              "Só quando você não tem jogada válida. Aí o adversário joga de novo.",
            ],
            ["Fim", "Quando nenhum dos dois pode jogar, normalmente com o tabuleiro cheio."],
            ["Vencedor", "Quem tiver mais peças. Contagem igual é empate."],
          ],
        },
      ],
    },
    {
      heading: "O Reversi ontem e hoje",
      blocks: [
        {
          type: "p",
          text: "O Reversi vem da Inglaterra vitoriana, onde dois homens, Lewis Waterman e John W. Mollett, disseram ter inventado o jogo na década de 1880. Nas primeiras versões o tabuleiro começava vazio e os próprios jogadores colocavam as primeiras peças nas quatro casas do centro. O começo fixo na diagonal usado hoje vem da versão lançada no Japão nos anos 1970 com o nome comercial Othello. As regras do GameLake são as regras modernas padrão.",
        },
      ],
    },
    {
      heading: "Jogando Reversi no GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Toque num ponto** para colocar a sua vitória-régia. Os pontos sempre mostram todas as jogadas válidas.",
            "**Fácil, Médio ou Difícil.** O Fácil erra bastante e costuma entregar cantos, o Médio pensa duas jogadas à frente, e o Difícil pensa cinco e joga as últimas dez casas com perfeição.",
            "**2 jogadores.** Passe o aparelho a cada vez para jogar com um amigo.",
            "**Me ensina.** Toque para receber uma dica: o Hops marca uma boa jogada e explica por quê em palavras simples.",
          ],
        },
      ],
    },
    {
      heading: "Três dicas para as primeiras partidas",
      blocks: [
        {
          type: "ol",
          items: [
            "**Pegue os cantos.** Uma peça no canto nunca pode ser virada de volta.",
            "**Fique longe das casas vizinhas a um canto vazio**, principalmente a da diagonal. Elas costumam entregar o canto ao adversário.",
            "**Não vire o máximo que puder.** Viradas grandes no começo normalmente dão mais jogadas ao adversário. Em vez disso, deixe-o com poucas escolhas.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Como se joga Reversi?",
      "Comece com quatro peças no centro. Revezem colocando uma peça que cerque uma linha reta de peças do adversário contra uma peça sua; as peças cercadas viram para a sua cor. Quando nenhum dos dois puder jogar, vence quem tiver mais peças.",
    ],
    [
      "Quem começa no Reversi?",
      "A cor mais escura, tradicionalmente o preto. No GameLake começam as vitórias-régias verdes.",
    ],
    [
      "Dá para passar a vez no Reversi?",
      "Só quando você não tem jogada válida. Se alguma jogada cerca uma peça, você precisa jogar.",
    ],
    [
      "Precisa virar todas as peças cercadas?",
      "Precisa. Todas as peças cercadas, em todas as direções, viram. Não dá para escolher.",
    ],
    [
      "O que acontece se nenhum dos dois puder jogar?",
      "A partida acaba, mesmo que sobrem casas vazias. Contem as peças; vence quem tiver mais.",
    ],
    [
      "O Reversi sempre começou com quatro peças no meio?",
      "Não. Nas primeiras versões o tabuleiro começava vazio e os jogadores colocavam as primeiras peças nas quatro casas do centro. O começo fixo na diagonal veio depois e hoje é o padrão, inclusive no GameLake.",
    ],
  ],
  related: [
    "how-to-win-at-reversi",
    "how-to-play-four-in-a-row",
    "tic-tac-toe-strategy",
  ],
};

export default article;
