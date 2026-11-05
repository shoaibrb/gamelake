import type { TranslatedArticle } from "../types";

const PYRAMID = [
  ["Kh"],
  ["4c", "9s"],
  ["Qd", "7c", "2h"],
  ["5s", "Jd", "8h", "3c"],
  ["10s", "6d", "Ac", "9h", "Ks"],
  ["2s", "7h", "4d", "Qc", "10h", "6c"],
  ["8d", "5c", "Jh", "3d", "9c", "Ah", "Qs"],
];

const article: TranslatedArticle = {
  source: "how-to-play-pyramid-solitaire",
  slug: "como-jogar-paciencia-piramide",
  game: "pyramid",
  title: "Como jogar Paciência Pirâmide: regras e preparação",
  seoTitle: "Como jogar Paciência Pirâmide: regras | GameLake",
  description:
    "Regras da Paciência Pirâmide: as 28 cartas, pares que somam 13, os reis, o monte e o descarte, quantas voltas você pode dar e como se vence.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Na Paciência Pirâmide, **28 cartas ficam viradas para cima numa pirâmide de sete fileiras**, e o objetivo é limpá-la tirando **pares de cartas descobertas que somem 13**. O ás vale 1, o valete 11 e a dama 12, então os pares são A+Q, 2+J, 3+10, 4+9, 5+8 e 6+7, e **o rei (13) sai sozinho**. As outras 24 cartas formam um monte que você vira uma por uma para achar pares. Limpe as 28 cartas da pirâmide para vencer.",
  sections: [
    {
      heading: "A preparação",
      blocks: [
        {
          type: "p",
          text: "Usa-se um baralho comum de 52 cartas. Coloque **uma carta na fileira de cima, duas na seguinte, depois três**, e assim por diante até **sete na fileira de baixo**: 28 cartas no total, todas viradas para cima. Cada fileira se sobrepõe à de cima, então cada carta fica meio coberta pelas duas de baixo. As **24 cartas restantes** ficam viradas para baixo como monte.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PYRAMID, stock: 24, labels: ["Monte", "Descarte"] },
          alt: "Uma distribuição de Paciência Pirâmide: sete fileiras de cartas viradas para cima, de um rei no topo até sete cartas embaixo, com as cartas cobertas mais escuras. Abaixo, um monte virado para baixo e um descarte vazio.",
          caption: "A distribuição: 28 cartas em sete fileiras. No começo, só a fileira de baixo está descoberta (em claro); as cartas escuras estão cobertas.",
        },
      ],
    },
    {
      heading: "Valor das cartas e pares que somam 13",
      blocks: [
        {
          type: "table",
          head: ["Carta", "Valor", "Par"],
          rows: [
            ["Ás", "1", "Dama"],
            ["2", "2", "Valete"],
            ["3", "3", "10"],
            ["4", "4", "9"],
            ["5", "5", "8"],
            ["6", "6", "7"],
            ["Rei", "13", "Sai sozinho"],
          ],
          caption: "O naipe não importa: qualquer 5 combina com qualquer 8.",
        },
        {
          type: "tip",
          text: "Um jeito fácil de lembrar: o par de uma carta é 13 menos o valor dela. E o rei não precisa de nada.",
        },
      ],
    },
    {
      heading: "Quais cartas podem ser usadas?",
      blocks: [
        {
          type: "p",
          text: "Uma carta da pirâmide está **descoberta** (livre para jogar) quando não há nenhuma carta por cima dela, ou seja, quando as duas cartas logo abaixo, na fileira seguinte, já saíram. No começo só as sete cartas da fileira de baixo estão descobertas. Cada par que você tira pode liberar uma ou duas cartas acima.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 23,
            waste: "2c",
            labels: ["Monte", "Descarte"],
            ring: ["8d", "5c", "Ah", "Qs", "Jh", "2c"],
            pairs: [
              ["8d", "5c"],
              ["Ah", "Qs"],
              ["Jh", "2c"],
            ],
          },
          alt: "A mesma pirâmide com três pares ligados por linhas tracejadas verde-limão: o 8 e o 5 embaixo à esquerda, o ás e a dama embaixo à direita, e o valete de copas da fileira de baixo com o 2 de paus do descarte.",
          caption: "Três pares prontos: 8 + 5, ás + dama, e o valete com o 2 que acabou de ir para o descarte.",
        },
      ],
    },
    {
      heading: "O monte e o descarte",
      blocks: [
        {
          type: "p",
          text: "Quando precisar de uma carta nova, vire a carta de cima do monte para o **descarte**. A carta de cima do descarte está sempre disponível: forme um par com uma carta descoberta da pirâmide ou tire-a sozinha se for um rei.",
        },
        {
          type: "p",
          text: "Quando o monte acaba, você pode virar o descarte para formar um monte novo e passar por ele de novo. Quantas vezes depende das regras: na Pirâmide clássica costuma-se permitir uma ou duas voltas. No GameLake, o **Fácil** deixa você passar quantas vezes quiser, o **Médio** e a **partida do dia** permitem mais duas voltas e o **Difícil**, mais uma.",
        },
      ],
    },
    {
      heading: "Como se vence",
      blocks: [
        {
          type: "p",
          text: "Você vence quando **as 28 cartas da pirâmide saíram**. As cartas que sobram no monte ou no descarte não importam. Se acabarem as voltas e ainda houver cartas na pirâmide, a partida está perdida.",
        },
        {
          type: "p",
          text: "Muitas distribuições aleatórias da Pirâmide não têm solução nenhuma, e por isso o jogo tem fama de difícil. Cada distribuição do GameLake **foi verificada por um resolvedor** com as regras do seu nível, então todas podem ser limpas com as jogadas certas.",
        },
      ],
    },
    {
      heading: "Uma primeira partida, passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Tire os **reis** que estiverem descobertos. Eles não custam nada.",
            "Procure na fileira de baixo **pares dentro da pirâmide**: são as jogadas mais valiosas.",
            "Vire uma carta do monte. Se ela formar par com uma carta descoberta, tire as duas; se não, continue virando.",
            "Depois de cada par, veja o que você **descobriu**: uma carta nova pode formar par com outra que já estava livre.",
            "Quando o monte acabar, vire o descarte e continue, enquanto ainda tiver voltas.",
          ],
        },
        {
          type: "p",
          text: "Pronto para a tática? Nosso [guia de estratégia da Paciência Pirâmide](/pt/guias/estrategia-paciencia-piramide/) explica qual par tirar primeiro e como não ficar travado. Ou [jogue Paciência Pirâmide](/pt/jogos/paciencia-piramide/) agora e toque em **Me ensina** quando empacar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quais cartas somam 13 na Paciência Pirâmide?",
      "Ás + dama, 2 + valete, 3 + 10, 4 + 9, 5 + 8 e 6 + 7. O rei vale 13 sozinho e sai sozinho.",
    ],
    [
      "Quantas cartas tem a pirâmide?",
      "28, em sete fileiras, de uma carta no topo a sete embaixo. As outras 24 cartas formam o monte.",
    ],
    [
      "Dá para formar par com uma carta que cobre a outra?",
      "Não. As duas cartas precisam estar descobertas ao mesmo tempo, e uma carta só fica descoberta quando as duas de baixo já saíram.",
    ],
    [
      "Quantas vezes dá para passar pelo monte na Paciência Pirâmide?",
      "Depende das regras. As partidas clássicas permitem de uma a três voltas. No GameLake, o Fácil é ilimitado, o Médio e a partida do dia permitem mais duas voltas e o Difícil, mais uma.",
    ],
    [
      "É difícil vencer na Paciência Pirâmide?",
      "Com distribuições aleatórias, a maioria das partidas não tem solução. O GameLake só distribui partidas que um resolvedor provou que podem ser limpas, então todas podem ser vencidas.",
    ],
  ],
  related: ["pyramid-solitaire-strategy", "how-to-play-solitaire", "how-to-win-solitaire", "how-to-play-freecell"],
};

export default article;
