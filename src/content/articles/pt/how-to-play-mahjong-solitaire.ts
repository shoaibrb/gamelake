import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mahjong-solitaire",
  slug: "como-jogar-mahjong",
  game: "mahjong",
  title: "Como jogar Mahjong Solitário",
  seoTitle: "Como jogar Mahjong: regras e peças | GameLake",
  description:
    "Regras do Mahjong Solitário: forme pares de peças livres até limpar o tabuleiro. O que deixa uma peça livre, quais combinam e a diferença para o Mahjong.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "O Mahjong Solitário é um jogo de combinar para uma pessoa: você limpa uma pilha de peças tirando **pares de peças idênticas**. Só dá para pegar uma peça **livre**, que não tem **nada em cima** e está com o **lado esquerdo ou o direito aberto**. Qualquer flor combina com qualquer flor, e qualquer estação com qualquer estação. Ele usa peças de mahjong, mas não tem nada a ver com as regras do Mahjong para quatro jogadores.",
  sections: [
    {
      heading: "Mahjong Solitário não é Mahjong",
      blocks: [
        {
          type: "p",
          text: "Os nomes confundem muita gente. O **Mahjong** é um jogo para quatro jogadores que surgiu na China no século 19: você compra e descarta peças para formar uma mão vencedora, mais ou menos como no buraco ou na canastra. O **Mahjong Solitário** só pega emprestadas as peças. Você joga sozinho, não há mãos, e o jogo inteiro é achar pares.",
        },
        {
          type: "p",
          text: "Ele também é bem mais novo. A primeira versão foi um jogo de computador chamado Mah-Jongg, escrito por Brodie Lockard em 1981 para o sistema PLATO, e ficou famoso como Shanghai, lançado pela Activision em 1986. Hoje muitas vezes ele é chamado só de Mahjong, e é por isso que a versão do GameLake se chama Mahjong Solitário nos guias.",
        },
      ],
    },
    {
      heading: "As regras",
      blocks: [
        {
          type: "ol",
          items: [
            "As peças começam empilhadas numa disposição de várias camadas.",
            "Escolha **duas peças iguais** que estejam ambas **livres**. Elas saem do tabuleiro.",
            "Continue formando pares até o tabuleiro esvaziar. É a vitória.",
            "Se não sobrar nenhum par livre, você travou. Nas versões mais rígidas é o fim; muitas, inclusive o GameLake, deixam você **Embaralhar** as peças que sobraram.",
          ],
        },
        {
          type: "p",
          text: "Não há limite de tempo nem uma ordem a seguir, então a única regra que realmente precisa aprender é o que deixa uma peça livre.",
        },
      ],
    },
    {
      heading: "O que deixa uma peça livre?",
      blocks: [
        {
          type: "p",
          text: "Uma peça está livre quando estas duas coisas são verdade:",
        },
        {
          type: "ul",
          items: [
            "**Não há nada em cima dela**, nem mesmo em parte.",
            "**O lado esquerdo ou o direito dela está aberto**: não há peça encostada em pelo menos um desses dois lados. As peças acima e abaixo dela na imagem não contam.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 P2 K3 L4 P5", "F3 L6 G1 K7 F1"],
              [". . S1 . .", ". . . . ."],
            ],
            pick: ["0,1,0", "4,1,0"],
          },
          alt: "Duas fileiras de cinco peças, com uma peça, a estação primavera, em cima do meio da fileira de cima. As peças das pontas de cada fileira e a peça de cima estão claras; as peças do meio estão escurecidas. As duas peças de flor nas pontas da fileira de baixo estão marcadas em verde-limão.",
          caption:
            "As peças claras estão livres: as pontas das fileiras e a peça de cima. As duas flores nas pontas da fileira de baixo formam um par, mesmo sendo flores diferentes.",
        },
        {
          type: "p",
          text: "Na imagem, o 3 de bambu no meio da fileira de cima está bloqueado duas vezes: há uma peça em cima dele e os dois lados estão cobertos. As peças ao lado dele, como o 2 de círculos, estão bloqueadas só pelas vizinhas: tire o 1 de caracteres da ponta da fileira e o 2 de círculos fica livre.",
        },
        {
          type: "tip",
          text: "No nível Fácil do GameLake, as peças bloqueadas ficam escurecidas assim, então dá para ver num relance o que pode ser jogado. O Médio e o Difícil deixam isso por sua conta.",
        },
      ],
    },
    {
      heading: "Quais peças combinam?",
      blocks: [
        {
          type: "p",
          text: "A maioria das peças só combina com uma **gêmea exata**: mesmo desenho, mesmo número. As exceções são as peças bônus: as **quatro flores combinam entre si**, e as **quatro estações** também.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              [
                "L1 L2 L3 L4 L5 L6 L7 L8 L9",
                "P1 P2 P3 P4 P5 P6 P7 P8 P9",
                "K1 K2 K3 K4 K5 K6 K7 K8 K9",
                "WN WE WS WW G1 G2 G3 . .",
                "F1 F2 F3 F4 S1 S2 S3 S4 .",
              ],
            ],
            dim: false,
          },
          alt: "Todos os tipos de peça do mahjong do GameLake: caracteres de 1 a 9, círculos de 1 a 9, bambu de 1 a 9, quatro ventos, três dragões (vermelho, verde, branco), quatro flores e quatro estações.",
          caption:
            "As peças do GameLake, pintadas como porcelana azul e branca: três naipes de nove (caracteres, círculos, bambu), quatro ventos, três dragões, quatro flores e quatro estações.",
        },
        {
          type: "table",
          head: ["Grupo", "Jogo clássico", "GameLake", "Combina com"],
          rows: [
            [
              "Naipes",
              "Círculos, bambus, caracteres, 1–9",
              "Caracteres, círculos, bambu, 1–9, com um número pequeno no canto",
              "Mesmo naipe e número",
            ],
            [
              "Ventos",
              "Leste, Sul, Oeste, Norte",
              "Os quatro ventos",
              "Mesmo vento",
            ],
            ["Dragões", "Vermelho, verde, branco", "中 vermelho, 發 verde, moldura branca", "Mesmo dragão"],
            ["Flores", "Quatro flores", "Quatro flores", "Qualquer flor"],
            ["Estações", "Quatro estações", "Quatro estações", "Qualquer estação"],
          ],
          caption:
            "Um jogo completo tem 144 peças: quatro de cada peça de naipe, vento e dragão, mais uma de cada flor e estação.",
        },
      ],
    },
    {
      heading: "Disposições e níveis",
      blocks: [
        {
          type: "p",
          text: "A disposição clássica é a **tartaruga**: as 144 peças num formato largo de várias camadas. O GameLake usa pirâmides mais altas e estreitas que cabem na tela do celular:",
        },
        {
          type: "table",
          head: ["Nível", "Peças", "Camadas", "Ajuda"],
          rows: [
            ["Fácil", "72", "2", "Peças bloqueadas escurecidas"],
            ["Médio (e o Diário)", "108", "3", "Sem escurecer"],
            ["Difícil", "144", "3", "Sem escurecer"],
          ],
        },
        {
          type: "p",
          text: "O Difícil usa o jogo completo, então cada peça tem exatamente três gêmeas por aí. O Fácil e o Médio usam parte do jogo, então algumas peças aparecem só duas vezes. Todo tabuleiro do GameLake é montado jogando uma partida de trás para frente, então sempre pode ser limpo.",
        },
      ],
    },
    {
      heading: "O seu primeiro tabuleiro",
      blocks: [
        {
          type: "p",
          text: "Comece no Fácil, em que o escurecimento mostra o que está livre. Antes de cada par, olhe **todas** as peças livres em vez de pegar o primeiro par que vir, e prefira peças que estão no alto de uma pilha ou na ponta de uma fileira longa: tirá-las descobre mais peças novas. Se três ou quatro peças iguais estiverem livres ao mesmo tempo, pare e escolha as duas que abrem mais coisa.",
        },
        {
          type: "p",
          text: "Quando o tabuleiro parecer travado, confira de novo a camada mais alta e as pontas de todas as fileiras. Muitas vezes há um par escondido bem à vista, e o jogo avisa se realmente não houver nenhum.",
        },
      ],
    },
    {
      heading: "Embaralhar, Desfazer, Me ensina e pontuação",
      blocks: [
        {
          type: "ul",
          items: [
            "**Embaralhar** mistura as peças que sobraram numa nova disposição que ainda pode ser terminada. Use quando não houver mais pares; custa 50 pontos e o resultado de três estrelas.",
            "**Desfazer** volta o seu último par (até 40 seguidos) por 10 pontos.",
            "No **Me ensina**, o Hops ilumina um par e explica por que ele é bom, depois de uma busca rápida para conferir que ele não vai deixar o tabuleiro travado.",
            "**Combos:** cada par vale 10 pontos, e pares feitos com menos de quatro segundos de diferença multiplicam isso, até cinco vezes.",
          ],
        },
        {
          type: "p",
          text: "Pronto para limpar tabuleiros mais rápido e sem embaralhar? Leia a [estratégia de Mahjong Solitário](/pt/guias/estrategia-de-mahjong/). Gosta de quebra-cabeças de combinar? As [dicas de Water Sort](/pt/guias/dicas-water-sort/) e [como ganhar no Campo Minado](/pt/guias/como-ganhar-no-campo-minado/) são boas próximas paradas.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quais são as regras do Mahjong Solitário?",
      "Tire todas as peças formando pares de peças livres idênticas. Uma peça está livre quando não há nada em cima dela e o lado esquerdo ou o direito está aberto. Qualquer flor combina com qualquer flor, e qualquer estação com qualquer estação.",
    ],
    [
      "Mahjong Solitário é a mesma coisa que Mahjong?",
      "Não. O Mahjong é um jogo para quatro jogadores de comprar e descartar peças para montar uma mão. O Mahjong Solitário é um quebra-cabeça de combinar para uma pessoa que só usa as mesmas peças.",
    ],
    [
      "Por que não consigo selecionar uma peça no Mahjong?",
      "Ela não está livre. Ou há outra peça em cima dela, ou há peças encostadas nos dois lados, esquerdo e direito. Tire uma delas primeiro.",
    ],
    [
      "As flores e as estações precisam ser iguais?",
      "Não. Qualquer flor combina com qualquer outra flor, e qualquer estação combina com qualquer outra estação.",
    ],
    [
      "Toda partida de Mahjong Solitário tem solução?",
      "Não com distribuições aleatórias: alguns tabuleiros não podem ser limpos. Todo tabuleiro do GameLake é montado para poder ser limpo, e o Embaralhar mantém isso.",
    ],
  ],
  related: [
    "mahjong-solitaire-strategy",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
