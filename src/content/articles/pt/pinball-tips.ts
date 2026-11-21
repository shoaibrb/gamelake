import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "dicas-de-pinball",
  game: "pinball",
  title: "Dicas de pinball: como jogar melhor",
  seoTitle: "Dicas de pinball: como jogar melhor | GameLake",
  description: "Dicas de pinball que somam rápido: bata um flipper de cada vez, segure a bola, mire com o flipper, suba o multiplicador cedo e aproveite o multibola.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Para jogar pinball melhor, **pare de bater os dois flippers juntos**, **segure a bola** num flipper levantado para poder mirar e aprenda **em que ponto do flipper** acertar a bola para mandá-la aonde quer. Depois jogue pelas regras: **suba o multiplicador cedo** em cada bola, use a bola salva para arriscar e guarde sua melhor mira para o **multibola**, onde estão os jackpots.",
  sections: [
    {
      heading: "1. Bata um flipper, não os dois",
      blocks: [
        {
          type: "p",
          text: "O hábito mais comum de quem está começando é apertar os dois botões toda vez que a bola desce. Bater os dois levanta à toa o flipper do outro lado e deixa um vão por onde a bola pode escapar. Veja por qual lado a bola está descendo e bata só aquele flipper.",
        },
        {
          type: "p",
          text: "E mais: não bata na bola assim que ela aparece perto da base. Uma bola que desce por uma pista interna ou quica num estilingue muitas vezes chega devagar. Espere por ela.",
        },
      ],
    },
    {
      heading: "2. Segure a bola e depois mire",
      blocks: [
        {
          type: "p",
          text: "Um flipper levantado é uma prateleira. Se você segura um flipper erguido quando a bola desce sobre ele, a bola rola pelo flipper e para no canto onde ele encontra a pista interna. Os jogadores chamam isso de **cradle** (embalar a bola), e é a habilidade mais útil do pinball: com a bola parada, você respira, olha o que está aceso e escolhe o tiro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: [
              "up",
              "down",
            ],
            balls: [
              { x: 155, y: 898 },
            ],
            shots: [
              {
                pts: [
                  [89, 700],
                  [89, 845],
                  [120, 863],
                  [146, 882],
                ],
              },
            ],
            labels: [
              "inlanes",
            ],
          },
          alt: "A parte de baixo da mesa de pinball. Uma linha pontilhada dourada segue a bola pela pista interna esquerda até o flipper esquerdo levantado, onde a bola descansa no canto entre o flipper e a pista interna.",
          caption: "Segure o flipper levantado quando a bola chegar: ela rola até o canto e para.",
        },
        {
          type: "tip",
          text: "Toque em **Me ensina** embaixo da mesa e o Hops mira junto com você: ele marca com um anel o próximo tiro que vale a pena, põe um ponto dourado no flipper onde a bola deve estar e mostra **JÁ!** na hora certa. A mesa também fica um pouco mais lenta. Jogos com ajuda são treino, então não contam para o recorde.",
        },
        {
          type: "p",
          text: "Para atirar com a bola presa, solte o botão: o flipper desce, a bola começa a rolar por ele e você bate de novo quando ela chega ao ponto que quer (veja a próxima dica). Leva algumas tentativas para pegar o tempo, então treine no Fácil.",
        },
      ],
    },
    {
      heading: "3. O ponto do flipper decide para onde a bola vai",
      blocks: [
        {
          type: "p",
          text: "Um flipper não manda todas as bolas para o mesmo lugar. Na mesa do GameLake, uma bola batida pelo flipper esquerdo vai:",
        },
        {
          type: "ul",
          items: [
            "**Da base ao meio:** quase reta para cima, nos três alvos que caem. Com eles derrubados, o mesmo tiro segue até o Redemoinho Estelar.",
            "**Logo depois do meio:** para cima e para a direita, nos alvos M-O-O-N.",
            "**Perto da ponta:** mais rasante, cruzando a mesa, até o buraco lançador no pé da pista do telescópio, que dispara a bola pista acima e a faz dar a volta pelo topo.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 192, y: 916 },
              { x: 214, y: 930 },
              { x: 229, y: 940 },
            ],
            shots: [
              {
                pts: [
                  [200, 892],
                  [244, 712],
                  [279, 562],
                ],
              },
              {
                pts: [
                  [224, 906],
                  [309, 705],
                  [404, 464],
                ],
              },
              {
                pts: [
                  [244, 916],
                  [343, 773],
                  [428, 655],
                  [477, 622],
                  [477, 330],
                ],
              },
            ],
            labels: ["drops", "whirlpool", "light"],
          },
          alt: "A mesa de pinball inteira com três bolas no flipper esquerdo em repouso: junto ao eixo, no meio e perto da ponta. Da bola do eixo, uma seta dourada aponta quase reta para os alvos que caem, com o Redemoinho Estelar além deles; da bola do meio, uma seta vai para cima e para a direita até os alvos M-O-O-N; da bola da ponta, uma seta mais rasante cruza a mesa, cai no buraco lançador no pé da pista do telescópio, à direita, e sobe reta pela pista.",
          caption: "Três tiros do flipper esquerdo, traçados com a própria física do jogo.",
        },
        {
          type: "p",
          text: "O flipper direito é o espelho: da base ao meio ele manda a bola para cima e para a esquerda, na **Baía do Cometa**, cuja boca fica virada para ele (o meio do flipper dá o tiro mais limpo), e perto da ponta cruza a mesa até o buraco lançador no pé da **órbita esquerda**. Como a bola presa rola da base para a ponta quando você abaixa o flipper, bater **mais cedo** dá o tiro reto e bater **mais tarde** dá o tiro cruzado. Aprenda o tempo das duas órbitas e as missões vêm bem mais rápido.",
        },
      ],
    },
    {
      heading: "4. Os tiros difíceis: as pistas laterais",
      blocks: [
        {
          type: "p",
          text: "A órbita esquerda e a pista do telescópio são os tiros mais difíceis da mesa, e dos que mais pagam (1.000 e 2.000; 3.000 e 4.000 no multibola). São **tiros cruzados**: a pista do telescópio, à direita, sai do flipper **esquerdo**, e a órbita esquerda do flipper **direito**. Os dois pedem um tiro rasante, então saem da parte de fora do flipper, perto da ponta. Batidas perto da base saem íngremes: do flipper direito, para a Baía do Cometa; do esquerdo, para os alvos que caem, o Redemoinho Estelar e M-O-O-N.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 216, y: 932 },
              { x: 308, y: 932 },
            ],
            shots: [
              {
                pts: [
                  [224, 914],
                  [323, 763],
                  [440, 580],
                  [477, 612],
                  [477, 300],
                ],
              },
              {
                pts: [
                  [300, 914],
                  [201, 763],
                  [84, 580],
                  [47, 612],
                  [47, 300],
                ],
              },
            ],
            labels: ["scoops", "light", "orbits"],
          },
          alt: "A mesa de pinball inteira com dois tiros cruzados. De uma bola na parte de fora do flipper esquerdo, uma seta dourada cruza a mesa até a placa tracejada no pé da pista do telescópio, à direita, e sobe reta pela pista. De uma bola na parte de fora do flipper direito, uma seta espelhada cruza até a placa no pé da órbita esquerda e sobe por essa pista. As legendas marcam os dois buracos lançadores, a pista do telescópio e a órbita.",
          caption: "Os dois tiros cruzados, traçados com a própria física do jogo: cada um termina num buraco lançador que dispara a bola pista acima.",
        },
        {
          type: "p",
          text: "Você não precisa acertar a pista em si. Cada pista tem no pé um **buraco lançador** com uma placa tracejada na frente: se a bola chegar à placa, cai no buraco, espera um instante e é disparada reta pista acima, dando a volta pelo topo. Vale o mesmo que uma órbita completa. (A bola que desce por uma pista passa por cima do buraco.)",
        },
        {
          type: "ol",
          items: [
            "**Segure a bola** no flipper que faz o tiro: o esquerdo para a pista do telescópio, o direito para a órbita esquerda. Mantenha-o erguido até a bola parar no canto junto à pista interna.",
            "**Solte.** O flipper abaixa e a bola começa a rolar em direção à ponta.",
            "**Bata quando a bola tiver percorrido uns dois terços do flipper**, logo antes da ponta. Um instante antes e você acerta M-O-O-N (flipper esquerdo) ou a Baía do Cometa (flipper direito); tarde demais e você erra.",
            "**Mire na placa tracejada**, não no alto da pista: o buraco lançador faz o resto.",
          ],
        },
        {
          type: "tip",
          text: "O momento certo é curto, e mesmo uma boa batida numa bola em movimento só entra numa pista lateral mais ou menos uma vez em cada quatro, então segure a bola antes sempre que puder e treine no Fácil. Toque em **Me ensina** e o Hops põe um ponto dourado no flipper, no lugar de onde bater.",
        },
      ],
    },
    {
      heading: "5. Suba o multiplicador primeiro",
      blocks: [
        {
          type: "p",
          text: "Todo ponto da mesa é multiplicado pelo multiplicador, de ×1 a ×5, e ele volta a ×1 quando a bola cai. Por isso as quatro **pistas S-T-A-R** do topo são o melhor alvo no começo de cada bola: acenda as quatro para subir um degrau.",
        },
        {
          type: "tip",
          text: "Cada batida de flipper move as pistas acesas uma casa para o lado. Quando a bola estiver voltando ao topo, toque num flipper para pôr uma pista apagada embaixo dela.",
        },
        {
          type: "p",
          text: "Um jackpot vale 7.500 com ×1, mas 37.500 com ×5, então um minuto nas pistas antes de ir atrás do multibola se paga muitas vezes.",
        },
      ],
    },
    {
      heading: "6. Acerte o tiro de habilidade e use a bola salva",
      blocks: [
        {
          type: "p",
          text: "Enquanto a bola espera no lançador, uma das pistas do topo pisca. Acertá-la no lançamento vale **5.000** e ainda acende uma pista para o multiplicador. Repare em quanto você puxou quando acertar e repita: a mesma força manda a bola para a mesma pista.",
        },
        {
          type: "p",
          text: "Logo depois do lançamento, a **bola salva** está ativa (a luz entre os flippers pisca): 15 segundos no Fácil, 8 no Médio, 4 no Difícil. É a hora dos tiros arriscados, como as órbitas, porque perder a bola ainda não custa nada.",
        },
      ],
    },
    {
      heading: "7. Saiba por onde as bolas caem",
      blocks: [
        {
          type: "p",
          text: "As bolas se perdem pelo meio, entre os flippers, e pelas **pistas externas**, os canais de fora de cada lado (a da direita fica ao lado da pista de lançamento). O meio você defende com os flippers. As pistas externas não, a não ser com os **rebotes**: uma luz acesa no pé de uma pista externa dispara a bola de volta para cima uma vez. As órbitas são seguras na volta: a bola que desce por uma órbita rola por uma guia até a pista interna, não até a externa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [42, 700],
                  [42, 800],
                  [42, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [482, 700],
                  [482, 800],
                  [482, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [262, 800],
                  [262, 890],
                  [262, 975],
                ],
                bad: true,
              },
            ],
            labels: [
              "outlanes",
              "kickbacks",
              "drain",
            ],
          },
          alt: "A parte de baixo da mesa de pinball com três setas laranja: uma desce pela pista externa esquerda junto à parede do gabinete, outra pela pista externa direita ao lado da pista de lançamento e outra cai reta entre os flippers até o ralo. As legendas marcam a pista externa direita, a luz do seu rebote e o ralo.",
          caption: "Onde as bolas se perdem. Um rebote aceso salva uma bola da sua pista externa.",
        },
        {
          type: "p",
          text: "Completar **M-O-O-N** com os quatro alvos da direita acende os dois rebotes, então no Médio e no Difícil vale a pena fazer isso cedo em cada bola. No Fácil os rebotes começam acesos e se acendem de novo sozinhos.",
        },
      ],
    },
    {
      heading: "8. Aproveite o multibola",
      blocks: [
        {
          type: "p",
          text: "Derrube os três alvos que caem para acender a captura do Redemoinho Estelar e mande uma bola para dentro dele para prendê-la. Faça isso três vezes e o multibola começa com o jackpot aceso. Acerte o Redemoinho Estelar para ganhar o **jackpot**; depois de cada um, acerte uma **órbita** ou a **Baía do Cometa** para acendê-lo de novo e volte ao Redemoinho Estelar.",
        },
        {
          type: "p",
          text: "Com três bolas quicando é fácil se desesperar. Tente isto: **segure uma bola** num flipper e deixe-a lá enquanto joga as outras com o outro flipper. Quando a coisa acalmar, atire a bola presa aonde precisar. Os 12 segundos de bola salva no começo do multibola fazem as primeiras quedas não custarem nada.",
        },
      ],
    },
    {
      heading: "9. Siga as missões e emende combos",
      blocks: [
        {
          type: "p",
          text: "A barra acima da mesa mostra sua missão atual, e cada uma paga um bônus de 5.000 a 50.000. As missões apontam para os tiros que importam, numa ordem lógica: primeiro as pistas, depois a Baía do Cometa, o Redemoinho Estelar, a pista do telescópio, M-O-O-N e por fim o **Céu da meia-noite**, em que cada tiro numa órbita, na Baía do Cometa ou no Redemoinho Estelar vale 10.000 durante 40 segundos. O progresso não se perde quando uma bola cai, então continue somando.",
        },
        {
          type: "p",
          text: "As órbitas, a Baía do Cometa, o Redemoinho Estelar, M-O-O-N e a fileira de alvos que caem contam como **tiros grandes**. Faça dois em até 4 segundos e você ganha um combo de 500 × o número do combo, que continua subindo enquanto a sequência não quebrar. O Redemoinho Estelar é um bom começo: ele segura a bola por um instante e depois a manda para o flipper esquerdo, pronta para o próximo tiro.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como melhorar rápido no pinball?",
      "Bata só o flipper para onde a bola vai, aprenda a segurar a bola num flipper levantado e treine um tiro até acertá-lo de propósito. Esses três hábitos somam mais à sua pontuação do que qualquer outra coisa.",
    ],
    [
      "Devo bater os dois flippers ao mesmo tempo?",
      "Normalmente não. Bater os dois levanta o flipper que você não precisa e abre um vão para a bola escapar. Bata só o lado onde a bola está.",
    ],
    [
      "Como mirar no pinball?",
      "Escolhendo em que ponto do flipper a bola está quando você bate. Na mesa do GameLake, perto da base ela vai quase reta para cima e perto da ponta ela cruza a mesa. Segure a bola primeiro, depois abaixe o flipper e bata de novo na hora certa.",
    ],
    [
      "Como faço a bola subir pelas pistas laterais?",
      "Com o tiro cruzado: o flipper esquerdo para a pista do telescópio, à direita, e o direito para a órbita esquerda. Segure a bola, deixe-a rolar pelo flipper e bata quando ela tiver percorrido uns dois terços do caminho até a ponta. A bola só precisa chegar à placa tracejada no pé da pista: o buraco lançador a pega e a dispara pista acima, dando a volta pelo topo.",
    ],
    [
      "O que é segurar a bola (cradle) no pinball?",
      "Manter um flipper levantado para a bola parar no canto entre o flipper e a pista interna. Isso pausa a ação para você mirar o próximo tiro.",
    ],
    [
      "Dá para sacudir a mesa no GameLake?",
      "Não, este jogo não tem empurrão nem tilt, então você não salva nem perde uma bola sacudindo a mesa. O rebote e a bola salva fazem esse papel.",
    ],
    [
      "Qual é uma boa pontuação de pinball no GameLake?",
      "Depende do nível. No Médio, 10.000 dá uma estrela, 50.000 duas estrelas e 150.000 três estrelas. A mesa do dia usa as metas do Médio.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
