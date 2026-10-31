import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-set-up-solitaire",
  slug: "como-montar-paciencia",
  game: "solitaire",
  title: "Como montar a Paciência com cartas de verdade",
  seoTitle: "Como montar a Paciência com baralho (Klondike) | GameLake",
  description:
    "Distribua a Paciência clássica com um baralho de verdade: 7 colunas, 28 cartas, a de cima virada e 24 no monte. Passo a passo, com diagrama e as regras.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Embaralhe um baralho comum de 52 cartas e distribua **sete colunas** da esquerda para a direita: 1 carta na primeira, 2 na segunda, até 7 na última, **28 cartas** no total. Só a carta de cima de cada coluna fica virada para cima. As **24 cartas** que sobram ficam viradas para baixo como monte, e você deixa espaço acima das colunas para as quatro fundações.",
  sections: [
    {
      heading: "Do que você precisa",
      blocks: [
        {
          type: "p",
          text: "O jogo que normalmente chamamos de Paciência é a **Klondike**, a versão que a maioria das pessoas conhece do computador. Você precisa de um baralho comum de 52 cartas, sem os curingas, e de uma mesa com espaço para uma fileira de sete cartas e mais uma fileira acima dela. Só isso.",
        },
      ],
    },
    {
      heading: "Como distribuir a Paciência, passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Embaralhe** bem. Depois de uma partida terminada as cartas ficam ordenadas por naipe, então embaralhe várias vezes.",
            "**Primeira rodada:** distribua uma carta **virada para cima** para começar a primeira coluna, à esquerda. Depois distribua uma carta **virada para baixo** em cada um dos seis lugares à direita dela. Agora você tem sete colunas de uma carta cada.",
            "**Segunda rodada:** pule a primeira coluna. Distribua uma carta **virada para cima** na segunda coluna e depois uma **virada para baixo** em cada coluna, da terceira à sétima.",
            "**Continue:** cada rodada começa uma coluna mais à direita, com a primeira carta virada para cima e o resto virado para baixo. Na sétima rodada você distribui uma única carta virada para cima na sétima coluna.",
            "**Confira:** as colunas devem ter 1, 2, 3, 4, 5, 6 e 7 cartas, cada uma com exatamente uma carta virada para cima no topo. São 28 cartas.",
            "**Monte:** coloque as 24 cartas que sobraram viradas para baixo acima da primeira coluna. Deixe um espaço ao lado para o descarte (as cartas que você vai virando).",
            "**Fundações:** deixe quatro espaços acima das colunas da direita, um para cada naipe. Elas começam vazias.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "setup" },
          alt: "A disposição da Paciência. Na fileira de cima: o monte com 24 cartas viradas para baixo, o descarte vazio e quatro espaços vazios para as fundações. Embaixo: sete colunas com 1 a 7 cartas, da esquerda para a direita, cada uma só com a carta de cima virada.",
          caption:
            "Uma mão nova: sete colunas de 1 a 7 cartas (só a de cima virada para cima), o monte de 24 cartas em cima à esquerda e quatro fundações vazias em cima à direita.",
        },
        {
          type: "tip",
          text: "Distribuir uma carta por coluna a cada rodada é o método tradicional. Se preferir montar cada coluna de uma vez, tudo bem com o baralho bem embaralhado: distribua as cartas viradas para baixo e vire a de cima no final.",
        },
      ],
    },
    {
      heading: "O nome de cada parte",
      blocks: [
        {
          type: "table",
          head: ["Parte", "Onde fica", "Para que serve"],
          rows: [
            [
              "Mesa",
              "As sete colunas",
              "Onde acontece a maior parte do jogo. Aqui você monta em ordem decrescente, alternando as cores.",
            ],
            [
              "Monte",
              "Pilha virada para baixo, em cima à esquerda",
              "As 24 cartas que não foram distribuídas. Você as vira quando fica sem jogadas.",
            ],
            [
              "Descarte",
              "Ao lado do monte",
              "As cartas viradas do monte. A carta de cima pode ser jogada.",
            ],
            [
              "Fundações",
              "Quatro espaços, em cima à direita",
              "Uma por naipe, montada do Ás ao Rei. Complete as quatro para vencer.",
            ],
          ],
        },
        {
          type: "p",
          text: "Então, quando alguém pergunta **quantas fileiras tem a Paciência**, a resposta é **sete colunas** na mesa (há quem chame de fileiras ou pilhas), mais o monte, o descarte e as quatro fundações em cima.",
        },
      ],
    },
    {
      heading: "Como jogar depois de montar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Objetivo:** levar as 52 cartas para as quatro fundações, cada naipe do Ás até o Rei.",
            "**Montar na mesa:** coloque uma carta sobre uma carta virada para cima de valor imediatamente acima e de **cor oposta**. Um 9 vermelho vai sobre um 10 preto; um 6 preto vai sobre um 7 vermelho.",
            "**Mover sequências:** dá para mover junta uma sequência inteira de cartas viradas para cima, desde que a carta de baixo dela encaixe onde você a colocar.",
            "**Virar cartas:** quando você tira a última carta virada para cima de uma coluna, vire para cima a carta fechada que está embaixo.",
            "**Colunas vazias:** só um Rei, ou uma sequência que comece com um Rei, pode ir para uma coluna vazia.",
            "**O monte:** vire cartas do monte para o descarte. A carta de cima do descarte pode ir para a mesa ou para uma fundação. Quando o monte acabar, vire o descarte para formar um monte novo.",
          ],
        },
        {
          type: "h3",
          text: "Comprar 1 ou comprar 3?",
        },
        {
          type: "p",
          text: "No **comprar 1**, você vira uma carta do monte por vez, e todas as cartas aparecem a cada volta. No **comprar 3**, você vira três de uma vez e só pode jogar a de cima, então algumas cartas ficam enterradas até a ordem mudar. Comprar 1 é mais fácil e a melhor escolha enquanto você aprende. Algumas regras de casa, e sistemas de pontuação como o Vegas, também limitam quantas vezes você pode passar pelo monte.",
        },
      ],
    },
    {
      heading: "Erros comuns na montagem",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cartas viradas para cima demais.** Só a carta de cima de cada coluna começa virada.",
            "**Contagem errada.** Se o monte não tiver 24 cartas, alguma coluna está com o número errado. Conte de novo: de 1 a 7.",
            "**Colunas montadas ao contrário.** A coluna com uma carta fica à esquerda e a com sete fica à direita (espelhar não muda o jogo, mas é a disposição padrão que todo mundo descreve).",
            "**Deixar os curingas.** A Paciência clássica usa 52 cartas.",
          ],
        },
        {
          type: "p",
          text: "Quer pular a parte de embaralhar? O GameLake distribui para você, com comprar 1 no Fácil e no Diário, comprar 3 no Médio e no Difícil, e toda mão conferida por um solucionador para ter solução. Quando estiver pronto para a estratégia, leia [como ganhar na Paciência](/pt/guias/como-ganhar-na-paciencia/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas cartas se distribuem na Paciência?",
      "28 cartas em sete colunas (1, 2, 3, 4, 5, 6 e 7 cartas), com a carta de cima de cada coluna virada para cima. As outras 24 cartas formam o monte.",
    ],
    [
      "Quantas fileiras tem a Paciência?",
      "Sete colunas na mesa, às vezes chamadas de fileiras ou pilhas. Acima delas ficam o monte, o descarte e quatro espaços para as fundações.",
    ],
    [
      "Quais cartas ficam viradas para cima na Paciência?",
      "No começo, só a carta de cima de cada uma das sete colunas. Você vira a carta seguinte sempre que as cartas viradas de uma coluna saem dali.",
    ],
    [
      "Quantas cartas tem o monte?",
      "24. É o baralho de 52 cartas menos as 28 distribuídas na mesa.",
    ],
    [
      "Dá para jogar Paciência com dois baralhos?",
      "A Klondike clássica usa um baralho. A [Paciência Spider](/pt/jogos/paciencia-spider/) é o jogo popular com dois baralhos, com dez colunas.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-win-solitaire",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
