import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-chinese-checkers",
  slug: "como-jogar-damas-chinesas",
  game: "chinesecheckers",
  title: "Como jogar damas chinesas: regras e preparação",
  seoTitle: "Como jogar damas chinesas: regras | GameLake",
  description:
    "Regras das damas chinesas para 2 a 6 jogadores: a estrela, passos e pulos, pulos em sequência, o triângulo de chegada, os bloqueios e como vencer.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "As damas chinesas são jogadas numa **estrela de seis pontas** por **2, 3, 4 ou 6 jogadores**, cada um com **10 bolinhas** numa ponta da estrela. Na sua vez, você move uma bolinha: ou **um passo** para um buraco vizinho vazio, ou um **pulo** por cima de uma única bolinha (de qualquer cor) até o buraco vazio logo atrás dela, e você pode **encadear pulos** enquanto conseguir. Nada é capturado. Vence quem primeiro **encher o triângulo oposto ao de saída**.",
  sections: [
    {
      heading: "O tabuleiro e a preparação",
      blocks: [
        {
          type: "p",
          text: "O tabuleiro é uma estrela de **121 buracos**: um hexágono no centro com um triângulo de 10 buracos em cada um dos seus seis lados. Cada jogador escolhe uma cor e enche um triângulo com suas **10 bolinhas**. Seu objetivo é o triângulo **bem em frente**.",
        },
        {
          type: "table",
          head: ["Jogadores", "Triângulos de saída"],
          rows: [
            ["2", "Duas pontas opostas"],
            ["3", "Uma ponta sim, outra não, para ninguém começar de frente para outro"],
            ["4", "Dois pares de pontas opostas"],
            ["6", "As seis pontas"],
          ],
          caption: "Com cinco não dá para jogar de forma justa: um dos jogadores não teria ninguém à sua frente.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            tint: [
              { camp: 3, color: 0 },
              { camp: 0, color: 1 },
            ],
          },
          alt: "Um tabuleiro em estrela de seis pontas com dez bolinhas rosa na ponta de baixo e dez verde-limão na ponta de cima. A ponta de chegada de cada jogador está tingida com a sua cor: rosa em cima, verde-limão embaixo.",
          caption: "Uma partida a dois: o rosa sai de baixo e corre para cima; o verde-limão faz o contrário.",
        },
      ],
    },
    {
      heading: "Como se move: passos e pulos",
      blocks: [
        {
          type: "p",
          text: "Os jogadores se revezam, movendo **uma bolinha** por vez. Um movimento é:",
        },
        {
          type: "ul",
          items: [
            "**Um passo:** para qualquer um dos seis buracos ao lado da bolinha, se estiver vazio.",
            "**Um pulo:** por cima de **uma** bolinha vizinha, sua ou de outro jogador, até o buraco vazio logo atrás dela.",
          ],
        },
        {
          type: "p",
          text: "Depois de um pulo, você pode **pular de novo** a partir de onde caiu, em qualquer direção, quantas vezes conseguir. Essas sequências são o coração do jogo: uma boa sequência atravessa meio tabuleiro numa só jogada. Não dá para misturar passos e pulos: um passo encerra a sua vez.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            marbles: ["-3,4:0", "-2,2:1"],
            path: ["-3,5", "-3,3", "-1,1"],
          },
          alt: "O tabuleiro em estrela. Uma bolinha rosa da primeira fileira da ponta de baixo pula por cima de uma bolinha rosa logo à frente e depois por cima de uma verde-limão, caindo dois buracos adiante; uma linha tracejada termina num anel verde-limão.",
          caption: "Dois pulos numa só vez: por cima da sua própria bolinha e depois por cima da de um rival. Nada é capturado: as duas ficam onde estão.",
        },
      ],
    },
    {
      heading: "Nada é capturado",
      blocks: [
        {
          type: "p",
          text: "Ao contrário das damas, as bolinhas puladas **continuam no tabuleiro**. As bolinhas dos outros são só trampolins, e as suas também. Por isso o centro do tabuleiro fica cheio e animado nas partidas com mais jogadores.",
        },
      ],
    },
    {
      heading: "Alcançar o triângulo de chegada",
      blocks: [
        {
          type: "p",
          text: "Quando uma bolinha entra no seu triângulo de chegada, ela pode se mover **dentro** dele, mas não pode mais sair. Vence quem primeiro encher **os 10 buracos** da sua chegada.",
        },
        {
          type: "p",
          text: "**Regra contra bloqueio:** um rival poderia deixar uma bolinha parada no seu triângulo para atrapalhar você. Pela regra moderna mais comum, a que o GameLake usa, você vence assim que **todos os buracos da sua chegada estiverem ocupados** e **pelo menos uma** dessas bolinhas for sua. Então nunca vale a pena acampar no triângulo de outro.",
        },
      ],
    },
    {
      heading: "Jogando no GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "Jogue [damas chinesas](/pt/jogos/damas-chinesas/) contra o sapo Hops no **Fácil, Médio ou Difícil**, com os amigos dele da lagoa nas mesas maiores.",
            "Escolha **Amigos** para passar um só aparelho de mão em mão, ou **Online** e envie um link: 2, 3, 4 ou 6 jogadores.",
            "Toque numa bolinha (ou arraste) e depois num buraco que brilha: um pontinho é um passo, um anel é um pulo.",
            "Travou? **Me ensina** mostra uma boa jogada e diz por quê.",
          ],
        },
        {
          type: "p",
          text: "Para táticas como as escadas e como não deixar bolinhas para trás, leia o nosso [guia de estratégia das damas chinesas](/pt/guias/estrategia-damas-chinesas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas bolinhas cada jogador tem nas damas chinesas?",
      "Dez, que enchem uma ponta da estrela.",
    ],
    [
      "Dá para pular por cima das próprias bolinhas nas damas chinesas?",
      "Sim. Você pode pular por cima de qualquer bolinha sozinha, sua ou de um rival, desde que o buraco logo atrás esteja vazio.",
    ],
    [
      "Dá para pular mais de uma vez nas damas chinesas?",
      "Sim. Depois de um pulo você pode continuar pulando a partir de onde caiu, em qualquer direção, desde que cada pulo seja válido.",
    ],
    [
      "Cinco pessoas podem jogar damas chinesas?",
      "Não de forma justa: um jogador não teria ninguém à sua frente. O jogo é para 2, 3, 4 ou 6.",
    ],
    [
      "E se alguém deixar bolinhas no meu triângulo?",
      "Pela regra moderna, você vence assim que todos os buracos da sua chegada estiverem ocupados e pelo menos uma bolinha ali for sua.",
    ],
    [
      "As damas chinesas são da China?",
      "Não. O jogo foi inventado na Alemanha em 1892 com o nome de Stern-Halma. O nome damas chinesas veio de vendedores americanos do fim dos anos 1920.",
    ],
  ],
  related: ["chinese-checkers-strategy", "how-to-play-checkers", "checkers-rules-jumps-kings", "how-to-play-reversi"],
};

export default article;
