import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-block-puzzle",
  slug: "como-jogar-jogo-de-blocos",
  game: "blockpuzzle",
  title: "Como jogar o Jogo de Blocos: regras para iniciantes",
  seoTitle: "Como jogar o Jogo de Blocos: regras básicas | GameLake",
  description:
    "Regras do Jogo de Blocos (block puzzle): colocar peças, limpar linhas, colunas e quadrados 3×3, como funcionam pontos e sequências e quando o jogo acaba.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "No Jogo de Blocos (block puzzle) você arrasta peças para um tabuleiro 9×9. Complete uma **linha**, uma **coluna** ou um **quadrado 3×3** inteiro e ele some, liberando espaço. Você recebe três peças por vez, elas não podem ser giradas, e o jogo acaba quando **nenhuma das peças da bandeja cabe** em lugar nenhum. Limpar várias linhas de uma vez, ou limpar jogada após jogada, é o que dá mais pontos.",
  sections: [
    {
      heading: "O tabuleiro e as peças",
      blocks: [
        {
          type: "p",
          text: "O tabuleiro é uma grade 9×9, dividida por linhas mais grossas em nove quadrados 3×3, como uma grade de Sudoku. Embaixo dele fica uma bandeja com **três peças**. Cada peça é um formato fixo de 1 a 5 blocos: blocos soltos, barras curtas e compridas, cantos pequenos e grandes, quadrados, formatos de T, L, P, S e cruz, um U e até um par de blocos que só se tocam pelas pontas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
            ],
            tray: [["###"], ["##", "##"], ["#..", "#..", "###"]],
          },
          alt: "Um tabuleiro 9 por 9 vazio do Jogo de Blocos, dividido em nove quadrados 3 por 3. Embaixo, a bandeja tem três peças: uma barra de três blocos, um quadrado 2 por 2 e um canto grande em L.",
          caption: "Uma partida nova: o tabuleiro vazio e três peças na bandeja.",
        },
        {
          type: "p",
          text: "As peças **não podem ser giradas nem viradas**. Uma barra deitada continua deitada, então o mesmo formato em posições diferentes aparece como peças diferentes. Isso é uma grande parte do desafio: você precisa achar espaço para cada peça exatamente como ela vem.",
        },
      ],
    },
    {
      heading: "Como colocar uma peça",
      blocks: [
        {
          type: "ol",
          items: [
            "**Arraste** uma peça da bandeja para o tabuleiro. Uma sombra mostra onde ela vai cair.",
            "**Solte** onde a sombra couber. Se algum quadrado embaixo dela já estiver ocupado, a peça volta para a bandeja.",
            "**Coloque as três** peças, em qualquer ordem, e chegam três novas.",
          ],
        },
        {
          type: "p",
          text: "Você também pode tocar numa peça para pegá-la e depois tocar no tabuleiro onde ela deve ir. No computador, aperte 1, 2 ou 3 para escolher uma peça, mova-a com as setas e aperte Enter para soltá-la.",
        },
      ],
    },
    {
      heading: "Limpar linhas",
      blocks: [
        {
          type: "p",
          text: "Uma **linha** é uma fileira cheia, uma coluna cheia ou um quadrado 3×3 cheio. No momento em que uma peça completa uma, todos os blocos dela somem. As peças não caem depois: o resto do tabuleiro fica exatamente onde estava.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              "...2.....",
              ".........",
              ".........",
              "....3....",
              "...33....",
              "1.......2",
              "ccccccppp",
            ],
          },
          alt: "Um tabuleiro quase vazio. Uma barra de três blocos, em verde-claro, acabou de preencher os três últimos quadrados da fileira de baixo, e a fileira de baixo inteira está destacada porque vai sumir.",
          caption:
            "Uma barra de três blocos (verde-claro) completa a fileira de baixo, que some: 3 pontos pelos blocos mais 20 pela linha.",
        },
        {
          type: "p",
          text: "Fileiras, colunas e quadrados 3×3 podem sumir juntos. Complete mais de um com uma peça só e você fez um **combo**, que vale muito mais do que as mesmas linhas limpas uma de cada vez.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".......4.",
              ".......44",
              ".........",
              "....5....",
              "...555...",
              "ccc......",
              "ccp..4...",
              "ccpcccccc",
            ],
          },
          alt: "Um tabuleiro em que uma barra de dois blocos em pé, em verde-claro, preenche os últimos buracos da fileira de baixo e do quadrado 3 por 3 de baixo à esquerda. Os dois estão destacados porque somem juntos.",
          caption:
            "Uma barrinha completa a fileira de baixo e o quadrado de baixo à esquerda: duas linhas, 50 pontos mais 2 pelos blocos.",
        },
      ],
    },
    {
      heading: "Pontos e sequências",
      blocks: [
        {
          type: "p",
          text: "Cada bloco colocado vale 1 ponto. Limpar linhas vale muito mais, e mais ainda quando elas somem juntas:",
        },
        {
          type: "table",
          head: ["Linhas limpas por uma peça", "Pontos"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
        },
        {
          type: "p",
          text: "Limpe em várias jogadas seguidas e você monta uma **sequência**. A sua segunda jogada que limpa vale ×1,5, a terceira ×2, e o multiplicador continua subindo meio ponto a cada vez, até ×4. A sequência perdoa um pouco: você pode colocar até **duas peças que não limpam nada** entre uma limpeza e outra, mas a terceira peça sem limpar acaba com ela.",
        },
      ],
    },
    {
      heading: "Quando o jogo acaba",
      blocks: [
        {
          type: "p",
          text: "Não há cronômetro nem limite de jogadas. O jogo só acaba quando **nenhuma das peças que ainda estão na bandeja cabe em lugar nenhum** do tabuleiro. Basta uma peça que caiba para você continuar, então um único quadrado vazio pode salvar você se uma peça de 1 bloco estiver esperando.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "234.51.46",
              ".44646..5",
              "1.164..26",
              "16.6..6..",
              "...11..35",
              ".4434.4..",
              "..55..54.",
              "3..2.6.41",
              "66.231..4",
            ],
            tray: [["#####"], ["##", "##"], [".#.", "###", ".#."]],
          },
          alt: "Um tabuleiro bagunçado, com blocos espalhados por toda parte e só pequenos buracos entre eles. A bandeja tem uma barra de cinco blocos, um quadrado 2 por 2 e uma cruz, e nenhuma delas cabe em buraco nenhum.",
          caption:
            "Fim de jogo: muitos quadrados vazios, mas nenhuma sequência reta de cinco, nenhum 2×2 livre e nenhum espaço para a cruz.",
        },
        {
          type: "p",
          text: "É por isso que blocos espalhados são perigosos. Este tabuleiro está só um pouco mais da metade cheio, e mesmo assim nada cabe. No Fácil, se você ainda tiver o seu desfazer, o jogo para e deixa você voltar a última jogada antes de acabar.",
        },
      ],
    },
    {
      heading: "Sua primeira partida: um plano simples",
      blocks: [
        {
          type: "ol",
          items: [
            "**Olhe as três peças antes de mexer.** Pergunte onde cada uma vai ficar, não só a primeira.",
            "**Comece num canto ou numa borda.** Peças encostadas na parede deixam o meio livre para os formatos grandes que vêm depois.",
            "**Jogue as peças grandes primeiro,** enquanto ainda há espaço para elas, e guarde as pequenas para preencher buracos.",
            "**Mire nas linhas que você consegue terminar logo.** Uma fileira ou quadrado 3×3 com um ou dois buracos é uma limpeza esperando para acontecer.",
            "**Evite buracos soltos e presos.** Um quadrado com blocos nos quatro lados só pode ser preenchido por uma peça de 1 bloco.",
          ],
        },
        {
          type: "p",
          text: "Manter os blocos juntos pelas bordas, com o meio livre, é o coração de toda boa estratégia. Quando estiver pronto para combos, sequências e pontuações altas, leia as [dicas do Jogo de Blocos](/pt/guias/dicas-jogo-de-blocos/).",
        },
      ],
    },
    {
      heading: "Os modos do GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Peças", "Ajuda", "Meta"],
          rows: [
            [
              "Fácil",
              "Quase sempre pequenas; o jogo tenta dar bandejas em que todas cabem",
              "Um desfazer",
              "1.000",
            ],
            [
              "Médio",
              "Maiores; o jogo tenta fazer pelo menos uma caber",
              "Nenhuma",
              "1.500",
            ],
            ["Difícil", "Mais formatos chatos, pelo menos um cabe", "Nenhuma", "1.200"],
            ["Diário", "As mesmas peças para todo mundo", "Nenhuma", "1.200"],
          ],
          caption:
            "Chegue à meta para vencer; dobre-a para duas estrelas e triplique-a para três. O Me ensina funciona em todos os modos.",
        },
        {
          type: "p",
          text: "A ideia vai parecer familiar se você já jogou Block Blast ou outros jogos de encaixar blocos: colocar formatos, completar linhas, abrir espaço. A versão do GameLake usa um tabuleiro 9×9 em que os quadrados 3×3 também contam como linhas. Se ficar em dúvida sobre onde jogar, toque em **Me ensina**: o Hops destaca um lugar e explica por que ele é bom, seja porque limpa uma linha, deixa uma quase pronta ou encaixa uma peça grande enquanto ainda há espaço.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se joga o Jogo de Blocos?",
      "Arraste as três peças da bandeja para o tabuleiro 9×9. Complete uma fileira, uma coluna ou um quadrado 3×3 para limpá-lo. O jogo acaba quando nenhuma das suas peças cabe.",
    ],
    [
      "Dá para girar as peças no Jogo de Blocos?",
      "Não. As peças mantêm o formato e a direção em que chegam, então você precisa achar um lugar que sirva para elas como estão.",
    ],
    [
      "Os blocos caem depois que uma linha some?",
      "Não. Só a linha limpa desaparece; todos os outros blocos ficam onde estavam.",
    ],
    [
      "Como funciona a pontuação no Jogo de Blocos?",
      "1 ponto por bloco colocado, 20 pontos por uma linha, 50 por duas de uma vez, 90 por três e 140 por quatro, multiplicados pelo bônus da sequência.",
    ],
    [
      "Quando uma partida do Jogo de Blocos acaba?",
      "Quando nenhuma das peças que sobraram na bandeja cabe em lugar nenhum do tabuleiro. Não há cronômetro.",
    ],
    [
      "O que conta como linha?",
      "Uma fileira cheia, uma coluna cheia ou um quadrado 3×3 cheio. Os três somem do mesmo jeito.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
