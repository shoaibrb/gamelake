import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-strategy",
  slug: "estrategia-spades",
  game: "spades",
  title: "Estratégia de Spades: como apostar e ganhar mais mãos",
  seoTitle: "Estratégia de Spades: como apostar e ganhar | GameLake",
  description:
    "Estratégia de Spades que funciona: contar vazas e apostar, quando apostar Nil, proteger o Nil do parceiro, evitar sobras e derrubar a outra dupla.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para apostar bem no Spades, **conte suas vazas garantidas**: ases, reis com pelo menos outra carta do naipe e espadas altas, e some mais ou menos uma vaza por ter muitas espadas ou um naipe que você possa cortar. **Aposte um pouco de menos em vez de mais**: não cumprir custa 10 pontos por vaza, e uma vaza a mais só custa uma sobra. Na hora de jogar, **faça primeiro o contrato e depois pare de ganhar vazas**, e trabalhe com o parceiro para derrubar a outra dupla quando ela apostar alto.",
  sections: [
    {
      heading: "Contar as vazas antes de apostar",
      blocks: [
        {
          type: "p",
          text: "Um bom Spades começa com uma conta honesta. Passe pela sua mão naipe por naipe e conte uma vaza para cada carta que quase com certeza vai ganhar:",
        },
        {
          type: "table",
          head: ["Cartas", "Vazas", "Por quê"],
          rows: [
            ["Ás (fora de espadas)", "1", "Ganha a primeira rodada do naipe, a não ser que alguém corte"],
            ["Rei com mais 1+ carta", "½ – 1", "Ganha se o ás já saiu ou é jogado antes"],
            ["Rei sozinho", "0 – ½", "O ás o pega facilmente"],
            ["Dama com mais 2+ cartas", "½", "Só depois que o ás e o rei já saíram"],
            ["Ás / rei de espadas", "1 cada", "Espadas não podem ser cortadas"],
            ["Cada espada a partir da 4ª", "mais ou menos uma", "Espadas longas ganham no fim, quando os outros já não têm"],
            ["Naipe em falta (nenhuma carta)", "mais ou menos uma", "Se você tiver uma espada sobrando quando esse naipe sair"],
          ],
          caption: "Uma conta aproximada. Some as metades e arredonde para baixo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["Ks", "Js", "9s", "7s", "5s", "3s", "Ad", "Kd", "4d", "Qh", "8h", "6h", "2h"],
            ring: ["Ks", "Ad", "Kd"],
            warn: ["Qh"],
          },
          alt: "Sua mão: rei, valete, 9, 7, 5 e 3 de espadas; ás, rei e 4 de ouros; dama, 8, 6 e 2 de copas; nenhuma carta de paus. O rei de espadas e o ás e o rei de ouros têm um anel verde-limão; a dama de copas, um laranja.",
          caption: "Ás e rei de ouros (2), rei de espadas (1), seis espadas sem paus para acompanhar (mais 1 ou 2). Apostar 4 é seguro; a dama de copas provavelmente não ganha.",
        },
        {
          type: "tip",
          text: "Não conte as mesmas espadas duas vezes. Se você conta a falta de paus como uma vaza, essa espada tem que sair de algum lugar: seis espadas podem cobrir o corte e ainda ganhar vazas por serem longas; duas espadas, não.",
        },
      ],
    },
    {
      heading: "Apostar com o parceiro",
      blocks: [
        {
          type: "p",
          text: "A sua aposta e a do parceiro são somadas, então escute antes de falar. Se o parceiro já apostou 5 e sua mão está no limite, o seguro é o número menor: a dupla só precisa das vazas suficientes entre os dois. Se a outra dupla apostou alto, sobram menos vazas para dividir, e suas vazas duvidosas (damas, reis sem proteção) têm menos chance de ganhar.",
        },
        {
          type: "ul",
          items: [
            "As quatro apostas costumam somar entre 10 e 12. Se somarem 13 ou mais, alguém vai furar: jogue apertado.",
            "Se somarem 9 ou menos, sobram muitas vazas e **vêm sobras**. Prepare-se para fugir delas.",
            "Apostar por último é uma vantagem: você conhece a conta de todos e pode ajustar a sua aposta.",
          ],
        },
      ],
    },
    {
      heading: "Quando apostar Nil",
      blocks: [
        {
          type: "p",
          text: "Um Nil (+100 ou −100) vale tanto quanto um contrato de 10 vazas, então é uma ótima aposta com as cartas certas. Procure:",
        },
        {
          type: "ul",
          items: [
            "**Nenhum ás nem rei**, e nenhuma dama de espadas sem espadas pequenas para protegê-la.",
            "**Poucas espadas**, e todas baixas (2, 3, 4). Espadas altas acabam ganhando.",
            "**Cartas baixas nos naipes longos.** Um naipe como 2-4-7-9 deixa você jogar por baixo de quase qualquer um.",
            "**Um parceiro que possa cobrir você**: se o parceiro aposta alto, ele pode ganhar as vazas que dão medo.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["3s", "2s", "9d", "6d", "4d", "2d", "Jc", "8c", "5c", "3c", "7h", "5h", "2h"],
            ring: ["3s", "2s", "2d", "3c", "2h"],
            warn: ["Jc"],
          },
          alt: "Uma mão de Nil: 3 e 2 de espadas; 9, 6, 4 e 2 de ouros; valete, 8, 5 e 3 de paus; 7, 5 e 2 de copas. As cartas baixas têm um anel verde-limão; o valete de paus, um laranja.",
          caption: "Um bom Nil: duas espadas mínimas e cartas baixas em todo lugar. A única preocupação é o valete de paus: descarte-o na primeira vez que não puder seguir o naipe.",
        },
        {
          type: "p",
          text: "Como jogar um Nil: **livre-se cedo das suas cartas mais altas**, na primeira vez que não puder seguir o naipe. No fim da mão, quando todos ficam sem cartas, um valete sobrando é muito difícil de perder.",
        },
      ],
    },
    {
      heading: "Proteger o Nil do parceiro",
      blocks: [
        {
          type: "p",
          text: "Quando o parceiro aposta Nil, seu trabalho muda: agora você o protege além de fazer a sua aposta. **Jogue alto nas vazas que o parceiro poderia ser obrigado a ganhar.** Se sai um naipe e o parceiro joga depois de você, ponha seu rei ou seu ás para que a carta dele possa passar por baixo.",
        },
        {
          type: "p",
          text: "Saia nos naipes curtos do parceiro para que ele possa descartar as cartas altas perigosas e, se você tiver um naipe em falta, corte cedo para ficar com as vazas. A outra dupla vai tentar **furar o Nil** saindo com cartas baixas que o parceiro não consegue passar por baixo.",
        },
      ],
    },
    {
      heading: "Evitar as sobras",
      blocks: [
        {
          type: "p",
          text: "Cada 10 sobras custam 100 pontos, o trabalho de uma mão inteira. Quando o contrato estiver garantido, **pare de ganhar**: jogue sua carta mais baixa de cada naipe e descarte as altas quando não puder seguir o naipe. Conte as vazas enquanto joga: se a sua dupla já tem as 7 dela e faltam três vazas, cada uma a mais é uma sobra.",
        },
        {
          type: "tip",
          text: "Numa partida equilibrada, as sobras podem ser uma arma. Se a outra dupla está com 7 ou 8 sobras, deixá-la ganhar vazas inofensivas pode levá-la a 10 e custar 100 pontos a ela.",
        },
      ],
    },
    {
      heading: "Derrubar a outra dupla",
      blocks: [
        {
          type: "p",
          text: "Quando a outra dupla aposta forte, fazê-la furar (−10 por vaza apostada) pode valer mais do que o seu próprio contrato. Sinais de que dá: as apostas dela somam 7 ou mais e você tem cartas que seguram os naipes longos dela.",
        },
        {
          type: "ul",
          items: [
            "**Guarde suas espadas altas** para cortar as cartas vencedoras deles em vez de puxá-las.",
            "**Saia no naipe em que eles estão curtos** só quando quiser que gastem trunfos.",
            "**Ganhe a vaza com a carta mais barata** que bastar, para o parceiro guardar as cartas altas para depois.",
            "Se você também vai furar, pelo menos garanta que eles furem.",
          ],
        },
      ],
    },
    {
      heading: "Hábitos de jogo que ganham vazas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Segundo baixo, terceiro alto.** Se você joga em segundo, guarde a carta alta; se joga em terceiro, jogue alto para ganhar de quem saiu ou forçar uma carta maior.",
            "**Não passe por cima da carta vencedora do parceiro.** Se o ás de Hops já está ganhando, jogue baixo e guarde seu rei.",
            "**Saia da sua força**, cobrando os ases cedo, antes que alguém fique sem o naipe e os corte.",
            "**Conte as espadas.** São 13. Quando tiver contado as que saíram, você vai saber quando a sua última espada é a mais alta.",
          ],
        },
        {
          type: "p",
          text: "Pratique tudo isso contra Hops no [Spades do GameLake](/pt/jogos/spades/): toque em **Me ensina** e ele sugere uma aposta ou uma carta e explica por quê. Para as regras ou a pontuação, veja [como jogar Spades](/pt/guias/como-jogar-spades/) e [a pontuação do Spades](/pt/guias/pontuacao-spades/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como saber quanto apostar no Spades?",
      "Conte as cartas que quase com certeza vão ganhar: ases, reis protegidos, espadas altas, e some mais ou menos uma vaza por ter muitas espadas ou um naipe que possa cortar. Depois arredonde para baixo.",
    ],
    [
      "É melhor apostar de mais ou de menos no Spades?",
      "Um pouco de menos. Não cumprir custa 10 pontos por vaza apostada; uma vaza a mais só custa uma sobra.",
    ],
    [
      "Quando se deve apostar Nil no Spades?",
      "Sem ases nem reis, com no máximo duas ou três espadas baixas e cartas baixas nos naipes longos. Um parceiro com mão forte que possa cobrir você deixa tudo mais seguro.",
    ],
    [
      "Como evitar sobras no Spades?",
      "Apostando com precisão e, quando o contrato já estiver feito, jogando as cartas mais baixas e descartando as altas para que a outra dupla ganhe o resto.",
    ],
    [
      "Vale a pena sair de espadas no Spades?",
      "Depois que as espadas foram quebradas, sair de espadas é bom se a sua dupla tiver a maioria: tira os trunfos da outra dupla e os seus naipes passam a ganhar.",
    ],
  ],
  related: ["how-to-play-spades", "spades-scoring", "hearts-strategy", "shooting-the-moon-hearts"],
};

export default article;
