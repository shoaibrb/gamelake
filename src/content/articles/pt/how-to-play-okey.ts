import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-okey",
  slug: "como-jogar-okey",
  game: "okey",
  title: "Como jogar Okey: regras do jogo de pedras turco",
  seoTitle: "Como jogar Okey: regras, okey e pontuação | GameLake",
  description:
    "Regras do Okey para iniciantes: as 106 pedras, o indicador e o okey coringa, a distribuição, pegar e descartar, sequências, trincas, pares e pontuação.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Okey é um jogo de pedras turco para **quatro jogadores** com **106 pedras**: os números de 1 a 13 em quatro cores, duas de cada, mais dois falsos coringas. Cada jogador recebe 14 pedras (quem começa, 15). Na sua vez você **pega uma pedra** do centro ou a que o jogador da sua esquerda acabou de descartar, e depois **descarta uma**. O primeiro a arrumar suas **14 pedras em sequências e trincas**, ou em **sete pares**, ganha a mão. O **okey**, a pedra seguinte ao indicador virado para cima, é coringa.",
  sections: [
    {
      heading: "As pedras",
      blocks: [
        {
          type: "p",
          text: "Um jogo de Okey tem **106 pedras**: os números de **1 a 13** em **quatro cores** (vermelho, amarelo, azul e preto), **duas de cada**, o que dá 104, mais **dois falsos coringas** (em turco, sahte okey). Os jogadores se sentam em volta de uma mesa, cada um com seu suporte (ıstaka).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Vermelho", tiles: ["r1", "r2", "r3", "r4", "r5", "r6", "r7"] },
              { label: "Amarelo", tiles: ["y1", "y2", "y3", "y4", "y5", "y6", "y7"] },
              { label: "Azul", tiles: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"] },
              { label: "Preto", tiles: ["k1", "k2", "k3", "k4", "k5", "k6", "k7"] },
              { label: "Sahte okey", tiles: ["J", "J"] },
            ],
          },
          alt: "Pedras de Okey de 1 a 7 nas quatro cores: vermelho com um ponto, amarelo com um triângulo, azul com um quadrado e preto com um losango, e embaixo dois falsos coringas com uma estrela verde.",
          caption: "Quatro cores de 1 a 13 (aqui de 1 a 7), duas de cada pedra e dois falsos coringas.",
        },
      ],
    },
    {
      heading: "O indicador e o okey",
      blocks: [
        {
          type: "p",
          text: "Depois da distribuição, uma pedra é virada para cima: o **indicador** (gösterge). A pedra **seguinte na mesma cor** é o **okey** dessa mão, e as duas cópias dela são **coringas**: valem por qualquer pedra de que você precise. Depois do 13 vem o 1, então se o indicador é um 13 preto, o okey é o 1 preto.",
        },
        {
          type: "diagram",
          diagram: { kind: "okey", indicator: "y7", okey: "y8", rows: [{ tiles: ["b4", "b5", "y8", "b7"], sets: [[0, 3]] }], wild: ["0,2"] },
          alt: "O indicador, um 7 amarelo, com uma seta para o okey, um 8 amarelo com borda dourada. Embaixo, uma sequência de 4 azul, 5 azul, o 8 amarelo no lugar de um 6 azul e 7 azul, sublinhada em verde-limão.",
          caption: "Indicador 7 amarelo, então o okey é o 8 amarelo. Aqui ele faz o papel do 6 azul que falta.",
        },
        {
          type: "p",
          text: "Os dois **falsos coringas** não são coringas: cada um vale pelo **número e pela cor do próprio okey**. Com o 8 amarelo como okey, um falso coringa é simplesmente um 8 amarelo.",
        },
      ],
    },
    {
      heading: "A distribuição",
      blocks: [
        {
          type: "p",
          text: "Todas as pedras são embaralhadas viradas para baixo e empilhadas em montes. Quem começa recebe **15 pedras** e os outros **14**. As pedras que sobram formam o monte do centro. Quem começa abre o jogo **descartando** uma pedra, e assim também fica com 14.",
        },
      ],
    },
    {
      heading: "A sua vez: pegue uma, descarte uma",
      blocks: [
        {
          type: "ol",
          items: [
            "**Pegue uma pedra**: a de cima do monte do centro ou a que o jogador da sua **esquerda** acabou de descartar.",
            "**Arrume o seu suporte.** Vá juntando suas pedras em jogos.",
            "**Descarte uma pedra** virada para cima à sua direita. O próximo jogador pode pegá-la.",
          ],
        },
        {
          type: "p",
          text: "O jogo segue para a **direita** (sentido anti-horário), como é costume na Turquia. Você sempre termina a sua vez com 14 pedras.",
        },
      ],
    },
    {
      heading: "Sequências, trincas e pares",
      blocks: [
        {
          type: "ul",
          items: [
            "**Sequência (seri):** 3 ou mais pedras **da mesma cor em ordem**, como 4-5-6 vermelho. O 1 pode vir depois do 13 (12-13-1), mas a sequência não pode dar a volta (13-1-2 não vale).",
            "**Trinca (per):** 3 ou 4 pedras do **mesmo número em cores diferentes**, como 9 vermelho, 9 azul e 9 preto. Duas pedras da mesma cor não podem estar na mesma trinca.",
            "**Sete pares (çift):** em vez de sequências e trincas, você pode bater com **sete pares** de pedras idênticas.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Sequência", tiles: ["r4", "r5", "r6", "r7"], sets: [[0, 3]] },
              { label: "Seq. (13-1)", tiles: ["b12", "b13", "b1"], sets: [[0, 2]] },
              { label: "Trinca", tiles: ["r9", "b9", "k9"], sets: [[0, 2]] },
              { label: "Não é trinca", tiles: ["y3", "y3", "k3"] },
            ],
            warn: ["3,0", "3,1"],
          },
          alt: "Quatro fileiras. Uma sequência de 4, 5, 6 e 7 vermelhos. Uma sequência de 12, 13 e 1 azuis. Uma trinca de 9 vermelho, azul e preto. E 3 amarelo, 3 amarelo e 3 preto, com os dois 3 amarelos circulados em laranja.",
          caption: "Sequências são de uma cor e em ordem; trincas são de um número em cores diferentes. Dois 3 amarelos não podem ficar na mesma trinca.",
        },
      ],
    },
    {
      heading: "Bater",
      blocks: [
        {
          type: "p",
          text: "Quando, depois de pegar uma pedra, suas **14 pedras se encaixam todas em jogos** (ou em sete pares), coloque a 15ª pedra virada para baixo sobre o monte do centro e mostre o seu suporte: você **bateu** (bitirmek) e ganhou a mão.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            indicator: "k10",
            okey: "k11",
            rows: [
              { tiles: ["r3", "r4", "r5", "", "y7", "b7", "k7", "r7"], sets: [[0, 2], [4, 7]] },
              { tiles: ["b10", "k11", "b12", "b13", "", "k1", "k2", "k3"], sets: [[0, 3], [5, 7]], note: "✓" },
            ],
            wild: ["1,1"],
          },
          alt: "Um suporte completo com o indicador 10 preto e o okey 11 preto. Fileira de cima: 3-4-5 vermelhos e quatro 7 em quatro cores. Fileira de baixo: 10 azul, o okey 11 preto no lugar de um 11 azul, 12 azul, 13 azul, e depois 1-2-3 pretos. Todos os jogos estão sublinhados.",
          caption: "Catorze pedras em quatro jogos, com o okey preenchendo o buraco da sequência azul. Hora de bater.",
        },
        {
          type: "p",
          text: "Se o monte do centro acabar antes de alguém bater, a mão termina empatada e ninguém perde pontos.",
        },
      ],
    },
    {
      heading: "Pontuação",
      blocks: [
        {
          type: "p",
          text: "O Okey é pontuado de muitas formas, dependendo do café. A partida por pontos mais comum, usada no GameLake, funciona assim:",
        },
        {
          type: "table",
          head: ["O que aconteceu", "Cada um dos outros perde"],
          rows: [
            ["Uma batida normal", "2 pontos"],
            ["Bater descartando o okey", "4 pontos"],
            ["Bater com sete pares", "4 pontos"],
            ["Sete pares e descartar o okey", "8 pontos"],
            ["Mostrar o gêmeo do indicador na sua primeira vez", "1 ponto"],
          ],
          caption: "Todos começam com 20 pontos (10 numa partida curta).",
        },
        {
          type: "p",
          text: "A partida termina quando alguém chega a **0**, e vence o jogador com a **maior pontuação**.",
        },
      ],
    },
    {
      heading: "Mostrar o indicador",
      blocks: [
        {
          type: "p",
          text: "Se você tem a **outra cópia da pedra indicadora**, pode mostrá-la na sua **primeira vez**, e cada um dos outros jogadores perde 1 ponto. Depois da sua primeira vez já é tarde.",
        },
      ],
    },
    {
      heading: "Jogue Okey online",
      blocks: [
        {
          type: "p",
          text: "[O Okey do GameLake](/pt/jogos/okey/) coloca você à mesa com o Hops, o sapo, e os amigos dele da lagoa, Pip e Shelly, em três níveis. Toque em **Sequências**, **Trincas** ou **Pares** para ordenar o suporte, arraste as pedras para arrumá-las e toque em **Me ensina** para o Hops apontar a pedra que você deve pegar ou descartar. Você também pode convidar até três amigos online. Nosso [guia de estratégia de Okey](/pt/guias/estrategia-okey/) mostra como ganhar mais mãos.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas pedras tem o Okey?",
      "106: os números de 1 a 13 em quatro cores, duas de cada (104), mais dois falsos coringas.",
    ],
    [
      "Como saber qual é o okey?",
      "Olhe o indicador virado para cima. O okey é a pedra seguinte na mesma cor; depois do 13 vem o 1. As duas cópias do okey são coringas.",
    ],
    [
      "O que é o falso coringa no Okey?",
      "Uma pedra com uma estrela ou um trevo que vale pelo número e pela cor do próprio okey. Ele não é coringa.",
    ],
    [
      "O 13 e o 1 podem ficar na mesma sequência?",
      "Sim, 12-13-1 é uma sequência. Mas ela não pode dar a volta: 13-1-2 não vale.",
    ],
    [
      "Quantas pedras são necessárias para bater no Okey?",
      "Catorze pedras em sequências e trincas (ou sete pares), mais uma 15ª pedra que você coloca no centro para bater.",
    ],
    [
      "Okey é o mesmo que Okey 101?",
      "Não. No Okey 101 você baixa jogos na mesa quando eles somam 101 pontos. O Okey padrão se ganha completando o suporte inteiro.",
    ],
  ],
  related: ["okey-strategy", "how-to-play-dominoes", "how-to-play-mahjong-solitaire"],
};

export default article;
