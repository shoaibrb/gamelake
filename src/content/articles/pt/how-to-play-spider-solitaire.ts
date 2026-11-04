import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spider-solitaire",
  slug: "como-jogar-paciencia-spider",
  game: "spider",
  title: "Como jogar Paciência Spider",
  seoTitle: "Como jogar Paciência Spider: regras e montagem | GameLake",
  description:
    "Regras e montagem da Paciência Spider: dois baralhos, dez colunas, 1, 2 ou 4 naipes. Como distribuir, montar, mover sequências e limpar a mesa.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "A Paciência Spider usa **dois baralhos** (104 cartas). Distribua **54 cartas em dez colunas**, seis em cada uma das quatro primeiras e cinco nas outras seis, com só a carta de cima virada; as outras **50** formam o monte. Monte em ordem decrescente com qualquer naipe, mas só **sequências do mesmo naipe** se movem juntas. Uma sequência completa **do Rei ao Ás num só naipe** sai da mesa, e limpar as oito sequências é a vitória.",
  sections: [
    {
      heading: "Do que você precisa",
      blocks: [
        {
          type: "p",
          text: "A Spider é jogada com dois baralhos comuns de 52 cartas embaralhados juntos, sem curingas. O jogo tem três versões, com o nome de quantos naipes estão em jogo:",
        },
        {
          type: "ul",
          items: [
            "**1 naipe:** as 104 cartas são de espadas (oito conjuntos do Ás ao Rei). A versão mais fácil.",
            "**2 naipes:** espadas e copas, quatro conjuntos de cada.",
            "**4 naipes:** dois baralhos completos, dois conjuntos de cada naipe. A clássica, e bem mais difícil.",
          ],
        },
        {
          type: "p",
          text: "Com cartas de verdade você quase sempre vai jogar com 4 naipes, já que as outras versões precisam de oito conjuntos de espadas. Na tela dá para escolher qualquer uma: no GameLake, o **Fácil** é 1 naipe, o **Médio** 2 naipes e o **Difícil** 4 naipes.",
        },
      ],
    },
    {
      heading: "Como montar a Paciência Spider",
      blocks: [
        {
          type: "ol",
          items: [
            "Embaralhe bem os dois baralhos juntos.",
            "Distribua **dez colunas** da esquerda para a direita, todas viradas para baixo, dando volta na fileira várias vezes até distribuir **54 cartas**. As quatro primeiras colunas ficam com **6 cartas** e as outras seis com **5**.",
            "Vire para cima a **carta de cima** de cada coluna.",
            "Deixe as **50 cartas** que sobraram viradas para baixo como monte. Elas serão distribuídas em **cinco rodadas de dez**, uma carta em cada coluna.",
            "Deixe espaço para as sequências prontas. Não há fundações para montar: as sequências completas do Rei ao Ás simplesmente saem da mesa.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Monte: 50 cartas = 5 rodadas de 10" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "Uma distribuição de Paciência Spider: o monte de 50 cartas em cima à esquerda e dez colunas embaixo. As colunas 1 a 4 têm cinco cartas fechadas e uma virada; as colunas 5 a 10 têm quatro cartas fechadas e uma virada. As cartas viradas são Q, 8, 6, Q, J, 7, 4, 10, 4 e 5 de espadas.",
          caption:
            "Uma mão de verdade com 1 naipe no GameLake: 6 cartas em cada uma das quatro primeiras colunas, 5 nas outras, 54 no total.",
        },
        {
          type: "tip",
          text: "Conferência rápida: 4 × 6 + 6 × 5 = 54 na mesa, e 104 − 54 = 50 no monte. Se o seu monte não tiver 50, falta carta em alguma coluna.",
        },
      ],
    },
    {
      heading: "As regras",
      blocks: [
        {
          type: "h3",
          text: "Montar em ordem decrescente",
        },
        {
          type: "p",
          text: "Você pode colocar uma carta virada sobre qualquer carta **um valor acima**, seja qual for o naipe ou a cor: um 7 de copas sobre um 8 de espadas vale. Nada vai sobre um Ás, e um Rei só pode ir para uma coluna vazia.",
        },
        {
          type: "h3",
          text: "Mover sequências: só do mesmo naipe",
        },
        {
          type: "p",
          text: "Esta é a regra que torna a Spider diferente. Você pode pegar um grupo de cartas e movê-lo de uma vez, mas **só se for uma sequência de um naipe**, como 8♠ 7♠ 6♠. Uma sequência misturada, como 9♥ 8♠, pode ficar numa coluna, mas não pode ser movida em grupo: você teria que mover o 8♠ primeiro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ se movem juntos; o 9♥ quebra a sequência",
          },
          alt: "A coluna 1 tem duas cartas fechadas embaixo de 10♠, 9♥, 8♠ e 7♠. O 8♠ e o 7♠ estão marcados em verde-limão e uma seta os leva para cima do 9♠ da coluna 2. O 9♥ está marcado em laranja.",
          caption:
            "O 8♠ e o 7♠ são do mesmo naipe, então se movem como par para cima do 9♠. O 9♥ é de outro naipe, então não pode ir junto.",
        },
        {
          type: "h3",
          text: "Virar cartas e colunas vazias",
        },
        {
          type: "p",
          text: "Quando você tira a última carta virada de uma coluna, a carta fechada embaixo dela é virada. Quando uma coluna fica totalmente vazia, **qualquer** carta ou sequência do mesmo naipe pode ir para ela, não só um Rei, como na Paciência clássica. As colunas vazias são a coisa mais útil do jogo.",
        },
        {
          type: "h3",
          text: "Distribuir do monte",
        },
        {
          type: "p",
          text: "Quando acabarem as jogadas úteis, distribua dez cartas do monte, **uma virada em cada coluna**. Não dá para distribuir enquanto houver uma coluna vazia, então preencha os buracos antes. (A única exceção, no GameLake, é bem no fim, quando sobram menos de dez cartas na mesa.) Cinco distribuições e o monte acaba.",
        },
        {
          type: "h3",
          text: "Completar uma sequência",
        },
        {
          type: "p",
          text: "Assim que uma coluna termina com **as treze cartas de um naipe, do Rei ao Ás**, essa sequência sai da mesa. No GameLake ela voa sozinha. Faça isso oito vezes (8 × 13 = 104 cartas) e você venceu.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "Do K ao A num só naipe: a sequência sai da mesa",
          },
          alt: "A coluna 1 tem uma sequência de copas do Rei ao 6 sobre uma carta fechada. A coluna 2 tem 5, 4, 3, 2 e Ás de copas, e uma seta os leva para cima do 6 de copas.",
          caption:
            "Levar do 5♥ ao A♥ para cima do 6♥ completa do Rei ao Ás de copas, então as treze cartas saem e a carta fechada é virada.",
        },
      ],
    },
    {
      heading: "1, 2 ou 4 naipes: qual escolher?",
      blocks: [
        {
          type: "table",
          head: ["Naipes", "No GameLake", "Como é"],
          rows: [
            [
              "1 naipe",
              "Fácil",
              "Todas as sequências são do mesmo naipe, então todas podem se mover. O melhor lugar para aprender as jogadas.",
            ],
            [
              "2 naipes",
              "Médio e Diário",
              "Você precisa manter espadas e copas separadas para mover sequências longas. É o nível que a maioria dos jogadores acha mais gostoso.",
            ],
            [
              "4 naipes",
              "Difícil",
              "Sequências longas do mesmo naipe são raras, então colunas vazias e o Desfazer importam muito. Muitas mãos se perdem mesmo jogando com cuidado.",
            ],
          ],
        },
        {
          type: "p",
          text: "A Spider é jogada com cartas de verdade desde pelo menos meados do século 20 e ficou muito popular quando a Microsoft a lançou para Windows (primeiro no pacote Plus! 98), com os mesmos níveis de 1, 2 e 4 naipes. Se você está começando, comece com 1 naipe: as regras são as mesmas, só há menos coisa para desembaraçar.",
        },
      ],
    },
    {
      heading: "Como a partida termina",
      blocks: [
        {
          type: "ul",
          items: [
            "**Você vence** quando as oito sequências saíram da mesa.",
            "**Você travou** quando o monte está vazio e nenhuma jogada ajuda. Com cartas de verdade é o fim; no GameLake você pode desfazer até 40 jogadas e tentar outro caminho.",
          ],
        },
        {
          type: "p",
          text: "No GameLake, toque numa carta para mandá-la ao melhor lugar (primeiro uma carta do mesmo naipe), ou arraste. No **Me ensina**, o Hops destaca uma boa jogada e diz por quê, por exemplo que ela vira uma carta escondida ou esvazia uma coluna. Você também pode ligar o Visual clássico para ter uma mesa de feltro verde. Depois de aprender as regras, leia [como ganhar na Paciência Spider](/pt/guias/como-ganhar-na-paciencia-spider/) para vencer mais partidas.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como montar a Paciência Spider?",
      "Embaralhe dois baralhos juntos e distribua 54 cartas em dez colunas: 6 cartas em cada uma das quatro primeiras e 5 nas outras seis. Vire a carta de cima de cada coluna e guarde as outras 50 como monte, para distribuir de dez em dez.",
    ],
    [
      "Dá para mover qualquer sequência na Paciência Spider?",
      "Não. Você pode colocar qualquer carta sobre outra um valor acima, mas só as sequências do mesmo naipe se movem juntas. Sequências de naipes misturados precisam ser desmontadas uma carta por vez.",
    ],
    [
      "O que pode ir numa coluna vazia na Spider?",
      "Qualquer carta ou sequência do mesmo naipe. Diferente da Paciência clássica, não precisa ser um Rei.",
    ],
    [
      "Por que não consigo distribuir cartas novas na Paciência Spider?",
      "Todas as colunas precisam ter pelo menos uma carta antes de distribuir. Primeiro leve uma carta ou sequência para a coluna vazia, depois distribua.",
    ],
    [
      "A Paciência Spider é mais difícil que a Paciência comum?",
      "Com 1 naipe ela costuma ser mais fácil. Com 2 ou 4 naipes é mais difícil, porque só as sequências do mesmo naipe se movem juntas e você não vê o que as cinco distribuições vão trazer.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
