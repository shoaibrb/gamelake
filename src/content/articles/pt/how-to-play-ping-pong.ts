import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-ping-pong",
  slug: "regras-do-ping-pong",
  game: "pingpong",
  title: "Regras do ping pong: pontos, saque e como jogar",
  seoTitle: "Regras do ping pong: pontos, saque e como jogar | GameLake",
  description:
    "Aprenda a jogar ping pong: as regras básicas, como funciona a contagem até 11, quem saca e quando, como sacar do jeito certo e como é o jogo online.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jogar ping pong, dois jogadores rebatem uma bolinha leve de um lado para o outro por cima de uma rede, usando raquetes. Você ganha o ponto quando o adversário erra, manda a bola na rede ou para fora da mesa. Uma partida vai até **11 pontos, e é preciso vencer com 2 de vantagem**; o saque passa para o outro jogador **a cada dois pontos**, e a cada ponto quando o placar chega a 10–10.",
  sections: [
    {
      heading: "O que você precisa e o objetivo do jogo",
      blocks: [
        {
          type: "p",
          text: "O ping pong (o esporte oficial se chama tênis de mesa) é jogado numa mesa dividida ao meio por uma rede baixa. Cada jogador tem uma raquete, e há uma bolinha pequena e leve. O objetivo é simples: continuar devolvendo a bola para a metade do adversário até ele não conseguir mais devolvê-la.",
        },
        {
          type: "p",
          text: "Uma mesa oficial tem 2,74 m de comprimento e 1,525 m de largura, a rede tem 15,25 cm de altura e a bola tem 40 mm de diâmetro. Mas você não precisa de nada disso para uma partida descontraída na mesa da cozinha, e nem precisa de mesa para treinar: o [jogo de ping pong do GameLake](/pt/jogos/jogo-de-ping-pong/) funciona no celular ou no computador.",
        },
      ],
    },
    {
      heading: "As regras básicas",
      blocks: [
        {
          type: "ol",
          items: [
            "Quem saca começa cada ponto. A bola tem que quicar uma vez do lado de quem saca, passar por cima da rede e quicar do lado de quem recebe.",
            "Depois do saque, cada jogador tem que deixar a bola quicar **uma vez** do seu lado e então devolvê-la para que caia do outro lado. Não vale rebater de voleio (antes de ela quicar).",
            "Você ganha o ponto se o adversário erra a bola, deixa ela quicar duas vezes, manda na rede ou rebate de um jeito que ela não cai na sua metade.",
            "Uma bola que raspa no alto da rede durante o rali e ainda cai do outro lado é válida. O jogo segue.",
            "Se o saque toca na rede e depois cai certo, é um **let**: ninguém marca e quem sacou saca de novo.",
            "Você não pode encostar na mesa com a mão livre nem movê-la durante o ponto.",
          ],
        },
        {
          type: "tip",
          text: "No jogo online as regras são simplificadas como nos jogos clássicos de raquete na tela: a bola vem direto até você sem quicar, e você marca sempre que ela passa pela outra raquete. A contagem e o saque abaixo são os de verdade.",
        },
      ],
    },
    {
      heading: "Como funciona a contagem",
      blocks: [
        {
          type: "p",
          text: "Todo rali vale um ponto, não importa quem sacou. Quem fizer **11 pontos** primeiro vence a partida, mas só com **dois pontos** de vantagem. Em 10–10 (o chamado deuce, ou empate) o jogo continua até alguém abrir dois pontos, então uma partida pode terminar 12–10, 13–11 ou até mais.",
        },
        {
          type: "table",
          head: ["Placar", "O que acontece"],
          rows: [
            ["11–9", "Fim de partida: 11 pontos com dois de vantagem."],
            ["11–10", "Ainda não acabou: a vantagem é de só um ponto."],
            ["10–10", "Deuce: vence quem abrir dois pontos de vantagem primeiro."],
            ["12–10", "Fim de partida depois do deuce."],
          ],
          caption: "Quando termina uma partida de ping pong.",
        },
        {
          type: "p",
          text: "Os jogos de competição são disputados em melhor de três, cinco ou sete partidas. As regras antigas iam até 21 pontos, com cinco saques para cada um; as regras internacionais mudaram para 11 pontos em 2001, e é assim que quase todo mundo joga hoje, inclusive no GameLake.",
        },
      ],
    },
    {
      heading: "Quem saca, e quando",
      blocks: [
        {
          type: "p",
          text: "Os jogadores se revezam sacando **dois pontos cada um**. A cada dois pontos o saque passa para o outro jogador, não importa quem ganhou. Quando o placar chega a **10–10**, o saque passa a trocar a **cada** ponto, para ninguém ter dois saques seguidos com a partida por um fio.",
        },
        {
          type: "table",
          head: ["Pontos", "Quem saca"],
          rows: [
            ["1º e 2º", "Jogador A"],
            ["3º e 4º", "Jogador B"],
            ["5º e 6º", "Jogador A"],
            ["… e assim por diante …", "dois saques cada um"],
            ["A partir de 10–10", "um saque cada um, alternando"],
          ],
          caption: "Ordem de saque numa partida em que o jogador A saca primeiro.",
        },
        {
          type: "p",
          text: "Quem recebeu primeiro numa partida saca primeiro na seguinte. No GameLake você saca na primeira partida contra o Hops, ele saca primeiro na revanche, e a mesma regra de dois em dois, com saques únicos a partir de 10–10, já vem embutida.",
        },
      ],
    },
    {
      heading: "Como sacar do jeito certo",
      blocks: [
        {
          type: "ol",
          items: [
            "Fique atrás da sua ponta da mesa. Segure a bola parada na **palma da mão aberta e reta**, acima da altura da mesa.",
            "Jogue a bola **reto para cima, pelo menos 16 cm**, sem dar efeito com os dedos.",
            "Bata nela na descida, por trás da linha de fundo, para que ela quique **uma vez do seu lado** e depois uma vez do lado do adversário.",
            "Deixe a bola sempre visível para o adversário; não esconda ela atrás do corpo ou do braço.",
          ],
        },
        {
          type: "p",
          text: "Nas simples você pode sacar de qualquer lugar da mesa para qualquer lugar. Nas duplas o saque tem que ir na diagonal, da sua metade direita para a metade direita do adversário, e é para isso que serve a linha central.",
        },
        {
          type: "tip",
          text: "Iniciantes perdem a maioria dos saques jogando a bola e batendo com força. Um saque suave e baixo, que quica perto da rede, é mais difícil de atacar do que um rápido.",
        },
      ],
    },
    {
      heading: "Como é a versão do GameLake",
      blocks: [
        {
          type: "p",
          text: "O jogo online mantém as partes do ping pong que fazem ele divertido numa tela. Você e o sapo Hops ficam frente a frente numa mesa que flutua no lago. Você desliza a raquete pela sua ponta; a bola vem até você sem quicar na mesa, e se ela passa por uma raquete, o outro jogador ganha o ponto. Quem fizer 11 vence, com 2 de vantagem, e o saque troca a cada dois pontos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            zones: true,
            hop: null,
            from: 230,
            to: 410,
            maxWidth: 380,
          },
          alt: "A sua raquete verde-limão embaixo da mesa, com cinco setas saindo dela: uma reta para cima a partir do meio e as outras cada vez mais inclinadas a partir de cada borda.",
          caption:
            "O ponto onde a bola bate na raquete define o ângulo: o meio manda reto, as bordas mandam para os lados.",
        },
        {
          type: "ul",
          items: [
            "**Ângulo**: o ponto onde a bola bate na raquete decide a direção, até cerca de 54 graus em relação à reta bem na borda.",
            "**Efeito**: mexa a raquete para o lado ao bater e a bola faz curva no caminho.",
            "**Velocidade**: cada batida do rali deixa a bola um pouco mais rápida, até um rali longo ficar rápido de verdade.",
            "**Modos**: Fácil, Médio ou Difícil contra o Hops, 2 jogadores num celular (metades de cima e de baixo) ou no teclado (W/S e as setas), ou Online contra um amigo em tempo real.",
          ],
        },
        {
          type: "p",
          text: "Está começando? Ligue o **Me ensina** e o Hops desenha onde a bola vai chegar e onde pôr a raquete, com uma frase explicando por quê. Partidas com ajuda são treino e não contam como vitória. Para vencer o Hops no Difícil, leia as nossas [dicas de ping pong](/pt/guias/dicas-de-ping-pong/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantos pontos tem uma partida de ping pong?",
      "Uma partida vai até 11 pontos, e é preciso vencer com dois de vantagem. Em 10–10 a partida continua até um jogador abrir dois pontos.",
    ],
    [
      "De quanto em quanto tempo troca o saque no ping pong?",
      "A cada dois pontos. A partir de 10–10, o saque troca a cada ponto.",
    ],
    [
      "Tem que ganhar por 2 no ping pong?",
      "Sim. Você precisa de pelo menos 11 pontos e dois de vantagem, então uma partida pode terminar 11–9, 12–10, 13–11 e assim por diante.",
    ],
    [
      "A bola pode bater na rede no ping pong?",
      "Durante o rali, sim: se ela raspa na rede e cai do outro lado, o jogo continua. No saque, uma bola que toca na rede e cai certo é um let e o saque é repetido.",
    ],
    [
      "Dá para jogar ping pong online com um amigo?",
      "Sim. No GameLake, escolha Online, depois Jogar com um amigo, e envie o link. Vocês jogam ao mesmo tempo, cada um na sua tela, e a mesa julga cada batida.",
    ],
  ],
  related: [
    "ping-pong-tips",
    "ping-pong-vs-table-tennis",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
