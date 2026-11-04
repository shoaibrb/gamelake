import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-minesweeper",
  slug: "como-ganhar-no-campo-minado",
  game: "minesweeper",
  title: "Como ganhar no Campo Minado: padrões, bandeiras e atalhos",
  seoTitle: "Como ganhar no Campo Minado: padrões e dicas | GameLake",
  description:
    "Leia os números, aprenda os padrões 1-1, 1-2, 1-2-1 e 1-2-2-1, use bandeiras e o clique no número para ir mais rápido e saiba quando é preciso chutar.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "O Campo Minado é quase todo lógica. Cada número diz quantas minas encostam naquele quadrado, então compare números vizinhos para achar quadrados que **com certeza** são minas ou **com certeza** são seguros. Aprenda os padrões mais comuns (1-1, 1-2, 1-2-1, 1-2-2-1), marque com bandeira as minas de que tem certeza e use o **chording** (clicar num número já completo) para abrir rápido os quadrados seguros.",
  sections: [
    {
      heading: "Como ler os números",
      blocks: [
        {
          type: "p",
          text: "Um número conta as minas nos **oito quadrados em volta dele**, incluindo as diagonais. Toda dedução no Campo Minado vem de duas perguntas simples sobre um número:",
        },
        {
          type: "ul",
          items: [
            "**Ele tem exatamente tantos vizinhos fechados quanto o seu valor?** Então todos são minas. Um 1 com um único quadrado fechado ao lado já achou a sua mina.",
            "**Ele já tem tantas bandeiras quanto o seu valor?** Então todos os outros vizinhos fechados são seguros.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["M1.", "11.", "..."],
            focus: ["0,1"],
          },
          alt: "Um canto de 3 por 3 do tabuleiro. O quadrado de cima à esquerda está fechado; todos os outros estão abertos. O 1 ao lado dele só tem esse vizinho fechado, então ele é uma mina.",
          caption:
            "O 1 marcado só encosta num quadrado fechado, então esse quadrado é uma mina.",
        },
        {
          type: "p",
          text: "Os padrões são só atalhos para essas duas perguntas aplicadas a dois ou três números seguidos. Nos diagramas, os marcadores laranja com espinhos são quadrados que com certeza são minas (no GameLake, baiacus) e os sinais verdes são quadrados que com certeza são seguros.",
        },
      ],
    },
    {
      heading: "Padrão 1-1: comece pela parede",
      blocks: [
        {
          type: "p",
          text: "Quando uma fileira de números corre ao longo de uma linha de quadrados fechados e o primeiro número está encostado na **borda do tabuleiro**, olhe os dois primeiros números. Se os dois forem 1, a mina do primeiro 1 está num dos seus dois quadrados, e esses dois também encostam no segundo 1. Isso esgota o segundo 1, então **o terceiro quadrado da linha é seguro**.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["####", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Uma fileira de quatro quadrados fechados acima de quatro 1, com água aberta embaixo, entre as bordas esquerda e direita do tabuleiro.",
              caption: "Uma fileira de 1 entre duas paredes.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["MSSM", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "A mesma fileira resolvida: a partir da parede da esquerda, o terceiro quadrado fechado é seguro; a partir da parede da direita, o segundo é seguro; então as minas estão nos dois quadrados das pontas.",
              caption:
                "1-1 a partir de cada parede: os dois do meio são seguros, então as pontas são minas.",
            },
          ],
        },
      ],
    },
    {
      heading: "Padrão 1-2: o quadrado de fora do 2 é mina",
      blocks: [
        {
          type: "p",
          text: "Quando um 1 e um 2 estão lado a lado ao longo de uma linha de quadrados fechados, o 2 encosta num quadrado que o 1 não toca (do lado de fora). O 1 permite no máximo uma mina nos quadrados que os dois dividem, então o 2 precisa ter a outra mina nesse **quadrado de fora**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["###M#", "11211", "....."],
            focus: ["1,1", "1,2"],
          },
          alt: "Quadrados fechados acima dos números 1, 1, 2, 1, 1. O par marcado é o segundo 1 e o 2. O quadrado fechado acima e à direita do 2, que o 1 não toca, está marcado como mina.",
          caption:
            "Leia o 1-2 marcado: o 1 divide dois quadrados com o 2, então o terceiro quadrado do 2 é mina.",
        },
      ],
    },
    {
      heading: "Padrão 1-2-1: minas junto aos 1",
      blocks: [
        {
          type: "p",
          text: "Este é o padrão mais famoso. Ao longo de uma linha reta de quadrados fechados, um 1-2-1 sempre quer dizer: **minas junto aos 1, seguro junto ao 2.** Dá para conferir com a regra do 1-2 pelos dois lados: cada par 1-2 obriga uma mina do lado de fora do 2.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["#####", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Cinco quadrados fechados acima dos números 1, 1, 2, 1, 1. O 1-2-1 do meio está marcado.",
              caption: "Um 1-2-1 ao longo de uma parede de folhas.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["SMSMS", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Resolvido: os quadrados acima de cada 1 do 1-2-1 são minas, o quadrado acima do 2 é seguro, e os quadrados de fora também são seguros.",
              caption:
                "Resolvido: minas acima dos 1, o quadrado acima do 2 é seguro.",
            },
          ],
        },
      ],
    },
    {
      heading: "Padrão 1-2-2-1: minas junto aos 2",
      blocks: [
        {
          type: "p",
          text: "Aumente uma casa e a resposta se inverte: numa linha reta, **o 1-2-2-1 coloca as duas minas junto aos 2**, e os quadrados junto aos 1 são seguros. De novo, são duas leituras de 1-2, uma de cada ponta.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["########", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Uma fileira de oito quadrados fechados acima dos números 1, 1, 1, 2, 2, 1, 1, 1, com o 1-2-2-1 do meio marcado.",
              caption: "Um 1-2-2-1 no meio de uma fileira mais longa.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["##SMMS##", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Resolvido: os dois quadrados acima dos 2 são minas, e os quadrados acima dos 1 de cada lado deles são seguros.",
              caption: "Resolvido: minas acima dos 2, seguro acima dos 1.",
            },
          ],
        },
      ],
    },
    {
      heading: "Bandeiras e chording",
      blocks: [
        {
          type: "p",
          text: "**Colocar bandeira** marca um quadrado que você tem certeza de que é mina. No computador, normalmente é com o botão direito do mouse; no GameLake você também pode segurar o dedo numa vitória-régia ou mudar o botão de modo para Bandeira. As bandeiras são opcionais (você vence abrindo todos os quadrados seguros, não marcando todas as minas), mas elas tornam possível o próximo passo.",
        },
        {
          type: "p",
          text: "O **chording** abre de uma vez todos os vizinhos que sobraram de um número. Quando um número já tem em volta tantas bandeiras quanto o seu valor, clique nele (ou toque nele no GameLake) e todos os outros quadrados fechados em volta se abrem. É assim que os jogadores rápidos limpam o tabuleiro, mas ele confia totalmente nas suas bandeiras: uma bandeira errada e o chording abre uma mina.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["FSF", "S2S", "SSS"],
            focus: ["1,1"],
          },
          alt: "Um 2 cercado por oito quadrados fechados, dois deles com bandeira. Como o 2 já tem duas bandeiras, os outros seis quadrados são seguros e estão marcados com sinais de certo.",
          caption:
            "O 2 já tem as suas duas bandeiras, então tocar nele abre os outros seis quadrados de uma vez.",
        },
      ],
    },
    {
      heading: "Campo Minado é sorte? Quando é preciso chutar de verdade",
      blocks: [
        {
          type: "p",
          text: "No Campo Minado clássico, quase sempre não, mas às vezes sim. O tabuleiro é gerado ao acaso e, de vez em quando, os números não conseguem dizer onde está uma mina. O caso clássico são dois quadrados fechados que dividem exatamente os mesmos números, com uma mina entre eles: um 50/50 de verdade. Nenhuma lógica consegue separá-los.",
        },
        {
          type: "p",
          text: "Antes de aceitar um chute, garanta que ele é mesmo necessário:",
        },
        {
          type: "ol",
          items: [
            "Confira todos os números da borda, não só o que você está encarando. Uma dedução em outro ponto muitas vezes chega até ali.",
            "Use o **contador de minas**. Perto do fim, o número de minas que faltam pode resolver uma região que os números sozinhos não resolvem.",
            "Se precisar chutar, chute cedo em vez de tarde, e escolha o quadrado que daria mais informação se for seguro.",
          ],
        },
        {
          type: "p",
          text: "No GameLake você nunca precisa chutar. Todo tabuleiro é gerado para ser resolvido com lógica desde o primeiro toque, então, se você travou, sempre existe uma dedução para encontrar. Toque em **Me ensina** e o sapo Hops ilumina os números para ler e os quadrados que eles decidem, e explica o porquê em palavras simples. Você também ganha uma boia que salva você uma vez por partida.",
        },
      ],
    },
    {
      heading: "Uma rotina para qualquer tabuleiro",
      blocks: [
        {
          type: "ol",
          items: [
            "Comece pelo meio do tabuleiro; no GameLake o primeiro toque é sempre seguro e normalmente abre uma área.",
            "Trabalhe pelas bordas da água aberta, procurando 1 com um único vizinho fechado.",
            "Marque com bandeira o que tem certeza e depois use o chording nos números completos.",
            "Procure nas bordas retas os padrões 1-1, 1-2, 1-2-1 e 1-2-2-1. A nossa [tabela de padrões do Campo Minado](/pt/guias/padroes-do-campo-minado/) mostra mais, inclusive padrões escondidos atrás das bandeiras.",
            "Ainda travado? Compare dois números vizinhos e pergunte quais quadrados só um deles toca. É isso que existe por baixo de todos os padrões.",
          ],
        },
        {
          type: "p",
          text: "Quer as regras completas e a história de onde o jogo veio? Leia [regras e história do Campo Minado](/pt/guias/regras-e-historia-do-campo-minado/).",
        },
      ],
    },
  ],
  faq: [
    [
      "O Campo Minado depende de sorte?",
      "Quase tudo é lógica. Os tabuleiros aleatórios clássicos às vezes obrigam um chute de 50/50, mas a maior parte do jogo é dedução. Os tabuleiros do GameLake nunca exigem chute.",
    ],
    [
      "Como colocar bandeira no Campo Minado?",
      "No computador, clique com o botão direito num quadrado. No GameLake você também pode segurar o dedo numa vitória-régia, ou mudar o botão de modo para Bandeira e tocar.",
    ],
    [
      "O que significa 1-2-1 no Campo Minado?",
      "Numa linha reta de quadrados fechados, as minas ficam junto aos dois 1, e o quadrado junto ao 2 é seguro.",
    ],
    [
      "O que é chording no Campo Minado?",
      "Clicar num número que já tem em volta a quantidade certa de bandeiras, o que abre todos os outros vizinhos dele de uma vez.",
    ],
    [
      "Precisa marcar todas as minas com bandeira para vencer?",
      "Não. Você vence abrindo todos os quadrados que não são minas. As bandeiras só ajudam a se organizar e permitem o chording.",
    ],
  ],
  related: [
    "minesweeper-patterns",
    "minesweeper-rules-and-history",
    "sudoku-when-stuck",
  ],
};

export default article;
