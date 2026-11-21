import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "block-puzzle-tips",
  slug: "dicas-jogo-de-blocos",
  game: "blockpuzzle",
  title: "Dicas do Jogo de Blocos: como fazer muitos pontos",
  seoTitle: "Dicas do Jogo de Blocos: como fazer mais pontos | GameLake",
  description:
    "Faça mais pontos no Jogo de Blocos: deixe o meio livre, planeje as três peças, ponha as grandes primeiro, evite buracos e emende combos e sequências.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para fazer muitos pontos no Jogo de Blocos (block puzzle), **deixe o meio do tabuleiro livre** para as peças grandes sempre caberem, **olhe as três peças antes de colocar qualquer uma** e normalmente jogue a maior primeiro, e **nunca deixe quadradinhos vazios** presos entre blocos. Os pontos vêm das linhas limpas, então prepare **combos** (várias linhas com uma peça só) e continue limpando jogada após jogada para montar o multiplicador de **sequência**.",
  sections: [
    {
      heading: "Como funciona a pontuação",
      blocks: [
        {
          type: "p",
          text: "O tabuleiro é 9×9, dividido em nove quadrados 3×3. Você recebe três peças por vez e as arrasta para o tabuleiro; as peças não podem ser giradas. Complete uma **linha** inteira, uma **coluna** inteira ou um **quadrado 3×3** inteiro e esses blocos somem. Quando as três peças são colocadas, chegam três novas. O jogo acaba quando **nenhuma** das peças que sobraram na bandeja cabe em lugar nenhum.",
        },
        {
          type: "p",
          text: "No GameLake, cada bloco colocado vale 1 ponto, mas os pontos de verdade vêm de limpar linhas, e eles crescem rápido quando você limpa várias de uma vez:",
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
          caption:
            "Linhas, colunas e quadrados 3×3 contam todos como linhas. Uma sequência multiplica esses pontos.",
        },
        {
          type: "p",
          text: "Limpe jogada após jogada e você monta uma **sequência**: a segunda jogada seguida que limpa vale ×1,5, a terceira ×2, e assim por diante até ×4. Você pode colocar até duas peças que não limpam nada no meio sem perder a sequência; a terceira acaba com ela.",
        },
      ],
    },
    {
      heading: "1. Deixe o centro livre",
      blocks: [
        {
          type: "p",
          text: "O problema são as peças maiores. A barra de 5 precisa de cinco quadrados vazios em linha reta, e o canto grande, a cruz e o T comprido precisam cada um de uma área 3×3. O meio do tabuleiro é o único lugar onde elas sempre cabem, e também o mais difícil de arrumar depois que fica bagunçado. Construa das bordas e dos cantos para dentro, e trate o quadrado central como a última coisa a preencher.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "112223344",
              "1.......4",
              "5.......4",
              "5..ooo...",
              "5..ooo..6",
              "...ooo..6",
              "2.......6",
              "2........",
              "22.113355",
            ],
            tray: [["#####"], ["#..", "#..", "###"], ["##", "##"]],
          },
          alt: "Um tabuleiro do Jogo de Blocos com blocos nas bordas e o quadrado 3×3 do meio vazio. Embaixo, a bandeja tem uma barra de cinco, um canto grande em L e um quadrado 2×2, e as três peças caberiam.",
          caption:
            "Um tabuleiro saudável: os blocos ficam junto às bordas, o centro (colorido) está livre, e até a barra de 5 e o canto grande cabem com folga.",
        },
      ],
    },
    {
      heading: "2. Olhe as três peças primeiro",
      blocks: [
        {
          type: "p",
          text: "Antes de colocar qualquer coisa, olhe a bandeja inteira e pergunte: **onde cada uma dessas três vai ficar?** A ordem importa. Uma peça pequena largada sem cuidado pode ocupar o único lugar que sobrava para uma grande, e aí você fica com uma peça que não cabe e o jogo acaba.",
        },
        {
          type: "ul",
          items: [
            "**Coloque primeiro a peça maior ou mais chata,** enquanto ainda há espaço para ela.",
            "**As peças pequenas são o seu recheio.** Guarde-as para os buracos que as grandes não conseguem usar.",
            "**Se uma jogada limpa uma linha,** conte o espaço que ela libera: às vezes jogar primeiro uma peça pequena para limpar uma linha é o que abre espaço para a grande.",
          ],
        },
      ],
    },
    {
      heading: "3. Não deixe buracos soltos",
      blocks: [
        {
          type: "p",
          text: "Um quadrado vazio com blocos nos quatro lados só pode ser preenchido pela peça de 1 bloco (ou limpando uma linha que passe por ele). Com dois ou três desses espalhados, cada linha e coluna em que eles estão fica quase impossível de completar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "1.2.33..4",
              "11h2.3.44",
              "..5.6.3..",
              ".55.66h6.",
              "...2..1..",
              ".44.2...5",
              "44h12.3.5",
              "..1..6...",
              "1...66.22",
            ],
          },
          alt: "Um tabuleiro bagunçado do Jogo de Blocos, com peças espalhadas por toda parte e três quadrados vazios soltos, circulados em laranja, presos nos quatro lados.",
          caption:
            "Um tabuleiro em apuros: blocos espalhados pelo meio e três buracos presos (circulados) que só um bloco sozinho consegue preencher.",
        },
        {
          type: "p",
          text: "Coloque as peças bem encaixadas na borda do tabuleiro ou em outros blocos, com os lados retos se tocando. Um tabuleiro arrumado, com bordas retas, deixa espaço para qualquer formato; um tabuleiro irregular quase não deixa espaço para nenhum.",
        },
      ],
    },
    {
      heading: "4. Prepare combos",
      blocks: [
        {
          type: "p",
          text: "Limpar uma linha de cada vez mantém você vivo, mas soma pontos devagar. Em vez disso, monte duas linhas que estejam faltando quadrados **no mesmo ponto**, uma linha e uma coluna que se cruzam, ou uma linha e um quadrado 3×3, e depois complete as duas com uma peça só.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "22..c....",
              "2...c..3.",
              "....c..33",
              "5...c....",
              "55..c..1.",
              "5...c..1.",
              "4...c.611",
              "44..p.66.",
              "cccppcccc",
            ],
          },
          alt: "Um tabuleiro do Jogo de Blocos em que uma pequena peça de canto com três blocos, em verde-claro, acabou de preencher os últimos espaços da linha de baixo e da coluna do meio. Os blocos dessa linha e dessa coluna estão destacados porque vão sumir.",
          caption:
            "Uma pequena peça de canto (verde-claro) completa a linha de baixo e a coluna do meio ao mesmo tempo: duas linhas, 50 pontos em vez de 20.",
        },
        {
          type: "p",
          text: "Não se esqueça dos quadrados 3×3. Eles costumam ser as linhas mais rápidas de completar, e uma peça que fecha um quadrado e uma linha juntos é um combo barato.",
        },
      ],
    },
    {
      heading: "5. Mantenha a sequência viva",
      blocks: [
        {
          type: "p",
          text: "Como a sequência sobrevive a duas jogadas sem limpar, o melhor ritmo é: limpa, coloca, coloca, limpa. Tenha sempre pelo menos uma linha a uma peça de ficar completa, para que, quando a sequência precisar de uma limpeza, você tenha uma pronta. Várias linhas pela metade espalhadas pelo tabuleiro são melhores do que uma linha perfeita que precisa de uma barra de 5.",
        },
      ],
    },
    {
      heading: "6. Limpe antes que o tabuleiro encha",
      blocks: [
        {
          type: "p",
          text: "Quando o tabuleiro passar de mais ou menos metade cheio, pare de montar combos e comece a limpar o que der. Um combo não vale nada se o espaço acabar antes de você terminá-lo. Nessa hora, limpar linhas no meio do tabuleiro vale ainda mais, porque reabre o espaço de que as peças grandes precisam.",
        },
      ],
    },
    {
      heading: "Fácil, Médio, Difícil e o Diário",
      blocks: [
        {
          type: "ul",
          items: [
            "**O Fácil** dá principalmente peças pequenas, tenta dar bandejas em que todas cabem e deixa você desfazer uma jogada. Meta: 1.000 pontos.",
            "**O Médio** dá peças maiores e garante que pelo menos uma peça de cada bandeja nova caiba. Meta: 1.500 pontos.",
            "**O Difícil** dá mais formatos chatos, mas também garante que pelo menos uma peça de cada bandeja caiba. Meta: 1.200 pontos.",
            "**O Diário** dá a todo mundo as mesmas peças na mesma ordem, então dá para comparar pontuações de forma justa. Meta: 1.200 pontos.",
          ],
        },
        {
          type: "p",
          text: "Chegue à meta para a partida contar como vitória, e dobre ou triplique a meta para ganhar mais estrelas. Se não enxergar uma boa jogada, toque em **Me ensina**: o Hops destaca um lugar e explica por que ele é bom, por exemplo porque limpa uma linha, quase completa uma ou coloca uma peça grande enquanto ainda há espaço. Curte quebra-cabeças assim? Veja as nossas [dicas de Bubble Shooter](/pt/guias/dicas-bubble-shooter/) ou o [Sudoku para iniciantes](/pt/guias/como-jogar-sudoku/), que usa a mesma grade 9×9 de caixas 3×3.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como fazer muitos pontos no Jogo de Blocos?",
      "Limpe várias linhas com uma peça para fazer combos e continue limpando jogada após jogada para ganhar o multiplicador de sequência. Deixe o meio livre e evite buracos soltos para conseguir jogar por bastante tempo.",
    ],
    [
      "Quando o Jogo de Blocos acaba?",
      "Quando nenhuma das peças da bandeja cabe em lugar nenhum do tabuleiro. Guardar espaço para as peças grandes é o segredo para partidas longas.",
    ],
    [
      "Dá para girar as peças no Jogo de Blocos?",
      "Não. As peças mantêm o formato, então é preciso planejar onde cada uma vai caber antes de colocá-la.",
    ],
    [
      "O que conta como linha no Jogo de Blocos?",
      "Uma linha cheia, uma coluna cheia ou um quadrado 3×3 cheio. Os três somem do mesmo jeito, e limpar vários com uma peça é um combo.",
    ],
    [
      "Como funciona a sequência?",
      "Cada jogada seguida que limpa aumenta o multiplicador: ×1,5 na segunda, ×2 na terceira, até ×4. Até duas jogadas sem limpar no meio mantêm a sequência.",
    ],
    [
      "Devo colocar a peça maior primeiro?",
      "Normalmente, sim. As peças grandes precisam de mais espaço, então coloque-as enquanto ainda cabem e guarde as pequenas para preencher buracos.",
    ],
  ],
  related: [
    "how-to-play-block-puzzle",
    "bubble-shooter-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
