import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-strategy",
  slug: "estrategia-farkle",
  game: "farkle",
  title: "Estratégia do Farkle: quando jogar e quando guardar",
  seoTitle: "Estratégia do Farkle: quando jogar e guardar | GameLake",
  description:
    "Estratégia do Farkle com chances reais: o risco de Farkle com 1 a 6 dados, quais dados separar, quando guardar e como jogar a rodada final.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "A base da estratégia do Farkle é conhecer as chances: com **6 dados, um Farkle acontece só em cerca de 2%** das jogadas, com 5 dados em cerca de 8%, com 4 em cerca de 16%, com 3 em cerca de 28%, com **2 dados em 44%** e com **1 dado em 67%**. Então **continue jogando enquanto tiver 4 dados ou mais**, e com 2 ou menos, **guarde**, a não ser que o total da vez ainda seja pequeno. Não separe todos os dados que pontuam: separando menos (só um 1 em vez de um 1 e um 5), você fica com mais dados para jogar e vezes mais seguras.",
  sections: [
    {
      heading: "A chance de fazer Farkle",
      blocks: [
        {
          type: "table",
          head: ["Dados na jogada", "Chance de Farkle", "Em outras palavras"],
          rows: [
            ["6", "2,3%", "Cerca de 1 jogada em 43"],
            ["5", "7,7%", "Cerca de 1 em 13"],
            ["4", "15,7%", "Cerca de 1 em 6"],
            ["3", "27,8%", "Mais de 1 em 4"],
            ["2", "44,4%", "Quase metade"],
            ["1", "66,7%", "2 em 3"],
          ],
          caption: "A chance de uma jogada não ter nenhum dado que pontua, com a pontuação moderna mais comum.",
        },
        {
          type: "p",
          text: "Todo o resto sai desta tabela. Jogar seis ou cinco dados quase não custa nada, quatro é um risco justo, e dois ou um é cara ou coroa que você costuma perder. Lembre dela toda vez que for decidir.",
        },
      ],
    },
    {
      heading: "Separe menos, jogue mais",
      blocks: [
        {
          type: "p",
          text: "Você precisa separar pelo menos um dado que pontua a cada jogada, mas não todos. Muitas vezes o melhor é separar **só um**: o dado solto que vale mais, quase sempre um 1. Assim sobram mais dados para a próxima jogada, o que significa menos chance de Farkle e mais chance de uma combinação grande.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Guloso", dice: [1, 5, 2, 3, 6, 6], keep: [0, 1], pts: "150 · sobram 4" },
              { label: "Melhor", dice: [1, 5, 2, 3, 6, 6], keep: [0], dim: [1], pts: "100 · sobram 5" },
            ],
          },
          alt: "A mesma jogada duas vezes: 1, 5, 2, 3, 6, 6. Na fileira Guloso, o 1 e o 5 estão circulados, 150 pontos e sobram 4 dados. Na fileira Melhor, só o 1 está circulado e o 5 aparece apagado, 100 pontos e sobram 5 dados.",
          caption: "Separar o 5 rende 50 agora, mas deixa você jogando 4 dados (16% de Farkle) em vez de 5 (8%).",
        },
        {
          type: "p",
          text: "A exceção é quando separar tudo dá **dados quentes**: se os seis dados pontuam, separe todos e jogue seis de novo.",
        },
      ],
    },
    {
      heading: "Quando guardar",
      blocks: [
        {
          type: "p",
          text: "Uma regra simples que funciona bem para a maioria dos jogadores:",
        },
        {
          type: "table",
          head: ["Dados que sobram para jogar", "Guarde quando a vez tiver pelo menos…"],
          rows: [
            ["6", "Nunca: jogue sempre"],
            ["5", "cerca de 2.000"],
            ["4", "cerca de 1.000"],
            ["3", "cerca de 400"],
            ["2", "cerca de 300"],
            ["1", "cerca de 300"],
          ],
          caption: "Limites aproximados para guardar no meio de uma partida.",
        },
        {
          type: "p",
          text: "São pontos de partida, não leis. Quanto maior o total da vez, mais você tem a perder, e mais cuidado deve ter. E o placar importa ainda mais, como mostram as próximas seções.",
        },
      ],
    },
    {
      heading: "Jogue de olho no placar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Está atrás?** Arrisque mais. Uns 300 seguros não alcançam um jogador 3.000 pontos à frente; você precisa de vezes grandes.",
            "**Está na frente?** Guarde vezes menores e deixe os outros correrem os riscos para alcançar você.",
            "**Perto de 10.000?** Se for o primeiro, guarde assim que passar; aí todos os outros têm que superar você numa única vez.",
          ],
        },
      ],
    },
    {
      heading: "A rodada final",
      blocks: [
        {
          type: "p",
          text: "Quando alguém chega a 10.000, cada um dos outros tem mais uma vez. Nessa vez, os limites acima não importam nada: **você precisa passar o líder**, então continue jogando até conseguir. Guardar 800 quando você precisava de 1.200 é exatamente igual a um Farkle.",
        },
        {
          type: "p",
          text: "Se você é o líder, não há nada a fazer além de assistir. Por isso, perto do fim, pode valer a pena passar de 10.000 com uma boa margem antes de guardar.",
        },
      ],
    },
    {
      heading: "Atrás dos dados quentes",
      blocks: [
        {
          type: "p",
          text: "Com dois dados sobrando, a chance de Farkle é ruim, mas se os dois pontuarem você recebe os seis de volta. Com um dado só, um 1 ou um 5 (uma chance em três) faz o mesmo. No começo da vez, com um total pequeno, essa aposta pode valer a pena. No fim da vez, com 1.500 em jogo, quase nunca vale.",
        },
      ],
    },
    {
      heading: "Treine com Me ensina",
      blocks: [
        {
          type: "p",
          text: "Ative **Me ensina** no [Farkle do GameLake](/pt/jogos/farkle/) e o Hops diz quais dados separar e se é melhor jogar ou guardar, com a chance de Farkle em cada caso. No nível **Difícil**, o Hops joga para vencer: separa menos dados para jogar mais e ajusta quando guardar conforme os dados que sobraram e o placar de todos, então é um bom adversário para aprender. Para o básico, veja as [regras do Farkle](/pt/guias/regras-do-farkle/) e a [tabela de pontuação](/pt/guias/pontuacao-farkle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a chance de fazer Farkle?",
      "Cerca de 2,3% com 6 dados, 7,7% com 5, 15,7% com 4, 27,8% com 3, 44,4% com 2 e 66,7% com 1.",
    ],
    [
      "Quando parar de jogar no Farkle?",
      "Normalmente quando sobram 2 ou 3 dados e você tem algumas centenas de pontos ou mais. Com 4 dados ou mais, continue jogando, a não ser que a sua vez já esteja muito grande.",
    ],
    [
      "Vale a pena separar sempre todos os dados que pontuam?",
      "Não. Separando só o seu melhor dado, como um 1 sozinho, você fica com mais dados para jogar e diminui a chance de Farkle.",
    ],
    [
      "Qual é a melhor estratégia no fim do Farkle?",
      "Se alguém chegou a 10.000, continue jogando até passar dele: qualquer coisa menos é derrota. Se você está prestes a chegar primeiro a 10.000, tente passar com folga.",
    ],
  ],
  related: ["farkle-rules", "farkle-scoring", "ludo-strategy", "dominoes-strategy"],
};

export default article;
