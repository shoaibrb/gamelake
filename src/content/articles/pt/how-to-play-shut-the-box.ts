import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-shut-the-box",
  slug: "como-jogar-feche-a-caixa",
  game: "shutthebox",
  title: "Como jogar Feche a Caixa (Shut the Box): regras",
  seoTitle: "Como jogar Feche a Caixa: regras | GameLake",
  description: "Regras do Feche a Caixa (Shut the Box): jogue dois dados, feche peças que somam o resultado, quando usar um dado, como pontuar e como ganhar.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jogar Feche a Caixa (Shut the Box), **jogue dois dados e feche peças abertas que somam o total**: um 8 pode fechar o 8, ou o 6 e o 2, ou o 5, o 2 e o 1. Continue jogando até nenhuma combinação de peças abertas somar o resultado; seus pontos são a **soma das peças que ficaram abertas**, e ganha quem tiver menos. **Fechou todas as peças, ganhou na hora.** Depois que o 7, o 8 e o 9 estão fechados, você pode jogar um dado só.",
  sections: [
    {
      heading: "O que você precisa",
      blocks: [
        { type: "p", text: "Uma caixa com nove peças numeradas (de 1 a 9) e dois dados. [Jogue Feche a Caixa online](/pt/jogos/feche-a-caixa/) e a caixa, os dados e a contagem ficam por conta do jogo." },
        {
          type: "ul",
          items: [
            "Joga quem quiser, cada um na sua vez, uma rodada cada.",
            "Todas as peças começam abertas (em pé).",
            "Cada um joga até travar; então as peças abertas são contadas.",
          ],
        },
      ],
    },
    {
      heading: "Uma vez, passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Jogue os dois dados e some.",
            "Feche **quaisquer peças abertas que somam esse total**. Uma, duas, três ou quatro peças: tanto faz, desde que a soma seja exata.",
            "Jogue de novo e repita.",
            "Quando **nenhuma combinação de peças abertas** soma o resultado, sua vez acaba.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Jogada", dice: [5, 3], pts: "= 8" }] },
          alt: "Dois dados mostrando 5 e 3, total 8.",
          caption: "Um 8: você pode fechar o 8, ou 7 + 1, 6 + 2, 5 + 3, ou 5 + 2 + 1, e assim por diante.",
        },
        {
          type: "table",
          head: ["Resultado", "Formas de fechar (caixa cheia)"],
          rows: [
            ["4", "4 · 3 + 1"],
            ["7", "7 · 6 + 1 · 5 + 2 · 4 + 3 · 4 + 2 + 1"],
            ["8", "8 · 7 + 1 · 6 + 2 · 5 + 3 · 5 + 2 + 1 · 4 + 3 + 1"],
            ["12", "9 + 3 · 8 + 4 · 7 + 5 · 9 + 2 + 1 …"],
          ],
          caption: "Você escolhe qual combinação fechar. A escolha faz diferença: veja o guia de estratégia.",
        },
      ],
    },
    {
      heading: "Jogando um dado só",
      blocks: [{ type: "p", text: "Quando o **7, o 8 e o 9 estão fechados**, o resto da caixa soma 21 ou menos, e você pode jogar **um dado em vez de dois**. Com só peças pequenas sobrando, um dado costuma ser a melhor escolha, porque dois dados nunca dão 1 e raramente dão 2 ou 3." }],
    },
    {
      heading: "Pontos e vitória",
      blocks: [
        { type: "p", text: "Quando sua vez acaba, some as peças que ficaram abertas: esses são seus pontos. Peças 1, 2 e 4 abertas valem 7. Depois que todos jogaram, **ganha quem tiver menos pontos**." },
        { type: "p", text: "Se você fecha **todas as peças**, você **fechou a caixa**: ganha a rodada na hora, com 0 pontos." },
        { type: "tip", text: "Alguns jogadores leem as peças abertas como um número (1, 2 e 4 abertas = 124). O GameLake soma as peças, que é a forma mais comum." },
      ],
    },
    {
      heading: "Resumo das regras",
      blocks: [
        {
          type: "table",
          head: ["Regra", "GameLake"],
          rows: [
            ["Peças", "1 a 9"],
            ["Dados", "Dois; um só depois que 7, 8 e 9 estão fechados"],
            ["Peças por jogada", "Quaisquer peças abertas que somam exatamente o resultado"],
            ["Fim da vez", "Nenhuma combinação de peças abertas soma o resultado"],
            ["Pontos", "Soma das peças abertas; ganha quem tiver menos"],
            ["Fechar a caixa", "Todas as peças fechadas: vitória na hora"],
          ],
        },
      ],
    },
  ],
  faq: [
    ["O que acontece se você fecha a caixa?", "Você ganha na hora, com 0 pontos. Jogando bem, isso acontece em cerca de 1 partida a cada 10."],
    ["Dá para fechar mais de duas peças de uma vez?", "Sim. Vale qualquer número de peças abertas, desde que somem exatamente o resultado: um 10 pode ser 4 + 3 + 2 + 1."],
    ["Quando dá para jogar um dado só?", "Quando o 7, o 8 e o 9 estão todos fechados. Você ainda pode escolher dois dados, se preferir."],
    ["Quantas pessoas podem jogar Feche a Caixa?", "Quantas quiserem, uma depois da outra. No GameLake você joga sozinho, contra o Hops, com amigos no mesmo aparelho ou com até quatro pessoas online."],
  ],
  related: ["shut-the-box-strategy", "farkle-rules", "farkle-strategy"],
};

export default article;
