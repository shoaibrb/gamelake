import type { TranslatedArticle } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: TranslatedArticle = {
  source: "how-chess-pieces-move",
  slug: "movimento-das-pecas-de-xadrez",
  game: "chess",
  title: "Movimento das peças de xadrez: guia para iniciantes",
  seoTitle: "Movimento das peças de xadrez: cada peça | GameLake",
  description:
    "Como o rei, a dama, a torre, o bispo, o cavalo e o peão se movem e capturam, com um diagrama para cada peça, quantas peças existem e quanto valem.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Cada peça de xadrez se move do seu jeito. A **torre** anda em linha reta, o **bispo** na diagonal, a **dama** em qualquer linha reta ou diagonal e o **rei** uma casa em qualquer direção. O **cavalo** pula em L por cima das outras peças, e o **peão** anda uma casa para a frente (duas no primeiro lance), mas captura na diagonal.",
  sections: [
    {
      heading: "O básico que vale para todas as peças",
      blocks: [
        {
          type: "ul",
          items: [
            "Você move uma peça por vez. As brancas começam.",
            "Nenhuma peça, a não ser o cavalo, pode pular as outras. Se houver algo no caminho, a linha para ali.",
            "Você **captura** indo para uma casa ocupada por uma peça adversária, que sai do tabuleiro. Você nunca pode parar numa casa com uma peça sua.",
            "Todas as peças, menos o peão, capturam do mesmo jeito que se movem.",
            "Você nunca pode fazer um lance que deixe o seu próprio rei em xeque.",
          ],
        },
        {
          type: "p",
          text: "Cada jogador começa com **16 peças** (32 no total): 1 rei, 1 dama, 2 torres, 2 bispos, 2 cavalos e 8 peões. Se você ainda não montou o tabuleiro, veja [como montar o tabuleiro de xadrez](/pt/guias/como-montar-tabuleiro-de-xadrez/).",
        },
        {
          type: "p",
          text: "Nos diagramas, os pontinhos verdes mostram para onde a peça pode ir a partir da sua casa.",
        },
      ],
    },
    {
      heading: "A torre",
      blocks: [
        {
          type: "p",
          text: "A torre anda quantas casas quiser em linha reta: para a frente, para trás, para a esquerda ou para a direita. Ela não anda na diagonal. As torres são mais fortes em colunas abertas, sem peões no caminho, e duas torres trabalhando juntas na mesma fileira ou coluna formam uma dupla poderosa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "Uma torre em d4 pode ir para todas as casas da coluna d e da quarta fileira: 14 casas.",
          caption: "Uma torre em d4 alcança 14 casas na sua fileira e na sua coluna.",
        },
      ],
    },
    {
      heading: "O bispo",
      blocks: [
        {
          type: "p",
          text: "O bispo anda quantas casas quiser na diagonal. Como só anda na diagonal, o bispo fica na mesma cor a partida inteira: cada lado tem um bispo das casas claras e um das casas escuras.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "Um bispo em d4 pode andar pelas duas diagonais que passam por d4, de a1 a h8 e de a7 a g1: 13 casas.",
          caption:
            "Um bispo em d4 cobre as duas diagonais, 13 casas, todas escuras como a dele.",
        },
      ],
    },
    {
      heading: "A dama",
      blocks: [
        {
          type: "p",
          text: "A dama (também chamada de rainha) junta a torre e o bispo: anda quantas casas quiser em linha reta ou na diagonal. Isso faz dela a peça mais poderosa do tabuleiro. Quem está começando costuma tirar a dama cedo, mas ela é fácil de perseguir, então normalmente compensa desenvolver primeiro os cavalos e os bispos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "Uma dama em d4 pode andar pela coluna d, pela quarta fileira e pelas duas diagonais: 27 casas.",
          caption: "Uma dama no centro controla 27 casas.",
        },
      ],
    },
    {
      heading: "O rei",
      blocks: [
        {
          type: "p",
          text: "O rei anda uma casa em qualquer direção. É a peça mais importante: se o seu rei estiver em xeque e não tiver como escapar, é **xeque-mate** e a partida acaba. O rei nunca pode ir para uma casa atacada por uma peça adversária, então os dois reis nunca podem ficar lado a lado.",
        },
        {
          type: "p",
          text: "Uma vez por partida, o rei também pode fazer o **roque**: ele anda duas casas em direção a uma torre, e a torre pula por cima dele. As condições estão explicadas em [roque, en passant e afogamento](/pt/guias/roque-en-passant-afogamento/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "Um rei em e4 pode ir para qualquer uma das oito casas em volta: d3, d4, d5, e3, e5, f3, f4 e f5.",
          caption:
            "O rei anda uma casa em qualquer direção: oito casas a partir do meio do tabuleiro.",
        },
      ],
    },
    {
      heading: "O cavalo",
      blocks: [
        {
          type: "p",
          text: "O cavalo anda em **L**: duas casas em linha reta e depois uma para o lado (ou uma e depois duas). É a única peça que pode **pular por cima** das outras, então não importa o que tem no meio do caminho, só que a casa de chegada não tenha uma peça sua.",
        },
        {
          type: "p",
          text: "Um padrão útil: o cavalo sempre cai numa casa da cor oposta à de onde saiu. Os cavalos são mais fortes no meio do tabuleiro, onde alcançam oito casas; num canto, alcançam só duas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "Um cavalo em d4, cercado por peões em c3, d3, e3, c5, d5 e e5, ainda consegue pular para b3, b5, c2, c6, e2, e6, f3 e f5.",
          caption:
            "As peças em volta não param o cavalo: de d4 ele pula para qualquer uma de oito casas.",
        },
      ],
    },
    {
      heading: "O peão",
      blocks: [
        {
          type: "p",
          text: "O peão é a peça mais simples e a que tem mais regras especiais:",
        },
        {
          type: "ul",
          items: [
            "Ele anda **uma casa reto para a frente**, nunca para trás nem para o lado.",
            "**Só no primeiro lance** ele pode andar duas casas para a frente.",
            "Ele **captura na diagonal**, uma casa para a frente à esquerda ou à direita. Não captura reto para a frente, então um peão bloqueado por uma peça logo à sua frente fica travado.",
            "Quando o peão chega ao outro lado do tabuleiro, ele é **promovido**: você o troca por uma dama, torre, bispo ou cavalo da sua cor (quase sempre uma dama). Dá para promover mesmo que você ainda tenha a dama original.",
            "Existe mais uma captura especial, o **en passant**, explicada no [nosso guia de roque, en passant e afogamento](/pt/guias/roque-en-passant-afogamento/).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "Um peão branco em e2 pode ir para e3 ou e4. Um peão branco em c4 está bloqueado por um peão preto em c5, mas pode capturar na diagonal o peão preto de d5.",
          caption:
            "O peão de e2 pode andar uma ou duas casas. O peão de c4 está bloqueado à frente, mas pode capturar em d5.",
        },
      ],
    },
    {
      heading: "Quanto vale cada peça",
      blocks: [
        {
          type: "p",
          text: "Para avaliar as trocas, os jogadores usam uma escala de pontos aproximada. É uma orientação, não uma regra (um cavalo bem colocado pode valer mais do que uma torre enterrada), mas evita que você entregue sem querer uma torre por um bispo.",
        },
        {
          type: "table",
          head: ["Peça", "Movimento", "Valor habitual"],
          rows: [
            [
              "Peão",
              "1 para a frente (2 no primeiro lance), captura na diagonal",
              "1",
            ],
            ["Cavalo", "Em L, pula por cima das peças", "3"],
            ["Bispo", "Qualquer distância na diagonal", "3"],
            ["Torre", "Qualquer distância em linha reta", "5"],
            ["Dama", "Qualquer distância, em linha reta ou na diagonal", "9"],
            [
              "Rei",
              "Uma casa em qualquer direção",
              "Não pode ser trocado: perdê-lo é perder a partida",
            ],
          ],
        },
      ],
    },
    {
      heading: "Xeque, xeque-mate e como se ganha",
      blocks: [
        {
          type: "p",
          text: "Quando uma peça ataca o rei adversário, o rei está **em xeque**, e o jogador precisa sair do xeque no lance seguinte: movendo o rei, bloqueando o ataque ou capturando a peça atacante. Se não houver saída, é **xeque-mate** e quem atacou vence. O rei nunca é capturado de verdade.",
        },
        {
          type: "p",
          text: "Pronto para tentar? No GameLake você toca numa peça e os lances válidos dela se acendem, um jeito rápido de aprender os movimentos na prática. Para ver um mate rápido em ação, leia [como ganhar no xadrez em 4 jogadas](/pt/guias/como-ganhar-no-xadrez-em-4-jogadas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas peças tem o xadrez?",
      "32 no total. Cada jogador tem 16: 8 peões, 2 torres, 2 cavalos, 2 bispos, 1 dama e 1 rei.",
    ],
    [
      "Qual é a peça mais poderosa do xadrez?",
      "A dama, porque ela anda qualquer distância em linha reta ou na diagonal. O rei é a peça mais importante, já que perdê-lo é perder a partida.",
    ],
    [
      "O cavalo pode pular por cima das peças?",
      "Pode. O cavalo é a única peça que pula por cima das outras, de qualquer cor.",
    ],
    [
      "O peão pode andar para trás?",
      "Não. O peão só anda para a frente. Ele captura na diagonal para a frente e, quando chega à última fileira, é promovido a outra peça.",
    ],
    [
      "O rei pode capturar?",
      "Pode. O rei captura uma peça adversária em qualquer casa ao lado dele, desde que essa peça não esteja protegida, porque o rei nunca pode se colocar em xeque.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
