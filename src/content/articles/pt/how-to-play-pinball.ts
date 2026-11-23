import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "como-jogar-pinball",
  game: "pinball",
  title: "Como jogar pinball: regras, controles e pontuação",
  seoTitle: "Como jogar pinball: regras, controles e pontos | GameLake",
  description: "Como jogar pinball: lance com o lançador, segure a bola com os flippers, pontue em bumpers, pistas e alvos e ative o multibola. Grátis online.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Para jogar pinball, **lance a bola com o lançador** e mantenha-a em jogo com os **dois flippers** de baixo. Tudo o que a bola toca (bumpers, alvos, pistas, órbitas ou buracos) vale pontos. Se a bola passar pelos flippers, ela **cai no ralo**; normalmente você tem **três bolas**, e o jogo acaba quando a última cai. O objetivo é fazer a maior pontuação.",
  sections: [
    {
      heading: "O que é pinball?",
      blocks: [
        {
          type: "p",
          text: "O pinball é jogado numa mesa inclinada com uma bola de aço. A gravidade puxa a bola na sua direção, e o único jeito de mandá-la de volta para cima são duas palhetas chamadas **flippers**. Pela mesa há coisas para acertar, cada uma valendo pontos, e quase todas as mesas têm uma série de objetivos (acender estas pistas, derrubar aqueles alvos, acertar aquele tiro) que liberam prêmios maiores.",
        },
        {
          type: "p",
          text: "Não existe linha de chegada. Cada partida é uma corrida contra o ralo: quanto mais tempo você mantiver a bola viva e melhor mirar, maior a pontuação. Por isso uma partida pode durar 30 segundos e a seguinte, dez minutos.",
        },
      ],
    },
    {
      heading: "As partes de uma mesa de pinball",
      blocks: [
        {
          type: "p",
          text: "Cada mesa é diferente, mas quase todas têm as mesmas partes básicas. Aqui estão elas na mesa Céu da meia-noite do GameLake:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "bay",
              "whirlpool",
              "light",
              "orbits",
              "scoops",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "A mesa de pinball Céu da meia-noite do GameLake vista de cima. No topo, quatro pistas marcadas com S, T, A e R, com três bumpers em forma de planeta abaixo delas. À esquerda, a Baía do Cometa: uma câmara com paredes, três bumpers pequenos dentro e uma boca larga virada para o flipper direito. Por cada lado da mesa sobe uma pista que dá a volta pelo topo: a órbita esquerda, com um spinner, e à direita a pista do telescópio, cada uma com um buraco lançador no pé. À direita do centro, o buraco redondo do Redemoinho Estelar, com quatro alvos marcados com M, O, O e N na parede ao lado. No meio, uma fileira de três alvos que caem. Perto da base, as luzes do multiplicador, dois estilingues acima de dois flippers marfim, uma pista interna e uma externa de cada lado e o ralo entre os flippers.",
          caption: "As principais partes da mesa. A pista de lançamento com o lançador sobe pelo lado direito.",
        },
        {
          type: "ul",
          items: [
            "**Lançador e pista de lançamento:** a mola à direita que lança cada bola nova.",
            "**Flippers:** seus controles. Cada um sobe quando você aperta o botão dele.",
            "**Bumpers:** postes redondos que rebatem a bola quando ela encosta. Aqui são três planetas brilhantes abaixo das pistas do topo e três pequenos dentro da Baía do Cometa.",
            "**Estilingues (slingshots):** os triângulos acima dos flippers. As laterais de borracha jogam a bola de um lado para o outro da mesa.",
            "**Pistas:** canais estreitos por onde a bola rola. Aqui, as quatro pistas S-T-A-R do topo.",
            "**Órbitas:** pistas que sobem pelas laterais da mesa e dão a volta pelo topo. A órbita esquerda tem um spinner; a direita é a pista do telescópio. No pé de cada uma há um **buraco lançador**: a bola que rola sobre a placa tracejada cai nele e é disparada pista acima. A bola que sobe por uma órbita desce pela outra e passa por cima do buraco dessa pista.",
            "**Baía do Cometa:** um bolsão com paredes à esquerda, com três bumpers pequenos dentro. A boca larga fica virada para o flipper direito, e um tiro lá dentro vale muito.",
            "**Alvos:** coisas para acertar. Os fixos (M, O, O e N, à direita) ficam no lugar; os que caem (os três do meio) tombam quando atingidos.",
            "**Buraco de captura:** um buraco que prende a bola. Nesta mesa é o Redemoinho Estelar, à direita do centro. Ele pega a bola sempre, segura por um instante e devolve ao flipper esquerdo; com os três alvos que caem derrubados, ele prende a bola para o multibola.",
            "**Spinner:** a palheta atravessada na órbita esquerda. Gira quando a bola passa e pontua a cada giro.",
            "**Pistas internas, externas e ralo:** os canais de baixo. As internas devolvem a bola a um flipper; as pistas externas das laterais e o vão entre os flippers a perdem.",
          ],
        },
      ],
    },
    {
      heading: "Lançar a bola",
      blocks: [
        {
          type: "p",
          text: "Cada bola começa no lançador, na pista de lançamento. Puxe o lançador para trás e solte: quanto mais você puxa, mais forte a bola sobe pela pista e dá a volta pelo topo da mesa.",
        },
        {
          type: "table",
          head: [
            "Aparelho",
            "Como lançar no GameLake",
          ],
          rows: [
            [
              "Celular ou tablet",
              "Arraste para baixo em qualquer lugar da mesa e solte (ou toque na pista de lançamento para um lançamento médio).",
            ],
            [
              "Computador",
              "Segure Espaço (ou ↓) e solte. Quanto mais tempo segurar, mais você puxa.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Muitas mesas premiam um lançamento perfeito com um **tiro de habilidade**. No GameLake, uma das quatro pistas do topo pisca enquanto a bola espera. Lance com a força certa para a bola cair nessa pista e ganhe **5.000 pontos**.",
        },
      ],
    },
    {
      heading: "Usar os flippers",
      blocks: [
        {
          type: "p",
          text: "O botão esquerdo controla o flipper esquerdo e o direito, o direito. Um flipper só fica levantado enquanto você segura o botão: um toque rápido dá uma batida rápida e segurar mantém o flipper erguido.",
        },
        {
          type: "table",
          head: [
            "Aparelho",
            "Flipper esquerdo",
            "Flipper direito",
          ],
          rows: [
            [
              "Celular ou tablet",
              "Toque na metade esquerda da mesa",
              "Toque na metade direita",
            ],
            [
              "Computador",
              "← ou Z",
              "→ ou M",
            ],
          ],
        },
        {
          type: "p",
          text: "Sem saber o que fazer? Toque em **Me ensina** e o Hops marca o próximo tiro e o ponto do flipper de onde acertá-lo (jogos com ajuda não contam para o recorde). Duas coisas para saber desde o começo. Primeiro, um flipper levantado **segura** a bola: deixe-a rolar sobre um flipper que você mantém erguido e ela para na base dele, assim você tem tempo. Segundo, **onde** a bola está no flipper decide para onde ela vai, como o [guia de dicas de pinball](/pt/guias/dicas-de-pinball/) explica com diagramas.",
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
            labels: [
              "inlanes",
              "outlanes",
              "slings",
            ],
          },
          alt: "A parte de baixo da mesa de pinball. O flipper esquerdo está levantado e a bola descansa onde o flipper encontra a pista interna acima dele. As legendas apontam a pista interna esquerda, a pista externa da direita junto à pista de lançamento e os estilingues.",
          caption: "Segurar o flipper esquerdo levantado prende a bola onde o flipper encontra a pista interna.",
        },
      ],
    },
    {
      heading: "Como funciona a pontuação",
      blocks: [
        {
          type: "p",
          text: "Tudo o que a bola acerta dá pontos, mas as pontuações grandes vêm de completar objetivos. Veja quanto vale cada coisa na mesa do GameLake, antes do multiplicador:",
        },
        {
          type: "table",
          head: [
            "O que você acerta",
            "Pontos",
          ],
          rows: [
            [
              "Estilingue",
              "30",
            ],
            [
              "Spinner",
              "50 por giro",
            ],
            [
              "Bumper planeta",
              "100, 50 ou 25 (cada planeta paga o seu valor)",
            ],
            [
              "Bumper da Baía do Cometa",
              "50",
            ],
            [
              "Alvo que cai",
              "400 (os três: +2.000 e a captura do Redemoinho Estelar acende)",
            ],
            [
              "Alvo M, O, O ou N",
              "500 quando acende (os quatro: +2.500 e os dois rebotes acendem)",
            ],
            [
              "Pista S-T-A-R do topo",
              "500 quando acende (as quatro: +1.500 e o multiplicador sobe)",
            ],
            [
              "Órbita esquerda",
              "1.000 (3.000 no multibola)",
            ],
            [
              "Tiro na Baía do Cometa",
              "1.500 (3.000 no multibola)",
            ],
            [
              "Pista do telescópio",
              "2.000 (4.000 no multibola)",
            ],
            [
              "Redemoinho Estelar",
              "1.000; com a captura acesa, 1.500 por bola presa e 5.000 quando começa o multibola; 7.500 por jackpot",
            ],
            [
              "Tiro de habilidade",
              "5.000",
            ],
            [
              "Combo (tiros grandes em até 4 segundos)",
              "500 × o número do combo",
            ],
          ],
          caption: "Toda pontuação é multiplicada pelo multiplicador atual (de ×1 a ×5).",
        },
        {
          type: "p",
          text: "O **multiplicador** é o número mais importante da mesa. Cada vez que você acende as quatro pistas do topo ele sobe um, até o máximo de **×5**, e multiplica tudo, inclusive os jackpots. Ele volta a ×1 quando a bola cai, então suba-o cedo em cada bola. Cada batida de flipper também desloca as pistas acesas, então dá para pôr uma pista apagada embaixo da bola que está caindo.",
        },
        {
          type: "p",
          text: "Quando uma bola cai você também ganha um **bônus de fim de bola**: um pouco por cada pista, alvo e tiro que fez com aquela bola, vezes o multiplicador.",
        },
      ],
    },
    {
      heading: "Missões",
      blocks: [
        {
          type: "p",
          text: "A barra acima da mesa sempre mostra sua **missão** atual. Complete-a para ganhar um bom bônus e a próxima começa. Elas vêm nesta ordem:",
        },
        {
          type: "table",
          head: [
            "Missão",
            "O que fazer",
            "Bônus",
          ],
          rows: [
            [
              "1",
              "Acenda as quatro pistas S-T-A-R",
              "5.000",
            ],
            [
              "2",
              "Bata 25 vezes nos bumpers da Baía do Cometa",
              "7.500",
            ],
            [
              "3",
              "Prenda 3 bolas no Redemoinho Estelar",
              "10.000",
            ],
            [
              "4",
              "Acerte 5 vezes a pista do telescópio",
              "15.000",
            ],
            [
              "5",
              "Complete M-O-O-N com os alvos da direita",
              "20.000",
            ],
            [
              "6",
              "Céu da meia-noite: 3 tiros grandes (as órbitas, a Baía do Cometa ou o Redemoinho Estelar) em 40 segundos, de 10.000 cada",
              "50.000",
            ],
          ],
          caption: "Os bônus de missão também são multiplicados. Depois da sexta, as missões recomeçam e pagam o dobro, depois o triplo, e assim por diante.",
        },
        {
          type: "p",
          text: "As missões continuam de uma bola para outra, então perder uma bola não apaga o seu progresso. Só as pistas do topo são zeradas quando a bola cai.",
        },
      ],
    },
    {
      heading: "Perder a bola, bola salva e rebote",
      blocks: [
        {
          type: "p",
          text: "Uma bola se perde quando cai entre os flippers (pelo meio) ou por uma **pista externa**, o canal de fora de cada lado: junto à parede do gabinete à esquerda e junto à pista de lançamento à direita. Os canais de dentro, as **pistas internas**, são seguros: devolvem a bola a um flipper. A bola que desce por uma órbita rola por uma guia até a pista interna, não até a externa.",
        },
        {
          type: "ul",
          items: [
            "**Bola salva:** nos primeiros segundos depois de cada lançamento, uma bola perdida volta direto ao jogo. A luz entre os flippers pisca enquanto ela está ativa (15 segundos no Fácil, 8 no Médio, 4 no Difícil).",
            "**Rebote (kickback):** cada pista externa tem um. Quando a luz no pé de uma pista externa está acesa, a bola que cai ali é disparada de volta para cima. Complete M-O-O-N para acender os dois. No Fácil eles começam acesos e se acendem de novo sozinhos.",
          ],
        },
      ],
    },
    {
      heading: "Multibola e jackpots",
      blocks: [
        {
          type: "p",
          text: "Multibola quer dizer mais de uma bola na mesa ao mesmo tempo, e é onde estão as maiores pontuações. Derrube os **três alvos que caem** para acender a captura do **Redemoinho Estelar** e mande a bola para dentro para prendê-la. Os alvos voltam a subir depois de cada bola presa. Prenda a terceira e saem mais duas bolas, com 12 segundos de bola salva para você se ajeitar.",
        },
        {
          type: "p",
          text: "O multibola começa com o **jackpot** aceso: acerte o Redemoinho Estelar para ganhar 7.500 pontos (vezes o multiplicador). Depois de um jackpot, acerte uma órbita ou a Baía do Cometa para acendê-lo de novo. Enquanto o multibola dura, esses tiros também pagam mais. Ele acaba quando sobra só uma bola.",
        },
      ],
    },
    {
      heading: "Modos, a mesa do dia e a corrida online",
      blocks: [
        {
          type: "table",
          head: [
            "Modo",
            "Bolas",
            "Bola salva",
            "O que muda",
          ],
          rows: [
            [
              "Fácil",
              "5",
              "15 s",
              "Inclinação mais suave, rebote sempre ativo",
            ],
            [
              "Médio",
              "3",
              "8 s",
              "A mesa padrão",
            ],
            [
              "Difícil",
              "3",
              "4 s",
              "Mesa mais inclinada e rápida",
            ],
            [
              "Do dia",
              "3",
              "8 s",
              "Médio, com a mesma sorte de mesa para todos naquele dia",
            ],
            [
              "Corrida (online)",
              "3",
              "8 s",
              "3 minutos contra outro jogador na mesma mesa; vence a maior pontuação",
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Como jogar pinball para iniciantes?",
      "Lance a bola com o lançador e aperte o flipper do lado por onde a bola está descendo. Não bata os dois flippers toda vez; bata só aquele para onde a bola vai. Segure um flipper levantado para prender a bola quando precisar de um momento para pensar.",
    ],
    [
      "Qual é o objetivo do pinball?",
      "Fazer o máximo de pontos antes que a última bola caia. Não há fase para terminar: a pontuação é o resultado, então você joga para bater o seu recorde ou o de outra pessoa.",
    ],
    [
      "Quantas bolas você tem no pinball?",
      "A maioria dos jogos dá três bolas. No GameLake são três no Médio e no Difícil, e cinco no Fácil. A bola salva e o rebote podem devolver uma bola perdida.",
    ],
    [
      "O que é o ralo no pinball?",
      "É quando a bola cai pela parte de baixo da mesa, entre os flippers ou por uma pista externa na lateral, e aquela bola acaba.",
    ],
    [
      "O que é multibola no pinball?",
      "É um modo com duas ou mais bolas em jogo ao mesmo tempo, geralmente com jackpots que valem muito mais que os tiros normais. No GameLake ele começa quando você prende três bolas no Redemoinho Estelar, que prende a bola enquanto os três alvos que caem estão derrubados.",
    ],
    [
      "Dá para jogar pinball no celular?",
      "Sim. O pinball do GameLake foi feito para celular: toque na metade esquerda ou direita da mesa para bater os flippers e arraste para baixo para lançar. É grátis no navegador, sem download.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
