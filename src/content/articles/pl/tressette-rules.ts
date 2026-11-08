import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "zasady-tressette",
  "source": "tressette-rules",
  "game": "tressette",
  "title": "Zasady Tressette: kolejność kart, punkty i dokładanie do koloru",
  "seoTitle": "Zasady Tressette: kolejność kart i punkty | GameLake",
  "description": "Zasady Tressette: 40-kartowa włoska talia, dlaczego Trójka bije Asa, ile punktów jest warta każda karta, dokładanie do koloru i jak wygrać.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Tressette to włoska gra w lewy dla dwóch osób (lub czterech w parach) na 40-kartowej talii, bez atutów.** Każdy gracz trzyma 10 kart. Lewę bierze najwyższa karta w kolorze wyjścia, w kolejności **Trójka, Dwójka, As, Król, Kawaler, Walet, 7, 6, 5, 4**. **As jest wart 1 punkt, Trójki, Dwójki i figury po ⅓, a ostatnia lewa 1 punkt; wygrywa strona, która pierwsza zdobędzie 21 punktów.**",
  "sections": [
    {
      "heading": "Talia i kolejność kart",
      "blocks": [
        {
          "type": "p",
          "text": "W Tressette gra się **40-kartową włoską talią** w czterech kolorach: **monety, puchary, miecze i buławy**. Każdy kolor ma Asa, liczby od 2 do 7 i trzy figury: **Walet, Kawalera i Króla**."
        },
        {
          "type": "p",
          "text": "Kolejność siły w kolorze jest nietypowa: **najwyższa jest Trójka, potem Dwójka, As**, Król, Kawaler, Walet oraz 7, 6, 5 i 4. **Atutów nie ma**, więc karta z innego koloru nigdy nie bierze lewy."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "najsilniejsza"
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
                "tag": "najsłabsza"
              }
            ],
            "note": "Kolejność w kolorze: Trójka, Dwójka, As, Król, Kawaler, Walet, 7, 6, 5, 4"
          },
          "alt": "Dziesięć mieczy w kolejności siły: Trójka, Dwójka, As, Król, Kawaler, Walet, 7, 6, 5, 4.",
          "caption": "Trójka jest najsilniejszą kartą w każdym kolorze, a As dopiero trzecią."
        },
        {
          "type": "p",
          "text": "Zagrasz w nią na GameLake: [Tressette](/pl/gry/tressette/)."
        }
      ]
    },
    {
      "heading": "Rozdanie",
      "blocks": [
        {
          "type": "p",
          "text": "Każdy gracz dostaje **10 kart**. Przy **dwóch graczach** pozostałe 20 kart tworzy talię. Przy **czterech graczach** gracie w parach (2 na 2) i rozdajecie całą talię, więc talii do dobierania nie ma wcale."
        },
        {
          "type": "p",
          "text": "Gracz, który wychodzi do pierwszej lewy, zmienia się z każdym rozdaniem."
        }
      ]
    },
    {
      "heading": "Jak wygląda lewa",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Gracz, który wychodzi, zagrywa dowolną kartę.",
            "Następny gracz zagrywa kartę, potem kolejny, aż każdy zagra jedną.",
            "Lewę bierze **najwyższa karta w kolorze wyjścia**. Karta z innego koloru nigdy jej nie weźmie.",
            "Zwycięzca zabiera karty i wychodzi do następnej lewy. Przy dwóch graczach **dobiera też pierwszy** z talii, a drugi gracz dobiera po nim."
          ]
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
          "alt": "Lewa: wychodzi As mieczy, dokładają Król i Trójka mieczy, a Trójka bierze; karta z innego koloru nie wygrywa.",
          "caption": "Trójka bije Asa i Króla."
        }
      ]
    },
    {
      "heading": "Czy trzeba dokładać do koloru?",
      "blocks": [
        {
          "type": "p",
          "text": "To zależy od tego, czy jest jeszcze talia. **Dopóki jest talia (przy dwóch graczach), możesz zagrać dowolną kartę.** **Gdy talia się skończy, a przy czterech graczach zawsze, musisz dołożyć do koloru**, jeśli masz kartę w kolorze wyjścia. Jeśli nie masz, zagrywasz dowolną."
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
          "alt": "Wychodzi puchar. Bez talii musisz zagrać puchar, jeśli go masz.",
          "caption": "Bez talii musisz dokładać do koloru."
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
                "code": "2d",
                "ring": "lime",
                "tag": "wolno"
              },
              {
                "code": "9c"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Dopóki jest talia (dwóch graczy), możesz zagrać dowolną kartę"
          },
          "alt": "Wychodzi puchar, ale dopóki jest talia, możesz zagrać dowolną kartę.",
          "caption": "Z talią wolno zagrać każdą kartę."
        }
      ]
    },
    {
      "heading": "Punkty",
      "blocks": [
        {
          "type": "p",
          "text": "Punkty liczy się w **trzecich częściach punktu**. Każdy **As jest wart 1 punkt**; każda **Trójka, Dwójka, Król, Kawaler i Walet jest warta ⅓**; siódemki, szóstki, piątki i czwórki nie są warte nic. Kto weźmie **ostatnią lewę**, dostaje **1 punkt**."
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
          "alt": "As mieczy wart 1 punkt oraz Trójka, Dwójka, Król, Kawaler i Walet warte po jednej trzeciej punktu.",
          "caption": "Punkty są w Asach i najwyższych kartach."
        },
        {
          "type": "p",
          "text": "Po każdym rozdaniu każda strona **odrzuca swój ułamek**: na przykład 10⅔ liczy się jako 10. W sumie karty i ostatnia lewa dają 11⅔ punktu, więc jedno rozdanie rozdziela między strony 11 punktów."
        }
      ]
    },
    {
      "heading": "Jak wygrać",
      "blocks": [
        {
          "type": "p",
          "text": "Gracie rozdania, aż jedna ze stron zdobędzie **21 punktów**. Na GameLake możesz też zagrać **krótką grę do 11**. Jeśli obie strony osiągną cel w tym samym rozdaniu z takim samym wynikiem, gracie jeszcze jedno rozdanie."
        },
        {
          "type": "p",
          "text": "Są też odmiany: przy niektórych stołach dodatkowe punkty daje **napoletana** (As, Dwójka i Trójka w tym samym kolorze w jednej ręce), a przy czterech graczach partnerzy używają sygnałów (busso, striscio, volo). GameLake gra według standardowych zasad opisanych powyżej, bez tych dodatków."
        }
      ]
    }
  ],
  "faq": [
    [
      "Jaka jest kolejność kart w Tressette?",
      "Trójka, Dwójka, As, Król, Kawaler, Walet, 7, 6, 5, 4. Trójka jest najsilniejszą kartą w każdym kolorze."
    ],
    [
      "Ile punktów jest warta każda karta w Tressette?",
      "As jest wart 1 punkt; Trójka, Dwójka, Król, Kawaler i Walet są warte po ⅓; siódemka, szóstka, piątka i czwórka nie są warte nic. Ostatnia lewa to 1 punkt."
    ],
    [
      "Czy w Tressette są atuty?",
      "Nie. Lewę może wziąć tylko karta w kolorze wyjścia, więc karta z innego koloru nigdy jej nie zabierze."
    ],
    [
      "Kiedy w Tressette trzeba dokładać do koloru?",
      "Gdy skończy się talia, a przy grze w cztery osoby zawsze. Dopóki w grze dwuosobowej jest talia, możesz zagrać dowolną kartę."
    ],
    [
      "Jak wygrać partię Tressette?",
      "Trzeba być pierwszą stroną, która zdobędzie 21 punktów w tylu rozdaniach, ile będzie trzeba (11 w krótkiej grze). Ułamki odrzuca się po każdym rozdaniu."
    ]
  ],
  "related": [
    "how-to-play-tressette",
    "tressette-strategy"
  ]
};

export default article;
