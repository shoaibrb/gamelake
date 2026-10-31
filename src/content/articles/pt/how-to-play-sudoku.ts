import type { TranslatedArticle } from "../types";
import { PUZZLE } from "../en/how-to-play-sudoku";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};
const empty = (r: number, c: number) => PUZZLE[r * 9 + c] === ".";

const article: TranslatedArticle = {
  source: "how-to-play-sudoku",
  slug: "como-jogar-sudoku",
  game: "sudoku",
  title: "Como jogar Sudoku: guia para iniciantes",
  seoTitle: "Como jogar Sudoku para iniciantes (passo a passo) | GameLake",
  description:
    "A regra do Sudoku numa frase e as duas técnicas que resolvem os jogos fáceis: varredura e números únicos. Com exemplos resolvidos e dicas para melhorar.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "O Sudoku é uma grade 9×9 dividida em nove caixas 3×3. Preencha os quadrados vazios de modo que **cada linha, cada coluna e cada caixa 3×3 tenha os números de 1 a 9, sem repetir nenhum**. Não tem conta nenhuma e não é preciso chutar: cada número pode ser deduzido a partir dos que já estão lá, começando pelas linhas, colunas e caixas mais cheias.",
  sections: [
    {
      heading: "As regras do Sudoku",
      blocks: [
        {
          type: "p",
          text: "Essa única regra é tudo. Algumas palavras que você vai ver em qualquer guia:",
        },
        {
          type: "table",
          head: ["Palavra", "Significado"],
          rows: [
            ["Quadrado (célula)", "Uma casa da grade. São 81."],
            ["Linha / coluna", "Uma fileira horizontal / vertical de 9 quadrados."],
            ["Caixa", "Um dos nove blocos 3×3, marcados com linhas mais grossas."],
            [
              "Números dados",
              "Os números que já vêm impressos no começo. Não dá para mudá-los.",
            ],
            [
              "Candidatos (notas)",
              "Pequenas anotações a lápis com os números que um quadrado ainda pode ter.",
            ],
          ],
        },
        {
          type: "p",
          text: "Um Sudoku bem feito tem **exatamente uma solução**, e é por isso que você nunca precisa chutar. Os números são só símbolos: daria para jogar com nove letras ou cores e nada mudaria.",
        },
        {
          type: "diagram",
          diagram: { kind: "sudoku", grid: PUZZLE },
          alt: "Um Sudoku 9×9 com 30 números dados. Linhas mais grossas o dividem em nove caixas 3×3.",
          caption:
            "O jogo de exemplo usado neste guia. No fim, cada linha, coluna e caixa precisa ter os números de 1 a 9 uma vez cada.",
        },
      ],
    },
    {
      heading: "Técnica 1: varra uma caixa procurando um número",
      blocks: [
        {
          type: "p",
          text: "Esta é a técnica que resolve a maioria dos jogos fáceis, muitas vezes chamada de **varredura** ou **cruzamento de linhas**. Escolha um número e uma caixa que ainda não o tem. Depois olhe as linhas e colunas que passam pela caixa: onde esse número já aparece, a linha inteira fica descartada. Se sobrar só um quadrado vazio na caixa, é ali que o número vai.",
        },
        {
          type: "p",
          text: "Pegue a caixa do meio de cima e o número 7. Há um 7 na linha 2 (bem à esquerda), então o 7 não pode ir nessa linha da caixa. Há um 7 na coluna do meio, mais para baixo, e outro no pé da coluna esquerda da caixa. Isso descarta todos os quadrados vazios menos um.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells((r, c) => r < 3 && c >= 3 && c < 6 && empty(r, c)),
            lines: [
              ["1,0", "1,5"],
              ["5,4", "2,4"],
              ["8,3", "2,3"],
            ],
            highlight: ["2,5"],
            answer: { "2,5": "7" },
          },
          alt: "A caixa do meio de cima está sombreada. Linhas que saem dos 7 da linha 2, da coluna 5 e da coluna 4 descartam todos os quadrados vazios dessa caixa, menos o de baixo à direita, onde aparece um 7 verde.",
          caption:
            "Varrendo o 7 na caixa do meio de cima: três 7 que já estão na grade (linhas tracejadas) deixam um só quadrado, então o 7 vai ali.",
        },
        {
          type: "tip",
          text: "Percorra os números em ordem, de 1 a 9, varrendo cada caixa. Depois faça tudo de novo: cada número que você coloca pode destravar outro.",
        },
      ],
    },
    {
      heading: "Técnica 2: o último número que sobra num quadrado",
      blocks: [
        {
          type: "p",
          text: "Às vezes é mais fácil começar por um quadrado em vez de por um número. Olhe tudo o que há na linha, na coluna e na caixa dele. Se já houver oito números diferentes, o nono é o único que cabe. Isso se chama **único nu** (naked single).",
        },
        {
          type: "p",
          text: "O quadrado central do jogo é um bom exemplo. A linha dele tem 1, 2, 3, 4, 8 e 9. A coluna acrescenta 6 e 7. Só falta o 5, então o centro é 5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "A linha, a coluna e a caixa do quadrado central estão sombreadas. Juntas, elas têm todos os números menos o 5, então um 5 verde vai no centro.",
          caption:
            "O quadrado central vê 1, 2, 3, 4, 6, 7, 8 e 9 na sua linha, coluna e caixa. Só o 5 pode ir ali.",
        },
      ],
    },
    {
      heading: "Técnica 3: o que falta numa linha",
      blocks: [
        {
          type: "p",
          text: "Quando uma linha, coluna ou caixa tem só alguns espaços vazios, liste o que está faltando e confira cada espaço. Na linha de cima do exemplo, faltam os números 1, 7, 8 e 9. Anote o que cada quadrado vazio pode ter e você vai ver que **o 1 só cabe em um deles**, então ele vai ali, mesmo que esse quadrado também tenha outras opções. Isso é um **único escondido** (hidden single).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: { "0,2": "89", "0,6": "179", "0,7": "78", "0,8": "789" },
            highlight: ["0,6"],
          },
          alt: "A linha de cima do jogo com os candidatos anotados: 8 ou 9 no terceiro quadrado, 1, 7 ou 9 no sétimo, 7 ou 8 no oitavo, e 7, 8 ou 9 no último. Só o sétimo quadrado pode ter um 1.",
          caption:
            "A linha de cima precisa de 1, 7, 8 e 9. Só o quadrado destacado pode receber o 1.",
        },
      ],
    },
    {
      heading: "Um método passo a passo para iniciantes",
      blocks: [
        {
          type: "ol",
          items: [
            "**Comece onde está mais cheio.** Ache a linha, coluna ou caixa com mais números dados. Menos espaços vazios significa menos opções.",
            "**Varra os números de 1 a 9** pelas nove caixas (técnica 1). Coloque todos os números de que tiver certeza.",
            "**Confira as linhas quase cheias.** Em qualquer linha, coluna ou caixa com dois ou três espaços, liste o que falta (técnica 3).",
            "**Confira quadrados soltos** nas áreas mais cheias (técnica 2).",
            "**Repita.** Cada número que você coloca dá informação nova, então dê mais uma volta.",
            "**Quando não sobrar nada,** anote os candidatos e procure pares. É daí que [o que fazer quando travar no Sudoku](/pt/guias/tecnicas-de-sudoku/) continua.",
          ],
        },
      ],
    },
    {
      heading: "Como melhorar no Sudoku",
      blocks: [
        {
          type: "ul",
          items: [
            "**Nunca chute.** Se não consegue provar um número, deixe o quadrado vazio. Um chute errado pode estragar o resto da grade sem você perceber.",
            "**Use as Notas nos jogos mais difíceis,** mas só depois de colocar os números fáceis. Anotar todos os quadrados cedo demais é lento e esconde as jogadas óbvias.",
            "**Mantenha as notas em ordem.** Cada vez que colocar um número, tire-o das notas da linha, da coluna e da caixa dele.",
            "**Jogue um pouco todo dia.** Um jogo diário é um bom hábito: o Sudoku Diário do GameLake é igual para todo mundo, com uma sequência que cresce a cada dia que você resolve.",
            "**Suba de nível quando o Fácil ficar rápido.** No GameLake, o Fácil se resolve com números únicos, o Médio exige pares e o Difícil pede técnicas de caixa e linha, então cada nível ensina a ideia seguinte.",
            "**Use as dicas para aprender, não para terminar.** O Me ensina do GameLake explica o próximo passo lógico em vez de só preencher um número.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Quais são as regras básicas do Sudoku?",
      "Preencha a grade 9×9 de modo que cada linha, cada coluna e cada caixa 3×3 tenha os números de 1 a 9 exatamente uma vez.",
    ],
    [
      "Precisa ser bom em matemática para jogar Sudoku?",
      "Não. O Sudoku usa os números só como símbolos. Não há nenhuma conta; é pura lógica.",
    ],
    [
      "Por onde um iniciante deve começar no Sudoku?",
      "Pela linha, coluna ou caixa mais cheia. Varra cada número de 1 a 9 pelas caixas e coloque os que só podem ir num quadrado.",
    ],
    [
      "Quantos números um Sudoku precisa ter para ter uma única solução?",
      "Pelo menos 17 números dados. Uma busca por computador concluída em 2012 provou que nenhum Sudoku padrão com 16 números dados ou menos tem solução única. A maioria dos jogos que você vai encontrar tem bem mais.",
    ],
    [
      "Pode chutar no Sudoku?",
      "Evite. Um Sudoku bem feito sempre pode ser resolvido com lógica, e um chute errado pode estragar a grade. No GameLake, um número errado também custa uma das suas três vidas.",
    ],
  ],
  related: [
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
    "how-to-solve-nonograms",
  ],
};

export default article;
