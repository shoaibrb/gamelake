import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "kulki-zasady-gry",
  game: "colorlines",
  title: "Kulki – zasady gry, punkty i porady",
  seoTitle: "Kulki – zasady gry i porady | GameLake",
  description: "Zasady gry w kulki (Color Lines): przesuwanie kulek wolną drogą, układanie pięciu w jednym kolorze, trzy nowe kulki, punktacja i wyzwanie na 75 ruchów.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "W kulkach w każdym ruchu przesuwasz **jedną kulkę** na dowolne wolne pole, do którego dotrze po **pustych polach** (w górę, w dół, w lewo lub w prawo). Ułóż **pięć lub więcej kulek jednego koloru** w wierszu, kolumnie lub po przekątnej, a **znikną i dadzą punkty**. Ruch, który nic nie usuwa, wpuszcza **trzy nowe kulki**, a gra kończy się, gdy plansza 9 × 9 jest **pełna**.",
  sections: [
    {
      "heading": "Plansza i kulki",
      "blocks": [
        {
          "type": "p",
          "text": "Gra toczy się na planszy 9 × 9 pól, na której leży kilka szklanych kulek. Trzy kolejne czekają w rzędzie Następne trzy: zawsze widzisz, jakie kolory wejdą po twoim ruchu. Łatwy ma pięć kolorów, Normalny sześć, a Trudny siedem; im mniej kolorów, tym łatwiej skończyć linię."
        },
        {
          "type": "ul",
          "items": [
            "Dotknij kulki, by ją podnieść, a potem pustego pola. Kulka potoczy się tam najkrótszą drogą.",
            "Ruszy się tylko wtedy, gdy oba pola łączy **droga z pustych pól**. Kulki nigdy nie przeskakują innych i nie chodzą na skos.",
            "[Zagraj w kulki](/pl/gry/kulki/) za darmo, bez pobierania."
          ]
        }
      ]
    },
    {
      "heading": "Układanie linii i punkty",
      "blocks": [
        {
          "type": "p",
          "text": "Pięć lub więcej kulek jednego koloru w prostej linii znika naraz: poziomo, pionowo albo po jednej z dwóch przekątnych. Ruch, który układa linię, nie wpuszcza nowych kulek, więc dobra seria linii trzyma planszę wolną."
        },
        {
          "type": "ul",
          "items": [
            "Pięć kulek: **10 punktów**. Sześć: 12. Siedem: 16. Osiem: 22. Dziewięć: 30.",
            "**Krzyżyk** (dwie linie przez tę samą kulkę) zdejmuje wszystkie kulki obu linii i liczy się jako jeden duży ruch.",
            "Jeśli nowe kulki spadną tak, że utworzą linię pięciu, ona też znika i liczy się dla ciebie."
          ]
        }
      ]
    },
    {
      "heading": "Porady",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Trzymaj środek wolny.** Kulka w środku dojdzie prawie wszędzie; kulki stłoczone w rogach utkną.",
            "**Buduj kilka linii naraz.** Dwie, trzy linie, którym brakuje jednej lub dwóch kulek, dają nowym kulkom dobrą szansę, że pomogą.",
            "**Patrz na Następne trzy.** Jeśli nadchodzi kolor, który zbierasz, zostaw mu miejsce przy linii.",
            "**Nie zamykaj sobie dróg.** Przed ruchem sprawdź, czy kulki potrzebne później wciąż mogą wyjść.",
            "**Zapytaj Hopsa.** Dotknij jego twarzy, by zobaczyć dobry ruch (gra liczy się wtedy jako trening i nie trafia do rankingów)."
          ]
        }
      ]
    },
    {
      "heading": "Plansza dnia i wyzwanie",
      "blocks": [
        {
          "type": "p",
          "text": "Plansza dnia jest codziennie taka sama dla wszystkich, na poziomie Normalnym, i masz jedną próbę. W wyzwaniu ty i znajomy dostajecie to samo ziarno, więc te same kulki trafiają na te same pola. Każdy gra 75 ruchów, wygrywa wyższy wynik. Wyślij link albo użyj szybkiej gry."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["Czy kulka może iść na skos?", "Nie. Kulka przechodzi po pustych polach w górę, w dół, w lewo lub w prawo. Znikające linie mogą za to być ukośne."], ["Czy nowe kulki są układane tak, żeby utrudnić grę?", "Nie. Spadają losowo na puste pola według ziarna gry. Nigdy nie patrzą, jak grasz."], ["Czy kulki są za darmo?", "Tak. Gra jest darmowa na telefonie i komputerze, bez konta i bez pobierania."], ["Jaki wynik jest dobry?", "Na poziomie Normalnym kilkaset punktów to dobra gra; przekrocz 700, by zdobyć trzy gwiazdki. Łatwy i Trudny mają własne progi."]],
};

export default article;
