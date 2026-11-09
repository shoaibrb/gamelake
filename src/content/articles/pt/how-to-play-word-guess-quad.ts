import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "como-jogar-quarteto-de-palavras",
  "source": "how-to-play-word-guess-quad",
  "game": "wordquad",
  "title": "Como jogar o jogo de 4 palavras: regras e primeiros palpites",
  "seoTitle": "Como jogar Quarteto de Palavras (4 ao mesmo tempo) | GameLake",
  "description": "Como jogar o jogo de adivinhar 4 palavras: um palpite em quatro tabuleiros, 9 tentativas, o que as cores e o teclado mostram e o modo de 8 palavras.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**No jogo de 4 palavras você procura quatro palavras secretas de 5 letras ao mesmo tempo, com 9 tentativas.** Cada palavra que você digita vai para os quatro tabuleiros, e **cada tabuleiro pinta o palpite conforme a sua própria resposta**: laranja para o lugar certo, turquesa para outro lugar dessa palavra, escuro para letra que não está nela. Um tabuleiro para quando você o resolve; **resolva os quatro em até 9 tentativas para vencer** (com 8 palavras são 13 tentativas).",
  "sections": [
    {
      "heading": "A ideia",
      "blocks": [
        {
          "type": "p",
          "text": "Quarteto de Palavras é um jogo de palavras de 5 letras jogado em **quatro tabuleiros ao mesmo tempo** com um só teclado. Se você já jogou algum jogo de adivinhar palavras de cinco letras, as cores funcionam do mesmo jeito; a diferença é que cada palpite conta em todos os tabuleiros. O jogo mais conhecido desse tipo é o Quordle; no GameLake ele é grátis, está em 8 idiomas e tem desafio diário."
        },
        {
          "type": "p",
          "text": "Jogue aqui: [Quarteto de Palavras](/pt/jogos/quarteto-de-palavras/)."
        }
      ]
    },
    {
      "heading": "Um palpite, quatro respostas",
      "blocks": [
        {
          "type": "p",
          "text": "Imagine que as quatro palavras secretas são CLARO, MUNDO, PRAIA e FORTE, e o seu primeiro palpite é CARNE. Cada tabuleiro pinta CARNE conforme a sua palavra:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "CLARO",
            "guesses": [
              "CARNE"
            ]
          },
          "alt": "Tabuleiro 1: CARNE contra CLARO. C está laranja, A e R estão turquesa, N e E estão escuros.",
          "caption": "Em CLARO, o C já está no lugar certo, e o A e o R estão na palavra, mas em outras posições."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "FORTE",
            "guesses": [
              "CARNE"
            ]
          },
          "alt": "Tabuleiro 4: CARNE contra FORTE. R e E estão laranja, as outras letras escuras.",
          "caption": "Em FORTE, o R e o E já estão no lugar certo."
        },
        {
          "type": "p",
          "text": "O segredo é só esse: uma palavra dá quatro conjuntos de pistas, então até um palpite que erra em todos os tabuleiros ajuda."
        }
      ]
    },
    {
      "heading": "Regras",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Digite uma palavra de 5 letras que exista e aperte Enter. Ela é conferida na lista de palavras e depois vai para todos os tabuleiros abertos.",
            "**Laranja**: letra certa, lugar certo. **Turquesa com um pontinho**: a letra está na palavra daquele tabuleiro, mas em outro lugar. **Escuro**: não está na palavra daquele tabuleiro (ou não tantas vezes quanto você digitou).",
            "Quando você digita a palavra de um tabuleiro, ele fica resolvido e para; os outros continuam.",
            "Você tem **9 tentativas** para quatro tabuleiros. Resolva os quatro para vencer.",
            "No modo **8 palavras**, você tem 13 tentativas para oito tabuleiros."
          ]
        }
      ]
    },
    {
      "heading": "Como ler o teclado",
      "blocks": [
        {
          "type": "p",
          "text": "Cada tecla do teclado traz **um quadradinho por tabuleiro**: no alto à esquerda fica o tabuleiro 1, no alto à direita o 2, embaixo à esquerda o 3 e embaixo à direita o 4 (oito quadradinhos no modo de 8 palavras). O quadradinho mostra o que aquela letra fez naquele tabuleiro, então uma olhada rápida no E já diz se ele está laranja num tabuleiro, turquesa em outro e escuro no resto. Os quadradinhos ficam vazios quando um tabuleiro é resolvido."
        }
      ]
    },
    {
      "heading": "O Diário",
      "blocks": [
        {
          "type": "p",
          "text": "O **Diário** são quatro palavras, as mesmas para todo mundo que joga no seu idioma naquele dia. Termine para manter a sua sequência de dias e depois jogue quantas partidas de treino quiser, com 4 ou 8 palavras."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quantas tentativas eu tenho no jogo de 4 palavras?",
      "9 tentativas para quatro palavras. No modo de 8 palavras você tem 13 tentativas para oito palavras."
    ],
    [
      "Cada palpite conta em todos os tabuleiros?",
      "Sim, em todos os tabuleiros que ainda estão abertos. Quando você resolve um tabuleiro, ele para de receber palpites."
    ],
    [
      "O que significam o laranja e o turquesa?",
      "Laranja quer dizer letra certa no lugar certo para a palavra daquele tabuleiro; turquesa (com um pontinho) quer dizer que a letra está nessa palavra, mas em outra posição."
    ],
    [
      "As quatro palavras podem ter letras em comum?",
      "Podem. As palavras são sorteadas de forma independente, então a mesma letra pode ficar laranja num tabuleiro e escura em outro."
    ],
    [
      "Tem um desafio novo todo dia?",
      "Tem: o Diário são quatro palavras, as mesmas para todo mundo no seu idioma a cada dia."
    ]
  ],
  "related": [
    "word-guess-quad-strategy",
    "8-word-guess-tips"
  ]
};

export default article;
