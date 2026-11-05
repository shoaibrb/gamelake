import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "backgammon-strategy",
  slug: "estrategia-gamao",
  game: "backgammon",
  title: "Estratégia de gamão: aberturas, casas e dado de dobra",
  seoTitle: "Estratégia de gamão: dicas e aberturas | GameLake",
  description:
    "Estratégia de gamão para iniciantes: as melhores aberturas, fechar casas, pedras soltas, bloqueios, contar os pips e quando dobrar, aceitar ou desistir.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "O centro da estratégia no gamão é **fechar casas**: duas ou mais pedras numa casa estão seguras e bloqueiam o adversário. Use as rolagens de abertura para fechar sua **casa 5, sua casa 4 e a casa 7** (ao lado da barra), evite deixar **pedras soltas** onde é fácil bater nelas e monte um **bloqueio** (uma fileira de casas fechadas) na frente das pedras de trás do adversário. Conte os **pips** para saber se é hora de correr ou de lutar. Com o dado de dobra, **dobre** quando estiver claramente na frente e **aceite** se ainda for vencer pelo menos cerca de um jogo em cada quatro.",
  sections: [
    {
      heading: "1. Feche casas, principalmente a casa 5",
      blocks: [
        {
          type: "p",
          text: "Uma casa com duas ou mais pedras suas não pode ser batida e o adversário não pode parar nela. As casas mais valiosas ficam dentro e logo na frente do seu campo interno: a **casa 5** (a \"casa de ouro\"), a **casa 4** e a **casa 7**, ao lado da barra. Elas prendem as pedras de trás do adversário e dão às suas pedras lugares seguros para parar.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 24: 2, 13: 4, 8: 2, 6: 4, 5: 2, 7: 1 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 }, ring: [5, 6, 7, 8], dice: [3, 1] },
          alt: "Suas pedras depois de alguns lances: as casas 5, 6, 7 e 8 estão destacadas em verde-limão, com duas ou mais pedras na 5, na 6 e na 8 e uma na 7.",
          caption: "Casas 5, 6 e 8 fechadas, e uma construtora na 7: mais uma pedra ali e você tem quatro casas seguidas.",
        },
      ],
    },
    {
      heading: "2. As melhores aberturas",
      blocks: [
        {
          type: "table",
          head: ["Rolagem", "Melhor lance", "Por quê"],
          rows: [
            ["3-1", "8/5, 6/5", "Fecha sua casa 5"],
            ["4-2", "8/4, 6/4", "Fecha sua casa 4"],
            ["6-1", "13/7, 8/7", "Fecha sua casa 7, ao lado da barra"],
            ["5-3", "8/3, 6/3", "Fecha sua casa 3"],
            ["6-5", "24/13", "Leva uma pedra de trás para um lugar seguro"],
            ["6-4", "24/14 ou 8/2, 6/2", "Corre, ou fecha a casa 2"],
            ["Outras", "Separe uma pedra de trás e traga uma construtora", "Prepara casas novas para a próxima vez"],
          ],
          caption: "Aberturas padrão. \"8/5\" quer dizer uma pedra da casa 8 para a casa 5.",
        },
      ],
    },
    {
      heading: "3. Cuidado com as pedras soltas",
      blocks: [
        {
          type: "p",
          text: "Uma pedra sozinha pode ser batida e voltar para o começo. Deixar uma pedra solta nem sempre é erro (muitas vezes você precisa de construtoras para fechar casas novas), mas conte quantas rolagens acertam nela. Uma pedra solta a 6 casas de uma pedra adversária é atingida por 17 das 36 rolagens possíveis; uma a 12 casas, por apenas 3.",
        },
        {
          type: "table",
          head: ["Distância da pedra adversária", "Rolagens que acertam (de 36)"],
          rows: [
            ["1", "11"],
            ["3", "14"],
            ["6", "17"],
            ["7", "6"],
            ["9", "5"],
            ["12", "3"],
          ],
          caption: "A até 6 casas, pedras soltas são fáceis de acertar; mais longe que 6, ficam bem mais seguras.",
        },
      ],
    },
    {
      heading: "4. Monte um bloqueio",
      blocks: [
        {
          type: "p",
          text: "Um **bloqueio** (prime, em inglês) é uma fileira de casas fechadas. Seis seguidas formam um bloqueio completo: nenhuma pedra atrás dele consegue passar. Mesmo quatro ou cinco seguidas já dificultam muito a fuga das pedras de trás do adversário. Montar um bloqueio e depois bater numa pedra presa atrás dele é um dos jeitos mais comuns de ganhar de gamão.",
        },
      ],
    },
    {
      heading: "5. Conte os pips: correr ou lutar?",
      blocks: [
        {
          type: "p",
          text: "A sua **contagem de pips** é quanto todas as suas pedras ainda precisam andar: some o número da casa de cada pedra (uma pedra na barra conta 25). No começo, cada lado tem 167. Se você estiver bem na frente na corrida, evite o contato e corra para casa. Se estiver atrás, mantenha suas pedras de trás e suas âncoras onde ainda possam bater em alguma pedra. O GameLake mostra a contagem de pips dos dois lados no tabuleiro.",
        },
      ],
    },
    {
      heading: "6. Retire as pedras com segurança",
      blocks: [
        {
          type: "p",
          text: "Se o adversário ainda tiver uma pedra no seu campo interno ou na barra, retire com cuidado: esvazie as casas de trás para a frente (a casa 6 primeiro) e evite deixar pedras sozinhas. Quando o contato acabar, simplesmente retire o máximo de pedras que puder a cada rolagem.",
        },
      ],
    },
    {
      heading: "7. Usando o dado de dobra",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dobre** quando estiver claramente na frente, mas o jogo ainda não estiver decidido: uma posição forte, uma grande vantagem nos pips ou o adversário preso atrás de um bloqueio.",
            "**Aceite** se ainda for vencer pelo menos cerca de **25%** das vezes. Aceitar e perder custa 2 pontos; desistir custa 1 com certeza.",
            "**Desista** quando for provável levar um gamão, ou quando a derrota for quase certa.",
            "Ter o dado de dobra é uma vantagem: só você pode dobrar da próxima vez.",
            "No **jogo Crawford** ninguém pode dobrar. Depois dele, quem está atrás deve dobrar logo.",
          ],
        },
        {
          type: "p",
          text: "Treine com **Me ensina** no [Gamão do GameLake](/pt/jogos/gamao/): o Hops sugere um lance ou uma decisão com o dado de dobra e explica por quê. Para o básico, veja [como jogar gamão](/pt/guias/como-jogar-gamao/) e [como montar o tabuleiro](/pt/guias/como-montar-tabuleiro-de-gamao/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor abertura no gamão?",
      "O 3-1, jogando 8/5 e 6/5 para fechar sua casa 5. Logo atrás vêm o 4-2 (fecha a casa 4) e o 6-1 (fecha a casa 7, ao lado da barra).",
    ],
    [
      "O que é um bloqueio no gamão?",
      "Uma fileira de casas fechadas. Com um bloqueio completo de seis seguidas, as pedras atrás dele não passam até que ele se desfaça.",
    ],
    [
      "Quando aceitar uma dobra no gamão?",
      "Quando você ainda for vencer pelo menos cerca de um jogo em cada quatro. Abaixo disso, desistir perde menos em média.",
    ],
    [
      "O que é a contagem de pips?",
      "O total de casas que suas pedras ainda precisam andar para serem retiradas. Os dois jogadores começam com 167.",
    ],
    [
      "Devo sempre bater numa pedra solta?",
      "Quase sempre, principalmente no seu campo interno, mas não se bater deixar você exposto a um contra-ataque que custa mais do que você ganha.",
    ],
  ],
  related: ["how-to-play-backgammon", "how-to-set-up-backgammon", "ludo-strategy", "checkers-rules-jumps-kings"],
};

export default article;
