import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-belote",
  slug: "como-jogar-belote",
  game: "belote",
  title: "Como jogar Belote: regras do jogo de cartas francês",
  seoTitle: "Como jogar Belote: regras para iniciantes | GameLake",
  description:
    "Regras do Belote: baralho de 32 cartas, distribuição, pegar o trunfo, valor das cartas, seguir o naipe e cortar, belote-rebelote, dedans e capot.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "O Belote é um jogo de cartas francês para **quatro jogadores em duas duplas** de parceiros sentados frente a frente, com **32 cartas** (do 7 ao ás). Depois da distribuição, uma carta é virada para cima e os jogadores decidem quem **pega o naipe dela como trunfo**. Jogam-se **8 vazas**: siga o naipe, corte com trunfo quando não puder e sobrecorte um adversário se puder. As cartas valem pontos (o **valete de trunfo 20, o 9 de trunfo 14**), 162 por mão. A dupla que pegou precisa fazer **mais pontos que a defesa**; senão, fica **dedans** («dentro», em francês) e a defesa leva tudo.",
  sections: [
    {
      heading: "Jogadores e cartas",
      blocks: [
        {
          type: "p",
          text: "O Belote usa um **baralho de 32 cartas**: 7, 8, 9, 10, valete, dama, rei e ás de cada naipe. Quatro jogadores formam **duas duplas**, com os parceiros sentados frente a frente. O jogo gira para a **direita** (no sentido anti-horário), como na França.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", tags: ["", "", "parceiro", ""] },
          alt: "Uma mesa de cartas verde e redonda vista de cima. Você embaixo, Shelly à esquerda, Hops em cima marcado como seu parceiro e Pip à direita.",
          caption: "Você e o Hops contra Shelly e Pip, como no Belote do GameLake.",
        },
      ],
    },
    {
      heading: "A distribuição e a carta virada",
      blocks: [
        {
          type: "p",
          text: "Quem dá as cartas entrega **5 cartas** a cada jogador (3 e depois 2) e vira a carta seguinte **para cima** no meio da mesa. Essa carta propõe um naipe de trunfo.",
        },
      ],
    },
    {
      heading: "Pegar o trunfo (o leilão)",
      blocks: [
        {
          type: "ol",
          items: [
            "**Primeira volta:** começando pelo jogador à direita de quem deu as cartas, cada um **pega** (aceita o naipe da carta virada como trunfo) ou **passa**.",
            "**Segunda volta:** se todos passaram, cada jogador pode **escolher outro naipe** como trunfo, ou passar de novo.",
            "Se os quatro passarem duas vezes, as cartas são recolhidas e o próximo jogador dá as cartas.",
          ],
        },
        {
          type: "p",
          text: "Quem pega recebe a **carta virada e mais 2**; os outros recebem **mais 3**. Agora todos têm 8 cartas. A dupla de quem pegou é a dupla **atacante**, e a outra é a **defesa**.",
        },
      ],
    },
    {
      heading: "Ordem e valor das cartas",
      blocks: [
        {
          type: "table",
          head: ["Carta", "No trunfo", "Nos outros naipes"],
          rows: [
            ["Valete", "20 (a mais alta)", "2"],
            ["9", "14", "0"],
            ["Ás", "11", "11 (a mais alta)"],
            ["10", "10", "10"],
            ["Rei", "4", "4"],
            ["Dama", "3", "3"],
            ["8", "0", "0"],
            ["7", "0", "0"],
          ],
          caption: "No trunfo a ordem é J, 9, A, 10, K, Q, 8, 7. Nos outros naipes, A, 10, K, Q, J, 9, 8, 7.",
        },
        {
          type: "p",
          text: "Todas as cartas somam **152 pontos**, e a última vaza vale **mais 10** (dix de der, «dez da última»): **162 pontos** em toda mão.",
        },
      ],
    },
    {
      heading: "Como jogar as vazas",
      blocks: [
        {
          type: "p",
          text: "O jogador à direita de quem deu as cartas abre a primeira vaza. As regras do jogo:",
        },
        {
          type: "ul",
          items: [
            "**Siga o naipe** se puder.",
            "Quando **o trunfo é puxado**, você precisa jogar um **trunfo mais alto** que o melhor da mesa, se puder.",
            "**Não tem o naipe?** Você precisa **cortar com trunfo**, a não ser que seu **parceiro esteja ganhando** a vaza (aí você pode jogar qualquer carta).",
            "Se um adversário já cortou, você precisa **sobrecortar** (cortar com um trunfo mais alto) se puder; se não puder, ainda assim precisa jogar um trunfo (**subcortar**).",
            "Sem cartas do naipe e sem trunfos, jogue qualquer carta.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", trick: ["9s", "7s", "10h", "Kh"], lead: 2, winner: 0, ring: ["9s"], warn: ["7s"] },
          alt: "Uma vaza com espadas de trunfo. Hops, em cima, abriu com o 10 de copas; Shelly, à esquerda, cortou com o 7 de espadas (circulado em laranja); você sobrecortou com o 9 de espadas (circulado em verde-limão) e Pip, à direita, jogou o rei de copas. Uma seta aponta para você.",
          caption: "Espadas é trunfo. Hops abre com o 10 de copas e Shelly corta com o 7. Você também não tem copas, então precisa sobrecortar: seu 9 de espadas ganha a vaza.",
        },
        {
          type: "p",
          text: "Ganha a vaza o **trunfo mais alto** ou, se nenhum foi jogado, a **carta mais alta do naipe puxado**.",
        },
      ],
    },
    {
      heading: "Belote e rebelote",
      blocks: [
        {
          type: "p",
          text: "Se você tem o **rei e a dama de trunfo**, ganha **20 pontos**. Diga «belote» ao jogar a primeira das duas e «rebelote» com a segunda. No GameLake, o próprio jogo anuncia isso por você.",
        },
      ],
    },
    {
      heading: "A pontuação de uma mão: cumprido, dedans ou capot",
      blocks: [
        {
          type: "ul",
          items: [
            "**Os atacantes cumprem** se fizerem **mais** pontos que a defesa (belote incluída). Aí cada dupla marca os próprios pontos.",
            "**Dedans** («dentro»): se os atacantes fizerem menos, a defesa leva **os 162 pontos** e todos os anúncios (a belote-rebelote fica com quem a tinha).",
            "**Litige** («litígio»): um empate. A defesa marca os pontos dela, e os pontos dos atacantes vão para quem ganhar a próxima mão.",
            "**Capot:** a dupla que faz **as 8 vazas** marca **252** em vez de 162.",
          ],
        },
        {
          type: "p",
          text: "Vence a primeira dupla a chegar a **1000 pontos** no fim de uma mão (o GameLake também oferece 500 e 1500). A contagem é explicada passo a passo em [como contar pontos no Belote](/pt/guias/como-contar-pontos-belote/).",
        },
      ],
    },
    {
      heading: "Anúncios (opcionais)",
      blocks: [
        {
          type: "p",
          text: "Muitas mesas jogam com **anúncios** (annonces): pontos extras por sequências e quadras na sua mão, declarados com a sua primeira carta. Uma trinca (tierce, 3 em sequência) vale 20, uma cinquenta (4) 50 e uma cem (5) 100; quatro valetes valem 200, quatro 9 150, e quatro ases, 10, reis ou damas 100. Só a dupla com o melhor anúncio marca os seus. No GameLake eles vêm desligados, como na maioria das salas online.",
        },
        {
          type: "p",
          text: "Pronto para jogar? O [Belote do GameLake](/pt/jogos/belote/) coloca você em dupla com o sapo Hops, com **Me ensina** para dizer se vale pegar e qual carta jogar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas cartas são usadas no Belote?",
      "32: o 7, 8, 9, 10, valete, dama, rei e ás de cada naipe. Cada jogador recebe 8.",
    ],
    [
      "Qual é a carta mais alta no Belote?",
      "O valete de trunfo (20 pontos), seguido do 9 de trunfo (14). Nos outros naipes, a mais alta é o ás.",
    ],
    [
      "Quantos pontos há numa mão de Belote?",
      "162: 152 nas cartas e 10 pela última vaza. Um capot (as 8 vazas) vale 252.",
    ],
    [
      "O que significa dedans no Belote?",
      "Que a dupla que pegou fez menos pontos que a defesa, então a defesa marca os 162 pontos da mão.",
    ],
    [
      "É obrigatório cortar no Belote?",
      "Sim, quando você não pode seguir o naipe, a não ser que seu parceiro já esteja ganhando a vaza.",
    ],
    [
      "O que é belote-rebelote?",
      "Ter o rei e a dama de trunfo. Vale 20 pontos e é anunciado ao jogar cada uma das duas cartas.",
    ],
  ],
  related: ["belote-scoring", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
