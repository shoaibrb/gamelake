import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "zasady-machiavelli",
  "source": "machiavelli-rules",
  "game": "machiavelli",
  "title": "Zasady Machiavelli: układy, przebudowa stołu i wygrana",
  "seoTitle": "Zasady Machiavelli: jak działa ta gra karciana | GameLake",
  "description": "Zasady Machiavelli (włoski remik): 108 kart, po 13 na gracza, wspólne układy do przebudowy, jokery, dobieranie i wygrana.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**Machiavelli to włoski remik dla 2–4 graczy, rozgrywany dwiema taliami i czterema jokerami (108 kart), w którym wszystkie układy leżą na jednym wspólnym stole.** Każdy dostaje 13 kart. W swojej turze możesz rozebrać stół i ułożyć go od nowa, jak chcesz, o ile **na koniec każdy układ jest poprawny, a ty dołożysz co najmniej jedną kartę z ręki**. Jeśli nie możesz zagrać, dobierasz jedną kartę. **Wygrywa ten, kto pierwszy pozbędzie się wszystkich kart z ręki.**",
  "sections": [
    {
      "heading": "Karty i rozdanie",
      "blocks": [
        {
          "type": "p",
          "text": "Użyj dwóch talii po 52 karty i czterech jokerów (**108 kart**). Rozdaj **po 13 kart każdemu graczowi**; reszta tworzy stos do dobierania. Stół na początku jest pusty. Nie ma punktów ani wymaganego otwarcia: Machiavelli to jeden wyścig o to, kto pierwszy opróżni rękę."
        }
      ]
    },
    {
      "heading": "Poprawne układy",
      "blocks": [
        {
          "type": "p",
          "text": "Układ składa się z co najmniej 3 kart. **Grupa** to 3 lub 4 karty tej samej wartości w różnych kolorach; **sekwens** to 3 lub więcej kolejnych kart w tym samym kolorze."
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
          "alt": "Trzy siódemki w różnych kolorach: grupa.",
          "caption": "Grupa: ta sama wartość, różne kolory."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "5♦",
                  "6♦",
                  "7♦",
                  "8♦"
                ]
              }
            ]
          },
          "alt": "Od piątki do ósemki karo: sekwens.",
          "caption": "Sekwens: kolejne karty jednego koloru."
        },
        {
          "type": "p",
          "text": "As może być **niski lub wysoki, ale nigdy jednocześnie**: A-2-3 i Q-K-A są poprawne, K-A-2 nie jest. W układzie może być **tylko jeden joker**."
        }
      ]
    },
    {
      "heading": "Tura gracza",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Przebuduj** stół, jeśli chcesz: dziel sekwensy, łącz układy, przekładaj karty między układami, wyjmij jokera, kładąc na jego miejsce prawdziwą kartę.",
            "**Dołóż** do stołu co najmniej jedną kartę z ręki, w nowym układzie lub w już istniejącym.",
            "**Sprawdź**: każdy układ na stole musi być poprawny i żadna karta ze stołu nie może zniknąć. Potem tura przechodzi dalej.",
            "Jeśli nie możesz albo nie chcesz zagrywać, **dobierz jedną kartę** i twoja tura się kończy."
          ]
        }
      ]
    },
    {
      "heading": "Co możesz zrobić ze stołem",
      "blocks": [
        {
          "type": "p",
          "text": "Ponieważ stół jest wspólny, możesz uwolnić karty, które wyłożyli inni. Sekwens siedmiu kart można podzielić na dwa sekwensy po trzy karty, a środkowa karta zostaje do twojej własnej grupy."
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
          "alt": "Sekwens siedmiu trefli od trójki do dziewiątki.",
          "caption": "Siedem w rzędzie: przetnij go na dwa, a 6♣ będzie wolna do innego układu."
        },
        {
          "type": "ul",
          "items": [
            "Weź skrajną kartę z sekwensu o długości co najmniej 4 albo kartę z czteroelementowej grupy i użyj jej w nowym układzie.",
            "Przetnij sekwens o długości 7 lub więcej na dwie części, żeby wziąć środkową kartę.",
            "Zamień jokera na kartę, którą zastępuje, a jokera wykorzystaj gdzie indziej."
          ]
        }
      ]
    },
    {
      "heading": "Wygrana i zablokowana gra",
      "blocks": [
        {
          "type": "p",
          "text": "**Wygrywa pierwszy gracz z pustą ręką.** Jeśli stos się skończy i przez całą rundę nikt nie może zagrać, gra się kończy, a wygrywa gracz z **najmniejszą liczbą punktów w ręce** (as 11, dziesiątki i figury po 10, joker 25, pozostałe karty według wartości). Remis przy równej liczbie punktów."
        },
        {
          "type": "p",
          "text": "Wypróbuj to w [Machiavelli przeciwko Hopsowi](/pl/gry/machiavelli/) i naciśnij **Naucz mnie**, albo przeczytaj [jak grać w Machiavelli](/pl/poradniki/jak-grac-w-machiavelli/) oraz [poradnik ze strategią](/pl/poradniki/jak-wygrac-w-machiavelli/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile kart jest w Machiavelli?",
      "108: dwie standardowe talie plus cztery jokery. Każdy gracz dostaje 13 kart."
    ],
    [
      "Czy można zabierać karty z układów leżących na stole?",
      "Tak. Możesz przebudować cały stół, o ile na koniec tury każdy układ jest poprawny, a ty dołożysz co najmniej jedną kartę z ręki."
    ],
    [
      "Co się dzieje, gdy nie możesz zagrać?",
      "Dobierasz jedną kartę ze stosu i twoja tura się kończy."
    ],
    [
      "Jak wygrać w Machiavelli?",
      "Wygrywa pierwszy gracz, który opróżni rękę. Jeśli nikt nie może zagrać, a stos jest pusty, wygrywa ten, kto ma najmniej punktów w ręce."
    ],
    [
      "Ile jokerów może mieć układ?",
      "Tylko jednego. Możesz go zastąpić prawdziwą kartą, a jokera użyć gdzie indziej."
    ]
  ],
  "related": [
    "how-to-play-machiavelli",
    "machiavelli-strategy"
  ]
};

export default article;
