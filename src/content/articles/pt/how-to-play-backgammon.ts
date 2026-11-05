import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-play-backgammon",
  slug: "como-jogar-gamao",
  game: "backgammon",
  title: "Como jogar gamão: regras para iniciantes",
  seoTitle: "Como jogar gamão: regras para iniciantes | GameLake",
  description:
    "Regras do gamão passo a passo: o tabuleiro, mover pelos dados, duplas, bater em pedras soltas, a barra, retirar as pedras, gamão e o dado de dobra.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "O gamão (backgammon) é uma corrida para dois jogadores: cada um tem **15 pedras** e as move pelo tabuleiro conforme **dois dados**, em direção ao seu **campo interno** (a sua casa). Cada dado é um movimento separado, e **duplas valem quatro jogadas**. Você não pode parar numa casa com **duas ou mais** pedras adversárias, mas, se parar numa casa com **uma só** (uma pedra solta), você **bate** nela: ela vai para a barra, e o dono precisa fazê-la entrar de novo antes de mover qualquer outra pedra. Quando todas as suas pedras estiverem no campo interno, você começa a **retirá-las**; vence quem retirar as 15 primeiro.",
  sections: [
    {
      heading: "O tabuleiro e a posição inicial",
      blocks: [
        {
          type: "p",
          text: "O tabuleiro tem **24 triângulos estreitos** chamados casas (ou pontas), em quatro quadrantes de seis. A faixa do meio é a **barra**. Cada jogador começa com 15 pedras: **2 na casa 24, 5 na casa 13, 3 na casa 8 e 5 na casa 6**, contando a partir do seu lado. O seu **campo interno** são as casas 1 a 6.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START },
          alt: "Um tabuleiro de gamão na posição inicial. Suas pedras verdes: 2 na casa 24, 5 na casa 13, 3 na casa 8 e 5 na casa 6. As pedras marrons do Hops ficam espelhadas: 2 na casa 1, 5 na casa 12, 3 na casa 17 e 5 na casa 19.",
          caption: "A posição inicial do seu lado: o verde vai da 24 até a 1, o marrom no sentido contrário.",
        },
        {
          type: "p",
          text: "Vai montar um tabuleiro de verdade? Nosso guia de [como montar o tabuleiro de gamão](/pt/guias/como-montar-tabuleiro-de-gamao/) mostra pedra por pedra.",
        },
      ],
    },
    {
      heading: "Quem começa",
      blocks: [
        {
          type: "p",
          text: "Cada jogador rola **um dado**. Quem tirar o número maior começa e joga **os dois números que saíram** como primeiro lance. Se der empate, rolem de novo.",
        },
      ],
    },
    {
      heading: "Movendo as pedras",
      blocks: [
        {
          type: "ul",
          items: [
            "Cada dado é **um movimento**: com um 5 e um 3, você move uma pedra 5 casas e outra 3 casas, ou uma só pedra 5 e depois 3 (8 no total).",
            "Você anda em direção ao seu campo interno: da casa 24 até a casa 1.",
            "Uma pedra pode parar numa **casa vazia**, numa casa **que já é sua** ou numa casa com **uma** pedra adversária. Ela não pode parar numa casa com **duas ou mais** pedras adversárias.",
            "**Duplas** são jogadas quatro vezes: dupla de 4 são quatro movimentos de 4.",
            "Você deve usar **os dois dados** se puder. Se só um puder ser jogado, você deve jogar o **maior** quando for possível.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, dice: [3, 1], arrows: [[8, 5], [6, 5]], ring: [5] },
          alt: "A posição inicial com uma rolagem de 3 e 1. Setas mostram uma pedra indo da casa 8 para a casa 5 e outra da casa 6 para a casa 5, destacada em verde-limão.",
          caption: "A melhor abertura com 3-1: uma pedra 8 → 5 e outra 6 → 5. Duas pedras numa casa fecham essa casa para você.",
        },
      ],
    },
    {
      heading: "Pedras soltas, bater e a barra",
      blocks: [
        {
          type: "p",
          text: "Uma pedra sozinha numa casa é uma **pedra solta**. Se o adversário parar nela, ela é **batida** e vai para a **barra**. Na sua vez seguinte, você precisa fazê-la entrar **antes de mover qualquer outra coisa**: ela entra no campo interno do adversário, na casa que corresponde a um dado (um 3 entra na casa 3 dele, que é a sua casa 22). Se os dois dados apontarem para casas fechadas, você perde a vez.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "backgammon",
            you: { 13: 4, 8: 3, 6: 5, 24: 2, 9: 1 },
            opp: { 1: 2, 12: 5, 17: 3, 19: 4, 15: 1 },
            dice: [6, 4],
            arrows: [[13, 9]],
            warn: [15],
          },
          alt: "Meio do jogo: você tem uma pedra sozinha na casa 9, que acabou de chegar da casa 13. O Hops também tem uma pedra marrom solta na casa 15, destacada em laranja.",
          caption: "Pedras soltas são arriscadas: duas pedras numa casa estão seguras, uma só pode ser batida e mandada para a barra.",
        },
      ],
    },
    {
      heading: "Retirando as pedras",
      blocks: [
        {
          type: "p",
          text: "Quando **todas as 15** pedras estiverem no seu campo interno, você pode começar a **retirá-las**: um dado retira uma pedra da casa correspondente (um 4 retira da casa 4). Se não houver pedra nessa casa, você deve mover uma pedra de uma casa mais alta. Se também não houver nenhuma mais alta, você pode retirar da casa mais alta que tiver. Se uma pedra sua for batida durante a retirada, ela precisa voltar até o campo interno antes de você continuar.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 6: 2, 5: 3, 4: 2, 2: 3, 1: 1 }, opp: { 19: 3, 20: 4, 22: 2 }, dice: [5, 3], arrows: [[5, 0], [6, 3]] },
          alt: "Todas as suas pedras estão no campo interno, nas casas 1 a 6. Com uma rolagem de 5 e 3, uma pedra é retirada da casa 5 e outra vai da casa 6 para a casa 3.",
          caption: "Um 5 retira uma pedra da casa 5. O 3 poderia retirar uma pedra da casa 3; como não há nenhuma lá, você move uma pedra para baixo.",
        },
      ],
    },
    {
      heading: "Como se vence: jogo simples, gamão e backgammon",
      blocks: [
        {
          type: "table",
          head: ["Resultado", "Quando", "Pontos"],
          rows: [
            ["Jogo simples", "O perdedor já retirou pelo menos uma pedra", "1"],
            ["Gamão", "O perdedor não retirou nenhuma pedra", "2"],
            ["Backgammon", "O perdedor não retirou nenhuma e ainda tem pedra na barra ou no campo interno do vencedor", "3"],
          ],
          caption: "Os pontos são multiplicados pelo dado de dobra.",
        },
      ],
    },
    {
      heading: "O dado de dobra e as partidas",
      blocks: [
        {
          type: "p",
          text: "A maioria dos jogos é disputada numa **partida** até um número fixo de pontos (no GameLake: 1, 3 ou 5). Antes de rolar, um jogador pode **dobrar** a aposta com o dado de dobra. O adversário **aceita** (o jogo passa a valer o dobro e o dado de dobra fica com ele) ou **desiste** (e perde o jogo pelo valor atual). Quando um jogador está a um ponto de vencer a partida, o jogo seguinte é o **jogo Crawford**: nele não se pode dobrar.",
        },
        {
          type: "p",
          text: "Pronto para jogar? No [Gamão do GameLake](/pt/jogos/gamao/) você joga contra o sapo Hops em três níveis, passa o celular para um amigo ou joga gamão online com dados rolados pelo servidor. **Me ensina** sugere um lance e explica por quê. Depois, confira nosso guia de [estratégia de gamão](/pt/guias/estrategia-gamao/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quantas pedras cada jogador tem no gamão?",
      "Quinze. Elas começam em quatro casas: 2 na sua casa 24, 5 na casa 13, 3 na casa 8 e 5 na casa 6.",
    ],
    [
      "O que acontece quando sai uma dupla no gamão?",
      "Você joga o número quatro vezes. Dupla de 3 são quatro movimentos de 3, que você pode dividir entre as pedras como quiser.",
    ],
    [
      "Dá para parar numa casa com uma pedra adversária?",
      "Sim. Essa pedra está solta: parar nela é bater, e ela vai para a barra.",
    ],
    [
      "E se eu não conseguir mover no gamão?",
      "Se nenhum movimento for possível, você perde a vez. Se só um dado puder ser jogado, você deve jogá-lo (o maior, quando possível).",
    ],
    [
      "O que é um gamão na contagem de pontos?",
      "É vencer antes de o adversário retirar uma única pedra. Vale 2 pontos, e um backgammon vale 3.",
    ],
    [
      "Tavla é a mesma coisa que gamão?",
      "Sim. Tavla é o nome turco, e o jogo padrão é o mesmo. Nos cafés da Turquia, o dado de dobra costuma ficar de fora.",
    ],
  ],
  related: ["how-to-set-up-backgammon", "backgammon-strategy", "how-to-play-checkers", "how-to-play-ludo"],
};

export default article;
