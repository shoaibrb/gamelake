import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "belote-scoring",
  slug: "como-contar-pontos-belote",
  game: "belote",
  title: "Como contar pontos no Belote: a pontuação explicada",
  seoTitle: "Pontuação do Belote: como contar pontos | GameLake",
  description:
    "Como contar pontos no Belote: valor das cartas no trunfo e fora dele, última vaza, belote-rebelote, dedans, litige, capot e anúncios, com exemplos.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para contar pontos no Belote, cada dupla soma as cartas das vazas que ganhou: no trunfo o **valete vale 20, o 9 14, o ás 11, o 10 10, o rei 4 e a dama 3**; nos outros naipes o **ás vale 11, o 10 10, o rei 4, a dama 3 e o valete 2**. A dupla que ganha a última vaza soma **10**. Isso dá **162** por mão. A **belote-rebelote** soma 20. Se os atacantes fizerem menos que a defesa, ficam **dedans** e a defesa marca os 162.",
  sections: [
    {
      heading: "O valor das cartas",
      blocks: [
        {
          type: "table",
          head: ["Carta", "Trunfo", "Outros naipes"],
          rows: [
            ["Valete", "20", "2"],
            ["9", "14", "0"],
            ["Ás", "11", "11"],
            ["10", "10", "10"],
            ["Rei", "4", "4"],
            ["Dama", "3", "3"],
            ["8 e 7", "0", "0"],
          ],
          caption: "O trunfo soma 62 pontos; cada um dos outros naipes, 30. Com os 10 da última vaza: 62 + 3 × 30 + 10 = 162.",
        },
        {
          type: "tip",
          text: "Um jeito fácil de lembrar: o ás, o 10, o rei e a dama valem o mesmo em todo naipe (11, 10, 4, 3). Só o valete e o 9 mudam: 20 e 14 no trunfo, 2 e 0 nos outros.",
        },
      ],
    },
    {
      heading: "Contando uma mão, passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Cada dupla **soma as cartas** das vazas que ganhou.",
            "A dupla que ganhou a **última vaza soma 10** (dix de der).",
            "Some **20 pela belote-rebelote** para a dupla que tinha o rei e a dama de trunfo.",
            "Some os **anúncios**, se vocês jogam com eles.",
            "Confira os atacantes: eles fizeram **mais que a defesa**?",
          ],
        },
        {
          type: "p",
          text: "Um atalho prático: conte só as cartas de uma dupla e subtraia de 162 para achar os pontos da outra. Muitos jogadores arredondam para a dezena no fim de cada mão, mas o GameLake guarda os pontos exatos.",
        },
      ],
    },
    {
      heading: "Cumprido, dedans e litige",
      blocks: [
        {
          type: "table",
          head: ["Atacantes", "Defesa", "Resultado"],
          rows: [
            ["92", "70", "Cumprido: atacantes 92, defesa 70"],
            ["72", "90", "Dedans: atacantes 0, defesa 162"],
            ["81", "81", "Litige: defesa 81; os 81 dos atacantes vão para quem ganhar a próxima mão"],
            ["92 + belote 20", "70", "Cumprido: atacantes 112, defesa 70"],
          ],
          caption: "Os atacantes precisam fazer mais que a defesa, contando a belote e os anúncios.",
        },
        {
          type: "p",
          text: "Ficar **dedans** é o grande risco de pegar o trunfo: a defesa leva todos os pontos da mão e ainda todos os anúncios. Só a belote-rebelote fica com a dupla que a tinha.",
        },
      ],
    },
    {
      heading: "Capot: as oito vazas",
      blocks: [
        {
          type: "p",
          text: "A dupla que ganha **as 8 vazas** faz **capot** e marca **252** em vez de 162. A outra dupla não marca nada. É raro, mas vale tentar quando sua mão está muito forte em trunfos.",
        },
      ],
    },
    {
      heading: "Belote-rebelote",
      blocks: [
        {
          type: "p",
          text: "O jogador que tem o **rei e a dama de trunfo** soma **20 pontos** para a dupla, anunciando «belote» com a primeira carta e «rebelote» com a segunda. Esses pontos sempre ficam com a dupla que os tinha, mesmo quando ela fica dedans.",
        },
      ],
    },
    {
      heading: "Anúncios",
      blocks: [
        {
          type: "table",
          head: ["Anúncio", "Pontos"],
          rows: [
            ["Trinca (tierce): 3 cartas em sequência, mesmo naipe", "20"],
            ["Cinquenta (cinquante): 4 em sequência", "50"],
            ["Cem (cent): 5 em sequência", "100"],
            ["Quatro valetes", "200"],
            ["Quatro 9", "150"],
            ["Quatro ases, 10, reis ou damas", "100"],
          ],
          caption: "As sequências seguem a ordem A K Q J 10 9 8 7. Só a dupla com o melhor anúncio marca os seus anúncios.",
        },
        {
          type: "p",
          text: "Os anúncios são opcionais. No GameLake você pode ligá-los antes de uma partida.",
        },
      ],
    },
    {
      heading: "Vencer a partida",
      blocks: [
        {
          type: "p",
          text: "Mantenha um total acumulado. Vence a primeira dupla a chegar a **1000 pontos** no fim de uma mão; se as duas passarem dessa marca na mesma mão, vence o placar mais alto. No GameLake você também pode jogar até 500 ou 1500, e todas as mãos são somadas para você. Para as regras completas, veja [como jogar Belote](/pt/guias/como-jogar-belote/), ou [jogue Belote](/pt/jogos/belote/) com o Hops de parceiro.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantos pontos vale o valete de trunfo no Belote?",
      "20 pontos, mais que qualquer outra carta. Depois vem o 9 de trunfo, com 14.",
    ],
    [
      "Quantos pontos há em jogo no Belote?",
      "162 por mão: 152 nas cartas e 10 pela última vaza. Um capot vale 252.",
    ],
    [
      "O que acontece se as duas duplas fizerem 81?",
      "É um litige (empate): a defesa marca seus 81, e os 81 dos atacantes vão para a dupla que ganhar a próxima mão.",
    ],
    [
      "A belote-rebelote conta se a dupla fica dedans?",
      "Sim. A belote-rebelote sempre fica com a dupla que a tinha, mesmo quando o resto da mão vai para a defesa.",
    ],
    [
      "Quantos pontos são necessários para vencer no Belote?",
      "Normalmente 1000. Partidas curtas vão até 500, e as longas até 1500.",
    ],
  ],
  related: ["how-to-play-belote", "spades-scoring", "how-to-play-hearts"],
};

export default article;
