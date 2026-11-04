import { LUDO_FOUR, LUDO_SAFE } from "../en/play-ludo-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-ludo-online-with-friends",
  slug: "ludo-online-com-amigos",
  game: "ludo",
  title: "Como jogar Ludo online com amigos (2 a 4 jogadores)",
  seoTitle: "Como jogar Ludo online com amigos | GameLake",
  description:
    "Jogue Ludo online com 2 a 4 amigos: mande um link no WhatsApp, comece quando quiser e deixe o Hops ocupar os lugares vazios. Grátis, sem app e sem cadastro.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jogar Ludo online com amigos, abra o [Ludo](/pt/jogos/ludo/) no GameLake, toque em **Online**, escolha **Jogar com um amigo**, escolha **2, 3 ou 4 jogadores** e mande o mesmo link para todo mundo. A partida começa quando todos os lugares estiverem ocupados, ou toque em **Começar já com o Hops** e o sapo Hops joga nos lugares vazios. É grátis, roda no navegador do celular ou do computador e ninguém precisa baixar aplicativo nem criar conta.",
  sections: [
    {
      heading: "Monte uma partida com os amigos",
      blocks: [
        {
          type: "ol",
          items: [
            "Abra o [Ludo](/pt/jogos/ludo/) e toque em **Online**, ao lado de Fácil, Médio, Difícil e Amigos.",
            "Escolha **Jogar com um amigo** e depois quantos vão jogar: **2, 3 ou 4 jogadores**.",
            "Toque em **Compartilhar** para mandar o link no grupo do WhatsApp da família ou da turma, ou em **Copiar link**. A prévia aparece mais ou menos assim: \"Ripple318 convidou você para jogar Ludo\".",
            "Cada amigo que toca no link senta no próximo lugar livre. A tela mostra quantos já chegaram, por exemplo \"2 de 4 na mesa\".",
            "Quando todos os lugares estão ocupados, a partida começa sozinha. Se alguém não puder vir, quem criou a mesa toca em **Começar já com o Hops** (depois que pelo menos um amigo entrar) e o Hops joga nos lugares vazios.",
          ],
        },
        {
          type: "diagram",
          diagram: LUDO_FOUR,
          alt: "Um tabuleiro de Ludo com quatro lagoas coloridas nos cantos, cada uma com quatro peças: rosa embaixo à esquerda, verde-limão em cima à esquerda, amarela em cima à direita e azul embaixo à direita.",
          caption: "Até quatro jogadores numa mesa online, uma cor para cada um.",
        },
        {
          type: "tip",
          text: "Estão todos na mesma sala? Escolha **Amigos** em vez de Online e passem um celular de mão em mão, de 2 a 4 jogadores na mesma tela.",
        },
      ],
    },
    {
      heading: "Como funciona o Ludo online",
      blocks: [
        {
          type: "p",
          text: "As regras são as clássicas que você já conhece do tabuleiro: é preciso tirar **6** para sair da base, o 6 dá direito a jogar de novo, mas **três 6 seguidos** fazem você perder a vez, parar em cima de um rival manda a peça dele de volta, estrelas e casas de saída são seguras, e é preciso o **número exato** para chegar em casa. Online, o dado é jogado no servidor do GameLake, então ninguém consegue trapacear no dado.",
        },
        {
          type: "table",
          head: ["", "Ludo online"],
          rows: [
            ["Jogadores", "2, 3 ou 4 (o Hops pode ocupar os lugares vazios)"],
            ["Tempo por vez", "20 segundos"],
            ["Se o tempo acabar", "Com 3 ou 4 jogadores, o Hops joga por você. Com 2, você perde a partida"],
            ["Se alguém sair", "Numa partida de 3 ou 4, o Hops assume as peças dele"],
            ["Se cair a conexão", "30 segundos para voltar"],
            ["Quem começa", "Muda a cada partida"],
          ],
          caption: "A mesa online mantém o jogo andando, ninguém fica esperando quem foi tomar água.",
        },
        {
          type: "diagram",
          diagram: LUDO_SAFE,
          alt: "O tabuleiro de Ludo com oito casas marcadas em verde-limão: as quatro casas de saída coloridas e as quatro estrelas. Uma peça rosa e uma amarela dividem a mesma estrela.",
          caption: "Casas seguras (marcadas): quatro casas de saída e quatro estrelas. Ali ninguém é capturado.",
        },
      ],
    },
    {
      heading: "Partida rápida: jogue com alguém novo",
      blocks: [
        {
          type: "p",
          text: "Quer jogar agora? A **Partida rápida** junta você com a próxima pessoa que estiver procurando uma partida de Ludo, para um jogo de dois. Se ninguém aparecer em **20 segundos**, o Hops senta no lugar. As vitórias contra pessoas de verdade entram na aba **Online** do ranking, embaixo do jogo.",
        },
      ],
    },
    {
      heading: "Dicas para ganhar dos amigos",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tire peças da base cedo.** Mais peças na pista são mais opções para cada número do dado.",
            "**Não pare de uma a seis casas na frente de um rival.** É exatamente ali que qualquer número pega você.",
            "**Use as estrelas.** Uma peça numa estrela ou casa de saída não pode ser capturada.",
            "**Capture a peça que andou mais.** Mandá-la de volta é o que mais atrasa o seu amigo.",
            "**Fique de olho no relógio de 20 segundos.** Numa mesa maior, o Hops joga por você quando o tempo acaba; numa partida de dois, perder a vez no relógio perde o jogo.",
          ],
        },
        {
          type: "p",
          text: "As regras completas estão em [como jogar Ludo](/pt/guias/como-jogar-ludo/), e [como ganhar no Ludo](/pt/guias/como-ganhar-no-ludo/) explica quando correr, quando esperar e quando caçar.",
        },
      ],
    },
    {
      heading: "Grátis, sem app e sem cadastro",
      blocks: [
        {
          type: "p",
          text: "O Ludo do GameLake roda no navegador: não tem aplicativo para instalar e nada para pagar. Na primeira vez que você joga, ganha um nome de convidado como Ripple318 automaticamente. Não há chat aberto, só seis emojis amigáveis como \"👋 Oi!\" e \"🤝 Boa partida!\", o que deixa o jogo tranquilo para famílias e crianças. Se quiser, dá para criar uma conta depois para guardar seu progresso em outro aparelho.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dá para jogar Ludo online com amigos de graça?",
      "Sim. Abra o Ludo no GameLake, escolha Online, depois Jogar com um amigo, escolha 2, 3 ou 4 jogadores e mande o link. É grátis e não precisa baixar nada.",
    ],
    [
      "Quantas pessoas podem jogar Ludo online?",
      "De duas a quatro. Se entrarem menos amigos do que você escolheu, quem criou a mesa pode tocar em Começar já com o Hops e o Hops joga nos lugares vazios.",
    ],
    [
      "Meus amigos precisam criar conta?",
      "Não. Cada um recebe um nome de convidado automaticamente. A conta é opcional, só para guardar o progresso em outro aparelho.",
    ],
    [
      "O que acontece se alguém sair no meio da partida?",
      "Numa partida de três ou quatro, o Hops assume as peças de quem saiu e o jogo continua. Numa partida de dois, quem ficou vence.",
    ],
    [
      "Dá para jogar Ludo num celular só?",
      "Sim. Escolha Amigos em vez de Online e passem o celular de mão em mão, de 2 a 4 jogadores na mesma tela.",
    ],
  ],
  related: ["how-to-play-ludo", "ludo-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
