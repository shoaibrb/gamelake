import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-2048",
  slug: "como-ganhar-no-2048",
  game: "2048",
  title: "Como ganhar no 2048: a estratégia do canto",
  seoTitle: "Como ganhar no 2048: a estratégia do canto | GameLake",
  description:
    "Vença o 2048 com a estratégia do canto: deixe a maior peça num canto, monte uma corrente em cobrinha, evite a jogada que a estraga e recupere rápido.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganhar no 2048, mantenha a sua maior peça em **um canto** e monte uma corrente de peças cada vez menores que se afasta dele em zigue-zague pela borda. Deslize quase sempre nas **duas direções** que empurram para esse canto, use uma terceira só quando precisar e evite a quarta, porque ela arrasta a sua peça grande para fora. Mantenha a fileira da borda cheia para ela não deslizar.",
  sections: [
    {
      heading: "Por que a estratégia do canto funciona",
      blocks: [
        {
          type: "p",
          text: "Cada jogada acrescenta um novo 2 ou 4 ao tabuleiro, e só peças iguais se juntam. O problema são as peças grandes: elas demoram para encontrar um par e, enquanto esperam, ocupam espaço. Se ficarem no meio, dividem o tabuleiro em bolsões pequenos onde as peças novas ficam presas.",
        },
        {
          type: "p",
          text: "Coloque a maior peça num canto e ela só encosta em duas vizinhas. Alinhe as próximas maiores ao lado dela, em ordem, e cada junção que você faz alimenta a corrente: um 64 novo se junta ao 64 do fim da linha, esse 128 se junta ao 128 ao lado, e assim por diante até tudo rolar para o canto. O resto do tabuleiro fica livre para as peças pequenas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 0, 0, 0],
              [2, 0, 0, 2],
              [4, 8, 16, 32],
              [512, 256, 128, 64],
            ],
            chain: [
              "1,0",
              "2,0",
              "2,1",
              "2,2",
              "2,3",
              "3,3",
              "3,2",
              "3,1",
              "3,0",
            ],
            good: ["3,0"],
          },
          alt: "Um tabuleiro 4 por 4. A linha de baixo tem 512, 256, 128, 64, da esquerda para a direita. A linha de cima dela tem 4, 8, 16, 32. Acima do 4 há um 2. Uma linha vai do 2, desce pelo 4, segue para a direita até o 32, desce até o 64 e volta para a esquerda pela linha de baixo até o 512 no canto inferior esquerdo, que está marcado.",
          caption:
            "Um tabuleiro saudável: o 512 fica no canto e as peças se afastam dele em zigue-zague, cada uma a metade da anterior.",
        },
      ],
    },
    {
      heading: "Passo 1: escolha um canto e duas direções",
      blocks: [
        {
          type: "p",
          text: "Qualquer canto serve; só fique com o que escolher a partida inteira. Este guia usa o canto **inferior esquerdo**, então os seus dois deslizes principais são **para baixo** e **para a esquerda**. Cada direção tem uma função:",
        },
        {
          type: "table",
          head: ["Deslize", "Quando usar (canto inferior esquerdo)"],
          rows: [
            ["Para baixo", "Jogada principal. Mantém a linha de baixo cheia."],
            ["Para a esquerda", "Jogada principal. Empurra a linha de baixo para o canto."],
            [
              "Para a direita",
              "Só quando baixo e esquerda não movem nada, e só se a linha de baixo estiver cheia.",
            ],
            ["Para cima", "Último recurso. Levanta a linha de baixo inteira da borda."],
          ],
        },
        {
          type: "p",
          text: "Alterne baixo e esquerda a maior parte do tempo. Quando nenhum dos dois mover nada, você vai precisar da direita. A direita é segura quando a linha de baixo está **cheia e sem vizinhas iguais**, porque uma linha cheia sem nada para juntar não desliza para o lado. Se a linha de baixo tiver um buraco, a direita arrasta a sua peça grande para fora do canto.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [0, 0, 0, 2],
                  [0, 4, 8, 2],
                  [512, 256, 128, 64],
                ],
                swipe: "right",
                after: true,
                good: ["3,0"],
              },
              alt: "Depois de deslizar para a direita com a linha de baixo cheia, ela continua 512, 256, 128, 64. Só as peças pequenas de cima foram para a direita.",
              caption:
                "Linha de baixo cheia: deslizar para a direita só move as peças pequenas. O 512 fica onde está.",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 2],
                  [0, 0, 4, 8],
                  [2, 4, 16, 32],
                  [0, 0, 512, 256],
                ],
                swipe: "right",
                after: true,
                bad: ["3,2"],
              },
              alt: "Depois de deslizar para a direita com dois buracos na linha de baixo, o 512 e o 256 foram para a direita, deixando vazio o canto inferior esquerdo.",
              caption:
                "Buracos na linha de baixo: o mesmo deslize tira o 512 do canto.",
            },
          ],
        },
      ],
    },
    {
      heading: "Passo 2: monte a corrente em cobrinha",
      blocks: [
        {
          type: "p",
          text: "Preencha a linha de baixo em ordem decrescente a partir do canto: a maior, depois a metade dela, depois a metade de novo. Quando a linha de baixo estiver cheia, continue na linha de cima, mas **inverta a direção** para a corrente dobrar como uma cobrinha: a linha de cima começa sobre a menor peça de baixo e vai diminuindo enquanto volta para o lado do seu canto.",
        },
        {
          type: "p",
          text: "Esse zigue-zague é o que faz as junções caírem em cascata. Faça uma peça igual à do fim da corrente e a linha inteira pode desabar para o canto, um deslize de cada vez:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 64],
                  [512, 256, 128, 64],
                ],
                swipe: "down",
                good: ["2,3", "3,3"],
              },
              alt: "A linha de baixo tem 512, 256, 128, 64 e há um segundo 64 logo acima do último. Os dois 64 estão marcados.",
              caption: "Dois 64 se encontram no fim da corrente. Deslize para baixo...",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 0],
                  [1024, 0, 0, 0],
                ],
                good: ["3,0"],
              },
              alt: "Agora a linha de baixo tem um único 1024 no canto.",
              caption:
                "...depois esquerda, esquerda, esquerda: 128, 256 e 512 se juntam um a um num 1024 (sem mostrar as peças novas).",
            },
          ],
        },
        {
          type: "tip",
          text: "Antes de cada deslize, olhe o **fim** da corrente, não o canto. A peça do fim é a próxima que você vai alimentar. Trabalhe para fazer o par dela por perto, na linha de cima.",
        },
      ],
    },
    {
      heading: "Passo 3: jogadas a evitar",
      blocks: [
        {
          type: "ul",
          items: [
            "**A quarta direção.** Com o canto inferior esquerdo, para cima levanta a linha de baixo inteira, e uma peça nova pode cair no canto vazio. Use só quando for a única jogada possível.",
            "**Deslizar para a direita com buracos na linha de baixo.** Isso afasta a peça grande (veja o diagrama acima). Se puder, preencha o buraco antes com um deslize para baixo.",
            "**Correr atrás de junções no meio.** Uma junção que não alimenta a corrente muitas vezes espalha as peças e ocupa o espaço de que você precisa.",
            "**Deixar uma peça pequena dentro da corrente.** Um 2 preso entre um 256 e um 128 trava a cascata até você resolvê-lo.",
            "**Deslizar no piloto automático.** Ficar só em baixo-esquerda-baixo-esquerda funciona por um tempo, depois enche o tabuleiro de lixo. Vá com calma quando o tabuleiro estiver pela metade.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 2, 0, 0],
              [4, 0, 2, 0],
              [8, 16, 4, 32],
              [512, 256, 2, 128],
            ],
            good: ["3,0"],
            bad: ["3,2"],
          },
          alt: "A linha de baixo tem 512, 256, 2, 128. O 2 está marcado em laranja porque está dentro da corrente.",
          caption:
            "Um 2 preso quebra a corrente. Faça-o crescer rápido (2 para 4 para 8...) ou ele vai travar todas as junções atrás dele.",
        },
      ],
    },
    {
      heading: "Passo 4: como se recuperar quando algo dá errado",
      blocks: [
        {
          type: "p",
          text: "Até bons jogadores são obrigados a fazer um deslize ruim. O que importa é a jogada seguinte:",
        },
        {
          type: "ol",
          items: [
            "**A peça grande saiu do canto?** Deslize de volta para o canto na hora, antes que uma peça nova caia ali. Muitas vezes ela volta direitinho.",
            "**Uma peça pequena caiu no seu canto?** Calma. Faça essa peça crescer com as peças ao lado até ela igualar a vizinha, ou troque de canto para o vizinho se a peça grande foi parar lá. Mudar de canto uma vez tudo bem; ficar trocando de um lado para o outro, não.",
            "**Corrente quebrada por uma peça presa?** Faça o par dessa peça na linha de cima e junte-a para baixo. Conserte a corrente pela ponta mais perto do problema.",
            "**Tabuleiro quase cheio?** Procure a jogada que junta mais peças, mesmo que não seja uma das suas duas direções principais. Espaço vale mais que arrumação quando você está quase perdendo.",
          ],
        },
        {
          type: "p",
          text: "No **Fácil** e no **Médio** do GameLake, o **Desfazer** volta a sua última jogada. Use para voltar de um deslize que tirou a sua peça grande do canto. O Difícil e o Diário não têm desfazer, então recompensam quem joga devagar.",
        },
      ],
    },
    {
      heading: "Quanto tempo leva para chegar ao 2048?",
      blocks: [
        {
          type: "p",
          text: "Cada jogada acrescenta só um 2 ou um 4 (um 4 mais ou menos uma vez em cada dez), então as peças do tabuleiro somam cerca de 2,2 a mais depois de cada jogada. Para ter uma peça de 2048 você precisa de pelo menos 2.048 no tabuleiro, o que significa **cerca de 900 a 1.000 jogadas**. É por isso que paciência e um padrão firme vencem deslizes espertos.",
        },
        {
          type: "p",
          text: "Cada junção vale o valor da peça nova, então montar uma peça de 2048 a partir de 2 vale cerca de 20.000 pontos sozinho. Se a sua pontuação está perto de 20.000, você está perto.",
        },
      ],
    },
    {
      heading: "Treinando no GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Tabuleiro", "Desfazer"],
          rows: [
            ["Fácil", "5×5", "Sim, a última jogada"],
            ["Médio", "4×4", "Sim, a última jogada"],
            ["Difícil", "4×4", "Não"],
            ["Diário", "4×4, as mesmas peças novas para todos", "Não"],
          ],
        },
        {
          type: "p",
          text: "Comece no Fácil: o tabuleiro 5×5 tem nove quadrados a mais, então dá para treinar o canto e a corrente sem ser esmagado. Passe para o Médio quando chegar ao 2048 lá. Quando fizer 2048, você pode tocar em **Continuar** e seguir atrás do 4096 exatamente com o mesmo método. Prefere as peças bege do original? Ligue o **Visual clássico**.",
        },
        {
          type: "p",
          text: "Está começando agora? Leia antes [como jogar 2048](/pt/guias/como-jogar-2048/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia para o 2048?",
      "Mantenha a sua maior peça num canto, alinhe as próximas maiores pela borda em ordem decrescente, como uma cobrinha, e deslize quase sempre nas duas direções que empurram para esse canto.",
    ],
    [
      "Qual é o melhor canto no 2048?",
      "Nenhum é melhor que os outros. O que importa é escolher um e ficar com ele, para sempre saber quais são as duas direções seguras.",
    ],
    [
      "Para qual direção nunca se deve deslizar no 2048?",
      "Para a que tira a sua peça grande da borda. Com o canto inferior esquerdo, é para cima. Use só quando nenhuma outra jogada for possível.",
    ],
    [
      "Dá para ganhar sempre no 2048?",
      "Não. As peças novas aparecem em lugares aleatórios, então uma partida pode dar errado mesmo jogando bem. Mesmo assim, a estratégia do canto vence muito mais do que deslizar ao acaso.",
    ],
    [
      "Quantas jogadas são precisas para chegar ao 2048?",
      "Cerca de 900 a 1.000. Cada jogada acrescenta só um 2 ou um 4, e as peças do tabuleiro precisam somar pelo menos 2.048.",
    ],
    [
      "Dá para continuar jogando depois do 2048?",
      "Dá. No GameLake, toque em Continuar depois que a peça de 2048 aparecer e mire no 4096 usando o mesmo canto e a mesma corrente.",
    ],
  ],
  related: ["how-to-play-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
