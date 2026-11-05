import type { TranslatedArticle } from "../types";

/** A Golf hole in progress, column by column from the top card to the bottom (playable) one. */
const MID = [
  ["Q♣", "3♦", "9♠"],
  ["K♦", "5♣", "6♠", "7♦"],
  ["2♣", "J♥", "6♣"],
  ["A♦", "10♠", "4♥", "5♦"],
  ["8♣", "3♠", "4♣"],
  ["J♠", "10♦"],
  ["K♥", "2♦", "Q♥", "3♣"],
];

const article: TranslatedArticle = {
  source: "golf-solitaire-strategy",
  slug: "estrategia-paciencia-golfe",
  game: "golf",
  title: "Estratégia de Paciência Golfe: 7 dicas para limpar mais buracos",
  seoTitle: "Estratégia de Paciência Golfe: 7 dicas | GameLake",
  description:
    "Vença mais buracos na Paciência Golfe: planeje a sequência mais longa, ataque as colunas altas, conte os valores, guarde cartas-ponte e use bem a compra.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "O segredo da Paciência Golfe é **planejar a sequência inteira antes de jogar a primeira carta**. Quando duas cartas encaixam no monte, siga cada uma algumas cartas à frente e fique com a que vai mais longe. Ataque primeiro as **colunas mais altas**, **conte quantas cartas de cada valor ainda restam** e guarde as **cartas-ponte** para depois. Compre só quando nenhuma jogada ajudar, porque cada carta da compra que você poupa é uma tacada a menos na pontuação.",
  sections: [
    {
      heading: "1. Siga cada opção até o fim da sequência",
      blocks: [
        {
          type: "p",
          text: "No Golfe tudo se decide nas escolhas. Muitas vezes duas ou três cartas de baixo encaixam no monte, e cada uma abre um caminho diferente, porque muda a carta do topo e descobre uma carta nova na coluna. Antes de tocar, percorra cada caminho de cabeça até ele parar. A carta que começa a sequência mais longa costuma ser a certa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 9 }, { card: "8♥" }, null, null, null, null, null],
            topLabels: [
              { from: 0, to: 0, text: "Compra" },
              { from: 1, to: 1, text: "Monte" },
            ],
            columns: MID.map((up) => ({ up })),
            ring: ["c1"],
            warn: ["c0"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "Um buraco de Golfe em andamento com o 8 de copas no monte. O 9 de espadas embaixo da coluna 1 está circulado em laranja; o 7 de ouros embaixo da coluna 2 está circulado em verde-limão, com uma seta para o monte.",
          caption: "O 9♠ e o 7♦ encaixam os dois no 8♥. O 9♠ leva ao 10♦ e ao J♠ e para. O 7♦ começa uma sequência de nove.",
        },
        {
          type: "p",
          text: "Esta é a sequência a partir do 7♦ (regras do Médio): **7♦, 6♠, 5♣, 6♣, 5♦, 4♥, 3♣, 4♣, 3♠**. Ela desce, sobe de novo, desce outra vez e tira cartas de cinco colunas. A corrente 9♠, 10♦, J♠ não some: ela espera um 8 ou um 10 que saia mais tarde da compra.",
        },
        {
          type: "tip",
          text: "Lembre que uma sequência pode mudar de direção a qualquer momento. Depois de um 5 sobre um 6 pode vir outro 6, então uma coluna de cincos e seis pode sumir em zigue-zague.",
        },
      ],
    },
    {
      heading: "2. Ataque primeiro as colunas altas",
      blocks: [
        {
          type: "p",
          text: "Uma coluna de cinco esconde quatro cartas que você não alcança, enquanto uma coluna de uma ou duas está quase pronta. Quando duas jogadas forem igualmente boas, pegue a carta da **coluna mais alta**: ela descobre uma carta que você ainda não podia usar e deixa as colunas curtas para fechar no fim do buraco. Colunas que continuam altas até o fim são o motivo mais comum de cartas sobrando.",
        },
      ],
    },
    {
      heading: "3. Conte os valores que restam",
      blocks: [
        {
          type: "p",
          text: "Cada valor tem exatamente **quatro cartas**. Dê uma olhada no monte enquanto joga: se três 8 já saíram, um 9 embaixo de uma coluna só tem mais um 8 no baralho inteiro onde cair, além dos 10. As cartas cujos vizinhos estão acabando são as que ficam encalhadas, então tire-as enquanto ainda dá.",
        },
        {
          type: "ul",
          items: [
            "Fique de olho nas **lacunas**: quando todos os 6 já saíram, um 5 só pode ir sobre um 4 e um 7 só sobre um 8, então as cartas baixas e altas não se encontram mais numa mesma sequência.",
            "Uma carta coberta pela própria vizinha é fácil: numa coluna com um 7 logo acima de um 8, jogar o 8 deixa o 7 vir logo em seguida.",
            "No Médio e no Difícil, reis e ases são os mais difíceis de encaixar: um ás só vai sobre um 2, e um rei só sobre uma dama.",
          ],
        },
      ],
    },
    {
      heading: "4. Guarde suas cartas-ponte",
      blocks: [
        {
          type: "p",
          text: "Algumas cartas são **pontes**: são o único jeito de ligar duas partes da mesa. Se o único 9 livre é o que liga os 8 de um lado com os 10 do outro, jogá-lo cedo numa sequência curta pode partir a mesa em duas. Às vezes a melhor jogada é **comprar mesmo com algo encaixando** e guardar a ponte para quando ela começar uma sequência longa.",
        },
        {
          type: "p",
          text: "É a jogada que iniciantes mais têm dificuldade de ver, e é exatamente o que o **Me ensina** aponta quando diz que uma carta encaixa, mas jogá-la agora deixa você travado depois.",
        },
      ],
    },
    {
      heading: "5. Quando comprar",
      blocks: [
        {
          type: "p",
          text: "A compra é sua única fonte de novos pontos de partida, e ela é percorrida uma vez só. Use com cuidado:",
        },
        {
          type: "ol",
          items: [
            "Antes de comprar, confira **todas** as cartas de baixo contra o monte. É fácil não ver uma carta na coluna 7 enquanto você olha a coluna 1.",
            "Compre quando **nada encaixa**, ou quando a única jogada gastaria uma carta-ponte.",
            "Não entre em pânico quando a compra estiver no fim: uma mesa limpa pontua bem mesmo com uma só carta sobrando.",
            "Depois que as colunas ficam vazias, cada carta da compra que você não precisou vale **menos um**. Um buraco limpo com 6 cartas sobrando vale −6, muitas vezes bem abaixo do par.",
          ],
        },
      ],
    },
    {
      heading: "6. Planeje em torno dos reis",
      blocks: [
        {
          type: "p",
          text: "Como lidar com os reis depende do nível. No **Fácil**, o rei e o ás são vizinhos, então um rei é só mais um elo (Q–K–A–2). No **Médio** e no **Diário**, sobre um rei só vai uma dama, então os reis ficam quase no fim do caminho. No **Difícil**, nada vai sobre um rei: jogar um encerra a sequência na hora.",
        },
        {
          type: "tip",
          text: "No Difícil, jogue o rei como **última carta de uma sequência**, quando você já ia comprar de qualquer jeito. Jogado no meio, ele desperdiça o resto da sequência.",
        },
      ],
    },
    {
      heading: "7. Aprenda com o Me ensina e o Desfazer",
      blocks: [
        {
          type: "p",
          text: "Toda mão do GameLake foi verificada por um solucionador, então as 35 cartas sempre podem ser limpas. Na dúvida, toque em **Me ensina**: o Hops destaca a jogada que ainda limpa a mesa e explica numa linha. Quando um buraco fica sem jogadas, use **Desfazer** para voltar à última grande escolha e tente a outra carta. Depois de alguns buracos assim, você vai começar a ver as sequências sozinho.",
        },
        {
          type: "p",
          text: "Começando agora? Veja [como jogar Paciência Golfe](/pt/guias/como-jogar-paciencia-golfe/). Para mais jogo de uma acima ou uma abaixo, experimente a [estratégia da Paciência TriPeaks](/pt/guias/estrategia-paciencia-tripeaks/), ou planeje de outro jeito com a [estratégia da Paciência Pirâmide](/pt/guias/estrategia-paciencia-piramide/) e as [dicas de Paciência Spider](/pt/guias/como-ganhar-na-paciencia-spider/). Depois [jogue Paciência Golfe](/pt/jogos/paciencia-golfe/) e veja quanto abaixo do par você chega.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia para a Paciência Golfe?",
      "Planeje cada sequência antes de começar: quando duas cartas encaixam, siga as duas algumas cartas à frente e fique com a que vai mais longe. Limpe primeiro as colunas altas, acompanhe quais valores estão acabando e guarde as cartas-ponte para sequências longas.",
    ],
    [
      "Quando comprar na Paciência Golfe?",
      "Quando nenhuma carta de baixo encaixa, ou quando a única que encaixa é uma ponte que você vai precisar depois. Cada carta da compra que você não usar vale menos um quando as colunas ficam limpas.",
    ],
    [
      "Vale a pena comprar mesmo quando uma carta encaixa?",
      "Sim. Se jogar a carta agora só começa uma sequência curta e corta uma mais longa depois, comprar antes salva essa carta. O Me ensina aponta esses momentos.",
    ],
    [
      "Qual é uma boa pontuação na Paciência Golfe?",
      "Qualquer resultado no par do buraco (3, 4 ou 5) ou abaixo. Limpar as 35 cartas vale 0 ou menos, então qualquer mesa limpa bate o par.",
    ],
    [
      "Paciência Golfe é sorte ou habilidade?",
      "As duas coisas. A ordem da compra é sorte, mas qual carta você escolhe quando várias encaixam é habilidade, e isso decide a maioria dos buracos. No GameLake toda mão pode ser limpa, então com bom planejamento dá para vencer qualquer buraco.",
    ],
  ],
  related: ["how-to-play-golf-solitaire", "tripeaks-solitaire-strategy", "pyramid-solitaire-strategy", "spider-solitaire-strategy"],
};

export default article;
