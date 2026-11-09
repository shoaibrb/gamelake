import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "dicas-8-palavras",
  "source": "8-word-guess-tips",
  "game": "wordquad",
  "title": "Jogo de 8 palavras: como resolver 8 palavras em 13 tentativas",
  "seoTitle": "Jogo de 8 palavras: resolva 8 palavras em 13 tentativas | GameLake",
  "description": "Dicas para o jogo de adivinhar 8 palavras: por que três aberturas funcionam, como escolher o próximo tabuleiro, o teclado e como guardar tentativas para o fim.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Para resolver 8 palavras em 13 tentativas, comece com três palavras que cobrem as letras mais comuns (por exemplo CARNE, VOLTS e PUDIM) e depois resolva um tabuleiro por tentativa.** Isso deixa 10 tentativas para oito tabuleiros, então você só pode desperdiçar duas. Escolha sempre o tabuleiro com menos respostas possíveis e faça de cada palpite uma candidata real a resposta de algum tabuleiro.",
  "sections": [
    {
      "heading": "O desafio",
      "blocks": [
        {
          "type": "p",
          "text": "No modo **8 palavras** do [Quarteto de Palavras](/pt/jogos/quarteto-de-palavras/) você tem **13 tentativas para oito tabuleiros**. Cada palpite vai para todos os oito tabuleiros que ainda estão abertos. O jogo mais conhecido desse tipo é o Octordle; as cores e as regras são as mesmas do jogo de 4 palavras."
        }
      ]
    },
    {
      "heading": "1. Três aberturas, sem repetir letras",
      "blocks": [
        {
          "type": "p",
          "text": "Use três palavras com quinze letras comuns diferentes, como **CARNE, VOLTS e PUDIM**. Com oito tabuleiros, cada palpite de investigação vale oito vezes mais, e três aberturas costumam mostrar a maioria das letras de todas as palavras."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "LONGE",
            "guesses": [
              "CARNE",
              "VOLTS",
              "PUDIM"
            ]
          },
          "alt": "Aberturas no tabuleiro LONGE: CARNE deixa o N turquesa e o E laranja, VOLTS deixa o O laranja e o L turquesa, PUDIM fica todo escuro.",
          "caption": "Em LONGE, as três aberturas acham o O na posição 2 e o E na posição 5 e mostram que o N e o L estão em outro lugar."
        }
      ]
    },
    {
      "heading": "2. Um tabuleiro por tentativa",
      "blocks": [
        {
          "type": "p",
          "text": "Depois das aberturas, sobram 10 tentativas para oito tabuleiros. Tente **resolver um tabuleiro a cada palpite**: escolha o tabuleiro com menos palavras possíveis e digite uma delas. Mesmo que erre, as cores novas ajudam esse tabuleiro e os outros."
        }
      ]
    },
    {
      "heading": "3. Use os quadradinhos",
      "blocks": [
        {
          "type": "p",
          "text": "No teclado do modo de 8 palavras, cada tecla tem oito quadradinhos, um por tabuleiro, em duas fileiras de quatro. Confira a tecla antes de usar: uma letra escura na maioria dos tabuleiros só vale a pena onde ela está laranja ou turquesa."
        }
      ]
    },
    {
      "heading": "4. Guarde duas tentativas de sobra",
      "blocks": [
        {
          "type": "p",
          "text": "Tente chegar aos três últimos tabuleiros com pelo menos quatro tentativas sobrando. Se dois tabuleiros estiverem cada um com duas palavras possíveis, chute a palavra que também possa ajudar o outro tabuleiro."
        }
      ]
    },
    {
      "heading": "5. Deixe o Hops mostrar",
      "blocks": [
        {
          "type": "p",
          "text": "Travou? Toque em **Me ensina**: o Hops destaca o tabuleiro mais perto de ser resolvido e sugere uma palavra que combina com todas as pistas dele."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quantas tentativas eu tenho com 8 palavras?",
      "13 tentativas. Um tabuleiro para assim que você o resolve."
    ],
    [
      "Qual é um bom começo para 8 palavras?",
      "Três palavras de abertura com quinze letras comuns diferentes, como CARNE, VOLTS e PUDIM."
    ],
    [
      "Como decido qual tabuleiro resolver em seguida?",
      "Escolha o que tem menos palavras possíveis, normalmente o que tem mais quadrados laranja."
    ],
    [
      "8 palavras é mais difícil que 4?",
      "É: 13 tentativas para oito tabuleiros deixam mais ou menos duas tentativas de sobra, enquanto 9 tentativas para quatro tabuleiros deixam umas três."
    ],
    [
      "Tem Diário de 8 palavras?",
      "O Diário é de quatro palavras; 8 palavras é um modo de treino que você pode jogar quantas vezes quiser."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "word-guess-quad-strategy"
  ]
};

export default article;
