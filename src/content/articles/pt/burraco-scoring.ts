import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-scoring",
  slug: "pontuacao-buraco",
  game: "burraco",
  title: "Pontuação do Buraco: valor das cartas, bônus e penalidades",
  seoTitle: "Pontuação do Buraco: valor das cartas e bônus | GameLake",
  description:
    "Como funciona a pontuação do Buraco: valor das cartas, +200 canastra limpa e +100 suja, +100 por bater, -100 sem morto e como se soma o total da mão.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**No Buraco você marca o valor de cada carta dos seus jogos, mais os bônus, menos as cartas que sobram na mão.** As cartas valem **Ás 15, 2 20, coringa 30, de 8 a Rei 10 e de 3 a 7 cinco**. Uma canastra limpa soma **200**, uma suja **100**, bater **100**, e você perde **100 se nunca pegou o morto**. Vence quem chegar primeiro a 2005 (1005 na partida rápida).",
  sections: [
    {
      heading: "Valor das cartas",
      blocks: [
        {
          type: "table",
          head: ["Carta", "Pontos"],
          rows: [
            ["Coringa", "30"],
            ["2", "20"],
            ["Ás", "15"],
            ["Rei, Dama, Valete, 10, 9, 8", "10"],
            ["7, 6, 5, 4, 3", "5"],
          ],
          caption:
            "Os mesmos valores contam a seu favor em um jogo e contra você na mão.",
        },
      ],
    },
    {
      heading: "Bônus e penalidades",
      blocks: [
        {
          type: "table",
          head: ["Evento", "Pontos"],
          rows: [
            ["Canastra limpa (7+ cartas, sem curinga)", "+200"],
            ["Canastra suja (7+ cartas com um curinga)", "+100"],
            ["Bater (encerrar a mão)", "+100"],
            ["Nunca pegou o morto", "−100"],
            ["Cada carta que sobra na mão", "− seu valor"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["4♥", "5♥", "6♥", "7♥", "8♥", "9♥", "10♥"],
              },
            ],
          },
          alt: "Uma sequência de sete copas, do quatro ao dez.",
          caption:
            "Uma canastra limpa: 5+5+5+5+10+10+10 = 50 pelas cartas, mais 200 = 250.",
        },
      ],
    },
    {
      heading: "Uma mão calculada",
      blocks: [
        {
          type: "p",
          text: "Suponha que você bateu com uma canastra limpa (250, como acima), uma trinca de três reis (30) e mais um jogo de 8♠ 9♠ 10♠ (30). Você também pegou o morto e não tem mais cartas na mão.",
        },
        {
          type: "ul",
          items: [
            "Cartas nos jogos: 50 + 30 + 30 = **110**",
            "Bônus de canastra limpa: **+200**",
            "Bater: **+100**",
            "Total: **410**",
          ],
        },
        {
          type: "p",
          text: "O adversário soma os próprios jogos e bônus e depois subtrai todas as cartas que ainda tem na mão. Uma mão cheia de figuras e coringas pode custar muito a ele.",
        },
      ],
    },
    {
      heading: "Ganhar a partida",
      blocks: [
        {
          type: "p",
          text: "A pontuação segue de mão em mão. A partida termina quando alguém chega a **2005** (ou **1005** na partida rápida); vence a maior pontuação. Jogue no [Buraco](/pt/jogos/buraco/) e veja [como ganhar no Buraco](/pt/guias/como-ganhar-no-buraco/) para fazer pontos mais rápido.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quanto vale uma canastra?",
      "Uma canastra limpa vale +200 e uma suja +100, além do valor das suas cartas.",
    ],
    [
      "Quanto vale um coringa no Buraco?",
      "30 pontos, a carta mais valiosa. Um 2 vale 20 e um Ás 15.",
    ],
    [
      "O que acontece se eu nunca pegar o morto?",
      "Você perde 100 pontos no fim da mão.",
    ],
    [
      "As cartas da minha mão contam contra mim?",
      "Sim, pelo valor de cada carta. Por isso convém baixar as cartas altas antes de a mão acabar.",
    ],
    [
      "Até quantos pontos se joga?",
      "2005 na partida completa, ou 1005 na partida rápida.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-strategy"],
};

export default article;
