import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-yatzy",
  slug: "como-jogar-yatzy",
  game: "yatzy",
  title: "Como jogar Yatzy: regras e pontuação",
  seoTitle: "Como jogar Yatzy: regras e pontos | GameLake",
  description: "Regras do Yatzy em palavras simples: cinco dados, três jogadas, cada casa, o bônus de 63, full house e sequências, clássico e escandinavo.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jogar Yatzy, na sua vez você **joga cinco dados até três vezes**, guardando os que quiser entre as jogadas, e depois **anota o resultado em uma casa vazia** da sua cartela. Cada casa é usada uma vez só, então depois de 13 rodadas (15 no Yatzy escandinavo) a cartela está cheia e **vence o maior total**. Faça **63 ou mais na parte de cima** para ganhar um bônus, e cinco iguais, um **Yatzy, valem 50**.",
  sections: [
    {
      heading: "O que você precisa",
      blocks: [{ type: "p", text: "Cinco dados de seis lados, uma cartela de pontos por jogador e um lápis. Qualquer número de pessoas pode jogar. O Yatzy é o jogo de família de domínio público por trás da versão de marca Yahtzee; as regras são quase as mesmas. [Jogue Yatzy online](/pt/jogos/yatzy/) e os dados, a cartela e as contas são feitos para você." }],
    },
    {
      heading: "Uma rodada, passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Jogue os cinco dados.",
            "Separe os dados que quer guardar e jogue os outros de novo. Você pode mudar de ideia: dados guardados depois da primeira jogada podem ser jogados de novo na terceira.",
            "Jogue uma terceira vez se quiser. Pare quando estiver satisfeito.",
            "Escolha **uma casa vazia** e anote os pontos. Se nada servir, mesmo assim você precisa preencher uma casa com 0 (riscando-a).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Jogada 1", dice: [4, 4, 2, 6, 4], keep: [0, 1, 4] },
              { label: "Jogada 2", dice: [4, 4, 3, 2, 4], keep: [0, 1, 4] },
              { label: "Jogada 3", dice: [4, 4, 4, 4, 4], keep: [0, 1, 2, 3, 4], pts: "Yatzy! 50" },
            ],
          },
          alt: "Três jogadas de cinco dados. Jogada 1: 4, 4, 2, 6, 4, guardando os três 4. Jogada 2: 4, 4, 3, 2, 4, guardando os 4 de novo. Jogada 3: cinco 4, anotados como Yatzy por 50.",
          caption: "Guarde os três 4 e jogue os outros dois dados: a terceira jogada faz um Yatzy.",
        },
      ],
    },
    {
      heading: "A cartela (Yatzy clássico)",
      blocks: [
        {
          type: "table",
          head: ["Casa", "O que você precisa", "Pontos"],
          rows: [
            ["Uns a Seis", "Qualquer jogada", "Some só os dados daquele número (três 5 em Cincos = 15)"],
            ["Bônus de cima", "63 ou mais de Uns a Seis", "35"],
            ["Trinca", "Pelo menos três iguais", "Soma dos cinco dados"],
            ["Quadra", "Pelo menos quatro iguais", "Soma dos cinco dados"],
            ["Full house", "Três de um número e dois de outro", "25"],
            ["Sequência baixa", "Quatro em sequência (1-2-3-4, 2-3-4-5 ou 3-4-5-6)", "30"],
            ["Sequência alta", "Cinco em sequência (1-2-3-4-5 ou 2-3-4-5-6)", "40"],
            ["Yatzy", "Cinco iguais", "50"],
            ["Chance", "Qualquer coisa", "Soma dos cinco dados"],
          ],
          caption: "Cada Yatzy extra depois de um 50 anotado vale +100 e conta como coringa.",
        },
      ],
    },
    {
      heading: "O que é full house no Yatzy?",
      blocks: [
        { type: "p", text: "Um **full house são três dados de um número e dois de outro**, como 3-3-3-6-6. No Yatzy clássico vale sempre **25**, sejam quais forem os números. Cinco iguais não contam como full house na maioria das regras (não há um segundo número), a não ser que sejam jogados como coringa." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Full house", dice: [3, 3, 3, 6, 6], keep: [0, 1, 2, 3, 4], pts: "25" }] },
          alt: "Cinco dados: 3, 3, 3, 6, 6, um full house que vale 25.",
          caption: "Três 3 e dois 6: um full house.",
        },
      ],
    },
    {
      heading: "O bônus de cima",
      blocks: [{ type: "p", text: "Some de Uns a Seis. Se o total for **63 ou mais**, você ganha um **bônus de 35** (50 no Yatzy escandinavo). 63 são exatamente **três de cada número** (3 + 6 + 9 + 12 + 15 + 18), então mire em pelo menos três dados em cada casa de cima. Quatro 5 ou 6 compensam uma casa fraca em outro lugar." }],
    },
    {
      heading: "Yatzy escandinavo",
      blocks: [
        { type: "p", text: "Na Dinamarca, Suécia, Noruega e Finlândia, o Yatzy tem 15 casas e só contam os dados que formam a combinação:" },
        {
          type: "table",
          head: ["Casa", "Pontos"],
          rows: [
            ["Um par / Dois pares", "Só os dados do par (dois 6 = 12)"],
            ["Trinca / Quadra", "Só os dados iguais"],
            ["Sequência baixa 1-2-3-4-5", "15"],
            ["Sequência alta 2-3-4-5-6", "20"],
            ["Full house", "Soma dos cinco dados"],
            ["Chance", "Soma dos cinco dados"],
            ["Yatzy", "50"],
            ["Bônus (63 ou mais em cima)", "50"],
          ],
          caption: "Na versão escandinava não há coringas nem bônus por Yatzy extra.",
        },
        { type: "tip", text: "O [Yatzy do GameLake](/pt/jogos/yatzy/) tem as duas cartelas: escolha Clássica ou Escandinava antes de começar. As casas vazias sempre mostram quanto seus dados valeriam, então você nunca precisa fazer conta. Quer mais? Leia nossa [estratégia de Yatzy](/pt/guias/estrategia-yatzy/)." },
      ],
    },
  ],
  faq: [
    ["Quantos dados se usam no Yatzy?", "Cinco. Você joga os cinco e depois pode jogar de novo qualquer um deles até mais duas vezes na sua vez."],
    ["Quantas jogadas há no Yatzy?", "Até três por rodada: a primeira jogada e mais duas. Você pode parar depois de qualquer uma."],
    ["O que é full house no Yatzy?", "Três de um número e dois de outro, como 2-2-2-5-5. Vale 25 no Yatzy clássico, ou a soma dos dados no escandinavo."],
    ["O que é sequência baixa no Yatzy?", "Quatro dados em sequência (1-2-3-4, 2-3-4-5 ou 3-4-5-6), que valem 30 no Yatzy clássico. No escandinavo tem de ser exatamente 1-2-3-4-5, por 15."],
    ["É obrigatório preencher uma casa toda rodada?", "Sim. Se nada servir, escolha uma casa para anotar 0. Pegue uma que valha pouco para você, como os Uns."],
  ],
  related: ["yatzy-strategy", "farkle-rules", "how-to-play-shut-the-box"],
};

export default article;
