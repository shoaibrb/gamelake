import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ping-pong-tips",
  slug: "dicas-de-ping-pong",
  game: "tabletennis",
  title: "Dicas de ping pong: como ganhar mais pontos",
  seoTitle: "Dicas de ping pong: ângulo, efeito e como vencer | GameLake",
  description:
    "Dicas de ping pong que ganham pontos: o meio seguro da raquete, a borda para fechar, topspin e backspin, a cortada e como vencer cada rival da Turnê.",
  published: "2026-11-01",
  updated: "2026-11-13",
  answer:
    "O jeito mais rápido de ganhar mais pontos no ping pong é **manter a bola na mesa primeiro e buscar o ponto depois**. Use o meio da raquete para devoluções seguras e a borda só quando quiser mandar a bola aberta, mire no lado que o adversário não está cobrindo e volte para o centro depois de cada batida. Misture **topspin e backspin**, e guarde a cortada para uma bola em que você esteja bem posicionado.",
  sections: [
    {
      heading: "1. Jogue com o meio e use a borda de propósito",
      blocks: [
        {
          type: "p",
          text: "No [jogo de tênis de mesa do GameLake](/pt/jogos/tenis-de-mesa/) faz diferença onde a bola pega na raquete. O meio é uma devolução segura que cai tranquila na mesa. A borda manda a bola aberta, que é como se ganham pontos, mas também é assim que ela sai da mesa. Use o meio quando estiver esticado ou sob pressão, e a borda quando estiver bem posicionado.",
        },
        {
          type: "p",
          text: "Só quer trocas rápidas, sem regras para aprender? Jogue [Ping Pong](/pt/jogos/jogo-de-ping-pong/), nosso jogo arcade: deslize a raquete, abra o ângulo com a borda e jogue contra o Hops, com um amigo no mesmo aparelho ou com alguém online.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            you: { x: 10 },
            rival: -45,
            shots: [{ u: 0.75, color: "lime" }],
            maxWidth: 360,
          },
          alt: "A visão 3D do jogo: sua raquete um pouco à direita do centro e a do adversário bem à esquerda. Um tiro pontilhado verde-limão sai da parte direita da sua raquete e cai fundo no canto direito do lado adversário, longe dele, com um anel onde quica.",
          caption:
            "Traçado com a física do jogo: uma bola que sai da parte direita da raquete vai aberta e funda, longe de um adversário que está à esquerda.",
        },
        {
          type: "p",
          text: "Para usar a borda de propósito, chegue cedo na bola e fique um pouco de lado, para que ela pegue na parte da raquete que você escolher. Correr atrás da bola no último instante faz você bater com a parte da raquete que estiver ali.",
        },
      ],
    },
    {
      heading: "2. Mire longe do adversário",
      blocks: [
        {
          type: "p",
          text: "Olhe para a outra raquete antes de bater. Se ela estiver à esquerda, mande a bola para a direita, e vice-versa. Assim o adversário precisa atravessar a mesa inteira, e quanto mais rápido o rali, menos tempo ele tem para isso.",
        },
        {
          type: "p",
          text: "Na Turnê, quem mais testa isso é Hoot, a coruja: ela devolve tudo, então tenha paciência e mude a bola de lado até abrir um espaço.",
        },
      ],
    },
    {
      heading: "3. Leia o quique",
      blocks: [
        {
          type: "p",
          text: "A bola tem altura e quica do seu lado antes de você bater, então não corra atrás de onde ela está agora: veja onde ela vai quicar e por onde vai subir até a sua raquete. Dois quiques do seu lado perdem o ponto, então se mexa cedo em vez de esperar. Você também não precisa esperar lá no fundo: avance e pegue a bola cedo, logo depois do quique, para dar menos tempo ao adversário. O topspin chega rápido e fundo; o backspin para curto.",
        },
        {
          type: "tip",
          text: "Ligue o **Me ensina** e o Hops mostra onde a bola vai quicar e um anel brilhante onde pôr a raquete. Depois de alguns ralis você começa a ler o quique sozinho.",
        },
      ],
    },
    {
      heading: "4. Use efeito: topspin, backspin e lateral",
      blocks: [
        {
          type: "p",
          text: "No tênis de mesa de verdade, raspar a bola faz ela girar, e o giro muda como ela voa e quica. No jogo, o efeito vem do movimento: empurre a raquete para a frente contra a bola ao bater (deslize para cima, segure ↑ ou suba o mouse) para **topspin**: a bola vai mais rápida, baixa e funda. Puxe para trás ao bater (↓) para **backspin**: mais lenta, com arco mais alto, e cai mais curta. Mexer a raquete de lado ao bater dá **efeito lateral**, que faz a bola fazer curva.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            view: "side",
            shots: [
              { u: 0, top: 1, color: "pink", label: "Topspin" },
              { u: 0, top: 0, color: "cyan", label: "Reto" },
              { u: 0, top: -1, color: "lime", label: "Backspin" },
            ],
            maxWidth: 440,
          },
          alt: "A mesa vista de lado, com a rede no meio. Três tiros saem da sua raquete, à esquerda: o topspin (rosa) voa mais baixo e cai mais fundo, o chapado (ciano) fica no meio e o backspin (verde-limão) faz o arco mais alto e cai mais curto, logo depois da rede.",
          caption:
            "Traçado com a física do jogo: o topspin passa baixo e cai fundo; o backspin sobe mais e para curto.",
        },
        {
          type: "ul",
          items: [
            "Misture: um topspin fundo seguido de um backspin curto faz o adversário ir para a frente e para trás, além dos lados.",
            "O efeito lateral funciona melhor numa bola que parece reta: o adversário vai para onde ela aponta, e ela foge.",
            "Contra Pinch, o caranguejo, que curva todas as bolas, não fique na linha reta da bola: veja para onde ela entorta e pegue-a lá.",
          ],
        },
      ],
    },
    {
      heading: "5. Volte para o meio",
      blocks: [
        {
          type: "p",
          text: "Depois de cada batida, leve a raquete de volta ao centro do seu lado. Do meio você alcança uma bola mandada para qualquer lado; de um canto, uma única bola aberta já ganha de você. No celular, deslize o polegar na faixa embaixo da mesa, assim ele nunca tapa a bola.",
        },
      ],
    },
    {
      heading: "6. Conheça o seu rival",
      blocks: [
        {
          type: "p",
          text: "Cada rival da Turnê tem um estilo, e os rivais melhoram conforme você sobe. Reconheça o estilo e você sabe o que fazer:",
        },
        {
          type: "table",
          head: ["Rival", "Estilo", "O que fazer"],
          rows: [
            ["Pip, o pinguim", "Um pouco de tudo", "Aqueça: treine devoluções seguras e efeito."],
            ["Pinch, o caranguejo", "Curva todas as bolas", "Veja para onde a bola entorta, não a linha reta."],
            ["Hoot, a coruja", "Devolve tudo", "Tenha paciência e jogue aberto."],
            ["Zap, o sapo", "Corta as bolas altas", "Mantenha suas bolas baixas."],
            ["Dash, a raposa (mais adiante)", "Deixadas curtas", "Fique esperto com bolas que caem perto da rede."],
            ["DJ Octo (a cada 5 partidas)", "O chefe, melhor de 3 sets", "Dose o ritmo: perder um set não é perder a partida."],
          ],
        },
      ],
    },
    {
      heading: "7. Encha o medidor e dê a cortada",
      blocks: [
        {
          type: "p",
          text: "Cada devolução que você faz num rali enche o seu medidor de força. Quando estiver cheio, toque em **CORTADA** (ou aperte S) e a próxima batida será uma cortada rápida e funda, muito difícil de devolver. Não desperdice: mantenha o rali, escolha uma bola em que esteja bem posicionado e mande longe do adversário.",
        },
        {
          type: "p",
          text: "Cada vitória na Turnê vale de 1 a 3 estrelas: 3 se o rival fizer em média 3 pontos ou menos por set, 2 se fizer 6 ou menos. O mapa da Turnê deixa você jogar de novo qualquer partida que já alcançou para conquistá-las. Para as regras e a pontuação, veja [como jogar ping pong](/pt/guias/regras-do-ping-pong/).",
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
      "Como melhorar rápido no ping pong?",
      "Mantenha a bola na mesa com o meio da raquete, mire longe do adversário, volte para o meio depois de cada batida e comece a misturar topspin e backspin. Treinar contra o Hops no Fácil ou no Médio cria esses hábitos rapidinho.",
    ],
    [
      "Como dar efeito na bola de ping pong?",
      "No tênis de mesa de verdade você raspa a bola com a raquete em vez de bater chapado. No jogo do GameLake o efeito vem do movimento: você empurra a raquete para a frente contra a bola para topspin, puxa para trás para backspin e mexe a raquete de lado para o efeito lateral, que faz a bola fazer curva.",
    ],
    [
      "Como ganhar 3 estrelas na Turnê?",
      "Vença com o rival fazendo em média 3 pontos ou menos por set. Segurá-lo em 6 ou menos vale 2 estrelas, e qualquer vitória vale pelo menos 1. Você pode jogar de novo qualquer partida que já alcançou pelo mapa da Turnê.",
    ],
    [
      "O que é o medidor de cortada?",
      "Um medidor de força que enche com suas devoluções num rali. Quando está cheio, toque em CORTADA (ou aperte S) e a próxima batida é uma cortada rápida e funda, muito difícil de devolver.",
    ],
    [
      "Partidas com ajuda contam?",
      "Não. Com o Me ensina ligado, o Hops mostra onde a bola vai quicar e onde pôr a raquete, então essas partidas são treino e não entram no ranking.",
    ],
  ],
  related: [
    "how-to-play-ping-pong",
    "ping-pong-vs-table-tennis",
    "brick-breaker-tips",
    "asteroid-game-tips",
  ],
};

export default article;
