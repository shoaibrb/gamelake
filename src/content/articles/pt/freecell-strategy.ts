import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "freecell-strategy",
  slug: "estrategia-freecell",
  game: "freecell",
  title: "Estratégia de FreeCell: como ganhar (quase) toda mão",
  seoTitle: "Estratégia de FreeCell: como ganhar quase sempre | GameLake",
  description:
    "Quase toda mão de FreeCell tem solução. Planeje antes, libere os Ases, mantenha as células livres vazias, lute por colunas vazias e mova sequências longas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Quase toda mão de FreeCell pode ser vencida: das 32.000 mãos da versão original do Windows, só a **#11982** é impossível. Para vencer, **planeje antes de mexer**, desenterre primeiro os **Ases e as cartas baixas**, use as **células livres com moderação** e trabalhe para conseguir uma **coluna vazia**, que vale mais que qualquer célula livre porque dobra quantas cartas você pode mover de uma vez.",
  sections: [
    {
      heading: "Toda partida de FreeCell tem solução?",
      blocks: [
        {
          type: "p",
          text: "Quase. O FreeCell é famoso por isso: com todas as cartas viradas e quatro células livres para trabalhar, o conjunto clássico de 32.000 mãos numeradas do Windows tem **só uma** sem solução, a **mão #11982**. Estudos por computador com conjuntos bem maiores encontraram outras impossíveis, mas elas são raríssimas.",
        },
        {
          type: "p",
          text: "Então, quando você perde uma partida de FreeCell, quase certamente é um problema de planejamento, não azar, e é exatamente isso que torna o jogo tão gostoso. No GameLake todas as mãos vêm dos primeiros 600 números clássicos, e todas podem ser vencidas.",
        },
      ],
    },
    {
      heading: "As estratégias",
      blocks: [
        {
          type: "h3",
          text: "1. Leia a mão inteira antes da primeira jogada",
        },
        {
          type: "p",
          text: "Nada está escondido, então o primeiro minuto é o mais valioso. Ache os quatro Ases e os 2, conte quantas cartas há em cima de cada um e procure uma coluna curta que você poderia esvaziar. Depois planeje as primeiras jogadas antes de tocar numa carta.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { up: ["J♦", "K♦", "2♠", "4♣", "3♠", "6♦", "6♠"] },
              { up: ["2♦", "K♣", "K♠", "5♣", "10♦", "8♠", "9♣"] },
              { up: ["9♥", "9♠", "9♦", "10♠", "4♠", "8♦", "2♥"] },
              { up: ["J♣", "5♠", "Q♦", "Q♥", "10♥", "Q♠", "6♥"] },
              { up: ["5♦", "A♦", "J♠", "4♥", "8♥", "6♣"] },
              { up: ["7♥", "Q♣", "A♠", "A♣", "2♣", "3♦"] },
              { up: ["7♣", "K♥", "A♥", "4♦", "J♥", "8♣"] },
              { up: ["5♥", "3♥", "3♣", "7♠", "7♦", "10♣"] },
            ],
            warn: ["c4.1", "c5.2", "c5.3", "c6.2"],
            numbers: true,
          },
          alt: "A mão número 1 do FreeCell com os quatro Ases marcados em laranja: o Ás de ouros na coluna 5, embaixo de quatro cartas, o Ás de paus na coluna 6, embaixo de duas cartas, com o Ás de espadas logo abaixo, e o Ás de copas na coluna 7, embaixo de três cartas.",
          caption:
            "Os Ases da mão #1. A coluna 6 é o começo óbvio: dois Ases embaixo de só duas cartas.",
        },
        {
          type: "h3",
          text: "2. Libere primeiro os Ases e as cartas baixas",
        },
        {
          type: "p",
          text: "Cartas baixas bem enterradas são o que faz perder partidas: enquanto o A♦ não estiver em casa, nenhuma carta de ouros sobe. Faça cada jogada do começo mirar em descobrir um Ás ou um 2. Na mão #1, colocar o 3♦ e o 2♣ da coluna 6 em células livres manda três cartas para casa de uma vez (veja essa abertura em [como jogar FreeCell](/pt/guias/como-jogar-freecell/)).",
        },
        {
          type: "h3",
          text: "3. Trate as células livres como algo caro",
        },
        {
          type: "p",
          text: "Uma célula livre é fácil de encher e difícil de esvaziar: a carta que está ali espera exatamente o lugar certo. Cada célula ocupada também diminui as sequências que você pode mover. Use uma célula quando ela claramente aproximar você de uma carta baixa, e tome muito cuidado ao ocupar a **última**, que deixa você movendo só cartas avulsas.",
        },
        {
          type: "h3",
          text: "4. Lute por uma coluna vazia",
        },
        {
          type: "p",
          text: "Uma coluna vazia aceita qualquer carta ou sequência e **dobra** o tamanho da sequência que você pode mover. Com quatro células livres vazias, você move 5 cartas; com uma coluna vazia a mais, são 10. Então vale a pena limpar cedo as colunas curtas (as colunas 5 a 8 começam com seis cartas), e, quando uma coluna estiver vazia, não a ocupe com uma carta avulsa a não ser que essa carta destrave algo grande.",
        },
        {
          type: "table",
          head: ["Você tem", "Maior sequência que dá para mover"],
          rows: [
            ["4 células livres, nenhuma coluna vazia", "5 cartas"],
            ["2 células livres, 1 coluna vazia", "6 cartas"],
            ["4 células livres, 1 coluna vazia", "10 cartas"],
            ["0 células livres, 2 colunas vazias", "4 cartas"],
          ],
          caption: "(células livres vazias + 1) × 2 para cada coluna vazia.",
        },
        {
          type: "h3",
          text: "5. Mova sequências inteiras de uma vez",
        },
        {
          type: "p",
          text: "Você não precisa passar uma sequência pelas células livres carta por carta: se houver espaço, mova de uma vez e deixe o jogo fazer os passos. Antes, confira o limite, principalmente quando as células estiverem parcialmente ocupadas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ card: "Q♣" }, {}, {}, {}],
            topLabels: [{ from: 0, to: 3, text: "Células livres: 3 vazias" }],
            columns: [
              { up: ["4♥", "10♥"] },
              { up: ["K♦", "9♠", "8♥", "7♣", "6♦"] },
            ],
            ring: ["c1.1-"],
            arrows: [["c1.1", "c0+"]],
            note: "4 cartas, 3 células vazias: (3 + 1) × 1 = 4. Pode.",
          },
          alt: "Uma célula livre tem a Dama de paus e três estão vazias. Uma sequência de 9 de espadas, 8 de copas, 7 de paus e 6 de ouros está marcada e uma seta a leva para cima do 10 de copas na coluna ao lado.",
          caption:
            "Com três células vazias (e nenhuma coluna vazia em outro lugar) você move exatamente quatro cartas. Com mais uma célula ocupada, esta jogada seria impossível.",
        },
        {
          type: "h3",
          text: "6. Ocupe colunas vazias com sequências longas, de preferência a partir de um Rei",
        },
        {
          type: "p",
          text: "Um Rei nunca pode ir sobre outra carta, então um Rei bem no fundo de uma coluna está no lugar perfeito. Quando for ocupar uma coluna vazia, uma sequência longa que começa com um Rei é o ideal: ela nunca mais vai precisar se mexer.",
        },
        {
          type: "h3",
          text: "7. Não enterre as cartas baixas",
        },
        {
          type: "p",
          text: "Antes de colocar cartas numa coluna, veja o que está embaixo. Montar uma sequência longa em cima de um 2 significa que você vai ter que mover a sequência inteira de novo depois. Prefira montar em colunas que só têm cartas altas.",
        },
        {
          type: "h3",
          text: "8. Não tenha pressa de mandar cartas para casa",
        },
        {
          type: "p",
          text: "Um 6 vermelho na fundação não consegue mais segurar um 5 preto. O GameLake só manda cartas para casa automaticamente quando elas não podem mais ser necessárias; mande as outras à mão só quando isso claramente ajudar. Se foi rápido demais, dá para arrastar a carta de cima de uma fundação de volta para uma coluna.",
        },
        {
          type: "h3",
          text: "9. Desfaça e peça ajuda ao Hops",
        },
        {
          type: "p",
          text: "Como não existe sorte, o Desfazer é uma ferramenta de aprendizado: quando um plano empacar, volte ao ponto onde o escolheu e tente o outro caminho. O GameLake guarda até 60 jogadas. No **Me ensina**, o Hops ilumina uma boa jogada e a explica, por exemplo qual carta baixa enterrada ela desenterra, e confere com um solucionador que a mão ainda pode ser vencida.",
        },
      ],
    },
    {
      heading: "Uma lista rápida",
      blocks: [
        {
          type: "ol",
          items: [
            "Mande para casa qualquer Ás ou 2 que puder.",
            "Faça uma jogada que descubra um Ás ou uma carta baixa, sem usar célula livre se possível.",
            "Esvazie uma coluna curta, ou deixe-a a uma carta disso.",
            "Use as células livres só para um ganho claro, e mantenha pelo menos uma vazia quando puder.",
            "Ocupe uma coluna vazia com uma sequência longa, de preferência uma que comece com um Rei.",
          ],
        },
        {
          type: "p",
          text: "Comece no Fácil para treinar o planejamento e depois passe para o Médio, o Difícil e o Diário. Para os primos do FreeCell com cartas escondidas, veja [como ganhar na Paciência](/pt/guias/como-ganhar-na-paciencia/) e [como ganhar na Paciência Spider](/pt/guias/como-ganhar-na-paciencia-spider/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Toda partida de FreeCell tem solução?",
      "Quase. Das 32.000 mãos clássicas do Windows, só a #11982 não pode ser vencida. Também existem mãos impossíveis em conjuntos maiores, mas são raríssimas. Todas as mãos do GameLake podem ser vencidas.",
    ],
    [
      "Qual é a mão mais difícil do FreeCell?",
      "A mão #11982 é a famosa, porque é a única impossível entre as 32.000 originais. Entre as mãos com solução, a dificuldade depende de quão enterradas estão as cartas baixas; no GameLake, o nível Difícil escolhe as mãos que um solucionador achou mais difíceis.",
    ],
    [
      "Uma coluna vazia é melhor que uma célula livre?",
      "É. Uma célula livre guarda uma carta; uma coluna vazia guarda qualquer sequência e dobra o número de cartas que você pode mover de uma vez.",
    ],
    [
      "O que fazer primeiro no FreeCell?",
      "Olhar a mão inteira. Ache os Ases e os 2, conte as cartas em cima deles e planeje jogadas que os liberem mantendo as células livres vazias.",
    ],
    [
      "O FreeCell é sorte ou habilidade?",
      "Quase tudo habilidade. Todas as cartas estão à vista desde o começo e quase toda mão tem solução, então o resultado depende do planejamento.",
    ],
  ],
  related: [
    "how-to-play-freecell",
    "spider-solitaire-strategy",
    "how-to-win-solitaire",
  ],
};

export default article;
