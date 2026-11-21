import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-examples",
  slug: "exemplos-escada-de-palavras",
  game: "wordladder",
  title: "Exemplos de escada de palavras: 14 desafios com respostas",
  seoTitle: "Escada de palavras: 14 exemplos com respostas | GameLake",
  description:
    "14 escadas de palavras com respostas em três níveis: de 3 letras para crianças, de 4 e de 5 letras. Para imprimir, com todas as respostas conferidas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Aqui estão **14 escadas de palavras com respostas**, em três níveis: escadas de 3 letras para crianças e iniciantes, de 4 letras e, mais difíceis, de 5 letras. Em cada uma, troque uma letra por vez para ir da palavra inicial até a meta, formando uma palavra de verdade a cada passo. O número de passos indicado é o mínimo possível, e **as respostas estão no fim da página**.",
  sections: [
    {
      heading: "Como resolver estes desafios",
      blocks: [
        {
          type: "p",
          text: "Cada desafio traz uma **palavra inicial**, uma **palavra final** e o número de passos da resposta mais curta. Troque exatamente uma letra por passo, deixe as outras no lugar e confira se cada palavra existe. Acentos e til não contam: PÃO se escreve PAO. Veja um exemplo resolvido que não está entre os desafios:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["PAO", "PAR", "POR", "COR"],
            focus: ["1,2", "2,1", "3,0"],
            found: [["0,0", "0,2"], ["3,0", "3,2"]],
          },
          alt: "Uma escada de 3 letras lida de cima para baixo: PAO, PAR, POR, COR. PAO e COR estão destacadas, e a letra trocada em cada linha tem um círculo dourado.",
          caption: "De PÃO (PAO) a COR em três passos: troque o O, depois o A, depois o P.",
        },
        {
          type: "tip",
          text: "Antes de começar, compare as duas palavras letra por letra. Se três letras forem diferentes, você precisa de pelo menos três passos. Se o desafio pedir mais, alguma letra vai ter que mudar duas vezes.",
        },
      ],
    },
    {
      heading: "Nível 1: escadas de 3 letras (ótimas para crianças)",
      blocks: [
        {
          type: "p",
          text: "Palavras curtas e do dia a dia fazem destas escadas um bom começo para crianças e iniciantes. Fale cada palavra nova em voz alta: ajuda a ouvir se ela existe.",
        },
        {
          type: "table",
          head: ["Nº", "Início", "Meta", "Passos"],
          rows: [
            ["1", "LUA", "SOL", "3"],
            ["2", "MAR", "CEU", "3"],
            ["3", "LER", "PAZ", "3"],
            ["4", "LEI", "FIM", "4"],
            ["5", "DIA", "BEM", "4"],
          ],
          caption: "Nível 1: troque uma letra a cada passo. Respostas no fim.",
        },
      ],
    },
    {
      heading: "Nível 2: escadas de 4 letras",
      blocks: [
        {
          type: "p",
          text: "Com quatro letras há mais palavras para escolher, mas também mais jeitos de se perder. Fique de olho na troca de vogal: costuma ser o passo mais difícil de achar.",
        },
        {
          type: "table",
          head: ["Nº", "Início", "Meta", "Passos"],
          rows: [
            ["6", "SAPO", "LAGO", "3"],
            ["7", "VACA", "BOLA", "3"],
            ["8", "GATO", "BOCA", "4"],
            ["9", "BOLO", "FACA", "4"],
            ["10", "BEBE", "MAPA", "5"],
          ],
          caption: "Nível 2: palavras de quatro letras. Algumas pedem um desvio, em que uma letra muda duas vezes.",
        },
      ],
    },
    {
      heading: "Nível 3: escadas de 5 letras",
      blocks: [
        {
          type: "p",
          text: "Palavras de cinco letras têm bem menos vizinhas, então estas escadas são mais longas e você vai precisar planejar alguns passos à frente. Trabalhar de trás para a frente, a partir da meta, ajuda muito.",
        },
        {
          type: "table",
          head: ["Nº", "Início", "Meta", "Passos"],
          rows: [
            ["11", "CENTO", "NOITE", "5"],
            ["12", "PRAZO", "TRIBO", "5"],
            ["13", "JULHO", "CESTO", "5"],
            ["14", "FORTE", "JUNHO", "6"],
          ],
          caption: "Nível 3: palavras de cinco letras. A última é a mais longa do nível.",
        },
      ],
    },
    {
      heading: "Para usar como atividade para imprimir",
      blocks: [
        {
          type: "ul",
          items: [
            "Imprima esta página ou copie cada palavra inicial e cada meta num papel, com uma linha em branco por passo entre elas.",
            "Dobre a folha ou cubra a parte de baixo antes de entregar: todas as respostas estão na última seção.",
            "Com os menores, fique no nível 1 e deixe que confiram as palavras num dicionário ilustrado.",
            "Na escola, as escadas são um jeito tranquilo de treinar ortografia e sons das vogais. Experimente cronometrar uma rodada ou deixar as duplas apostarem corrida na mesma escada.",
            "Qualquer resposta que siga as regras e use o mesmo número de passos vale tanto quanto a nossa.",
          ],
        },
      ],
    },
    {
      heading: "Respostas",
      blocks: [
        {
          type: "p",
          text: "Cada resposta abaixo é uma escada do tamanho mínimo, conferida com as listas de palavras do GameLake. Alguns desafios têm mais de uma resposta igualmente curta, então a sua pode ser diferente e estar certa.",
        },
        {
          type: "h3",
          text: "Respostas do nível 1",
        },
        {
          type: "table",
          head: ["Nº", "Resposta"],
          rows: [
            ["1", "LUA → SUA → SUL → SOL"],
            ["2", "MAR → MAU → MEU → CEU"],
            ["3", "LER → LAR → PAR → PAZ"],
            ["4", "LEI → SEI → SEM → SIM → FIM"],
            ["5", "DIA → VIA → VIM → VEM → BEM"],
          ],
        },
        {
          type: "h3",
          text: "Respostas do nível 2",
        },
        {
          type: "table",
          head: ["Nº", "Resposta"],
          rows: [
            ["6", "SAPO → PAPO → PAGO → LAGO"],
            ["7", "VACA → VALA → BALA → BOLA"],
            ["8", "GATO → GATA → GOTA → BOTA → BOCA"],
            ["9", "BOLO → BOLA → BALA → FALA → FACA"],
            ["10", "BEBE → BEBA → BELA → BALA → MALA → MAPA"],
          ],
        },
        {
          type: "h3",
          text: "Respostas do nível 3",
        },
        {
          type: "table",
          head: ["Nº", "Resposta"],
          rows: [
            ["11", "CENTO → CONTO → CONTE → CORTE → NORTE → NOITE"],
            ["12", "PRAZO → PRATO → TRATO → TRAGO → TRIGO → TRIBO"],
            ["13", "JULHO → JUNHO → JUNTO → JUSTO → CUSTO → CESTO"],
            ["14", "FORTE → FONTE → PONTE → PONTO → PONHO → PUNHO → JUNHO"],
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["LUA", "SUA", "SUL", "SOL"],
                focus: ["1,0", "2,2", "3,1"],
                found: [["0,0", "0,2"], ["3,0", "3,2"]],
              },
              alt: "A resposta 1 como escada: LUA, SUA, SUL, SOL, com a letra trocada circulada em cada linha.",
              caption: "Resposta 1: cada letra muda uma vez.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["GATO", "GATA", "GOTA", "BOTA", "BOCA"],
                focus: ["1,3", "2,1", "3,0", "4,2"],
                found: [["0,0", "0,3"], ["4,0", "4,3"]],
              },
              alt: "A resposta 8 como escada: GATO, GATA, GOTA, BOTA, BOCA, com a letra trocada circulada em cada linha.",
              caption: "Resposta 8: as quatro letras mudam uma vez cada.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["PRAZO", "PRATO", "TRATO", "TRAGO", "TRIGO", "TRIBO"],
                focus: ["1,3", "2,0", "3,3", "4,2", "5,3"],
                found: [["0,0", "0,4"], ["5,0", "5,4"]],
              },
              alt: "A resposta 12 como escada: PRAZO, PRATO, TRATO, TRAGO, TRIGO, TRIBO, com a letra trocada circulada em cada linha. A quarta letra aparece circulada três vezes.",
              caption: "Resposta 12: a quarta letra passa por Z, T, G e B.",
            },
          ],
        },
      ],
    },
    {
      heading: "Crie sua própria escada de palavras",
      blocks: [
        {
          type: "ol",
          items: [
            "Escolha duas palavras do mesmo tamanho que combinem: uma dupla (SAPO, LAGO), opostos (LUA, SOL) ou um tema divertido (GATO, BOCA).",
            "Tente ligar as duas, escrevendo cada passo embaixo do anterior.",
            "Quando achar uma escada, procure outra mais curta. A mais curta que você encontrar é o seu par.",
            "Troque com um amigo e vejam quem sobe em menos passos.",
          ],
        },
        {
          type: "p",
          text: "Nem todo par de palavras pode ser ligado, e alguns pedem desvios surpreendentemente longos. Para ter escadas sem fim e sempre com solução, jogue [Escada de palavras no GameLake](/pt/jogos/escada-de-palavras/): tem os níveis Fácil, Médio e Difícil e uma escada diária nova todo dia. É novo no jogo? Comece por [como jogar escada de palavras](/pt/guias/como-jogar-escada-de-palavras/) e depois veja as [dicas de escada de palavras](/pt/guias/dicas-escada-de-palavras/). Se gosta desse tipo de desafio, experimente também [desembaralhar palavras](/pt/guias/como-desembaralhar-palavras/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é um exemplo de escada de palavras?",
      "De LUA a SOL: LUA, SUA, SUL, SOL. Cada passo troca uma letra e forma uma palavra de verdade, e a escada termina na palavra final.",
    ],
    [
      "Uma escada de palavras pode ter mais de uma resposta?",
      "Sim. Muitos desafios têm várias respostas igualmente curtas. Qualquer escada que siga as regras e use o mesmo número de passos está certa.",
    ],
    [
      "Quais escadas de palavras são boas para crianças?",
      "As de 3 letras com palavras conhecidas, como LUA a SOL ou MAR a CEU. As do nível 1 desta página se resolvem em três ou quatro passos com palavras que as crianças já conhecem.",
    ],
    [
      "Como confiro uma resposta?",
      "Veja se cada palavra existe, se cada uma difere da anterior em exatamente uma letra e se as letras continuam no mesmo lugar.",
    ],
    [
      "Onde posso jogar escada de palavras online?",
      "A Escada de palavras do GameLake é grátis no navegador, com três níveis, uma escada diária e corridas contra amigos.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-tips", "how-to-unscramble-words", "word-search-for-kids"],
};

export default article;
