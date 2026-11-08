import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-burraco",
  slug: "como-jogar-buraco",
  game: "burraco",
  title: "Como jogar Buraco: guia simples para dois jogadores",
  seoTitle: "Como jogar Buraco: guia simples para 2 | GameLake",
  description:
    "Como jogar Buraco (canastra) a dois: distribuição, compra, jogos e sequências, buraco de 7 cartas, pozzetto e como bater. Passo a passo, com imagens.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**O Buraco, também conhecido como canastra, é um jogo de cartas estilo rummy: na sua vez você compra uma carta (ou pega o descarte), baixa jogos e descarta uma carta.** Um jogo tem 3 ou mais cartas do mesmo número, ou do mesmo naipe em sequência. Um jogo de **7 cartas é um buraco**, com um bônus grande. Esvazie a mão, pegue sua segunda mão de 11 cartas (o pozzetto) e bata com um buraco na mesa para encerrar a mão. Vence quem chegar primeiro a 2005 pontos.",
  sections: [
    {
      heading: "O que você precisa",
      blocks: [
        {
          type: "p",
          text: "O Buraco usa **dois baralhos e quatro coringas: 108 cartas**. O jogo é o *Burraco* italiano, e no Brasil se chama Buraco. Com dois jogadores, cada um recebe **13 cartas**. Dois montes extras de **11 cartas** (os *pozzetti*, no singular *pozzetto*) ficam separados, um para cada jogador. Uma carta é virada para começar o descarte e o resto é o monte.",
        },
        {
          type: "p",
          text: "O objetivo é marcar pontos baixando jogos e depois bater. Você joga até **2005 pontos** (ou uma partida rápida até 1005). Experimente os dois no [Buraco](/pt/jogos/buraco/) contra o Hops.",
        },
      ],
    },
    {
      heading: "Uma jogada em três passos",
      blocks: [
        {
          type: "ol",
          items: [
            "**Comprar.** Pegue a carta de cima do monte, ou pegue **todo o descarte** se a carta de cima puder ser usada agora em um jogo.",
            "**Baixar (opcional).** Baixe novos jogos da sua mão, ou junte cartas aos que já estão do seu lado da mesa.",
            "**Descartar.** Coloque uma carta virada para cima no descarte. Isso encerra a sua vez.",
          ],
        },
        {
          type: "tip",
          text: "Se você pegar o descarte, deve usar a carta de cima em um jogo na mesma vez. Todas as outras cartas do monte vão para a sua mão.",
        },
      ],
    },
    {
      heading: "O que conta como jogo",
      blocks: [
        {
          type: "p",
          text: "Um jogo tem **três ou mais cartas**. Existem dois tipos:",
        },
        {
          type: "ul",
          items: [
            "**Uma trinca:** o mesmo número, em naipes quaisquer (por exemplo, três reis).",
            "**Uma sequência:** o mesmo naipe em ordem (por exemplo, 4♥ 5♥ 6♥). O Ás pode ser baixo (A-2-3) ou alto (Q-K-A).",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "cards",
                columns: [
                  {
                    up: ["K♠", "K♥", "K♦"],
                  },
                ],
              },
              alt: "Três reis: uma trinca.",
              caption: "Uma trinca de reis.",
            },
            {
              diagram: {
                kind: "cards",
                columns: [
                  {
                    up: ["4♥", "5♥", "6♥", "7♥"],
                  },
                ],
              },
              alt: "Do quatro ao sete de copas: uma sequência.",
              caption: "Uma sequência de copas.",
            },
          ],
        },
      ],
    },
    {
      heading: "Curingas: coringas e 2",
      blocks: [
        {
          type: "p",
          text: "**Os coringas e os 2 são curingas** (a *pinella*). Um curinga pode ocupar o lugar de qualquer carta, mas um jogo pode ter **apenas um curinga**. Um 2 que está no seu lugar natural em uma sequência do próprio naipe (o 2♥ entre o A♥ e o 3♥) é uma carta normal, não um curinga.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["4♠", "5♠", "2♦", "7♠"],
              },
            ],
          },
          alt: "Quatro e cinco de espadas, um dois de ouros no lugar do seis, depois o sete.",
          caption: "O 2♦ ocupa o lugar do 6♠. Esta sequência é \"suja\": tem um curinga.",
        },
      ],
    },
    {
      heading: "Buraco: o jogo de 7 cartas",
      blocks: [
        {
          type: "p",
          text: "Quando um jogo chega a **7 cartas**, ele é um **buraco**. Você ganha um bônus: **+200 se não tiver curinga (limpo)** e **+100 se tiver (sujo)**. Você pode continuar juntando cartas a uma sequência até 14 cartas.",
        },
        {
          type: "p",
          text: "Mantenha os buracos limpos sempre que puder. Um buraco limpo vale o dobro de um sujo.",
        },
      ],
    },
    {
      heading: "O pozzetto e bater",
      blocks: [
        {
          type: "p",
          text: "Na primeira vez que a sua mão ficar vazia (ao baixar ou descartar a última carta), você pega o seu **pozzetto** (11 cartas) e continua jogando. Se a mão terminar e você nunca o tiver pegado, **perde 100 pontos**.",
        },
        {
          type: "p",
          text: "Para **bater** de vez você precisa de um **pozzetto já pego e de pelo menos um buraco** na mesa. Depois baixe ou descarte a última carta: você ganha **+100** e a mão é pontuada. As cartas que sobram na mão do adversário contam contra ele.",
        },
        {
          type: "tip",
          text: "Sem saber o que fazer? Toque em **Me ensina** no jogo: o Hops mostra se deve comprar ou pegar o descarte, quais cartas baixar e o que descartar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas cartas cada um recebe no Buraco para dois?",
      "13 cartas cada um, mais um pozzetto separado de 11 cartas para cada jogador.",
    ],
    [
      "Posso pegar o descarte quando eu quiser?",
      "Só quando a carta de cima puder ser usada na hora em um jogo, juntada a um jogo seu ou combinada com cartas da sua mão.",
    ],
    [
      "Quantos curingas um jogo pode ter?",
      "Um. Coringas e 2 são curingas, mas um jogo não pode ter dois deles.",
    ],
    [
      "O que preciso para bater?",
      "Você precisa ter pego o pozzetto e ter pelo menos um buraco (um jogo de 7 ou mais cartas) na mesa.",
    ],
    [
      "Qual é a diferença entre limpo e sujo?",
      "Um buraco limpo não tem curinga e vale +200; um sujo tem um curinga e vale +100.",
    ],
  ],
  related: ["burraco-rules", "burraco-scoring", "burraco-strategy"],
};

export default article;
