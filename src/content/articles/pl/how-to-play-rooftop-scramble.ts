import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-rooftop-scramble",
  "slug": "jak-grac-w-rooftop-scramble",
  "game": "rooftop",
  "title": "Jak grać w Rooftop Scramble: sterowanie i ruchy w grze parkour",
  "seoTitle": "Jak grać w Rooftop Scramble: sterowanie | GameLake",
  "description": "Jak grać w Rooftop Scramble, darmową grę parkour: zmieniaj tory, skacz, ślizgaj się, skręcaj na rogach, pokonuj przepaści i używaj wzmocnień. Z obrazkami.",
  "answer": "Żeby grać w [Rooftop Scramble](/pl/gry/rooftop-scramble/), **przesuwaj palcem w lewo lub w prawo, by zmienić tor, w górę, by skoczyć, i w dół, by się prześlizgnąć** (na komputerze strzałki albo WASD). Każdy dach kończy się rogiem: **dobiegając, przesuń palcem w stronę zakrętu**. Przeskakuj barierki i przepaści, prześlizguj się pod drążkami i praniem, omijaj skrzynie i uciekaj przed stadem gołębi. Wygrywa ostatni, który wciąż biegnie.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Podstawy: trzy tory i stado za plecami",
      "blocks": [
        {
          "type": "p",
          "text": "[Rooftop Scramble](/pl/gry/rooftop-scramble/) to jednocześnie gra parkour i niekończący się bieg: do 8 biegaczy pędzi naraz po dachach miasta i nie ma mety. Stado gołębi goni koniec stawki i przyspiesza w miarę trwania rundy; kogo dogoni, ten odpada. Wygrywa ostatni biegacz (w Duetach ostatnia drużyna), który wciąż biegnie."
        },
        {
          "type": "ul",
          "items": [
            "**Trzy tory.** Każdy dach ma tor lewy, środkowy i prawy. Większość przeszkód zamyka jeden lub dwa, więc zawsze jest przejście.",
            "**Rogi.** Każdy dach kończy się rogiem w lewo albo w prawo. Musisz tam skręcić, inaczej wbiegasz w ścianę.",
            "**Monety i skrzynki.** Za monety kupisz bluzy, buty i smugi w zakładce Wygląd. Żółta skrzynka daje wzmocnienie."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "low",
                "lane": -1,
                "d": 10
              },
              {
                "k": "block",
                "lane": 1,
                "d": 13
              },
              {
                "k": "high",
                "lane": 0,
                "d": 19
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 24
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 26
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 28
              },
              {
                "k": "box",
                "lane": 0,
                "d": 31
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 4,
                "tone": "you",
                "label": "Ty"
              }
            ],
            "path": [
              [
                0,
                6
              ],
              [
                0,
                36
              ]
            ],
            "tags": [
              {
                "lane": -1,
                "d": 6.5,
                "text": "Przeskocz barierkę"
              },
              {
                "lane": 1,
                "d": 9.5,
                "text": "Omiń skrzynie"
              },
              {
                "lane": 0,
                "d": 22,
                "text": "Ślizg pod drążkiem"
              },
              {
                "lane": 0,
                "d": 35,
                "text": "Skrzynka ze wzmocnieniem"
              }
            ]
          },
          "alt": "Dach widziany z góry z trzema torami: pasiasta barierka na lewym torze, skrzynie na prawym, drążek na środkowym, monety po prawej i skrzynka ze wzmocnieniem pośrodku. Twój biegacz jest na dole, na środkowym torze.",
          "caption": "Czytaj dach przed sobą: przeskocz pasiastą barierkę, omiń skrzynie i prześlizgnij się pod żółtym drążkiem."
        }
      ]
    },
    {
      "heading": "2. Sterowanie: skok, ślizg albo zmiana toru",
      "blocks": [
        {
          "type": "p",
          "text": "Na telefonie grasz przesunięciami palca: w lewo i w prawo zmieniasz tor, w górę skaczesz, w dół się ślizgasz (a w powietrzu szybko opadasz). Na komputerze używaj ← → albo A D do ruchu, ↑, W albo spacji do skoku i ↓, S albo Shift do ślizgu. Każda przeszkoda wymaga jednego z tych ruchów:"
        },
        {
          "type": "table",
          "head": [
            "Co jest na dachu",
            "Co zrobić"
          ],
          "rows": [
            [
              "Pasiasta barierka (niska)",
              "Skocz"
            ],
            [
              "Żółty drążek, sznur z praniem albo obracający się bilbord",
              "Prześlizgnij się pod spodem"
            ],
            [
              "Skrzynie, klimatyzatory albo stos beczek",
              "Zmień tor (zwykły skok jest za niski; przejdzie tylko Podwójny skok)"
            ],
            [
              "Tocząca się beczka albo ramię turbiny",
              "Przeskocz albo zmień tor"
            ],
            [
              "Przepaść między dachami",
              "Skocz albo użyj deski lub tyrolki (niżej)"
            ],
            [
              "Właz w dachu albo wylot pary",
              "Przeskocz (para bucha w rytmie, możesz też poczekać na przerwę)"
            ],
            [
              "Szklany świetlik",
              "Prześlizgnij się po nim po przyspieszenie; jeśli po nim biegniesz, poślizgniesz się"
            ]
          ]
        },
        {
          "type": "tip",
          "text": "Skoczyłeś odrobinę za wcześnie? Gra zapamiętuje dotknięcie na chwilę i skacze, gdy tylko wylądujesz, więc dwa szybkie dotknięcia przeprowadzą cię przez rząd barierek."
        }
      ]
    },
    {
      "heading": "3. Skręcanie na rogach",
      "blocks": [
        {
          "type": "p",
          "text": "Każdy dach kończy się kwadratowym rogiem, a następny dach biegnie w lewo albo w prawo. Dobiegając, przesuń palcem (albo naciśnij) w stronę zakrętu. Gdy skręt się liczy, strzałka na ekranie robi się zielona z ✓. Przesunięcie dokładnie na rogu skręca od razu; wcześniejsze czeka na róg. Z rogu wybiegasz tym samym torem, którym wbiegłeś: lewy zostaje lewym, środkowy środkowym, prawy prawym."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 30,
            "turn": "R",
            "window": 18,
            "runners": [
              {
                "lane": -1,
                "d": 5,
                "tone": "you",
                "label": "Ty"
              }
            ],
            "path": [
              [
                -1,
                7
              ],
              [
                -1,
                35.900000000000006
              ],
              [
                2.7,
                35.900000000000006
              ]
            ],
            "tags": [
              {
                "lane": 0,
                "d": 21,
                "text": "Tu przesuń w prawo"
              },
              {
                "lane": 0,
                "d": 9,
                "text": "Tor wciąż możesz zmienić"
              }
            ]
          },
          "alt": "Dach kończący się rogiem w prawo. Ostatnie 18 metrów przed rogiem jest zacienione. Twój biegacz jest na lewym torze; przerywana linia biegnie do rogu i skręca w prawo, zostając na lewym torze następnego dachu.",
          "caption": "Przesuń palcem w stronę zakrętu w dowolnym miejscu zacienionego dobiegu. Tor zostaje ten sam."
        },
        {
          "type": "ul",
          "items": [
            "**Na dobiegu wciąż możesz zmienić tor.** Przesunięcie w stronę zakrętu przenosi cię o tor w tę stronę i od razu liczy się jako skręt. Na torze po stronie zakrętu liczy się tylko jako skręt.",
            "**Przegapione?** Wbiegasz w ścianę na końcu rogu, przewracasz się i wstajesz już we właściwą stronę, ale tracisz czas, a stado się zbliża."
          ]
        }
      ]
    },
    {
      "heading": "4. Przepaści, deski, tyrolki i rynny",
      "blocks": [
        {
          "type": "p",
          "text": "Dachy dzielą przepaści, które się przeskakuje. Niektóre mają **deskę** na jednym torze: przebiegnij po niej bez skoku. Szerokie przepaści mają **tyrolki** nad dwoma zewnętrznymi torami: wbiegnij na któryś z nich i przemkniesz na drugą stronę; środkowy tor nie ma liny, więc spadasz. Gdy dach naprzeciwko jest wyżej, biegnij na ścianę, a złapiesz rynnę i się wdrapiesz. Wpadniesz w przepaść? Wychodzisz tuż za nią, wolniej."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "gap",
                "d": 13,
                "len": 5
              },
              {
                "k": "plank",
                "lane": 1,
                "d": 13,
                "len": 5
              },
              {
                "k": "gap",
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": -1,
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": 1,
                "d": 30,
                "len": 6
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "jump": true
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 5,
                "text": "Przeskocz przepaść"
              },
              {
                "lane": 1,
                "d": 20,
                "text": "Deska: po prostu biegnij"
              },
              {
                "lane": 0,
                "d": 37,
                "text": "Tyrolki na torach z boku"
              }
            ]
          },
          "alt": "Dwie przepaści na dachu. Pierwsza ma deskę na prawym torze, a twój biegacz przeskakuje ją środkiem. Druga, szersza, ma tyrolki nad lewym i prawym torem.",
          "caption": "Przeskakuj przepaści albo biegnij po desce. Na szerokich wybierz tor zewnętrzny do tyrolki."
        }
      ]
    },
    {
      "heading": "5. Wzmocnienia, pchnięcia i gra ze znajomymi",
      "blocks": [
        {
          "type": "p",
          "text": "Przebiegnij przez żółtą skrzynkę, żeby zdobyć wzmocnienie. Naciśnij E (albo dotknij jego przycisku), żeby go użyć, albo R, żeby oddać je komuś innemu."
        },
        {
          "type": "ul",
          "items": [
            "**Przyspieszenie, Tarcza bańka, Podwójny skok:** zryw, tarcza, która przyjmie za ciebie jeden cios, i drugi skok w powietrzu, który przenosi tam, gdzie inni nie dadzą rady.",
            "**Lepki granat, Lodowisko:** zostawiasz je za sobą, żeby przewrócić tych, którzy biegną z tyłu.",
            "**Torba chleba, Balon z wodą:** rzucasz nimi w kogoś przed sobą. Czerwony krąg pokazuje, gdzie spadną, więc cel może zmienić tor.",
            "**Pchnij (Q):** wytrąca z równowagi biegacza obok ciebie albo tuż przed tobą. Jeśli naciśnie Q na czas, skontruje i to ty upadniesz."
          ]
        },
        {
          "type": "p",
          "text": "Żeby ścigać się ze znajomymi, dotknij **Graj ze znajomymi** i udostępnij zaproszenie. Każdy dotyka swojego miejsca (w Duetach miejsca obok siebie to drużyna), a gospodarz startuje wyścig; wolne miejsca zajmuje Hops. Gotowy? [Zagraj w Rooftop Scramble](/pl/gry/rooftop-scramble/) albo przeczytaj [porady na wyścig parkour](/pl/poradniki/porady-wyscig-parkour/), żeby zacząć wygrywać."
        }
      ]
    }
  ],
  "faq": [
    [
      "Jak skręcać w Rooftop Scramble?",
      "Dobiegając do rogu, przesuń palcem (albo naciśnij strzałkę) w stronę zakrętu. Strzałka robi się zielona, gdy skręt się liczy, a ty wybiegasz tym samym torem, którym wbiegłeś."
    ],
    [
      "Jak pokonać skrzynie i beczki?",
      "Nie przeskakuje się ich: zwykły skok jest za niski. Zmień tor albo użyj wzmocnienia Podwójny skok, którego drugi skok jest wystarczająco wysoki."
    ],
    [
      "Co się dzieje po wpadnięciu w przepaść?",
      "Wychodzisz tuż za przepaścią, ale tracisz czas, a stado gołębi się zbliża. Z Tarczą bańką odbijasz się i wyskakujesz z powrotem."
    ],
    [
      "Czy w Rooftop Scramble można grać na klawiaturze?",
      "Tak. ← → albo A D do ruchu i skrętów, ↑, W albo spacja do skoku, ↓, S albo Shift do ślizgu, Q do pchania, E do użycia wzmocnienia i R do oddania go."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "dinosaur-game-high-score-tips",
    "how-to-drift"
  ]
};

export default article;
