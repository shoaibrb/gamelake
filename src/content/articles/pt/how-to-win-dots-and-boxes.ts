import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-dots-and-boxes",
  slug: "como-ganhar-jogo-dos-pontinhos",
  game: "dotsandboxes",
  title: "Como ganhar no Jogo dos Pontinhos: correntes e cruzamento duplo",
  seoTitle: "Como ganhar no Jogo dos Pontinhos | GameLake",
  description: "Estratégia do Jogo dos Pontinhos: linhas seguras, correntes, o truque do cruzamento duplo para manter o controle e a regra da corrente longa.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para ganhar no Jogo dos Pontinhos, **trace linhas seguras** (nunca o terceiro lado de um quadradinho) pelo máximo de tempo possível e depois **assuma o controle das correntes longas**. Quando o adversário abrir uma corrente, **leve tudo menos os dois últimos quadradinhos** e devolva esses dois com uma única linha (o **cruzamento duplo**): ele leva 2 quadradinhos, mas precisa abrir a próxima corrente para você. Planeje com a **regra da corrente longa** para as correntes caírem do seu lado.",
  sections: [
    {
      heading: "1. Linhas seguras e o final",
      blocks: [{ type: "p", text: "Toda partida tem duas partes. Primeiro, os dois jogadores traçam **linhas seguras**, que não deixam nenhum quadradinho com três lados. Uma hora elas acabam, e toda jogada entrega quadradinhos ao outro. **Quem é obrigado a jogar primeiro nesse final costuma perder**, então a partida de verdade é ver quem fica sem linhas seguras primeiro." }],
    },
    {
      heading: "2. Correntes",
      blocks: [
        { type: "p", text: "Uma **corrente** é uma fileira de quadradinhos ligados de modo que fechar um dá a linha para o próximo. Assim que qualquer linha dentro de uma corrente é traçada, o outro jogador pode levar a corrente inteira, um quadradinho atrás do outro." },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 2, h: ["---", "---", "..."], v: ["....", "...."], boxes: ["ccc", "..."] },
          alt: "Uma grade de 3 por 2 quadradinhos. A fileira de cima tem os lados de cima e de baixo traçados, formando uma corrente de três quadradinhos aberta nas duas pontas, em azul-esverdeado.",
          caption: "Uma corrente de três quadradinhos (azul-esverdeado). Qualquer linha dentro dela deixa o próximo jogador levar os três.",
        },
        {
          type: "ul",
          items: [
            "**Correntes curtas** (1 ou 2 quadradinhos) saem baratas de entregar.",
            "**Correntes longas** (3 ou mais) decidem a partida.",
            "**Laços** (uma corrente que se fecha em si mesma) valem ainda mais para quem os leva.",
          ],
        },
      ],
    },
    {
      heading: "3. O cruzamento duplo: entregue dois para ganhar muitos",
      blocks: [
        { type: "p", text: "Este é o truque que separa bons jogadores de iniciantes. Quando o adversário abre uma corrente longa, **não leve todos os quadradinhos**. Leve todos menos os dois últimos e trace a linha da **ponta oposta** da corrente. Os dois últimos ficam com uma única linha entre eles." },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 4, rows: 1, h: ["----", "----"], v: ["|||.g"], boxes: ["YY!!"] },
          alt: "Uma corrente de quatro quadradinhos em fila. Os dois primeiros são seus (rosa). Os dois últimos estão em laranja, e a linha da ponta direita está marcada em verde-limão como a jogada a fazer.",
          caption: "Você levou dois quadradinhos. Trace a ponta (verde-limão) em vez de levar o resto: o adversário leva os dois últimos com a linha do meio e depois precisa abrir a próxima corrente.",
        },
        { type: "p", text: "O adversário leva os dois quadradinhos com uma só linha, mas **precisa jogar de novo**, e as únicas linhas que restam abrem outra corrente para você. Entregue 2 e leve o resto: em duas ou três correntes, isso vence a maioria das partidas." },
        { type: "tip", text: "Quando for você a entregar uma corrente de dois, trace a linha **do meio**, não a de uma ponta. Assim o adversário não consegue fazer o cruzamento duplo em você." },
      ],
    },
    {
      heading: "4. A regra da corrente longa",
      blocks: [
        { type: "p", text: "Para dois jogadores existe uma regra de contagem simples, descrita pelo matemático Elwyn Berlekamp. Numa grade com **número par de pontos** (como 4 × 4 ou 6 × 6), **o primeiro jogador quer um número par de correntes longas**, e o segundo, um número ímpar. Numa grade com número ímpar de pontos, é o contrário." },
        { type: "p", text: "Enquanto houver linhas seguras, conduza o tabuleiro: divida uma corrente longa em duas, ou junte duas curtas numa longa, para a conta sair a seu favor." },
      ],
    },
    {
      heading: "5. Lista rápida",
      blocks: [
        {
          type: "ol",
          items: [
            "Nunca trace um terceiro lado enquanto houver linhas seguras.",
            "Conte as correntes longas e busque o seu número.",
            "Quando for obrigado a entregar quadradinhos, entregue primeiro a menor corrente.",
            "Entregue uma corrente de 2 pela linha do meio.",
            "Quando ganhar uma corrente longa, faça o cruzamento duplo no fim para manter o controle.",
          ],
        },
        { type: "tip", text: "Pratique no [Jogo dos Pontinhos do GameLake](/pt/jogos/jogo-dos-pontinhos/): o Hops no Difícil usa correntes e o cruzamento duplo, e o Me ensina mostra uma boa linha com o motivo. Novo no jogo? Comece por [como jogar o Jogo dos Pontinhos](/pt/guias/como-jogar-jogo-dos-pontinhos/)." },
      ],
    },
  ],
  faq: [
    ["Qual é o truque para ganhar no Jogo dos Pontinhos?", "O cruzamento duplo: quando o adversário abre uma corrente longa, leve todos os quadradinhos menos os dois últimos e devolva esses dois. Ele vai ter de abrir a próxima corrente para você."],
    ["É melhor começar ou jogar em segundo?", "Nenhum dos dois é claramente melhor. O que importa é a regra da corrente longa: em grades com número par de pontos, o primeiro jogador quer um número par de correntes longas."],
    ["O que é uma corrente no Jogo dos Pontinhos?", "Uma fileira de quadradinhos em que cada um que você fecha dá a linha para o próximo. Assim que uma corrente é aberta, um jogador pode levar tudo."],
    ["O que é a regra da corrente longa?", "Num tabuleiro com número par de pontos, o primeiro jogador deve buscar um número par de correntes de 3 ou mais quadradinhos, e o segundo, um número ímpar. Com número ímpar de pontos, inverte."],
    ["Como evitar entregar quadradinhos?", "Nunca trace o terceiro lado de um quadradinho enquanto houver uma linha segura em outro lugar. Quando não houver mais nenhuma, entregue a corrente mais curta."],
  ],
  related: ["how-to-play-dots-and-boxes", "how-to-win-tic-tac-toe", "nine-mens-morris-strategy"],
};

export default article;
