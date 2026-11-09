import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "estrategia-quarteto-de-palavras",
  "source": "word-guess-quad-strategy",
  "game": "wordquad",
  "title": "Estratégia para o jogo de 4 palavras: melhores palavras iniciais e dicas",
  "seoTitle": "Quarteto: melhores palavras de 5 letras para começar | GameLake",
  "description": "Como vencer o jogo de adivinhar 4 palavras em 9 tentativas: as melhores palavras iniciais, qual tabuleiro fechar primeiro, o teclado e as últimas tentativas.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Comece com duas ou três palavras que testam letras comuns e diferentes, como CARNE, VOLTS e PUDIM, e depois termine primeiro o tabuleiro com menos respostas possíveis.** Essas três palavras de abertura testam 15 letras, justamente as quinze mais comuns, nos quatro tabuleiros ao mesmo tempo. Depois disso, faça de cada palpite uma palavra que possa ser a resposta de algum tabuleiro, para não desperdiçar nenhuma tentativa.",
  "sections": [
    {
      "heading": "1. Use as primeiras tentativas para testar letras",
      "blocks": [
        {
          "type": "p",
          "text": "Com quatro tabuleiros, dá para gastar mais tentativas investigando do que num jogo de uma palavra só. Na lista de palavras em português do GameLake, as letras mais comuns são **A, O, R, E, I, L, T, C, U, M, N, S, P, D e V**. **CARNE, VOLTS e PUDIM** testam todas as quinze, sem repetir nenhuma letra."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "PALCO",
            "guesses": [
              "CARNE",
              "VOLTS",
              "PUDIM"
            ]
          },
          "alt": "Três palavras de abertura no tabuleiro PALCO: CARNE acha o A na posição 2 e mostra o C na palavra, VOLTS acha o L na posição 3 e mostra o O na palavra, PUDIM acha o P na posição 1.",
          "caption": "Depois de três palavras de abertura, o tabuleiro de PALCO já tem P, A e L no lugar e C e O em outro lugar."
        },
        {
          "type": "p",
          "text": "Duas aberturas (CARNE, VOLTS) bastam se você quer guardar mais tentativas para resolver; três dão uma visão clara das quatro palavras já na 4ª tentativa."
        }
      ]
    },
    {
      "heading": "2. Termine primeiro o tabuleiro mais fácil",
      "blocks": [
        {
          "type": "p",
          "text": "Depois das aberturas, procure o tabuleiro com mais laranja: aquele em que só uma ou duas palavras ainda servem. Resolva esse, e as letras que você confirmar ali muitas vezes ajudam nos outros."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "PALCO",
            "guesses": [
              "CARNE",
              "VOLTS",
              "PUDIM",
              "PALCO"
            ]
          },
          "alt": "O quarto palpite, PALCO, resolve esse tabuleiro: os cinco quadrados laranja.",
          "caption": "Um tabuleiro resolvido em quatro tentativas; sobram cinco tentativas para três tabuleiros."
        }
      ]
    },
    {
      "heading": "3. Faça de cada palpite uma resposta possível",
      "blocks": [
        {
          "type": "p",
          "text": "Quando você já sabe bastante, pare de investigar. Cada palpite deve ser uma palavra que **possa ser a resposta de um dos tabuleiros abertos**: se acertar, você resolve um tabuleiro; se não, ele ainda pinta os outros tabuleiros."
        }
      ]
    },
    {
      "heading": "4. Leia os quadradinhos do teclado",
      "blocks": [
        {
          "type": "p",
          "text": "Cada tecla tem um quadradinho por tabuleiro. Uma letra escura em três tabuleiros e turquesa em um mostra exatamente qual tabuleiro precisa dela. Antes de cada palpite, confira os quadradinhos das letras que você pretende usar."
        }
      ]
    },
    {
      "heading": "5. Planeje as últimas tentativas",
      "blocks": [
        {
          "type": "p",
          "text": "Com 9 tentativas para quatro tabuleiros, tente deixar cada tabuleiro com uma só palavra possível até mais ou menos a 6ª tentativa. Se dois tabuleiros ainda tiverem várias opções perto do fim, resolva primeiro o mais garantido: perder qualquer tabuleiro faz você perder a partida."
        }
      ]
    },
    {
      "heading": "6. Treine com o Me ensina",
      "blocks": [
        {
          "type": "p",
          "text": "Toque em **Me ensina** e o Hops escolhe o tabuleiro aberto com menos palavras possíveis, diz o que você já sabe sobre ele e sugere uma palavra que combina com todas as pistas. Partidas com ajuda também contam como vitória."
        }
      ]
    }
  ],
  "faq": [
    [
      "Qual é a melhor palavra inicial para o jogo de 4 palavras?",
      "Uma palavra com cinco letras comuns e diferentes, como CARNE, seguida de uma palavra com cinco letras comuns novas, como VOLTS. Uma terceira abertura como PUDIM completa as quinze letras mais comuns."
    ],
    [
      "Vale a pena usar três palavras iniciais?",
      "Com quatro tabuleiros, é um bom hábito: ainda sobram seis tentativas para resolver quatro palavras, e você vai conhecer a maioria das letras de todas elas."
    ],
    [
      "Qual tabuleiro devo resolver primeiro?",
      "O que tem menos palavras possíveis, normalmente o que tem mais quadrados laranja."
    ],
    [
      "Como não ficar sem tentativas?",
      "Depois das aberturas, só chute palavras que possam ser a resposta de um dos tabuleiros abertos, e use os quadradinhos do teclado para evitar letras já descartadas."
    ],
    [
      "A estratégia é a mesma com 8 palavras?",
      "Quase: comece com três palavras e depois resolva os tabuleiros um por um. Com 13 tentativas para oito tabuleiros, você tem mais ou menos uma tentativa de sobra por tabuleiro."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "8-word-guess-tips"
  ]
};

export default article;
