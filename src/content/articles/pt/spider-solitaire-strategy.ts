import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spider-solitaire-strategy",
  slug: "como-ganhar-na-paciencia-spider",
  game: "spider",
  title: "Estratégia de Paciência Spider: como ganhar mais partidas",
  seoTitle: "Como ganhar na Paciência Spider: estratégia | GameLake",
  description:
    "Ganhe mais na Paciência Spider: vire as cartas escondidas, busque colunas vazias, monte no mesmo naipe e prepare cada rodada. Para 1, 2 e 4 naipes.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganhar mais na Paciência Spider, **vire primeiro as cartas fechadas**, trabalhe para conseguir uma **coluna vazia** e use-a para reorganizar as cartas em vez de estacionar um Rei ali, e **monte no mesmo naipe** sempre que puder escolher. Só distribua do monte quando não sobrar nada útil, e arrume a mesa antes disso.",
  sections: [
    {
      heading: "Por que a Spider precisa de um plano",
      blocks: [
        {
          type: "p",
          text: "No começo de uma partida de Spider, 44 das 54 cartas da mesa estão viradas para baixo, e outras 50 esperam no monte. Cada distribuição do monte joga uma carta em cima das dez colunas, soterrando o que você estava fazendo. Então o jogo é uma corrida: descubra e organize o máximo possível **entre uma distribuição e outra**.",
        },
        {
          type: "p",
          text: "A outra grande ideia é a regra das sequências: você pode colocar qualquer carta sobre outra um valor acima, mas só **sequências do mesmo naipe** se movem juntas. Com 1 naipe isso nunca atrapalha. Com 2 ou 4 naipes, cada ligação de naipes misturados é um nó que você vai ter que desatar depois. Se as regras são novas para você, leia antes [como jogar Paciência Spider](/pt/guias/como-jogar-paciencia-spider/).",
        },
      ],
    },
    {
      heading: "As estratégias",
      blocks: [
        {
          type: "h3",
          text: "1. Vire primeiro as cartas escondidas",
        },
        {
          type: "p",
          text: "Quando puder escolher entre duas jogadas, fique com a que vira uma carta. Uma carta nova é informação nova e muitas vezes uma jogada nova. Ficar mudando cartas viradas de lugar sem descobrir nada costuma ser tempo perdido.",
        },
        {
          type: "h3",
          text: "2. Cave na coluna mais perto de esvaziar",
        },
        {
          type: "p",
          text: "As colunas 5 a 10 começam com quatro cartas escondidas e as colunas 1 a 4 com cinco. Escolha uma coluna com poucas cartas escondidas e trabalhe nela até zerar. Uma coluna vazia cedo vale mais do que uma carta a mais virada em várias colunas.",
        },
        {
          type: "h3",
          text: "3. Trate as colunas vazias como ouro",
        },
        {
          type: "p",
          text: "Uma coluna vazia aceita **qualquer** carta ou sequência do mesmo naipe, o que faz dela a melhor ferramenta do jogo. Não a preencha só porque dá. Um Rei sozinho é o erro clássico: um Rei não pode ir sobre nenhuma outra carta, então, depois que entra, a coluna fica ocupada até a sequência dele se completar ou outra coluna esvaziar. Só leve um Rei para uma coluna vazia quando isso virar uma carta escondida.",
        },
        {
          type: "h3",
          text: "4. Monte no mesmo naipe sempre que puder",
        },
        {
          type: "p",
          text: "Se uma carta pode ir sobre duas cartas diferentes do valor seguinte, escolha a do **mesmo naipe**. Uma sequência do mesmo naipe depois pode se mover como uma peça só e um dia se completa; uma ligação misturada, não. No GameLake, tocar numa carta faz isso por você: ele procura primeiro um lugar do mesmo naipe.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 3, up: ["8♠"] },
              { down: 2, up: ["8♥"] },
              { down: 4, up: ["7♥"] },
            ],
            warn: ["c0"],
            arrows: [["c2", "c1+"]],
            ring: ["c1+"],
            note: "Os dois 8 servem. O 8♥ mantém a sequência num só naipe.",
          },
          alt: "Três colunas. O 7 de copas da coluna 3 pode ir sobre o 8 de espadas da coluna 1 ou sobre o 8 de copas da coluna 2. Uma seta o manda para o 8 de copas; o 8 de espadas está marcado em laranja.",
          caption:
            "O 7♥ poderia ir sobre qualquer um dos 8. Sobre o 8♥ ele começa uma sequência que pode se mover e se completar; sobre o 8♠ ele faz um nó.",
        },
        {
          type: "h3",
          text: "5. Use uma coluna vazia para desatar nós",
        },
        {
          type: "p",
          text: "Uma sequência misturada não se move em grupo, mas com uma coluna vazia dá para movê-la **um pedaço do mesmo naipe de cada vez**. Aqui o 9♥ 8♠ está em cima de cartas escondidas. Não dá para mover os dois juntos, então:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 3, up: ["9♥", "8♠"] },
              { down: 2, up: ["10♠"] },
              {},
            ],
            arrows: [
              ["c0", "c2+"],
              ["c0.0", "c1+"],
            ],
            ring: ["c2+"],
            numbers: true,
            note: "Depois o 8♠ volta para cima do 9♥",
          },
          alt: "A coluna 1 tem três cartas fechadas embaixo do 9 de copas e do 8 de espadas. A coluna 2 tem um 10 de espadas. A coluna 3 está vazia. Setas levam o 8 de espadas para a coluna vazia e o 9 de copas para cima do 10 de espadas.",
          caption:
            "Três jogadas: 8♠ para a coluna vazia, 9♥ sobre o 10♠, 8♠ de volta sobre o 9♥.",
        },
        {
          type: "ol",
          items: [
            "Leve o **8♠** para a coluna vazia.",
            "Leve o **9♥** para cima do **10♠**. A coluna 1 vira uma carta escondida.",
            "Leve o **8♠** de volta para cima do **9♥**. A coluna vazia fica livre de novo para o próximo trabalho.",
          ],
        },
        {
          type: "p",
          text: "O mesmo truque funciona com correntes maiores: cada pedaço do mesmo naipe faz uma viagem. Duas colunas vazias deixam você mover sequências misturadas bem mais longas, e é por isso que os jogadores experientes brigam tanto pela segunda.",
        },
        {
          type: "h3",
          text: "6. Não quebre uma sequência do mesmo naipe à toa",
        },
        {
          type: "p",
          text: "Dividir 9♠ 8♠ 7♠ para colocar o 7♠ sobre outro 8 só faz sentido se isso descobrir uma carta ou completar alguma coisa. Senão você transformou uma peça arrumada em duas.",
        },
        {
          type: "h3",
          text: "7. Prepare-se antes de cada distribuição",
        },
        {
          type: "p",
          text: "Só distribua quando nenhuma jogada ajudar. Antes disso, faça todas as jogadas que viram uma carta, junte os pedaços do mesmo naipe e preencha qualquer coluna vazia (não dá para distribuir com uma aberta). Preencha com a coisa menos útil que tiver, como a última carta de uma sequência misturada, e não com uma sequência longa do mesmo naipe que você vai querer mover depois.",
        },
        {
          type: "h3",
          text: "8. Complete as sequências assim que puder",
        },
        {
          type: "p",
          text: "Uma sequência completa do Rei ao Ás sai da mesa e normalmente vira a carta de baixo. São treze cartas a menos para administrar, então, quando uma estiver perto, vá atrás dela.",
        },
        {
          type: "h3",
          text: "9. Com 2 e 4 naipes, use o Desfazer para explorar",
        },
        {
          type: "p",
          text: "As mãos mais difíceis da Spider muitas vezes dependem de uma escolha feita muitas jogadas antes. No GameLake você pode desfazer até 40 jogadas: teste um caminho e, se ele terminar travado, volte e tente a outra opção. É assim que a maioria dos jogadores aprende quais jogadas realmente importam.",
        },
      ],
    },
    {
      heading: "Uma lista de jogadas (do jeito que o Me ensina pensa)",
      blocks: [
        {
          type: "p",
          text: "O botão **Me ensina** do GameLake escolhe uma jogada percorrendo esta lista, da melhor ideia para baixo. É uma boa ordem para usar de cabeça:",
        },
        {
          type: "ol",
          items: [
            "Complete uma sequência do Rei ao Ás.",
            "Leve uma sequência para cima de uma carta um valor acima se isso virar uma carta escondida, de preferência na coluna com menos cartas escondidas.",
            "Estacione uma sequência numa coluna vazia se isso virar uma carta escondida.",
            "Esvazie uma coluna.",
            "Troque uma ligação de naipes misturados por uma do mesmo naipe.",
            "Coloque uma sequência sobre uma carta um valor acima para arrumar, primeiro no mesmo naipe.",
            "Só então distribua uma fileira nova (depois de preencher as colunas vazias).",
          ],
        },
        {
          type: "p",
          text: "O Me ensina também lembra as posições pelas quais você já passou, então nunca sugere uma jogada que só leva você de volta a uma delas.",
        },
      ],
    },
    {
      heading: "Erros comuns",
      blocks: [
        {
          type: "ul",
          items: [
            "**Distribuir cedo demais.** Cada distribuição soterra dez cartas. Tire antes todas as jogadas úteis.",
            "**Preencher colunas vazias com Reis.** Um Rei não pode ir para nenhum outro lugar, então tranca a coluna.",
            "**Montar em qualquer naipe quando o mesmo naipe estava livre.** Funciona agora e trava depois.",
            "**Espalhar o esforço por todas as colunas.** Uma coluna limpa vale mais que cinco cavadas pela metade.",
          ],
        },
        {
          type: "p",
          text: "Treine com 1 naipe (Fácil) até as ideias ficarem naturais, depois passe para 2 naipes (Médio ou Diário) e 4 naipes (Difícil). Se você também joga a versão clássica, as nossas [estratégias de Paciência](/pt/guias/como-ganhar-na-paciencia/) têm muito em comum com estas, e a [estratégia de FreeCell](/pt/guias/estrategia-freecell/) é toda sobre a mesma habilidade de usar espaços vazios.",
        },
      ],
    },
  ],
  faq: [
    [
      "Toda partida de Paciência Spider tem solução?",
      "Não. Algumas mãos não podem ser vencidas por melhor que você jogue, principalmente com 4 naipes, porque o monte pode soterrar as cartas de que você precisa. Jogar bem vence muito mais das mãos que têm solução.",
    ],
    [
      "Qual é a melhor estratégia para a Paciência Spider?",
      "Vire primeiro as cartas fechadas, busque uma coluna vazia, monte no mesmo naipe quando puder e só distribua do monte quando não sobrar nada útil.",
    ],
    [
      "Devo colocar um Rei numa coluna vazia na Spider?",
      "Só se isso descobrir uma carta escondida. Qualquer carta pode ir numa coluna vazia, então ela é mais útil livre para reorganizar, e um Rei nunca pode ir para outro lugar.",
    ],
    [
      "Como ganhar na Paciência Spider com 4 naipes?",
      "Tenha paciência: monte estritamente no mesmo naipe quando possível, lute por colunas vazias, prepare-se com cuidado antes de cada uma das cinco distribuições e use o Desfazer para testar caminhos diferentes. Mesmo jogadores fortes perdem algumas partidas com 4 naipes.",
    ],
    [
      "Quando devo distribuir cartas novas na Spider?",
      "Quando nenhuma jogada vira uma carta, esvazia uma coluna ou melhora uma sequência do mesmo naipe. Preencha antes todas as colunas vazias, já que não dá para distribuir com uma aberta.",
    ],
  ],
  related: [
    "how-to-play-spider-solitaire",
    "how-to-win-solitaire",
    "freecell-strategy",
  ],
};

export default article;
