import type { TranslatedArticle } from "../types";

const heartRows = ["1 1", "5", "5", "3", "1"];
const heartCols = ["2", "4", "4", "4", "2"];

const article: TranslatedArticle = {
  source: "how-to-solve-nonograms",
  slug: "como-resolver-nonograma",
  game: "nonograms",
  title: "Como resolver nonograma: guia para iniciantes",
  seoTitle: "Como resolver nonograma: guia para iniciantes | GameLake",
  description:
    "Aprenda a resolver nonogramas passo a passo: como funcionam as pistas, a sobreposição, linhas cheias, quadrados fora de alcance, bordas e linhas prontas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para resolver um nonograma, trabalhe uma linha ou coluna de cada vez e só marque os quadrados que conseguir provar. Comece pelas linhas cujas pistas somam a linha inteira e depois use a **sobreposição**: empurre cada bloco o máximo possível para a esquerda e o máximo possível para a direita, e pinte os quadrados que ele cobre nas duas vezes. Marque com ✕ os quadrados que nenhum bloco alcança e vá alternando entre linhas e colunas até o desenho aparecer.",
  sections: [
    {
      heading: "Como funcionam as pistas do nonograma",
      blocks: [
        {
          type: "p",
          text: "Um nonograma é uma grade com números ao lado de cada linha e acima de cada coluna. Cada número é um **bloco** de quadrados pintados naquela linha, em ordem. \"3 1\" quer dizer um bloco de 3, depois pelo menos um quadrado vazio, depois um bloco de 1. Um 0 quer dizer que a linha inteira está vazia. Preencha cada linha de acordo com a sua pista e aparece um desenho em pixels.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.#.", "#####", "#####", ".###.", "..#.."],
            rowClues: heartRows,
            colClues: heartCols,
          },
          alt: "Um nonograma 5 por 5 resolvido que mostra um coração. Pistas das linhas, de cima para baixo: 1 1, 5, 5, 3, 1. Pistas das colunas, da esquerda para a direita: 2, 4, 4, 4, 2.",
          caption:
            "Um nonograma 5×5 resolvido: as pistas descrevem um coração. Vamos resolvê-lo passo a passo no final.",
        },
        {
          type: "p",
          text: "Esses quebra-cabeças foram inventados no Japão no fim da década de 1980, por Non Ishida e, de forma independente, pelo criador de quebra-cabeças Tetsuya Nishio. O nome nonograma vem de \"Non\" mais \"diagrama\", e você também vai encontrá-los com os nomes griddlers, hanjie, pintar por números ou picross.",
        },
      ],
    },
    {
      heading: "Técnica 1: linhas que somam certinho",
      blocks: [
        {
          type: "p",
          text: "Some os números da pista, mais um espaço entre cada par de blocos. Se o total for igual ao tamanho da linha, só existe um jeito de encaixá-la, e dá para preencher a linha inteira de uma vez. Uma pista igual ao tamanho da linha (como um 5 numa linha de 5) é o caso mais simples.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["++++*+++++"],
            rowClues: ["4 5"],
          },
          alt: "Uma linha de 10 quadrados com a pista 4 5: os quatro primeiros quadrados estão pintados, o quinto está marcado com ✕ e os cinco últimos estão pintados.",
          caption:
            "4 + 1 espaço + 5 = 10, então esta linha de 10 fica resolvida na hora.",
        },
      ],
    },
    {
      heading: "Técnica 2: a sobreposição",
      blocks: [
        {
          type: "p",
          text: "Este é o truque mais útil dos nonogramas. Empurre um bloco o máximo possível para uma ponta e depois o máximo possível para a outra. Qualquer quadrado coberto **nas duas vezes** precisa estar pintado, esteja o bloco onde estiver de verdade.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaaaaaa...", "...aaaaaaa", "...++++..."],
            rowClues: ["esq.", "dir.", "7"],
          },
          alt: "Três linhas de 10 quadrados. A primeira mostra um bloco de 7 empurrado para a esquerda, a segunda o mesmo bloco empurrado para a direita, e a terceira mostra pintados os 4 quadrados do meio, cobertos nas duas vezes.",
          caption:
            "Um 7 numa linha de 10: empurrado para a esquerda ou para a direita, ele sempre cobre os 4 quadrados do meio.",
        },
        {
          type: "p",
          text: "Um jeito rápido de contar: a sobreposição é a pista menos o espaço que sobra. Aqui, 10 − 7 = 3 quadrados de folga, então 7 − 3 = 4 quadrados são certos. Qualquer bloco maior que metade da sua linha já dá alguma coisa numa linha vazia.",
        },
        {
          type: "p",
          text: "Também funciona com vários blocos. Encoste todos à esquerda, com um espaço entre cada um, depois todos à direita, e compare cada bloco com ele mesmo:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaa.aaaa..", "..aaa.aaaa", "..+...++.."],
            rowClues: ["esq.", "dir.", "3 4"],
          },
          alt: "Três linhas de 10 quadrados. Blocos de 3 e de 4 encostados à esquerda e depois à direita. No resultado, o quadrado 3 (coberto pelo 3 nas duas vezes) e os quadrados 7 e 8 (cobertos pelo 4 nas duas vezes) estão pintados.",
          caption:
            "Pista 3 4 numa linha de 10: o 3 sempre cobre o quadrado 3, e o 4 sempre cobre os quadrados 7 e 8.",
        },
        {
          type: "tip",
          text: "Compare um bloco só com **ele mesmo**. Onde o 3 empurrado para a direita se sobrepõe ao 4 empurrado para a esquerda, nada está provado, porque são blocos diferentes.",
        },
      ],
    },
    {
      heading: "Técnica 3: marque com ✕ os quadrados que nenhum bloco alcança",
      blocks: [
        {
          type: "p",
          text: "Quando uma linha já tem alguns quadrados pintados, os blocos não deslizam com tanta liberdade. Descubra até onde cada bloco ainda consegue chegar; qualquer quadrado fora do alcance de todos os blocos precisa estar vazio, então marque-o com ✕.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*...#...**"],
            rowClues: ["4"],
          },
          alt: "Uma linha de 10 com a pista 4. O quadrado 5 já está pintado. O quadrado 1 e os quadrados 9 e 10 estão marcados com ✕; os quatro quadrados de cada lado do quadrado 5 continuam em aberto.",
          caption:
            "O único 4 precisa incluir o quadrado pintado, então ele chega no máximo a 3 quadrados de cada lado dele. Os quadrados 1, 9 e 10 estão fora.",
        },
      ],
    },
    {
      heading: "Técnica 4: forçando a partir da borda",
      blocks: [
        {
          type: "p",
          text: "Um quadrado pintado na borda da grade (ou logo ao lado de um quadrado com ✕) só pode ser o **começo do primeiro bloco**. Então o bloco inteiro fica definido, e o quadrado depois dele precisa estar vazio.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["#++*......"],
            rowClues: ["3 2"],
          },
          alt: "Uma linha de 10 com a pista 3 2. O primeiro quadrado está pintado, então os quadrados 2 e 3 são pintados para completar o 3, e o quadrado 4 é marcado com ✕.",
          caption:
            "O primeiro quadrado está pintado, então o 3 precisa começar ali: pinte mais dois e marque o seguinte com ✕.",
        },
        {
          type: "p",
          text: "Um quadrado pintado perto da borda funciona de um jeito parecido. Numa linha cuja primeira pista é 3, um segundo quadrado pintado quer dizer que o 3 também precisa cobrir o terceiro quadrado, porque o bloco não pode começar mais à esquerda que a borda.",
        },
      ],
    },
    {
      heading: "Técnica 5: blocos prontos e linhas prontas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Um bloco completo ganha um ✕ de cada lado.** Se um bloco já tem o tamanho da sua pista, os quadrados logo antes e logo depois dele precisam estar vazios.",
            "**Uma linha pronta é toda marcada com ✕.** Quando todos os blocos de uma linha estão desenhados, todos os outros quadrados dela estão vazios. No GameLake, ative o **✕ auto** e o jogo marca para você.",
            "**Um 0 limpa a linha inteira.** Marque todos os quadrados com ✕.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**#**##***"],
            rowClues: ["1 2"],
          },
          alt: "Uma linha de 10 com a pista 1 2. O 1 e o 2 já estão pintados, então todos os outros quadrados estão marcados com ✕.",
          caption:
            "O 1 e o 2 já estão desenhados, então o resto da linha está vazio.",
        },
        {
          type: "p",
          text: "Os ✕ importam tanto quanto os quadrados pintados. Cada ✕ encurta o espaço em que um bloco pode deslizar, o que alimenta direto as técnicas de sobreposição e de alcance nas linhas que cruzam ali.",
        },
      ],
    },
    {
      heading: "Juntando tudo: resolva um coração 5×5",
      blocks: [
        {
          type: "p",
          text: "Aqui está o coração do começo, resolvido só com as técnicas acima, alternando entre linhas e colunas:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: [".....", "+++++", "+++++", "..+..", "....."],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [1, 2, 3],
              },
              alt: "Passo 1: as linhas 2 e 3 estão totalmente pintadas, e o quadrado do meio da linha 4 está pintado.",
              caption:
                "1. Linhas: os dois 5 preenchem as suas linhas, e a sobreposição do 3 dá o quadrado do meio da linha 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["*...*", "#####", "#####", "*+#+*", "*...*"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [0, 1, 3, 4],
              },
              alt: "Passo 2: as colunas das pontas estão completas, então os outros quadrados delas são marcados com ✕. Os 4 das colunas 2 e 4 preenchem a linha 4.",
              caption:
                "2. Colunas: os 2 das pontas estão prontos, então marque o resto com ✕. Os 4 das colunas 2 e 4 precisam cobrir a linha 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x+*+x", "#####", "#####", "x###x", "x...x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [0],
              },
              alt: "Passo 3: na linha de cima, com as duas pontas marcadas com ✕, o 1 1 precisa ir nos quadrados 2 e 4, com um espaço no meio.",
              caption:
                "3. Linhas: só sobram três quadrados na linha de cima para o 1 1, então fica pintado, espaço, pintado.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x#x#x", "#####", "#####", "x###x", "x*+*x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [1, 2, 3],
              },
              alt: "Passo 4: o 4 da coluna do meio precisa chegar à linha de baixo, e os quadrados de baixo das colunas 2 e 4 são marcados com ✕. O coração está completo.",
              caption:
                "4. Colunas: o 4 do meio precisa chegar à linha de baixo; as colunas 2 e 4 estão prontas. Resolvido!",
            },
          ],
        },
      ],
    },
    {
      heading: "Resolvendo nonogramas no GameLake",
      blocks: [
        {
          type: "p",
          text: "Cada nonograma do GameLake foi verificado por um solucionador para ter uma única resposta que dá para alcançar **uma linha de cada vez**, usando só o tipo de raciocínio deste guia, então você nunca precisa chutar. Escolha **Fácil** (5×5 a 8×8), **Médio** (10×10), **Difícil** (15×15) ou o desenho **Diário**, que é um 10×10.",
        },
        {
          type: "ul",
          items: [
            "Toque num quadrado para pintar, ou arraste por uma linha para pintar vários. Mude para ✕, ou segure o dedo, para marcar quadrados vazios.",
            "Fácil, Médio e Diário mostram um quadrado errado na hora; Médio e Diário dão três vidas. O Difícil não confere nada até o desenho estar certo, então use os ✕ para se organizar.",
            "Travou? O **Me ensina** destaca os próximos quadrados que você consegue descobrir e diz por quê, nos mesmos termos de cima: uma linha que soma certinho, a sobreposição (para um 7 numa linha de 10: \"comece onde começar, os 4 do meio precisam estar pintados\"), quadrados que nenhum bloco alcança, um bloco que só cabe num lugar ou uma linha pronta para marcar com ✕.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Como se resolve um nonograma?",
      "Trabalhe uma linha de cada vez. Preencha as linhas cujas pistas somam o tamanho inteiro, use a sobreposição nas pistas grandes, marque com ✕ os quadrados que nenhum bloco alcança e vá alternando entre linhas e colunas.",
    ],
    [
      "Por onde começar um nonograma?",
      "Pelas pistas maiores e pelas linhas que somam certinho, como um 5 numa linha de 5 ou 4 5 numa linha de 10. Elas dão quadrados numa grade vazia.",
    ],
    [
      "Precisa chutar no nonograma?",
      "Não num quebra-cabeça bem feito. Cada nonograma do GameLake pode ser resolvido com lógica, uma linha de cada vez, e tem uma única resposta.",
    ],
    [
      "O que significa um 0 no nonograma?",
      "Que aquela linha não tem nenhum quadrado pintado, então dá para marcar todos os quadrados dela com ✕.",
    ],
    [
      "Que outros nomes o nonograma tem?",
      "Griddlers, hanjie, pintar por números e picross são outros nomes para o mesmo tipo de quebra-cabeça lógico de desenho.",
    ],
    [
      "Quem inventou o nonograma?",
      "Non Ishida e Tetsuya Nishio, de forma independente, no Japão, no fim da década de 1980. O nome vem de \"Non\" e \"diagrama\".",
    ],
  ],
  related: [
    "nonogram-techniques",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
