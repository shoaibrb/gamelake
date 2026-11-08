import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "jak-grac-w-tressette",
  "source": "how-to-play-tressette",
  "game": "tressette",
  "title": "Jak grać w Tressette: przewodnik krok po kroku",
  "seoTitle": "Jak grać w Tressette: przewodnik krok po kroku | GameLake",
  "description": "Jak grać w Tressette krok po kroku: rozdanie, branie lew, dobieranie z talii, dokładanie do koloru, liczenie punktów i gra w parach.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Żeby zagrać w Tressette, rozdaj każdemu graczowi 10 kart, wyjdź dowolną kartą i bierz każdą lewę najwyższą kartą w kolorze wyjścia.** Kolejność to Trójka, Dwójka, As, Król, Kawaler, Walet, 7, 6, 5, 4, a atutów nie ma. Przy dwóch graczach zwycięzca lewy dobiera pierwszy z talii. **Gdy talia się skończy, dokładaj do koloru, zdobywaj Asy i ostatnią lewę i bądź pierwszy do 21 punktów.**",
  "sections": [
    {
      "heading": "1. Przygotuj grę",
      "blocks": [
        {
          "type": "p",
          "text": "Weź **40-kartową włoską talię** i rozdaj każdemu graczowi **10 kart**. Przy dwóch graczach pozostałe 20 kart kładziecie na środku jako talię; **czterech graczy** tworzy dwie drużyny, partnerzy siedzą naprzeciw siebie, a cała talia jest rozdana."
        },
        {
          "type": "p",
          "text": "Wybierz poziom Łatwy, Średni lub Trudny na GameLake i kliknij rozdanie: [Tressette](/pl/gry/tressette/)."
        }
      ]
    },
    {
      "heading": "2. Zagraj pierwszą lewę",
      "blocks": [
        {
          "type": "p",
          "text": "Pierwszy gracz wychodzi dowolną kartą, a potem każdy po kolei zagrywa jedną. **Lewę bierze najwyższa karta w kolorze wyjścia**: Trójka bije Asa, a As bije Króla. Karta z innego koloru nigdy nie weźmie lewy."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "wychodzi"
              },
              {
                "code": "10s",
                "tag": "Król"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "Trójka bierze"
              },
              {
                "code": "7d",
                "tag": "inny kolor"
              }
            ],
            "note": "Trójka bije Asa i Króla; karta z innego koloru nigdy nie bierze lewy"
          },
          "alt": "Wychodzi As mieczy, potem Król, Trójka mieczy i karta z innego koloru. Lewę bierze Trójka mieczy.",
          "caption": "Lewę bierze najwyższa karta w kolorze wyjścia."
        }
      ]
    },
    {
      "heading": "3. Dobieraj i graj dalej",
      "blocks": [
        {
          "type": "p",
          "text": "Przy **dwóch graczach** po każdej lewie zwycięzca dobiera kartę pierwszy, a drugi gracz po nim, więc masz 10 kart, dopóki talia się nie skończy. Zwycięzca wychodzi do następnej lewy."
        },
        {
          "type": "p",
          "text": "Dopóki w talii są karty, możesz zagrać **dowolną** kartę, nawet z innego koloru. To czas, żeby pozbywać się słabych kart i zachować najlepsze."
        }
      ]
    },
    {
      "heading": "4. Dokładaj do koloru, gdy talii już nie ma",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy talia jest pusta, **musisz dokładać do koloru**: jeśli wyszedł puchar, a ty masz puchar, musisz go zagrać. Jeśli nie masz, zagrywasz dowolną kartę. Przy czterech graczach talii nie ma, więc ta zasada obowiązuje od pierwszej lewy."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "wychodzi"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "musisz dołożyć"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Gdy talii już nie ma i wyszły puchary, musisz zagrać puchar, jeśli go masz"
          },
          "alt": "Wychodzi puchar, a jedyne dozwolone odpowiedzi to puchary z twojej ręki.",
          "caption": "Bez talii musisz dokładać do koloru."
        }
      ]
    },
    {
      "heading": "5. Policz punkty",
      "blocks": [
        {
          "type": "p",
          "text": "**As to 1 punkt**; **Trójka, Dwójka, Król, Kawaler i Walet to ⅓ każda**; **ostatnia lewa to 1 punkt**. Po rozdaniu każda strona odrzuca ułamek, a jedno rozdanie daje w sumie 11 punktów."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 punkt"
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
            "note": "As = 1 punkt; Trójka, Dwójka, Król, Kawaler i Walet = ⅓ każda; od 7 do 4 = 0"
          },
          "alt": "As wart 1 punkt i pięć kart wartych po jednej trzeciej.",
          "caption": "Licz trzecie części, a potem odrzuć ułamek."
        },
        {
          "type": "p",
          "text": "Gracie rozdanie za rozdaniem, aż jedna ze stron zdobędzie **21 punktów** (albo 11 w krótkiej grze)."
        }
      ]
    },
    {
      "heading": "6. Gra w parach",
      "blocks": [
        {
          "type": "p",
          "text": "Przy czterech graczach wygrywacie i przegrywacie razem z partnerem. Gdy partner wygrywa lewę, możesz **dorzucić do niej kartę z punktami**. Wasze punkty dodają się na koniec rozdania."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "wychodzi partner"
              },
              {
                "code": "5c",
                "tag": "przeciwnik"
              },
              {
                "code": "10c",
                "ring": "lime",
                "tag": "dorzuć punkty"
              },
              {
                "code": "2d"
              }
            ],
            "note": "Twój partner wygrywa: wrzuć kartę z punktami do jego lewy"
          },
          "alt": "Twój partner wychodzi Asem pucharów i wygrywa; ty dokładasz do jego lewy Króla pucharów.",
          "caption": "Dokładaj punkty do wygranych lew partnera."
        }
      ]
    }
  ],
  "faq": [
    [
      "Jak zacząć grę w Tressette?",
      "Rozdaj każdemu graczowi po 10 kart z 40-kartowej włoskiej talii. Pierwszy gracz wychodzi dowolną kartą, reszta zagrywa po kolei, a lewę bierze najwyższa karta w kolorze wyjścia."
    ],
    [
      "Kto wychodzi do następnej lewy w Tressette?",
      "Zwycięzca poprzedniej lewy. Przy dwóch graczach dobiera on też pierwszy z talii."
    ],
    [
      "Co się dzieje, gdy w Tressette skończy się talia?",
      "Musisz dokładać do koloru, jeśli możesz. Wcześniej, przy dwóch graczach, wolno zagrać dowolną kartę."
    ],
    [
      "Ilu graczy może grać w Tressette?",
      "Dwóch albo czterech w parach (2 na 2). Na GameLake nie ma zasad dla trzech graczy."
    ],
    [
      "Ile trwa partia Tressette?",
      "Jedno rozdanie to kilka minut. Gra do 21 punktów zwykle zajmuje około czterech rozdań, a krótka gra do 11 zwykle dwa."
    ]
  ],
  "related": [
    "tressette-rules",
    "tressette-strategy"
  ]
};

export default article;
