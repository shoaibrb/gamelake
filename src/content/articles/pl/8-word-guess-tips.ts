import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "zgadnij-8-slow-porady",
  "source": "8-word-guess-tips",
  "game": "wordquad",
  "title": "Zgadnij 8 słów: jak odgadnąć 8 słów w 13 próbach",
  "seoTitle": "Zgadnij 8 słów: porady, jak wygrać w 13 próbach | GameLake",
  "description": "Porady do gry w zgadywanie 8 słów: dlaczego trzy słowa na start działają, jak wybrać kolejną planszę, jak czytać łatki i jak oszczędzić próby na koniec.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Żeby odgadnąć 8 słów w 13 próbach, zacznij od trzech słów z najczęstszymi literami (na przykład DANIE, WZROK i PUSTY), a potem rozwiązuj jedną planszę na próbę.** Zostaje ci wtedy 10 prób na osiem plansz, więc zapas to tylko dwie. Zawsze bierz następną planszę z najmniejszą liczbą możliwych odpowiedzi i wpisuj tylko słowa, które naprawdę mogą być odpowiedzią na którejś planszy.",
  "sections": [
    {
      "heading": "Wyzwanie",
      "blocks": [
        {
          "type": "p",
          "text": "W trybie **8 słów** gry [Zgadnij 4 słowa](/pl/gry/zgadnij-4-slowa/) masz **13 prób na osiem plansz**. Każda próba trafia na wszystkie osiem plansz, które są jeszcze otwarte. Najbardziej znaną grą tego typu jest Octordle; kolory i zasady są takie same jak w grze na 4 słowa."
        }
      ]
    },
    {
      "heading": "1. Trzy słowa na start, bez powtórzeń",
      "blocks": [
        {
          "type": "p",
          "text": "Użyj trzech słów z piętnastoma różnymi częstymi literami, na przykład **DANIE, WZROK i PUSTY**. Przy ośmiu planszach każda próba rozpoznawcza jest osiem razy bardziej przydatna, a trzy słowa na start zwykle pokazują większość liter w każdym słowie."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "WIDOK",
            "guesses": [
              "DANIE",
              "WZROK",
              "PUSTY"
            ]
          },
          "alt": "Słowa na start na planszy WIDOK: D i I turkusowe z DANIE, W, O i K pomarańczowe z WZROK, PUSTY całe ciemne.",
          "caption": "Na planszy WIDOK trzy słowa na start trafiają W, O i K na miejsca 1, 4 i 5 i pokazują D oraz I gdzie indziej."
        }
      ]
    },
    {
      "heading": "2. Jedna plansza na próbę",
      "blocks": [
        {
          "type": "p",
          "text": "Po słowach na start masz 10 prób na osiem plansz. Staraj się **rozwiązywać planszę każdą próbą**: wybierz planszę, na której pasuje najmniej słów, i wpisz jedno z nich. Nawet jeśli nie trafisz, nowe kolory pomogą tej planszy i pozostałym."
        }
      ]
    },
    {
      "heading": "3. Korzystaj z łatek",
      "blocks": [
        {
          "type": "p",
          "text": "Na klawiaturze w trybie 8 słów każdy klawisz ma osiem małych łatek, po jednej na planszę, w dwóch rzędach po cztery. Zerknij na klawisz, zanim go użyjesz: litera ciemna na większości plansz warta jest wpisania tylko tam, gdzie jest pomarańczowa albo turkusowa."
        }
      ]
    },
    {
      "heading": "4. Trzymaj dwie zapasowe próby",
      "blocks": [
        {
          "type": "p",
          "text": "Staraj się dojść do ostatnich trzech plansz z co najmniej czterema próbami w zapasie. Jeśli na dwóch planszach zostały po dwa słowa, wpisz to, które może pomóc także na drugiej planszy."
        }
      ]
    },
    {
      "heading": "5. Niech Hops ci pokaże",
      "blocks": [
        {
          "type": "p",
          "text": "Utknąłeś? Kliknij **Naucz mnie**: Hops podświetli planszę najbliższą rozwiązania i zaproponuje słowo, które pasuje tam do wszystkich wskazówek."
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile prób masz na 8 słów?",
      "13 prób. Plansza zatrzymuje się, gdy tylko ją rozwiążesz."
    ],
    [
      "Jak dobrze zacząć przy 8 słowach?",
      "Trzema słowami z piętnastoma różnymi częstymi literami, na przykład DANIE, WZROK i PUSTY."
    ],
    [
      "Jak zdecydować, którą planszę rozwiązać następną?",
      "Wybierz tę, na której pasuje najmniej słów, zwykle tę z największą liczbą pomarańczowych pól."
    ],
    [
      "Czy 8 słów jest trudniejsze niż 4?",
      "Tak: 13 prób na osiem plansz daje około dwóch zapasowych prób, a 9 prób na cztery plansze około trzech."
    ],
    [
      "Czy jest łamigłówka dnia na 8 słów?",
      "Łamigłówka dnia to cztery słowa; 8 słów to tryb treningowy, w który możesz grać, ile chcesz."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "word-guess-quad-strategy"
  ]
};

export default article;
