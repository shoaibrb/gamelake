import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "zasady-scopa",
  "source": "scopa-rules",
  "game": "scopa",
  "title": "Zasady scopa: branie kart, punkty i jak wygrać",
  "seoTitle": "Zasady scopa: branie kart, punkty i wygrana | GameLake",
  "description": "Zasady scopa: 40-kartowa włoska talia, jak brać karty, czym jest scopa, punkty za karty, monety, siódemkę monet i primierę oraz jak wygrać.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Scopa to włoska gra w zbieranie kart dla dwóch osób (lub czterech w parach) na 40-kartowej talii.** Każdy gracz trzyma 3 karty, a 4 leżą odkryte na stole. Zagrywasz kartę i bierzesz kartę ze stołu o tej samej wartości albo karty, które w sumie dają jej wartość; jeśli się nie da, karta zostaje na stole. **Zebranie całego stołu to scopa (po włosku miotła). W każdym rozdaniu punktuje: najwięcej kart, najwięcej monet, siódemka monet, najlepsza primiera i każda scopa; wygrywa ten, kto pierwszy zdobędzie 11 punktów.**",
  "sections": [
    {
      "heading": "Włoska talia i wartości kart",
      "blocks": [
        {
          "type": "p",
          "text": "W Scopę gra się **40-kartową włoską talią** w czterech kolorach: **monety, puchary, miecze i buławy**. Każdy kolor ma Asa, liczby od 2 do 7 i trzy figury. Przy dodawaniu As to **1**, liczby mają swoją wartość, a figury to **Walet 8, Kawaler 9 i Król 10**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8d",
                "tag": "Walet = 8"
              },
              {
                "code": "9d",
                "tag": "Kawaler = 9"
              },
              {
                "code": "10d",
                "tag": "Król = 10"
              },
              {
                "code": "1d",
                "tag": "As = 1"
              }
            ],
            "note": "Przy dodawaniu figury są warte 8, 9 i 10"
          },
          "alt": "Walet, Kawaler i Król monet oraz As, z wartościami 8, 9, 10 i 1.",
          "caption": "Przy dodawaniu figury są warte 8, 9 i 10."
        },
        {
          "type": "p",
          "text": "Zagrasz w nią na GameLake: [Scopa](/pl/gry/scopa/)."
        }
      ]
    },
    {
      "heading": "Rozdanie",
      "blocks": [
        {
          "type": "p",
          "text": "Każdy gracz dostaje **3 karty**, a **4 karty kładzie się odkryte** na stole. Gdy wszyscy zagrają swoje 3 karty, rozdajecie po 3 kolejne i tak aż do końca talii: przy dwóch graczach to 6 rąk. Jeśli na początku na stole leżą trzy Króle, rozdanie tasuje się od nowa."
        }
      ]
    },
    {
      "heading": "Jak brać karty",
      "blocks": [
        {
          "type": "p",
          "text": "W swojej kolejce zagrywasz jedną kartę z ręki. Możliwe są trzy wyniki."
        },
        {
          "type": "ol",
          "items": [
            "Jeśli na stole leży karta o **tej samej wartości**, musisz ją wziąć. Jeśli są dwie takie, wybierasz jedną.",
            "Jeśli nie, musisz wziąć **zestaw kart ze stołu, które w sumie dają twoją kartę** (sam wybierasz które): siódemka może wziąć 3 i 4, albo 2 i 5, albo Asa i 6.",
            "Jeśli nic nie możesz wziąć, karta **zostaje położona na stole** i tam leży."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "twoja ręka"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "bierzesz"
              },
              {
                "code": "2b"
              },
              {
                "code": "9d"
              }
            ],
            "note": "Karta bierze kartę ze stołu o tej samej wartości"
          },
          "alt": "Siódemka mieczy z ręki bierze siódemkę pucharów ze stołu.",
          "caption": "Karta bierze kartę ze stołu o tej samej wartości."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "twoja ręka"
              },
              {
                "code": "3b",
                "ring": "lime",
                "tag": "3"
              },
              {
                "code": "4c",
                "ring": "lime",
                "tag": "+ 4"
              },
              {
                "code": "10d"
              }
            ],
            "note": "3 + 4 = 7: weź obie siódemką"
          },
          "alt": "Siódemka mieczy bierze trójkę buław i czwórkę pucharów, które w sumie dają 7.",
          "caption": "3 + 4 = 7: weź obie siódemką."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "twoja ręka"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "musisz wziąć"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "Kartę o tej samej wartości trzeba wziąć: nie 3 + 4"
          },
          "alt": "Przy siódemce mieczy w ręce oraz siódemce pucharów, trójce i czwórce na stole trzeba wziąć siódemkę pucharów.",
          "caption": "Jeśli na stole leży karta o tej samej wartości, musisz wziąć właśnie ją, a nie sumę."
        }
      ]
    },
    {
      "heading": "Scopa: zamiatanie stołu",
      "blocks": [
        {
          "type": "p",
          "text": "Jeśli twoje branie **zabiera wszystkie karty ze stołu**, to **scopa** (po włosku miotła) i daje **1 punkt**. Scopa nie liczy się, gdy zrobisz ją **ostatnią kartą rozdania**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "twoja ręka"
              },
              {
                "code": "3b",
                "ring": "lime"
              },
              {
                "code": "4c",
                "ring": "lime"
              }
            ],
            "note": "Na stole zostały tylko 3 i 4: siódemka bierze obie i czyści stół. Scopa!"
          },
          "alt": "Siódemka monet bierze dwie ostatnie karty ze stołu, trójkę i czwórkę: scopa.",
          "caption": "Scopa: na stole nic nie zostaje."
        }
      ]
    },
    {
      "heading": "Co punktuje w rozdaniu",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy zagrane zostaną ostatnie karty, ten, kto **brał ostatni**, zabiera karty, które jeszcze leżą na stole. Potem liczycie, a każda z tych rzeczy daje **1 punkt**:"
        },
        {
          "type": "ul",
          "items": [
            "**Najwięcej kart** (drużyna, która zebrała ich najwięcej; remis nie daje punktu nikomu).",
            "**Najwięcej monet** (sześć lub więcej z dziesięciu monet).",
            "**Siódemka monet** (settebello, czyli po prostu siódemka monet).",
            "**Najlepsza primiera**: najlepsza karta z każdego koloru, jaką masz, dodana do pozostałych. 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, a figury = 10. Potrzebujesz karty z każdego koloru.",
            "Każda **scopa**, którą zrobiłeś."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "21"
              },
              {
                "code": "6d",
                "tag": "18"
              },
              {
                "code": "1d",
                "tag": "16"
              },
              {
                "code": "5d",
                "tag": "15"
              },
              {
                "code": "4d",
                "tag": "14"
              },
              {
                "code": "3d",
                "tag": "13"
              },
              {
                "code": "2d",
                "tag": "12"
              },
              {
                "code": "10d",
                "tag": "10"
              }
            ],
            "note": "Wartości w primierze: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figury = 10"
          },
          "alt": "Monety 7, 6, As, 5, 4, 3, 2 i Król z wartościami w primierze 21, 18, 16, 15, 14, 13, 12 i 10.",
          "caption": "Wartości w primierze: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figury = 10."
        }
      ]
    },
    {
      "heading": "Wygrana w grze",
      "blocks": [
        {
          "type": "p",
          "text": "Gracie rozdanie za rozdaniem, aż któryś gracz zdobędzie **11 punktów**; jeśli obaj przekroczą 11 w tym samym rozdaniu i jest remis, rozstrzyga jeszcze jedno rozdanie. W grze 2 na 2 partnerzy łączą karty, scope i punkty."
        },
        {
          "type": "p",
          "text": "Spróbuj w [Scopie z Hopsem](/pl/gry/scopa/) i kliknij **Naucz mnie** albo przeczytaj, [jak grać w scopa](/pl/poradniki/jak-grac-w-scopa/), oraz [poradnik ze strategią](/pl/poradniki/jak-wygrac-w-scopa/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile kart jest w Scopie?",
      "40: to włoska talia z czterema kolorami (monety, puchary, miecze, buławy), a w każdym są As, od 2 do 7, Walet, Kawaler i Król."
    ],
    [
      "Ile warte są karty w Scopie?",
      "As to 1, liczby od 2 do 7 są warte tyle, ile na nich napisano, a Walet to 8, Kawaler 9, a Król 10."
    ],
    [
      "Co znaczy scopa?",
      "To po włosku miotła. Scopa to zabranie wszystkich kart ze stołu jednym ruchem; daje 1 punkt."
    ],
    [
      "Czym jest settebello w Scopie?",
      "Siódemką monet. Kto ją zabierze, dostaje 1 punkt."
    ],
    [
      "Do ilu punktów gra się w Scopę?",
      "Do 11 punktów w grze na GameLake; niektóre grupy grają do 21."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-strategy"
  ]
};

export default article;
