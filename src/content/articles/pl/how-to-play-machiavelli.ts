import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "jak-grac-w-machiavelli",
  "source": "how-to-play-machiavelli",
  "game": "machiavelli",
  "title": "Jak grać w Machiavelli: rozdanie i pierwsze tury",
  "seoTitle": "Jak grać w Machiavelli: rozdanie i pierwsze tury | GameLake",
  "description": "Jak grać w Machiavelli krok po kroku: ile kart dostajesz, co zrobić w pierwszej turze, jak działa przekładanie kart na stole i jak grać online.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**W Machiavelli dostajesz 13 kart z talii 108 kart i ścigasz się, żeby pozbyć się wszystkich kart z ręki.** Wszystkie układy leżą na jednym wspólnym stole. W swojej turze dokładasz co najmniej jedną kartę z ręki i możesz przekładać karty na stole, o ile na koniec każdy układ jest poprawny. Jeśli nie możesz nic zagrać, dobierasz kartę. Wygrywa pierwszy gracz, który nie ma już kart.",
  "sections": [
    {
      "heading": "Ile kart dostajesz?",
      "blocks": [
        {
          "type": "p",
          "text": "**Po 13 kart** z dwóch talii plus czterech jokerów (razem 108 kart). Reszta tworzy stos do dobierania, a stół na początku jest pusty. Zagrać możecie we 2, 3 lub 4 osoby."
        }
      ]
    },
    {
      "heading": "Twoje pierwsze tury",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Poszukaj w ręce **grup** (trzy karty tej samej wartości w różnych kolorach) i **sekwensów** (trzy kolejne karty jednego koloru).",
            "Jeśli coś masz, wyłóż to na stół: to poprawna tura.",
            "Jeśli nie masz żadnego układu, dobierz kartę i oddaj turę."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "7♠",
                  "7♥",
                  "7♦"
                ]
              }
            ]
          },
          "alt": "Trzy siódemki w różnych kolorach.",
          "caption": "Twój pierwszy układ może być równie prosty jak ta grupa."
        }
      ]
    },
    {
      "heading": "Dokładanie do stołu",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy na stole są już układy, szukaj kart, które do nich pasują: 9♦ wydłuża sekwens 5♦–8♦, a czwarty kolor uzupełnia grupę z trzech kart. Najłatwiejsze tury polegają na dołożeniu jednej karty."
        }
      ]
    },
    {
      "heading": "Przekładanie kart na stole",
      "blocks": [
        {
          "type": "p",
          "text": "To właśnie wyróżnia Machiavelli. Możesz zabierać karty z jednego układu, żeby zbudować inny, dzielić długi sekwens i przenosić jokery, o ile po skończeniu każdy układ jest poprawny, a ty dołożyłeś kartę z ręki."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "3♣",
                  "4♣",
                  "5♣",
                  "6♣",
                  "7♣",
                  "8♣",
                  "9♣"
                ]
              }
            ]
          },
          "alt": "Sekwens siedmiu trefli.",
          "caption": "Siedem kart pod rząd można podzielić na dwa układy."
        }
      ]
    },
    {
      "heading": "Gra w Machiavelli online",
      "blocks": [
        {
          "type": "p",
          "text": "W [Machiavelli na GameLake](/pl/gry/machiavelli/) możesz zagrać przeciwko Hopsowi, Shelly i Pipowi albo otworzyć **stół online** dla maksymalnie 4 znajomych: wyślij link z zaproszeniem, a Hops zajmie puste miejsca. W grze klikaj karty (w ręce lub na stole), potem naciśnij **Nowy układ** albo **+** przy układzie, a gdy stół jest poprawny, wybierz **Zakończ turę**. Przycisk **Naucz mnie** pokazuje następny ruch. Szczegóły znajdziesz w [zasadach](/pl/poradniki/zasady-machiavelli/)."
        }
      ]
    },
    {
      "heading": "Częste błędy",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Kończenie tury z układem, który jeszcze nie jest poprawny.",
            "Zagrywanie jokera, gdy wystarczyłaby zwykła karta.",
            "Zbyt długie czekanie z zagraniem kart, które pasują do stołu."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile kart rozdaje się w Machiavelli?",
      "Po 13 kart dla każdego gracza, z talii 108 kart (dwie talie i cztery jokery)."
    ],
    [
      "Kto zaczyna w Machiavelli?",
      "Gracze wykonują ruchy po kolei. W grze z Hopsem zaczynasz ty, a przy stołach online pierwszy gracz zmienia się w każdej grze."
    ],
    [
      "Czy mogę grać w Machiavelli online za darmo?",
      "Tak. W Machiavelli na GameLake zagrasz przeciwko Hopsowi albo przy stole online ze znajomymi."
    ],
    [
      "Ile osób może grać w Machiavelli?",
      "Od 2 do 4 graczy."
    ],
    [
      "Czy mogę przekładać karty między układami?",
      "Tak. Pod warunkiem że na koniec tury każdy układ jest poprawny, a ty dołożyłeś co najmniej jedną kartę z ręki."
    ]
  ],
  "related": [
    "machiavelli-rules",
    "machiavelli-strategy"
  ]
};

export default article;
