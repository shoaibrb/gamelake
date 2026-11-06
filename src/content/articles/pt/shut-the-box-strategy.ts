import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "shut-the-box-strategy",
  slug: "estrategia-feche-a-caixa",
  game: "shutthebox",
  title: "Estratégia do Feche a Caixa: quais peças fechar",
  seoTitle: "Feche a Caixa: estratégia e probabilidades | GameLake",
  description: "Estratégia do Feche a Caixa com as probabilidades reais: por que fechar a peça mais alta, quando jogar um dado e com que frequência dá para fechar a caixa.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "A melhor estratégia no Feche a Caixa é simples: **feche a peça mais alta que puder sozinha** (tirou 9, feche o 9, não 5 + 4) e **passe para um dado** quando as peças abertas somarem 6 ou menos. As peças grandes são as mais difíceis de fechar depois, e manter muitas peças pequenas abertas dá mais jeitos de usar cada jogada. Jogando perfeito, você fecha a caixa em cerca de **9,8% das partidas**.",
  sections: [
    {
      heading: "Feche primeiro as peças grandes",
      blocks: [
        { type: "p", text: "Poucas jogadas conseguem fechar um 9 (o próprio 9, ou uma soma que o inclua), e depois que o 7, o 8 e o 9 saem tudo fica mais fácil. Por isso, quando o resultado bate com uma peça aberta, **feche essa peça** em vez de dividir em peças pequenas." },
        {
          type: "table",
          head: ["Você tira", "Melhor jogada", "Chance de fechar a caixa depois", "Segunda melhor"],
          rows: [
            ["9", "fechar 9", "14,5%", "1 + 8: 6,5%"],
            ["8", "fechar 8", "11,9%", "3 + 5: 5,8%"],
            ["7", "fechar 7", "9,8%", "2 + 5: 4,8%"],
            ["6", "fechar 6", "9,0%", "1 + 5: 4,3%"],
            ["10", "1 + 9", "8,7%", "2 + 8: 7,4%"],
            ["12", "3 + 9", "10,7%", "4 + 8: 9,7%"],
          ],
          caption: "Primeira jogada, caixa cheia, jogo perfeito depois (calculado com exatidão).",
        },
        { type: "tip", text: "Dividir um 6 em 1 + 2 + 3 joga fora suas melhores peças pequenas: sua chance cai de 9,0% para 1,5%." },
      ],
    },
    {
      heading: "Quando o resultado é 10 ou mais",
      blocks: [{ type: "p", text: "Nenhuma peça sozinha serve, então use o **9 (ou a peça mais alta que tiver) mais a peça pequena que completa**: 10 = 9 + 1, 11 = 9 + 2, 12 = 9 + 3. Fechar uma peça grande ainda vale mais do que guardar um 1 ou um 2." }],
    },
    {
      heading: "Um dado ou dois?",
      blocks: [
        { type: "p", text: "Depois que o 7, o 8 e o 9 estão fechados, você pode jogar um dado só. Dois dados nunca dão 1 e só dão 2 uma vez em 36, então **com peças pequenas sobrando, um dado é melhor**." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Dois dados", dice: [1, 2], pts: "6% para fechar" }, { label: "Um dado", dice: [1], pts: "22% para fechar" }] },
          alt: "Sobraram as peças 1 e 2. Com dois dados você fecha a caixa 6% das vezes; com um dado, 22%.",
          caption: "Com só o 1 e o 2 abertos, um dado é quase quatro vezes melhor.",
        },
        {
          type: "table",
          head: ["Peças ainda abertas", "Dois dados", "Um dado"],
          rows: [
            ["1, 2", "6%", "22%"],
            ["1, 2, 3", "19%", "33%"],
            ["1, 5", "16%", "22%"],
            ["1, 2, 4", "24%", "19%"],
            ["3, 4", "19%", "6%"],
          ],
          caption: "Chance de fechar a caixa a partir dali, jogo perfeito. Um dado é melhor, a não ser que as peças somem 7 ou mais.",
        },
        { type: "p", text: "A regra prática: **um dado quando as peças abertas somam 6 ou menos**, dois dados quando somam 7 ou mais." },
      ],
    },
    {
      heading: "Com que frequência dá para fechar a caixa?",
      blocks: [
        { type: "p", text: "Fazendo a escolha perfeita a cada jogada, cerca de **1 partida em 10** (9,8%). A maioria das partidas termina com algumas peças pequenas abertas, então a disputa de verdade é ficar com poucos pontos: terminar só com o 1 e o 2 abertos (3 pontos) ganha de quase todo mundo." },
        { type: "p", text: "Treine contra o Hops no [Feche a Caixa](/pt/jogos/feche-a-caixa/): toque em **Me ensina** e ele mostra as melhores peças para o seu resultado e explica por quê." },
      ],
    },
  ],
  faq: [
    ["Qual é a melhor primeira jogada no Feche a Caixa?", "Feche a peça que bate exatamente com o resultado. Para 10, 11 ou 12, feche o 9 mais a peça pequena que completa a diferença."],
    ["Jogo um dado ou dois?", "Um dado quando as peças abertas somam 6 ou menos, dois dados quando somam 7 ou mais."],
    ["Qual é a chance de fechar a caixa?", "Cerca de 9,8% jogando perfeito e usando a regra de um dado. Sem a opção de um dado, é menor."],
    ["O Feche a Caixa é só sorte?", "Os dados são sorte, mas suas escolhas mudam muito suas chances: dividir sempre as jogadas em peças pequenas pode reduzir pela metade a chance de fechar a caixa."],
  ],
  related: ["how-to-play-shut-the-box", "farkle-strategy", "farkle-scoring"],
};

export default article;
