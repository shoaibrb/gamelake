import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "batak-strategy",
  slug: "estrategia-batak",
  game: "batak",
  title: "Estratégia de Batak: como dar lances e ganhar",
  seoTitle: "Estratégia de Batak: dicas de lance e jogo | GameLake",
  description:
    "Dicas de Batak que funcionam: conte as vazas antes do lance, escolha bem o trunfo, suba o leilão com cuidado, afunde o dono do lance e jogue bem em duplas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Um bom Batak começa com uma contagem honesta de vazas: conte uma vaza para cada **ás**, para cada **rei com o ás ou com outra carta ao lado**, para cada **trunfo alto**, e mais uma para **cada trunfo além do quinto**. Dê só o lance que você consegue contar e escolha como trunfo o naipe com **mais cartas e as mais altas**. Quando outro ganha o leilão, **jogue junto com os outros para afundá-lo**: guarde seus ases para os naipes dele e trunfe as cartas vencedoras dele.",
  sections: [
    {
      heading: "1. Conte suas vazas antes do lance",
      blocks: [
        {
          type: "p",
          text: "Imagine seu melhor naipe como trunfo e conte as cartas que vão ganhar quase com certeza:",
        },
        {
          type: "table",
          head: ["Cartas", "Vazas"],
          rows: [
            ["Um ás fora do trunfo", "1"],
            ["Um rei com o ás, ou com mais uma carta", "1 (com o ás), cerca de ½ (protegido)"],
            ["Ás, rei e dama de trunfo", "1 cada"],
            ["Cada trunfo além do quinto", "1"],
            ["Um naipe vazio (nenhuma carta)", "cerca de 1, se sobrarem trunfos"],
          ],
          caption: "Uma contagem aproximada de vazas no Batak. Arredonde para baixo.",
        },
        {
          type: "tip",
          text: "Afundar custa o lance inteiro, enquanto um lance cauteloso que você supera ainda marca cada vaza feita. Na dúvida, dê um a menos.",
        },
      ],
    },
    {
      heading: "2. Escolha o trunfo pelo tamanho, depois pela força",
      blocks: [
        {
          type: "p",
          text: "Seis trunfos pequenos costumam valer mais que quatro grandes: com um naipe longo você continua trunfando muito depois que os outros acabaram. Se dois naipes têm o mesmo tamanho, escolha o de cartas mais altas. E lembre que os outros precisam trunfar quando não têm o naipe, então um trunfo longo também os obriga a gastar os próprios trunfos.",
        },
      ],
    },
    {
      heading: "3. Use a regra de jogar mais alto",
      blocks: [
        {
          type: "p",
          text: "Como os jogadores precisam jogar mais alto quando podem, sair com uma **carta baixa** de um naipe obriga os outros a gastar as cartas altas. Já sair primeiro com o seu **ás** deixa todo mundo guardar as deles. Saia com cartas baixas dos naipes longos para tirar as figuras dos adversários, e depois recolha suas vazas certas.",
        },
      ],
    },
    {
      heading: "4. Com o lance, puxe trunfos cedo",
      blocks: [
        {
          type: "p",
          text: "Assim que o trunfo quebrar, saia de trunfo para tirar os trunfos dos outros jogadores. Depois disso, seus ases e reis dos outros naipes ficam a salvo de serem trunfados. Conte os trunfos que caem: são 13, e você deve saber quando os seus são os únicos que restam.",
        },
      ],
    },
    {
      heading: "5. Sem o lance, joguem juntos",
      blocks: [
        {
          type: "p",
          text: "No Batak com leilão, todos menos o dono do lance ganham quando ele afunda. Guarde seus ases para os naipes laterais dele, trunfe as cartas vencedoras dele quando puder e evite sair nos naipes em que ele é forte. Cada vaza que você faz também é um ponto para você.",
        },
      ],
    },
    {
      heading: "6. Suba o leilão com cuidado",
      blocks: [
        {
          type: "p",
          text: "Subir o lance de alguém em um obriga essa pessoa a ir mais alto ou deixar o leilão com você. É uma boa jogada quando a sua contagem está perto, e perigosa quando não está: quem deu as cartas e é obrigado a ficar com o leilão no mínimo muitas vezes afunda. No fim da partida, se você está bem à frente, passar e recolher suas próprias vazas muitas vezes basta.",
        },
      ],
    },
    {
      heading: "7. Batak em duplas: conte as duas mãos",
      blocks: [
        {
          type: "p",
          text: "No Batak em duplas, as suas vazas e as do seu parceiro contam juntas, então o lance mínimo de 7 é uma meta da dupla. Preste atenção ao lance do parceiro: se o Hops dá um lance alto, seus ases fazem parte da conta dele. Não ganhe vazas que o seu parceiro já está ganhando; jogue uma carta baixa e guarde as altas para depois.",
        },
        {
          type: "p",
          text: "Treine tudo isso no [Batak do GameLake](/pt/jogos/batak/): **Me ensina** sugere um lance, um trunfo ou uma carta e explica por quê. Para as regras, veja [como jogar Batak](/pt/guias/como-jogar-batak/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como saber quanto dar de lance no Batak?",
      "Conte ases, reis protegidos, trunfos altos e uma vaza para cada trunfo além do quinto, e dê esse número ou um a menos.",
    ],
    [
      "Qual naipe escolher de trunfo no Batak?",
      "O seu naipe mais longo e, se dois tiverem o mesmo tamanho, o que tiver as cartas mais altas.",
    ],
    [
      "Como fazer o dono do lance afundar no Batak?",
      "Guarde seus ases para os naipes laterais dele, trunfe as cartas vencedoras dele quando você não tiver o naipe e não saia no naipe mais forte dele.",
    ],
    [
      "É melhor sair com carta alta ou baixa no Batak?",
      "Muitas vezes com baixa: a regra de jogar mais alto faz os outros usarem as cartas grandes, e as suas cartas altas ganham depois.",
    ],
  ],
  related: ["how-to-play-batak", "spades-strategy", "hearts-strategy"],
};

export default article;
