import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "como-jogar-paciencia",
  game: "solitaire",
  title: "Como jogar Paciência: regras para iniciantes",
  seoTitle: "Como jogar Paciência: regras para iniciantes | GameLake",
  description:
    "Aprenda as regras da Paciência clássica (Klondike) e acompanhe uma primeira partida lance a lance: fundações, montar em ordem, o monte e colunas vazias.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Na Paciência você tenta levar as 52 cartas para **quatro fundações**, uma por naipe, do **Ás até o Rei**. Nas sete colunas você monta **em ordem decrescente alternando as cores** (um 6 vermelho sobre um 7 preto), vira cada carta fechada que descobre e só ocupa uma coluna vazia com um **Rei**. Quando acabarem as jogadas, vire cartas do monte.",
  sections: [
    {
      heading: "O que você está tentando fazer",
      blocks: [
        {
          type: "p",
          text: "O jogo de cartas que a maioria das pessoas chama de Paciência é a **Klondike**. Você joga sozinho com um baralho comum de 52 cartas. Você vence quando todas as cartas estão organizadas nas quatro fundações: todas as espadas do Ás ao Rei numa pilha, todas as copas em outra, e assim por diante.",
        },
        {
          type: "p",
          text: "No começo, 28 cartas são distribuídas em sete colunas (a **mesa**), com só a carta de cima de cada coluna virada para cima, e as outras 24 esperam viradas para baixo no **monte**. Se você vai distribuir cartas de verdade, [como montar a Paciência](/pt/guias/como-montar-paciencia/) mostra a distribuição passo a passo. Este guia é sobre o que vem depois: as regras e uma primeira partida jogada lance a lance.",
        },
      ],
    },
    {
      heading: "As regras da Paciência",
      blocks: [
        {
          type: "table",
          head: ["Onde", "O que você pode fazer"],
          rows: [
            [
              "Fundações",
              "Comece cada pilha com um Ás e depois coloque o 2, o 3, o 4… do **mesmo naipe**, até o Rei.",
            ],
            [
              "Colunas da mesa",
              "Coloque uma carta sobre uma carta virada para cima **um valor acima** e de **cor oposta**: um 9 preto sobre um 10 vermelho.",
            ],
            [
              "Sequências",
              "Mova juntas uma sequência de cartas viradas para cima, desde que a carta de cima dela encaixe onde vai.",
            ],
            [
              "Cartas fechadas",
              "Quando a última carta virada sai de uma coluna, vire para cima a carta que está embaixo.",
            ],
            [
              "Colunas vazias",
              "Só um Rei, ou uma sequência que comece com um Rei, pode ir para lá.",
            ],
            [
              "Monte e descarte",
              "Vire cartas do monte para o descarte. Só a carta de cima do descarte pode ser jogada.",
            ],
          ],
          caption: "As seis regras que cobrem o jogo inteiro.",
        },
        {
          type: "p",
          text: "Dois detalhes pegam os iniciantes. Primeiro, nas colunas **a cor alterna e o naipe não importa**: o 8 de copas e o 8 de ouros podem ir os dois sobre o 9 de paus. Segundo, a ordem é fixa: uma Dama vai sobre um Rei, um Valete sobre uma Dama, e nada vai sobre um Ás nas colunas. Os Ases são das fundações.",
        },
        {
          type: "p",
          text: "Quando o monte acaba, vire o descarte e ele vira o monte de novo. No jogo clássico, e no GameLake, você pode passar pelo monte quantas vezes quiser. Alguns sistemas de pontuação, como o Vegas, limitam as passagens.",
        },
      ],
    },
    {
      heading: "Sua primeira partida, lance a lance",
      blocks: [
        {
          type: "p",
          text: "Esta é uma mão de verdade do nível Fácil do GameLake, que vira uma carta do monte por vez. Cada lance abaixo foi conferido com as regras do próprio jogo, então você pode acompanhar com um baralho ou só ler. As cartas aparecem com as letras do baralho: K é o Rei, Q a Dama e J o Valete.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Monte" },
              { from: 1, to: 1, text: "Descarte" },
              { from: 3, to: 6, text: "Fundações" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "Uma mão nova de Paciência. As colunas 1 a 7 mostram K♠, 7♠, A♠, J♥, J♣, Q♦ e A♣ viradas para cima. Setas mandam o Ás de espadas e o Ás de paus para as fundações e a Dama de ouros para cima do Rei de espadas.",
          caption:
            "A posição inicial. Os dois Ases vão direto para casa, e a Dama vermelha cabe no Rei preto.",
        },
        {
          type: "ol",
          items: [
            "**A♠ para uma fundação.** Os Ases sempre sobem na hora. A coluna 3 vira um 5♥.",
            "**A♣ para uma fundação.** A coluna 7 vira um 8♦.",
            "**Q♦ sobre o K♠.** Dama vermelha sobre Rei preto. A coluna 6 vira um K♣.",
            "**J♣ sobre a Q♦.** Valete preto sobre Dama vermelha, montando a sequência na coluna 1. A coluna 5 vira um 6♦.",
            "**7♠ sobre o 8♦.** A coluna 2 perde a sua única carta fechada e mostra um 6♠.",
            "**6♦ sobre o 7♠.** A sequência da coluna 7 cresce para 8♦ 7♠ 6♦, e a coluna 5 vira um 6♣.",
            "**5♥ sobre o 6♠.** A coluna 3 vira a sua última carta escondida, um J♠.",
          ],
        },
        {
          type: "p",
          text: "Sete lances, sete cartas escondidas viradas, e o monte nem foi tocado. Esse é o hábito a criar: **olhe primeiro as colunas**, e só compre quando elas não tiverem mais nada a oferecer.",
        },
        {
          type: "p",
          text: "Agora não sobrou nada útil na mesa (a Q♦ e o J♣ poderiam ir para o K♣, mas isso só os muda de lugar), então é hora do monte. A primeira carta é o 7♥, que não tem para onde ir: precisa de um 8 preto, e não há nenhum à vista. A próxima é o 5♠, que vai sobre o 6♦. Depois o 2♥, que espera o seu Ás, e o 4♠, que vai sobre o 5♥.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Monte" },
              { from: 1, to: 1, text: "Descarte" },
              { from: 3, to: 6, text: "Fundações" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "A mesma partida alguns lances depois. Os Ases de espadas e de paus estão nas fundações, o 2 de copas está no descarte, a coluna 1 tem K♠ Q♦ J♣, a coluna 2 tem 6♠ 5♥ 4♠, e a coluna 7 tem cinco cartas fechadas embaixo da sequência 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Nove lances e quatro compras depois. O 2♥ espera o seu Ás; a coluna 7 ainda esconde cinco cartas, então é ali que se deve cavar em seguida.",
        },
        {
          type: "p",
          text: "Daqui em diante a partida segue do mesmo jeito: continue virando cartas do monte, jogue o que encaixar e, toda vez que aparecer uma carta escondida, olhe a mesa inteira de novo. Esta mão tem solução, como todas as mãos do GameLake.",
        },
      ],
    },
    {
      heading: "Como uma partida termina",
      blocks: [
        {
          type: "ul",
          items: [
            "**Você vence** quando as 52 cartas estão nas fundações. Quando todas as cartas estão viradas para cima e o monte está vazio, o resto é formalidade: no GameLake aparece um botão **Terminar** que manda todas as cartas para casa por você.",
            "**Você travou** quando passou pelo monte inteiro sem conseguir jogar nenhuma carta. Com cartas de verdade a partida acabou; no GameLake você pode desfazer lances e tentar outro caminho.",
          ],
        },
        {
          type: "tip",
          text: "Mandou uma carta para a fundação cedo demais? No GameLake dá para arrastá-la de volta para uma coluna, e muitos iniciantes não sabem disso. Muitas vezes é esse o lance que destrava uma partida.",
        },
      ],
    },
    {
      heading: "Jogando Paciência sozinho com cartas de verdade",
      blocks: [
        {
          type: "p",
          text: "As regras são exatamente as mesmas com um baralho de papel. Algumas coisas deixam tudo mais tranquilo:",
        },
        {
          type: "ul",
          items: [
            "**Sobreponha as colunas** para baixo, de modo que dê para ler cada carta virada. As cartas fechadas podem ficar quase uma em cima da outra.",
            "**Segure o monte na mão** e vire as cartas para o descarte uma por vez (ou três por vez, na versão mais difícil).",
            "**Combine as regras com você mesmo** antes de começar: comprar 1 ou comprar 3, e quantas passagens pelo monte você permite. As duas formas valem; só não mude no meio.",
            "**Não tem desfazer.** Com cartas de verdade cada lance é definitivo, então pense antes dos lances que não dá para voltar, como mandar uma carta para a fundação.",
          ],
        },
        {
          type: "p",
          text: "Nem toda mão embaralhada tem solução, mesmo jogando com perfeição, então uma partida perdida com cartas de verdade nem sempre é culpa sua. Online, no GameLake, cada mão é conferida antes por um solucionador.",
        },
      ],
    },
    {
      heading: "Erros de iniciante para evitar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Comprar antes de olhar as colunas.** Primeiro as jogadas na mesa, depois o monte.",
            "**Montar na mesma cor.** Um 5 vermelho não vai sobre um 6 vermelho, por mais tentador que seja.",
            "**Esvaziar uma coluna sem um Rei para ocupá-la.** Só um Rei pode usar o espaço.",
            "**Esquecer as colunas da direita.** São elas que escondem mais cartas, até seis na coluna 7.",
          ],
        },
        {
          type: "p",
          text: "Pronto para mais? [Como ganhar na Paciência](/pt/guias/como-ganhar-na-paciencia/) traz dez estratégias, desde escolher o Rei certo até quando segurar cartas fora das fundações. Prefere um jogo de cartas mais difícil? Experimente a [Paciência Spider](/pt/guias/como-jogar-paciencia-spider/) ou o [FreeCell](/pt/guias/como-jogar-freecell/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como jogar Paciência passo a passo?",
      "Distribua sete colunas (de 1 a 7 cartas, com a de cima virada) e guarde 24 cartas como monte. Leve os Ases para as fundações, monte as colunas em ordem decrescente alternando as cores, vire as cartas escondidas conforme as libera e compre do monte quando acabarem as jogadas. Organize cada naipe do Ás ao Rei para vencer.",
    ],
    [
      "Dá para colocar qualquer carta numa coluna vazia na Paciência?",
      "Não. Na Klondike clássica só um Rei, ou uma sequência de cartas que comece com um Rei, pode ir para uma coluna vazia.",
    ],
    [
      "O naipe importa ao montar as colunas?",
      "Só a cor importa. Você monta em ordem decrescente alternando as cores, então o 8 de copas e o 8 de ouros podem ir os dois sobre um 9 preto. Os naipes só importam nas fundações.",
    ],
    [
      "Quantas vezes dá para passar pelo monte na Paciência?",
      "Na Paciência clássica, e no GameLake, quantas vezes você quiser. Alguns sistemas de pontuação, como o Vegas, limitam a uma ou três passagens.",
    ],
    [
      "Dá para tirar cartas da fundação?",
      "Muitas versões permitem, inclusive o GameLake: arraste a carta de cima de uma fundação de volta para uma coluna onde ela encaixe. Algumas regras de casa mais rígidas não permitem isso com cartas de verdade.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
