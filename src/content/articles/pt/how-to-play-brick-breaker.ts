import type { TranslatedArticle } from "../types";

/** An example level from later on: colour bricks, steel, crystal, coin bricks, TNT, two baskets and a moving brick. */
const level = [
  "............",
  "SSIaaaaaaISS",
  "abbGbbbbGbba",
  "accCccccCcca",
  "dddddTTddddd",
  "#eeeeeeeeee#",
  "............",
  "...3.....3..",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "como-jogar-quebra-blocos",
  game: "brickbreaker",
  title: "Como jogar Quebra-Blocos: regras, blocos e poderes",
  seoTitle: "Como jogar Quebra-Blocos: regras e poderes | GameLake",
  description:
    "Como jogar quebra-blocos: mova a raquete, rebata a bola e quebre os blocos. Regras, tipos de bloco, poderes, combos, objetivos, estrelas e a fase diária.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "No Quebra-Blocos você move uma raquete na parte de baixo da tela e rebate uma bola contra uma parede de blocos. Cada bloco que a bola acerta racha ou quebra; cumpra o objetivo da fase (quase sempre, limpar o tabuleiro) para passar. Se a bola cair lá embaixo você perde uma vida, então o jogo todo é **manter a bola em jogo** enquanto você **mira nos blocos que sobraram**.",
  sections: [
    {
      heading: "O objetivo do Quebra-Blocos",
      blocks: [
        {
          type: "p",
          text: "Uma fase de quebra-blocos é uma parede de blocos no alto da tela, uma raquete embaixo e uma bola no meio. A bola anda sozinha e quica nas paredes, no teto, nos blocos e na sua raquete. Seu trabalho principal é mover a raquete para a bola nunca passar dela.",
        },
        {
          type: "p",
          text: "No GameLake o jogo tem um visual tranquilo de **cafeteria de esquina**: uma parede creme com azulejos, um balcão de madeira, uma **bola creme**, uma **bandeja de madeira** como raquete e **blocos em tons pastel**, cada cor com sua própria figurinha. Cada fase tem um objetivo: **limpar o tabuleiro**, **libertar os gatinhos**, **pegar as moedas**, **vencer o chefão** ou **chegar a uma pontuação**. Cumpra e ganhe de 1 a 3 estrelas e a próxima fase.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Um tabuleiro de quebra-blocos: blocos de aço nos cantos de cima com dois blocos de cristal, fileiras de blocos coloridos com dois blocos dourados de moeda, duas cestas com um gatinho dormindo dentro, dois blocos vermelhos de TNT no meio, duas paredes escuras e inquebráveis nas pontas de uma fileira e, mais abaixo, dois blocos que se movem com setas de cada lado, além da bola e da raquete.",
          caption:
            "Uma fase de exemplo mais adiante: aço, cristal, blocos de moeda, cestas, TNT, paredes e dois blocos que se movem.",
        },
      ],
    },
    {
      heading: "Como jogar, passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Mova a raquete.** Arraste em qualquer lugar para deslizá-la. No celular também tem uma faixa embaixo do tabuleiro para deslizar o polegar, assim ele nunca cobre a bola. No computador, mova o mouse (a raquete acompanha direto) ou use as setas ou A e D.",
            "**Lance a bola.** A bola começa parada na raquete. Toque, clique ou aperte Espaço para lançá-la.",
            "**Mantenha a bola quicando.** Coloque a raquete embaixo da bola toda vez que ela descer. O ponto da raquete onde ela cai decide para onde ela vai (veja abaixo).",
            "**Cumpra o objetivo.** Limpe o tabuleiro, liberte os gatinhos, pegue as moedas, vença o chefão ou chegue à pontuação, o que a fase pedir. Aí a próxima fase abre.",
            "**Não fique sem vidas.** Cada bola que cai lá embaixo custa uma vida. Cada fase te dá 5 vidas no Fácil e 3 no Médio e no Difícil. Aperte P ou Esc para pausar e use a tela cheia para um tabuleiro maior.",
          ],
        },
      ],
    },
    {
      heading: "Como a raquete mira a bola",
      blocks: [
        {
          type: "p",
          text: "A bola não rebate na raquete como num espelho. O ponto onde ela cai define a nova direção: o **meio** manda quase reto para cima e, quanto mais perto de uma **ponta**, mais ela inclina para aquele lado. Essa é a regra mais importante do jogo, porque é assim que você mira.",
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
            "O ponto da raquete onde a bola cai define o ângulo: reto para cima no meio, mais inclinado perto de cada ponta.",
        },
        {
          type: "tip",
          text: "Quer mirar sem pressa? Pegue uma cápsula de **Raquete grudenta**: a bola gruda quando cai, você desliza até o ponto que quiser e toca para lançar.",
        },
      ],
    },
    {
      heading: "Tipos de bloco",
      blocks: [
        {
          type: "table",
          head: ["Bloco", "Golpes para quebrar", "O que saber"],
          rows: [
            ["Bloco colorido", "1", "O bloco comum."],
            ["Bloco de aço", "2", "Racha depois do primeiro golpe."],
            ["Bloco de cristal", "3", "O mais duro entre os que quebram."],
            ["Bloco de moeda (dourado)", "1", "Sempre solta uma cápsula."],
            [
              "TNT",
              "1",
              "Explode os blocos em volta. Outro TNT na explosão também explode, em cadeia.",
            ],
            [
              "Cesta",
              "2",
              "Quebrar uma liberta um gatinho. Algumas fases pedem para libertar todos.",
            ],
            ["Bloco que se move", "Varia", "Desliza de um lado para o outro, então escolha a hora do tiro."],
            ["Parede", "Nunca quebra", "Mire em volta dela."],
          ],
          caption:
            "Os blocos duros mostram rachaduras a cada golpe, então dá para ver quanto falta para quebrarem.",
        },
        {
          type: "p",
          text: "As paredes não precisam ser quebradas. Elas estão lá para atrapalhar: a bola quica nelas, então elas protegem buracos e mudam os ângulos que você precisa usar. A cada 10 fases vem um **chefão**: uma criatura grande de blocos que aguenta muitos golpes, desliza lá em cima e solta cápsulas ruins em você.",
        },
      ],
    },
    {
      heading: "Poderes",
      blocks: [
        {
          type: "p",
          text: "Alguns blocos soltam uma cápsula quando quebram, e todo bloco de moeda solta. Pegue a cápsula com a raquete para ganhar o poder; se perder, ela cai lá embaixo. Quase todas ajudam, mas duas são ruins: desvie delas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 80,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
              { kind: "fire", x: 36, y: 58 },
              { kind: "shield", x: 78, y: 58 },
              { kind: "magnet", x: 120, y: 58 },
              { kind: "shrink", x: 162, y: 58 },
              { kind: "fast", x: 204, y: 58 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "As dez cápsulas de poder em duas fileiras, cada uma com sua cor e seu símbolo; as duas últimas da fileira de baixo são vermelho-escuras.",
          caption:
            "Da esquerda para a direita, fileira de cima: Raquete larga, Três bolas, Bola lenta, Raquete grudenta e Laser; fileira de baixo: Bola de fogo, Escudo, Ímã, e as duas para desviar, Encolher e Bola rápida.",
        },
        {
          type: "table",
          head: ["Cápsula", "O que faz"],
          rows: [
            ["Raquete larga", "Deixa a raquete mais larga."],
            ["Três bolas", "Te dá três bolas de uma vez."],
            ["Bola lenta", "Deixa a bola mais devagar."],
            [
              "Raquete grudenta",
              "A bola gruda na raquete quando cai, então você pode se mover e mirar antes de lançar.",
            ],
            ["Laser", "A raquete dispara lasers nos blocos de cima."],
            ["Bola de fogo", "A bola atravessa os blocos em vez de quicar."],
            ["Escudo", "Uma linha embaixo da raquete que salva uma bola."],
            ["Ímã", "Puxa as cápsulas que caem até a raquete."],
            ["Encolher (ruim)", "Deixa a raquete menor. Desvie."],
            ["Bola rápida (ruim)", "Acelera a bola. Desvie."],
          ],
        },
      ],
    },
    {
      heading: "Pontos e combos",
      blocks: [
        {
          type: "p",
          text: "Cada bloco dá pontos quando quebra. Quebre vários seguidos sem a bola tocar na raquete e você faz um **combo**: a partir do 4º bloco eles valem **×2**, a partir do 7º **×3**, e continua subindo até **×5**. Assim que a bola toca na raquete, o combo recomeça.",
        },
        {
          type: "p",
          text: "Sua pontuação decide suas **estrelas**, de 1 a 3. Combos longos e vidas sobrando no final aumentam a pontuação, então uma fase limpa com combos grandes é o caminho para as três estrelas.",
        },
      ],
    },
    {
      heading: "Fácil, Médio, Difícil, Diário e Corrida",
      blocks: [
        {
          type: "ul",
          items: [
            "**Fácil, Médio e Difícil**: cada um tem fases sem fim. As 5 primeiras são feitas à mão; depois disso novas fases são criadas, e a fase 25 é a mesma para todo mundo. As fases ficam mais difíceis conforme você avança: mais fileiras, blocos mais duros e uma bola um pouco mais rápida.",
            "**Vidas**: 5 por fase no Fácil, 3 no Médio e no Difícil.",
            "**Mapa de fases**: jogue de novo qualquer fase que você já alcançou para ganhar mais estrelas.",
            "**Diário**: uma fase nova todo dia, igual para todo mundo.",
            "**Corrida**: jogue contra um amigo (ou um desconhecido com Partida rápida) nas mesmas fases com os mesmos poderes. Vence a maior pontuação quando o tempo acaba.",
          ],
        },
        {
          type: "tip",
          text: "Começando agora? Toque em **Me ensina**. O Hops mostra onde a bola vai cair, onde colocar a raquete para pegá-la e qual bloco ela vai acertar em seguida.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é o objetivo do Quebra-Blocos?",
      "Rebater a bola com a raquete para quebrar blocos sem deixar a bola cair lá embaixo. Cada fase tem um objetivo: limpar o tabuleiro, libertar os gatinhos, pegar as moedas, vencer o chefão ou chegar a uma pontuação.",
    ],
    [
      "Como controlar a raquete no celular?",
      "Arraste em qualquer lugar do jogo ou deslize o polegar na faixa embaixo do tabuleiro. Assim o polegar nunca cobre a bola. Toque para lançar.",
    ],
    [
      "Preciso quebrar as paredes?",
      "Não. As paredes não quebram e não contam. Mire em volta delas ou use os buracos entre elas para colocar a bola acima dos outros blocos.",
    ],
    [
      "O que acontece se eu perder um poder?",
      "Ele cai lá embaixo e some. Os poderes são um bônus, então normalmente é melhor deixar um passar do que perder a bola correndo atrás dele. E Encolher e Bola rápida é melhor deixar passar de propósito.",
    ],
    [
      "Quantas fases existem?",
      "Elas não acabam. Fácil, Médio e Difícil começam com 5 fases feitas à mão e depois continuam chegando fases novas, cada vez mais difíceis. A cada 10 fases tem um chefão, e todo dia tem uma fase diária nova.",
    ],
    [
      "Como ganhar 3 estrelas?",
      "Fazendo mais pontos. Combos longos e vidas sobrando no final aumentam a pontuação, então coloque a bola acima dos blocos, pegue as cápsulas boas e não deixe a bola cair. Dá para jogar de novo qualquer fase pelo mapa de fases.",
    ],
  ],
  related: [
    "brick-breaker-tips",
    "brick-breaker-history",
    "how-to-play-bubble-shooter",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
