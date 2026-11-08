import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "air-hockey-tips",
  slug: "como-ganhar-no-air-hockey",
  game: "airhockey",
  title: "Como ganhar no air hockey: dicas e estratégia",
  seoTitle: "Como ganhar no air hockey: dicas e estratégia | GameLake",
  description:
    "Dicas de air hockey que ganham partidas: defenda no lugar certo, controle o disco antes de chutar, mire no lado aberto e use tabelas para vencer o goleiro.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Para ganhar no air hockey, **defenda primeiro**: mantenha o rebatedor na linha entre o disco e o meio do seu gol, um pouco à frente. Depois **controle o disco antes de chutar** e mire no lado do gol que o adversário não está cobrindo, ou **faça uma tabela na borda lateral** quando ele fechar o meio. Chute e volte direto para a sua posição de defesa.",
  sections: [
    {
      heading: "1. Defenda do lugar certo",
      blocks: [
        {
          type: "p",
          text: "A maioria dos gols no air hockey entre amigos vem de um rebatedor fora de posição, não de um chute indefensável. Bons jogadores passam a maior parte da partida num lugar só: **na linha do meio do seu gol até o disco**, a uma ou duas larguras de rebatedor do gol. Dali um chute reto bate no seu rebatedor, e você só precisa deslizar um pouco para pegar uma tabela.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [276, 688],
            hop: [400, 214],
            puck: [372, 270],
            guardLine: true,
            spots: [[276, 688]],
            window: [160, 800],
            maxWidth: 320,
          },
          alt: "O Hops vai chutar pela direita. Uma linha tracejada vai do meio do seu gol até a pérola, e o seu rebatedor verde-limão espera nessa linha, um pouco à frente do gol.",
          caption:
            "Conforme o disco se move, deslize para continuar na linha entre ele e o meio do seu gol.",
        },
        {
          type: "ul",
          items: [
            "**Acompanhe o disco.** Quando ele for para a esquerda, deslize para a esquerda; a linha anda junto com ele.",
            "**Não fique em cima da linha do gol.** Muito recuado, você não tem tempo de reagir; muito à frente, uma tabela passa por trás de você.",
            "**Bloqueie, não bata, quando vier um chute rápido.** Um rebatedor parado no lugar certo defende mais chutes do que uma batida desesperada.",
          ],
        },
      ],
    },
    {
      heading: "2. Controle o disco, depois chute",
      blocks: [
        {
          type: "p",
          text: "Bater em todo disco no instante em que ele chega parece ativo, mas quase nunca faz gol. Um disco que volta rápido do seu rebatedor vai para onde o rebote mandar. Em vez disso, **deixe ele perder velocidade do seu lado**, posicione-se atrás dele e chute com um objetivo. Nas regras oficiais você tem sete segundos para mandá-lo de volta, o que é tempo de sobra.",
        },
        {
          type: "p",
          text: "Para se posicionar, leve o rebatedor para o lado do disco oposto a onde você quer mandá-lo e então bata atravessando o disco na direção do alvo. O disco pega a velocidade e a direção do rebatedor, então um movimento reto e rápido dá um chute reto e rápido.",
        },
      ],
    },
    {
      heading: "3. Mire no lado aberto do gol",
      blocks: [
        {
          type: "p",
          text: "O adversário não consegue cobrir o gol inteiro. Veja onde está o rebatedor dele e chute **pelo lado onde ele não está**. Um chute reto é o caminho mais rápido até o gol, então é a melhor escolha sempre que o caminho estiver livre.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [168, 640],
            hop: [318, 112],
            puck: [184, 570],
            shot: { aim: [205, 0], speed: 1300 },
            window: [0, 700],
            maxWidth: 320,
          },
          alt: "O Hops protege o lado direito do gol dele. Uma linha pontilhada verde-limão vai reto da pérola, do seu lado, até a parte esquerda do gol do Hops.",
          caption:
            "Traçado com a física do jogo: o Hops está à direita, então um chute reto para o lado esquerdo entra.",
        },
      ],
    },
    {
      heading: "4. Faça tabelas quando o meio estiver fechado",
      blocks: [
        {
          type: "p",
          text: "Quando o adversário fica bem na frente do gol, faça o disco bater numa **borda lateral**. Ele chega ao gol em ângulo e pelo lado, o que é muito mais difícil de defender do que um chute reto pelo meio.",
        },
        {
          type: "p",
          text: "O truque para mirar é este: imagine o gol **refletido do outro lado da borda**, como num espelho. Mire nesse gol de espelho e o disco bate na borda e entra no gol de verdade. (Numa mesa real a borda amortece um pouco o rebote, então mire um pouquinho além do meio do gol de espelho.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [232, 640],
            hop: [250, 116],
            puck: [250, 560],
            shot: { aim: [706, 0], speed: 1300 },
            mirror: "right",
            window: [-30, 700],
            maxWidth: 420,
          },
          alt: "O Hops fecha o meio do gol dele. Uma linha tracejada creme vai da pérola até uma cópia do gol desenhada além da borda direita. O caminho pontilhado verde-limão da pérola bate na borda direita no meio da mesa e entra no gol de verdade do Hops, passando pelo rebatedor rosa dele.",
          caption:
            "Mire na imagem refletida do gol além da borda: o rebote leva o disco ao gol de verdade (traçado com a física do jogo).",
        },
        {
          type: "tip",
          text: "Tabelas são mais lentas que chutes retos porque o disco percorre um caminho maior, então um bom goleiro consegue lê-las. Misture os dois: algumas tabelas puxam o adversário para o lado, e aí o chute reto fica aberto.",
        },
      ],
    },
    {
      heading: "5. Faça o disco fazer curva com efeito",
      blocks: [
        {
          type: "p",
          text: "Numa mesa de verdade, um disco com efeito quase não faz curva, mas no [Air Hockey do GameLake](/pt/jogos/air-hockey/) o efeito é uma arma. **Faça um movimento de lado ao bater** e esse movimento faz a pérola girar, e ela faz uma curva no caminho. Um chute que sai na direção do rebatedor do adversário pode contorná-lo e entrar no gol.",
        },
        {
          type: "ul",
          items: [
            "**Chute de mais perto.** O efeito vai sumindo enquanto a pérola anda, então a curva é mais forte logo depois da batida.",
            "**As bordas tiram o efeito.** Uma tabela rebate reta; depois da borda, a pérola não mantém a curva.",
            "**Varra de lado, não só para a frente.** Quanto mais lateral for o movimento do rebatedor na hora da batida, mais efeito você consegue.",
            "**Misture.** Um goleiro que viu dois chutes retos se inclina para o lado errado quando o terceiro faz curva.",
          ],
        },
      ],
    },
    {
      heading: "6. Guarde os chutes potentes para um canto livre",
      blocks: [
        {
          type: "p",
          text: "Bata na pérola com muita força e ela vira um **chute potente**: brilha em âmbar, deixa um rastro e a velocidade aparece em km/h, enquanto o medidor na borda direita mostra a força da batida. Chutes potentes são muito difíceis de defender, mas têm um porém: se um bater no rebatedor do adversário, volta para você na mesma velocidade.",
        },
        {
          type: "ul",
          items: [
            "**Chute forte quando o caminho estiver livre**, no lado do gol que o adversário não cobre.",
            "**Chute com controle quando ele estiver na frente.** Uma tabela ou uma curva mais suave é melhor que um foguete no rebatedor dele.",
            "**Volte depois de uma batida forte.** Quanto mais rápido o chute, mais rápido qualquer rebote chega ao seu gol.",
          ],
        },
        {
          type: "tip",
          text: "Para aprender quanta força é preciso, olhe o medidor de velocidade na borda direita quando bater: quando ele quase enche, a pérola acende como chute potente.",
        },
      ],
    },
    {
      heading: "7. Não se exponha demais",
      blocks: [
        {
          type: "p",
          text: "Depois que você chuta, o disco pode voltar direto. O jeito mais comum de sofrer gol é seguir o próprio chute mesa acima e deixar o gol vazio. **Chute e deslize direto de volta** para a sua posição de defesa antes que o disco volte.",
        },
        {
          type: "p",
          text: "E nunca empurre o disco pela frente na direção do seu próprio gol. Se ele passar para trás do rebatedor, dê a volta primeiro. Muitos gols contra acontecem quando o jogador tenta puxar um disco que está entre ele e o próprio gol.",
        },
      ],
    },
    {
      heading: "8. Treine contra o Hops",
      blocks: [
        {
          type: "p",
          text: "O [Air Hockey do GameLake](/pt/jogos/air-hockey/) é um bom lugar para treinar esses hábitos. O Hops joga de um jeito diferente em cada nível:",
        },
        {
          type: "table",
          head: ["Nível", "Como o Hops joga", "O que vence ele"],
          rows: [
            [
              "Fácil",
              "Lento, um pouco atrasado e não consegue ler tabelas",
              "Chutes firmes no lado aberto; qualquer tabela",
            ],
            [
              "Médio",
              "Mais rápido, lê um rebote, mira melhor",
              "Chutes controlados e tabelas bem miradas",
            ],
            [
              "Difícil",
              "Rápido, lê tabelas e também faz as dele",
              "Boa defesa primeiro, depois misturar chutes retos e tabelas",
            ],
          ],
          caption:
            "Como o Hops joga em cada nível do Air Hockey do GameLake.",
        },
        {
          type: "p",
          text: "Ligue o **Me ensina** e o Hops mostra, enquanto você joga, onde ficar e qual chute dar, reto ou tabelando, com uma linha pontilhada para a pérola e uma frase explicando por quê. O jogo fica um pouco mais lento enquanto ele ensina, e as partidas com ajuda são treino, então não contam no seu histórico.",
        },
        {
          type: "p",
          text: "Quando quiser outro desafio, experimente o modo **Festa**, em que as fichas de poderes na mesa dão uma segunda pérola, um gol maior para mirar ou um escudo para o seu, ou escolha **Online** para jogar contra outra pessoa em tempo real.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia no air hockey?",
      "Defenda primeiro e chute com controle. Mantenha o rebatedor na linha entre o disco e o meio do seu gol, deixe o disco perder velocidade do seu lado e então chute no lado do gol que o adversário não está cobrindo, ou faça uma tabela na borda.",
    ],
    [
      "Como fazer uma tabela no air hockey?",
      "Chute o disco contra uma borda lateral para que ele rebata para dentro do gol. Para mirar, imagine o gol refletido do outro lado da borda e mire nesse reflexo; o rebote leva o disco ao gol de verdade.",
    ],
    [
      "Onde devo deixar o rebatedor para defender?",
      "Na linha do meio do seu gol até o disco, um pouco à frente do gol. Acompanhe o disco para continuar nessa linha.",
    ],
    [
      "Como chutar o disco mais forte?",
      "Bata atravessando o disco. Ele pega a velocidade do rebatedor, então um movimento rápido e reto pelo meio do disco dá um chute forte, enquanto um toque leve só o empurra.",
    ],
    [
      "Por que eu vivo fazendo gol contra?",
      "Geralmente porque o disco passou para trás do rebatedor e você o empurrou pela frente. Quando o disco estiver entre você e o seu gol, dê a volta nele antes de bater.",
    ],
    [
      "Como fazer o disco fazer curva no air hockey?",
      "Mova o rebatedor de lado enquanto bate. No jogo do GameLake isso dá efeito à pérola e ela faz uma curva no caminho. O efeito some com a distância e uma borda tira quase todo ele, então as curvas funcionam melhor de perto.",
    ],
    [
      "O que é um chute potente?",
      "Uma batida perto da velocidade máxima. A pérola brilha em âmbar, deixa um rastro e mostra a velocidade em km/h. É muito difícil de defender, mas rebate na mesma velocidade se bater num rebatedor, então guarde para um canto livre.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-history",
    "brick-breaker-tips",
    "mini-golf-tips",
  ],
};

export default article;
