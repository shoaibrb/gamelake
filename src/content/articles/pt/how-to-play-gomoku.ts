import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-gomoku",
  "slug": "como-jogar-gomoku",
  "game": "gomoku",
  "title": "Como jogar gomoku: regras do cinco em linha",
  "seoTitle": "Como jogar gomoku: regras para iniciantes | GameLake",
  "description": "Regras do gomoku para iniciantes: o tabuleiro de 15×15, quem começa, como pôr as pedras, o que vale como cinco em linha, empates e variantes.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "No gomoku dois jogadores colocam pedras em turnos nos pontos de um **tabuleiro de 15×15**; as pretas começam. As pedras não se movem nem são capturadas. Vence quem primeiro fizer **cinco pedras seguidas, sem buracos**, na horizontal, vertical ou diagonal. Se o tabuleiro encher sem nenhum cinco, dá empate.",
  "sections": [
    {
      "heading": "O tabuleiro e as pedras",
      "blocks": [
        {
          "type": "p",
          "text": "O gomoku (五目並べ, gomoku narabe, \"cinco peças em fila\" em japonês) é jogado nos **pontos onde as linhas se cruzam**, não dentro das casas, como no go. O tabuleiro comum tem 15 linhas por 15, então são 225 pontos. Um jogador fica com as pedras pretas e o outro com as brancas; no GameLake as brancas são vermelho-vermelhão."
        },
        {
          "type": "ul",
          "items": [
            "Dois jogadores: pretas e brancas.",
            "**As pretas começam.** Contra o Hops as cores trocam a cada partida, então vocês revezam a primeira jogada.",
            "[Jogue gomoku online](/pt/jogos/gomoku/) contra o Hops, com um amigo no mesmo aparelho ou com alguém online."
          ]
        }
      ]
    },
    {
      "heading": "Como funciona uma jogada",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Na sua vez, coloque **uma pedra** da sua cor em qualquer ponto vazio.",
            "As pedras ficam onde estão até o fim: não se movem, não pulam e não são capturadas.",
            "Depois é a vez do outro jogador. Não dá para passar a vez."
          ]
        },
        {
          "type": "tip",
          "text": "No celular, o GameLake mostra sua pedra no primeiro toque e a coloca no segundo, assim um toque errado nunca põe a pedra no lugar errado."
        }
      ]
    },
    {
      "heading": "Como vencer: cinco em linha",
      "blocks": [
        {
          "type": "p",
          "text": "Você vence assim que tiver **cinco pedras suas seguidas, sem buracos**, em qualquer uma das quatro direções: horizontal, vertical ou uma das duas diagonais. Um buraco quebra a linha: quatro pedras, um ponto vazio e mais uma pedra não são cinco."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".X.....",
              "..XO...",
              "..OX...",
              "...OX..",
              "...O.X.",
              "......."
            ],
            "line": [
              "1,1",
              "5,5"
            ]
          },
          "alt": "Parte de um tabuleiro de gomoku: cinco pedras pretas em diagonal a partir do canto superior esquerdo, ligadas por uma linha vermelha pontilhada, com algumas pedras vermelhas em volta.",
          "caption": "Cinco pedras pretas na diagonal: as pretas vencem."
        },
        {
          "type": "p",
          "text": "O GameLake joga gomoku **livre**: seis ou mais seguidas (uma \"sobrelinha\") também vencem. Alguns torneios jogam o gomoku padrão, em que só vale exatamente cinco."
        }
      ]
    },
    {
      "heading": "Empates",
      "blocks": [
        {
          "type": "p",
          "text": "Se os 225 pontos forem preenchidos e ninguém tiver cinco em linha, a partida empata. Entre iniciantes isso quase nunca acontece: quase sempre alguém faz um cinco bem antes de o tabuleiro encher."
        }
      ]
    },
    {
      "heading": "Variantes do gomoku",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Variante",
            "O que muda"
          ],
          "rows": [
            [
              "Livre (GameLake)",
              "Cinco ou mais em linha vencem. Sem restrições."
            ],
            [
              "Gomoku padrão",
              "Só vale exatamente cinco; seis seguidas não contam."
            ],
            [
              "Renju",
              "As pretas não podem fazer três duplo, quatro duplo nem sobrelinha, para equilibrar a vantagem de começar."
            ],
            [
              "Aberturas com troca (Swap2)",
              "Um jogador coloca as primeiras pedras e o outro escolhe com que cor joga. Usado em torneios."
            ],
            [
              "Cinco em linha no papel",
              "Jogado com X e O em papel quadriculado sem bordas; também chamado de gobang."
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Quem começa no gomoku?",
      "As pretas sempre começam. No gomoku livre o primeiro jogador tem uma vantagem real, por isso o GameLake troca as cores a cada partida."
    ],
    [
      "Joga-se nas casas ou nas linhas?",
      "Nos pontos onde as linhas se cruzam, como no go. Um tabuleiro de 15×15 tem 225 pontos."
    ],
    [
      "Seis em linha vencem no gomoku?",
      "No gomoku livre, como no GameLake, sim. No gomoku padrão só vale exatamente cinco, e no renju as pretas não podem fazer seis em linha."
    ],
    [
      "Dá para capturar pedras no gomoku?",
      "Não. Depois de colocada, a pedra fica no lugar até o fim da partida."
    ]
  ],
  "related": [
    "how-to-win-gomoku",
    "how-to-win-connect-4",
    "how-to-play-nine-mens-morris"
  ]
};

export default article;
