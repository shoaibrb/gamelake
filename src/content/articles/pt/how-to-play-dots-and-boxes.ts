import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dots-and-boxes",
  slug: "como-jogar-jogo-dos-pontinhos",
  game: "dotsandboxes",
  title: "Como jogar o Jogo dos Pontinhos: regras para iniciantes",
  seoTitle: "Jogo dos Pontinhos: regras e dicas | GameLake",
  description: "Regras do Jogo dos Pontinhos em palavras simples: traçar linhas, fechar quadradinhos, a jogada extra, como vencer, tamanhos de grade e as primeiras dicas.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "No Jogo dos Pontinhos, os jogadores **traçam, um de cada vez, uma linha entre dois pontos vizinhos**, na horizontal ou na vertical. **Quem traça o quarto lado de um quadradinho fica com ele e joga de novo.** Quando todos os quadradinhos têm dono, **vence quem tiver mais**. A regra de ouro para iniciantes: **nunca trace o terceiro lado de um quadradinho**, porque o próximo jogador fica com ele.",
  sections: [
    {
      heading: "O que você precisa",
      blocks: [{ type: "p", text: "Papel e duas canetas de cores diferentes, ou [jogue o Jogo dos Pontinhos online](/pt/jogos/jogo-dos-pontinhos/). Desenhe uma grade de pontos: **4 × 4 pontos** dão uma partida rápida de 9 quadradinhos, e **6 × 6 pontos**, uma partida clássica de 25. O mais comum é jogar em dois, mas 3 ou 4 também podem jogar." }],
    },
    {
      heading: "As regras",
      blocks: [
        {
          type: "ol",
          items: [
            "Decidam quem começa.",
            "Na sua vez, trace **uma linha reta** ligando dois pontos vizinhos, na horizontal ou na vertical (nunca na diagonal).",
            "Se a sua linha **fecha um quadradinho** (o quarto lado), escreva sua inicial dentro ou pinte-o, e **jogue de novo**. Fechou dois quadradinhos com uma linha? Fica com os dois.",
            "Se a sua linha não fecha nenhum quadradinho, sua vez acaba.",
            "Quando todos os quadradinhos tiverem dono, contem. **Vence quem tiver mais**; se empatar, é empate.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 3, h: ["-..", "-.-", "...", "..-"], v: ["|g..", "...|", "|..."] },
          alt: "Uma grade de 3 por 3 quadradinhos. O quadradinho de cima à esquerda tem os lados de cima, esquerdo e de baixo traçados; o lado direito está marcado em verde-limão como a linha a traçar. Há outras linhas soltas pelo tabuleiro.",
          caption: "O quadradinho de cima à esquerda tem três lados. Trace o quarto (verde-limão) para ficar com ele e jogue de novo.",
        },
      ],
    },
    {
      heading: "Suas primeiras dicas de estratégia",
      blocks: [
        {
          type: "ul",
          items: [
            "**Não trace o terceiro lado de um quadradinho.** É um presente: o próximo jogador fecha e joga de novo.",
            "**No começo, trace linhas que não encostam em quadradinhos de três lados.** São as jogadas seguras; aproveite enquanto durarem.",
            "**No fim, toda linha entrega alguma coisa.** Aí, entregue o **menor** grupo de quadradinhos possível.",
            "**Fique de olho nas correntes:** fileiras de quadradinhos em que fechar um deixa você fechar o próximo. Quem controla as correntes longas costuma vencer.",
          ],
        },
        { type: "p", text: "As correntes, o cruzamento duplo e a regra da corrente longa estão em [como ganhar no Jogo dos Pontinhos](/pt/guias/como-ganhar-jogo-dos-pontinhos/)." },
        { type: "tip", text: "No [Jogo dos Pontinhos do GameLake](/pt/jogos/jogo-dos-pontinhos/) você escolhe uma grade de 3×3, 5×5 ou 7×7, joga contra o Hops em três níveis ou com amigos online, e toca em Me ensina para ver uma boa linha com o motivo." },
      ],
    },
  ],
  faq: [
    ["Como se joga o Jogo dos Pontinhos?", "Os jogadores traçam, um de cada vez, uma linha entre dois pontos vizinhos. Quem completa o quarto lado de um quadradinho fica com ele e joga de novo. Quando acabam os quadradinhos, vence quem tiver mais."],
    ["Joga-se de novo depois de fechar um quadradinho?", "Sim. Toda vez que sua linha fecha um quadradinho, você precisa traçar outra linha. É assim que um jogador pode levar uma corrente inteira de uma vez."],
    ["Pode traçar linha na diagonal no Jogo dos Pontinhos?", "Não. As linhas só ligam pontos vizinhos na horizontal ou na vertical."],
    ["Quantos pontos deve ter a grade?", "Para uma partida rápida, 4 × 4 pontos (9 quadradinhos). Para uma clássica, 6 × 6 pontos (25 quadradinhos). Grades maiores dão partidas mais longas e estratégicas."],
    ["Quem começa no Jogo dos Pontinhos?", "Qualquer um; revezem quem começa a cada partida nova. Na maioria das grades, o segundo jogador não tem grande desvantagem."],
    ["Que outros nomes tem o Jogo dos Pontinhos?", "Também é chamado de jogo dos quadradinhos ou pontinho e quadrado. Em inglês é Dots and Boxes, em espanhol Timbiriche, em francês Pipopipette e em alemão Käsekästchen."],
  ],
  related: ["how-to-win-dots-and-boxes", "how-to-win-tic-tac-toe", "how-to-play-nine-mens-morris"],
};

export default article;
