import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "chinese-checkers-strategy",
  slug: "estrategia-damas-chinesas",
  game: "chinesecheckers",
  title: "Estratégia nas damas chinesas: 7 dicas para vencer",
  seoTitle: "Estratégia nas damas chinesas: 7 dicas | GameLake",
  description:
    "Vença mais nas damas chinesas: monte escadas para longas sequências de pulos, ande em grupo, não deixe bolinhas para trás e encha a chegada pela ponta.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "A ideia que vence nas damas chinesas é a **escada**: bolinhas em fila com um buraco entre cada uma deixam você **encadear pulos longos** pelo tabuleiro numa só jogada. Mova suas bolinhas **em grupo** para que elas continuem formando escadas umas para as outras, não deixe nenhuma **bolinha para trás**, use as **bolinhas dos rivais como trampolim** e encha seu triângulo de chegada **a partir da ponta do fundo**, para que as últimas bolinhas tenham espaço.",
  sections: [
    {
      heading: "1. Monte escadas",
      blocks: [
        {
          type: "p",
          text: "Uma escada é uma fila de bolinhas com **um buraco vazio entre cada uma**. Uma bolinha numa ponta pode pular por cima de cada degrau, um depois do outro, avançando duas fileiras por pulo. Uma escada de quatro degraus leva uma bolinha oito fileiras adiante numa jogada; um passo, só uma.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [{ camp: 3, color: 1 }],
            marbles: ["-2,5:0", "-2,4:0", "-2,2:0", "-2,0:0", "-2,-2:0", "-4,5:0", "-3,5:0", "-1,5:0", "-4,6:0", "-3,6:0"],
            path: ["-2,5", "-2,3", "-2,1", "-2,-1", "-2,-3"],
          },
          alt: "O tabuleiro em estrela. Bolinhas vermelhas em linha reta pelo meio, com um buraco entre cada uma. Uma bolinha vermelha de baixo pula por cima de todas, quatro pulos; uma linha tracejada termina num anel verde-limão perto do topo.",
          caption: "Quatro degraus, quatro pulos: uma bolinha atravessa quase todo o tabuleiro numa só jogada.",
        },
      ],
    },
    {
      heading: "2. Ande em grupo",
      blocks: [
        {
          type: "p",
          text: "Bolinhas que viajam juntas continuam formando escadas umas para as outras. Um bom ritmo é pular com a bolinha **de trás** por cima das outras e depois usá-la como degrau para a próxima. Uma bolinha sozinha lá na frente não tem ninguém por cima de quem pular.",
        },
      ],
    },
    {
      heading: "3. Não deixe bolinhas para trás",
      blocks: [
        {
          type: "p",
          text: "O jeito mais comum de perder uma partida apertada: nove bolinhas na chegada e uma presa lá atrás, avançando um passo por vez sem nada para pular. Traga suas últimas bolinhas cedo, enquanto as outras ainda podem ajudar.",
        },
      ],
    },
    {
      heading: "4. Use as bolinhas dos outros",
      blocks: [
        {
          type: "p",
          text: "Dá para pular por cima de qualquer cor. Rivais que vão no sentido contrário costumam deixar degraus perfeitos no meio do tabuleiro. Antes de cada jogada, procure sequências que usem as bolinhas deles também.",
        },
      ],
    },
    {
      heading: "5. Não monte escadas para o adversário",
      blocks: [
        {
          type: "p",
          text: "Seus degraus servem para todo mundo. Numa partida a dois, uma escada deixada no sentido errado pode lançar o seu rival tabuleiro abaixo. Se uma jogada ajuda você um pouco e ele muito, escolha outra.",
        },
      ],
    },
    {
      heading: "6. Saia do seu triângulo de saída",
      blocks: [
        {
          type: "p",
          text: "Pela regra moderna, uma chegada conta como cheia quando todos os buracos estão ocupados e pelo menos uma bolinha é do dono. Então as bolinhas que você deixa em casa podem **ajudar um rival a terminar** no seu triângulo. Esvazie sua saída cedo.",
        },
      ],
    },
    {
      heading: "7. Encha a chegada pela ponta",
      blocks: [
        {
          type: "p",
          text: "Mande suas primeiras bolinhas para a **ponta do fundo** do triângulo de chegada. Se você encher primeiro a fileira da frente, as de trás precisam se espremer para passar, e os últimos movimentos viram passos lentos.",
        },
        {
          type: "p",
          text: "Experimente tudo isso contra o Hops nas [damas chinesas do GameLake](/pt/jogos/damas-chinesas/). **Me ensina** mostra uma boa jogada e quantas fileiras ela avança. Ainda está começando? Veja primeiro [como jogar damas chinesas](/pt/guias/como-jogar-damas-chinesas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia nas damas chinesas?",
      "Montar escadas (bolinhas em fila com um buraco entre elas) para longas sequências de pulos, andar em grupo e não deixar nenhuma bolinha muito para trás.",
    ],
    [
      "Como avançar mais rápido nas damas chinesas?",
      "Com sequências de pulos. Cada pulo avança duas fileiras, e uma sequência pode ter muitos pulos numa só jogada.",
    ],
    [
      "Vale a pena bloquear os outros jogadores nas damas chinesas?",
      "Raramente. Pela regra moderna, bolinhas deixadas na chegada de um rival não o impedem de vencer, e bolinhas puladas nunca são capturadas.",
    ],
    [
      "Como encher rápido o triângulo de chegada?",
      "Coloque suas primeiras bolinhas na ponta do fundo, para que as próximas possam pular direto para os buracos que sobram.",
    ],
  ],
  related: ["how-to-play-chinese-checkers", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
