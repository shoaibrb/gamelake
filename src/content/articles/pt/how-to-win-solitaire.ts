import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-solitaire",
  slug: "como-ganhar-na-paciencia",
  game: "solitaire",
  title: "Como ganhar na Paciência: 10 estratégias que funcionam",
  seoTitle: "Como ganhar na Paciência: 10 estratégias | GameLake",
  description:
    "Vire primeiro as cartas fechadas, guarde as colunas vazias para os Reis e não tenha pressa com as fundações. Dez estratégias para ganhar mais na Paciência.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganhar mais partidas de Paciência, concentre-se em **virar as cartas fechadas**, principalmente nas colunas mais compridas. Prefira jogadas na mesa a comprar do monte, só esvazie uma coluna quando tiver um **Rei** pronto para ocupá-la e não tenha pressa de mandar cartas para as fundações enquanto ainda precisar delas para segurar outras cartas.",
  sections: [
    {
      heading: "Por que algumas partidas estão perdidas antes de começar",
      blocks: [
        {
          type: "p",
          text: "Nem toda mão de Paciência (a Klondike clássica) tem solução. Às vezes as cartas de que você precisa estão enterradas umas embaixo das outras de um jeito que nenhuma sequência de jogadas consegue desembaraçar, mesmo jogando com perfeição. Então não se julgue por cada partida: julgue-se por quantas partidas possíveis você termina.",
        },
        {
          type: "p",
          text: "No GameLake esse problema não existe: toda mão foi conferida por um solucionador de computador antes de chegar até você, então sempre existe um jeito de ganhar. Se você travou, é a estratégia, não as cartas.",
        },
        {
          type: "p",
          text: "Ainda não conhece a disposição das cartas? Comece por [como montar a Paciência](/pt/guias/como-montar-paciencia/), que explica as regras.",
        },
      ],
    },
    {
      heading: "As 10 estratégias",
      blocks: [
        {
          type: "h3",
          text: "1. Vire primeiro as cartas fechadas",
        },
        {
          type: "p",
          text: "As 21 cartas viradas para baixo na mesa são o que deixa a Paciência difícil. Cada jogada que vira uma delas dá informação nova e novas opções. Quando tiver que escolher entre duas jogadas, fique com a que revela uma carta escondida.",
        },
        {
          type: "h3",
          text: "2. Trabalhe nas colunas maiores",
        },
        {
          type: "p",
          text: "As colunas da direita começam com até seis cartas escondidas. Liberá-las cedo importa mais do que limpar as colunas curtas da esquerda, porque é nessas pilhas fundas que as cartas de que você precisa mais provavelmente estão presas.",
        },
        {
          type: "h3",
          text: "3. Jogue na mesa antes de comprar do monte",
        },
        {
          type: "p",
          text: "Antes de virar uma carta do monte, faça todas as jogadas úteis nas colunas. O monte vai continuar ali; já uma chance de reorganizar a mesa pode sumir depois que você joga uma carta do descarte no lugar de que precisava.",
        },
        {
          type: "h3",
          text: "4. Não esvazie uma coluna sem um Rei para ocupá-la",
        },
        {
          type: "p",
          text: "Só um Rei pode ir para uma coluna vazia. Um espaço vazio sem nenhum Rei disponível é desperdício. Planeje ao contrário: quando aparecer um Rei, abra uma coluna para ele.",
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "kingSpace" },
          alt: "Uma coluna vazia da mesa à esquerda e um Rei de copas com uma Dama de paus em cima, à direita. Uma seta mostra o Rei e a sua sequência indo para a coluna vazia.",
          caption:
            "Uma coluna vazia só aceita um Rei, ou uma sequência que comece com um.",
        },
        {
          type: "h3",
          text: "5. Escolha o Rei certo",
        },
        {
          type: "p",
          text: "Se puder escolher entre Reis para uma coluna vazia, veja o que está esperando. Se houver uma Dama vermelha pronta para se mover, um Rei preto dá um lugar para ela; se as cartas de que você precisa são Damas pretas, escolha um Rei vermelho.",
        },
        {
          type: "h3",
          text: "6. Não tenha pressa com as fundações",
        },
        {
          type: "p",
          text: "Ases e 2 devem subir na hora. Daí para cima, pense antes de mandar uma carta para uma fundação: um 5 vermelho na mesa pode ser o único lugar para estacionar um 4 preto que está bloqueando uma carta escondida. Uma boa regra prática é subir uma carta quando as duas cartas de cor oposta e um valor abaixo já estiverem nas fundações, porque aí ninguém mais vai precisar ser colocado sobre ela.",
        },
        {
          type: "h3",
          text: "7. Monte sequências que deixem as cores flexíveis",
        },
        {
          type: "p",
          text: "Quando puder colocar uma carta sobre uma de duas cartas que combinam (por exemplo, um 9 preto sobre o 10 de copas ou o 10 de ouros), escolha aquela cuja jogada destrava alguma coisa, normalmente o 10 que está em cima de cartas escondidas.",
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "build" },
          alt: "Uma coluna com duas cartas viradas para baixo e uma sequência de Rei de espadas, Dama de copas, Valete de paus e 10 de ouros. Um 9 de espadas ao lado está indo para cima do 10 de ouros.",
          caption:
            "Montando em ordem decrescente e cores alternadas: o 9 preto vai sobre o 10 vermelho.",
        },
        {
          type: "h3",
          text: "8. Mova partes de sequências quando ajudar",
        },
        {
          type: "p",
          text: "Você não precisa mover uma sequência inteira. Dividir uma, por exemplo levando só o 9 e o 8 de uma sequência longa para outro 10, pode liberar a carta de baixo para uma fundação ou outra coluna.",
        },
        {
          type: "h3",
          text: "9. No Comprar 3, pense na ordem do monte",
        },
        {
          type: "p",
          text: "Comprando de 3 em 3, jogar uma carta do descarte muda quais cartas aparecem na próxima volta. Se uma carta de que você precisa está presa no meio de um grupo de três, jogar uma carta do descarte agora muda a ordem e pode trazê-la para cima na volta seguinte.",
        },
        {
          type: "h3",
          text: "10. Use o Desfazer e o Me ensina para aprender",
        },
        {
          type: "p",
          text: "No GameLake, o Desfazer e o Me ensina estão sempre disponíveis. Não é trapaça se você usar para aprender: teste um caminho e, se ele não levar a nada, volte e compare. Logo você vai enxergar sozinho as jogadas que importam.",
        },
      ],
    },
    {
      heading: "Uma lista para cada jogada",
      blocks: [
        {
          type: "p",
          text: "Quando estiver em dúvida, percorra esta lista e faça a primeira coisa que se aplicar:",
        },
        {
          type: "ol",
          items: [
            "Mande qualquer Ás ou 2 para as fundações.",
            "Faça uma jogada na mesa que vire uma carta fechada (começando pela coluna maior).",
            "Leve um Rei para uma coluna vazia, se isso liberar alguma coisa.",
            "Faça uma jogada na mesa que prepare uma das anteriores para a próxima vez.",
            "Jogue uma carta do descarte na mesa ou nas fundações, se ajudar.",
            "Só então vire a próxima carta do monte.",
          ],
        },
      ],
    },
    {
      heading: "Erros comuns",
      blocks: [
        {
          type: "ul",
          items: [
            "**Comprar no piloto automático.** Virar cartas do monte antes de olhar a mesa é o jeito mais comum de perder uma jogada vencedora.",
            "**Esvaziar uma coluna à toa.** Uma coluna vazia sem um Rei para ocupá-la não ajuda.",
            "**Mandar tudo para as fundações.** Cartas nas fundações não ajudam mais a montar sequências.",
            "**Esquecer as colunas da direita.** É lá que está a maioria das cartas escondidas.",
          ],
        },
        {
          type: "p",
          text: "Comece no Fácil (comprar 1) para treinar essas ideias, depois tente o Médio e o Difícil (comprar 3), ou a mão do Diário, que é a mesma para todo mundo naquele dia e tem o seu próprio ranking.",
        },
      ],
    },
  ],
  faq: [
    [
      "Toda partida de Paciência tem solução?",
      "Não. Algumas mãos aleatórias de Klondike não têm solução nem jogando com perfeição. No GameLake, toda mão é conferida antes por um solucionador, então toda partida que você recebe pode ser vencida.",
    ],
    [
      "A Paciência é sorte ou habilidade?",
      "As duas coisas. A mão decide se a partida tem solução, mas boas decisões vencem muito mais partidas possíveis do que jogar de qualquer jeito.",
    ],
    [
      "Devo sempre mandar as cartas para a fundação?",
      "Ases e 2, sim. Cartas mais altas, só quando você não for precisar delas na mesa para segurar uma carta mais baixa de cor oposta.",
    ],
    [
      "O que é mais fácil, comprar 1 ou comprar 3?",
      "Comprar 1. Você vê todas as cartas do monte a cada volta. Comprando 3, você só vê uma carta a cada três, a não ser que jogue algumas delas.",
    ],
    [
      "Qual é a dica mais importante da Paciência?",
      "Vire as cartas fechadas sempre que puder, começando pelas colunas maiores. As cartas escondidas são o que trava a maioria das partidas.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-set-up-solitaire",
    "how-to-win-minesweeper",
    "sudoku-when-stuck",
  ],
};

export default article;
