import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-scoring",
  slug: "pontuacao-spades",
  game: "spades",
  title: "Pontuação do Spades: apostas, sobras e Nil",
  seoTitle: "Pontuação do Spades: apostas, sobras e Nil | GameLake",
  description:
    "Como funciona a pontuação no Spades: 10 pontos por vaza apostada, 1 por sobra, a penalidade de 100 a cada 10 sobras, Nil e Nil às cegas, com exemplos.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "No Spades, a dupla que faz pelo menos as vazas que apostou ganha **10 pontos por vaza apostada**, mais **1 ponto por vaza a mais** (uma sobra). A dupla que faz menos vazas do que apostou **perde 10 pontos por vaza apostada**. A cada **10 sobras, perde 100 pontos**. Um **Nil** cumprido vale +100 e um furado −100; o Nil às cegas dobra isso para 200.",
  sections: [
    {
      heading: "O contrato: as duas apostas da dupla somadas",
      blocks: [
        {
          type: "p",
          text: "O Spades é pontuado por dupla, não por jogador. Antes de jogar, cada um aposta um número de vazas, e as apostas dos dois parceiros são somadas no **contrato** da dupla. Se você aposta 4 e seu parceiro 3, a dupla precisa fazer pelo menos 7 das 13 vazas. Não importa qual dos dois faz.",
        },
        {
          type: "p",
          text: "A única exceção é o Nil, que é pontuado à parte (veja abaixo). Se você é novo no jogo, comece por [como jogar Spades](/pt/guias/como-jogar-spades/) e depois volte aqui.",
        },
      ],
    },
    {
      heading: "Cumprir o contrato",
      blocks: [
        {
          type: "p",
          text: "Se a sua dupla faz **pelo menos** tantas vazas quanto o contrato, ganha **10 pontos por vaza apostada**. As vazas além do contrato valem **1 ponto cada**. Essas vazas a mais se chamam **sobras** e também são anotadas num contador separado.",
        },
        {
          type: "table",
          head: ["Contrato", "Vazas feitas", "Pontos", "Sobras somadas"],
          rows: [
            ["7", "7", "70", "0"],
            ["7", "9", "72", "2"],
            ["4", "8", "44", "4"],
            ["10", "10", "100", "0"],
          ],
          caption: "Contrato cumprido: 10 por vaza apostada, 1 por vaza a mais.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", tags: ["aposta 4 → 5", "aposta 2 → 2", "aposta 3 → 4", "aposta 3 → 2"] },
          alt: "A mesa verde com a aposta de cada jogador e as vazas que fez, como aposta → vazas: você apostou 4 e fez 5, Pip apostou 2 e fez 2, Hops apostou 3 e fez 4, Shelly apostou 3 e fez 2.",
          caption: "Sua dupla apostou 7 e fez 9: 70 pontos e 2 sobras, 72. Pip e Shelly apostaram 5 e fizeram só 4: −50.",
        },
      ],
    },
    {
      heading: "Não cumprir o contrato",
      blocks: [
        {
          type: "p",
          text: "Se a sua dupla faz uma vaza a menos que o contrato que seja, vocês **perdem 10 pontos por vaza apostada**. As vazas que fizeram não pontuam e não contam como sobras. Aposte 8 e faça 7, e sua dupla marca **−80**.",
        },
        {
          type: "tip",
          text: "Ficar uma vaza abaixo custa o mesmo que ficar cinco abaixo, então quando o contrato já está perdido, jogue para atrapalhar a outra dupla: faça-a engolir sobras ou impeça que cumpra o dela.",
        },
      ],
    },
    {
      heading: "As sobras e a penalidade de 100",
      blocks: [
        {
          type: "p",
          text: "Cada sobra vale 1 ponto, então algumas vazas a mais parecem inofensivas. Mas as sobras se acumulam de uma mão para outra e, **toda vez que uma dupla chega a 10 sobras, perde 100 pontos** e o contador cai 10. Numa folha de pontos, o último algarismo do placar costuma mostrar as sobras: 352 são 350 pontos e 2 sobras.",
        },
        {
          type: "table",
          head: ["Mão", "Contrato", "Vazas", "Pontos", "Sobras", "Total"],
          rows: [
            ["1", "6", "9", "+63", "3", "63"],
            ["2", "5", "8", "+53", "6", "116"],
            ["3", "7", "9", "+72", "8", "188"],
            ["4", "4", "7", "+43, −100", "11 → 1", "131"],
          ],
          caption: "Apostando um pouco de menos em toda mão: três sobras na mão 4 passam o contador de 10 e custam 100 pontos.",
        },
        {
          type: "p",
          text: "Por isso os bons jogadores **apostam com precisão** e, quando o contrato já está garantido, perdem de propósito as vazas que faltam. No fim da partida, empurrar sobras para a outra dupla (deixá-la ganhar vazas que ela não quer) é uma tática de verdade.",
        },
      ],
    },
    {
      heading: "Nil: apostar zero e fazer zero",
      blocks: [
        {
          type: "p",
          text: "Um jogador pode apostar **Nil** e prometer não ganhar nenhuma vaza. O Nil é pontuado à parte, e a aposta do parceiro vira o contrato inteiro da dupla.",
        },
        {
          type: "ul",
          items: [
            "**Nil cumprido** (o jogador do Nil não fez nenhuma vaza): **+100**.",
            "**Nil furado** (fez uma ou mais): **−100**.",
            "As vazas do jogador do Nil **não ajudam** o contrato do parceiro. Contam como sobras da dupla.",
            "O contrato do parceiro é pontuado normalmente, cumprido ou não, além do Nil.",
          ],
        },
        {
          type: "table",
          head: ["Apostas", "Vazas", "Nil", "Contrato", "Total da mão"],
          rows: [
            ["Você Nil, Hops 5", "Você 0, Hops 6", "+100", "+51", "+151"],
            ["Você Nil, Hops 5", "Você 1, Hops 5", "−100", "+50, +1 sobra", "−49"],
            ["Você Nil, Hops 5", "Você 0, Hops 4", "+100", "−50", "+50"],
          ],
          caption: "O Nil e o contrato do parceiro são pontuados separadamente e depois somados.",
        },
      ],
    },
    {
      heading: "Nil às cegas",
      blocks: [
        {
          type: "p",
          text: "Um **Nil às cegas** é apostado antes de olhar as cartas. Vale **+200** se o jogador não fizer nenhuma vaza e **−200** se fizer alguma. Como é uma aposta arriscada demais, a maioria das mesas só a permite para uma dupla bem atrás no placar; no GameLake é uma opção que você pode ligar, disponível quando sua dupla está **100 pontos ou mais** atrás.",
        },
      ],
    },
    {
      heading: "Vencer e perder a partida",
      blocks: [
        {
          type: "ul",
          items: [
            "Vence a primeira dupla a chegar a **500 pontos** (250 na partida curta do GameLake).",
            "Se as duas duplas passarem da meta na mesma mão, vence a **maior pontuação**; um empate exato joga mais uma mão.",
            "Uma dupla que cai para **−200** perde a partida na hora.",
          ],
        },
        {
          type: "p",
          text: "Quer pôr a pontuação em prática? Nosso [guia de estratégia de Spades](/pt/guias/estrategia-spades/) explica como contar vazas, evitar sobras e derrubar a outra dupla.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantos pontos vale uma sobra no Spades?",
      "Um ponto cada. Mas a cada 10 sobras acumuladas a dupla perde 100 pontos, então normalmente vale a pena evitá-las.",
    ],
    [
      "O que acontece quando você chega a 10 sobras no Spades?",
      "Sua dupla perde 100 pontos e 10 sobras saem do contador. As que passarem de 10 contam para a próxima penalidade.",
    ],
    [
      "Quanto vale um Nil no Spades?",
      "100 pontos se o jogador do Nil não fizer nenhuma vaza, menos 100 se fizer uma ou mais. Um Nil às cegas vale 200 para um lado ou para o outro.",
    ],
    [
      "As vazas de quem apostou Nil contam para o parceiro?",
      "Não. Não contam para o contrato do parceiro; contam como sobras da dupla.",
    ],
    [
      "Quanto você marca se não cumprir no Spades?",
      "Menos 10 pontos por vaza que a dupla apostou. As vazas que vocês fizeram não pontuam nem contam como sobras.",
    ],
    [
      "Com quantos pontos se vence uma partida de Spades?",
      "Com 500 na partida padrão. Uma dupla que cai para −200 perde.",
    ],
  ],
  related: ["how-to-play-spades", "spades-strategy", "how-to-play-hearts"],
};

export default article;
