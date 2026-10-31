import type { TranslatedArticle } from "../types";

/**
 * Localized, not just translated: a real Portuguese Hard puzzle from GameLake's own generator
 * (generate("pt", "hard", mulberry32(5), 0), theme "Vida no lago").
 */
const grid = [
  "GMAÇRAGEEOIR",
  "OOJEUGNARACU",
  "ROTSACRCSGCH",
  "BPEFBAGENSIC",
  "LRCLFIMRYDCO",
  "ATOUPTOAGONG",
  "LUNENCINZAVS",
  "TEIAGURATRAT",
  "NXIAARTNOLOE",
  "ENMARGEMAOGO",
  "RTLCRELMPATO",
  "MTJUNCOUCAGL",
];

const article: TranslatedArticle = {
  source: "how-to-find-words-in-a-word-search",
  slug: "como-achar-palavras-no-caca-palavras",
  game: "wordsearch",
  title: "Como achar palavras no caça-palavras mais rápido",
  seoTitle: "Como achar palavras no caça-palavras rápido | GameLake",
  description:
    "Dicas de caça-palavras que funcionam: procure a letra mais rara e pares como LH e NH, varra linha por linha, ache as longas primeiro e olhe as 8 direções.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para achar palavras no caça-palavras mais rápido, não leia a grade letra por letra para cada palavra. Escolha a **letra mais rara** da palavra (como X, J, Z, Q ou Ç) ou um **par marcante**, como LH, NH ou uma letra dobrada, varra a grade atrás dele e depois confira as **oito direções** em volta de cada achado. Faça primeiro as palavras longas e risque cada uma assim que achar.",
  sections: [
    {
      heading: "Primeiro, saiba para que lados as palavras podem ir",
      blocks: [
        {
          type: "p",
          text: "Uma palavra escondida é sempre uma linha reta de letras vizinhas, mas a linha pode apontar para oito lados: na horizontal, na vertical, nas duas diagonais e nessas quatro de trás para frente. Quantas delas o jogo usa decide o quanto ele é difícil, então confira antes de começar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: ["GMAÇR", "OOJEU", "ROTSA", "BPEFB", "LRCLF"],
            compass: "2,2",
          },
          alt: "Um bloco de 5 por 5 letras com oito setas saindo da letra do centro: para cima, para baixo, para a esquerda, para a direita e nas quatro diagonais.",
          caption: "A partir de qualquer letra, uma palavra pode seguir em até oito direções.",
        },
        {
          type: "table",
          head: ["Nível no GameLake", "Grade", "Palavras", "Direções"],
          rows: [
            ["Fácil", "8×8", "6", "Horizontal e vertical"],
            [
              "Médio (e o Diário)",
              "10×10",
              "8",
              "Horizontal, vertical e as diagonais para baixo à direita e para cima à direita",
            ],
            ["Difícil", "12×12", "11", "As oito, inclusive de trás para frente"],
          ],
        },
      ],
    },
    {
      heading: "Técnica 1: comece pela letra mais rara",
      blocks: [
        {
          type: "p",
          text: "Procurar a primeira letra é lento quando ela é comum, como A, E ou O, porque ela aparece em todo lugar. Em vez disso, procure a **letra menos comum da palavra**. Em português, letras como X, J, Z, Q, K, W e Ç aparecem muito menos, então há poucos lugares para conferir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            focus: ["8,1"],
            found: [["5,4", "9,0"]],
          },
          alt: "Um caça-palavras de 12 por 12. Só há um X na grade inteira, marcado em verde-limão, e a palavra PEIXE está destacada passando por ele na diagonal, de cima à direita para baixo à esquerda.",
          caption:
            "Procurando PEIXE? Só há um X nesta grade, então PEIXE tem que passar por ele. Ela corre na diagonal, de trás para frente.",
        },
        {
          type: "p",
          text: "Achou a letra rara? Olhe as oito vizinhas dela procurando a letra que vem depois (ou antes) na palavra e siga essa linha. Duas letras certas seguidas mostram a direção; o resto é só conferir.",
        },
      ],
    },
    {
      heading: "Técnica 2: procure pares de letras",
      blocks: [
        {
          type: "p",
          text: "Se a palavra não tem nenhuma letra rara, procure um par. O português tem pares que saltam aos olhos: o **LH** de ILHA e COELHO, o **NH** de GOLFINHO, o **CH** de CHUVA, o **QU** e o **GU** de CARANGUEJO, e as letras dobradas, como o **RR** de CARRO ou o **SS** de PÊSSEGO. O olho encontra duas letras juntas muito mais rápido do que uma letra entre 144.",
        },
        {
          type: "tip",
          text: "Cuidado com as iscas. As letras de enchimento são sorteadas, então um par pode aparecer por acaso (esta grade tem um CH solto no fim da terceira linha, e nenhuma palavra da lista tem CH). Confira sempre a palavra inteira antes de selecioná-la.",
        },
      ],
    },
    {
      heading: "Técnica 3: varra a grade em ordem",
      blocks: [
        {
          type: "p",
          text: "Olhar ao acaso faz você ver os mesmos lugares várias vezes. Em vez disso, varra: passe os olhos (ou o dedo) por cada linha, da esquerda para a direita, de cima para baixo, procurando uma única letra ou par. Depois varra as colunas de cima para baixo para pegar as palavras na vertical. Parece mais lento, mas você nunca deixa um pedaço de fora.",
        },
        {
          type: "p",
          text: "Uma versão mais rápida para quem já tem prática: guarde **a lista inteira de palavras** na cabeça enquanto varre e pare sempre que vir a letra rara de qualquer palavra da lista.",
        },
      ],
    },
    {
      heading: "Técnica 4: ache primeiro as palavras longas",
      blocks: [
        {
          type: "p",
          text: "Uma palavra longa tem muito menos lugares onde caber, e normalmente tem pelo menos uma letra marcante. Achá-la cedo também ajuda depois: as letras dela muitas vezes são compartilhadas com palavras mais curtas que a cruzam, e com as longas circuladas a grade parece menos cheia. Deixe as palavras de três e quatro letras para o final.",
        },
      ],
    },
    {
      heading: "Técnica 5: leia ao contrário as palavras invertidas",
      blocks: [
        {
          type: "p",
          text: "No Difícil, as palavras podem ir da direita para a esquerda e de baixo para cima. O cérebro está treinado para ler da esquerda para a direita, então é fácil passar batido por uma palavra invertida. Dois truques ajudam:",
        },
        {
          type: "ul",
          items: [
            "Soletre a palavra ao contrário na cabeça (CASTOR vira ROTSAC) e procure isso nas linhas.",
            "Use a **última** letra como ponto de partida: se a palavra termina numa letra incomum, procure-a e leia de trás para frente a partir dali.",
          ],
        },
      ],
    },
    {
      heading: "Técnica 6: risque conforme acha",
      blocks: [
        {
          type: "p",
          text: "Marque cada palavra que achar, na grade e na lista, para nunca procurá-la duas vezes. No GameLake, as palavras encontradas são circuladas com marca-texto e riscadas da lista automaticamente. Os círculos também mostram quais letras já foram usadas, o que ajuda a enxergar os vazios onde as últimas palavras se escondem.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            found: [
              ["1,10", "1,1"],
              ["7,11", "7,3"],
              ["8,0", "2,6"],
              ["8,9", "8,4"],
              ["2,5", "2,0"],
              ["9,2", "9,7"],
              ["0,6", "0,2"],
              ["3,11", "3,7"],
              ["11,2", "11,6"],
              ["5,4", "9,0"],
              ["10,8", "10,11"],
            ],
          },
          alt: "A mesma grade de 12 por 12 com as 11 palavras destacadas em cores diferentes: CARANGUEJO, TARTARUGA, NENUFAR, LONTRA, CASTOR, MARGEM, GARÇA, CISNE, JUNCO, PEIXE e PATO, na horizontal, na vertical, na diagonal e de trás para frente.",
          caption:
            "Resolvido: CARANGUEJO, TARTARUGA, NENUFAR, LONTRA, CASTOR, MARGEM, GARÇA, CISNE, JUNCO, PEIXE e PATO. Sete delas estão de trás para frente.",
        },
      ],
    },
    {
      heading: "Quando você travar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Troque de técnica.** Se a primeira letra não está funcionando, passe para a letra mais rara ou para um par.",
            "**Confira as direções que você vinha ignorando**, normalmente as de trás para frente e as diagonais.",
            "**Olhe para outro lado por um instante.** Um olhar descansado muitas vezes acha uma palavra pela qual você passou direto.",
            "**Use uma dica.** O GameLake dá três por jogo; cada uma aponta a primeira letra de uma palavra que você ainda não achou.",
          ],
        },
        {
          type: "p",
          text: "A velocidade conta para as estrelas. Você ganha três estrelas terminando **sem dicas** dentro do tempo-par (1 minuto e meio no Fácil, 3 no Médio, 5 no Difícil), e duas estrelas terminando dentro do dobro do tempo-par.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é o jeito mais rápido de resolver um caça-palavras?",
      "Procure a letra mais rara de cada palavra ou um par como LH ou NH em vez da primeira letra, confira as oito direções em volta de cada achado e ache primeiro as palavras longas.",
    ],
    [
      "Para quais direções as palavras podem ir no caça-palavras?",
      "Horizontal, vertical e diagonal, e nos jogos mais difíceis também de trás para frente em qualquer uma delas: oito no total. No GameLake, o Fácil usa horizontal e vertical, o Médio acrescenta duas diagonais e o Difícil usa as oito.",
    ],
    [
      "Devo procurar a primeira letra da palavra?",
      "Só se ela for uma letra pouco comum. Letras comuns como A, E ou O aparecem pela grade toda, então uma letra rara ou um par de letras é mais rápido de achar.",
    ],
    [
      "As palavras podem se cruzar no caça-palavras?",
      "Podem. Duas palavras podem dividir uma letra onde se cruzam, então uma letra já circulada ainda pode pertencer a outra palavra.",
    ],
    [
      "Como funcionam as dicas no caça-palavras do GameLake?",
      "Você tem três dicas por jogo. Cada uma marca a primeira letra de uma palavra que você ainda não achou. Para ganhar três estrelas, é preciso terminar sem dicas.",
    ],
  ],
  related: [
    "word-search-for-kids",
    "how-to-do-a-crossword-puzzle",
    "best-starting-words",
  ],
};

export default article;
