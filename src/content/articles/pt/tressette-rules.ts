import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regras-tressette",
  "source": "tressette-rules",
  "game": "tressette",
  "title": "Regras da Tressette: Ordem das Cartas, Pontos e Naipe",
  "seoTitle": "Regras da Tressette: Ordem das Cartas e Pontos | GameLake",
  "description": "As regras da Tressette: baralho italiano de 40 cartas, por que o Três vence o Ás, quanto vale cada carta, quando seguir o naipe e como ganhar a partida.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**A Tressette é um jogo de vazas italiano para dois jogadores (ou quatro em duplas) com um baralho de 40 cartas e sem trunfo.** Cada jogador segura 10 cartas. A carta mais alta do naipe puxado ganha a vaza, nesta ordem: **Três, Dois, Ás, Rei, Cavalo, Valete, 7, 6, 5, 4**. **O Ás vale 1 ponto, o Três, o Dois e as figuras valem ⅓ cada, e a última vaza vale 1 ponto; quem chegar primeiro a 21 pontos vence.**",
  "sections": [
    {
      "heading": "O baralho e a ordem das cartas",
      "blocks": [
        {
          "type": "p",
          "text": "A Tressette usa o **baralho italiano de 40 cartas** com quatro naipes: **ouros, copas, espadas e paus**. Cada naipe tem um Ás, os números de 2 a 7 e três figuras: o **Valete, o Cavalo e o Rei**."
        },
        {
          "type": "p",
          "text": "Dentro de um naipe a ordem de força é pouco comum: o **Três é a carta mais alta, depois o Dois, o Ás**, o Rei, o Cavalo, o Valete e o 7, 6, 5 e 4. **Não há trunfo**, então uma carta de outro naipe nunca ganha a vaza."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "mais forte"
              },
              {
                "code": "2s"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              },
              {
                "code": "9s"
              },
              {
                "code": "8s"
              },
              {
                "code": "7s"
              },
              {
                "code": "6s"
              },
              {
                "code": "5s"
              },
              {
                "code": "4s",
                "tag": "mais fraca"
              }
            ],
            "note": "Ordem dentro de um naipe: Três, Dois, Ás, Rei, Cavalo, Valete, 7, 6, 5, 4"
          },
          "alt": "As dez espadas em ordem de força: Três, Dois, Ás, Rei, Cavalo, Valete, 7, 6, 5, 4.",
          "caption": "O Três é a carta mais forte de todos os naipes; o Ás é só o terceiro."
        },
        {
          "type": "p",
          "text": "Você pode jogar no GameLake: [Tressette](/pt/jogos/tressette/)."
        }
      ]
    },
    {
      "heading": "A distribuição",
      "blocks": [
        {
          "type": "p",
          "text": "Cada jogador recebe **10 cartas**. Com **dois jogadores**, as outras 20 cartas formam o monte. Com **quatro jogadores**, vocês jogam em duplas (2 contra 2) e o baralho inteiro é distribuído, então não existe monte."
        },
        {
          "type": "p",
          "text": "Quem abre a primeira vaza muda a cada distribuição."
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
            "O próximo joga uma carta, depois o seguinte, até todos terem jogado uma.",
            "A **carta mais alta do naipe puxado** ganha a vaza. Uma carta de outro naipe nunca ganha.",
            "Quem ganha leva as cartas e abre a próxima vaza. Com dois jogadores, quem ganha também **compra primeiro** do monte, e o outro compra em seguida."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "abre"
              },
              {
                "code": "10s",
                "tag": "Rei"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "o 3 leva"
              },
              {
                "code": "7d",
                "tag": "outro naipe"
              }
            ],
            "note": "O Três vence o Ás e o Rei; uma carta de outro naipe nunca ganha"
          },
          "alt": "Uma vaza: o Ás de espadas abre, um Rei e o Três de espadas vêm depois e o Três ganha; uma carta de outro naipe não ganha.",
          "caption": "O Três vence o Ás e o Rei."
        }
      ]
    },
    {
      "heading": "É obrigatório seguir o naipe?",
      "blocks": [
        {
          "type": "p",
          "text": "Depende de ainda haver monte. **Enquanto o monte durar (dois jogadores), você pode jogar qualquer carta.** **Depois que o monte acaba, e sempre com quatro jogadores, você é obrigado a seguir o naipe** se tiver uma carta do naipe puxado. Se não tiver, pode jogar qualquer carta."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "abre"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "obrigatória"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Sem monte, com copas na mesa você precisa jogar copas, se tiver"
          },
          "alt": "Abre-se uma carta de copas. Sem monte, você precisa jogar copas se tiver.",
          "caption": "Sem monte, você é obrigado a seguir o naipe."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "abre"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "permitida"
              },
              {
                "code": "9c"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Enquanto há monte (dois jogadores), você pode jogar qualquer carta"
          },
          "alt": "Abre-se uma carta de copas, mas enquanto o monte durar você pode jogar qualquer carta.",
          "caption": "Com monte, qualquer carta é permitida."
        }
      ]
    },
    {
      "heading": "Os pontos",
      "blocks": [
        {
          "type": "p",
          "text": "Os pontos são contados em **terços de ponto**. Cada **Ás vale 1 ponto**; cada **Três, Dois, Rei, Cavalo e Valete vale ⅓**; o 7, 6, 5 e 4 não valem nada. Quem ganha a **última vaza** marca **1 ponto**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 ponto"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "Ás = 1 ponto; Três, Dois, Rei, Cavalo e Valete = ⅓ cada; 7 a 4 = 0"
          },
          "alt": "O Ás de espadas valendo 1 ponto e o Três, o Dois, o Rei, o Cavalo e o Valete valendo um terço de ponto cada.",
          "caption": "Os pontos estão nos Ases e nas cartas altas."
        },
        {
          "type": "p",
          "text": "No fim de cada distribuição, cada lado **descarta a fração**: 10⅔ conta como 10, por exemplo. No total, as cartas e a última vaza somam 11⅔ pontos, então cada distribuição reparte 11 pontos entre os lados."
        }
      ]
    },
    {
      "heading": "Como ganhar",
      "blocks": [
        {
          "type": "p",
          "text": "As distribuições se repetem até um lado chegar a **21 pontos**. No GameLake você também pode jogar uma **partida curta até 11**. Se os dois lados chegarem à meta na mesma distribuição com o mesmo total, joga-se mais uma distribuição."
        },
        {
          "type": "p",
          "text": "Existem variantes: algumas mesas também pontuam a **napoletana** (o Ás, o Dois e o Três do mesmo naipe na mesma mão) como pontos extras, e as mesas de quatro jogadores usam sinais entre os parceiros (busso, striscio, volo). O GameLake joga com as regras padrão acima, sem esses extras."
        }
      ]
    }
  ],
  "faq": [
    [
      "Qual é a ordem das cartas na Tressette?",
      "Três, Dois, Ás, Rei, Cavalo, Valete, 7, 6, 5, 4. O Três é a carta mais forte de todos os naipes."
    ],
    [
      "Quanto vale cada carta na Tressette?",
      "O Ás vale 1 ponto; o Três, o Dois, o Rei, o Cavalo e o Valete valem ⅓ cada; o 7, 6, 5 e 4 não valem nada. A última vaza vale 1 ponto."
    ],
    [
      "Existe trunfo na Tressette?",
      "Não. Só o naipe puxado pode ganhar a vaza, então uma carta de outro naipe nunca a leva."
    ],
    [
      "Quando é obrigatório seguir o naipe na Tressette?",
      "Depois que o monte acaba, e sempre quando jogam quatro pessoas. Enquanto há monte no jogo de dois, você pode jogar qualquer carta."
    ],
    [
      "Como se ganha uma partida de Tressette?",
      "Sendo o primeiro lado a chegar a 21 pontos, em quantas distribuições forem necessárias (11 na partida curta). As frações de cada distribuição são descartadas."
    ]
  ],
  "related": [
    "how-to-play-tressette",
    "tressette-strategy"
  ]
};

export default article;
