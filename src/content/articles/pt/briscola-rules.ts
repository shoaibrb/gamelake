import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regras-briscola",
  "source": "briscola-rules",
  "game": "briscola",
  "title": "Regras da Briscola: Cartas, Pontos e Como Ganhar",
  "seoTitle": "Regras da Briscola: Cartas, Pontos e Vitória | GameLake",
  "description": "As regras da Briscola: baralho italiano de 40 cartas, 3 cartas cada, o trunfo, quanto vale cada carta (Ás 11, Três 10) e como chegar a 61 pontos.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**A Briscola é um jogo de vazas italiano para dois jogadores (ou quatro em duplas) com um baralho de 40 cartas.** Cada jogador segura 3 cartas e uma carta é virada para definir o naipe de trunfo (a “briscola”). Você joga uma carta por rodada; a mais alta do naipe puxado ganha, a não ser que alguém jogue um trunfo. **Quem ganha leva as cartas, compra primeiro e abre a próxima vaza. Ases (11 pontos) e Ternos (10) valem mais, e você precisa de 61 dos 120 pontos para vencer.**",
  "sections": [
    {
      "heading": "O baralho italiano",
      "blocks": [
        {
          "type": "p",
          "text": "A Briscola usa um **baralho italiano de 40 cartas** com quatro naipes: **ouros, copas, espadas e paus**. Cada naipe tem um Ás, os números de 2 a 7 e três figuras: o **Valete (8), o Cavalo (9) e o Rei (10)**. Você pode jogar no GameLake: [Briscola](/pt/jogos/briscola/)."
        }
      ]
    },
    {
      "heading": "A distribuição e o trunfo",
      "blocks": [
        {
          "type": "p",
          "text": "Cada jogador recebe **3 cartas**. A carta seguinte é virada para cima e colocada embaixo do monte: o naipe dela é o **trunfo (briscola)**. Essa carta fica ali até o fim e vai para quem comprar por último."
        }
      ]
    },
    {
      "heading": "Quanto vale cada carta",
      "blocks": [
        {
          "type": "p",
          "text": "Só cinco cartas pontuam. Juntas, elas somam **120 pontos** em todo o baralho."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "pts": true
              },
              {
                "code": "3d",
                "pts": true
              },
              {
                "code": "10d",
                "pts": true
              },
              {
                "code": "9d",
                "pts": true
              },
              {
                "code": "8d",
                "pts": true
              },
              {
                "code": "7d",
                "pts": true
              }
            ],
            "note": "Ás 11 · Três 10 · Rei 4 · Cavalo 3 · Valete 2 · o resto 0"
          },
          "alt": "O Ás de ouros, o Três, o Rei, o Cavalo, o Valete e o 7 de ouros com seus pontos.",
          "caption": "Ás 11, Três 10, Rei 4, Cavalo 3, Valete 2, o resto 0."
        },
        {
          "type": "p",
          "text": "A ordem de força é diferente da ordem dos pontos: **Ás, 3, Rei, Cavalo, Valete, 7, 6, 5, 4, 2**. Ou seja, o Três vence o Rei, e o 7 vence o 6."
        }
      ]
    },
    {
      "heading": "Como funciona uma vaza",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Quem abre a vaza joga qualquer carta.",
            "Os outros jogam, cada um, qualquer carta: **você não é obrigado a seguir o naipe**.",
            "Se ninguém jogar trunfo, ganha a **carta mais alta do naipe puxado**. Se houver trunfos, ganha o **trunfo mais alto**.",
            "Quem ganha leva todas as cartas, **compra primeiro** (os outros compram em seguida) e abre a próxima vaza."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "abre"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "leva"
              }
            ],
            "trump": "7d",
            "note": "Um trunfo pequeno vence o Ás de outro naipe"
          },
          "alt": "O Ás de copas abre a vaza e um 2 de ouros, o naipe de trunfo, leva a vaza.",
          "caption": "Um trunfo vence qualquer carta de outro naipe, até um Ás."
        }
      ]
    },
    {
      "heading": "O fim da partida",
      "blocks": [
        {
          "type": "p",
          "text": "Quando o monte acaba, ninguém mais compra: vocês jogam as três últimas vazas com as cartas da mão. Depois, cada um conta os pontos das cartas que levou. Com **61 ou mais você vence**; 60 para cada lado é empate. No jogo 2 contra 2, a dupla divide os pontos."
        },
        {
          "type": "p",
          "text": "Experimente na [Briscola contra o Hops](/pt/jogos/briscola/) e aperte **Me ensina**, ou leia [como jogar Briscola](/pt/guias/como-jogar-briscola/) e o [guia de estratégia](/pt/guias/como-ganhar-briscola/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quantas cartas tem a Briscola?",
      "40: o baralho italiano com quatro naipes (ouros, copas, espadas, paus), cada um com Ás, 2 a 7, Valete, Cavalo e Rei."
    ],
    [
      "Qual é a ordem das cartas na Briscola?",
      "Da mais alta para a mais baixa: Ás, 3, Rei, Cavalo, Valete, 7, 6, 5, 4, 2."
    ],
    [
      "Quantos pontos são necessários para ganhar a Briscola?",
      "61 dos 120 pontos. 60 a 60 é empate."
    ],
    [
      "Na Briscola é obrigatório seguir o naipe?",
      "Não. Você pode jogar qualquer carta, mas uma carta de outro naipe que não seja trunfo nunca ganha a vaza."
    ],
    [
      "Quem compra primeiro na Briscola?",
      "Quem ganhou a vaza compra primeiro, depois os outros em ordem. A última carta do monte é o trunfo virado."
    ]
  ],
  "related": [
    "how-to-play-briscola",
    "briscola-strategy"
  ]
};

export default article;
