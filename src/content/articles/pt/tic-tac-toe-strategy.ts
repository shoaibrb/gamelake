import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "tic-tac-toe-strategy",
  slug: "estrategia-do-jogo-da-velha",
  game: "tictactoe",
  title: "Estratégia do jogo da velha: todas as aberturas explicadas",
  seoTitle: "Estratégia do jogo da velha: todas as aberturas | GameLake",
  description:
    "Canto, centro ou lateral: cada primeira jogada do jogo da velha, as respostas que seguram o empate e as que perdem, e como armar e impedir garfos.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "O jogo da velha tem três tipos de primeira jogada: um **canto**, o **centro** ou uma **lateral**. As três dão empate com jogo perfeito, mas diferem em quantas respostas perdem. Contra um canto, 7 das 8 respostas perdem e só o centro segura. Contra o centro, as 4 respostas na lateral perdem. Contra uma lateral, 4 das 8 respostas perdem. Toda vitória sai de um **garfo**, e toda defesa segura impede um antes que ele se forme.",
  sections: [
    {
      heading: "As três aberturas num relance",
      blocks: [
        {
          type: "p",
          text: "Por simetria, só existem três primeiras jogadas diferentes: os quatro cantos são a mesma jogada girada, e as quatro laterais também. Conferimos cada resposta a cada uma com um programa minimax, o mesmo tipo de busca completa que o Hops usa no Difícil, e separamos as respostas que seguram o empate das que perdem contra um jogo correto.",
        },
        {
          type: "table",
          head: [
            "X abre em…",
            "Respostas de O que seguram o empate",
            "Respostas de O que perdem",
          ],
          rows: [
            ["**Um canto**", "O centro (1 de 8)", "Todas as outras 7"],
            ["**O centro**", "Qualquer canto (4 de 8)", "Qualquer lateral (4)"],
            [
              "**Uma lateral**",
              "O centro, os dois cantos ao lado do X ou a lateral oposta (4 de 8)",
              "As duas laterais ao lado do X ou os dois cantos distantes (4)",
            ],
          ],
          caption:
            "Conferido por busca de computador em todas as posições. O X sempre começa.",
        },
        {
          type: "p",
          text: "Então o canto é a melhor abertura na prática: é tão segura quanto o centro e deixa para o adversário o caminho mais estreito. Se você joga em segundo, a tabela é o seu plano de defesa inteiro em três linhas. Este guia passa por cada abertura. Para a versão curta, veja [como ganhar no jogo da velha sempre](/pt/guias/como-ganhar-no-jogo-da-velha/).",
        },
      ],
    },
    {
      heading: "Abertura no canto: como as respostas erradas perdem",
      blocks: [
        {
          type: "p",
          text: "Toda resposta perdedora a um canto cai do mesmo jeito: o X faz uma ameaça, o O é obrigado a bloquear, e a jogada seguinte do X ameaça duas linhas ao mesmo tempo. Dois exemplos que você não vê na maioria dos guias:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "O2", "O4", "", "", "X3", "", "X5"],
                highlight: [4, 7],
              },
              alt: "X1 no canto superior esquerdo, O2 no canto superior direito, X3 no canto inferior esquerdo, O4 na lateral esquerda e X5 no canto inferior direito. O centro e o quadrado do meio de baixo estão marcados como as duas casas vencedoras do X.",
              caption:
                "O pega o **outro canto** do mesmo lado. X3 ameaça a coluna da esquerda, O4 bloqueia, e X5 faz um garfo com a linha de baixo e a diagonal.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "X5", "", "X3", "O2", "", "", "O4"],
                highlight: [1, 6],
              },
              alt: "X1 no canto superior esquerdo, O2 na lateral direita, X3 no centro, O4 no canto inferior direito e X5 no canto superior direito. O quadrado do meio de cima e o canto inferior esquerdo estão marcados como as duas casas vencedoras do X.",
              caption:
                "O pega uma **lateral distante**. X3 no centro ameaça a diagonal, O4 bloqueia, e X5 faz um garfo com a linha de cima e a outra diagonal.",
            },
          ],
        },
        {
          type: "p",
          text: "As outras respostas perdedoras funcionam do mesmo jeito. Contra o canto oposto, o X pega um terceiro canto, força um bloqueio na lateral entre eles e faz o garfo com o último canto. Contra uma lateral ao lado do X, o X pega o centro, força um bloqueio no canto distante e faz o garfo pelo lado.",
        },
        {
          type: "tip",
          text: "Jogando de O, a abertura no canto é simples: **pegue o centro, sempre**. Depois, se o X pegar o canto oposto, responda numa lateral, nunca num canto.",
        },
      ],
    },
    {
      heading: "Abertura no centro: a resposta no canto e uma armadilha espelhada",
      blocks: [
        {
          type: "p",
          text: "Se o X começa no centro, o O precisa responder num canto, e isso segura o empate. A continuação mais traiçoeira do X é o **canto oposto**. Aí o conselho se inverte: nessa posição o O precisa pegar **outro canto**. Qualquer lateral perde.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "O4", "X5", "", "X1", "", "", "", "X3"],
            highlight: [5, 6],
          },
          alt: "X1 no centro, O2 no canto superior esquerdo, X3 no canto inferior direito, O4 no meio de cima e X5 no canto superior direito. A lateral direita e o canto inferior esquerdo estão marcados como as duas casas vencedoras do X.",
          caption:
            "O4 numa lateral ameaça a linha de cima, mas X5 bloqueia e faz um garfo com a coluna da direita e a diagonal na mesma jogada.",
        },
        {
          type: "p",
          text: "Compare com a abertura no canto, em que o O fica no centro entre dois cantos do X e precisa jogar numa lateral. As posições parecem iguais, mas quem tem o centro decide a resposta certa. O teste é o mesmo nas duas: depois da sua jogada, o X consegue fazer uma jogada que bloqueia você **e** cria duas ameaças? Se sim, escolha outro quadrado.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "", "", "", "X1", "", "", "", "X3"],
            highlight: [2, 6],
            warn: [1, 3, 5, 7],
          },
          alt: "X1 no centro, O2 no canto superior esquerdo e X3 no canto inferior direito. Os dois cantos vazios estão marcados em verde como seguros; as quatro laterais em laranja como jogadas que perdem.",
          caption:
            "Vez do O depois de centro, canto e canto oposto. Qualquer canto vazio (verde) segura. Toda lateral (laranja) perde.",
        },
      ],
    },
    {
      heading: "Abertura na lateral: rara, e aí está o perigo",
      blocks: [
        {
          type: "p",
          text: "Quase ninguém abre numa lateral, então quase ninguém sabe a resposta. Metade das respostas do O são seguras: o centro, qualquer canto encostado na marca do X ou a lateral bem em frente. A outra metade perde, e as duas que parecem mais naturais, as laterais logo ao lado do X, estão entre elas.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["", "X1", "", "", "", "", "", "", ""],
                highlight: [0, 2, 4, 7],
                warn: [3, 5, 6, 8],
              },
              alt: "X1 na lateral de cima. Marcas verdes nos cantos de cima, no centro e na lateral de baixo; marcas laranja nas laterais esquerda e direita e nos dois cantos de baixo.",
              caption:
                "Contra uma abertura na lateral de cima, as respostas verdes seguram o empate e as laranja perdem.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X3", "X1", "O4", "O2", "X5", "", "", "", ""],
                highlight: [7, 8],
              },
              alt: "X1 no meio de cima, O2 na lateral esquerda, X3 no canto superior esquerdo, O4 no canto superior direito e X5 no centro. O meio de baixo e o canto inferior direito estão marcados como as duas casas vencedoras do X.",
              caption:
                "O2 na lateral ao lado do X perde: X3 ameaça a linha de cima, O4 bloqueia, e X5 faz um garfo com a coluna do meio e a diagonal.",
            },
          ],
        },
        {
          type: "p",
          text: "As mesmas três jogadas (canto, bloqueio forçado, centro) também vencem uma resposta em qualquer um dos cantos distantes. Vale guardar isso jogando de X: uma abertura na lateral é uma boa arma-surpresa contra quem só conhece as regras do canto e do centro.",
        },
      ],
    },
    {
      heading: "Garfos: como toda partida é vencida",
      blocks: [
        {
          type: "p",
          text: "Um garfo é uma única jogada que deixa você com duas linhas que precisam, cada uma, de só mais uma marca. O adversário bloqueia uma, então você completa a outra. Numa partida entre dois jogadores cuidadosos, o garfo é o único jeito de alguém vencer.",
        },
        {
          type: "p",
          text: "Os garfos saem de quadrados que ficam em muitas linhas. O centro está em 4 das 8 linhas, cada canto em 3 e cada lateral em só 2, e é por isso que quase todo garfo usa o centro ou dois cantos. Volte aos diagramas: cada X5 vencedor fica onde duas linhas do X se cruzam.",
        },
        {
          type: "p",
          text: "O outro ingrediente é a **jogada forçada**. Um garfo precisa de duas jogadas livres para ser armado, e o adversário joga no meio. Uma ameaça resolve isso: ela escolhe a resposta dele por ele e coloca a marca dele num quadrado que não estraga o seu plano.",
        },
      ],
    },
    {
      heading: "Como impedir um garfo antes que ele aconteça",
      blocks: [
        {
          type: "p",
          text: "Bloquear uma linha de dois é fácil de lembrar. Enxergar um garfo uma jogada antes é a verdadeira habilidade defensiva. Quando o adversário puder fazer um garfo na próxima jogada, você tem duas saídas:",
        },
        {
          type: "ol",
          items: [
            "**Pegue você mesmo o quadrado do garfo**, se houver só um.",
            "**Faça uma ameaça sua** que o obrigue a bloquear num quadrado que **não** seja um quadrado de garfo para ele.",
          ],
        },
        {
          type: "p",
          text: "A segunda tem uma pegadinha. Na posição canto, centro e canto oposto, o O pegar um canto faz, sim, uma ameaça, mas o bloqueio forçado do X cai no último canto, que é exatamente o quadrado do garfo. O X bloqueia e faz o garfo na mesma jogada. Uma ameaça pela lateral, ao contrário, força o X para uma lateral, onde ela não faz nada.",
        },
      ],
    },
    {
      heading: "Uma lista que nunca perde",
      blocks: [
        {
          type: "p",
          text: "Repasse esta lista antes de cada jogada e faça a primeira coisa que se aplicar. Testamos a lista contra todas as sequências possíveis de jogadas do adversário, jogando primeiro e em segundo, e ela nunca perdeu uma partida.",
        },
        {
          type: "ol",
          items: [
            "**Vencer**: complete a sua linha de três.",
            "**Bloquear**: pare a linha de dois dele.",
            "**Garfo**: faça duas ameaças ao mesmo tempo.",
            "**Impedir o garfo dele**: pegue o quadrado do garfo, ou faça uma ameaça cujo bloqueio não seja um quadrado de garfo para ele.",
            "**Centro**, se estiver livre.",
            "**O canto oposto** a um dos dele.",
            "**Qualquer canto livre.**",
            "**Qualquer lateral livre.**",
          ],
        },
      ],
    },
    {
      heading: "Treine as aberturas contra o Hops",
      blocks: [
        {
          type: "p",
          text: "No [jogo da velha do GameLake](/pt/jogos/jogo-da-velha/) você joga com o X de giz branco e o Hops com o O de giz amarelo, e a primeira jogada troca a cada partida, então você treina os dois lados de cada abertura. No **Fácil** o Hops faz uma jogada aleatória na maioria das vezes, e no **Médio** mais ou menos uma jogada em cada quatro é aleatória, então é nesses níveis que as armadilhas deste guia compensam. O **Difícil** analisa todas as posições, então um empate ali quer dizer que você defendeu com perfeição. Você também pode escolher **2 jogadores** para testar a abertura na lateral com um amigo.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor primeira jogada no jogo da velha?",
      "Um canto. Ele dá empate com jogo perfeito, como toda abertura, mas 7 das 8 respostas perdem, então dá ao adversário mais chances de errar.",
    ],
    [
      "O que fazer se o adversário pegar um canto primeiro?",
      "Pegue o centro. É a única resposta que não perde. Se depois ele pegar o canto oposto, jogue numa lateral, não num canto.",
    ],
    [
      "O que fazer se o adversário começar no centro?",
      "Pegue um canto; qualquer lateral perde. Se depois ele pegar o canto oposto ao seu, pegue um dos dois cantos que sobraram.",
    ],
    [
      "E se o primeiro jogador começar numa lateral?",
      "Pegue o centro, um canto encostado na marca dele ou a lateral bem em frente. As duas laterais ao lado da marca dele e os dois cantos distantes perdem.",
    ],
    [
      "Quantas partidas de jogo da velha são possíveis?",
      "255.168 partidas diferentes, contando toda ordem de jogadas e parando quando alguém vence. Rotações e reflexos reduzem muito esse número, e com jogo perfeito cada uma das três aberturas dá empate.",
    ],
    [
      "O segundo jogador pode ganhar no jogo da velha?",
      "Só se o primeiro jogador errar. O primeiro jogador sempre consegue forçar pelo menos o empate, e o segundo também.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-play-four-in-a-row",
    "how-to-win-connect-4",
  ],
};

export default article;
