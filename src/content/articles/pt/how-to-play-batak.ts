import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-batak",
  slug: "como-jogar-batak",
  game: "batak",
  title: "Como jogar Batak: regras do Batak com leilão",
  seoTitle: "Como jogar Batak: regras do leilão e duplas | GameLake",
  description:
    "Regras do Batak: a distribuição, o leilão (ihale), escolher o trunfo, seguir o naipe e subir, quebrar o trunfo, pontuação, afundar e o Batak em duplas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Batak é um jogo de vazas turco para **quatro jogadores** com um baralho de 52 cartas. Depois da distribuição (13 cartas para cada um) vem o **leilão**: os jogadores dão lances de quantas vazas vão fazer, no mínimo 4. Quem dá o maior lance **escolhe o trunfo** e sai. Você precisa **seguir o naipe e jogar mais alto** se puder; sem o naipe, precisa **trunfar**. Cada vaza vale 1 ponto. Quem ganhou o leilão e cumpre o lance marca suas vazas; quem não chega lá **perde o lance** (em turco, batar: afunda).",
  sections: [
    {
      heading: "Jogadores e cartas",
      blocks: [
        {
          type: "p",
          text: "O Batak usa um **baralho comum de 52 cartas** (o ás é a mais alta) e **quatro jogadores**. No **Batak com leilão** (ihaleli batak) cada um joga por si; no **Batak em duplas** (eşli batak) os jogadores sentados frente a frente formam uma dupla. O jogo segue para a **direita** (sentido anti-horário), como é comum na Turquia.",
        },
        {
          type: "p",
          text: "Você pode testar todas as regras abaixo no [Batak do GameLake](/pt/jogos/batak/), contra o sapo Hops e os amigos dele da lagoa, Shelly e Pip.",
        },
      ],
    },
    {
      heading: "A distribuição",
      blocks: [
        {
          type: "p",
          text: "Embaralhe e distribua as 52 cartas para que cada jogador fique com **13**. Depois de cada mão, a vez de dar as cartas passa para a direita.",
        },
      ],
    },
    {
      heading: "O leilão (ihale)",
      blocks: [
        {
          type: "p",
          text: "Começando pelo jogador à direita de quem deu as cartas, cada um **dá um lance** de vazas ou **passa**. Cada lance precisa ser **maior que o anterior**. O lance mínimo é **4** (7 no Batak em duplas) e o máximo é 13. Quem passa sai do leilão nessa mão.",
        },
        {
          type: "ul",
          items: [
            "O leilão termina quando todos os outros passaram (ou alguém deu 13).",
            "Se os três primeiros jogadores passarem, **quem deu as cartas tem que ficar com o leilão** no mínimo ou mais.",
            "Quem vence o leilão é o **dono do lance** (ihaleyi alan).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["5", "passo", "6", "passo"],
            hand: ["As", "Ks", "Qs", "9s", "6s", "4s", "Ah", "Jh", "5h", "Kd", "8d", "3c", "2c"],
            ring: ["As", "Ks", "Qs", "Ah", "Kd"],
          },
          alt: "A mesa com os lances: você 5, Pip passo, Hops 6, Shelly passo. Sua mão: ás, rei, dama, 9, 6 e 4 de espadas; ás, valete e 5 de copas; rei e 8 de ouros; 3 e 2 de paus. As espadas altas, o ás de copas e o rei de ouros estão circulados em verde-limão.",
          caption: "Seis espadas com as três maiores: uma mão forte para espadas de trunfo. O Hops deu 6; você pode subir para 7 ou passar.",
        },
      ],
    },
    {
      heading: "Escolher o trunfo (koz)",
      blocks: [
        {
          type: "p",
          text: "O dono do lance escolhe o **naipe de trunfo** (koz) e **sai na primeira vaza**. Escolha o naipe em que você tem mais cartas e as mais altas: o trunfo ganha qualquer vaza em que é jogado.",
        },
      ],
    },
    {
      heading: "Jogando as vazas",
      blocks: [
        {
          type: "p",
          text: "O Batak tem regras mais rígidas que a maioria dos jogos de vazas:",
        },
        {
          type: "ol",
          items: [
            "**Siga o naipe.** Se você tem uma carta do naipe de saída, precisa jogá-la.",
            "**Jogue mais alto se puder.** Se você consegue superar a maior carta desse naipe que já está na vaza, é obrigado (yükseltme zorunluluğu, a obrigação de subir).",
            "**Não tem o naipe? Trunfe.** Você precisa jogar um trunfo, e um trunfo mais alto que qualquer outro já na vaza, se puder.",
            "**Sem o naipe e sem trunfos?** Aí você pode jogar qualquer carta.",
          ],
        },
        {
          type: "p",
          text: "A vaza é ganha pelo **maior trunfo** ou, se não houver trunfo, pela **maior carta do naipe de saída**. Quem ganha sai na vaza seguinte.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            trick: ["Kh", "2s", "Qh", "9h"],
            lead: 3,
            winner: 1,
            ring: ["2s"],
          },
          alt: "Uma vaza com espadas de trunfo. Shelly, à direita, saiu com o 9 de copas, você jogou o rei de copas, Hops, em cima, a dama de copas, e Pip, à esquerda, sem copas, trunfou com o 2 de espadas, circulado em verde-limão. Uma seta aponta para Pip.",
          caption: "Espadas são trunfo. Pip não tem copas, então precisa trunfar: até o 2 de espadas ganha do seu rei.",
        },
      ],
    },
    {
      heading: "Quebrar o trunfo",
      blocks: [
        {
          type: "p",
          text: "**Não se pode sair de trunfo** até que alguém tenha trunfado outro naipe (em turco, koz kırılmadan koz açılmaz). Depois que o trunfo quebra, qualquer um pode sair com ele. Quem só tem trunfos na mão pode sair com um a qualquer momento.",
        },
      ],
    },
    {
      heading: "Pontuação e afundar (batmak)",
      blocks: [
        {
          type: "table",
          head: ["Jogador", "Fez", "Pontos"],
          rows: [
            ["Dono do lance (lance 6)", "7 vazas", "+7"],
            ["Dono do lance (lance 6)", "5 vazas", "−6 (afunda)"],
            ["Outros jogadores", "qualquer", "+1 por vaza"],
          ],
          caption: "Cada vaza vale 1 ponto. O dono do lance precisa cumpri-lo ou o perde.",
        },
        {
          type: "p",
          text: "Uma partida tem um número fixo de mãos (no GameLake 3, 5 ou 10). Vence o jogador com o **maior total**; empate no topo joga mais uma mão.",
        },
      ],
    },
    {
      heading: "Batak em duplas (eşli batak)",
      blocks: [
        {
          type: "p",
          text: "No Batak em duplas, os jogadores frente a frente formam uma dupla e suas vazas **contam juntas**, inclusive para o lance. O lance mínimo é **7**. Todo o resto é igual. No GameLake você joga o Batak em duplas com o Hops à sua frente, contra Shelly e Pip.",
        },
        {
          type: "p",
          text: "Quer dar lances melhores? Leia nosso [guia de estratégia de Batak](/pt/guias/estrategia-batak/), ou [jogue Batak](/pt/jogos/batak/) e toque em **Me ensina** para receber o conselho do Hops em cada lance e cada carta.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas cartas cada jogador recebe no Batak?",
      "Treze. O baralho inteiro de 52 cartas é distribuído entre quatro jogadores.",
    ],
    [
      "Qual é o lance mínimo no Batak?",
      "Quatro no Batak com leilão e sete no Batak em duplas. Se todos passarem, quem deu as cartas tem que ficar com o leilão no mínimo.",
    ],
    [
      "É obrigatório jogar uma carta mais alta no Batak?",
      "Sim. Se você consegue superar a maior carta do naipe de saída que já está na vaza, é obrigado. O mesmo vale para os trunfos.",
    ],
    [
      "Pode sair de trunfo no Batak?",
      "Só depois que o trunfo quebrar, ou seja, quando alguém já tiver trunfado outro naipe. Se você só tem trunfos, pode sair com um.",
    ],
    [
      "O que acontece se o dono do lance não cumprir?",
      "Ele afunda (batar) e perde tantos pontos quanto o lance. Os outros jogadores continuam marcando as vazas que fizeram.",
    ],
    [
      "Qual é a diferença entre o Batak com leilão e o Batak em duplas?",
      "No Batak com leilão cada um joga sozinho e o lance mínimo é 4. No Batak em duplas, os jogadores frente a frente formam uma dupla, suas vazas contam juntas e o lance mínimo é 7.",
    ],
  ],
  related: ["batak-strategy", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
