import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "seesaw-game-tips",
  "slug": "hustawka-gra-porady",
  "game": "seesaw",
  "title": "Huśtawka – porady do gry: jak wystrzelić wyżej i zdobyć 3 gwiazdki",
  "seoTitle": "Huśtawka – porady: wyżej i 3 gwiazdki | GameLake",
  "description": "Jak działa gra Huśtawka i jak wygrywać: gdzie stanąć, kiedy tupnąć, jak wystrzelić partnera wyżej i jak przejść każdy poziom na 3 gwiazdki.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "W [Huśtawce](/pl/gry/hustawka/) partner leci tym wyżej, im **szybciej lądujesz** i im **dalej od środka stoi**. Kto ma polecieć, staje więc prawie na samym końcu dolnej strony, a skaczący ląduje daleko na górnej stronie, tupiąc (w dół w powietrzu), żeby mocniej uderzyć w deskę. Tupnięcie daleko od środka posyła partnera prawie dwa razy wyżej niż mały podskok przy osi. Potem zamieńcie się rolami: kto leciał, teraz wystrzeliwuje.",
  "sections": [
    {
      "heading": "Jak huśtawka wystrzeliwuje",
      "blocks": [
        {
          "type": "p",
          "text": "Każda deska obraca się na osi. Gdy jedno z was ląduje na górnym końcu, deska przechyla się do drugiego oparcia, a kto stoi na podnoszącym się końcu, wylatuje w powietrze. O wysokości decydują dwie rzeczy: jak szybkie było lądowanie i jak daleko od osi stoi wystrzeliwany."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "seesaw",
            "panels": [
              {
                "tilt": -1,
                "label": "1",
                "riders": [
                  {
                    "p": 0,
                    "side": "l",
                    "at": 0.85
                  },
                  {
                    "p": 1,
                    "side": "r",
                    "at": 0.85,
                    "air": 0.7
                  }
                ],
                "slam": true
              },
              {
                "tilt": 1,
                "label": "2",
                "riders": [
                  {
                    "p": 1,
                    "side": "r",
                    "at": 0.85
                  },
                  {
                    "p": 0,
                    "side": "l",
                    "at": 0.85,
                    "air": 0.1
                  }
                ],
                "arc": {
                  "side": "l",
                  "h": 1,
                  "to": 0.3
                },
                "fish": [
                  {
                    "x": 0.47,
                    "y": 0.11
                  }
                ]
              }
            ]
          },
          "alt": "Dwa obrazki drewnianej huśtawki na krze nocą. Na pierwszym pingwin w różowym szaliku stoi na dolnym lewym końcu, a pingwin w niebieskim szaliku jest wysoko nad prawym końcem, ze złotą strzałką w dół. Na drugim deska się przechyliła: niebieski pingwin stoi na prawym końcu, a różowy leci po przerywanym złotym łuku w stronę ryby.",
          "caption": "Stań na końcu i niech partner tupnie z góry: deska się przechyla, a ty lecisz do ryby."
        },
        {
          "type": "table",
          "head": [
            "Co robisz",
            "Co się dzieje"
          ],
          "rows": [
            [
              "Wystrzeliwany stoi na samym końcu",
              "Najwyższy lot. Blisko środka ledwie podskok."
            ],
            [
              "Skaczący ląduje daleko na górnym końcu",
              "Deska przechyla się do końca i szybko."
            ],
            [
              "Skaczący tupie (w dół w powietrzu)",
              "Dużo szybsze lądowanie, więc dużo wyższy lot."
            ],
            [
              "Deska, na której nikt nie stoi",
              "Powoli sama się wyrównuje."
            ],
            [
              "Skrzynia na jednym końcu",
              "Dociska ten koniec: użyj jej jako przeciwwagi."
            ]
          ]
        }
      ]
    },
    {
      "heading": "Siedem porad, które przechodzą poziomy",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Pogadajcie, zanim skoczycie.** Ustalcie, kto wystrzeliwuje, a kto leci. Większość porażek to dwa skoki w tej samej chwili.",
            "**Wejdź wyżej, zanim tupniesz.** Tupnięcie z wysokiej półki albo po wystrzale uderza mocniej niż z małego podskoku. Wykorzystaj najwyższe miejsce przy desce.",
            "**Celuj stopami.** Lecisz prosto w górę z miejsca, w którym stoisz, z przechyłem deski. Żeby sięgnąć smakołyku po lewej, stań bardziej na lewo.",
            "**Steruj w powietrzu.** W locie nadal możesz ruszać się w lewo i w prawo, więc wystrzał musi być tylko mniej więcej dobry.",
            "**Zbieraj po drodze w górę.** Smakołyki liczą się w chwili dotknięcia, więc jeden lot przez dwie ryby jest lepszy niż dwa osobne.",
            "**Uważaj, gdzie lądujesz.** Wpadnięcie do morza, w kolczaste krzaki albo na gorący palnik cofa cię na start i kosztuje czas. Zaplanuj lądowanie, zanim polecisz.",
            "**Zamieniajcie się rolami.** Poziomy z dwiema stronami wymagają, żebyście oboje w końcu znaleźli się na górze. Po wystrzale ten, kto leciał, zostaje skaczącym."
          ]
        },
        {
          "type": "tip",
          "text": "Restart jest natychmiastowy (klawisz R), więc najpierw próbujcie śmiałej trasy. Gwiazdki zależą od czasu, a najszybsza trasa to zwykle ta z największym tupnięciem."
        }
      ]
    },
    {
      "heading": "Trzy światy",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Kry lodowe**: deski nad morzem między pływającym lodem. Krótkie przerwy, śliski lód i każda pomyłka kończy się pluskiem. Pierwsze 12 poziomów uczy wystrzałów i tupnięć.",
            "**Wiosenna łąka**: deski na skałach z jednym końcem opartym o trawę, sprężyste grzyby, kolczaste krzaki i ruchome platformy. Loty się wydłużają i zaczniesz je łączyć.",
            "**Blat kuchenny**: deski na słoikach i garnkach, skrzynie jako przeciwwaga i palniki, które się włączają i wyłączają. Najtrudniejszy świat: liczy się wyczucie czasu."
          ]
        },
        {
          "type": "p",
          "text": "Na liście poziomów wybierz pingwiny, króliczki albo sól i pieprz do dowolnego świata: postacie zmieniają tylko wygląd, nigdy skok. Więcej gier dla dwojga w [grach online dla par](/pl/poradniki/gry-online-dla-par/) i [grach na równowagę](/pl/poradniki/gry-na-rownowage/)."
        }
      ]
    },
    {
      "heading": "Jak zdobyć 3 gwiazdki",
      "blocks": [
        {
          "type": "p",
          "text": "Każdy poziom ma czas docelowy. Skończcie blisko niego, a dostaniecie trzy gwiazdki, trochę wolniej dwie, a za samo ukończenie jedną. Żeby urwać sekundy: zaplanujcie całą trasę przed pierwszym skokiem, niech czekająca osoba już stoi na końcu deski, a jedno wielkie tupnięcie niech zastąpi dwa małe podskoki."
        }
      ]
    }
  ],
  "faq": [
    [
      "Jak wystrzelić wyżej w grze Huśtawka?",
      "Stań na samym końcu dolnej strony, a partner niech wyląduje daleko na górnej stronie z **tupnięciem** (w dół, będąc w powietrzu). Szybkie lądowanie daleko od osi daje najwyższy lot."
    ],
    [
      "Jak tupnąć w Huśtawce?",
      "Wciśnij w dół w powietrzu: S po lewej stronie klawiatury, strzałkę w dół po prawej albo dolny przycisk na telefonie. Spadasz pionowo dużo szybciej."
    ],
    [
      "Czy w Huśtawkę można grać samemu?",
      "Nie, to gra dla dwojga: na jednej klawiaturze (WASD i strzałki) albo online, każde na swoim urządzeniu."
    ],
    [
      "Ile poziomów ma Huśtawka?",
      "36, w trzech światach po 12: Kry lodowe, Wiosenna łąka i Blat kuchenny."
    ],
    [
      "Jak zdobyć 3 gwiazdki?",
      "Skończ szybciej niż czas docelowy poziomu. Najpierw zaplanuj trasę i użyj jednego wielkiego tupnięcia zamiast kilku małych podskoków."
    ]
  ],
  "related": [
    "balance-games",
    "online-games-for-couples"
  ]
};

export default article;
