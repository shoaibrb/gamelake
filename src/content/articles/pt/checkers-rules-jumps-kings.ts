import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "checkers-rules-jumps-kings",
  slug: "regras-do-jogo-de-damas",
  game: "checkers",
  title: "Regras do jogo de damas: capturas, dama e andar para trás",
  seoTitle: "Regras do jogo de damas: captura dupla e dama | GameLake",
  description:
    "Pode capturar duas peças de uma vez? A captura é obrigatória? A pedra anda para trás? As regras oficiais, as regras de casa e as outras versões explicadas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Nas damas americanas padrão: **sim, dá para fazer captura dupla**, e tripla, desde que a mesma peça continue encontrando peças para pular. **Sim, a captura é obrigatória** sempre que houver uma, mas você escolhe qual. **Não, uma pedra comum não anda nem captura para trás**; só a dama pode. Uma peça que chega à última fileira é coroada e a vez dela termina ali.",
  sections: [
    {
      heading: "Dá para fazer captura dupla no jogo de damas?",
      blocks: [
        {
          type: "p",
          text: "Dá. Depois de uma captura, se a mesma peça puder pular outra peça adversária a partir da casa onde parou, ela **precisa continuar** na mesma jogada. Não há limite: uma captura dupla, tripla ou ainda maior é um lance só, e a peça pode mudar de diagonal entre um pulo e outro. Todas as peças puladas saem do tabuleiro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w...w..",
              "....w...",
              "........",
              "....w...",
              "........",
              "..w.....",
              ".g...g..",
              "g...g...",
            ],
            paths: [["6,1", "4,3", "2,5", "0,3"]],
            captures: ["5,2", "3,4", "1,4"],
          },
          alt: "Uma pedra turquesa perto do canto inferior esquerdo pula três peças marfim seguidas: duas vezes para cima e para a direita, depois para cima e para a esquerda até a fileira de cima, onde é coroada.",
          caption:
            "Uma captura tripla. O turquesa pula três peças marfim num só lance, muda de direção no último pulo e chega à última fileira para ser coroado.",
        },
        {
          type: "h3",
          text: "Dá para fazer captura tripla no jogo de damas?",
        },
        {
          type: "p",
          text: "Dá, e as regras tratam isso exatamente como uma captura dupla: uma peça, uma jogada, quantos pulos houver. Uma **pedra** só pode pular para a frente durante a sequência, enquanto a **dama** pode pular para a frente e para trás. Uma peça não pode pular a mesma peça adversária duas vezes no mesmo lance.",
        },
      ],
    },
    {
      heading: "A captura é obrigatória no jogo de damas?",
      blocks: [
        {
          type: "p",
          text: "É. Nas damas padrão **a captura é obrigatória**: se qualquer peça sua puder pular, você precisa capturar em vez de fazer um lance normal. Essa regra é o que deixa o jogo de damas tão tático, porque o adversário pode oferecer uma peça sabendo que você vai ter que comê-la.",
        },
        {
          type: "ul",
          items: [
            "**Você escolhe qual captura.** Se duas peças diferentes podem pular, ou uma peça pode pular em duas direções, escolha a que quiser.",
            "**Você não precisa capturar o máximo de peças.** As damas americanas deixam você escolher uma captura simples mesmo que haja uma dupla em outro lugar.",
            "**Você precisa terminar a sequência** que começou. Não dá para parar no meio de uma captura múltipla.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".....w.w",
              "w.w.....",
              "........",
              "........",
              ".w...w..",
              "..g...g.",
              "...g....",
              "........",
            ],
            must: ["5,2", "5,6"],
            paths: [
              ["5,2", "3,0"],
              ["5,6", "3,4"],
            ],
            crosses: ["5,4"],
          },
          alt: "Duas pedras turquesa têm, cada uma, uma peça marfim na diagonal à frente com uma casa vazia atrás, então as duas podem capturar. Uma terceira pedra turquesa, atrás delas, tem um lance normal marcado com um X porque ele não é permitido.",
          caption:
            "O turquesa pode capturar com qualquer uma das peças marcadas e escolhe qual. Um lance normal, como o do X, não é permitido enquanto houver uma captura.",
        },
        {
          type: "h3",
          text: "O que é soprar a pedra?",
        },
        {
          type: "p",
          text: "Em partidas antigas e informais, se você deixasse de capturar, o adversário podia \"soprar\" a sua pedra: tirar do tabuleiro a peça que deveria ter capturado. O sopro não faz mais parte das regras oficiais. Hoje, uma captura esquecida é simplesmente desfeita e a captura é feita no lugar. No GameLake o jogo não deixa você fazer um lance normal quando há uma captura, então não dá para esquecer uma sem querer.",
        },
      ],
    },
    {
      heading: "Dá para andar para trás no jogo de damas?",
      blocks: [
        {
          type: "p",
          text: "**Não com uma pedra comum.** Nas damas americanas a pedra anda e captura **só na diagonal para a frente**, em direção ao lado do adversário. Ela não volta, e não pode pular uma peça adversária que esteja atrás dela, mesmo com a casa seguinte vazia.",
        },
        {
          type: "p",
          text: "**A dama pode.** Depois de coroada, a peça anda e captura na diagonal nas quatro direções, uma casa por vez. É por isso que fazer a primeira dama costuma ser uma virada na partida.",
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
                  "........",
                  "....g...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                highlight: ["3,4"],
                dots: ["2,3", "2,5"],
                crosses: ["5,2"],
              },
              alt: "Uma pedra turquesa com uma peça marfim na diagonal atrás dela. A pedra pode ir para as duas casas da frente, mas a casa da captura para trás está marcada com um X.",
              caption:
                "A pedra não captura para trás: só os dois lances para a frente são permitidos.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "....G...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,4", "5,2"]],
                captures: ["4,3"],
              },
              alt: "A mesma posição com uma dama turquesa no lugar da pedra. A dama pula para trás por cima da peça marfim e a captura.",
              caption:
                "A dama pode: mesma posição, mas agora o pulo para trás é uma captura (e é obrigatório).",
            },
          ],
        },
      ],
    },
    {
      heading: "Dama e coroação: os detalhes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Quando:** a pedra é coroada assim que para na última fileira, seja num lance normal ou numa captura.",
            "**A coroação encerra a vez.** Se a pedra chegar à última fileira no meio de uma captura múltipla, ela para ali, mesmo que, como dama, pudesse continuar pulando. Ela pode capturar na sua próxima vez.",
            "**Quanto a dama anda:** uma casa na diagonal por vez, para a frente ou para trás. Nas damas americanas a dama não voa pelo tabuleiro.",
            "**Quantas damas:** não há limite. Num jogo de verdade, você coroa uma peça empilhando em cima dela uma peça capturada da mesma cor.",
          ],
        },
      ],
    },
    {
      heading: "Regras de casa comuns",
      blocks: [
        {
          type: "p",
          text: "Muita gente aprende damas em casa, com regras que foram mudando com os anos. Nenhuma delas está errada numa partida entre amigos, mas não são as regras padrão, e mudam bastante a estratégia.",
        },
        {
          type: "table",
          head: ["Regra", "Damas americanas padrão", "Regra de casa comum"],
          rows: [
            [
              "Captura",
              "Obrigatória",
              "Opcional, ou \"soprar\" a peça que não capturou",
            ],
            ["Pedra capturando para trás", "Não permitido", "Às vezes permitido"],
            [
              "Movimento da dama",
              "Uma casa por vez",
              "Qualquer distância na diagonal",
            ],
            [
              "Chegar à última fileira no meio de uma captura",
              "A vez termina",
              "A nova dama continua pulando",
            ],
            ["Quem começa", "As peças mais escuras", "Quem vocês combinarem"],
          ],
          caption:
            "As regras padrão comparadas com as regras que muitas famílias jogam em casa.",
        },
        {
          type: "p",
          text: "O GameLake segue as regras americanas padrão, então os mesmos hábitos vão funcionar contra o Hops e em qualquer partida de clube ou torneio dessa modalidade.",
        },
      ],
    },
    {
      heading: "Damas internacionais, brasileiras e outras versões",
      blocks: [
        {
          type: "p",
          text: "As damas americanas são só um membro de uma grande família de jogos de damas, e algumas das regras acima são exatamente onde as versões se diferenciam. Se você aprendeu em outro lugar e as regras pareceram diferentes, provavelmente é por isso.",
        },
        {
          type: "table",
          head: [
            "Versão",
            "Tabuleiro e peças",
            "Pedra captura para trás?",
            "Dama",
          ],
          rows: [
            [
              "Damas americanas / inglesas",
              "8×8, 12 cada",
              "Não",
              "Uma casa por vez",
            ],
            [
              "Damas internacionais",
              "10×10, 20 cada",
              "Sim",
              "Anda qualquer distância (\"voa\")",
            ],
            ["Damas russas", "8×8, 12 cada", "Sim", "Anda qualquer distância"],
            ["Damas brasileiras", "8×8, 12 cada", "Sim", "Anda qualquer distância"],
          ],
          caption:
            "Como as principais versões diferem nas regras que geram mais dúvidas.",
        },
        {
          type: "p",
          text: "As damas internacionais também têm a **lei da maioria**: quando há mais de uma captura possível, você precisa fazer a sequência que captura mais peças, e as brancas começam. As damas brasileiras seguem essas mesmas regras internacionais num tabuleiro 8×8. Nas damas russas, uma pedra que chega à última fileira no meio de uma captura vira dama na hora e continua pulando como dama.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dá para fazer captura dupla no jogo de damas?",
      "Dá. Se uma peça puder capturar de novo depois de uma captura, ela precisa continuar pulando na mesma jogada. Capturas duplas, triplas e maiores são permitidas.",
    ],
    [
      "Dá para andar para trás no jogo de damas?",
      "Só com a dama. As pedras comuns andam e capturam só na diagonal para a frente. Depois de coroada, a dama também anda e captura para trás.",
    ],
    [
      "A captura é obrigatória no jogo de damas?",
      "É, nas regras padrão. Se você pode capturar, precisa capturar, mas escolhe qual captura fazer quando há mais de uma.",
    ],
    [
      "Dá para fazer captura tripla no jogo de damas?",
      "Dá. Uma peça continua pulando enquanto houver peças adversárias com casas vazias atrás delas, então capturas triplas e maiores são válidas.",
    ],
    [
      "A dama pode capturar para trás?",
      "Pode. A dama captura nas quatro direções diagonais e pode misturar pulos para a frente e para trás numa mesma captura múltipla.",
    ],
    [
      "A coroação encerra a vez no jogo de damas?",
      "Sim. Nas damas americanas, a pedra que chega à última fileira é coroada e para, mesmo no meio de uma sequência de capturas.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-checkers",
    "castling-en-passant-stalemate",
  ],
};

export default article;
