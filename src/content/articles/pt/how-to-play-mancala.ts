import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mancala",
  slug: "como-jogar-mancala",
  game: "mancala",
  title: "Como jogar Mancala: regras para iniciantes",
  seoTitle: "Como jogar Mancala: regras para iniciantes | GameLake",
  description:
    "Aprenda as regras do Mancala em cinco minutos: como montar, semear, jogar de novo, capturar e terminar a partida. Com diagramas e jogo grátis para treinar.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Para jogar Mancala, pegue todas as pedras de uma das seis covas do seu lado e solte **uma a uma** nas covas seguintes, no sentido anti-horário, passando pelo seu depósito, mas nunca pelo do adversário. Se a última pedra cair **no seu depósito, você joga de novo**; se cair numa **cova vazia do seu lado**, você captura essa pedra e as da cova da frente. Quando um dos lados fica sem pedras, o jogo acaba e vence quem tiver mais pedras no depósito.",
  sections: [
    {
      heading: "Do que você precisa e como montar o tabuleiro",
      blocks: [
        {
          type: "p",
          text: 'Mancala é o nome de toda uma família de jogos de "semeadura" jogados há séculos na África, no Oriente Médio e na Ásia. A versão que a maioria das pessoas aprende nos Estados Unidos e na Europa é o **Kalah**: um tabuleiro com duas fileiras de **seis covas** e um **depósito** grande em cada ponta (também chamado de mancala ou kalah), além de **48 pedras**. Ele ficou popular nos Estados Unidos em meados do século 20, quando William Julius Champion Jr. começou a fabricar e vender tabuleiros de Kalah.',
        },
        {
          type: "ul",
          items: [
            "Sentem um de frente para o outro, com o tabuleiro no meio e o lado comprido virado para vocês.",
            "As seis covas mais perto de você são suas. Seu depósito é a cova grande na ponta da **direita**.",
            "Coloque **quatro pedras** em cada uma das doze covas. Os dois depósitos começam vazios.",
            "Decidam quem começa. (Contra o Hops no GameLake, você sempre começa.)",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
          },
          alt: "Um tabuleiro de Mancala no início: duas fileiras de seis covas com 4 pérolas em cada e um depósito vazio em cada ponta. Suas covas são a fileira de baixo e seu depósito fica à direita; o depósito do Hops fica à esquerda.",
          caption:
            "O começo: 4 pedras em cada cova e os dois depósitos vazios. Você joga com a fileira de baixo e junta as pedras no depósito da direita.",
        },
      ],
    },
    {
      heading: "Como funciona uma jogada: semear",
      blocks: [
        {
          type: "p",
          text: "Na sua vez, escolha **uma das suas covas que tenha pedras** e pegue todas as pedras dela. Depois **semeie**: solte uma pedra em cada cova seguinte, indo para a direita pela sua fileira, passando pelo seu depósito e seguindo pela fileira do adversário, da direita para a esquerda. Ou seja, no sentido anti-horário.",
        },
        {
          type: "ol",
          items: [
            "Pegue todas as pedras de uma das suas covas. Não vale escolher uma cova do lado do adversário nem pular nenhuma cova no caminho.",
            "Solte uma pedra em cada cova, na ordem, começando pela cova logo ao lado.",
            "Quando passar pelo **seu depósito**, solte uma pedra nele também.",
            "**Pule o depósito do adversário.** Se tiver pedras suficientes para dar a volta inteira, continue pela sua fileira de novo.",
          ],
        },
        {
          type: "tip",
          text: "Truque para contar: uma cova com tantas pedras quanto os passos até o seu depósito termina exatamente no depósito. A cova colada ao depósito precisa de 1 pedra, a anterior de 2, e a mais distante de 6.",
        },
      ],
    },
    {
      heading: "Regra 1: caiu no depósito, joga de novo",
      blocks: [
        {
          type: "p",
          text: "Se a **última** pedra que você semear cair no seu próprio depósito, você **joga de novo** na hora. Não tem limite: se a jogada seguinte também terminar no depósito, você joga outra vez, e mais outra. Encadear essas jogadas extras é a habilidade mais importante do jogo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "O tabuleiro inicial com a sua terceira cova marcada. As quatro pedras dela estão numeradas de 1 a 4 conforme caem nas três covas seguintes e no seu depósito; o depósito tem um anel verde-limão porque a última pedra caiu ali.",
          caption:
            "A primeira jogada clássica: a terceira cova tem 4 pedras e está a 4 passos do seu depósito, então a última cai no depósito (4) e você joga de novo.",
        },
      ],
    },
    {
      heading: "Regra 2: caiu na sua cova vazia, captura",
      blocks: [
        {
          type: "p",
          text: "Se a última pedra cair numa **cova vazia do seu lado** e a cova bem **em frente** tiver pedras, você **captura**: pega as pedras da cova da frente mais a sua última pedra e põe tudo no seu depósito. Aí a sua vez termina.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Sua primeira cova tem 2 pedras e a terceira está vazia, com 5 pedras na cova do Hops logo em frente. Ao semear a primeira cova, as pedras caem na segunda e na terceira; setas laranja levam as 5 pedras da frente e a sua última pedra para o seu depósito.",
          caption:
            "Sua primeira cova tem 2 pedras, então a última cai na sua terceira cova, que está vazia. As 5 pedras do Hops na frente mais a sua vão para o seu depósito: uma captura de 6.",
        },
        {
          type: "p",
          text: "Três situações **não** capturam: cair numa cova vazia do lado do **adversário**, cair numa cova vazia sua quando a da frente **também está vazia** e cair numa cova sua que já tinha pedras. Em todos esses casos a pedra fica onde caiu e a vez passa.",
        },
        {
          type: "p",
          text: "Uma cova que dá a volta inteira no tabuleiro também pode capturar. Com **13 pedras**, você dá uma volta completa (12 covas e o seu depósito, pulando o do adversário) e a última pedra cai de volta na cova de onde você saiu, que você tinha acabado de esvaziar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [13, 2, 3, 1, 0, 4, 6, 3, 2, 1, 4, 2, 3, 4],
            sow: 0,
          },
          alt: "Sua primeira cova tem 13 pedras. As pedras estão numeradas de 1, na cova seguinte, até 13, que depois de uma volta completa cai de novo na primeira cova. O depósito do Hops é pulado. Setas laranja mostram a captura da cova da frente.",
          caption:
            "13 pedras dão a volta inteira e a 13ª cai na cova que você esvaziou, capturando as 4 pedras da frente (mais a sua): 5 para o seu depósito.",
        },
      ],
    },
    {
      heading: "Como o jogo termina e quem vence",
      blocks: [
        {
          type: "p",
          text: "O jogo acaba assim que **as seis covas de um dos lados ficam vazias**. O outro jogador então passa todas as pedras que ainda estão do lado dele para o próprio depósito. Contem os depósitos: vence quem tiver **mais pedras**. São 48 pedras no total, então pode dar empate em 24 a 24, e quem chega a **25** no depósito já ganhou.",
        },
        {
          type: "table",
          head: ["Situação", "O que acontece"],
          rows: [
            ["A última pedra cai no seu depósito", "Você joga de novo"],
            [
              "A última pedra cai numa cova vazia sua e a da frente tem pedras",
              "Você captura as duas para o seu depósito; a vez acaba",
            ],
            ["A última pedra cai em qualquer outro lugar", "A vez passa para o adversário"],
            ["A semeadura passa pelo depósito do adversário", "Ele é pulado"],
            [
              "Uma fileira fica totalmente vazia",
              "Fim de jogo; as pedras que sobram na outra fileira vão para o dono",
            ],
            ["Mais de 24 pedras no seu depósito", "Você não perde mais"],
          ],
          caption: "Todas as regras do Kalah num quadro só.",
        },
      ],
    },
    {
      heading: "As dúvidas mais comuns sobre as regras",
      blocks: [
        {
          type: "ul",
          items: [
            "**Põe pedra no depósito do adversário?** Não. Só o seu depósito recebe pedras quando você semeia.",
            "**Dá para capturar caindo numa cova vazia do adversário?** Não. Só as covas vazias do seu lado capturam.",
            "**A cova de onde você saiu recebe pedra quando você dá a volta inteira?** Sim: com 13 pedras ou mais você continua e solta uma nela também.",
            "**Quem fica com as pedras que sobram no final?** No Kalah, cada jogador fica com as pedras do próprio lado. Algumas regras caseiras dão essas pedras para quem esvaziou a fileira; o GameLake segue a regra padrão do Kalah.",
            "**É a mesma coisa que Oware ou Mangala?** São primos, mas com regras diferentes. O Oware (Awalé) não tem depósitos no tabuleiro e captura covas com 2 ou 3 pedras, e o Mangala tradicional turco também captura quando deixa uma cova do adversário com número par de pedras. As regras desta página são as do Kalah.",
          ],
        },
      ],
    },
    {
      heading: "Treine contra o Hops",
      blocks: [
        {
          type: "p",
          text: "O jeito mais rápido de aprender é jogar algumas partidas. No [Mancala do GameLake](/pt/jogos/mancala/) você pode jogar contra o sapo Hops no Fácil, Médio ou Difícil, passar o celular para um amigo no modo 2 jogadores ou jogar com alguém online. As pedras caem uma a uma, então dá para acompanhar cada jogada, a contagem aparece em cada cova e o botão **Me ensina** acende uma boa cova e explica o porquê, seja uma jogada extra, uma captura ou um monte para proteger.",
        },
        {
          type: "p",
          text: "Quando as regras estiverem na ponta da língua, leia [como ganhar no Mancala](/pt/guias/como-ganhar-no-mancala/) para ver as jogadas que os bons jogadores procuram e depois encare o desafio diário: uma posição de final de jogo em que você precisa vencer o Hops, que joga sem errar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas pedras vão em cada cova no Mancala?",
      "Quatro pedras em cada uma das 12 covas pequenas, 48 no total. Os dois depósitos começam vazios. Alguns jogos usam 3 ou 6 por cova para uma partida mais curta ou mais longa, mas o padrão é 4.",
    ],
    [
      "Para que lado se joga no Mancala?",
      "No sentido anti-horário: da cova que você escolheu para a direita pela sua fileira, entrando no seu depósito, na ponta da direita, e depois pela fileira do adversário, da direita para a esquerda.",
    ],
    [
      "Se a última pedra cair no depósito, joga de novo?",
      "Sim. Se a sua última pedra cair no seu próprio depósito, você joga de novo, quantas vezes seguidas conseguir.",
    ],
    [
      "O que acontece se a última pedra cair numa cova vazia?",
      "Se a cova for sua e a da frente tiver pedras, você captura essas pedras e a sua última pedra para o seu depósito. Se não, nada acontece e a sua vez termina.",
    ],
    [
      "Quando acaba o jogo de Mancala?",
      "Quando as seis covas de um dos lados ficam vazias. Cada jogador soma ao depósito as pedras que sobraram do seu lado, e vence quem tiver o depósito maior.",
    ],
    [
      "Quem começa no Mancala? Faz diferença?",
      "Normalmente se decide no cara ou coroa, ou os jogadores se revezam. Começar é uma vantagem: análises por computador do jogo padrão, com 6 covas e 4 pedras, mostram que quem começa pode forçar a vitória com jogo perfeito.",
    ],
  ],
  related: [
    "mancala-strategy",
    "how-to-play-checkers",
    "how-to-play-reversi",
    "how-to-play-dominoes",
  ],
};

export default article;
