import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "como-montar-tabuleiro-de-gamao",
  game: "backgammon",
  title: "Como montar o tabuleiro de gamão",
  seoTitle: "Como montar o tabuleiro de gamão | GameLake",
  description:
    "Como montar o gamão em quatro passos: 2 pedras na casa 24, 5 na casa 13, 3 na casa 8 e 5 na casa 6, com imagem e um truque para não esquecer.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para montar o gamão, cada jogador coloca suas **15 pedras** assim, contando as casas a partir do seu lado: **2 na casa 24, 5 na casa 13, 3 na casa 8 e 5 na casa 6**. As pedras do adversário ficam espelhadas em relação às suas. O seu **campo interno** (casas 1 a 6) fica à sua direita se você joga no sentido anti-horário, e as duas cores andam em direções opostas.",
  sections: [
    {
      heading: "A posição inicial num relance",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Um tabuleiro de gamão pronto para começar. Suas pedras verdes estão em quatro casas destacadas em verde-limão: 2 na casa 24, 5 na casa 13, 3 na casa 8 e 5 na casa 6. As pedras marrons do Hops ficam espelhadas nas casas 1, 12, 17 e 19.",
          caption: "Verde (você): 2 na 24, 5 na 13, 3 na 8, 5 na 6. O marrom é o espelho.",
        },
        {
          type: "table",
          head: ["Casa (do seu lado)", "Suas pedras", "Nome"],
          rows: [
            ["24", "2", "Pedras de trás (corredoras), no fundo do campo interno do adversário"],
            ["13", "5", "O meio do tabuleiro, no campo externo do adversário"],
            ["8", "3", "No seu campo externo, ao lado da barra"],
            ["6", "5", "No seu campo interno"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 pedras.",
        },
      ],
    },
    {
      heading: "Montando passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Sente-se de frente para o adversário**, com o tabuleiro entre vocês. Combine com ele o sentido do jogo: o mais comum é o seu campo interno ficar à sua direita.",
            "**Numere as casas** de cabeça, da 1 (o canto direito mais perto de você) até a 24 (o canto direito mais longe), dando a volta no tabuleiro.",
            "**Coloque 5 pedras na sua casa 6**, a sexta casa a partir do seu canto, ao lado da barra.",
            "**Coloque 3 pedras na sua casa 8**, logo do outro lado da barra.",
            "**Coloque 5 pedras na sua casa 13**, na ponta mais distante do tabuleiro, à sua esquerda.",
            "**Coloque 2 pedras na sua casa 24**, no canto mais distante, à sua direita.",
            "O adversário faz o mesmo do lado dele. Confira se cada pilha sua fica **bem em frente** a uma pilha dele.",
          ],
        },
      ],
    },
    {
      heading: "Um truque para lembrar: 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Leia as pilhas do canto mais distante de volta até o seu campo interno: **2, 5, 3, 5** nas casas **24, 13, 8, 6**. Outra forma de ver: a metade do tabuleiro mais perto de você tem **8** das suas pedras (5 e 3, um de cada lado da barra), e a metade distante tem **7** (5 e 2). A maioria dos jogadores decora depois de montar uma ou duas vezes.",
        },
        {
          type: "tip",
          text: "Conferência rápida: num tabuleiro bem montado, cada pilha sua fica bem em frente a uma pilha do adversário, e as duas pilhas de 5 de cada jogador ficam em lados diferentes do tabuleiro.",
        },
      ],
    },
    {
      heading: "Para que lado as pedras andam?",
      blocks: [
        {
          type: "p",
          text: "Você move suas pedras da sua casa 24 até a sua casa 1, dando a volta no tabuleiro em forma de ferradura, e depois as retira. O adversário anda no sentido contrário. Seu campo interno pode ficar à direita ou à esquerda, desde que os dois jogadores estejam espelhados; no GameLake, seu campo interno fica sempre embaixo à direita.",
        },
      ],
    },
    {
      heading: "Erros comuns na montagem",
      blocks: [
        {
          type: "ul",
          items: [
            "**Trocar o 3 e o 5** perto do seu campo interno: são 5 na casa 6 e 3 na casa 8.",
            "**Colocar as pilhas de 5 dos dois jogadores na mesma casa**: as pilhas ficam de frente uma para a outra, nunca dividem uma casa.",
            "**Sentido errado**: se as suas 2 pedras de trás estão no *seu* campo interno, o tabuleiro foi montado para o outro sentido.",
          ],
        },
        {
          type: "p",
          text: "No [Gamão do GameLake](/pt/jogos/gamao/) o tabuleiro se monta sozinho, então você já começa jogando. Para as regras, leia [como jogar gamão](/pt/guias/como-jogar-gamao/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas pedras vão em cada casa no gamão?",
      "2 na casa 24, 5 na casa 13, 3 na casa 8 e 5 na casa 6, contando a partir do seu lado: 15 no total.",
    ],
    [
      "De que lado fica o campo interno no gamão?",
      "Normalmente à sua direita, do seu lado. Pode ficar à esquerda se os dois jogadores espelharem; o que importa é que você anda em direção a ele.",
    ],
    [
      "Os dois jogadores montam do mesmo jeito?",
      "Sim, cada um do seu lado, então as duas posições ficam espelhadas e cada pilha fica de frente para uma pilha do adversário.",
    ],
    [
      "Como decorar a montagem do gamão?",
      "2-5-3-5 nas casas 24, 13, 8 e 6, lendo do canto mais distante em direção ao seu campo interno.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
