import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "cribbage-scoring",
  slug: "pontuacao-cribbage",
  game: "cribbage",
  title: "Pontuação do cribbage: como contar uma mão (com tabela)",
  seoTitle: "Pontuação do cribbage: tabela e contagem | GameLake",
  description: "Como contar uma mão de cribbage: quinzes, pares, sequências, naipe e nobs, a tabela completa de pontos, os pontos do jogo e exemplos resolvidos.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para contar uma mão de cribbage, pegue suas **quatro cartas mais a carta de corte** e some: **2 pontos por cada combinação que faz 15**, **2 por cada par**, **1 por carta em cada sequência** de três ou mais, **4 por um naipe de quatro cartas** (5 se a carta de corte combinar) e **1 pelo valete do naipe da carta de corte** (His Nobs). Conte nessa ordem e em voz alta: \"quinze dois, quinze quatro e um par, seis\".",
  sections: [
    {
      heading: "Tabela de pontuação do cribbage",
      blocks: [
        {
          type: "table",
          head: ["Combinação", "Pontos", "Quando"],
          rows: [
            ["Quinze (cartas que somam 15)", "2 cada", "Jogo e contagem"],
            ["Par", "2", "Jogo e contagem"],
            ["Trinca", "6", "Jogo e contagem"],
            ["Quadra", "12", "Jogo e contagem"],
            ["Sequência de 3, 4 ou 5 cartas", "1 por carta", "Jogo e contagem"],
            ["Naipe: 4 cartas de um naipe na mão", "4 (5 com a carta de corte)", "Contagem (só a mão)"],
            ["Naipe no crib (as 5 cartas)", "5", "Contagem (crib)"],
            ["His Nobs: valete do naipe da carta de corte", "1", "Contagem"],
            ["His Heels: a carta de corte é um valete", "2 para quem distribuiu", "Corte"],
            ["Exatamente 31", "2", "Jogo"],
            ["Go, ou a última carta", "1", "Jogo"],
          ],
          caption: "Valor das cartas: ás = 1, do 2 ao 10 seu número, J, Q e K = 10.",
        },
      ],
    },
    {
      heading: "Como contar uma mão, passo a passo",
      blocks: [
        { type: "p", text: "Contar fica fácil se você segue sempre a mesma ordem. Olhe as cinco cartas (suas quatro mais a de corte) e siga esta lista:" },
        {
          type: "ol",
          items: [
            "**Quinzes.** Ache cada grupo diferente de cartas que soma 15: de duas, três, quatro ou as cinco. Cada grupo vale 2.",
            "**Pares.** Cada par de cartas do mesmo valor vale 2. Uma trinca tem três pares (6) e uma quadra, seis pares (12).",
            "**Sequências.** Uma sequência são três ou mais cartas seguidas, o naipe não importa. Vale 1 por carta. Se uma carta se repete, a sequência conta duas vezes: 4-5-5-6 são duas sequências de três.",
            "**Naipe.** Quatro cartas da mão do mesmo naipe: 4. Com a carta de corte desse naipe também: 5.",
            "**Nobs.** Um valete na sua mão do mesmo naipe da carta de corte: 1.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♥"] }, { up: ["5♣"] }, { up: ["6♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c4"], note: "Mão de quatro + carta de corte (marcada)" },
          alt: "Uma mão de cribbage: 4 de copas, 5 de paus, 6 de ouros e valete de espadas, com o 5 de espadas como carta de corte, marcado.",
          caption: "Exemplo: 4♥ 5♣ 6♦ J♠ com o 5♠ de corte vale 17.",
        },
        { type: "p", text: "Contando o exemplo: **quinzes** 4+5+6 duas vezes (uma com cada 5) e 5+J duas vezes: quatro quinzes, **8**. **Par** de cincos: **2** (10 até agora). **Sequências** 4-5-6 duas vezes, uma com cada 5: **6** (16). **Nobs**: o J♠ combina com o 5♠ de corte: **1**. Total **17**. Em voz alta: \"quinze dois, quatro, seis, oito, um par dez, sequência dupla dezesseis e nobs dezessete\"." },
      ],
    },
    {
      heading: "Atalhos para as sequências",
      blocks: [
        {
          type: "table",
          head: ["Cartas", "Nome", "Pontos por sequências e pares"],
          rows: [
            ["4-5-5-6", "Sequência dupla de três", "8 (duas sequências de 3 + um par)"],
            ["4-5-5-6-7", "Sequência dupla de quatro", "10 (duas sequências de 4 + um par)"],
            ["4-5-5-5-6", "Sequência tripla", "15 (três sequências de 3 + uma trinca)"],
            ["4-4-5-5-6", "Sequência dupla dupla", "16 (quatro sequências de 3 + dois pares)"],
          ],
          caption: "Os quinzes e o nobs são somados à parte.",
        },
      ],
    },
    {
      heading: "Contar o crib",
      blocks: [{ type: "p", text: "O crib é contado igual a uma mão, por quem distribuiu, depois da própria mão. A única diferença: **um naipe no crib precisa das cinco cartas** (as quatro do crib e a de corte) do mesmo naipe. Quatro de um naipe no crib não valem nada." }],
    },
    {
      heading: "Pontuações impossíveis",
      blocks: [
        { type: "p", text: "Nenhuma mão pode valer **19, 25, 26 ou 27**. Por isso os jogadores brincam com uma \"mão de dezenove\" quando não marcam nada. A melhor mão possível vale 29; veja [a melhor mão de cribbage](/pt/guias/melhor-mao-e-estrategia-cribbage/)." },
        { type: "tip", text: "No [cribbage do GameLake](/pt/jogos/cribbage/) cada contagem é dita em voz alta e cada grupo que pontua acende por vez, assim você confere sua própria conta." },
      ],
    },
  ],
  faq: [
    ["Como se contam os quinzes no cribbage?", "Ache cada combinação diferente de cartas (duas ou mais) que soma 15, contando J, Q e K como 10. Cada combinação vale 2 pontos. A mesma carta pode fazer parte de vários quinzes."],
    ["Quantos pontos vale uma sequência no cribbage?", "1 ponto por carta: uma sequência de três vale 3, de quatro 4 e de cinco 5. Uma carta repetida faz uma sequência dupla, contada duas vezes."],
    ["O naipe conta no crib?", "Só se as cinco cartas, as quatro do crib e a de corte, forem do mesmo naipe. Aí vale 5 pontos."],
    ["Quanto vale o His Nobs?", "1 ponto: um valete na sua mão ou no crib do mesmo naipe da carta de corte."],
    ["Quanto vale uma mão média de cribbage?", "Um pouco menos de 5 pontos em média, sem o crib. A maioria das mãos vale entre 2 e 10, então 8 é uma boa mão e 12 ou mais, uma ótima mão."],
    ["Dá para fazer 19 pontos no cribbage?", "Não. 19, 25, 26 e 27 são impossíveis, por isso \"19\" é gíria para uma mão que não vale nada."],
  ],
  related: ["how-to-play-cribbage", "best-cribbage-hand-and-strategy"],
};

export default article;
