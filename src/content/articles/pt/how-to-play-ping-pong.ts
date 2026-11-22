import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-ping-pong",
  slug: "regras-do-ping-pong",
  game: "tabletennis",
  title: "Regras do ping pong: pontos, saque e como jogar",
  seoTitle: "Regras do ping pong: pontos, saque e como jogar | GameLake",
  description:
    "Aprenda a jogar ping pong: as regras básicas, como funciona a contagem até 11, quem saca e quando, como sacar do jeito certo e como é o jogo online.",
  published: "2026-11-01",
  updated: "2026-11-13",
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
          text: "Só quer trocas rápidas, sem regras para aprender? Jogue [Ping Pong](/pt/jogos/jogo-de-ping-pong/), nosso jogo arcade: deslize a raquete, abra o ângulo com a borda e jogue contra o Hops, com um amigo no mesmo aparelho ou com alguém online.",
        },
        {
          type: "p",
          text: "Uma mesa oficial tem 2,74 m de comprimento e 1,525 m de largura, a rede tem 15,25 cm de altura e a bola tem 40 mm de diâmetro. Mas você não precisa de nada disso para uma partida descontraída na mesa da cozinha, e nem precisa de mesa para treinar: o [jogo de tênis de mesa do GameLake](/pt/jogos/tenis-de-mesa/) funciona no celular ou no computador.",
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
          text: "O jogo do GameLake também segue essas regras: a bola tem que quicar do outro lado, uma batida na rede ou fora da mesa perde o ponto, e dois quiques do seu lado também. Só o Ping Pong, nosso jogo arcade à parte, mantém a versão arcade mais simples, em que a bola vem direto para você e você marca quando ela passa da outra raquete.",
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
          text: "Quem recebeu primeiro num set saca primeiro no seguinte. No GameLake a mesma regra de dois e dois, com um saque cada a partir do 10–10, já vem embutida.",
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
          text: "No GameLake o ping pong é jogado de verdade, num clube neon visto em 3D de trás da sua raquete. Você move a raquete para os lados e também para a frente e para trás (no celular, deslize para cima para avançar e para baixo para recuar; no computador, o mouse ou as setas), e ela bate na bola onde a encontrar depois do quique, então dá para avançar e pegar a bola cedo. A bola tem altura, quica na mesa, pode bater na rede ou sair, e dois quiques do seu lado perdem o ponto. Até 11, vencendo por 2, com o saque trocando a cada dois pontos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            zones: true,
            rival: null,
            maxWidth: 360,
          },
          alt: "A visão 3D do jogo, de trás da sua raquete vermelha: cinco tiros pontilhados saem dela. O do meio (verde-limão) cai no meio do lado adversário, dois (ciano) caem mais abertos e os dois das pontas (laranja) caem fora das laterais, marcados com ✕. Anéis marcam onde cada um cai.",
          caption:
            "Traçado com a física do jogo: com o meio da raquete a devolução é segura; quanto mais para fora a bola pega, mais aberta ela sai, e a pontinha da borda tira a bola da mesa.",
        },
        {
          type: "ul",
          items: [
            "**Raquete**: o meio da raquete é uma devolução segura; a borda manda a bola aberta e pode tirá-la da mesa.",
            "**Efeito**: empurre a raquete para a frente contra a bola ao bater para topspin, mais rápido, baixo e fundo; puxe para trás para backspin, mais lento, com arco mais alto e curto. Mexer a raquete de lado ao bater faz a bola fazer curva.",
            "**Cortada**: deslize na diagonal (para frente e para um lado) ao bater e você dá a cortada. Suas devoluções num rali também enchem um medidor de força: quando está cheio, toque em CORTADA (ou aperte S) e a próxima batida é uma cortada rápida e funda.",
            "**Modos**: a Turnê, uma escada de rivais com estilos próprios e um chefe a cada 5 partidas; Fácil, Médio ou Difícil contra o Hops.",
          ],
        },
        {
          type: "p",
          text: "Está começando? Ligue o **Me ensina** e o Hops mostra onde a bola vai quicar e um anel brilhante onde pôr a raquete, e explica o meio seguro, a borda e os efeitos. Para ganhar mais pontos, leia nossas [dicas de ping pong](/pt/guias/dicas-de-ping-pong/).",
        },
        {
          type: "p",
          text: "Quer algo mais rápido? [Ping Pong](/pt/jogos/jogo-de-ping-pong/) é a versão arcade: sem quiques para contar, só trocas rápidas vistas de cima. Jogue contra o Hops no fácil, médio ou difícil, ou com um amigo.",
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
      "Sim. No GameLake, escolha Online, depois Jogar com um amigo, e envie o link. As partidas online usam a versão arcade do jogo: vocês jogam ao mesmo tempo, cada um na sua tela, e a mesa arbitra cada batida.",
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
