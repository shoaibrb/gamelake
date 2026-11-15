import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-parry",
  "slug": "co-to-jest-parowanie",
  "game": "stickragdoll",
  "title": "Co to jest parowanie? Blok i parowanie w bijatykach",
  "seoTitle": "Co to jest parowanie (parry)? Blok czy parowanie | GameLake",
  "description": "Parowanie (parry) to obrona w idealnym momencie, która zatrzymuje cios i odsłania atakującego. Jak działa, blok czy parowanie i dlaczego chwyt wygrywa.",
  "answer": "**Parowanie** (parry) to obrona w idealnym momencie: zamiast tylko przyjąć cios jak przy bloku, trafiasz w odpowiednią chwilę, atak zostaje odbity, a **atakujący zostaje odsłonięty**. W [Ragdoll Ruckus](/pl/gry/gra-stickman-walka/) parujesz, **stukając w tył dokładnie w chwili ciosu**; trzymanie w tył to zwykły blok.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Blok czy parowanie",
      "blocks": [
        {
          "type": "p",
          "text": "Oba zatrzymują obrażenia. Różnica tkwi w wyczuciu czasu i w tym, co dzieje się potem:"
        },
        {
          "type": "table",
          "head": [
            "",
            "Blok",
            "Parowanie"
          ],
          "rows": [
            [
              "Jak",
              "Trzymaj w tył przed ciosem",
              "Stuknij w tył w chwili ciosu"
            ],
            [
              "Wyczucie",
              "Łatwe: kiedykolwiek wcześniej",
              "Trudne: krótkie okno"
            ],
            [
              "Obrażenia",
              "Prawie żadne",
              "Żadne"
            ],
            [
              "Potem",
              "Obaj znów jesteście gotowi",
              "Atakujący jest oszołomiony: oddawaj"
            ],
            [
              "Ryzyko",
              "Chwyt przez niego przechodzi",
              "Źle wyczute, dostajesz cios"
            ]
          ]
        }
      ]
    },
    {
      "heading": "2. Jak blokować i parować w Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "Obrona działa tak samo dla każdego wojownika. Oto Syla przeciw Voltowi:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "dusk",
            "cols": 3,
            "panels": [
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.06
                  }
                ],
                "words": true,
                "label": "Tył: blok"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "punch"
                    ],
                    "s": 0.04
                  },
                  {
                    "a": [
                      "back"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.06
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Stuk przy ciosie: parowanie"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down",
                      "kick"
                    ],
                    "s": 0.12
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.1
                  }
                ],
                "words": true,
                "label": "Kucnij + tył"
              }
            ]
          },
          "alt": "Trzy obrazki z gry. Syla blokuje na stojąco cios Volta; potem stuka w tył dokładnie przy ciosie i pojawia się PAROWANIE!, a Volt się chwieje; potem kuca i blokuje jego niskie kopnięcie.",
          "caption": "Blok, parowanie i niski blok, pokazane ruchami z gry."
        },
        {
          "type": "ol",
          "items": [
            "**Blok:** trzymaj w tył, od przeciwnika, zanim dojdzie cios. Na telefonie pchnij drążek do tyłu.",
            "**Parowanie:** puść i stuknij w tył dokładnie w chwili ciosu. Patrz na początek ruchu, nie na koniec.",
            "**Niski blok:** kucnij i trzymaj w tył. Na stojąco nie zatrzymasz niskich kopnięć ani podcięć.",
            "**Karz:** po parowaniu rywal jest przez chwilę oszołomiony, więc od razu oddawaj serią ciosów albo wyrzutem."
          ]
        }
      ]
    },
    {
      "heading": "3. Dlaczego chwyt bije blok",
      "blocks": [
        {
          "type": "p",
          "text": "Chwyt przechodzi przez blok i parowanie, więc ciągłe blokowanie to pułapka. Gdy ktoś cię złapie, szybko naciśnij Chwyt, by się wyrwać. Gdy rywal tylko się blokuje, chwyć go sam."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "garden",
            "cols": 2,
            "panels": [
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Chwyt"
              },
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  },
                  {
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35,
                    "ghost": true
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Rzut"
              }
            ]
          },
          "alt": "Dwa obrazki z gry. Juno łapie blokującego Ronina i bierze go w duszenie; potem go rzuca, a on odlatuje, koziołkując.",
          "caption": "Chwyt bije blok: duszenie, potem rzut."
        }
      ]
    },
    {
      "heading": "4. Porady do parowania",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Poznaj ostatni cios.** Serie kończą się dużym, wolnym ciosem (podbródkowy, kopnięcie z obrotu). Blokuj szybkie ciosy na początku, a ten sparuj.",
            "**Nie zgaduj.** Za wcześnie to tylko krótki blok, za późno – dostajesz cios.",
            "**Metal też paruje.** Z patelnią w ręce dobrze wymierzony zamach robi BRZDĘK! i odbija atak.",
            "**Rzucane rzeczy.** Rozłożony parasol zatrzymuje wszystko, czym w ciebie rzucą."
          ]
        },
        {
          "type": "tip",
          "text": "Włącz **Wskazówki trenera** w [Ragdoll Ruckus](/pl/gry/gra-stickman-walka/), a podpowiedź w walce powie, kiedy blokować, a kiedy podciąć albo chwycić."
        }
      ]
    }
  ],
  "faq": [
    [
      "Co znaczy parry w bijatykach?",
      "Parry, czyli parowanie, to obrona w idealnym momencie, która odbija atak i na chwilę odsłania atakującego na kontrę. Jest ryzykowniejsze od bloku, ale nagradza dobre wyczucie czasu."
    ],
    [
      "Czym różni się blok od parowania?",
      "Blok trzyma się przed ciosem i zatrzymuje prawie wszystkie obrażenia; parowanie robi się w chwili ciosu, zatrzymuje wszystko i oszałamia atakującego."
    ],
    [
      "Czy da się sparować wszystko?",
      "W Ragdoll Ruckus sparujesz ciosy, kopnięcia i uderzenia bronią, ale nie chwyty. Niskie ataki blokujesz lub parujesz w kucki."
    ],
    [
      "Czy parowanie to to samo co kontra?",
      "Nie do końca. Parowanie odbija atak; kontra to cios, który zadajesz potem, gdy rywal jest odsłonięty."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-ragdoll-physics",
    "ping-pong-tips"
  ]
};

export default article;
