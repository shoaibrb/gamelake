import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "ragdoll-fight-tips",
  "slug": "porady-walki-ragdoll",
  "game": "stickragdoll",
  "title": "Porady do walk ragdoll: jak wygrywać walki stickmanów",
  "seoTitle": "Porady do walk ragdoll: wygrywaj walki stickmanów | GameLake",
  "description": "Jak wygrywać walki ragdoll: blokuj i paruj, chwytaj tych, co się bronią, łącz ciosy z wyrzutami, używaj broni i oszczędzaj cios specjalny.",
  "answer": "Żeby wygrać walkę ragdoll, **najpierw blokuj, potem oddawaj**: trzymaj w tył, by blokować, stuknij w tył dokładnie w chwili ciosu, by go sparować, i karz. **Chwytaj każdego, kto ciągle się blokuje**, łącz ciosy z wyrzutem, by bić w powietrzu, i **zachowaj cios specjalny** na dogodną chwilę. W [Ragdoll Ruckus](/pl/gry/gra-stickman-walka/) wygrywasz walkę, biorąc 2 rundy.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Jak wygrywa się walkę ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Każda walka w [Ragdoll Ruckus](/pl/gry/gra-stickman-walka/) toczy się do 2 wygranych rund. Rundę wygrywasz nokautem albo mając więcej życia, gdy minie 60 sekund. Liczą się trzy paski:"
        },
        {
          "type": "ul",
          "items": [
            "**Życie.** Każdy czysty cios trochę zabiera; zablokowane prawie nic.",
            "**Chi.** Rośnie, gdy bijesz i obrywasz. Gdy świeci, cios specjalny jest gotowy (przekąska Samona wymaga dwóch kresek).",
            "**Rundy.** Dwie rundy wygrywają walkę; jeśli pod koniec rundy masz dużą przewagę, pilnuj jej: blokuj i czekaj na koniec czasu."
          ]
        }
      ]
    },
    {
      "heading": "2. Komba: cios, wyrzut, żonglerka",
      "blocks": [
        {
          "type": "p",
          "text": "Kilka razy Cios daje: prosty, prosty, mocny prosty, podbródkowy; podbródkowy podrzuca. Kop kończy każdą serię kopnięciem z obrotu, po którym rywal odbija się od ściany. Wyrzut posyła go w górę, a ty skaczesz za nim i bijesz dalej w powietrzu."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "street",
            "cols": 3,
            "panels": [
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.25,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Cios ×4"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Wyrzut"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  },
                  {
                    "a": [
                      "up"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.12
                  }
                ],
                "words": true,
                "tag": "3",
                "label": "Skocz za nim"
              }
            ]
          },
          "alt": "Trzy obrazki z gry. 1: Script zadaje cztery ciosy z rzędu, smugi pokazują każdy krok, a Trickster się cofa. 2: wyrzut Scripta posyła Trickstera w powietrze. 3: Script skacze za nim, by trafić go znowu w powietrzu.",
          "caption": "Podstawowe kombo: cios, cios, cios, wyrzut, a potem skocz za nim i bij dalej."
        },
        {
          "type": "ul",
          "items": [
            "**Zacznij od prostego.** To najszybszy cios, a seria leci dalej sama, dopóki naciskasz Cios.",
            "**Kończ Kopem przy ścianie.** Kopnięcie z obrotu odbija rywala od ściany z powrotem do ciebie.",
            "**Wyrzucaj, gdy jest blisko i oszołomiony.** W powietrzu nie zablokuje, więc każdy cios wchodzi."
          ]
        }
      ]
    },
    {
      "heading": "3. Blok, parowanie i niski blok",
      "blocks": [
        {
          "type": "p",
          "text": "Trzymaj w tył (od przeciwnika), by blokować. Stuknij w tył dokładnie w chwili ciosu, a go **sparujesz**: rywal zostaje oszołomiony i odsłonięty. Kucnij i trzymaj w tył, by blokować niskie kopnięcia; na stojąco przechodzą."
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
          "type": "tip",
          "text": "Prawie każda seria kończy się dużym, wolnym ciosem, który widać z daleka. Zablokuj pierwsze ciosy, sparuj ostatni i oddawaj, póki rywal jest oszołomiony."
        }
      ]
    },
    {
      "heading": "4. Chwytaj tego, kto za dużo blokuje",
      "blocks": [
        {
          "type": "p",
          "text": "Chwyt przechodzi przez blok. Podejdź i naciśnij Chwyt: duszenie, kolano, a potem rzut w stronę, w którą patrzysz. Gdy ciebie złapią, szybko naciśnij Chwyt, by się wyrwać. Chwyt wolno startuje, więc nie próbuj go na kimś, kto właśnie bije."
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
      "heading": "5. Używaj broni",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy bronie są włączone, co jakiś czas spada jakaś na arenę. Stań na niej i naciśnij Chwyt, by ją podnieść, Cios lub Kop, by nią uderzyć, i znowu Chwyt, by nią rzucić. Każda łamie się po kilku uderzeniach, więc rzuć ją, gdy jest prawie zużyta."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Ronin",
                "b": "Script",
                "gap": 130,
                "weapon": "bat",
                "steps": [
                  {
                    "a": [
                      "kick"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  }
                ],
                "words": true,
                "label": "Kij"
              },
              {
                "a": "Script",
                "b": "Volt",
                "gap": 130,
                "weapon": "pan",
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Patelnia"
              }
            ]
          },
          "alt": "Dwa obrazki z gry na Bramie Krwawego Księżyca. Ronin zamachuje się kijem bejsbolowym na Scripta; Script uderza Volta patelnią i pojawia się BONK!",
          "caption": "Bronie biją mocniej niż pięści, ale się zużywają."
        },
        {
          "type": "table",
          "head": [
            "Broń",
            "Do czego się przydaje"
          ],
          "rows": [
            [
              "Kij bejsbolowy",
              "Z Kopem to home run, po którym rywal odbija się od ściany"
            ],
            [
              "Patelnia",
              "Oszałamia; metalowa patelnia też paruje"
            ],
            [
              "Nunczaku",
              "Bardzo szybkie, małe uderzenia"
            ],
            [
              "Gumowy kurczak",
              "Prawie nie boli, ale posyła rywala w powietrze"
            ],
            [
              "Składane krzesło",
              "Jedno potężne uderzenie i się łamie"
            ],
            [
              "Banan",
              "Przy uderzeniu rzucasz skórkę pod nogi rywala, żeby się poślizgnął (Samon go zjada)"
            ],
            [
              "Pachołek",
              "Bonk, a czasem ląduje mu na głowie (Zaułek)"
            ],
            [
              "Parasol",
              "Rozłożony zatrzymuje rzucane rzeczy i pozwala opadać powoli (Zaułek)"
            ],
            [
              "Grabie",
              "Duży zasięg; kto nadepnie leżące, dostaje w twarz (Herbaciarnia)"
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Poznaj cios specjalny swojego wojownika",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Wojownik",
            "Cios specjalny",
            "Jak go używać"
          ],
          "rows": [
            [
              "Script",
              "Skok Lagu",
              "Zamarza, teleportuje się, cięcie dochodzi z opóźnieniem: używaj z bliska"
            ],
            [
              "Trickster",
              "Sztuczka z Kapeluszem",
              "Kapelusz zmniejsza rywala, a zmniejszony nie może atakować"
            ],
            [
              "Syla",
              "Wewnętrzny Spokój",
              "Leczy Sylę i sadza przeciwnika na ziemi"
            ],
            [
              "Samon",
              "Przerwa na Przekąskę",
              "Leczy się, jedząc; kto go uderzy przy jedzeniu, dostaje brzuchem za podwójne obrażenia"
            ],
            [
              "Kuro",
              "Akt Zniknięcia",
              "Długie, głupawe magiczne kombo"
            ],
            [
              "Volt",
              "Zew Gromu",
              "Trzy pioruny walą tam, gdzie stałeś: ruszaj się"
            ],
            [
              "Ronin",
              "Dłoń Gromu",
              "Jedno potężne uderzenie dłonią"
            ],
            [
              "Juno",
              "Wznoszący Kieł",
              "Szybki podbródkowy w górę"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Ćwicz z włączonymi **Wskazówkami trenera**: podpowiedź w walce mówi, kiedy blokować, podcinać, chwytać i użyć ciosu specjalnego. Potem [zagraj w Ragdoll Ruckus](/pl/gry/gra-stickman-walka/) na poziomie Łatwym, Średnim lub Trudnym albo walcz online z kumplem."
        }
      ]
    }
  ],
  "faq": [
    [
      "Jak wygrywać w bijatykach ragdoll?",
      "Najpierw blokuj, oddawaj, gdy rywal spudłuje albo się zatrzyma. Chwytaj tych, którzy się blokują, łącz ciosy z wyrzutami i zachowaj cios specjalny na wyraźną okazję. W Ragdoll Ruckus wygrywa ten, kto weźmie 2 rundy."
    ],
    [
      "Jak robić komba w Ragdoll Ruckus?",
      "Naciskaj Cios kilka razy, by zadać serię czterech ciosów zakończoną podbródkowym, kończ serie Kopem, by rywal odbił się od ściany, albo użyj Wyrzutu i skocz za nim, by bić w powietrzu."
    ],
    [
      "Dlaczego nie mogę atakować po kapeluszu Trickstera?",
      "Sztuczka z Kapeluszem zmniejsza cię na kilka sekund, a zmniejszony wojownik za bardzo się boi, by atakować. Uciekaj i blokuj, aż wrócisz do normalnego rozmiaru."
    ],
    [
      "Jak parować?",
      "Stuknij w tył (od przeciwnika) dokładnie w chwili ciosu. Trzymanie blokuje; dobrze wymierzone stuknięcie paruje i oszałamia rywala."
    ],
    [
      "Czy mogę walczyć w ragdoll z kumplem?",
      "Tak. W Ragdoll Ruckus wybierz Online, potem Zagraj ze znajomym i wyślij link albo Szybka gra, by walczyć z kimś, kto właśnie szuka."
    ]
  ],
  "related": [
    "what-is-a-parry",
    "what-is-ragdoll-physics",
    "air-hockey-tips"
  ]
};

export default article;
