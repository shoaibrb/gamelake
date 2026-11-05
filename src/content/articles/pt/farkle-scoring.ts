import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-scoring",
  slug: "pontuacao-farkle",
  game: "farkle",
  title: "Pontuação do Farkle: quanto vale cada jogada",
  seoTitle: "Pontuação do Farkle: tabela de cada jogada | GameLake",
  description:
    "A tabela de pontuação do Farkle: 1 e 5, trincas, de quatro a seis iguais, sequência, três pares e duas trincas, com exemplos resolvidos e variações comuns.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "No Farkle, **cada 1 vale 100** e **cada 5 vale 50**. Uma **trinca** vale a face × 100 (três 4 = 400), menos **três 1, que valem 1.000**. Quatro, cinco e seis iguais valem **1.000, 2.000 e 3.000**. Uma **sequência (1–6)**, **três pares** ou **quatro iguais com um par** valem **1.500** cada, e **duas trincas** valem **2.500**. 2, 3, 4 e 6 sozinhos não pontuam.",
  sections: [
    {
      heading: "A tabela completa de pontuação do Farkle",
      blocks: [
        {
          type: "table",
          head: ["Combinação", "Exemplo", "Pontos"],
          rows: [
            ["Um 1", "1", "100"],
            ["Um 5", "5", "50"],
            ["Três 1", "1 1 1", "1.000"],
            ["Três 2", "2 2 2", "200"],
            ["Três 3", "3 3 3", "300"],
            ["Três 4", "4 4 4", "400"],
            ["Três 5", "5 5 5", "500"],
            ["Três 6", "6 6 6", "600"],
            ["Quatro iguais", "4 4 4 4", "1.000"],
            ["Cinco iguais", "6 6 6 6 6", "2.000"],
            ["Seis iguais", "2 2 2 2 2 2", "3.000"],
            ["Sequência", "1 2 3 4 5 6", "1.500"],
            ["Três pares", "2 2 4 4 6 6", "1.500"],
            ["Quatro iguais + par", "3 3 3 3 5 5", "1.500"],
            ["Duas trincas", "2 2 2 5 5 5", "2.500"],
          ],
          caption: "Pontuação moderna do Farkle, a que o GameLake usa. As combinações precisam sair numa única jogada.",
        },
      ],
    },
    {
      heading: "Dados soltos: os 1 e os 5",
      blocks: [
        {
          type: "p",
          text: "Os 1 e os 5 são os únicos dados que pontuam sozinhos. Por isso eles importam tanto: quase toda jogada que não é Farkle tem um 1 ou um 5. Uma jogada 1, 5, 5, 3, 4, 6 vale **200** se você separar os três (100 + 50 + 50), mas você não precisa separar todos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Todos", dice: [1, 5, 5, 3, 4, 6], keep: [0, 1, 2], pts: "200" },
              { label: "Só o 1", dice: [1, 5, 5, 3, 4, 6], keep: [0], pts: "100" },
            ],
          },
          alt: "Duas fileiras com a mesma jogada: 1, 5, 5, 3, 4, 6. Na primeira, o 1 e os dois 5 estão circulados, 200 pontos. Na segunda, só o 1 está circulado, 100 pontos.",
          caption: "Separe tudo por 200 e jogue três dados, ou separe só o 1 por 100 e jogue cinco.",
        },
      ],
    },
    {
      heading: "Trincas e mais",
      blocks: [
        {
          type: "p",
          text: "Uma trinca vale a face × 100, então três 6 são 600 e três 2 são 200. Três 1 quebram a regra e valem **1.000**. Quatro, cinco e seis iguais valem um valor fixo de **1.000, 2.000 e 3.000** nas regras modernas mais comuns, seja qual for a face.",
        },
        {
          type: "p",
          text: "Uma combinação e dados soltos podem pontuar juntos na mesma jogada: 4, 4, 4, 1, 5, 2 dá 400 + 100 + 50 = **550**, e sobra um dado (o 2) para jogar.",
        },
      ],
    },
    {
      heading: "As combinações de seis dados",
      blocks: [
        {
          type: "p",
          text: "Quatro combinações precisam dos seis dados numa única jogada, e valem muito:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Sequência", dice: [1, 2, 3, 4, 5, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "Três pares", dice: [2, 2, 4, 4, 6, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "4 + par", dice: [3, 3, 3, 3, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "Duas trincas", dice: [2, 2, 2, 5, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "2.500" },
            ],
          },
          alt: "Quatro fileiras de seis dados, todos circulados: uma sequência de 1 a 6 por 1.500, três pares 2-2-4-4-6-6 por 1.500, quatro 3 e dois 5 por 1.500, e duas trincas 2-2-2-5-5-5 por 2.500.",
          caption: "Combinações de seis dados. Como os seis pontuam, cada uma também dá dados quentes: jogue os seis de novo.",
        },
      ],
    },
    {
      heading: "Exemplos resolvidos",
      blocks: [
        {
          type: "table",
          head: ["Jogada", "Melhor pontuação", "Como"],
          rows: [
            ["1 1 1 5 2 3", "1.050", "Três 1 (1.000) + um 5 (50)"],
            ["5 5 5 5 2 6", "1.000", "Quatro iguais"],
            ["2 3 4 6 6 2", "0", "Farkle: nada pontua"],
            ["1 1 5 5 3 3", "1.500", "Três pares (melhor que 300 pelos 1 e 5)"],
            ["6 6 6 1 1 1", "2.500", "Duas trincas (melhor que 600 + 1.000)"],
            ["2 2 2 2 1", "1.100", "Quatro iguais (1.000) + um 1 (100)"],
          ],
          caption: "Procure sempre primeiro a maior combinação.",
        },
        {
          type: "tip",
          text: "No GameLake, toque num dado de uma trinca e a trinca inteira é escolhida para você; o ? ao lado do total da vez abre a lista completa de pontos.",
        },
      ],
    },
    {
      heading: "Regras de pontuação que muita gente erra",
      blocks: [
        {
          type: "ul",
          items: [
            "**Combinações não se formam entre jogadas.** Dois 4 agora e um 4 na próxima jogada não são uma trinca.",
            "**Todo dado separado precisa pontuar.** Você não pode separar um 3 só para jogar menos dados.",
            "**Um Farkle apaga a vez**, não o seu total guardado.",
            "**Dados quentes mantêm os pontos.** Quando os seis dados pontuaram, você joga seis de novo, somando ao que já tem.",
          ],
        },
      ],
    },
    {
      heading: "Variações de pontuação",
      blocks: [
        {
          type: "p",
          text: "A pontuação do Farkle muda um pouco de família para família. Diferenças comuns: três pares valendo 750, quatro iguais valendo o dobro da trinca (quatro 4 = 800), cinco e seis iguais dobrando de novo, e uma penalidade de 1.000 pontos por três Farkles seguidos. Seja qual for a escolha, combine antes da primeira jogada.",
        },
        {
          type: "p",
          text: "Agora que você sabe o que pontua, leia [quando jogar e quando guardar](/pt/guias/estrategia-farkle/), confira as [regras do Farkle](/pt/guias/regras-do-farkle/) ou [jogue Farkle](/pt/jogos/farkle/) com a pontuação feita para você.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quanto vale uma trinca no Farkle?",
      "A face × 100: três 2 valem 200, três 6 valem 600. Três 1 são a exceção e valem 1.000.",
    ],
    [
      "Quanto vale uma sequência no Farkle?",
      "1.500 pontos por 1-2-3-4-5-6 numa única jogada. Uma sequência de cinco dados não pontua nas regras mais comuns.",
    ],
    [
      "Quanto valem três pares no Farkle?",
      "1.500 nas regras modernas mais comuns, embora algumas famílias contem 750.",
    ],
    [
      "2, 3, 4 e 6 pontuam no Farkle?",
      "Sozinhos, não. Eles só pontuam como parte de uma trinca ou combinação maior, ou numa combinação de seis dados.",
    ],
    [
      "Qual é a maior pontuação numa jogada de Farkle?",
      "Seis iguais por 3.000, seguidos de duas trincas por 2.500. Com dados quentes você pode continuar jogando e fazer ainda mais numa mesma vez.",
    ],
  ],
  related: ["farkle-rules", "farkle-strategy", "how-to-keep-score-in-dominoes"],
};

export default article;
