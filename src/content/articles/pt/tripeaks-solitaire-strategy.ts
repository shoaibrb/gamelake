import type { TranslatedArticle } from "../types";

/** One peak in the middle of a game: the 8♣ is already gone from the bottom row. */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "7s", "9s"]];

const article: TranslatedArticle = {
  source: "tripeaks-solitaire-strategy",
  slug: "estrategia-paciencia-tripeaks",
  game: "tripeaks",
  title: "Estratégia de Paciência TriPeaks: 7 dicas para sequências mais longas",
  seoTitle: "Estratégia de Paciência TriPeaks: 7 dicas | GameLake",
  description:
    "Vença mais no TriPeaks: descubra primeiro as cartas viradas para baixo, planeje a sequência mais longa, mexa nos três picos e pense antes de comprar.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "A melhor estratégia no TriPeaks é **descobrir primeiro as cartas viradas para baixo**: quando duas cartas encaixam no monte, jogue a que descobre uma carta escondida, porque cada carta nova é um novo jeito de continuar. Antes de cada jogada, **procure a sequência mais longa** que você vê, mexa nos **três picos** e **pense antes de comprar**, guardando cartas que sirvam de ponte para a próxima compra. Sequências longas e cartas sobrando na compra também são onde estão os pontos.",
  sections: [
    {
      heading: "1. Descubra primeiro as cartas viradas para baixo",
      blocks: [
        {
          type: "p",
          text: "No TriPeaks você só pode planejar com as cartas que vê, e 18 das 28 começam viradas para baixo. Uma jogada que **vira uma carta** dá informação nova e uma nova chance de continuar; uma jogada que não descobre nada só gasta uma carta. Quando duas cartas encaixam, a que descobre algo costuma ser melhor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PEAK,
            stock: 15,
            waste: "8d",
            labels: ["Compra", "Monte"],
            ring: ["7s"],
            warn: ["9s"],
          },
          alt: "Um pico de TriPeaks com o 8 de ouros no monte. Na fileira de baixo, o 7 de espadas está circulado em verde-limão e o 9 de espadas em laranja. O 6 de ouros, acima do 7, está escurecido, ainda coberto por ele.",
          caption: "O 7♠ e o 9♠ encaixam os dois no 8♦. Jogue o 7♠: ele descobre a carta de cima (aqui o 6♦, que encaixa em seguida). O 9♠ ainda não descobre nada.",
        },
        {
          type: "p",
          text: "No desenho as cartas escurecidas aparecem para você acompanhar o exemplo; no jogo elas estão viradas para baixo. O 6♦ vira assim que o 7♠ sai, e encaixa logo nele. Se você tivesse jogado o 9♠, a sequência teria parado ali.",
        },
      ],
    },
    {
      heading: "2. Procure a sequência mais longa que dá para ver",
      blocks: [
        {
          type: "p",
          text: "Cada carta de uma sequência vale 10 a mais que a anterior, então **uma sequência de 10 cartas vale 550, enquanto duas sequências de 5 valem só 300**. Antes de jogar, trace todos os caminhos pelas cartas viradas para cima: 7, 8, 9, 10 é melhor que parar no 8, e uma sequência pode dar meia-volta (7, 8, 7, 6) sempre que isso levar mais longe.",
        },
        {
          type: "tip",
          text: "Conte também as cartas que você vai virar no caminho. Uma sequência que termina ao lado de uma carta recém-virada muitas vezes ainda não acabou.",
        },
      ],
    },
    {
      heading: "3. Mexa nos três picos",
      blocks: [
        {
          type: "p",
          text: "É tentador limpar um pico de cada vez, mas um pico ignorado mantém as cartas viradas para baixo presas até o fim, e elas podem ser justamente as que você precisa. Distribua as jogadas para que cartas virem em **todos** os picos. Quanto mais cartas viradas para cima houver na disposição, mais opções você terá a cada carta nova no monte.",
        },
      ],
    },
    {
      heading: "4. Guarde suas cartas-ponte",
      blocks: [
        {
          type: "p",
          text: "Às vezes uma carta encaixa agora, mas é a única carta virada para cima que vai encaixar na próxima carta da compra ou ligar dois grupos de cartas depois. Jogá-la como última carta de uma sequência curta é desperdício. Se uma sequência vai acabar de qualquer jeito, pense em quais cartas viradas para cima você quer guardar para depois da próxima compra.",
        },
        {
          type: "p",
          text: "É por isso que o **Me ensina** às vezes diz que uma carta encaixa, mas jogá-la agora leva a um beco sem saída: comprar antes guarda essa carta para depois.",
        },
      ],
    },
    {
      heading: "5. Pense antes de comprar",
      blocks: [
        {
          type: "p",
          text: "A compra é percorrida uma vez só, e cada compra encerra sua sequência. Antes de tocar nela:",
        },
        {
          type: "ol",
          items: [
            "Confira **todas** as cartas descobertas dos três picos. Uma carta na ponta direita é fácil de não ver.",
            "Pergunte-se do que você precisa: quais valores começariam uma sequência longa entre as cartas que você vê?",
            "Lembre que cada valor tem quatro cartas. Se três valetes já saíram, não conte com o último para salvar um 10 e uma dama sozinhos.",
            "Compre quando nada ajudar. Cada carta que sobra na compra quando você vence vale 25 pontos, então terminar cedo compensa.",
          ],
        },
      ],
    },
    {
      heading: "6. Cuidado com reis e ases no Difícil",
      blocks: [
        {
          type: "p",
          text: "No Fácil, no Médio e no Diário, o rei e o ás são vizinhos, então as sequências podem dar a volta da dama para o rei, o ás e o 2. No **Difícil** não são: um ás só aceita um 2 e um rei só uma dama, o que faz deles becos sem saída naturais. Descubra cedo as cartas ao redor deles e tente jogá-los no fim de uma sequência, não no meio.",
        },
      ],
    },
    {
      heading: "7. Aprenda com o Desfazer e o Me ensina",
      blocks: [
        {
          type: "p",
          text: "Toda mão do GameLake foi verificada por um solucionador, então sempre dá para vencer. Se acabarem as jogadas, use **Desfazer** até a última grande escolha e tente a outra carta, ou toque em **Jogar esta mão de novo**. O **Me ensina** mostra uma jogada que mantém a mão vencível e explica por quê, sem revelar cartas viradas para baixo. Jogue algumas mãos com ele e você vai começar a ver os mesmos padrões sozinho.",
        },
        {
          type: "p",
          text: "Começando agora? Veja [como jogar Paciência TriPeaks](/pt/guias/como-jogar-paciencia-tripeaks/). O mesmo planejamento ajuda na [Paciência Golfe](/pt/guias/estrategia-paciencia-golfe/) e na [Paciência Pirâmide](/pt/guias/estrategia-paciencia-piramide/), e nossas [dicas para ganhar na paciência](/pt/guias/como-ganhar-na-paciencia/) tratam do jogo clássico. Depois [jogue Paciência TriPeaks](/pt/jogos/paciencia-tripeaks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia para o TriPeaks?",
      "Descubra primeiro as cartas viradas para baixo, procure a sequência mais longa antes de jogar, mexa nos três picos e confira todas as cartas viradas para cima antes de comprar.",
    ],
    [
      "Qual carta jogar quando duas encaixam?",
      "Normalmente a que vira uma carta para cima. Se nenhuma vira, jogue a que começa a sequência mais longa que você vê e guarde a outra como ponte para depois.",
    ],
    [
      "Como fazer uma pontuação alta no TriPeaks?",
      "Faça sequências longas: cada carta de uma sequência vale 10 a mais que a anterior, então uma sequência de 10 vale 550. Limpe os cumes pelos bônus, vença com cartas sobrando na compra (25 cada) e termine rápido num nível mais difícil.",
    ],
    [
      "Vale a pena comprar cedo?",
      "Só quando nada útil encaixa. Cada compra encerra sua sequência, e cada carta da compra que você não precisa soma pontos quando você vence.",
    ],
    [
      "TriPeaks é sorte ou habilidade?",
      "As duas coisas. As cartas escondidas e a ordem da compra são sorte, mas qual carta você joga e quando compra é habilidade. Toda mão do GameLake pode ser vencida com as jogadas certas.",
    ],
  ],
  related: ["how-to-play-tripeaks-solitaire", "golf-solitaire-strategy", "pyramid-solitaire-strategy", "how-to-win-solitaire"],
};

export default article;
