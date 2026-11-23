import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "como-jogar-101-okey",
  game: "okey101",
  title: "Como jogar 101 Okey: regras, abertura e pontos",
  seoTitle: "Como jogar 101 Okey: regras e pontos | GameLake",
  description: "Regras do 101 Okey: as 106 pedras e o okey, comprar e descartar, sequências, trincas e pares, abrir com 101 pontos, acrescentar à mesa, multas e pontos.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "O 101 Okey é um jogo turco de pedras para **quatro jogadores** com **106 pedras**. Cada um recebe **21 pedras** (quem começa, 22). Na sua vez você **compra**, baixa jogos na mesa se puder e **descarta uma**. Você **abre** baixando numa rodada sequências e trincas de **101 pontos ou mais**, ou **cinco pares**; depois pode acrescentar a qualquer jogo da mesa. Quem baixa tudo primeiro vence a mão, e o **menor total** vence a partida.",
  sections: [
    {
      heading: "As pedras e o okey",
      blocks: [
        {
          type: "p",
          text: "Joga-se com um jogo de Okey comum: **106 pedras**, de **1 a 13** em vermelho, amarelo, azul e preto, **duas de cada**, e **dois coringas falsos**. Uma pedra é virada como **indicador**; a seguinte da mesma cor é o **okey**, e suas duas cópias são coringas. Os coringas falsos valem como a pedra do okey.",
        },
        {
          type: "ul",
          items: [
            "Quem começa recebe **22 pedras**, os outros **21**; sobram umas vinte no meio.",
            "O jogo segue para a direita. Quem começa baixa jogos (se puder) e descarta sem comprar.",
            "[Jogue 101 Okey](/pt/jogos/101-okey/) grátis online, sozinho ou em duplas.",
          ],
        },
      ],
    },
    {
      heading: "Uma rodada",
      blocks: [
        {
          type: "p",
          text: "Cada vez tem três passos: comprar uma pedra, baixar jogos se quiser e puder, e descartar uma pedra para o jogador à sua direita.",
        },
        {
          type: "ul",
          items: [
            "**Compre** do meio, ou pegue a pedra que o jogador à esquerda acabou de descartar, só se **usá-la na mesa nessa vez**.",
            "**Baixe** jogos ou acrescente pedras à mesa (depois de abrir).",
            "**Descarte** uma pedra. Toda vez termina com um descarte.",
          ],
        },
      ],
    },
    {
      heading: "Sequências, trincas e pares",
      blocks: [
        {
          type: "ul",
          items: [
            "**Sequência**: três ou mais pedras seguidas da mesma cor, como vermelho 4-5-6-7. O **1 só vale embaixo**: 12-13-1 não conta.",
            "**Trinca**: três ou quatro pedras do mesmo número em cores diferentes.",
            "**Par**: duas pedras iguais. Só contam se você abrir com pares.",
            "O coringa pode ocupar qualquer lugar numa sequência ou trinca.",
          ],
        },
      ],
    },
    {
      heading: "Abrir com 101",
      blocks: [
        {
          type: "p",
          text: "Antes de mexer na mesa você precisa **abrir**: numa vez, baixe sequências e trincas cujos números somem **101 ou mais** (o coringa vale a pedra que substitui), ou **cinco pares**, e aí joga com pares a mão inteira.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Sequência · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Trinca · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Sequência · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "Uma abertura de três jogos: vermelho 10-11-12-13 (46 pontos), uma trinca de 12 preto, azul e amarelo (36) e azul 7, o okey e azul 9, com o okey no lugar do azul 8 (24). Ao todo, 106 pontos.",
          caption: "Três jogos que somam 106: o bastante para abrir. O okey (aqui o amarelo 13) substitui o azul 8.",
        },
        {
          type: "ul",
          items: [
            "Os pontos são os números das pedras: uma trinca de 13 vale 39; a sequência 1-2-3, só 6.",
            "Se você baixar **todas as pedras menos uma** numa só vez, pode abrir com menos de 101. Bater assim (elden) vale em dobro.",
            "No jogo, toque nas pedras e em Baixar para pô-las na bandeja; toque em Abrir quando marcar 101.",
          ],
        },
      ],
    },
    {
      heading: "Depois de abrir",
      blocks: [
        {
          type: "ul",
          items: [
            "Baixe mais jogos do seu tipo nas vezes seguintes.",
            "**Acrescente** pedras a qualquer sequência ou trinca da mesa, sua ou de outro.",
            "Ninguém acrescenta a pares, e um coringa na mesa não sai do lugar.",
            "Guarde uma pedra para descartar: você bate baixando tudo menos uma e descartando a última.",
          ],
        },
      ],
    },
    {
      heading: "Multas e pontos",
      blocks: [
        {
          type: "p",
          text: "A pontuação é como no golfe: **menos é melhor**. Cada mão soma ao seu total e o menor total vence.",
        },
        {
          type: "ul",
          items: [
            "Quem vence a mão marca **−101**.",
            "Os outros somam **os números que sobraram**; um coringa que sobra vale **101**. Quem **não abriu** marca **202**.",
            "Bater descartando o **okey**, ou depois de abrir com **pares**, dobra tudo (os dois: quatro vezes).",
            "**Elden** (tudo numa vez): −202 para quem bate, 404 para os outros.",
            "**Multa de 101**: descartar um coringa ou uma pedra que encaixa na mesa.",
            "Se o meio acabar, ninguém vence a mão: cada um soma o que tem, 202 se não abriu.",
          ],
        },
      ],
    },
    {
      heading: "Em duplas (eşli)",
      blocks: [
        {
          type: "p",
          text: "Em duplas, quem senta frente a frente forma um time: você e Pip contra Hops e Shelly. Cada um pontua normalmente, o parceiro de quem bateu marca **0** naquela mão e vence o time com menor total.",
        },
      ],
    },
    {
      heading: "Dicas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Conte antes de abrir**: arrume o suporte em jogos e some.",
            "**Pedras altas abrem mais rápido**, mas custam mais se sobrarem.",
            "**Guarde o okey** para a abertura e nunca o descarte: são 101 pontos.",
            "**Olhe a mesa antes de descartar**: uma pedra que encaixa é um presente de 101.",
            "**Pares são uma aposta**: abrem rápido, mas o que sobrar conta em dobro.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["Quantas pedras cada um recebe no 101 Okey?", "21, e quem começa recebe 22: baixa jogos se puder e descarta sem comprar."],
    ["Dá para abrir com menos de 101 pontos?", "Só se você baixar todas as pedras menos uma na mesma vez e bater (elden). Senão precisa de 101 pontos ou cinco pares."],
    ["Posso pegar a pedra que meu vizinho descartou?", "Sim, a que o jogador à sua esquerda acabou de descartar, mas só se usá-la na mesa nessa mesma vez."],
    ["101 é a mesma coisa que Okey?", "Não. No Okey comum você bate com 14 pedras arrumadas no suporte, sem baixar nada. No 101 você abre na mesa, acrescenta aos jogos e pontua o que sobra."],
  ],
};

export default article;
