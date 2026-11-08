import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "zasady-briscola",
  "source": "briscola-rules",
  "game": "briscola",
  "title": "Zasady Briscoli: karty, punkty i jak wygrać",
  "seoTitle": "Zasady Briscoli: karty, punkty i wygrana | GameLake",
  "description": "Zasady Briscoli: 40-kartowa włoska talia, po 3 karty, kolor atutowy, ile warta jest każda karta (As 11, Trójka 10) i jak zdobyć 61 punktów.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Briscola to włoska gra w lewy dla dwóch osób (lub czterech w parach) na 40-kartowej talii.** Każdy gracz trzyma 3 karty, a jedna karta jest odkryta i wyznacza kolor atutowy („briscolę”). W każdej kolejce zagrywasz jedną kartę; lewę bierze najwyższa karta w kolorze wyjścia, chyba że ktoś zagra atut. **Zwycięzca zabiera karty, dobiera pierwszy i wychodzi. Najwięcej warte są Asy (11 punktów) i Trójki (10), a do wygranej potrzebujesz 61 z 120 punktów.**",
  "sections": [
    {
      "heading": "Włoska talia",
      "blocks": [
        {
          "type": "p",
          "text": "W Briscolę gra się **40-kartową włoską talią** w czterech kolorach: **monety, puchary, miecze i buławy**. Każdy kolor ma Asa, liczby od 2 do 7 i trzy figury: **Walet (8), Kawaler (9) i Król (10)**. Zagrasz w nią na GameLake: [Briscola](/pl/gry/briscola/)."
        }
      ]
    },
    {
      "heading": "Rozdanie i atut",
      "blocks": [
        {
          "type": "p",
          "text": "Każdy gracz dostaje **3 karty**. Następna karta jest odkryta i wsunięta pod talię: jej kolor to **atut (briscola)**. Leży tam do końca i trafia do tego, kto dobiera ostatni."
        }
      ]
    },
    {
      "heading": "Ile warte są karty",
      "blocks": [
        {
          "type": "p",
          "text": "Punktuje tylko pięć figur i wartości. W całej talii daje to razem **120 punktów**."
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
            "note": "As 11 · Trójka 10 · Król 4 · Kawaler 3 · Walet 2 · reszta 0"
          },
          "alt": "As monet, Trójka, Król, Kawaler, Walet i siódemka monet wraz z wartością punktową.",
          "caption": "As 11, Trójka 10, Król 4, Kawaler 3, Walet 2, reszta 0."
        },
        {
          "type": "p",
          "text": "Kolejność siły jest inna niż punkty: **As, 3, Król, Kawaler, Walet, 7, 6, 5, 4, 2**. Dlatego Trójka bije Króla, a siódemka bije szóstkę."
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
            "Pozostali zagrywają po jednej dowolnej karcie: **nie musisz dokładać do koloru**.",
            "Jeśli nikt nie zagra atutu, lewę bierze **najwyższa karta w kolorze wyjścia**. Jeśli padły atuty, wygrywa **najwyższy atut**.",
            "Zwycięzca zabiera wszystkie karty, **dobiera pierwszy** (reszta po kolei) i wychodzi do następnej lewy."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "wychodzi"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "bierze"
              }
            ],
            "trump": "7d",
            "note": "Mały atut bije Asa z innego koloru"
          },
          "alt": "Wychodzi As pucharów, a lewę bierze dwójka monet, czyli atut.",
          "caption": "Atut bije każdą kartę z innego koloru, nawet Asa."
        }
      ]
    },
    {
      "heading": "Koniec gry",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy talia się skończy, nikt już nie dobiera: ostatnie trzy lewy rozgrywacie kartami z ręki. Potem każdy liczy punkty w zabranych kartach. **Przy 61 punktach lub więcej wygrywasz**, a po 60 dla każdego jest remis. W grze 2 na 2 partnerzy dzielą się punktami."
        },
        {
          "type": "p",
          "text": "Spróbuj w [Briscoli z Hopsem](/pl/gry/briscola/) i kliknij **Naucz mnie** albo przeczytaj, [jak grać w Briscolę](/pl/poradniki/jak-grac-w-briscola/), oraz [poradnik ze strategią](/pl/poradniki/jak-wygrac-w-briscola/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile kart jest w Briscoli?",
      "40: to włoska talia z czterema kolorami (monety, puchary, miecze, buławy), a w każdym są As, od 2 do 7, Walet, Kawaler i Król."
    ],
    [
      "Jaka jest kolejność kart w Briscoli?",
      "Od najwyższej do najniższej: As, 3, Król, Kawaler, Walet, 7, 6, 5, 4, 2."
    ],
    [
      "Ile punktów trzeba zdobyć, żeby wygrać w Briscolę?",
      "61 ze 120 punktów. Wynik 60:60 to remis."
    ],
    [
      "Czy w Briscoli trzeba dokładać do koloru?",
      "Nie. Możesz zagrać dowolną kartę, ale karta z innego koloru, która nie jest atutem, nigdy nie weźmie lewy."
    ],
    [
      "Kto dobiera pierwszy w Briscoli?",
      "Zwycięzca lewy dobiera pierwszy, potem reszta po kolei. Ostatnia karta z talii to odkryty atut."
    ]
  ],
  "related": [
    "how-to-play-briscola",
    "briscola-strategy"
  ]
};

export default article;
