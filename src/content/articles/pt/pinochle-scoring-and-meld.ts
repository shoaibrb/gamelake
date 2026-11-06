import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-scoring-and-meld",
  slug: "pontuacao-pinochle",
  game: "pinochle",
  title: "Pontuação do Pinochle e tabela de combinações",
  seoTitle: "Pinochle: pontuação e combinações | GameLake",
  description: "A pontuação do Pinochle explicada: a tabela de combinações com duplas, como contam as vazas, quando a dupla não cumpre o lance e uma mão resolvida.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "No Pinochle cada mão marca **combinações + vazas**. As combinações são contadas com as cartas da sua mão depois de escolhido o trunfo (uma sequência A-10-K-Q-J de trunfo vale **150**, um pinochle **40**, quatro ases **100**). As vazas dão pontos: cada **ás, dez e rei que você ganha vale 10**, mais **10 pela última vaza**, 250 no total. A dupla do leilão precisa cumprir o lance ou **perde o valor dele**.",
  sections: [
    {
      heading: "A tabela de combinações",
      blocks: [
        {
          type: "table",
          head: ["Classe", "Combinação", "Simples", "Dupla"],
          rows: [
            ["Trunfo", "Sequência (A 10 K Q J de trunfo)", "150", "1.500"],
            ["Trunfo", "Casamento real (K Q de trunfo)", "40", "80"],
            ["Trunfo", "Dix (9 de trunfo)", "10 cada", "20"],
            ["Quatro iguais", "Quatro ases", "100", "1.000"],
            ["Quatro iguais", "Quatro reis", "80", "800"],
            ["Quatro iguais", "Quatro damas", "60", "600"],
            ["Quatro iguais", "Quatro valetes", "40", "400"],
            ["Pinochle", "Q♠ + J♦", "40", "300"],
            ["Casamento", "K Q de um naipe que não é trunfo", "20", "40"],
          ],
          caption: "Valores comuns nos EUA. Uma carta pode pontuar em classes diferentes, mas não duas vezes na mesma classe.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["A♥", "10♥", "K♥", "Q♥", "J♥"] }] },
          alt: "Ás, dez, rei, dama e valete de copas.",
          caption: "Uma sequência de copas quando copas é trunfo: 150. O rei e a dama não contam também como casamento real.",
        },
      ],
    },
    {
      heading: "As vazas",
      blocks: [{ type: "p", text: "Depois das vazas, conte **10 pontos para cada ás, dez e rei** que sua dupla ganhou. São 24 cartas que pontuam (240) mais **10 pela última vaza**, então as duas duplas dividem 250 em cada mão." }],
    },
    {
      heading: "Cumprir ou não cumprir o lance",
      blocks: [
        {
          type: "table",
          head: ["Situação", "Dupla do leilão", "Outra dupla"],
          rows: [
            ["Combinações + vazas ≥ lance", "Marca combinações + vazas", "Marca suas combinações + vazas"],
            ["Combinações + vazas < lance", "Perde o lance (−lance)", "Marca suas combinações + vazas"],
            ["Uma dupla não ganha nenhuma vaza", "Perde também as combinações", "—"],
          ],
        },
      ],
    },
    {
      heading: "Um exemplo resolvido",
      blocks: [
        { type: "p", text: "Sua dupla dá um lance de **300** com copas de trunfo. Você baixa uma sequência (150) e sua parceira um pinochle (40): **190 em combinações**. Nas vazas vocês ganham 13 cartas que pontuam mais a última vaza: **140**. Total 330 ≥ 300, então vocês marcam 330. Se tivessem feito só 100 nas vazas (290 no total), não teriam cumprido e marcariam **−300**." },
        { type: "tip", text: "Antes do lance, some suas combinações e conte com mais 20 a 40 do parceiro. Entre duplas parelhas, as vazas costumam ficar em torno de 125 para cada lado." },
      ],
    },
  ],
  faq: [
    ["Quanto vale uma sequência no Pinochle?", "150 pontos: ás, dez, rei, dama e valete de trunfo. Duas sequências (sequência dupla) valem 1.500."],
    ["Quanto vale um pinochle?", "A dama de espadas com o valete de ouros vale 40; um pinochle duplo, 300."],
    ["O que significa não cumprir o lance?", "A dupla do leilão não chegou ao lance, então perde o valor dele e não marca mais nada nessa mão."],
    ["Quantas cartas pontuam nas vazas?", "Vinte e quatro ases, dez e reis que valem 10 cada, mais 10 pela última vaza: 250 por mão."],
  ],
  related: ["how-to-play-pinochle", "pinochle-bidding-strategy", "spades-scoring"],
};

export default article;
