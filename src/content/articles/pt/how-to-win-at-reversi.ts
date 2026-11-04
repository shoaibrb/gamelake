import type { TranslatedArticle } from "../types";

const mobility = [
  "........",
  "........",
  "....P...",
  "..PPP...",
  "..PPPGGG",
  "..G.PGG.",
  "...GPG..",
  "...P....",
];

const xBefore = [
  "........",
  "........",
  "..PPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const xAfter = [
  "........",
  ".G......",
  "..GPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-win-at-reversi",
  slug: "como-ganhar-no-reversi",
  game: "reversi",
  title: "Como ganhar no Reversi: cantos, bordas e mobilidade",
  seoTitle: "Como ganhar no Reversi: cantos e mobilidade | GameLake",
  description:
    "Estratégia de Reversi que funciona: pegue os cantos, evite as casas X e C, vire menos peças para limitar o adversário e jogue o final pensando na paridade.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganhar no Reversi, pense em **cantos e jogadas, não em quantidade de peças**. As peças nos cantos nunca podem ser viradas, então pegue os cantos e fique longe das casas vizinhas a um canto vazio (as **casas X e C**), que o entregam ao adversário. No meio da partida, vire poucas peças e deixe o adversário com o menor número possível de jogadas; só a contagem do finalzinho importa.",
  sections: [
    {
      heading: "Um resumo rápido das regras",
      blocks: [
        {
          type: "p",
          text: "O Reversi (também vendido com o nome comercial Othello) é jogado num tabuleiro 8×8 que começa com quatro peças no meio, duas de cada cor. No GameLake você joga com as vitórias-régias verdes e começa; o Hops joga com as flores de lótus cor-de-rosa.",
        },
        {
          type: "ul",
          items: [
            "Cada jogada precisa **cercar** pelo menos uma linha reta de peças do adversário (na horizontal, na vertical ou na diagonal) entre a peça nova e uma peça sua. Todas as peças cercadas viram para a sua cor.",
            "Se você não tiver jogada válida, **passa a vez** e o adversário joga de novo.",
            "A partida acaba quando nenhum dos dois pode jogar, geralmente com o tabuleiro cheio. Vence quem tiver mais peças; contagem igual é empate.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "A posição inicial do Reversi: peças cor-de-rosa em d4 e e5, peças verdes em e4 e d5. Pontos marcam as quatro primeiras jogadas válidas do verde: d3, c4, f5 e e6.",
          caption:
            "O começo. O verde tem quatro primeiras jogadas (pontos), e cada uma vira exatamente uma peça.",
        },
      ],
    },
    {
      heading: "Por que a quantidade de peças engana",
      blocks: [
        {
          type: "p",
          text: "Quem está começando vira o máximo de peças que consegue. Dá a sensação de estar ganhando, mas as peças trocam de dono a partida toda, e uma virada grande normalmente dá ao adversário mais alvos e mais jogadas. Na verdade, as partidas são decididas por quem fica primeiro sem **boas jogadas**. Jogadores fortes muitas vezes têm menos peças que o adversário durante quase toda a partida e mesmo assim vencem a contagem final com folga.",
        },
        {
          type: "p",
          text: "Então, em vez de \"quantas peças esta jogada vira?\", faça duas perguntas antes de cada jogada: ela entrega um canto? E quantas respostas ela deixa para o adversário?",
        },
      ],
    },
    {
      heading: "Os cantos: as casas que não podem ser viradas",
      blocks: [
        {
          type: "p",
          text: "Uma peça só pode ser virada se ficar cercada entre duas peças adversárias numa linha. Uma peça no canto não tem casas além dela em nenhuma direção, então ela **nunca** pode ser virada. Melhor ainda: um canto deixa você montar uma fileira de peças seguras ao longo das duas bordas vizinhas. Pegue um canto sempre que puder e planeje as jogadas para que o adversário seja obrigado a entregar um.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
            ],
            good: ["a1", "h1", "a8", "h8"],
            bad: ["b2", "g2", "b7", "g7"],
            labels: {
              a1: "★",
              h1: "★",
              a8: "★",
              h8: "★",
              b2: "X",
              g2: "X",
              b7: "X",
              g7: "X",
              b1: "C",
              a2: "C",
              g1: "C",
              h2: "C",
              a7: "C",
              b8: "C",
              h7: "C",
              g8: "C",
            },
          },
          alt: "Um tabuleiro de Reversi vazio. Os quatro cantos estão marcados em verde-limão e com estrelas. As casas na diagonal ao lado de cada canto (b2, g2, b7, g7) estão marcadas com X e circuladas em laranja. As casas na borda ao lado de cada canto estão marcadas com C.",
          caption:
            "Os cantos (★) são as melhores casas do tabuleiro. As casas X ficam na diagonal ao lado de um canto, e as casas C ao lado dele, na borda.",
        },
      ],
    },
    {
      heading: "Casas X e casas C: não entregue os cantos",
      blocks: [
        {
          type: "p",
          text: "As **casas X** (b2, g2, b7 e g7) são as casas mais perigosas do tabuleiro enquanto o canto delas está vazio. Coloque uma peça ali e muitas vezes o adversário ganha uma linha do canto passando direto por ela. As **casas C** (as casas da borda logo ao lado de um canto, como b1 e a2) têm o mesmo risco ao longo da borda, só que com um pouco menos de frequência.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "reversi", rows: xBefore, bad: ["b2"] },
              alt: "Uma posição de Reversi. O canto a1 está vazio. O verde poderia jogar em b2, a casa X, virando a peça cor-de-rosa de c3.",
              caption: "Vez do verde. b2 vira c3, então parece inofensivo...",
            },
            {
              diagram: {
                kind: "reversi",
                rows: xAfter,
                good: ["a1"],
                flips: ["b2", "c3", "d4"],
              },
              alt: "A mesma posição depois que o verde joga em b2. Agora o rosa pode jogar no canto a1, virando as peças verdes de b2, c3 e d4 pela diagonal até a sua peça em e5.",
              caption:
                "...mas agora o rosa pega o canto a1 e vira de volta b2, c3 e d4.",
            },
          ],
        },
        {
          type: "p",
          text: "Depois que um canto é ocupado, as suas casas X e C deixam de ser perigosas e muitas vezes são boas casas para preencher. No fim da partida, jogar numa casa C também pode ser tranquilo se o adversário não conseguir usá-la para chegar ao canto. Na dúvida, confira: depois da minha jogada, ele pode jogar no canto?",
        },
      ],
    },
    {
      heading: "Mobilidade: vire menos e deixe menos respostas",
      blocks: [
        {
          type: "p",
          text: "**Mobilidade** é o número de jogadas válidas que você tem. Se o adversário tiver só uma ou duas jogadas, ele pode ser obrigado a fazer uma jogada que detesta, como uma casa X. Você aperta a mobilidade dele com **jogadas silenciosas**: jogadas que viram poucas peças, de preferência cercadas por outras peças em vez de viradas para casas vazias.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: mobility,
            dots: ["b3", "c3", "d3", "f3", "b5", "d6"],
            good: ["d6"],
            bad: ["c3"],
          },
          alt: "Uma posição de meio de partida no Reversi, vez do verde, com seis jogadas válidas marcadas. c3 está circulada em laranja e d6 em verde-limão.",
          caption:
            "Vez do verde. c3 vira 4 peças, mas deixa 15 respostas para o rosa. d6 vira só 1 e deixa o rosa com apenas 6.",
        },
        {
          type: "p",
          text: "As peças que encostam em casas vazias se chamam **peças de fronteira**. Cada uma delas é um possível ponto de apoio para a próxima jogada do adversário, então tente manter as suas peças num grupo compacto, com poucas casas vazias ao lado, e deixe o adversário ficar com as paredes longas e abertas.",
        },
      ],
    },
    {
      heading: "As bordas: úteis, mas não seguras por si só",
      blocks: [
        {
          type: "p",
          text: "As peças da borda só podem ser viradas ao longo da borda, o que as torna mais difíceis de atacar do que as peças do meio. Mas uma peça de borda com casas vazias dos dois lados pode ser cercada, e pegar uma borda cedo muitas vezes custa mobilidade. Uma boa jogada de borda é uma que o adversário não consegue atacar logo pelo outro lado e que não abre caminho para um canto.",
        },
      ],
    },
    {
      heading: "Paridade e o final da partida",
      blocks: [
        {
          type: "p",
          text: "Perto do fim, o tabuleiro se divide em pequenos bolsões de casas vazias. Quem faz a **última jogada de um bolsão** vira peças que não podem mais ser viradas de volta, então você quer fechar os bolsões você mesmo. Essa ideia se chama **paridade**: se nenhum jogador passar a vez, quem joga em segundo faz a última jogada da partida e, em geral, compensa responder à jogada do adversário dentro do mesmo bolsão e deixar bolsões de tamanho ímpar onde você possa jogar por último.",
        },
        {
          type: "ol",
          items: [
            "Conte as casas vazias de cada bolsão antes de escolher em qual jogar.",
            "Prefira jogadas que deixem o adversário sem boa jogada num bolsão, ou sem jogada nenhuma. Um passe dá a você uma vez extra.",
            "Com umas dez casas sobrando, pare de pensar em estratégia e conte: qual jogada dá a você mais peças no finalzinho?",
          ],
        },
      ],
    },
    {
      heading: "Treine no GameLake",
      blocks: [
        {
          type: "p",
          text: "Jogue contra o Hops no **Fácil**, **Médio** ou **Difícil**, ou com um amigo na mesma tela. O Fácil só pensa uma jogada à frente e costuma entregar cantos, então é um bom lugar para treinar como pegá-los. O Médio pensa duas jogadas à frente, e o Difícil pensa cinco e joga as últimas dez casas com perfeição.",
        },
        {
          type: "p",
          text: "Toque em **Me ensina** para receber uma dica a qualquer momento. O Hops marca uma jogada forte e dá o motivo mais simples para ela: pegar um canto, bloquear um, evitar uma casa ao lado de um canto vazio (anel laranja), deixar você com menos respostas ou, perto do fim, a margem exata de vitória que ele contou.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia no Reversi?",
      "Pegue os cantos, evite as casas vizinhas aos cantos vazios e deixe o adversário com poucas jogadas virando poucas peças no meio da partida. Conte as peças só no final.",
    ],
    [
      "É bom virar muitas peças no Reversi?",
      "Normalmente não, antes do final. Viradas grandes dão ao adversário mais jogadas e mais alvos. Jogadas silenciosas que viram uma ou duas peças costumam ser mais fortes.",
    ],
    [
      "O que são as casas X e as casas C?",
      "As casas X (b2, g2, b7, g7) ficam na diagonal ao lado de um canto; as casas C ficam ao lado de um canto, na borda. Enquanto esse canto estiver vazio, jogar ali muitas vezes deixa o adversário pegá-lo.",
    ],
    [
      "Quem começa no Reversi?",
      "Tradicionalmente, o lado escuro começa. No GameLake, as vitórias-régias verdes (você) começam.",
    ],
    [
      "O Reversi pode terminar empatado?",
      "Pode. Se os dois jogadores tiverem o mesmo número de peças quando ninguém mais puder jogar, a partida é empate.",
    ],
    [
      "Quem inventou o Reversi?",
      "O Reversi surgiu na Inglaterra na década de 1880. Dois ingleses, Lewis Waterman e John W. Mollett, disseram ter inventado o jogo em 1883.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "how-to-win-checkers",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
