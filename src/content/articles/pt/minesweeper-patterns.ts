import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "minesweeper-patterns",
  slug: "padroes-do-campo-minado",
  game: "minesweeper",
  title: "Padrões do Campo Minado: 1-2-1, 1-2-2-1 e mais",
  seoTitle: "Padrões do Campo Minado: 1-2-1, 1-2-2-1 e mais | GameLake",
  description:
    "Tabela de padrões do Campo Minado com diagramas: 1-2, 1-2-1, 1-2-2-1, 1-1 na parede, descontar bandeiras e a armadilha do 1-2-2-2-1.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Os padrões do Campo Minado são atalhos para ler números vizinhos ao longo de uma linha reta de quadrados fechados. **1-2-1** quer dizer minas junto aos dois 1 e um quadrado seguro junto ao 2; **1-2-2-1** quer dizer minas junto aos dois 2 e quadrados seguros junto aos 1. Desconte antes de tudo as minas já marcadas com bandeira, e muitas bordas complicadas viram um desses padrões.",
  sections: [
    {
      heading: "Como usar esta tabela de padrões",
      blocks: [
        {
          type: "p",
          text: "Os padrões são lidos ao longo de uma **borda**: uma fileira reta de números com uma linha reta de quadrados fechados ao lado. Em todos os diagramas abaixo, os números marcados são os que provam o resultado, um marcador laranja com espinhos é um quadrado que **precisa** ser mina, e um sinal verde é um quadrado que **precisa** ser seguro. A não ser que a legenda diga o contrário, a imagem é um pedaço curto de uma borda mais longa, então o tabuleiro continua depois das duas pontas.",
        },
        {
          type: "p",
          text: "Se você ainda está aprendendo a ler os números, a usar bandeiras e o chording, comece por [como ganhar no Campo Minado](/pt/guias/como-ganhar-no-campo-minado/). Esta página é a tabela de consulta para deixar aberta ao lado do tabuleiro.",
        },
        {
          type: "table",
          head: ["Padrão", "O que ele diz"],
          rows: [
            [
              "1-2",
              "O quadrado que só o 2 toca é mina; o quadrado que só o 1 toca é seguro.",
            ],
            [
              "1-2-1",
              "Minas junto aos dois 1, o quadrado junto ao 2 é seguro.",
            ],
            [
              "1-2-2-1",
              "Minas junto aos dois 2, os quadrados junto aos 1 são seguros.",
            ],
            [
              "1-1 na parede",
              "A partir da borda do tabuleiro, o terceiro quadrado da linha é seguro.",
            ],
            [
              "Bandeiras primeiro",
              "Desconte as minas marcadas: um 2-3-2 ao lado de uma bandeira pode ser um 1-2-1 disfarçado.",
            ],
            [
              "1-2-2-2-1",
              "Só o quadrado do meio é certo (uma mina); o resto precisa de outros números.",
            ],
          ],
          caption:
            "Todo padrão também funciona de lado ou de cabeça para baixo, desde que a borda seja reta.",
        },
      ],
    },
    {
      heading: "1-2: a regra por trás de todos os padrões",
      blocks: [
        {
          type: "p",
          text: "Pegue um 1 e um 2 lado a lado na borda. Cada um toca três quadrados fechados, e eles **dividem dois**. O 1 permite no máximo uma mina nesses quadrados divididos, então o 2 precisa achar a sua segunda mina no quadrado que só ele toca. E esse mesmo 1 tem a sua única mina em algum lugar do par dividido, então o quadrado que só o 1 toca é seguro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S##M#", "1111211", "......."],
            focus: ["1,3", "1,4"],
          },
          alt: "Uma borda de quadrados fechados acima dos números 1, 1, 1, 1, 2, 1, 1. O 1 e o 2 marcados dividem dois quadrados fechados. O quadrado acima e à direita do 2 está marcado como mina, e o quadrado acima e à esquerda do 1 está marcado como seguro.",
          caption:
            "Leia o 1-2 marcado: o quadrado de fora do 2 é mina, e o quadrado de fora do 1 é seguro.",
        },
        {
          type: "p",
          text: "Todos os outros padrões desta página são essa comparação feita duas vezes, uma de cada ponta. Quando aparecer um formato que não está em nenhuma lista, faça a mesma coisa: escolha dois números vizinhos, ache os quadrados que só um deles toca e pergunte quantas minas cada um precisa ter.",
        },
      ],
    },
    {
      heading: "1-2-1: minas ao lado dos 1",
      blocks: [
        {
          type: "p",
          text: "Leia a regra do 1-2 da esquerda e depois da direita. Cada par 1-2 coloca uma mina do lado de fora do 2, então as minas ficam junto aos dois 1. O 2 agora tem as suas duas minas, o que deixa seguro o quadrado logo ao lado dele, e cada 1 está satisfeito, então os quadrados de fora também são seguros.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SMSMS#", "1112111", "......."],
            focus: ["1,2", "1,3", "1,4"],
          },
          alt: "Uma borda de quadrados fechados acima dos números 1, 1, 1, 2, 1, 1, 1. Em volta do 1-2-1 marcado, os quadrados junto a cada 1 são minas, e os quadrados junto ao 2 e logo fora do padrão são seguros.",
          caption:
            "1-2-1 resolvido: duas minas e três quadrados seguros, a partir de três números.",
        },
      ],
    },
    {
      heading: "1-2-2-1: minas ao lado dos 2",
      blocks: [
        {
          type: "p",
          text: "Acrescente mais um 2 e a resposta se inverte. O par 1-2 da esquerda coloca uma mina junto ao segundo 2; o par da direita coloca uma junto ao primeiro 2. Então **as duas minas ficam junto aos 2**, e os 1, já satisfeitos, deixam seguros os quadrados ao lado deles.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11122111", "........"],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Uma borda de quadrados fechados acima dos números 1, 1, 1, 2, 2, 1, 1, 1. Em volta do 1-2-2-1 marcado, os dois quadrados junto aos 2 são minas, e os dois quadrados de cada lado são seguros.",
          caption:
            "1-2-2-1 resolvido: minas junto aos 2 e quatro quadrados seguros em volta.",
        },
        {
          type: "tip",
          text: "Um jeito fácil de lembrar os dois: no 1-2-1 as minas ficam embaixo dos **1**, no 1-2-2-1 elas ficam embaixo dos **2**.",
        },
      ],
    },
    {
      heading: "1-1 na parede",
      blocks: [
        {
          type: "p",
          text: "Um número encostado na borda do tabuleiro toca menos quadrados, e isso o deixa poderoso. Um 1 na ponta toca só dois quadrados fechados. O 1 ao lado dele toca esses mesmos dois e mais um. A mina dele já está nos dois primeiros, então **o terceiro quadrado da linha é seguro**. Abra-o, e o número novo normalmente resolve o canto inteiro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S###", "111111", "......"],
            focus: ["1,0", "1,1"],
          },
          alt: "A borda esquerda do tabuleiro. Quadrados fechados correm por cima, acima de uma fileira de 1. Os dois primeiros 1 estão marcados, e o terceiro quadrado fechado a partir da borda está marcado como seguro.",
          caption:
            "O lado esquerdo desta imagem é a borda do tabuleiro: o 1-1 encostado nela deixa seguro o terceiro quadrado.",
        },
        {
          type: "p",
          text: "O mesmo acontece ao lado de qualquer quadrado aberto, não só na borda do tabuleiro: o que importa é que o primeiro número toque só dois quadrados fechados.",
        },
      ],
    },
    {
      heading: "Bandeiras primeiro: padrões disfarçados",
      blocks: [
        {
          type: "p",
          text: "Os tabuleiros de verdade são mais bagunçados que as tabelas de padrões. Os números de uma borda muitas vezes também tocam uma mina que você já achou do outro lado. Antes de procurar um padrão, **desconte as bandeiras**: um 3 que toca uma bandeira é na verdade um 2 para os quadrados que sobram. Isso costuma se chamar **redução**, e revela padrões escondidos o tempo todo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##SMSMS##", "111232111", "...1F1..."],
            focus: ["1,3", "1,4", "1,5"],
          },
          alt: "Uma borda de quadrados fechados acima dos números 1, 1, 1, 2, 3, 2, 1, 1, 1, com uma mina marcada com bandeira logo abaixo do 3. Os números 2-3-2 marcados tocam a bandeira; descontando-a, eles viram 1-2-1, então os quadrados acima dos 2 são minas, e o quadrado acima do 3 e os dos lados são seguros.",
          caption:
            "O 2-3-2 marcado toca a bandeira de baixo. Desconte-a e ele vira 1-2-1.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11233111", "..1F1..."],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Uma borda acima dos números 1, 1, 2, 3, 3, 1, 1, 1, com uma mina marcada com bandeira abaixo do primeiro 3. No 2-3-3-1 marcado, os três primeiros tocam a bandeira, então viram 1-2-2-1, o que coloca as minas junto aos 3.",
          caption:
            "Aqui a bandeira toca o 2 e os dois 3, mas não o último 1: 2-3-3-1 vira 1-2-2-1.",
        },
        {
          type: "p",
          text: "Confira quais números a bandeira realmente toca. Na segunda imagem, o último 1 está longe demais, então mantém o seu valor; só os três primeiros números diminuem um.",
        },
      ],
    },
    {
      heading: "1-2-2-2-1: o padrão que só resolve pela metade",
      blocks: [
        {
          type: "p",
          text: "Nem todo formato dá uma resposta completa. Um 1-2-2-2-1 numa borda reta tem exatamente dois jeitos de distribuir as minas, e eles só concordam em três quadrados: o que fica ao lado do **2 do meio é sempre mina**, e os quadrados depois de cada ponta do padrão são sempre seguros. Os outros quatro quadrados formam pares: ou o segundo e o quinto são minas, ou o terceiro e o sexto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["S##M##S", "1122211", "......."],
            focus: ["1,1", "1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Uma borda de quadrados fechados acima dos números 1, 1, 2, 2, 2, 1, 1. Em volta do 1-2-2-2-1 marcado, o quadrado ao lado do 2 do meio é mina, os dois quadrados logo fora do padrão são seguros, e os quatro quadrados do meio ficam fechados porque ainda não dá para decidir.",
          caption:
            "Só a mina do meio e os dois quadrados seguros de fora são certos. Os quatro quadrados fechados precisam de ajuda de outro lugar.",
        },
        {
          type: "p",
          text: "Então pegue o que é certo (marque a mina do meio, abra os dois quadrados seguros) e deixe os números novos decidirem o resto. A lição vale além deste formato: um padrão só é padrão se obriga uma resposta. Quando um formato parecer conhecido, mas você conseguir desenhar duas distribuições de minas diferentes que combinam, continue procurando em outro lugar.",
        },
      ],
    },
    {
      heading: "Treine os padrões",
      blocks: [
        {
          type: "p",
          text: "No GameLake todo tabuleiro é gerado para ser resolvido com lógica desde o primeiro toque, o que faz dele um bom lugar para treinar esses formatos: quando você travar, sempre existe uma dedução. Toque em **Me ensina** e o Hops marca os números para ler e os quadrados que eles decidem, e depois explica o porquê em palavras simples, do mesmo jeito que os diagramas desta página.",
        },
        {
          type: "ol",
          items: [
            "Jogue no **Fácil** (9×9, 10 baiacus) até enxergar o 1-2-1 e o 1-2-2-1 sem contar.",
            "Passe para o **Médio** (14×10, 21 baiacus) e crie o hábito de descontar as bandeiras antes de procurar qualquer padrão.",
            "No **Difícil** (18×12, 36 baiacus), procure primeiro os pares 1-2: eles são os mais comuns e destravam o resto.",
          ],
        },
        {
          type: "p",
          text: "Para as regras completas e a origem do jogo, veja [regras e história do Campo Minado](/pt/guias/regras-e-historia-do-campo-minado/).",
        },
      ],
    },
  ],
  faq: [
    [
      "O que significa 1-2-1 no Campo Minado?",
      "Numa linha reta de quadrados fechados, as minas ficam junto aos dois 1, e o quadrado junto ao 2 é seguro.",
    ],
    [
      "O que significa 1-2-2-1 no Campo Minado?",
      "Numa linha reta de quadrados fechados, as duas minas ficam junto aos 2, e os quadrados junto aos 1 são seguros.",
    ],
    [
      "O que é redução no Campo Minado?",
      "Descontar de cada número as minas que você já conhece. Um 3 que toca uma bandeira funciona como um 2 para os outros quadrados, o que muitas vezes revela um padrão conhecido.",
    ],
    [
      "Os padrões do Campo Minado funcionam na vertical?",
      "Funcionam. Os padrões valem em qualquer direção ao longo de uma borda reta: linhas, colunas e junto à borda do tabuleiro.",
    ],
    [
      "Todo padrão resolve tudo?",
      "Não. Um 1-2-2-2-1, por exemplo, só prova a mina do meio e os quadrados depois das pontas. Os outros quadrados precisam de informação de outros números.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
    "nonogram-techniques",
  ],
};

export default article;
