import type { TranslatedArticle } from "../types";

const EMPTY = Array.from({ length: 10 }, () => "..........");

/** Every square where row + column is even (same as the English file). */
const CHECKER = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 2 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Every third diagonal (same as the English file). */
const EVERY_THIRD = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 3 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Rows with some squares replaced: [row, col, char]. */
function mark(marks: [number, number, string][]) {
  const rows = EMPTY.map((r) => r.split(""));
  for (const [r, c, ch] of marks) rows[r][c] = ch;
  return rows.map((r) => r.join(""));
}

const article: TranslatedArticle = {
  source: "sea-battle-strategy",
  slug: "como-ganhar-na-batalha-naval",
  game: "battleship",
  title: "Como ganhar na Batalha Naval: onde atirar e esconder os barcos",
  seoTitle: "Como ganhar na Batalha Naval: tiros e barcos | GameLake",
  description:
    "Ganhe mais na Batalha Naval: procure em tabuleiro de xadrez, mire no meio, afunde rápido e use a regra de não encostar. E onde esconder a sua frota.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganhar na Batalha Naval, **procure em padrão de tabuleiro de xadrez**: todo barco tem pelo menos duas casas, então atirar em casas alternadas basta para achar todos. Comece perto do **meio**, onde cabe o maior número de posições de barco. Depois de um acerto, atire nas quatro casas em volta e então **siga a linha**. No GameLake os barcos nunca se encostam, então pule as casas em volta de um barco afundado.",
  sections: [
    {
      heading: "As regras que definem a estratégia",
      blocks: [
        {
          type: "p",
          text: "A Batalha Naval é o clássico jogo naval de adivinhação que todo mundo conhece do papel quadriculado. No GameLake você e o Hops escondem cada um cinco barcos numa carta náutica de 10×10, com linhas de A a J e colunas de 1 a 10:",
        },
        {
          type: "table",
          head: ["Barco", "Tamanho"],
          rows: [
            ["Balsa", "5"],
            ["Rebocador", "4"],
            ["Veleiro", "3"],
            ["Barco a remo", "3"],
            ["Canoa", "2"],
          ],
          caption: "17 casas de barco em 100.",
        },
        {
          type: "p",
          text: "Duas regras importam mais para a estratégia. **Os barcos nunca se encostam**, nem ponta com ponta, então sempre há um anel de água livre em volta de cada um. E **um acerto ou um afundamento dá direito a outro tiro**, então terminar um barco rápido mantém a sua vez.",
        },
      ],
    },
    {
      heading: "Procurando: atire num tabuleiro de xadrez",
      blocks: [
        {
          type: "p",
          text: "Imagine a carta náutica como um tabuleiro de xadrez. Um barco de duas casas ou mais, na horizontal ou na vertical, sempre cobre pelo menos uma casa escura **e** uma clara. Então, se você só atirar nas casas escuras, tem a garantia de acertar todos os barcos pelo menos uma vez, usando no máximo **50 tiros em vez de 100**.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: CHECKER },
          alt: "Uma grade 10 por 10 com casas alternadas pintadas de turquesa num padrão de tabuleiro de xadrez, 50 casas no total.",
          caption:
            "As 50 casas turquesa: todo barco da carta precisa encostar em pelo menos uma delas.",
        },
        {
          type: "p",
          text: "Depois que a canoa afunda, o menor barco que sobra tem três casas, e dá para espaçar ainda mais: uma diagonal a cada **três** basta, o que dá só 34 casas.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: EVERY_THIRD },
          alt: "Uma grade 10 por 10 com linhas diagonais de casas turquesa, uma diagonal a cada três, 34 casas no total.",
          caption:
            "Com só barcos de 3 casas ou mais sobrando, estas 34 casas bastam para achar todos.",
        },
      ],
    },
    {
      heading: "Mire primeiro no meio",
      blocks: [
        {
          type: "p",
          text: "Nem toda casa tem a mesma chance de esconder um barco. Conte de quantos jeitos cada barco poderia passar por uma casa e o meio ganha com folga: uma casa de canto pode ser coberta de só 10 jeitos pelos cinco barcos, uma casa central de 34. As bordas têm menos chance simplesmente porque os barcos perto delas têm menos jeitos de caber.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            heat: true,
            numbers: true,
          },
          alt: "Um mapa de calor da carta náutica 10 por 10 vazia. Cada casa mostra de quantos jeitos os cinco barcos poderiam cobri-la: 10 nos cantos, subindo até 34 nas quatro casas do centro.",
          caption:
            "Numa carta vazia: de quantos jeitos os cinco barcos poderiam passar por cada casa. Laranja mais escuro quer dizer mais provável.",
        },
        {
          type: "p",
          text: "Então comece o seu tabuleiro de xadrez pelo meio e vá para fora. Conforme as águas se acumulam, refaça a conta de cabeça: uma casa cercada de águas não comporta mais a balsa, então trechos abertos de água viram os melhores alvos. É exatamente assim que o Hops joga no **Difícil**.",
        },
      ],
    },
    {
      heading: "Mirando: depois de um acerto",
      blocks: [
        {
          type: "p",
          text: "Um acerto mostra que há um barco ali, mas não para que lado ele está. Atire nas **quatro vizinhas** (cima, baixo, esquerda, direita), nunca nas diagonais: barcos não fazem curva. Quando um segundo acerto mostrar a direção, continue nessa linha até dar água e depois volte e tente a outra ponta.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [3, 4, "*"],
                  [5, 4, "*"],
                  [4, 3, "*"],
                  [4, 5, "*"],
                ]),
              },
              alt: "Um acerto em E5, com anéis de alvo verde-limão nas quatro casas ao lado: D5, F5, E4 e E6.",
              caption: "Um acerto em E5: teste as quatro casas em volta.",
            },
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [4, 5, "x"],
                  [3, 4, "o"],
                  [4, 3, "*"],
                  [4, 6, "*"],
                ]),
              },
              alt: "Acertos em E5 e E6 e uma água em D5. Anéis de alvo verde-limão marcam E4 e E7, as duas pontas da linha.",
              caption:
                "Um segundo acerto em E6: o barco está deitado, então atire nas pontas, E4 e E7.",
            },
          ],
        },
        {
          type: "tip",
          text: "Como um acerto dá outro tiro, uma fase de mira bem jogada pode afundar um barco inteiro numa só vez.",
        },
      ],
    },
    {
      heading: "Use a regra de não encostar",
      blocks: [
        {
          type: "p",
          text: "Quando um barco afunda, todas as casas que encostam nele, inclusive pelas pontas, precisam ser água. Risque essas casas e não gaste nenhum tiro nelas. Em volta de uma balsa afundada em água aberta, são até 16 casas em que você nunca precisa atirar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: mark([
              [2, 3, "x"],
              [2, 4, "x"],
              [2, 5, "x"],
              [1, 2, "-"],
              [1, 3, "-"],
              [1, 4, "-"],
              [1, 5, "-"],
              [1, 6, "-"],
              [2, 2, "-"],
              [2, 6, "-"],
              [3, 2, "-"],
              [3, 3, "-"],
              [3, 4, "-"],
              [3, 5, "-"],
              [3, 6, "-"],
            ]),
            boats: [{ r: 2, c: 3, len: 3 }],
          },
          alt: "Um barco de três casas afundado em C4 a C6, com acertos em cada casa. As doze casas em volta dele, de B3 a D7, estão riscadas como água.",
          caption:
            "Um veleiro afundado em C4–C6: as 12 casas riscadas em volta dele não podem ter barco.",
        },
        {
          type: "p",
          text: "A mesma regra ajuda na procura. Uma casa espremida entre o anel de um barco afundado e a borda pode ser pequena demais para qualquer barco que ainda está boiando, então dá para pulá-la também.",
        },
      ],
    },
    {
      heading: "Onde esconder os seus barcos",
      blocks: [
        {
          type: "p",
          text: "No GameLake você não arrasta os barcos: toca em **Embaralhar barcos** até gostar da disposição, e toda disposição segue a regra de não encostar. Então a questão é qual embaralhamento manter.",
        },
        {
          type: "ul",
          items: [
            "**Contra o Hops no Difícil, prefira as bordas.** O Difícil mira onde os barcos têm mais chance de caber, que é o meio. Em 3.000 partidas de teste que rodamos com o código do próprio jogo, frotas com pelo menos metade das casas na borda duraram cerca de quatro tiros a mais contra o Difícil do que frotas com menos de um quinto ali.",
            "**No Fácil e no Médio, quase não faz diferença.** O Fácil atira ao acaso e o Médio procura no tabuleiro de xadrez, então nenhuma disposição é muito mais segura que outra. Nas nossas partidas de teste, a diferença foi de cerca de um tiro.",
            "**Contra pessoas, evite padrões.** Os cinco barcos enfileirados, ou a mesma disposição toda partida, são descobertos. Misture bordas e água aberta, na horizontal e na vertical.",
            "**Esconda bem a canoa.** Com duas casas, ela é o barco mais difícil de achar: contra o Difícil, foi o último barco boiando em mais da metade das nossas partidas de teste, e um barco ainda boiando é uma partida que ainda não está perdida.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            boats: [
              { r: 9, c: 2, len: 5 },
              { r: 1, c: 9, len: 4, vertical: true },
              { r: 0, c: 1, len: 3 },
              { r: 4, c: 0, len: 3, vertical: true },
              { r: 5, c: 5, len: 2, vertical: true },
            ],
          },
          alt: "Uma frota posicionada quase toda nas bordas: a balsa em J3 a J7, o rebocador descendo de B10 a E10, um barco de três em A2 a A4, outro descendo de E1 a G1, e a canoa em água aberta em F6 e G6.",
          caption:
            "Uma disposição que serviria contra o Difícil: quatro barcos nas bordas, nenhum encostado, e a canoa em água aberta para o padrão não ficar óbvio demais.",
        },
      ],
    },
    {
      heading: "Como o Hops joga",
      blocks: [
        {
          type: "table",
          head: ["Nível", "Como o Hops procura", "Depois de um acerto"],
          rows: [
            ["Fácil", "Casas ao acaso", "Termina de afundar o barco"],
            [
              "Médio",
              "Casas ao acaso no tabuleiro de xadrez, pulando a água em volta dos barcos afundados",
              "Termina de afundar o barco",
            ],
            [
              "Difícil",
              "A casa onde cabe o maior número de posições de barco, recalculada a cada tiro",
              "Termina de afundar o barco",
            ],
          ],
        },
        {
          type: "p",
          text: "Para vencer o Difícil você precisa procurar pelo menos tão bem quanto ele, o que significa tabuleiro de xadrez, meio primeiro e a regra de não encostar, tudo junto. Se você curte jogos de lógica e probabilidade, [como ganhar no Campo Minado](/pt/guias/como-ganhar-no-campo-minado/) usa o mesmo tipo de raciocínio, e [como ganhar no jogo de damas](/pt/guias/como-ganhar-no-jogo-de-damas/) e [como ganhar no 4 em linha](/pt/guias/como-ganhar-no-4-em-linha/) são bons próximos desafios contra o Hops.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia na Batalha Naval?",
      "Procure num tabuleiro de xadrez começando pelo meio, atire nas quatro vizinhas depois de um acerto e siga a linha, e pule todas as casas que encostam num barco afundado.",
    ],
    [
      "Qual é o melhor lugar para colocar os barcos?",
      "Não existe casa sempre segura, mas contra um adversário que usa probabilidade, como o Hops no Difícil, barcos nas bordas duram um pouco mais porque o meio é procurado primeiro. Contra pessoas, evite padrões previsíveis.",
    ],
    [
      "Qual é o melhor primeiro tiro?",
      "Uma das quatro casas do centro (E5, E6, F5 ou F6). Elas podem ser cobertas por mais posições de barco do que qualquer outra casa.",
    ],
    [
      "Os barcos podem se encostar na Batalha Naval?",
      "Não no GameLake: os barcos nunca se encostam, nem pelas pontas. Algumas regras de tabuleiro permitem, então combinem isso antes de jogar com os amigos.",
    ],
    [
      "Acertar dá direito a outra jogada?",
      "No GameLake, sim: um acerto ou um afundamento deixa você atirar de novo. Depois de uma água, é a vez do outro jogador.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-checkers",
  ],
};

export default article;
