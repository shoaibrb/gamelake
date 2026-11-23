import type { TranslatedArticle } from "../types";

const fleet = [
  { r: 1, c: 1, len: 5 },
  { r: 3, c: 8, len: 4, vertical: true },
  { r: 4, c: 1, len: 3 },
  { r: 6, c: 4, len: 3, vertical: true },
  { r: 9, c: 7, len: 2 },
];

const article: TranslatedArticle = {
  source: "how-to-play-sea-battle",
  slug: "como-jogar-batalha-naval",
  game: "battleship",
  title: "Como jogar Batalha Naval: regras e montagem",
  seoTitle: "Como jogar Batalha Naval: regras e montagem | GameLake",
  description:
    "Regras da Batalha Naval para iniciantes: a grade 10×10, a frota de cinco barcos, como posicionar, como atirar, acerto e água, afundar barcos e como vencer.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Na Batalha Naval, dois jogadores escondem cada um uma frota de barcos numa **grade 10×10** e depois se revezam dizendo casas para atirar na grade do outro. Quem defende responde **acertou** ou **água**, e um barco **afunda** quando todas as suas casas foram atingidas. Vence quem afundar primeiro a frota inteira do adversário.",
  sections: [
    {
      heading: "Do que você precisa",
      blocks: [
        {
          type: "p",
          text: "A Batalha Naval é um jogo de adivinhação para dois jogadores que é jogado com lápis e papel há gerações. Cada jogador precisa de duas grades 10×10: uma para os seus barcos e outra para anotar os tiros que dá no adversário. As colunas costumam ter letras de **A a J** e as linhas números de **1 a 10**, então cada casa tem um nome, como B2 ou I7.",
        },
        {
          type: "p",
          text: "Jogando online, o jogo faz as anotações por você. No GameLake você joga contra o **Hops**: as suas águas aparecem com os seus barcos, as águas do Hops ficam escondidas, e cada acerto e cada água são marcados automaticamente.",
        },
      ],
    },
    {
      heading: "A frota",
      blocks: [
        {
          type: "table",
          head: ["Tamanho do barco", "Quantos", "Casas"],
          rows: [
            ["5 casas", "1", "5"],
            ["4 casas", "1", "4"],
            ["3 casas", "2", "6"],
            ["2 casas", "1", "2"],
            ["**Total**", "**5 barcos**", "**17**"],
          ],
          caption: "A frota do GameLake, igual para os dois lados.",
        },
        {
          type: "p",
          text: "Essa é a frota mais comum, e significa que 17 das 100 casas escondem um barco. Algumas versões no papel usam mais barcos, e menores (no Brasil é comum jogar com submarinos, hidroaviões e outros); combinem a frota antes de começar.",
        },
      ],
    },
    {
      heading: "Posicionando os seus barcos",
      blocks: [
        {
          type: "ol",
          items: [
            "Coloque cada barco em **linha reta**, na horizontal ou na vertical. Nada de barcos na diagonal.",
            "Todas as casas de um barco precisam ficar **dentro da grade**, e os barcos não podem se sobrepor.",
            "No GameLake, os barcos **nunca se encostam**, nem pelas pontas: sempre há pelo menos uma casa de água em volta de cada barco. Muita gente usa a mesma regra no papel.",
            "Mantenha a sua disposição em segredo. No papel, sente de um jeito que o adversário não veja a sua grade.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: Array(10).fill(".........."),
            boats: fleet,
          },
          alt: "Uma grade 10 por 10 com letras de A a J na horizontal e números de 1 a 10 na vertical. Um barco de 5 casas vai de B2 a F2. Um barco de 4 casas desce de I4 a I7. Um barco de 3 casas vai de B5 a D5, outro desce de E7 a E9, e um barco de 2 casas vai de H10 a I10. Nenhum barco encosta em outro.",
          caption:
            "Uma frota válida: cinco barcos retos, nenhum encostado em outro, nem na diagonal.",
        },
        {
          type: "p",
          text: "No GameLake você não arrasta os barcos um por um. Toque em **Embaralhar barcos** até gostar da disposição e depois em **Começar batalha**. Todo embaralhamento segue as regras acima.",
        },
      ],
    },
    {
      heading: "Revezando: como funcionam os tiros",
      blocks: [
        {
          type: "ol",
          items: [
            "Na sua vez, **diga uma casa** da grade do adversário (no GameLake, toque nela).",
            "O adversário responde **água** se ali só houver água ou **acertou** se houver parte de um barco. Anote o resultado: o GameLake mostra um acerto com um marcador laranja e a água com um anel branco.",
            "Quando todas as casas de um barco forem atingidas, quem defende diz **afundou**. O GameLake revela o barco afundado na grade.",
            "No GameLake, **um acerto ou um afundamento dá direito a outro tiro**. Depois de uma água, é a vez do Hops atirar nas suas águas.",
            "Você atira primeiro. O jogo continua até uma das frotas acabar.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: [
              "....o.....",
              ".......o..",
              "..o.......",
              "eeeee...t.",
              "exxxe...x.",
              "eeeee...x.",
              "......o.t.",
              ".o........",
              "......o...",
              ".........o",
            ],
            boats: [{ r: 4, c: 1, len: 3, sunk: true }],
          },
          alt: "As águas do Hops no meio de uma partida. Um barco de 3 casas afundado vai de B5 a D5, e as casas em volta dele estão riscadas como vazias. Dois acertos estão empilhados em I5 e I6, com as casas de cima e de baixo, I4 e I7, marcadas como os próximos tiros. Anéis brancos marcam águas em outros lugares.",
          caption:
            "No meio da partida: um barco afundado (as casas riscadas em volta dele só podem ser água) e dois acertos numa coluna. Atire em I4 ou I7 em seguida.",
        },
      ],
    },
    {
      heading: "Anotando no papel",
      blocks: [
        {
          type: "p",
          text: "Se você joga com lápis e papel, uma boa anotação evita discussões. Marque os seus tiros na segunda grade: um X para acerto e um ponto para água. Marque os tiros do adversário na sua própria grade do mesmo jeito, para os dois sempre saberem quais casas já foram ditas. Mantenha uma lista da frota e risque cada barco quando ele afundar.",
        },
        {
          type: "p",
          text: "Diga cada tiro em voz alta, com a letra e o número (\"C7\"), e responda com sinceridade na hora. O jogo só funciona se os dois confiarem nas respostas, e esse é um dos motivos pelos quais jogar online contra o Hops é prático: o computador não mente.",
        },
      ],
    },
    {
      heading: "Como vencer",
      blocks: [
        {
          type: "p",
          text: "Afunde os cinco barcos do adversário, todas as 17 casas, antes que ele afunde os seus. No GameLake, a tela final mostra quantos tiros você deu e a sua pontaria, então dá para tentar vencer com menos tiros na próxima vez.",
        },
      ],
    },
    {
      heading: "Diferenças de regra que você pode encontrar",
      blocks: [
        {
          type: "p",
          text: "A Batalha Naval é jogada no papel há muito tempo, então cada família e cada país joga um pouquinho diferente. Estas são as diferenças mais comuns:",
        },
        {
          type: "table",
          head: ["Regra", "GameLake", "Alternativa comum"],
          rows: [
            [
              "Depois de um acerto",
              "Atira de novo",
              "Um tiro por vez, acertando ou não (a regra comum do jogo de tabuleiro vendido em caixa)",
            ],
            [
              "Barcos encostados",
              "Não pode, nem na diagonal",
              "Pode, desde que os barcos não se sobreponham",
            ],
            [
              "Dizer qual barco afundou",
              "O barco afundado aparece na grade",
              "Quem defende diz \"afundou\" e muitas vezes diz qual barco era",
            ],
            [
              "Tiros por vez",
              "Um de cada vez",
              "Variante de rajada: um tiro para cada barco seu que ainda está boiando (no Brasil, muita gente joga com três tiros por vez)",
            ],
          ],
        },
        {
          type: "p",
          text: "A regra de não encostar deixa o jogo mais parecido com um quebra-cabeça: assim que um barco afunda, você sabe que todas as casas em volta dele estão vazias.",
        },
      ],
    },
    {
      heading: "Três dicas para iniciantes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Procure num padrão de tabuleiro de xadrez.** O menor barco tem duas casas, então sempre cobre uma casa de cada cor. Atirar só numa cor acha todos os barcos com metade dos tiros.",
            "**Depois de um acerto, teste as quatro casas em volta.** Quando tiver dois acertos em linha, continue nessa linha até o barco afundar.",
            "**Pule a água em volta dos barcos afundados.** No GameLake os barcos nunca se encostam, então essas casas estão sempre vazias.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            rows: [
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
            ],
            boats: fleet,
          },
          alt: "A mesma frota com pontos em casas alternadas, num padrão de tabuleiro de xadrez. Todo barco cobre pelo menos um ponto.",
          caption:
            "Pontos em metade das casas, e todo barco fica sobre pelo menos um deles.",
        },
        {
          type: "p",
          text: "Os três níveis do Hops também jogam de jeitos diferentes. No **Fácil** ele atira ao acaso, mas termina de afundar os barcos que acerta; no **Médio** ele caça num padrão de tabuleiro de xadrez; no **Difícil** ele calcula onde os seus barcos têm mais chance de caber.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantos barcos tem a Batalha Naval?",
      "No GameLake, cinco: um de 5 casas, um de 4, dois de 3 e um de 2, somando 17 casas. As versões no papel às vezes usam outra frota.",
    ],
    [
      "Os barcos podem se encostar na Batalha Naval?",
      "Não no GameLake: todo barco tem pelo menos uma casa de água em volta, contando as diagonais. Algumas versões no papel e de tabuleiro permitem encostar.",
    ],
    [
      "Acertar dá direito a outra jogada?",
      "No GameLake, sim: um acerto ou um afundamento deixa você atirar de novo. Em algumas versões, inclusive a regra comum do jogo de caixa, cada jogador atira uma vez por rodada, aconteça o que acontecer.",
    ],
    [
      "A Batalha Naval do GameLake é o jogo clássico?",
      "É o mesmo jogo naval clássico de adivinhação que todo mundo conhece, só que numa carta náutica e com barquinhos de madeira. A grade, a frota e a ideia são as mesmas; algumas regrinhas mudam.",
    ],
    [
      "Quem começa na Batalha Naval?",
      "No GameLake você sempre atira primeiro. No papel, os jogadores costumam tirar no cara ou coroa ou se revezar para começar.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
