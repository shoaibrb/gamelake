import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "water-sort-puzzle-tips",
  slug: "dicas-water-sort",
  game: "watersort",
  title: "Dicas de Water Sort: como passar de qualquer fase",
  seoTitle: "Dicas de Water Sort: como resolver qualquer fase | GameLake",
  description:
    "Como resolver as fases do Water Sort: guarde o pote vazio, veja o que cada despejo revela, termine potes cedo e use Desfazer, + Pote e Me ensina se travar.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para resolver uma fase de Water Sort, mantenha um **pote vazio** livre pelo máximo de tempo possível e, antes de cada despejo, veja **qual cor ele vai revelar** e para onde essa cor pode ir depois. Termine um pote sempre que um despejo o completar, não divida uma cor entre vários potes e desfaça cedo em vez de tarde. No GameLake toda fase é conferida antes por um solucionador, então sempre existe uma saída.",
  sections: [
    {
      heading: "As regras em 30 segundos",
      blocks: [
        {
          type: "ul",
          items: [
            "Toque em um pote para pegá-lo e depois toque em outro para despejar nele.",
            "A água só cai sobre a **mesma cor** ou em um **pote vazio**.",
            "Cada pote tem **4 camadas**. Todas as camadas da cor de cima são despejadas juntas, quantas couberem; o resto fica para trás.",
            "Um pote cheio de uma só cor ganha uma tampa de vitória-régia e fica pronto. Coloque cada cor no seu próprio pote para vencer.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[0, 2, 1, 1], [3, 1], []],
            pour: [0, 1],
          },
          alt: "Três potes. O primeiro tem camadas vermelha, azul e duas amarelas em cima. O segundo tem verde com uma amarela em cima. O terceiro está vazio. Uma seta mostra um despejo do primeiro pote para o segundo.",
          caption:
            "As duas camadas amarelas caem juntas sobre o amarelo e enchem o segundo pote. Despejar amarelo sobre verde não seria permitido.",
        },
        {
          type: "p",
          text: "Se o pote de destino só tem espaço para parte da cor de cima, só essa parte se move. Três amarelos despejados num pote com um espaço livre movem um amarelo e deixam dois para trás, o que raramente é o que você quer.",
        },
      ],
    },
    {
      heading: "Dica 1: guarde o seu pote vazio",
      blocks: [
        {
          type: "p",
          text: "Toda fase do GameLake começa com **dois potes vazios**, e eles são a coisa mais valiosa do tabuleiro. Um pote vazio é o único lugar onde dá para colocar uma cor que não tem para onde ir, então é com ele que você desenterra camadas escondidas.",
        },
        {
          type: "p",
          text: "Tente não encher um pote vazio com uma cor que vai ficar parada ali. Um bom uso de um pote vazio é um despejo que deixa você esvaziá-lo de novo logo, ou um que começa um pote que você consegue terminar: a mesma cor saindo de dois ou três outros potes nos próximos despejos.",
        },
      ],
    },
    {
      heading: "Dica 2: veja o que cada despejo revela",
      blocks: [
        {
          type: "p",
          text: "Cada despejo revela a camada de baixo. Antes de despejar, pergunte: quando esta cor sair, para onde vai a cor que está embaixo dela? Se a resposta for \"para lugar nenhum\", o despejo talvez só mude o problema de lugar. Se a cor de baixo puder ir direto para uma cor igual, normalmente o despejo é bom.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0, 4], [3, 0], []],
                pour: [0, 2],
              },
              alt: "O primeiro pote tem azul, vermelho, vermelho e roxo em cima. O segundo tem verde e vermelho. O terceiro está vazio. Uma seta mostra o roxo sendo despejado no pote vazio.",
              caption: "Estacione o roxo no pote vazio...",
            },
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0], [3, 0], [4]],
                pour: [0, 1],
              },
              alt: "Agora o primeiro pote tem duas camadas vermelhas em cima, e uma seta mostra as duas sendo despejadas sobre o vermelho do segundo pote.",
              caption:
                "...e os dois vermelhos que ele escondia podem se juntar ao outro vermelho.",
            },
          ],
        },
        {
          type: "p",
          text: "É exatamente assim que o **Me ensina** explica um despejo como esse: \"Use o pote vazio para liberar o vermelho que está embaixo: despeje o roxo nele.\"",
        },
      ],
    },
    {
      heading: "Dica 3: termine os potes quando puder",
      blocks: [
        {
          type: "p",
          text: "Um despejo que completa um pote quase sempre vale a pena. Um pote pronto sai do caminho de vez, nunca mais pode ser bloqueado, e sobra uma cor a menos para pensar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [
              [1, 1, 1],
              [2, 0, 1],
              [0, 0, 2],
            ],
            pour: [1, 0],
            good: [0],
          },
          alt: "O primeiro pote tem três camadas amarelas. O segundo tem azul, vermelho e um amarelo em cima. Uma seta mostra o amarelo sendo despejado no primeiro pote, que fica cheio de amarelo.",
          caption:
            "Um despejo completa o pote amarelo, e ele ganha a sua tampa de vitória-régia.",
        },
      ],
    },
    {
      heading: "Dica 4: mantenha cada cor junta",
      blocks: [
        {
          type: "p",
          text: "Espalhar uma cor por dois potes pela metade custa despejos extras depois, porque você vai ter que juntá-la de novo, e ainda gasta espaço de que você precisa para outras cores. Quando dois potes têm a mesma cor em cima, despeje a **pilha menor sobre a maior**, para que a pilha maior vire a casa daquela cor.",
        },
        {
          type: "p",
          text: "Uma cor bem no **fundo** de um pote é uma candidata natural a ser a cor final daquele pote: quando tudo o que está em cima dela sair, as outras camadas dessa cor podem ser despejadas direto ali.",
        },
      ],
    },
    {
      heading: "Dica 5: pense dois ou três despejos à frente",
      blocks: [
        {
          type: "ol",
          items: [
            "Procure despejos que completam um pote. Faça esses primeiro.",
            "Procure despejos sobre uma cor igual que também revelem uma cor que tem para onde ir.",
            "Só então use um pote vazio, e escolha o despejo que libera a camada mais útil embaixo.",
            "Se todas as opções deixam você sem pote vazio e sem cores iguais em cima, pare e desfaça antes de ficar encurralado.",
          ],
        },
        {
          type: "tip",
          text: "Menos despejos dão mais estrelas. Iguale a melhor linha do Hops (o **par** da fase) para ganhar três estrelas; ficando até mais ou menos um quarto acima do par, mais um, você ainda ganha duas.",
        },
      ],
    },
    {
      heading: "Quando travar: Desfazer, + Pote, Reiniciar ou Me ensina",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Cores", "Desfazer por fase", "+ Pote"],
          rows: [
            ["Fácil", "4–5", "5", "Sim, uma vez por fase"],
            ["Médio", "7–8", "3", "Sim, uma vez por fase"],
            ["Difícil", "10–12", "1", "Não"],
            ["Diário", "9", "2", "Não"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Desfazer** volta o último despejo. Você só tem alguns por fase, então use para voltar de um erro, não para explorar.",
            "**+ Pote** adiciona um pote vazio extra no Fácil e no Médio. Ele ajuda muito num tabuleiro cheio, então guarde para quando precisar de verdade.",
            "**Reiniciar** volta a fase para o começo e devolve os seus Desfazer.",
            "**Me ensina** calcula uma linha vencedora a partir de onde você está e explica o próximo despejo em palavras simples. Se não houver mais linha vencedora, ele avisa, para você saber que precisa desfazer ou reiniciar.",
          ],
        },
      ],
    },
    {
      heading: "Toda fase de Water Sort tem solução?",
      blocks: [
        {
          type: "p",
          text: "No GameLake, sim. Cada fase é distribuída ao acaso e depois um solucionador procura um jeito de ordená-la antes que você a veja. As fases que o solucionador não consegue ordenar, e as fáceis demais, são descartadas. O número de despejos da melhor linha do solucionador vira o par da fase. Isso quer dizer que, se você travou, a fase não está com defeito: um despejo anterior tirou você do caminho da vitória, e o Desfazer, o Reiniciar ou o Me ensina colocam você de volta nele.",
        },
        {
          type: "p",
          text: "Daltônicos podem ordenar pela forma: cada cor tem o seu próprio símbolo em cada camada, como coração, estrela, gota, folha ou lua.",
        },
      ],
    },
  ],
  faq: [
    [
      "Toda fase de Water Sort tem solução?",
      "No GameLake, sim. Cada fase é conferida por um solucionador antes de você jogar, então sempre existe uma linha vencedora desde o começo.",
    ],
    [
      "Quantas camadas cabem em cada pote?",
      "Quatro. Um pote com quatro camadas de uma só cor está pronto e ganha uma tampa de vitória-régia.",
    ],
    [
      "Dá para despejar sobre uma cor diferente no Water Sort?",
      "Não. A água só cai sobre a mesma cor ou em um pote vazio.",
    ],
    [
      "O que fazer quando travar no Water Sort?",
      "Desfaça alguns despejos, adicione o pote extra no Fácil ou no Médio, ou reinicie. O Me ensina mostra um despejo que ainda leva à vitória, ou avisa que não há mais linha vencedora.",
    ],
    [
      "Como ganhar três estrelas?",
      "Resolva a fase com tantos despejos quanto a melhor linha do Hops (o par), ou menos. Alguns despejos acima do par ainda dão duas estrelas.",
    ],
  ],
  related: [
    "how-to-play-water-sort-puzzle",
    "block-puzzle-tips",
    "how-to-solve-nonograms",
  ],
};

export default article;
