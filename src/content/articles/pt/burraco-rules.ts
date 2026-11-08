import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-rules",
  slug: "regras-do-buraco",
  game: "burraco",
  title: "Regras do Buraco: jogos, curingas, descarte e como bater",
  seoTitle: "Regras do Buraco: jogos, curingas e bater | GameLake",
  description:
    "As regras completas do Buraco (canastra) para dois jogadores: distribuição, sequências e trincas, coringas e 2, pegar o descarte, o pozzetto e como termina a mão.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**O Buraco se joga com 108 cartas (dois baralhos e quatro coringas).** Cada jogador recebe 13 cartas e um pozzetto de 11. Na sua vez você compra ou pega o descarte, pode baixar jogos e deve descartar. Os jogos são trincas do mesmo número ou sequências do mesmo naipe, **com pelo menos 3 cartas e no máximo um curinga** (coringas e 2). Você só pode bater depois de pegar o pozzetto e com um buraco (7 ou mais cartas) na mesa.",
  sections: [
    {
      heading: "A distribuição",
      blocks: [
        {
          type: "p",
          text: "Embaralhe os dois baralhos com os quatro coringas. Dê **13 cartas a cada jogador** e depois dois montes separados de **11 cartas** (os pozzetti). Vire uma carta para começar o descarte. O resto forma o monte. Começa quem não deu as cartas.",
        },
      ],
    },
    {
      heading: "Uma jogada",
      blocks: [
        {
          type: "ol",
          items: [
            "**Compre** uma carta do monte, ou pegue todo o descarte.",
            "**Baixe** quantos jogos quiser, ou nenhum.",
            "**Descarte** exatamente uma carta (a menos que fosse a última e você bata).",
          ],
        },
        {
          type: "p",
          text: "Se o monte acabar e a carta de cima do descarte não puder ser usada, a mão termina e é pontuada.",
        },
      ],
    },
    {
      heading: "Jogos válidos",
      blocks: [
        {
          type: "table",
          head: ["Jogo", "Regra", "Exemplo"],
          rows: [
            [
              "Trinca",
              "3 ou mais cartas do mesmo número, em naipes quaisquer",
              "7♠ 7♥ 7♦",
            ],
            [
              "Sequência",
              "3 ou mais cartas do mesmo naipe em ordem; Ás baixo (A-2-3) ou alto (Q-K-A), nunca os dois",
              "8♣ 9♣ 10♣ J♣",
            ],
            [
              "Curinga",
              "Um coringa ou um 2 pode ocupar o lugar de qualquer carta; só um por jogo",
              "9♥ 10♥ 2♠ Q♥",
            ],
          ],
          caption:
            "Um 2 no seu lugar natural em uma sequência do próprio naipe é uma carta normal.",
        },
        {
          type: "p",
          text: "Você pode juntar cartas aos seus próprios jogos a qualquer momento da sua vez. Não pode juntar aos jogos do adversário. Uma sequência pode chegar a 14 cartas.",
        },
      ],
    },
    {
      heading: "Pegar o descarte",
      blocks: [
        {
          type: "p",
          text: "Você pode pegar todo o monte **só se a carta de cima puder ser usada na hora**: juntada a um jogo que você já tem, ou baixada em um jogo novo com duas cartas da sua mão. Esse jogo deve ser feito na mesma vez. Se a carta de cima for um curinga, ela ainda precisa entrar em um jogo válido.",
        },
        {
          type: "tip",
          text: "Um monte grande vale muitas cartas, mas pegá-lo dá ao adversário um descarte novo para começar. Veja quantas cartas você ganha antes de pegar.",
        },
      ],
    },
    {
      heading: "Buracos",
      blocks: [
        {
          type: "p",
          text: "Um jogo de **7 ou mais cartas é um buraco**. Sem nenhum curinga é um **buraco limpo**, com um é um **buraco sujo**. Veja os bônus em [Pontuação do Buraco](/pt/guias/pontuacao-buraco/).",
        },
      ],
    },
    {
      heading: "O pozzetto",
      blocks: [
        {
          type: "p",
          text: "Cada lado tem um pozzetto. Na primeira vez que a sua mão ficar vazia (ao baixar ou ao descartar a última carta), você o pega e continua. Se uma mão terminar e você nunca tiver pego o pozzetto, perde **100 pontos**.",
        },
      ],
    },
    {
      heading: "Bater",
      blocks: [
        {
          type: "p",
          text: "Para encerrar a mão você precisa ter **pego o pozzetto** e ter **pelo menos um buraco** na mesa. Baixe ou descarte a última carta para bater. Enquanto não tiver um buraco, você não pode esvaziar a mão: o jogo não deixa baixar nem descartar de um jeito que o deixe sem carta para jogar fora.",
        },
        {
          type: "p",
          text: "Quando a mão termina, cada um pontua seus jogos, soma os bônus e subtrai as cartas que ficaram na mão. Vence quem chegar primeiro à meta (2005, ou 1005 na partida rápida). Experimente contra o Hops no [Buraco](/pt/jogos/buraco/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas cartas tem o baralho do Buraco?",
      "108: dois baralhos comuns de 52 cartas mais quatro coringas.",
    ],
    [
      "Um jogo pode ter dois curingas?",
      "Não. Cada jogo pode ter no máximo um coringa ou 2 fazendo papel de curinga.",
    ],
    [
      "Posso juntar cartas aos jogos do adversário?",
      "Não. Nesta versão você só junta aos seus próprios jogos.",
    ],
    [
      "O Ás pode ser baixo e alto na mesma sequência?",
      "Não. Uma sequência pode usar o Ás baixo (A-2-3) ou alto (Q-K-A), mas não pode dar a volta pelo rei.",
    ],
    [
      "Quando termina uma mão?",
      "Quando um jogador bate com um buraco e o pozzetto pego, ou quando o monte acaba e a carta de cima do descarte não pode ser usada.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-scoring", "burraco-strategy"],
};

export default article;
