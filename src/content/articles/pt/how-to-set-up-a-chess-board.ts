import type { TranslatedArticle } from "../types";
import { START_POSITION } from "../en/how-to-set-up-a-chess-board";

const article: TranslatedArticle = {
  source: "how-to-set-up-a-chess-board",
  slug: "como-montar-tabuleiro-de-xadrez",
  game: "chess",
  title: "Como montar o tabuleiro de xadrez (com diagramas)",
  seoTitle: "Como montar o tabuleiro de xadrez: passo a passo | GameLake",
  description:
    "Vire o tabuleiro com a casa clara à sua direita, torres nos cantos e a dama na sua cor. Veja também quem começa e quantas casas o tabuleiro tem.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Coloque o tabuleiro de modo que cada jogador tenha uma **casa clara no canto inferior direito**. Preencha a segunda fileira com os peões. Na última fileira, ponha as torres nos cantos, depois os cavalos, depois os bispos e a **dama na casa da sua própria cor** (dama branca na casa clara, dama preta na casa escura), com o rei na casa que sobrar. As brancas sempre começam.",
  sections: [
    {
      heading: "Passo 1: vire o tabuleiro do jeito certo",
      blocks: [
        {
          type: "p",
          text: "O tabuleiro de xadrez tem 8 fileiras e 8 colunas de casas claras e escuras alternadas. Antes de colocar qualquer peça, vire-o de modo que cada jogador tenha uma **casa clara no canto à sua direita**. O jeito mais comum de lembrar é \"casa branca à direita\".",
        },
        {
          type: "p",
          text: "Esse é o erro de montagem mais comum, e ele faz diferença: com o tabuleiro girado, os reis e as damas vão parar nas casas erradas e todas as aberturas que você aprender vão parecer erradas.",
        },
      ],
    },
    {
      heading: "Passo 2: alinhe os peões",
      blocks: [
        {
          type: "p",
          text: "Cada jogador tem oito peões. Coloque-os na penúltima fileira do seu lado: a **segunda fileira** para as brancas e a sétima para as pretas (contando a partir do lado das brancas). Os peões formam uma muralha na frente das peças maiores.",
        },
      ],
    },
    {
      heading: "Passo 3: monte a última fileira",
      blocks: [
        {
          type: "p",
          text: "A fileira de trás é igual para os dois jogadores, indo de cada canto para o meio:",
        },
        {
          type: "ol",
          items: [
            "As **torres** vão nos dois cantos.",
            "Os **cavalos** vão ao lado das torres.",
            "Os **bispos** vão ao lado dos cavalos. Você vai ter um numa casa clara e outro numa casa escura.",
            "A **dama** (ou rainha) vai numa das duas casas do meio: a que combina com a cor dela. A dama branca começa numa casa clara e a dama preta numa casa escura. Lembre: \"a dama fica na sua cor\".",
            "O **rei** fica com a última casa vazia, ao lado da dama.",
          ],
        },
        {
          type: "p",
          text: "Se estiver tudo certo, os dois reis ficam frente a frente na mesma coluna, e as duas damas também.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: START_POSITION },
          alt: "Posição inicial do xadrez. Brancas nas fileiras 1 e 2: torres em a1 e h1, cavalos em b1 e g1, bispos em c1 e f1, dama em d1, rei em e1 e peões na fileira 2. As pretas espelham isso nas fileiras 8 e 7, com a dama em d8 e o rei em e8.",
          caption:
            "A posição inicial. A dama branca está em d1 (uma casa clara) e a preta em d8 (uma casa escura). Os reis ficam frente a frente na coluna e.",
        },
      ],
    },
    {
      heading: "Onde cada peça começa (cola rápida)",
      blocks: [
        {
          type: "p",
          text: "Os enxadristas dão nome às casas com uma letra para a coluna (de a até h, a partir da esquerda das brancas) e um número para a fileira (de 1 a 8, a partir do lado das brancas). Com esse sistema, a montagem fica assim:",
        },
        {
          type: "table",
          head: ["Peça", "Cada lado", "Brancas começam em", "Pretas começam em"],
          rows: [
            ["Rei", "1", "e1", "e8"],
            ["Dama", "1", "d1", "d8"],
            ["Torres", "2", "a1, h1", "a8, h8"],
            ["Bispos", "2", "c1, f1", "c8, f8"],
            ["Cavalos", "2", "b1, g1", "b8, g8"],
            ["Peões", "8", "a2 a h2", "a7 a h7"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ra1", "Nb1", "Bc1", "Qd1", "Ke1", "Bf1", "Ng1", "Rh1"],
            ranks: [1],
            highlight: ["d1", "h1"],
          },
          alt: "A última fileira das brancas, de a1 a h1: torre, cavalo, bispo, dama, rei, bispo, cavalo e torre. A casa da dama, d1, e o canto h1 estão destacados, as duas casas claras.",
          caption:
            "A fileira de trás das brancas. As duas conferências a fazer: h1 (o canto da direita) é clara, e a dama está numa casa clara.",
        },
      ],
    },
    {
      heading: "Quem começa no xadrez?",
      blocks: [
        {
          type: "p",
          text: "**As brancas sempre jogam primeiro.** Depois os jogadores se alternam, um lance cada um. Numa partida entre amigos, você pode tirar no cara ou coroa ou esconder um peão em cada mão para decidir quem fica com as brancas, e trocar de cor na partida seguinte. Nos torneios, a organização decide e tenta dar a todos uma quantidade justa de partidas de brancas.",
        },
        {
          type: "p",
          text: "Jogar primeiro é uma pequena vantagem, e por isso os jogadores alternam as cores numa série de partidas.",
        },
      ],
    },
    {
      heading: "Quantas casas e peças existem?",
      blocks: [
        {
          type: "ul",
          items: [
            "**64 casas:** 8 fileiras de 8, sendo 32 claras e 32 escuras.",
            "**32 peças:** 16 para cada jogador, sendo 1 rei, 1 dama, 2 torres, 2 bispos, 2 cavalos e 8 peões.",
            "**204 quadrados** é a resposta da versão charada da pergunta. Se você contar todos os quadrados de todos os tamanhos que dá para encontrar no tabuleiro (64 de 1×1, 49 de 2×2 e assim por diante, até o único de 8×8), chega a 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204.",
          ],
        },
      ],
    },
    {
      heading: "Lista rápida para conferir a montagem",
      blocks: [
        {
          type: "ul",
          items: [
            "Casa clara no canto à sua direita.",
            "Peões na segunda fileira.",
            "Torre, cavalo e bispo, de cada canto para o meio.",
            "Dama na sua cor, rei ao lado dela.",
            "Rei de frente para rei, dama de frente para dama.",
            "As brancas jogam primeiro.",
          ],
        },
        {
          type: "p",
          text: "Com as peças no lugar, o próximo passo é aprender [como cada peça de xadrez se move](/pt/guias/movimento-das-pecas-de-xadrez/). Se você só quer jogar, o GameLake monta o tabuleiro para você, e dá para começar uma partida contra o sapo Hops no Fácil, Médio ou Difícil, ou jogar com um amigo na mesma tela.",
        },
      ],
    },
  ],
  faq: [
    [
      "Para que lado fica o tabuleiro de xadrez?",
      "Vire-o de modo que cada jogador tenha uma casa clara no canto inferior direito. A regra é \"casa branca à direita\".",
    ],
    [
      "A dama fica à esquerda ou à direita do rei?",
      "Depende da sua cor. A dama sempre começa na casa da sua própria cor: a dama branca na casa clara d1, à esquerda do rei do ponto de vista das brancas; a dama preta na casa escura d8, à direita do rei do ponto de vista das pretas.",
    ],
    [
      "Quem começa no xadrez, as pretas ou as brancas?",
      "As brancas sempre jogam primeiro. Normalmente os jogadores trocam de cor a cada partida.",
    ],
    [
      "Quantas casas tem um tabuleiro de xadrez?",
      "64 casas, 32 claras e 32 escuras. Se você contar quadrados de todos os tamanhos (2×2, 3×3 e assim por diante), são 204.",
    ],
    [
      "Quantas peças tem o xadrez?",
      "32 no total, 16 para cada jogador: 8 peões, 2 torres, 2 cavalos, 2 bispos, 1 dama e 1 rei.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
