import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "castling-en-passant-stalemate",
  slug: "roque-en-passant-afogamento",
  game: "chess",
  title: "Roque, en passant e afogamento: as regras explicadas",
  seoTitle: "Roque, en passant e afogamento no xadrez | GameLake",
  description:
    "As três regras do xadrez que mais geram discussão: como e quando fazer o roque, como funciona o en passant e por que o afogamento é empate, não vitória.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "O **roque** move o seu rei duas casas em direção a uma torre, e a torre pula para a casa que o rei atravessou. O **en passant** deixa um peão capturar um peão adversário que acabou de andar duas casas e parou ao lado dele, como se tivesse andado só uma. O **afogamento** acontece quando o jogador da vez não está em xeque, mas não tem nenhum lance válido: a partida termina empatada.",
  sections: [
    {
      heading: "O que é o roque?",
      blocks: [
        {
          type: "p",
          text: "O roque é o único lance do xadrez em que você move duas peças de uma vez: o seu rei e uma das suas torres. Ele faz dois trabalhos úteis numa só jogada: esconde o rei atrás dos peões e traz uma torre para perto do centro.",
        },
        {
          type: "h3",
          text: "Como fazer o roque",
        },
        {
          type: "ul",
          items: [
            "**Roque pequeno (do lado do rei):** o rei anda duas casas em direção à torre de h (de e1 para g1, nas brancas), e a torre pula para a casa ao lado dele (de h1 para f1). Escreve-se **O-O**.",
            "**Roque grande (do lado da dama):** o rei anda duas casas em direção à torre de a (de e1 para c1), e a torre pula para d1. Escreve-se **O-O-O**.",
          ],
        },
        {
          type: "p",
          text: "As pretas fazem o roque do mesmo jeito na oitava fileira: o rei vai para g8 ou c8, e a torre para f8 ou d8. Em torneios, mova primeiro o rei e depois a torre, com uma mão só.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Ke1", "Rh1"],
                ranks: [1],
              },
              alt: "A primeira fileira das brancas antes do roque: torre em a1, rei em e1 e torre em h1, com as casas entre eles vazias.",
              caption:
                "Antes: rei em e1, torres em a1 e h1, nada no meio.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Kg1", "Rf1"],
                ranks: [1],
                highlight: ["e1", "h1"],
              },
              alt: "A primeira fileira das brancas depois do roque pequeno: rei em g1, torre em f1 e a outra torre ainda em a1. As casas de partida do rei e da torre, e1 e h1, estão destacadas.",
              caption:
                "Depois do roque pequeno (O-O): rei de e1 para g1, torre de h1 para f1. Casas de partida destacadas.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Kc1", "Rd1", "Rh1"],
                ranks: [1],
                highlight: ["a1", "e1"],
              },
              alt: "A primeira fileira das brancas depois do roque grande: rei em c1, torre em d1 e a outra torre ainda em h1. As casas de partida a1 e e1 estão destacadas.",
              caption:
                "Depois do roque grande (O-O-O): rei de e1 para c1, torre de a1 para d1.",
            },
          ],
        },
        {
          type: "h3",
          text: "Quando não dá para fazer o roque",
        },
        {
          type: "p",
          text: "Você só pode fazer o roque se **todas** estas condições forem verdadeiras:",
        },
        {
          type: "ol",
          items: [
            "O seu rei **nunca se mexeu** nesta partida.",
            "A torre com que você vai rocar **nunca se mexeu**.",
            "**Não há peças entre** o rei e essa torre.",
            "O seu rei **não está em xeque** agora.",
            "O rei **não passa por** uma casa atacada por uma peça adversária.",
            "O rei **não termina em xeque**.",
          ],
        },
        {
          type: "p",
          text: "Algumas coisas que muita gente acha proibidas, mas não são: a **torre** pode estar sendo atacada, e no roque grande a torre pode passar por uma casa atacada (b1 ou b8), porque só o caminho do rei importa. Você também ainda pode rocar mais tarde se tiver levado xeque antes, desde que tenha saído dele sem mexer o rei.",
        },
      ],
    },
    {
      heading: "O que é en passant?",
      blocks: [
        {
          type: "p",
          text: "En passant é francês para \"de passagem\". A regra existe por causa do primeiro lance de duas casas do peão. Sem ela, um peão poderia passar escondido ao lado de um peão adversário que conseguiria capturá-lo se ele tivesse andado só uma casa.",
        },
        {
          type: "p",
          text: "A regra é esta: se um peão adversário anda **duas casas** a partir da casa inicial e para **bem ao lado** do seu peão, o seu peão pode capturá-lo **como se ele tivesse andado só uma casa**: você vai na diagonal para a casa que ele pulou, e o peão adversário sai do tabuleiro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe5", "pd5"],
            files: "abcdefgh",
            ranks: [4, 5, 6, 7],
            arrows: [["d7", "d5"]],
            dots: ["d6"],
            captures: ["d5"],
          },
          alt: "O peão preto acabou de ir de d7 para d5, parando ao lado do peão branco de e5. As brancas podem capturar en passant levando o peão de e5 para d6 e tirando o peão preto de d5.",
          caption:
            "As pretas acabaram de jogar de d7 para d5. O peão branco de e5 pode capturá-lo en passant indo para d6 (ponto); o peão de d5 (marcado) sai do tabuleiro.",
        },
        {
          type: "ul",
          items: [
            "Só **peões** podem capturar en passant, e só **peões** podem ser capturados assim.",
            "Para isso ser possível, o seu peão precisa estar na **quinta fileira** dele (fileira 5 para as brancas, fileira 4 para as pretas).",
            "Você precisa fazer isso **na hora**, logo no lance seguinte. Se jogar outra coisa, a chance passa.",
            "É opcional, a não ser que seja o seu único lance válido; nesse caso você precisa jogá-lo como qualquer outro lance.",
          ],
        },
      ],
    },
    {
      heading: "O que é afogamento?",
      blocks: [
        {
          type: "p",
          text: "O afogamento (ou rei afogado) acontece quando o jogador da vez **não tem nenhum lance válido**, mas o rei dele **não está em xeque**. A partida termina na hora em **empate**. Ninguém vence, não importa quanto material um dos lados tenha.",
        },
        {
          type: "p",
          text: "Isso pega muita gente que está ganhando fácil: o jogador captura todas as peças do adversário e, sem querer, deixa o rei sozinho sem ter para onde ir. Este é o exemplo clássico:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["kh8", "Qg6", "Kf6"],
            files: "defgh",
            ranks: [5, 6, 7, 8],
            highlight: ["g6"],
          },
          alt: "Rei preto em h8, dama branca em g6 e rei branco em f6. Vez das pretas. O rei preto não está em xeque, mas g8, g7 e h7 estão todas atacadas, então as pretas não têm lance válido: afogamento.",
          caption:
            "Vez das pretas: o rei em h8 não está em xeque, mas g8, g7 e h7 estão todas cobertas. Sem lance válido, é afogamento e empate. Dg7 em vez de Dg6 teria sido xeque-mate.",
        },
        {
          type: "table",
          head: ["", "Rei em xeque?", "Algum lance válido?", "Resultado"],
          rows: [
            ["Xeque", "Sim", "Sim", "A partida continua; é preciso sair do xeque"],
            ["Xeque-mate", "Sim", "Não", "Quem atacou vence"],
            ["Afogamento", "Não", "Não", "Empate"],
          ],
        },
        {
          type: "tip",
          text: "Quando você estiver bem na frente, antes de cada lance pergunte: \"Depois disto, o adversário tem algum lance válido?\" Se a resposta for não e o rei dele não estiver em xeque, procure outro lance.",
        },
      ],
    },
    {
      heading: "Outras formas de empate no xadrez",
      blocks: [
        {
          type: "p",
          text: "O afogamento é um entre vários tipos de empate. Os outros que você vai encontrar:",
        },
        {
          type: "ul",
          items: [
            "**Repetição tripla:** a mesma posição acontece três vezes, com o mesmo jogador da vez.",
            "**Regra dos 50 lances:** 50 lances de cada jogador sem nenhuma captura nem lance de peão.",
            "**Material insuficiente:** nenhum dos lados tem como dar mate, por exemplo rei contra rei, ou rei e bispo contra rei.",
            "**Acordo:** os dois jogadores combinam o empate.",
          ],
        },
        {
          type: "p",
          text: "O xadrez do GameLake segue todas essas regras, incluindo roque, en passant e promoção do peão, então você pode treiná-las contra o Hops ou com um amigo. Ainda está aprendendo as peças? Comece por [como as peças de xadrez se movem](/pt/guias/movimento-das-pecas-de-xadrez/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Dá para fazer o roque para sair do xeque?",
      "Não. Você não pode rocar com o rei em xeque, e o rei não pode passar por uma casa atacada nem parar nela. Você pode rocar mais tarde se tiver saído do xeque sem mexer o rei.",
    ],
    [
      "Dá para rocar se a torre estiver sendo atacada?",
      "Dá. Só a casa de partida do rei, a casa que ele atravessa e a casa onde ele para precisam estar seguras.",
    ],
    [
      "O en passant é obrigatório?",
      "Não, é opcional, e só vale no lance logo depois do avanço de duas casas do peão adversário. Ele só vira obrigatório se for, por acaso, o seu único lance válido.",
    ],
    [
      "Afogamento é vitória ou empate?",
      "Empate. Se o jogador da vez não tem nenhum lance válido e não está em xeque, a partida termina empatada, mesmo que o outro lado tenha muito mais peças.",
    ],
    [
      "Qual é a diferença entre xeque-mate e afogamento?",
      "No xeque-mate o rei está em xeque e não tem como escapar, então quem atacou vence. No afogamento o rei não está em xeque, mas o jogador não tem lance válido, então a partida é empate.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "how-to-set-up-a-chess-board",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
