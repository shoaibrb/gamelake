import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinochle",
  slug: "como-jogar-pinochle",
  game: "pinochle",
  title: "Como jogar Pinochle: regras para iniciantes",
  seoTitle: "Como jogar Pinochle: regras para iniciantes | GameLake",
  description: "Aprenda o Pinochle em duplas: o baralho de 48 cartas, o leilão, a escolha do trunfo, as combinações, as regras das vazas e a contagem, passo a passo.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jogar Pinochle (em duplas, 4 jogadores), distribua o **baralho de 48 cartas** (duas de cada 9, J, Q, K, 10 e A em cada naipe), 12 cartas para cada um. Os jogadores **dão lances** com quanto a dupla vai fazer; quem dá o maior lance **escolhe o trunfo**, todos mostram suas **combinações** (grupos de cartas que pontuam) e então se jogam 12 **vazas**, em que cada **ás, dez e rei ganho vale 10**. A dupla que ganhou o leilão precisa cumprir o lance ou perde o valor dele. Vence a primeira dupla a chegar a 1.500.",
  sections: [
    {
      heading: "Jogadores, duplas e baralho",
      blocks: [
        {
          type: "ul",
          items: [
            "Quatro jogadores em duas duplas; os parceiros sentam de frente.",
            "48 cartas: duas cópias de 9, J, Q, K, 10 e A em cada naipe.",
            "Ordem dentro de um naipe, da maior para a menor: **A, 10, K, Q, J, 9**. Repare que o 10 fica acima do rei.",
            "Entre duas cartas iguais, ganha a vaza a que foi jogada primeiro.",
          ],
        },
        { type: "p", text: "[Jogue Pinochle online](/pt/jogos/pinochle/) com a Shelly como parceira contra o Hops e o Pip." },
      ],
    },
    {
      heading: "1. O leilão",
      blocks: [{ type: "p", text: "Começando à esquerda de quem dá as cartas, cada jogador diz quantos pontos sua dupla vai fazer (combinações mais vazas). O mínimo costuma ser **250**, subindo de 10 em 10. Quem passa sai do leilão. O último que sobra ganha o leilão e escolhe o trunfo." }],
    },
    {
      heading: "2. As combinações",
      blocks: [
        { type: "p", text: "Todos baixam suas combinações: grupos de cartas que pontuam para a dupla." },
        {
          type: "table",
          head: ["Combinação", "Cartas", "Pontos"],
          rows: [
            ["Sequência", "A, 10, K, Q, J de trunfo", "150"],
            ["Casamento real", "K, Q de trunfo", "40"],
            ["Casamento", "K, Q de outro naipe", "20"],
            ["Pinochle", "Q♠ e J♦", "40"],
            ["Dix", "9 de trunfo", "10"],
            ["Quatro ases", "Um ás de cada naipe", "100"],
            ["Quatro reis", "Um rei de cada naipe", "80"],
            ["Quatro damas", "Uma dama de cada naipe", "60"],
            ["Quatro valetes", "Um valete de cada naipe", "40"],
          ],
          caption: "Os valores mais comuns nos EUA. Combinações duplas valem bem mais (uma sequência dupla vale 1.500).",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["Q♠", "J♦"] }] },
          alt: "A dama de espadas e o valete de ouros lado a lado.",
          caption: "Um pinochle: Q♠ com J♦, vale 40.",
        },
      ],
    },
    {
      heading: "3. Jogando as vazas",
      blocks: [
        {
          type: "ol",
          items: [
            "Quem ganhou o leilão abre a primeira vaza; quem ganha cada vaza abre a seguinte.",
            "É obrigatório **seguir o naipe** e, se der, jogar uma carta que **supere** a maior jogada até ali.",
            "Se não puder seguir o naipe, é obrigatório **trunfar**, superando qualquer trunfo já jogado se puder.",
            "Só quando não pode seguir nem trunfar você pode descartar qualquer carta.",
          ],
        },
      ],
    },
    {
      heading: "4. Contando a mão",
      blocks: [
        { type: "p", text: "Cada dupla marca **10 para cada ás, dez e rei** que ganhou, mais 10 pela última vaza (250 no total). Uma dupla só fica com suas combinações se ganhou pelo menos uma vaza. Se combinações mais vazas da dupla do leilão alcançarem o lance, ela marca tudo; se não, **perde o lance** (menos o valor do lance) e não marca mais nada nessa mão. A outra dupla sempre marca o que fez." },
        { type: "p", text: "Veja [pontuação e combinações do Pinochle](/pt/guias/pontuacao-pinochle/) com exemplos resolvidos." },
      ],
    },
  ],
  faq: [
    ["Quantas cartas tem o baralho de Pinochle?", "48: duas cópias de 9, J, Q, K, 10 e A em cada um dos quatro naipes."],
    ["O 10 ganha do rei no Pinochle?", "Sim. Dentro de um naipe a ordem é A, 10, K, Q, J, 9."],
    ["Qual é o lance mínimo?", "Normalmente 250 no Pinochle em duplas; se todos os outros passarem, quem deu as cartas é obrigado a ficar com 250."],
    ["Quantos pontos ganham a partida?", "1.500 é o alvo mais comum; o GameLake também tem uma partida mais curta, até 1.000."],
  ],
  related: ["pinochle-scoring-and-meld", "pinochle-bidding-strategy", "how-to-play-spades"],
};

export default article;
