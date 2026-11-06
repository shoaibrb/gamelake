import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "yatzy-strategy",
  slug: "estrategia-yatzy",
  game: "yatzy",
  title: "Estratégia de Yatzy: quais dados guardar e onde marcar",
  seoTitle: "Estratégia de Yatzy: quais dados guardar | GameLake",
  description: "Estratégia de Yatzy que funciona: como pegar o bônus de 63 pontos, quais dados guardar, quando buscar sequências e Yatzy, e qual casa sacrificar.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "A melhor estratégia de Yatzy é **buscar primeiro o bônus de cima**: faça três ou mais de cada número de Uns a Seis, porque esses 35 pontos costumam decidir a partida. **Guarde pares e trincas de números altos**, só busque sequências a partir de **quatro seguidos abertos dos dois lados** (2-3-4-5), guarde a **Chance** para uma jogada ruim no fim e, quando precisar marcar 0, **sacrifique os Uns ou, no fim da partida, o Yatzy**.",
  sections: [
    {
      heading: "1. O bônus de cima vem primeiro",
      blocks: [
        { type: "p", text: "O bônus de 35 pontos por 63 ou mais de Uns a Seis vale mais que um full house. **63 são exatamente três de cada número**, então pense em cada casa de cima como \"trinca ou melhor\". Tirar quatro de um número é um crédito que você pode gastar numa casa mais fraca: quatro 6 (24) são 6 acima da média, o suficiente para cobrir um 0 nos Uns." },
        {
          type: "table",
          head: ["Casa", "Média (três dados)", "Com quatro dados"],
          rows: [
            ["Uns", "3", "+1"],
            ["Dois", "6", "+2"],
            ["Três", "9", "+3"],
            ["Quatros", "12", "+4"],
            ["Cincos", "15", "+5"],
            ["Seis", "18", "+6"],
          ],
          caption: "Acompanhe quanto você está \"acima ou abaixo da média\": se estiver na média ou acima quando a parte de cima encher, o bônus é seu.",
        },
      ],
    },
    {
      heading: "2. O que guardar depois da primeira jogada",
      blocks: [
        {
          type: "ol",
          items: [
            "**Três ou quatro iguais:** guarde. Busque mais do mesmo; o resultado serve para uma casa de cima, Trinca, Quadra ou Yatzy.",
            "**Quatro em sequência abertos dos dois lados** (2-3-4-5): guarde. Um 1 ou um 6 faz sequência alta, cerca de 56% de chance em duas jogadas.",
            "**Dois pares:** guarde para o full house: cerca de 56% em duas jogadas.",
            "**Um par:** guarde o par (de preferência alto) e jogue três dados de novo.",
            "**Nada:** guarde o dado mais alto ou uma sequência curta e jogue o resto, ou marque Chance se for o fim da partida.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Sequência", dice: [2, 3, 4, 5, 5], keep: [0, 1, 2, 3], dim: [4], pts: "1 ou 6" },
              { label: "Par", dice: [6, 6, 1, 3, 4], keep: [0, 1], dim: [2, 3, 4], pts: "Seis" },
            ],
          },
          alt: "Duas jogadas de exemplo. Primeira: 2, 3, 4, 5, 5, guardando 2-3-4-5 e jogando um 5 de novo atrás de um 1 ou 6. Segunda: 6, 6, 1, 3, 4, guardando os dois 6.",
          caption: "Em cima: quatro em sequência abertos, guarde. Embaixo: um par e uma sequência curta; no começo da partida, os 6 valem mais.",
        },
      ],
    },
    {
      heading: "3. Sequências: busque as abertas",
      blocks: [
        { type: "p", text: "Uma sequência **aberta dos dois lados** (2-3-4-5) tem dois jeitos de fechar. Uma fechada (1-2-3-4 ou 3-4-5-6) tem só um, cerca de 31% de chance em duas jogadas. No começo da partida, nunca desfaça um par de 6 por três dados em sequência." },
        { type: "tip", text: "Sequência baixa e alta valem o mesmo sejam quais forem os números, então marque assim que tirar." },
      ],
    },
    {
      heading: "4. Buscando o Yatzy",
      blocks: [{ type: "p", text: "Guardando a cada jogada o número que mais aparece, você faz um Yatzy em **cerca de 4,6% das rodadas**, mais ou menos uma vez a cada 22 tentativas. Numa partida inteira a chance de ao menos um é melhor do que parece, porque as jogadas de trinca e quadra dão chances extras. No Yatzy clássico cada Yatzy extra vale +100, então vale a pena buscar quando a parte de cima está garantida." }],
    },
    {
      heading: "5. Onde marcar um zero",
      blocks: [
        {
          type: "ul",
          items: [
            "**Primeiro nos Uns.** Valem só 3 na média, então um 0 ali quase não afeta o bônus.",
            "**No Yatzy, no fim da partida.** Com duas ou três rodadas pela frente, a chance de mais um Yatzy é pequena.",
            "**Não na Chance.** A Chance é sua rede de segurança para uma jogada alta que não cabe em lugar nenhum; usá-la cedo por 14 pontos é desperdício.",
            "**A sequência baixa antes da alta** no Yatzy escandinavo, onde valem só 15 e 20.",
          ],
        },
        { type: "tip", text: "Pratique no [Yatzy do GameLake](/pt/jogos/yatzy/): o Me ensina diz quais dados guardar ou em que casa marcar, com o motivo. O Hops no Difícil joga pelo valor esperado, então se você ganhar dele está jogando bem. Novo no jogo? Comece por [como jogar Yatzy](/pt/guias/como-jogar-yatzy/)." },
      ],
    },
  ],
  faq: [
    ["Qual é a melhor estratégia no Yatzy?", "Buscar o bônus de cima com pelo menos três de cada número de Uns a Seis, guardar pares e trincas altos, buscar só sequências abertas, guardar a Chance para emergências e marcar zeros nos Uns ou, no fim, no Yatzy."],
    ["Qual é uma boa pontuação no Yatzy?", "No Yatzy clássico, 200 é uma partida sólida e 250 é muito boa. Com jogo perfeito a média fica um pouco acima de 250 pontos."],
    ["Qual a chance de tirar um Yatzy?", "Cerca de 1 em 1.296 numa só jogada de cinco dados, e cerca de 4,6% numa rodada completa de três jogadas guardando o número que mais aparece."],
    ["É melhor buscar sequência ou par?", "No começo da partida, guarde um par alto em vez de três dados em sequência. Guarde quatro em sequência se estiverem abertos dos dois lados (como 2-3-4-5): fecham cerca de 56% das vezes em duas jogadas."],
    ["Quando usar a Chance no Yatzy?", "No fim da partida, numa jogada alta (20 ou mais) que não cabe em nenhuma casa vazia. Usá-la cedo com um total baixo desperdiça sua rede de segurança."],
  ],
  related: ["how-to-play-yatzy", "farkle-strategy", "shut-the-box-strategy"],
};

export default article;
