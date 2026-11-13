import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "makao-rules",
  "slug": "makao-zasady",
  "game": "crazyeights",
  "title": "Makao zasady: jak grać w Makao krok po kroku",
  "seoTitle": "Makao zasady gry: jak grać w Makao | GameLake",
  "description": "Zasady gry w Makao: karty bojowe 2, 3 i króle kier i pik, czwórka, żądania waleta, zmiana koloru asem i okrzyk „Makao!”. Z poradami, jak wygrywać.",
  "published": "2026-11-13",
  "updated": "2026-11-13",
  "answer": "**Makao** to polska odmiana Crazy Eights. Każdy dostaje **5 kart** i kładzie kartę w **tym samym kolorze lub o tej samej wartości** co karta na wierzchu. **Dwójka i trójka** każą następnemu dobrać 2 lub 3 karty, **król kier** każe następnemu dobrać 5, a **król pik** poprzedniemu; bronisz się inną kartą bojową. **Czwórka** każe czekać kolejkę, **walet** żąda karty, a **as** zmienia kolor. Przy ostatniej karcie mówisz **„Makao!”**.",
  "sections": [
    {
      "heading": "1. Podstawy",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Karty:** jedna talia 52 kart (niektórzy dodają jokery jako dzikie karty; GameLake gra bez nich).",
            "**Rozdanie:** po 5 kart; reszta to talia do dobierania, a jej wierzchnia karta zaczyna stos.",
            "**Twój ruch:** połóż kartę w tym samym kolorze lub o tej samej wartości. Jeśli nie możesz, dobierz kartę; jeśli pasuje, możesz ją zagrać."
          ]
        }
      ]
    },
    {
      "heading": "2. Karty bojowe",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Karta",
            "Co robi"
          ],
          "rows": [
            [
              "2",
              "Następny dobiera 2"
            ],
            [
              "3",
              "Następny dobiera 3"
            ],
            [
              "Król kier",
              "Następny dobiera 5"
            ],
            [
              "Król pik",
              "Poprzedni dobiera 5"
            ]
          ],
          "caption": "Karty bojowe w Makao. Pozostałe króle to zwykłe karty."
        },
        {
          "type": "p",
          "text": "**Bronisz się**, kładąc inną kartę bojową w **tym samym kolorze lub o tej samej wartości**: kary się sumują i idą dalej. Jeśli nie masz czym, dobierasz całość."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "3♥"
              }
            ],
            "columns": [
              {
                "up": [
                  "2♥"
                ]
              },
              {
                "up": [
                  "3♣"
                ]
              },
              {
                "up": [
                  "K♥"
                ]
              },
              {
                "up": [
                  "K♣"
                ]
              },
              {
                "up": [
                  "4♥"
                ]
              }
            ],
            "ring": [
              "c0",
              "c1",
              "c2"
            ],
            "warn": [
              "c3",
              "c4"
            ],
            "note": "Na 3♥ broni 2♥, 3♣ albo K♥"
          },
          "alt": "Trójka kier na stosie i ręka pięciu kart. Dwójka kier, trójka trefl i król kier są w limonkowych obwódkach; król trefl i czwórka kier w pomarańczowych.",
          "caption": "Ten sam kolor (2♥, K♥) albo ta sama wartość (3♣) bronią. K♣ nie jest kartą bojową, a 4♥ tu nie pomaga."
        }
      ]
    },
    {
      "heading": "3. Czwórki, walety i asy",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Karta",
            "Co robi"
          ],
          "rows": [
            [
              "4",
              "Następny czeka kolejkę. Może przekazać czekanie czwórką, a kolejki się sumują."
            ],
            [
              "Walet",
              "Żądasz karty od 5 do 10. Wszyscy muszą ją zagrać (albo waleta) lub dobrać kartę, aż kolejka wróci do ciebie."
            ],
            [
              "As",
              "Zmienia kolor. Kładziesz go na kartę w swoim kolorze albo na innego asa."
            ]
          ],
          "caption": "Pozostałe karty specjalne w Makao."
        }
      ]
    },
    {
      "heading": "4. „Makao!” i „po makale”",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy zostaje ci **jedna karta**, powiedz **„Makao!”**. Jeśli zapomnisz, dobierasz **5 kart karnych**. Wiele osób przy ostatniej karcie mówi też „po makale”. W GameLake przed zagraniem przedostatniej karty stuknij przycisk **Makao!**."
        }
      ]
    },
    {
      "heading": "5. Jak wygrywać w Makao",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Trzymaj karty bojowe do obrony.** Dwójka lub trójka w ręce zamienia atak w problem następnego gracza.",
            "**Żądaj tylko karty, którą masz co najmniej dwa razy,** inaczej sam utkniesz na własnym żądaniu.",
            "**Asem zmieniaj kolor na swój najdłuższy.**",
            "**Atakuj tego, kto zaraz skończy,** królem albo czwórką."
          ]
        },
        {
          "type": "p",
          "text": "W [Makao na GameLake](/pl/gry/makao/) zasady wybierasz pod stołem i grasz z Hopsem albo online ze znajomymi. Są tam też pokrewne gry Mau Mau i Crazy Eights."
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile kart rozdaje się w Makao?",
      "Po pięć kart każdemu graczowi."
    ],
    [
      "Co robią króle w Makao?",
      "Król kier każe następnemu dobrać 5, a król pik poprzedniemu. Pozostałe dwa króle to zwykłe karty."
    ],
    [
      "Jak bronić się przed kartą bojową?",
      "Połóż inną kartę bojową (2, 3, króla kier lub pik) w tym samym kolorze lub o tej samej wartości. Kara się sumuje i idzie dalej; jeśli nie masz czym, dobierasz całość."
    ],
    [
      "Czego żąda walet w Makao?",
      "Karty od 5 do 10. Wszyscy muszą ją zagrać albo zmienić żądanie innym waletem, albo dobrać kartę, aż kolejka wróci do żądającego."
    ],
    [
      "Co jeśli zapomnę powiedzieć Makao?",
      "Dobierasz 5 kart karnych."
    ]
  ],
  "related": [
    "crazy-eights-rules",
    "mau-mau-rules",
    "hearts-strategy"
  ]
};

export default article;
