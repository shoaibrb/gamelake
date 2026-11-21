import type { TranslatedArticle } from "../types";

/** The original layout (same as the English file). */
const classic = [
  "............",
  "............",
  "aaaaaaaaaaaa",
  "aaaaaaaaaaaa",
  "ffffffffffff",
  "ffffffffffff",
  "bbbbbbbbbbbb",
  "bbbbbbbbbbbb",
  "cccccccccccc",
  "cccccccccccc",
];

const article: TranslatedArticle = {
  source: "brick-breaker-history",
  slug: "historia-do-quebra-blocos",
  game: "brickbreaker",
  title: "História do quebra-blocos: dos fliperamas aos celulares",
  seoTitle: "História do quebra-blocos: quem criou o primeiro? | GameLake",
  description:
    "De onde vem o quebra-blocos: o original de fliperama de 1976, o protótipo de Steve Wozniak, o multibola, os poderes e o celular que deu nome ao gênero.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "O primeiro quebra-blocos foi um jogo de fliperama lançado em **maio de 1976**, criado por **Nolan Bushnell e Steve Bristow**, com um protótipo montado por **Steve Wozniak** com a ajuda de Steve Jobs. Ele transformou o jogo de raquetes para dois jogadores num jogo solo contra uma parede de blocos. O multibola chegou em 1978, os poderes nos anos 1980, e uma versão para celular de 1999 deu ao gênero o nome em inglês que muita gente usa até hoje: brick breaker.",
  sections: [
    {
      heading: "O original de fliperama de 1976",
      blocks: [
        {
          type: "p",
          text: "A Atari lançou Breakout nos fliperamas em maio de 1976. Os criadores, Nolan Bushnell e Steve Bristow, queriam uma versão para um jogador dos jogos de raquete e bolinha que tinham feito o sucesso da empresa: em vez de um segundo jogador, você joga contra uma parede.",
        },
        {
          type: "p",
          text: "A parede tinha **oito fileiras** de blocos, duas de cada cor, amarelo, verde, laranja e vermelho, de baixo para cima. Os blocos das fileiras de baixo valiam menos do que os de cima. A tela em si era em preto e branco: as cores vinham de tiras de película colorida coladas sobre o monitor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: classic,
            ball: [70, 230],
            paddle: 150,
            maxWidth: 320,
          },
          alt: "Um campo com oito fileiras completas de blocos: duas rosa em cima, depois duas laranja, duas verdes e duas amarelas embaixo, com a bola e a raquete abaixo delas.",
          caption:
            "O layout original de oito fileiras (duas de cada uma das quatro cores), desenhado com os blocos de cafeteria do GameLake.",
        },
        {
          type: "p",
          text: "Ele também criou regras que os jogos de quebra-blocos usam até hoje. A bola acelerava durante o jogo (depois de um certo número de batidas e quando chegava pela primeira vez às fileiras de cima), e quando a bola atravessava até o teto, a raquete encolhia pela metade.",
        },
      ],
    },
    {
      heading: "Quem montou o primeiro protótipo?",
      blocks: [
        {
          type: "p",
          text: "A parte mais conhecida da história é o protótipo. Steve Wozniak, que na época trabalhava na Hewlett-Packard, o projetou com a ajuda do amigo Steve Jobs, que trabalhava na empresa de fliperamas. O acordo pagava um bônus para cada chip que o projeto economizasse abaixo de 50. O projeto de Wozniak usava uns 44 chips, impressionantemente poucos, mas era tão compacto que ficava difícil de fabricar, e a máquina de produção acabou usando cerca de 100.",
        },
        {
          type: "p",
          text: "A divisão do dinheiro virou uma nota de rodapé famosa: Wozniak contou depois que recebeu 350 dólares e que achava que o valor combinado era 700. Pouco depois do protótipo, em abril de 1976, os dois Steves fundaram a Apple.",
        },
      ],
    },
    {
      heading: "Multibola, poderes e os anos 1980",
      blocks: [
        {
          type: "ul",
          items: [
            "**1978**: uma continuação trouxe partidas com mais de uma bola ao mesmo tempo, a ancestral de todo poder de multibola.",
            "**1978**: uma versão para console levou o jogo para dentro de casa.",
            "**1986**: Arkanoid, da Taito, transformou a raquete numa nave espacial e acrescentou cápsulas que caíam e mudavam o jogo: uma raquete mais longa, uma bola mais lenta, uma raquete grudenta, bolas extras e lasers. Essa lista ainda é o conjunto padrão de poderes do quebra-blocos.",
          ],
        },
        {
          type: "p",
          text: "No Japão o gênero inteiro se chama simplesmente \"quebrar blocos\" (*burokku kuzushi*), e a partir do fim dos anos 1980 surgiram centenas de versões para computadores e consoles, com fases desenhadas à mão, blocos resistentes que pedem vários golpes e blocos que não quebram de jeito nenhum.",
        },
      ],
    },
    {
      heading: "Como os celulares popularizaram o nome",
      blocks: [
        {
          type: "p",
          text: "Por volta de 1999, uma versão chamada Brick Breaker vinha instalada nos aparelhos BlackBerry, e para muita gente foi o primeiro quebra-blocos que jogaram. Desde então \"brick breaker\" virou o nome do dia a dia para esse tipo de jogo em inglês, ao lado de \"block breaker\"; no Brasil, o mais comum é \"quebra-blocos\" ou \"jogo de quebrar blocos\".",
        },
        {
          type: "p",
          text: "Os buscadores também entraram na brincadeira: em maio de 2013, no 37º aniversário do original, o Google transformou os resultados da sua busca de imagens numa parede de blocos jogável.",
        },
      ],
    },
    {
      heading: "O que a versão do GameLake mantém e o que acrescenta",
      blocks: [
        {
          type: "table",
          head: ["Ideia", "De onde vem", "No GameLake"],
          rows: [
            [
              "Raquete que mira a bola",
              "1976",
              "O ponto da raquete define o ângulo",
            ],
            ["Bola que acelera", "1976", "Um pouco mais rápida nas fases avançadas; uma cápsula Bola rápida para desviar"],
            [
              "Fileiras de blocos coloridos",
              "1976",
              "Blocos em tons pastel, cada cor com sua figura",
            ],
            ["Mais de uma bola", "1978", "Poder Três bolas"],
            [
              "Poderes que caem",
              "1986",
              "Raquete larga, Três bolas, Bola lenta, Raquete grudenta, Laser, Bola de fogo, Escudo, Ímã",
            ],
            [
              "Blocos resistentes e inquebráveis",
              "Anos 1980",
              "Aço (2 golpes), cristal (3 golpes), paredes que nunca quebram",
            ],
          ],
        },
        {
          type: "p",
          text: "Além disso, o GameLake acrescenta coisas que os fliperamas não tinham: fases sem fim com objetivos e estrelas, um chefão a cada 10 fases, cadeias de TNT, uma fase diária nova todo dia, combos até ×5, o modo Me ensina, em que o Hops mostra onde pegar a bola, e corridas online contra um amigo nas mesmas fases.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quem inventou o jogo de quebra-blocos?",
      "O primeiro foi um jogo de fliperama de maio de 1976, criado por Nolan Bushnell e Steve Bristow. Steve Wozniak montou o primeiro protótipo, com a ajuda de Steve Jobs.",
    ],
    [
      "Quando surgiram os jogos de quebra-blocos?",
      "O original de fliperama saiu em maio de 1976. Uma continuação com multibola veio em 1978, os poderes viraram padrão em 1986 e uma versão para celular chamada Brick Breaker chegou por volta de 1999.",
    ],
    [
      "Por que se chama quebra-blocos?",
      "Porque você quebra uma parede de blocos com uma bola que quica. Em inglês, o nome brick breaker se espalhou depois que um jogo de celular com esse nome veio instalado em muitos aparelhos; também se diz block breaker.",
    ],
    [
      "Quais eram as cores originais dos blocos?",
      "Oito fileiras: duas de cada cor, amarelo, verde, laranja e vermelho, de baixo para cima. A tela era em preto e branco, então as cores vinham de película colorida sobre o monitor.",
    ],
    [
      "Onde jogar quebra-blocos de graça?",
      "Aqui mesmo no GameLake: o Quebra-Blocos é grátis no navegador do celular, tablet ou computador, sem download e sem conta.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-tips",
    "snake-game-history",
    "minesweeper-rules-and-history",
  ],
};

export default article;
