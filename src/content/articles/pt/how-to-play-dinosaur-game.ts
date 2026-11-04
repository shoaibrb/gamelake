import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dinosaur-game",
  slug: "como-jogar-o-jogo-do-dinossauro",
  game: "dinorun",
  title: "Como jogar o jogo do dinossauro: pule, abaixe e corra",
  seoTitle: "Como jogar o jogo do dinossauro | GameLake",
  description:
    "Como funciona o jogo do dinossauro: toque para pular, segure para ir mais alto, deslize para baixo para abaixar. Obstáculos, pontos e se o jogo acaba.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "No jogo do dinossauro o dino corre sozinho e você só faz duas coisas: **pular** (tocar na tela ou apertar Espaço ou ↑) e **abaixar** (deslizar para baixo ou apertar ↓). Pule tudo o que está no chão, abaixe sob o que voa na altura da cabeça e continue enquanto o jogo acelera. Sua pontuação cresce a cada metro corrido, e a corrida termina quando você bate em alguma coisa.",
  sections: [
    {
      heading: "O objetivo: correr o mais longe possível",
      blocks: [
        {
          type: "p",
          text: "O jogo do dinossauro é um **jogo de corrida infinita**. Não há fases nem linha de chegada: a margem não para de chegar, e a única pergunta é até onde você vai. Na versão do GameLake, o [Jogo do Dinossauro](/pt/jogos/jogo-do-dinossauro/), um dino coral fofo corre pela margem de um lago, passando por juncos, pedras, troncos e libélulas. Ele é inspirado no famoso jogo do dinossauro sem internet que aparece nos navegadores quando a conexão cai, e funciona do mesmo jeito, então tudo o que está aqui vale lá também.",
        },
        {
          type: "p",
          text: "Sua **pontuação** é a distância corrida em metros, mais **10 pontos por frutinha** que você pega no caminho. O seu recorde em cada nível fica salvo no seu aparelho.",
        },
      ],
    },
    {
      heading: "Os controles",
      blocks: [
        {
          type: "table",
          head: ["Para…", "No celular ou tablet", "No teclado"],
          rows: [
            ["Começar a correr", "Toque na margem", "Espaço"],
            ["Pular", "Toque", "Espaço, ↑ ou W"],
            ["Pular mais alto", "Mantenha o dedo na tela", "Segure o Espaço"],
            ["Abaixar", "Deslize para baixo ou segure o botão ↓", "Segure ↓ ou S"],
            ["Descer rápido de um pulo", "Deslize para baixo no ar", "↓ no ar"],
            ["Pausar", "O botão de pausa", "P ou Esc"],
          ],
          caption: "Quem joga com mouse pode clicar na margem para pular.",
        },
        {
          type: "p",
          text: "É só isso: nada de correr para a esquerda ou para a direita, nada de ataques. O jogo inteiro é sobre o **tempo certo** desses dois movimentos.",
        },
      ],
    },
    {
      heading: "Pular: toque para pulos curtos, segure para os grandes",
      blocks: [
        {
          type: "p",
          text: "Um **toque** rápido dá um pulinho: o dino fica no ar um pouco mais de meio segundo e sobe cerca de uma vez e meia a própria altura. Isso basta para juncos, pedras e troncos curtos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [20, 330],
            obstacles: [{ kind: "reed", x: 120, n: 2, ring: "lime" }],
            jumps: [{ x: 40, v: 5.6 }],
            ghosts: [
              { x: 40, h: 0, pose: "run" },
              { x: 90, h: 67 },
              { x: 186, h: 62 },
            ],
            dino: { x: 135, h: 87, pose: "air" },
          },
          alt: "Uma vista de lado da margem. O dino pula um pouco antes de um grupo de dois juncos, segue um arco pontilhado por cima deles e pousa bem depois.",
          caption:
            "Um pulo com toque sobre dois juncos. A linha pontilhada é o caminho dos pés do dino, calculado com a física de pulo real do jogo.",
        },
        {
          type: "p",
          text: "**Segure** o pulo (mantenha o dedo na tela ou segure o Espaço) e o dino continua subindo por mais um instante: um pulo segurado vai cerca de uma vez e meia mais alto e fica no ar mais ou menos um terço a mais. Você precisa dele para os **troncos compridos** e, mais adiante na corrida, para **dois obstáculos bem próximos** que um só pulo tem que passar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [30, 360],
            obstacles: [{ kind: "log", x: 170, w: 92 }],
            jumps: [
              { x: 60, v: 5.6, color: "orange" },
              { x: 60, v: 5.6, hold: 14, color: "lime" },
            ],
            dino: { x: 60, h: 0, pose: "run" },
          },
          alt: "Dois arcos de pulo pontilhados saem do mesmo ponto antes de um tronco comprido. O arco laranja, mais baixo, cai na ponta do tronco; o arco verde-limão, mais alto, pousa depois dele.",
          caption:
            "Mesmo ponto de pulo, mesma velocidade: um toque (laranja) cai na ponta do tronco comprido, um pulo segurado (verde-limão) passa por ele.",
        },
        {
          type: "tip",
          text: "O momento importa mais que a altura. Pule **cedo demais** e você cai em cima do obstáculo; um pulo rápido ainda funciona até o instante em que você chega nele. Se você aperta pular logo antes de pousar de um pulo anterior, o dino pula de novo assim que os pés tocam o chão.",
        },
      ],
    },
    {
      heading: "Abaixar: só para libélulas na altura da cabeça",
      blocks: [
        {
          type: "p",
          text: "Depois do primeiro trecho de margem, as **libélulas** começam a passar voando, um pouco mais rápido que o chão. Elas voam em três alturas, e cada uma pede uma coisa diferente:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 140, y: 6, ring: "lime" }],
                jumps: [{ x: 70, v: 5.6 }],
                dino: { x: 70, h: 0, pose: "run" },
              },
              alt: "Uma libélula voando logo acima do chão, com um arco de pulo pontilhado por cima dela.",
              caption: "Baixa: pule por cima, como numa pedra.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 34, ring: "lime" }],
                dino: { x: 62, h: 0, pose: "duck" },
              },
              alt: "Um dino abaixado com uma libélula passando logo acima das costas dele.",
              caption: "Na altura da cabeça: abaixe.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 66 }],
                dino: { x: 62, h: 0, pose: "run" },
              },
              alt: "Um dino em pé com uma libélula voando bem acima da cabeça dele.",
              caption: "Alta: só continue correndo.",
            },
          ],
        },
        {
          type: "p",
          text: "Abaixar no ar também é útil: faz o dino **descer rápido**, então se você pulou cedo demais dá para voltar ao chão a tempo do próximo obstáculo.",
        },
      ],
    },
    {
      heading: "Tudo o que aparece na margem, e o que fazer",
      blocks: [
        {
          type: "table",
          head: ["Obstáculo", "Como é", "O que fazer"],
          rows: [
            ["Juncos", "De 1 a 3 taboas com a ponta marrom", "Toque para pular"],
            ["Pedra", "Uma pedra cinza pequena ou grande", "Toque para pular"],
            [
              "Tronco",
              "Um tronco caído comprido, às vezes com um cogumelo",
              "Segure nos compridos",
            ],
            [
              "Dois seguidos",
              "Uma pedrinha logo atrás de outro obstáculo",
              "Um pulo segurado passa os dois",
            ],
            ["Libélula baixa", "Voando logo acima do chão", "Pule"],
            ["Libélula na altura da cabeça", "Na mesma altura da cabeça do dino", "Abaixe"],
            ["Libélula alta", "Bem acima do dino", "Nada: passe por baixo"],
            [
              "Frutinhas",
              "Cachos azuis ou rosa, alguns flutuando no alto",
              "Corra ou pule até elas: 10 pontos cada",
            ],
          ],
        },
      ],
    },
    {
      heading: "Velocidade, noite e o jogo tem fim?",
      blocks: [
        {
          type: "p",
          text: "A corrida **acelera** o tempo todo até chegar à velocidade máxima, mais ou menos um minuto e meio depois no Médio. Mais rápido quer dizer menos tempo para reagir, mas também pulos mais longos, então o momento certo muda conforme você avança.",
        },
        {
          type: "p",
          text: "A cada **700 metros** cai a tarde e a margem fica noturna por um tempo, com estrelas, lua e cores mais escuras; depois o sol volta. Nada mais muda à noite, mas é um momento clássico para perder a concentração.",
        },
        {
          type: "p",
          text: "E não, o jogo **nunca acaba** sozinho: o percurso continua para sempre. Uma corrida só termina quando você bate em alguma coisa (no Fácil você tem três corações, então são três batidas).",
        },
      ],
    },
    {
      heading: "Modos, Me ensina e o Visual clássico",
      blocks: [
        {
          type: "ul",
          items: [
            "O **Fácil** começa mais devagar, dá 3 corações e segura as libélulas por mais tempo. Bom para crianças e para as primeiras corridas.",
            "O **Médio** e o **Difícil** terminam a corrida na primeira batida; o Difícil é mais rápido desde o começo, com mais libélulas e espaços mais apertados.",
            "O **Diário** é o mesmo percurso para todos os jogadores naquele dia, então dá para comparar distâncias com os amigos.",
            "A **Corrida** coloca você no mesmo percurso que outro jogador ao mesmo tempo. O dino fantasma dele corre ao seu lado, e vence quem for mais longe.",
            'No **Me ensina**, o sapo Hops marca o próximo obstáculo e avisa "pule" ou "abaixe" na hora certa, com o motivo. Corridas com ajuda não contam como recorde.',
            "O **Visual clássico** muda para pixels cinza no fundo branco, como o jogo sem internet dos navegadores, com as cores se invertendo à noite.",
          ],
        },
        {
          type: "p",
          text: "Pronto para bater o seu recorde? Leia as nossas [dicas para fazer recorde no jogo do dinossauro](/pt/guias/recorde-no-jogo-do-dinossauro/), ou simplesmente [jogue o Jogo do Dinossauro](/pt/jogos/jogo-do-dinossauro/) agora.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se joga o jogo do dinossauro?",
      "Toque na tela ou aperte Espaço para pular, e deslize para baixo ou aperte ↓ para abaixar. Pule tudo o que está no chão, abaixe sob as libélulas na altura da cabeça e corra o mais longe que puder.",
    ],
    [
      "Como pular mais alto no jogo do dinossauro?",
      "Segure o pulo em vez de só tocar: mantenha o dedo na tela ou segure o Espaço. Um pulo segurado vai cerca de uma vez e meia mais alto e fica mais tempo no ar.",
    ],
    [
      "O jogo do dinossauro tem fim?",
      "Não. É um jogo de corrida infinita: o percurso nunca acaba. Ele acelera até uma velocidade máxima, e a corrida termina quando você bate em alguma coisa.",
    ],
    [
      "Como abaixar no celular?",
      "Deslize para baixo no jogo, ou toque e segure o botão redondo ↓ no canto de baixo. Solte para ficar em pé de novo.",
    ],
    [
      "Dá para jogar o jogo do dinossauro sem a internet cair?",
      "Sim. O Jogo do Dinossauro do GameLake funciona do mesmo jeito em qualquer navegador, no celular ou no computador, quando você quiser. É grátis e não precisa de download nem de conta.",
    ],
  ],
  related: [
    "dinosaur-game-high-score-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
