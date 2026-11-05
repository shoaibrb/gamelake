import type { CardsDiagram, TranslatedArticle } from "../types";

/** A Golf deal, column by column from the top card to the bottom (playable) one. */
const DEAL = [
  ["K♠", "4♦", "9♣", "2♥", "7♣"],
  ["3♣", "J♥", "6♠", "Q♦", "5♥"],
  ["8♦", "A♠", "10♣", "4♥", "9♦"],
  ["6♦", "Q♣", "2♠", "J♣", "8♠"],
  ["A♥", "7♦", "K♣", "3♥", "10♠"],
  ["5♣", "9♠", "4♣", "7♥", "J♦"],
  ["10♥", "2♣", "8♣", "A♦", "6♥"],
];

const piles: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [{ backs: 16 }, { card: "6♣" }, null, null, null, null, null],
  topLabels: [
    { from: 0, to: 0, text: "Compra" },
    { from: 1, to: 1, text: "Monte" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-golf-solitaire",
  slug: "como-jogar-paciencia-golfe",
  game: "golf",
  title: "Como jogar Paciência Golfe: regras, pontuação e par",
  seoTitle: "Como jogar Paciência Golfe: regras | GameLake",
  description:
    "Regras da Paciência Golfe: sete colunas de cinco, cartas uma acima ou abaixo no monte, a compra, reis e ases, o par e uma volta de nove buracos.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Na Paciência Golfe você distribui **35 cartas viradas para cima em sete colunas de cinco** e as limpa sobre um único monte. A carta de baixo de qualquer coluna pode ir para o monte quando é **uma acima ou uma abaixo** da carta do topo, seja qual for o naipe: um 7 vai sobre um 6 ou um 8. Quando nada encaixa, você vira uma carta nova da compra. Como no golfe de verdade, **menos é melhor**: cada buraco conta as cartas que sobram.",
  sections: [
    {
      heading: "A preparação",
      blocks: [
        {
          type: "p",
          text: "O Golfe usa um baralho de 52 cartas. Distribua **sete colunas de cinco cartas**, todas viradas para cima e sobrepostas para que dê para ler todas: 35 cartas no total. As outras **17 cartas** formam o monte de compra. Vire a primeira para começar o **monte** (também chamado de descarte), e ficam 16 cartas na compra.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", ...piles, columns: DEAL.map((up) => ({ up })), numbers: true },
          alt: "Uma mão de Paciência Golfe: sete colunas de cinco cartas viradas para cima. Acima delas, o monte de compra virado para baixo e o monte com o 6 de paus no topo.",
          caption: "Uma mão nova: sete colunas de cinco, a compra e o 6♣ que começa o monte.",
        },
        {
          type: "p",
          text: "No GameLake a compra e o monte ficam abaixo das colunas, e uma pequena etiqueta na compra mostra quantas cartas ainda restam.",
        },
      ],
    },
    {
      heading: "A regra: uma acima ou uma abaixo",
      blocks: [
        {
          type: "p",
          text: "Só **a carta de baixo de cada coluna** (a que não tem nada por cima) pode se mover. Ela vai para o monte quando está **exatamente um valor acima ou abaixo** da carta do topo. Naipe e cor não importam. Aí ela vira a nova carta do topo, e a próxima precisa encaixar nela.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...piles,
            columns: DEAL.map((up) => ({ up })),
            ring: ["c0", "c1"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "A mesma mão. O 7 de paus embaixo da coluna 1 e o 5 de copas embaixo da coluna 2 estão circulados em verde-limão, e uma seta leva o 5 de copas para o 6 de paus no monte.",
          caption: "Sobre o 6♣ você pode jogar o 7♣ ou o 5♥. Cada carta jogada descobre a que está acima dela.",
        },
        {
          type: "p",
          text: "Então dá para subir e descer à vontade: 6, 5, 6, 7, 8, 7… Cada carta jogada é uma carta a menos na mesa, e uma série de jogadas sem tocar na compra se chama **sequência**. Toque numa carta livre para jogá-la ou arraste-a para o monte. No **Fácil**, as cartas que encaixam se acendem.",
        },
      ],
    },
    {
      heading: "Reis e ases em cada nível",
      blocks: [
        {
          type: "p",
          text: "As pontas do baralho são onde as regras do Golfe mais mudam de mesa para mesa. O GameLake usa uma regra do rei diferente em cada nível, da mais amigável à mais rígida das tradicionais:",
        },
        {
          type: "table",
          head: ["Nível", "Sobre um rei", "Sobre um ás", "A regra"],
          rows: [
            ["Fácil", "Dama ou ás", "2 ou rei", "O rei e o ás são vizinhos (Q–K–A–2)"],
            ["Médio", "Dama", "2", "Nada dá a volta"],
            ["Difícil", "Nada", "2", "Um rei no monte encerra a sequência"],
          ],
          caption: "O buraco do dia usa as regras do Médio. Um rei sempre pode ir sobre uma dama.",
        },
        {
          type: "tip",
          text: "No Difícil, um rei no monte obriga você a comprar em seguida. Jogue os reis quando nada mais encaixar.",
        },
      ],
    },
    {
      heading: "A compra",
      blocks: [
        {
          type: "p",
          text: "Quando nenhuma carta de baixo encaixa, toque na compra: a carta de cima vai virada para o monte e passa a ser a carta em que você joga. A compra é percorrida **uma vez só**, não há nova distribuição. Você também pode comprar mesmo quando algo encaixa, e às vezes essa é a jogada mais esperta (veja o [guia de estratégia](/pt/guias/estrategia-paciencia-golfe/)).",
        },
        {
          type: "p",
          text: "O buraco termina quando as colunas ficam vazias, ou quando a compra acaba e nenhuma carta de baixo encaixa no monte.",
        },
      ],
    },
    {
      heading: "A pontuação de um buraco",
      blocks: [
        {
          type: "p",
          text: "O Golfe é pontuado como o golfe: **quanto menos, melhor**. Um buraco vale **um ponto por carta que sobra nas colunas**. Se você limpar as 35, ele vale **menos um por carta da compra que você não precisou usar**.",
        },
        {
          type: "table",
          head: ["Como o buraco terminou", "Pontuação"],
          rows: [
            ["Sobraram 4 cartas nas colunas", "4"],
            ["Sobrou 1 carta nas colunas", "1"],
            ["Colunas limpas com a última carta da compra", "0"],
            ["Colunas limpas com 5 cartas sobrando na compra", "−5"],
          ],
          caption: "O melhor buraco possível é −16: todas as cartas fora sem comprar nenhuma carta.",
        },
        {
          type: "p",
          text: "Cada buraco também tem um **par de 3, 4 ou 5**: mais ou menos o que um jogador constante faz naquela mão. Bata o par por um e o jogo chama de **Birdie**; por dois, **Eagle**. Um acima é **Bogey**, dois acima é **Duplo bogey**.",
        },
      ],
    },
    {
      heading: "Uma volta de nove buracos",
      blocks: [
        {
          type: "p",
          text: "Uma volta tem **nove buracos**, cada um com uma mão diferente. A barra acima da mesa mostra o **Buraco** (1/9, 2/9…), o **Par** e seu resultado em relação ao par até agora (E quer dizer no par). O **Cartão** embaixo da mesa é preenchido buraco a buraco, com os buracos abaixo do par em um círculo, os acima do par em um quadrado e o **Total** no fim. Depois de cada buraco, toque em **Próximo buraco**.",
        },
        {
          type: "ul",
          items: [
            "Termine a volta **no par ou abaixo** para vencer. Acima do par, a volta conta como terminada mesmo assim.",
            "**Desfazer** volta jogadas durante um buraco. Se um buraco fica sem jogadas, você ainda pode desfazer e tentar outro caminho; um buraco limpo já está no cartão.",
            "**Nova volta** distribui nove buracos novos.",
          ],
        },
      ],
    },
    {
      heading: "Níveis, o buraco do dia e Me ensina",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Regra do rei", "Mãos"],
          rows: [
            ["Fácil", "O rei e o ás dão a volta", "As mãos mais amigáveis; as cartas que encaixam se acendem"],
            ["Médio", "Uma dama pode ir sobre um rei", "Todas as mãos que o solucionador consegue limpar"],
            ["Difícil", "Nada sobre um rei", "Mãos mais duras, par 4 ou 5"],
            ["Diário", "Como no Médio", "Um buraco, o mesmo para todos a cada dia"],
          ],
        },
        {
          type: "p",
          text: "Muitas mãos de Golfe ao acaso não podem ser limpas. Toda mão do GameLake foi **verificada por um solucionador** com as regras do nível, então as 35 cartas sempre podem sair. O **buraco do dia** só conta como feito quando você limpa todas as cartas; se faltarem jogadas, tente o buraco de novo ou desfaça algumas jogadas.",
        },
        {
          type: "p",
          text: "Travou? Toque em **Me ensina**. O Hops pede ao solucionador a jogada que mantém a mesa limpável, destaca essa jogada e explica o motivo numa linha, por exemplo que ela começa a sequência mais longa ou descobre uma carta útil. Se não for mais possível limpar tudo, ele mostra a jogada que deixa menos cartas.",
        },
      ],
    },
    {
      heading: "Um primeiro buraco, passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Olhe a carta do topo do monte e encontre todas as cartas de baixo que estão um valor acima ou abaixo dela.",
            "Antes de tocar, siga cada opção algumas cartas à frente: qual mantém a sequência por mais tempo?",
            "Jogue a sequência até nada encaixar.",
            "Compre uma carta e olhe de novo.",
            "Repita até as colunas ficarem vazias ou a compra acabar, e toque em **Próximo buraco**.",
          ],
        },
        {
          type: "p",
          text: "Quer mais? A [estratégia da Paciência Golfe](/pt/guias/estrategia-paciencia-golfe/) mostra como planejar sequências longas e quando comprar. Se você gosta desse tipo de jogo, a [Paciência TriPeaks](/pt/guias/como-jogar-paciencia-tripeaks/) usa a mesma regra de uma acima ou uma abaixo em três picos, e a [Paciência Pirâmide](/pt/guias/como-jogar-paciencia-piramide/) junta pares que somam 13. Ou [jogue Paciência Golfe](/pt/jogos/paciencia-golfe/) agora.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se joga Paciência Golfe?",
      "Distribua sete colunas de cinco cartas viradas para cima e vire uma carta da compra para o monte. Passe a carta de baixo de qualquer coluna para o monte quando ela for uma acima ou uma abaixo da carta do topo, seja qual for o naipe. Quando nada encaixa, compre outra carta. Limpe as colunas para a melhor pontuação.",
    ],
    [
      "Como funciona a pontuação da Paciência Golfe?",
      "Menos é melhor. Um buraco vale um ponto por carta que sobra nas colunas. Se você limpar todas, cada carta da compra não usada vale menos um. No GameLake uma volta tem nove buracos, cada um com par 3, 4 ou 5.",
    ],
    [
      "Dá para jogar um rei sobre um ás na Paciência Golfe?",
      "Só no Fácil, onde o rei e o ás são vizinhos. No Médio (e no Diário) nada dá a volta, mas uma dama pode ir sobre um rei. No Difícil nada vai sobre um rei.",
    ],
    [
      "O naipe importa na Paciência Golfe?",
      "Não. Só o valor conta: qualquer 8 vai sobre qualquer 7 ou 9.",
    ],
    [
      "Dá para passar pela compra mais de uma vez?",
      "Não. No Golfe cada carta da compra é virada uma vez só. Quando a compra está vazia e nenhuma carta de baixo encaixa, o buraco acaba.",
    ],
    [
      "Toda partida de Paciência Golfe pode ser vencida?",
      "Nem toda mão ao acaso, principalmente com regras rígidas para o rei. Toda mão do GameLake foi verificada por um solucionador com as regras do nível, então sempre dá para limpar todas as cartas.",
    ],
  ],
  related: ["golf-solitaire-strategy", "how-to-play-tripeaks-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-solitaire"],
};

export default article;
