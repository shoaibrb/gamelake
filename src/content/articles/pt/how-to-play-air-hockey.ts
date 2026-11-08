import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-air-hockey",
  slug: "regras-do-air-hockey",
  game: "airhockey",
  title: "Como jogar air hockey: regras, pontos e faltas",
  seoTitle: "Regras do air hockey: como jogar e marcar | GameLake",
  description:
    "Regras do air hockey (hockey de mesa) sem mistério: mesa, rebatedores e disco, gols, saque, regra dos 7 segundos, faltas e como vencer uma partida até 7.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "No air hockey, dois jogadores ficam em lados opostos de uma mesa e usam rebatedores para acertar um disco no gol do outro. **Cada gol vale um ponto, e quem fizer 7 pontos primeiro vence a partida.** Você só pode bater no disco na sua metade da mesa, quem acabou de sofrer o gol saca em seguida, e tocar no disco com a mão é falta.",
  sections: [
    {
      heading: "A mesa, os rebatedores e o disco",
      blocks: [
        {
          type: "p",
          text: "Uma mesa de air hockey tem uma superfície lisa, cercada por bordas e cheia de furinhos. Um ventilador sopra ar por eles, então o disco flutua sobre uma camada fina de ar e desliza quase sem atrito. Há um gol em forma de fenda no meio de cada borda do fundo e uma **linha do meio** que divide a mesa em duas metades, uma para cada jogador.",
        },
        {
          type: "p",
          text: "Cada jogador segura um **rebatedor** (também chamado de batedor ou malho), e o disco redondo e achatado em que você bate é o **disco** (puck, em inglês). Na versão do GameLake a mesa é uma arena neon brilhante, o seu rebatedor é o verde-limão reluzente, o Hops joga com o rosa e o disco é uma peça branco-pérola chamada pérola, mas o jogo funciona do mesmo jeito.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [250, 690],
            hop: [250, 110],
            puck: [250, 560],
            zones: [[6, 404, 488, 390]],
            maxWidth: 300,
          },
          alt: "Uma mesa de air hockey na vertical. A metade de baixo está sombreada em verde-limão: é a sua metade, com o seu rebatedor verde-limão na frente do seu gol. O rebatedor rosa do Hops protege o gol de cima, e a pérola está do seu lado da linha do meio.",
          caption:
            "A sua metade é a sombreada: só ali você pode jogar o disco. O Hops defende o gol de cima.",
        },
      ],
    },
    {
      heading: "Como funciona uma partida",
      blocks: [
        {
          type: "ol",
          items: [
            "**Início.** O primeiro saque é decidido numa disputa de bola ou no cara ou coroa. No GameLake, você sempre começa com a pérola do seu lado.",
            "**Acerte o disco no outro gol.** Bata com o rebatedor, reto ou tabelando nas bordas laterais. O gol conta quando o disco cai dentro do gol.",
            "**Defenda o seu gol.** Entre um chute e outro, mantenha o rebatedor entre o disco e o seu gol.",
            "**Depois de um gol, quem sofreu saca.** Essa pessoa recebe o disco do seu lado e o coloca de volta em jogo.",
            "**Quem fizer 7 vence.** Sete pontos é a partida padrão nas regras oficiais, e também é a duração de toda partida no GameLake.",
          ],
        },
        {
          type: "tip",
          text: "Quer experimentar agora? [Jogue Air Hockey grátis](/pt/jogos/air-hockey/) contra o Hops. No Fácil ele é lento e muitas vezes chega um pouco atrasado, o que faz dele um bom lugar para aprender.",
        },
      ],
    },
    {
      heading: "Regras oficiais do air hockey, em palavras simples",
      blocks: [
        {
          type: "p",
          text: "Os torneios nos Estados Unidos seguem as regras da US Air-Table Hockey Association (USAA). Você não precisa de todas para uma partida entre amigos, mas estas valem a pena conhecer:",
        },
        {
          type: "table",
          head: ["Regra", "O que quer dizer"],
          rows: [
            [
              "Partida até 7",
              "Quem fizer sete pontos primeiro vence a partida. Os confrontos costumam ser disputados em várias partidas.",
            ],
            [
              "Fique na sua metade",
              "O rebatedor pode passar um pouco da linha do meio, mas nunca atravessá-la por completo.",
            ],
            [
              "Regra dos sete segundos",
              "Quando o disco está do seu lado, você tem sete segundos para mandá-lo para o outro lado da linha do meio. Segurar por mais tempo é falta (a primeira vez no confronto é só uma advertência).",
            ],
            [
              "O que conta como gol",
              "O disco tem que cair dentro do gol. Um disco que bate e volta da boca do gol não conta.",
            ],
            [
              "Saque depois do gol",
              "Quem sofreu o gol recebe o disco para o próximo saque.",
            ],
            [
              "Nada de mão",
              "Tocar no disco com a mão, o braço ou o corpo é falta.",
            ],
            [
              "Nada de prender por cima",
              "Colocar o rebatedor em cima do disco para prendê-lo é falta.",
            ],
            [
              "Punição",
              "Uma falta normal dá o disco ao adversário. As graves (como impedir um gol com a mão) dão a ele um chute livre no seu gol.",
            ],
          ],
          caption: "Os pontos principais das regras da USAA para o air hockey.",
        },
        {
          type: "p",
          text: "O GameLake mantém o que importa numa tela: partida até 7, cada um na sua metade, gols que contam quando a pérola entra na boca do gol, e saque para quem sofreu o gol. Não há mão para tocar no disco nem relógio de chute, então você pode alinhar o chute com calma.",
        },
      ],
    },
    {
      heading: "Onde ficar: a linha de defesa",
      blocks: [
        {
          type: "p",
          text: "O primeiro hábito que ganha partidas é onde você espera. Imagine uma linha do **meio do seu gol** até o **disco** e fique nessa linha, um pouco à frente do gol. Assim qualquer chute reto tem que passar pelo seu rebatedor, e você só precisa deslizar um pouco para defender uma tabela.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [226, 686],
            hop: [104, 186],
            puck: [132, 252],
            guardLine: true,
            spots: [[226, 686]],
            maxWidth: 300,
          },
          alt: "O Hops vai bater na pérola no alto à esquerda. Uma linha tracejada vai do meio do seu gol até a pérola, e o seu rebatedor verde-limão está nessa linha, um pouco à frente do gol, dentro de um anel verde-limão.",
          caption:
            "Fique na linha que vai do meio do seu gol até o disco, um pouco à frente.",
        },
        {
          type: "p",
          text: "Ficar muito à frente deixa espaço para uma tabela passar por trás de você; ficar em cima da linha do gol não dá tempo para reagir. Ficar a uma ou duas larguras de rebatedor do gol é um bom começo.",
        },
      ],
    },
    {
      heading: "Como bater no disco",
      blocks: [
        {
          type: "p",
          text: "Uma batida funciona como uma colisão: o disco pega a velocidade do rebatedor. Encostar de leve no disco só o empurra; **bater atravessando o disco** faz ele voar. Isso vale numa mesa de verdade e na física do GameLake, em que o movimento do rebatedor vira o movimento da pérola. Bata forte o bastante e é um **chute potente**: a pérola brilha em âmbar, deixa um rastro e a velocidade aparece em km/h.",
        },
        {
          type: "ul",
          items: [
            "**Posicione-se atrás do disco**, do lado oposto a onde você quer mandá-lo, e então avance através dele na direção do alvo.",
            "**Bata com o meio do rebatedor** para um chute reto. Batidas de raspão mandam o disco em ângulo.",
            "**Faça um movimento de lado ao bater para fazer curva.** No jogo do GameLake, esse movimento dá efeito à pérola e ela faz uma curva no caminho; o efeito vai sumindo, e uma borda tira quase todo ele.",
            "**Não persiga o disco além da linha do meio.** Você nem pode segui-lo até lá; bata e deslize de volta para a sua linha de defesa.",
            "**Nunca empurre o disco na direção do seu próprio gol.** Se ele estiver atrás do rebatedor, dê a volta primeiro.",
          ],
        },
        {
          type: "tip",
          text: "Não sabe onde ficar nem para onde chutar? Ligue o **Me ensina** no jogo: o Hops marca o lugar do seu rebatedor e desenha o caminho da pérola para um bom chute, com uma frase explicando por quê. Partidas com ajuda são treino e não contam no seu histórico.",
        },
      ],
    },
    {
      heading: "Dois jogadores, partidas online e modo Festa",
      blocks: [
        {
          type: "p",
          text: "No GameLake você também pode jogar com um amigo na mesma tela. Escolha **2 jogadores**: no celular, um arrasta o rebatedor de baixo e o outro o de cima; no computador, o jogador 1 usa o mouse ou W A S D e o jogador 2 as setas. As regras são as mesmas, e quem fizer 7 primeiro vence.",
        },
        {
          type: "p",
          text: "Para jogar com alguém que não está do seu lado, escolha **Online**. A Partida rápida junta você com a próxima pessoa que estiver procurando, ou você pode convidar um amigo com o link ou o código de uma mesa privada. É em tempo real, um contra um, com as mesmas regras e também até 7.",
        },
        {
          type: "p",
          text: "Para algo mais maluco, experimente o modo **Festa** contra o Hops. Aparecem fichas brilhantes na mesa, e passar a pérola por uma dá um poder: **Duas pérolas** (uma segunda pérola por 12 segundos), **Gol gigante** (o gol do adversário fica maior por 10 segundos) ou **Escudo** (uma barreira no seu gol por 10 segundos que segura um chute). As partidas normais não têm poderes.",
        },
        {
          type: "tip",
          text: "Jogando no celular? Use a tela cheia para deixar a mesa maior. E quando alguém vence a partida, o gol da vitória passa de novo em câmera lenta; toque para pular.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantos pontos precisa para ganhar no air hockey?",
      "Sete. Nas regras oficiais, quem fizer sete pontos primeiro vence a partida, e as partidas do GameLake também vão até 7.",
    ],
    [
      "O que é a regra dos 7 segundos no air hockey?",
      "Quando o disco está do seu lado da linha do meio, você tem sete segundos para mandá-lo de volta para o outro lado. Segurar por mais tempo é falta e dá o disco ao adversário (a primeira vez no confronto é só uma advertência).",
    ],
    [
      "Quem saca depois de um gol no air hockey?",
      "Quem acabou de sofrer o gol. Essa pessoa recebe o disco do seu lado para o próximo saque.",
    ],
    [
      "Pode passar da linha do meio no air hockey?",
      "O rebatedor pode passar um pouco dela, mas nunca pode atravessar a linha do meio por completo. No jogo do GameLake, o seu rebatedor fica na sua metade.",
    ],
    [
      "É falta tocar no disco com a mão?",
      "Sim. Tocar no disco com qualquer parte do corpo é falta. Colocar o rebatedor em cima do disco para prendê-lo também é falta.",
    ],
    [
      "Dá para jogar air hockey online com um amigo?",
      "Sim. No [Air Hockey do GameLake](/pt/jogos/air-hockey/), escolha Online e depois Partida rápida para jogar com a próxima pessoa que estiver procurando, ou convide um amigo com o link de uma mesa privada. As partidas são em tempo real e vão até 7.",
    ],
  ],
  related: [
    "air-hockey-tips",
    "air-hockey-history",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
