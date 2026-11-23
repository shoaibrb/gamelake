import type { TranslatedArticle } from "../types";

/** Uma parede com uma coluna aberta: a chance clássica de colocar a bola acima dos blocos. */
const gap = [
  "............",
  "aaaaaaaaa.aa",
  "bbbbbbbbb.bb",
  "ccccccccc.cc",
  "ddddddddd.dd",
  "eeeeeeeee.ee",
];

const article: TranslatedArticle = {
  source: "brick-breaker-tips",
  slug: "dicas-quebra-blocos",
  game: "brickbreaker",
  title: "Dicas de Quebra-Blocos: como mirar e passar de fase rápido",
  seoTitle: "Dicas de Quebra-Blocos: mire e passe de fase | GameLake",
  description:
    "Dicas de quebra-blocos: mire com as pontas da raquete, abra um túnel acima dos blocos, faça combos, use o TNT e os poderes e vença os chefões.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Para jogar bem Quebra-Blocos, **mire com a raquete**: o meio manda a bola reto para cima e as pontas mandam bem inclinada. Use isso para **abrir um buraco e colocar a bola acima dos blocos**, onde ela quebra vários sozinha e faz um combo enorme. Olhe para a bola, não para as cápsulas, desvie das ruins e guarde os tiros inclinados das pontas para os últimos blocos.",
  sections: [
    {
      heading: "1. Mire com a raquete, não com a sorte",
      blocks: [
        {
          type: "p",
          text: "Todo jogo de quebrar blocos deixa você guiar a bola com a raquete. No GameLake, o ponto onde a bola cai na bandeja de madeira decide a nova direção: o meio manda quase reto para cima, a meio caminho ela sai um pouco inclinada e bem na ponta sai com o ângulo mais fechado.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "A raquete com cinco setas saindo dela: reta para cima no meio, um pouco inclinadas a meio caminho e bem inclinadas em cada ponta.",
          caption:
            "O meio da raquete manda a bola reto para cima; as pontas mandam para os lados.",
        },
        {
          type: "p",
          text: "Então, quando quiser mandar a bola para a esquerda, pegue com a parte **esquerda** da raquete; para a direita, com a parte **direita**. Mova-se um pouco antes e deixe a bola cair onde você quer, em vez de correr atrás dela no último segundo, o que quase sempre termina numa batida no meio. No celular, deslize o polegar na faixa embaixo do tabuleiro para ver o campo todo.",
        },
        {
          type: "tip",
          text: "Difícil de imaginar? Ligue o **Me ensina** e o Hops mostra para você: onde a bola vai cair, onde colocar a raquete e qual bloco ela vai acertar.",
        },
      ],
    },
    {
      heading: "2. Abra um túnel e coloque a bola acima dos blocos",
      blocks: [
        {
          type: "p",
          text: "A melhor coisa que pode acontecer numa fase é a bola ir para **trás** da parede. Lá em cima ela quica entre o teto e o fundo dos blocos, quebrando um atrás do outro sem voltar para você. É assim também que saem os maiores combos.",
        },
        {
          type: "p",
          text: "Para chegar lá, escolha uma coluna (de preferência perto de uma parede lateral, onde é fácil mirar) e acerte até abrir tudo. Depois mande a bola por esse túnel com um tiro inclinado da ponta da raquete. Se a fase tiver paredes, procure os buracos entre elas: são túneis prontos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: gap,
            paddle: 200,
            shot: { u: 0.4, seconds: 4 },
            maxWidth: 340,
          },
          alt: "Cinco fileiras de blocos com uma coluna aberta perto do lado direito. Uma linha pontilhada sobe da raquete, bate na parede direita, passa pela coluna aberta e faz zigue-zague lá em cima, com vários blocos da fileira de cima apagados onde ela quebrou.",
          caption:
            "Um tiro pela coluna aberta e a bola vai quebrando o fundo da parede (os blocos apagados estão quebrados).",
        },
      ],
    },
    {
      heading: "3. Faça combos para pontuações altas",
      blocks: [
        {
          type: "p",
          text: "Os pontos se multiplicam enquanto a bola continua quebrando blocos sem tocar na raquete: a partir do 4º bloco valem ×2, a partir do 7º ×3, e o multiplicador continua subindo até ×5. Um tiro de túnel como o de cima vale muito mais do que os mesmos blocos quebrados um por um, e mais pontos dão mais estrelas.",
        },
        {
          type: "ul",
          items: [
            "O **TNT** é um presente para o combo: uma explosão quebra os blocos em volta e, se tiver mais TNT por perto, a cadeia inteira explode. Acerte quando ele estiver perto de blocos duros de aço ou cristal.",
            "**Três bolas** é uma máquina de combos. Várias bolas quebram blocos enquanto o combo sobe, e ele só zera quando uma bola toca na raquete.",
            "A **Bola de fogo** atravessa os blocos, então um tiro de fogo numa parede grossa pode quebrar uma fileira inteira de uma vez.",
          ],
        },
      ],
    },
    {
      heading: "4. Use os poderes, mas nunca corra atrás deles",
      blocks: [
        {
          type: "p",
          text: "Perder uma vida custa mais do que qualquer poder dá. Então a regra é simples: **a bola vem primeiro**. Só vá atrás de uma cápsula quando a bola estiver lá em cima e se afastando de você. E aprenda as duas ruins, **Encolher** e **Bola rápida**: deixe essas caírem.",
        },
        {
          type: "table",
          head: ["Poder", "Melhor uso"],
          rows: [
            [
              "Raquete larga",
              "Relaxe e tente tiros inclinados das pontas; uma raquete mais larga perdoa defesas atrasadas.",
            ],
            [
              "Três bolas",
              "Mande as bolas extras para um túnel ou para os blocos duros; não tente salvar as três.",
            ],
            [
              "Bola lenta",
              "Perfeita para os últimos blocos, quando você precisa de defesas calmas e precisas.",
            ],
            [
              "Raquete grudenta",
              "Pegue, deslize até onde quiser e toque para lançar a bola exatamente onde você mira.",
            ],
            [
              "Laser",
              "Pare a raquete embaixo de uma coluna de aço ou cristal e deixe os lasers irem quebrando.",
            ],
            [
              "Bola de fogo",
              "Mande para a parte mais grossa da parede ou direto no chefão.",
            ],
            [
              "Escudo",
              "Uma rede de segurança para uma bola: boa hora para arriscar um tiro bem inclinado.",
            ],
            [
              "Ímã",
              "As cápsulas vêm até você, e você continua de olho na bola. Cuidado: ele puxa as ruins também.",
            ],
          ],
        },
        {
          type: "p",
          text: "Os blocos de moeda sempre soltam um poder, então quebre logo: quanto antes o poder chegar, mais ele ajuda na fase. Nas fases de \"pegar as moedas\", eles são o próprio objetivo.",
        },
      ],
    },
    {
      heading: "5. Acabe rápido com os últimos blocos",
      blocks: [
        {
          type: "p",
          text: "Os últimos dois ou três blocos são onde vai a maior parte do tempo de uma fase. Dois hábitos ajudam:",
        },
        {
          type: "ol",
          items: [
            "**Veja onde o bloco está e mire nele.** Um bloco perto de uma parede lateral é mais fácil de acertar com um tiro inclinado da ponta oposta da raquete, batendo na parede no caminho. Blocos que se movem deslizam de um lado para o outro: mire onde eles vão estar, não onde estão.",
            "**Mude o ângulo se continuar errando.** Se a bola fica subindo e descendo pelo mesmo caminho, pegue com outra parte da raquete.",
          ],
        },
        {
          type: "p",
          text: "Olhe também o objetivo da fase. Numa fase de \"libertar os gatinhos\" você só precisa quebrar as cestas (2 golpes cada), e numa de \"chegar a uma pontuação\" você pode esquecer o último bloco assim que tiver os pontos.",
        },
      ],
    },
    {
      heading: "6. Fique calmo quando acelerar",
      blocks: [
        {
          type: "p",
          text: "As fases mais avançadas têm mais fileiras, blocos mais duros e uma bola um pouco mais rápida, e a cápsula Bola rápida acelera ainda mais. Deixe a raquete perto do meio enquanto a bola está lá em cima, assim você nunca fica a mais de meia tela de onde ela vai descer. A tela cheia deixa o tabuleiro maior, o que ajuda muito no celular.",
        },
        {
          type: "p",
          text: "A cada 10 fases vem um **chefão**: uma criatura grande de blocos que aguenta muitos golpes, desliza lá em cima e solta cápsulas ruins. Desvie do que ele solta, mantenha a bola viva e vá desgastando; com Bola de fogo ou Laser a luta fica bem mais curta.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como mirar no Quebra-Blocos?",
      "Com a raquete. O ponto onde a bola cai define o ângulo: o meio manda quase reto para cima e as pontas mandam bem inclinada. Pegue com a parte esquerda para mandar para a esquerda e com a direita para mandar para a direita.",
    ],
    [
      "Qual é a melhor estratégia no Quebra-Blocos?",
      "Abrir uma coluna perto de uma parede lateral e mandar a bola por ela. Quando a bola está acima dos blocos, ela quebra vários sozinha e faz um combo enorme enquanto você só espera ela voltar.",
    ],
    [
      "Como fazer muitos pontos?",
      "Com combos longos. Os pontos se multiplicam enquanto a bola quebra blocos sem tocar na raquete, até ×5, então túneis, cadeias de TNT e três bolas pontuam muito mais do que golpes soltos. Vidas sobrando no final também aumentam a pontuação.",
    ],
    [
      "Como vencer uma fase de chefão?",
      "Primeiro mantenha a bola viva e acerte o chefão sempre que ele passar pelo caminho dela. Desvie das cápsulas ruins que ele solta e pegue uma Bola de fogo ou um Laser se cair: eles acabam com ele bem mais rápido.",
    ],
    [
      "Devo pegar sempre os poderes?",
      "Não. Só quando a bola estiver bem lá em cima, e nunca Encolher nem Bola rápida. Perder um poder bom não custa nada, mas perder a bola custa uma vida.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-history",
    "bubble-shooter-tips",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
