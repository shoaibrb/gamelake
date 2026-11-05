import type { TranslatedArticle } from "../types";

const BOARD = [
  "ESPADA", "CARACOL", "KIWI", "SAPATO",
  "COCO", "PALHAÇO", "GLOBO", "MANGA",
  "OVO", "CEREJA", "LUA", "PRATO",
  "LIMÃO", "TARTARUGA", "JABUTICABA", "MARTELO",
];

const article: TranslatedArticle = {
  source: "how-to-play-word-groups",
  slug: "como-jogar-agrupar-palavras",
  game: "groups",
  title: "Como jogar Agrupar Palavras: regras do jogo de conexões",
  seoTitle: "Como jogar Agrupar Palavras: regras | GameLake",
  description:
    "Como jogar um jogo de conexões de palavras: 16 palavras, quatro grupos escondidos e quatro erros. Regras, cores e um exemplo resolvido.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Num jogo de agrupar palavras você tem **16 palavras que escondem quatro grupos de quatro**. Escolha quatro palavras que você acha que têm algo em comum e confira: se acertar, elas se juntam num grupo colorido; se errar, você perde um dos seus **quatro erros**. Ache os quatro grupos antes de os erros acabarem para vencer. Algumas palavras parecem caber em mais de um grupo, e o truque é descobrir a qual delas pertencem de verdade.",
  sections: [
    {
      heading: "O tabuleiro",
      blocks: [
        {
          type: "p",
          text: "Cada partida começa com dezesseis palavras numa grade 4 × 4, em ordem aleatória. No meio delas se escondem exatamente **quatro grupos de quatro**. Um grupo pode ser uma categoria simples (frutas), uma descrição (têm casca dura), uma palavra que completa uma expressão (PEIXE-___) ou um jogo de palavras (palavras que escondem um animal). O jogo ficou famoso com o Connections do New York Times; o [Agrupar Palavras](/pt/jogos/agrupar-palavras/) do GameLake é a nossa própria versão, com tabuleiros escritos em seis idiomas.",
        },
        {
          type: "diagram",
          diagram: { kind: "groups", words: BOARD, mistakes: 0 },
          alt: "Um tabuleiro de 4 por 4 fichas de palavras: ESPADA, CARACOL, KIWI, SAPATO, COCO, PALHAÇO, GLOBO, MANGA, OVO, CEREJA, LUA, PRATO, LIMÃO, TARTARUGA, JABUTICABA, MARTELO. Embaixo, quatro vitórias-régias verdes: restam quatro erros.",
          caption: "Dezesseis palavras, quatro grupos. As vitórias-régias embaixo são os seus quatro erros.",
        },
      ],
    },
    {
      heading: "Como se joga",
      blocks: [
        {
          type: "ol",
          items: [
            "Passe os olhos pelas dezesseis palavras e procure quatro que pareçam ter algo em comum.",
            "**Toque nas quatro palavras** e depois em **Conferir**.",
            "Se as quatro combinarem, elas viram uma **barra colorida** com o nome do grupo e saem do tabuleiro.",
            "Se não, você perde um dos seus **quatro erros**. Quando três das quatro palavras estavam certas, o jogo avisa: **Falta uma!**",
            "Continue até achar os quatro grupos (você vence) ou gastar os erros (a rodada acaba e as respostas aparecem).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["CARACOL", "KIWI", "SAPATO", "COCO", "GLOBO", "MANGA", "OVO", "CEREJA", "PRATO", "LIMÃO", "TARTARUGA", "JABUTICABA"],
            solved: [{ name: "PEIXE-___", level: 3, words: ["ESPADA", "PALHAÇO", "LUA", "MARTELO"] }],
            picked: ["KIWI", "MANGA", "CEREJA", "LIMÃO"],
            mistakes: 0,
          },
          alt: "O tabuleiro depois de achar um grupo: uma barra laranja PEIXE-___ com ESPADA, PALHAÇO, LUA, MARTELO. Embaixo sobram doze palavras, com KIWI, MANGA, CEREJA e LIMÃO marcadas em verde-limão.",
          caption: "PEIXE-ESPADA, PEIXE-PALHAÇO, PEIXE-LUA, PEIXE-MARTELO: achado. Agora há quatro frutas marcadas, mas COCO e JABUTICABA também são frutas…",
        },
      ],
    },
    {
      heading: "As quatro cores",
      blocks: [
        {
          type: "p",
          text: "Os grupos têm quatro níveis de dificuldade, cada um com a sua cor. No GameLake são:",
        },
        {
          type: "table",
          head: ["Cor", "Nível", "Exemplo"],
          rows: [
            ["Verde-limão", "Categoria simples", "Frutas: KIWI, MANGA, CEREJA, LIMÃO"],
            ["Turquesa", "Têm ou fazem algo", "Têm casca dura: OVO, CARACOL, TARTARUGA, COCO"],
            ["Laranja", "Completa a expressão", "PEIXE-___: ESPADA, PALHAÇO, LUA, MARTELO"],
            ["Violeta", "Jogo de palavras", "Escondem um animal: SAPATO, GLOBO, PRATO, JABUTICABA"],
          ],
          caption: "As respostas do tabuleiro de exemplo.",
        },
        {
          type: "p",
          text: "Os tabuleiros fáceis usam os dois primeiros níveis, os médios têm um grupo de cada e os difíceis se apoiam nos grupos laranja e violeta.",
        },
      ],
    },
    {
      heading: "As armadilhas: palavras que cabem duas vezes",
      blocks: [
        {
          type: "p",
          text: "O jogo é difícil porque algumas palavras **cabem em mais de um grupo**. No exemplo há seis frutas (KIWI, MANGA, CEREJA, LIMÃO, COCO e JABUTICABA), mas só quatro podem formar o grupo das frutas. O COCO tem casca dura, e esse grupo precisa dele: sem ele só há três coisas de casca dura. JABUTICABA esconde um JABUTI, e o grupo dos animais escondidos também precisa dela. Então as frutas são as outras quatro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["CARACOL", "SAPATO", "COCO", "GLOBO", "OVO", "PRATO", "TARTARUGA", "JABUTICABA"],
            solved: [
              { name: "PEIXE-___", level: 3, words: ["ESPADA", "PALHAÇO", "LUA", "MARTELO"] },
              { name: "Frutas", level: 1, words: ["KIWI", "MANGA", "CEREJA", "LIMÃO"] },
            ],
            warn: ["COCO", "JABUTICABA"],
            mistakes: 0,
          },
          alt: "Dois grupos resolvidos: PEIXE-___ em laranja e Frutas em verde-limão. Sobram oito palavras: CARACOL, SAPATO, COCO, GLOBO, OVO, PRATO, TARTARUGA, JABUTICABA, com COCO e JABUTICABA marcadas em laranja.",
          caption: "COCO e JABUTICABA eram as armadilhas. COCO vai com OVO, CARACOL e TARTARUGA; JABUTICABA com SAPATO, GLOBO e PRATO: JABUTI, PATO, LOBO, RATO.",
        },
        {
          type: "p",
          text: "Cada tabuleiro do GameLake é verificado para ter **uma única** forma de dividir as dezesseis palavras em quatro grupos, então, pensando com cuidado, você sempre consegue provar a resposta antes de conferir.",
        },
      ],
    },
    {
      heading: "Ajuda quando você empaca",
      blocks: [
        {
          type: "ul",
          items: [
            "**Embaralhar** muda as palavras de lugar. Uma arrumação nova muitas vezes mostra uma ligação que você não tinha visto.",
            "**Me ensina** faz Hops dizer o grupo mais fácil que sobrou e dar uma das palavras dele.",
            "O tabuleiro **diário** é o mesmo para todo mundo, e você pode compartilhar o resultado como quadradinhos coloridos sem revelar nada.",
            "**Desafie** um amigo no mesmo tabuleiro mandando um link.",
          ],
        },
        {
          type: "p",
          text: "Para técnicas que resolvem tabuleiros mais difíceis, leia nosso [guia de estratégia do Agrupar Palavras](/pt/guias/estrategia-agrupar-palavras/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantos erros você pode cometer no Agrupar Palavras?",
      "Quatro. Cada tentativa errada custa uma vitória-régia, e a rodada acaba quando elas terminam.",
    ],
    [
      "O que significa «Falta uma!»?",
      "Que três das quatro palavras que você escolheu são do mesmo grupo. Troque uma palavra e tente de novo.",
    ],
    [
      "Uma palavra pode estar em dois grupos?",
      "Pode parecer que cabe em dois, mas na solução ela pertence a um só. Essas palavras são as armadilhas.",
    ],
    [
      "O que as cores significam?",
      "Mostram a dificuldade: verde-limão é uma categoria simples, turquesa é «têm ou fazem algo», laranja é completar uma expressão e violeta é um jogo de palavras.",
    ],
    [
      "Existe um tabuleiro diário do Agrupar Palavras?",
      "Sim. Todo dia sai um tabuleiro novo, o mesmo para todo mundo, e você pode compartilhar o resultado sem revelar as respostas.",
    ],
  ],
  related: ["word-groups-strategy", "how-to-unscramble-words", "best-starting-words", "how-to-do-a-crossword-puzzle"],
};

export default article;
