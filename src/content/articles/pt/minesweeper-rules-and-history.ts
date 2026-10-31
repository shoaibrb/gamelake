import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "minesweeper-rules-and-history",
  slug: "regras-e-historia-do-campo-minado",
  game: "minesweeper",
  title: "Regras e história do Campo Minado: quem inventou?",
  seoTitle: "Regras e história do Campo Minado: quem criou? | GameLake",
  description:
    "As regras do Campo Minado explicadas de um jeito simples, os tamanhos clássicos de tabuleiro e a história real: Mined-Out, Mines e a versão de 1990.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "No Campo Minado você abre quadrados numa grade evitando minas escondidas. Cada quadrado aberto mostra quantas minas encostam nele, e você vence abrindo todos os quadrados que não são minas. A versão mais conhecida, o **Campo Minado da Microsoft** (Minesweeper, no original), foi criada por **Curt Johnson e Robert Donner** e lançada em **1990** no Microsoft Entertainment Pack; depois passou a vir no Windows 3.1, em 1992.",
  sections: [
    {
      heading: "As regras do Campo Minado",
      blocks: [
        {
          type: "ol",
          items: [
            "**O tabuleiro** é uma grade de quadrados fechados. Um número definido de minas está escondido debaixo de alguns deles.",
            "**Abra um quadrado** clicando ou tocando nele. Se for uma mina, o jogo acaba.",
            "**Leia o número.** Um quadrado seguro mostra quantas minas há nos oito quadrados em volta dele (em cima, embaixo, à esquerda, à direita e nas quatro diagonais).",
            "**Quadrados em branco** não têm minas em volta, então o jogo abre todos os vizinhos sozinho, e é por isso que um clique pode limpar uma área grande.",
            "**Marque com bandeira** os quadrados que você acha que escondem minas (normalmente com o botão direito; no celular, segurando o dedo ou usando um modo bandeira). Quadrados com bandeira não podem ser abertos sem querer.",
            "**Vença** abrindo todos os quadrados que não são minas. Não é preciso marcar as minas.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#F##", "1221", "....", "...."],
            focus: ["1,1"],
          },
          alt: "Um tabuleiro pequeno de Campo Minado. A fileira de cima está fechada, com uma bandeira no segundo quadrado. Embaixo, os números 1, 2, 2, 1 e depois quadrados abertos em branco. O 2 marcado encosta em duas minas entre os quadrados fechados de cima.",
          caption:
            "Os números contam as minas nos oito quadrados em volta. O 2 marcado encosta na mina com bandeira e em mais uma.",
        },
        {
          type: "p",
          text: "A maioria das versões também tem um **contador de minas** (minas menos bandeiras colocadas) e um **cronômetro**. Muitas deixam o seu primeiro clique seguro, e algumas permitem o **chording**: clicar num número que já tem as suas minas marcadas abre o resto dos vizinhos dele.",
        },
      ],
    },
    {
      heading: "Tamanhos de tabuleiro e níveis de dificuldade",
      blocks: [
        {
          type: "p",
          text: "Os níveis clássicos do Windows viraram o padrão que a maioria das versões copia:",
        },
        {
          type: "table",
          head: ["Nível", "Tabuleiro", "Minas"],
          rows: [
            ["Principiante", "8×8 ou 9×9", "10"],
            ["Intermediário", "16×16", "40"],
            ["Avançado", "30×16", "99"],
          ],
        },
        {
          type: "p",
          text: "Os níveis do GameLake têm o tamanho certo para a tela do celular: o **Fácil** é 9×9 com 10 baiacus (a versão do lago para as minas), o **Médio** é 14×10 com 21, e o **Difícil** é 18×12 com 36. Também existe o lago Diário, que é o mesmo tabuleiro para todos os jogadores.",
        },
      ],
    },
    {
      heading: "Quem inventou o Campo Minado?",
      blocks: [
        {
          type: "p",
          text: "Não existe um único inventor. A ideia de ir descobrindo uma grade evitando minas escondidas apareceu em vários jogos antes da versão famosa:",
        },
        {
          type: "ul",
          items: [
            "**Mined-Out** (1983), um jogo para o computador doméstico ZX Spectrum criado por Ian Andrew e publicado pela Quicksilva, fazia o jogador atravessar um campo minado enquanto o jogo mostrava quantas minas havia ao lado dele, mas não onde.",
            "**Mines** (1987), de Tom Anderson, para estações de trabalho Unix, é outro dos primeiros jogos de desarmar minas.",
          ],
        },
        {
          type: "p",
          text: "A versão que deixou o jogo famoso no mundo todo é a da **Microsoft**. Ela foi criada por **Curt Johnson** e **Robert Donner**, os dois funcionários da Microsoft na época. Johnson a escreveu originalmente para o OS/2, da IBM, e Donner a levou para o Windows. Johnson já disse que o design foi inspirado em outro jogo (mas não, segundo ele, no Mined-Out), e qual foi esse jogo nunca ficou esclarecido, então desconfie de qualquer fonte que aponte um único \"inventor\".",
        },
      ],
    },
    {
      heading: "Quando o Campo Minado foi criado?",
      blocks: [
        {
          type: "table",
          head: ["Ano", "O que aconteceu"],
          rows: [
            ["1983", "O Mined-Out é lançado para o ZX Spectrum."],
            ["1987", "Surge o Mines, um jogo de desarmar minas para Unix."],
            [
              "1990",
              "O Campo Minado da Microsoft é lançado pela primeira vez, no Microsoft Entertainment Pack para Windows.",
            ],
            [
              "1992",
              "O Campo Minado passa a vir na instalação padrão do Windows 3.1, no lugar do Reversi.",
            ],
            [
              "2000",
              "Um artigo de matemática mostra que decidir se uma posição de Campo Minado é coerente é um problema NP-completo, um dos problemas difíceis da ciência da computação.",
            ],
            [
              "2007",
              "O novo visual do Windows Vista acrescenta um tema \"Jardim de flores\", com flores no lugar das minas.",
            ],
            [
              "2012",
              "O Windows 8 deixa de trazer o Campo Minado; em vez disso, a Microsoft o publica como aplicativo grátis na sua loja.",
            ],
          ],
        },
        {
          type: "p",
          text: "O Campo Minado se espalhou tanto porque veio de graça com o Windows por duas décadas. Muita gente diz que ele também teve um efeito colateral útil: assim como a Paciência acostumou as pessoas a arrastar com o mouse, o Campo Minado deixou os novos usuários de computador à vontade com cliques precisos nos botões esquerdo e direito.",
        },
      ],
    },
    {
      heading: "Por que ainda vale a pena jogar",
      blocks: [
        {
          type: "p",
          text: "Por baixo das minas, o Campo Minado é um quebra-cabeça de lógica, mais perto do Sudoku do que de um jogo de azar. Quando você aprende a ler os números em conjunto, padrões como o 1-2-1 começam a saltar aos olhos e dá para limpar tabuleiros inteiros sem nenhum clique arriscado. O nosso guia [como ganhar no Campo Minado](/pt/guias/como-ganhar-no-campo-minado/) mostra esses padrões com diagramas.",
        },
        {
          type: "p",
          text: "O Campo Minado do GameLake foi feito para telas de toque, e todo tabuleiro pode ser resolvido só com lógica, então você nunca precisa chutar. Se travar, o **Me ensina** mostra quais números ler e explica o próximo lance.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quais são as regras do Campo Minado?",
      "Abra todos os quadrados que não são minas. Cada quadrado aberto mostra quantas minas encostam nele, incluindo as diagonais. Use esses números para descobrir onde estão as minas, marque-as com bandeira e não as abra.",
    ],
    [
      "Quem inventou o Campo Minado?",
      "Nenhuma pessoa sozinha. Entre os jogos de caçar minas mais antigos estão o Mined-Out (1983) e o Mines (1987). A versão famosa da Microsoft foi feita por Curt Johnson e Robert Donner.",
    ],
    [
      "Quando o Campo Minado foi criado?",
      "O Campo Minado da Microsoft foi lançado em 1990 no Microsoft Entertainment Pack e passou a fazer parte do Windows 3.1 em 1992. Jogos parecidos já existiam desde 1983.",
    ],
    [
      "O que significam os números no Campo Minado?",
      "Quantas minas há nos oito quadrados em volta daquele número. Um quadrado em branco quer dizer zero.",
    ],
    [
      "O Campo Minado ainda vem no Windows?",
      "Deixou de vir com o Windows 8, em 2012. A Microsoft oferece um aplicativo grátis de Campo Minado na sua loja, e você pode jogar em qualquer navegador, por exemplo no GameLake.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-play-sudoku",
    "how-to-set-up-solitaire",
  ],
};

export default article;
