import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "hard-hangman-words",
  slug: "palavras-dificeis-forca",
  game: "hangman",
  title: "Palavras difíceis para a forca (e por que funcionam)",
  seoTitle: "Palavras difíceis para o jogo da forca | GameLake",
  description: "As palavras mais difíceis de adivinhar na forca: curtas, com letras raras como J, Z, X ou K e sem A nem E, mais finais traiçoeiros e por que confundem.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "As palavras mais difíceis para a forca são **curtas, com letras raras e sem as vogais de sempre**, como **LUZ, JUIZ, KIWI, JEJUM e CUSCUZ**. Palavras longas são mais fáceis, porque cada acerto preenche muitos espaços. Escolha palavras com **J, Z, X, K, W ou Q**, que **não tenham A nem E** (as duas primeiras letras que quase todo mundo chuta em português) ou que **terminem de um jeito incomum** (FÊNIX, TÓRAX), e quem adivinha fica sem chances rapidinho.",
  sections: [
    {
      heading: "Por que algumas palavras são tão difíceis",
      blocks: [
        { type: "p", text: "Em português quase todo mundo começa pelas vogais e pelas letras comuns: A, E, O, I, depois S, R, M, N. Uma palavra difícil não entrega nada com esses chutes. Três coisas deixam uma palavra dura:" },
        {
          type: "ul",
          items: [
            "**Ela é curta.** Uma palavra de 3 ou 4 letras tem poucos espaços: cada erro pesa muito e o padrão dá poucas pistas.",
            "**Ela usa letras raras.** J, Z, X, K, W e Q são chutadas tarde, quando os erros já se acumularam.",
            "**Ela não tem A nem E.** LUZ, KIWI e JUDÔ escapam das duas primeiras letras que quase todo mundo chuta.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "AEOSRI", used: [0, 1, 2, 3, 4, 5], slots: "___", theme: "Palavra secreta: LUZ" },
          alt: "Seis letras apagadas, A E O S R I, todas erradas, acima de três espaços vazios.",
          caption: "Adivinhando LUZ: as seis letras mais chutadas erram. No Difícil, a partida já acabou.",
        },
      ],
    },
    {
      heading: "Palavras curtas com letras raras",
      blocks: [
        { type: "p", text: "São as mais duras de todas. Nenhuma é estranha: todo mundo conhece, mas elas fogem das letras que se chutam primeiro." },
        {
          type: "table",
          head: ["3–4 letras", "5 letras", "6 ou mais"],
          rows: [
            ["LUZ", "JEJUM", "XADREZ"],
            ["VOZ", "FUZIL", "ZIGUEZAGUE"],
            ["JUIZ", "XAMPU", "JIBOIA"],
            ["KIWI", "ZEBRA", "QUEIJO"],
            ["TÁXI", "FÊNIX", "VEXAME"],
            ["BOXE", "TÓRAX", "XÍCARA"],
            ["FIXO", "VALSA", "CUSCUZ"],
            ["XALE", "JOVEM", "ABACAXI"],
          ],
          caption: "No jogo, acentos e cedilha não contam (o Ê de FÊNIX é um E).",
        },
      ],
    },
    {
      heading: "Palavras sem A nem E",
      blocks: [
        {
          type: "table",
          head: ["Curtas", "Mais longas"],
          rows: [
            ["LUZ", "BIQUÍNI"],
            ["CRUZ", "CUSCUZ"],
            ["KIWI", "CHUCHU"],
            ["JUDÔ", "OURIÇO"],
            ["IGLU", "MOSQUITO"],
            ["RUGBY", "TUIUIÚ"],
            ["OVO", "BISCOITO"],
            ["COCO", "PIRULITO"],
          ],
          caption: "As duas primeiras letras erram. Só quem chuta cedo o O, o U ou o I tem chance.",
        },
      ],
    },
    {
      heading: "Armadilhas: palavras estrangeiras e finais raros",
      blocks: [
        { type: "p", text: "Palavras que vieram de outras línguas e finais incomuns quebram os padrões que todo mundo espera em português:" },
        {
          type: "ul",
          items: [
            "**Palavras estrangeiras com letras raras:** KETCHUP, KARATÊ, HÓQUEI, WAFFLE, YOGA, KIWI",
            "**Finais em X ou Z:** FÊNIX, TÓRAX, ÔNIX, NARIZ, ARROZ, XADREZ",
            "**Letras raras repetidas:** JEJUM, CUSCUZ, CHUCHU, ZIGUEZAGUE",
          ],
        },
        { type: "tip", text: "Vai jogar com amigos? Escolha uma palavra que todo mundo conheça. Uma palavra raríssima ganha, mas não tem graça. LUZ, JUIZ e KIWI são justas e mesmo assim brutais." },
      ],
    },
    {
      heading: "Como adivinhar uma palavra difícil",
      blocks: [
        {
          type: "ol",
          items: [
            "Se a palavra é **curta e o A e o E erraram**, chute **o O e o U** logo em seguida.",
            "Se aparecer um **Z ou um X no fim**, pense em finais como -UZ, -OZ, -EZ, -IZ ou -AX.",
            "Use o **tema**, se houver: quando você sabe que é um animal, KIWI, TUIUIÚ e JIBOIA vêm rápido à cabeça.",
          ],
        },
        { type: "p", text: "Mais dicas em [como jogar e ganhar na forca](/pt/guias/como-jogar-forca/). Quer palavras mais fáceis para crianças ou uma festa? Veja as [palavras e frases para o jogo da forca](/pt/guias/palavras-para-jogo-da-forca/)." },
        { type: "tip", text: "No [Jogo da Forca do GameLake](/pt/jogos/jogo-da-forca/), com 2 jogadores um digita uma palavra secreta para o outro, e nas mesas online cabem de 2 a 6 amigos. Teste uma destas com eles." },
      ],
    },
  ],
  faq: [
    ["Qual é a palavra mais difícil na forca?", "Em português costumam ser palavras curtas sem A nem E e com letras raras, como LUZ, JUIZ, KIWI ou CUSCUZ: elas fogem das letras que quase todo mundo chuta primeiro."],
    ["Palavras longas são difíceis na forca?", "Normalmente não. Elas têm muitos espaços, então quase todo acerto revela várias letras e a forma da palavra aparece rápido. As curtas com letras raras são mais difíceis."],
    ["Quais palavras difíceis são boas para jogar com amigos?", "Palavras curtas e conhecidas com letras raras: LUZ, VOZ, JUIZ, KIWI, JEJUM, XAMPU, FÊNIX e XADREZ. Todo mundo conhece, mas elas fogem dos chutes de sempre."],
    ["Que letra chutar se o A e o E não estão?", "O O ou o U, depois o I. Palavras como LUZ, CRUZ, COCO, IGLU ou KIWI não têm nem A nem E."],
    ["Qual é uma palavra difícil de 5 letras para a forca?", "JEJUM, FUZIL, XAMPU, FÊNIX, TÓRAX e ZEBRA são boas opções difíceis de 5 letras."],
  ],
  related: ["good-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
