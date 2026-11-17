import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-win-gomoku",
  "slug": "jak-wygrac-w-gomoku",
  "game": "gomoku",
  "title": "Jak wygrać w gomoku: trójki, czwórki i podwójne groźby",
  "seoTitle": "Jak wygrać w gomoku: strategia i porady | GameLake",
  "description": "Strategia gomoku, która wygrywa: zacznij od środka, odpowiadaj na każdą otwartą trójkę, wygrywaj otwartą czwórką i buduj czwórkę-trójkę.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Aby wygrać w gomoku, **graj blisko środka**, **od razu blokuj każdą otwartą trójkę** przeciwnika i atakuj groźbami, na które musi odpowiedzieć. **Otwartej czwórki** (cztery w rzędzie z wolnymi końcami) nie da się zatrzymać, a **podwójna groźba**, np. czwórka i otwarta trójka jednym kamieniem, wygrywa, bo przeciwnik zablokuje tylko jedną.",
  "sections": [
    {
      "heading": "1. Zacznij od środka i graj blisko",
      "blocks": [
        {
          "type": "p",
          "text": "Kamień na środku planszy może urosnąć do piątki w każdą stronę; kamień przy brzegu ma mniej linii. Stawiaj pierwsze kamienie blisko siebie i blisko środka, żeby każdy nowy kamień pomagał **dwóm lub więcej liniom** naraz."
        }
      ]
    },
    {
      "heading": "2. Poznaj kształty: otwarta trójka i otwarta czwórka",
      "blocks": [
        {
          "type": "p",
          "text": "**Otwarta trójka** to trzy twoje kamienie w rzędzie z **wolnymi oboma końcami**. Jeszcze jeden kamień robi z niej **otwartą czwórkę**, którą można dokończyć na dwa sposoby i której nie da się zablokować. Dlatego na otwartą trójkę przeciwnik musi odpowiedzieć od razu."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              "..XXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,1",
              "3,5"
            ]
          },
          "alt": "Trzy czarne kamienie w rzędzie z wolnymi oboma końcami; oba punkty na końcach są zakreślone na czerwono.",
          "caption": "Otwarta trójka. Białe muszą teraz zagrać na jednym z zakreślonych końców."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              ".XXXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,0",
              "3,5"
            ]
          },
          "alt": "Cztery czarne kamienie w rzędzie z wolnymi oboma końcami; oba końce są zakreślone na czerwono.",
          "caption": "Otwarta czwórka: dwa sposoby na piątkę, a białe zablokują tylko jeden. Czarne już wygrały."
        },
        {
          "type": "tip",
          "text": "**Zamknięta czwórka** (jeden koniec zablokowany) to nadal groźba: przeciwnik musi zablokować drugi koniec. Używaj zamkniętych czwórek, by zmusić go do postawienia kamienia tam, gdzie chcesz."
        }
      ]
    },
    {
      "heading": "3. Najpierw obrona: odpowiadaj na każdą otwartą trójkę",
      "blocks": [
        {
          "type": "p",
          "text": "Większość partii początkujących przegrywa się przez niezablokowaną otwartą trójkę. Zanim zaatakujesz, obejrzyj każdą linię kamieni przeciwnika. Jeśli ma otwartą trójkę, od razu zamknij jeden koniec; jeśli ma czwórkę, zablokuj piąty punkt. Możesz to zignorować tylko wtedy, gdy sam ułożysz piątkę albo czwórkę, na którą on musi odpowiedzieć pierwszy."
        },
        {
          "type": "ol",
          "items": [
            "Mogę ułożyć piątkę? Zrób to.",
            "Czy przeciwnik ułoży piątkę w następnym ruchu? Zablokuj.",
            "Mogę zrobić otwartą czwórkę? Zrób to: wygrywa.",
            "Czy przeciwnik ma otwartą trójkę? Zamknij jeden koniec, najlepiej ten, który pomaga też twoim liniom.",
            "Jeśli nie, buduj: zrób własną trójkę albo postaw kamień, który pomaga dwóm twoim liniom."
          ]
        }
      ]
    },
    {
      "heading": "4. Wygrywaj podwójną groźbą",
      "blocks": [
        {
          "type": "p",
          "text": "Najsilniejszy atak tworzy **dwie groźby jednym kamieniem**. Klasyka to **czwórka-trójka**: jeden kamień robi naraz czwórkę (którą trzeba zablokować) i otwartą trójkę. Przeciwnik blokuje czwórkę, a twoja trójka w następnym ruchu staje się otwartą czwórką."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              "...O...",
              "...X...",
              "...X...",
              "...X...",
              ".XX....",
              ".......",
              "......."
            ],
            "play": [
              "4,3"
            ]
          },
          "alt": "Czarne mają trzy kamienie w kolumnie (zablokowanej u góry czerwonym kamieniem) i dwa kamienie w rzędzie; punkt, w którym obie linie się spotykają, jest zakreślony na czerwono.",
          "caption": "Czarne stawiają na zakreślonym punkcie: czwórka w kolumnie i otwarta trójka w rzędzie naraz."
        },
        {
          "type": "p",
          "text": "Szukaj punktów, gdzie **krzyżują się dwie twoje linie**. Tak wygrywają mocni gracze: stawiają kamienie tak, by takich punktów było kilka, i grożą dalej, aż podwójna groźba stanie się nieunikniona."
        }
      ]
    },
    {
      "heading": "5. Ćwicz z Hops",
      "blocks": [
        {
          "type": "p",
          "text": "[Graj w gomoku](/pl/gry/gomoku/) z Hops: na poziomie **Łatwy** czasem nie widzi twoich trójek, na **Średni** blokuje każdą groźbę, którą widzi, a na **Trudny** szuka podwójnych gróźb kilka ruchów naprzód. Utknąłeś? Dotknij **Naucz mnie**, a Hops zakreśli dobry punkt i powie dlaczego."
        }
      ]
    }
  ],
  "faq": [
    [
      "Czy da się zawsze wygrać w gomoku?",
      "Na planszy 15×15 wolne gomoku jest udowodnioną wygraną pierwszego gracza przy idealnej grze (pokazał to komputerowo Victor Allis na początku lat 90.). Wygrywające ciągi są o wiele za długie, by je zapamiętać, więc w prawdziwych partiach wygrywa lepszy atakujący."
    ],
    [
      "Jaki jest najlepszy pierwszy ruch w gomoku?",
      "Punkt środkowy. Należy do największej liczby możliwych linii po pięć."
    ],
    [
      "Co to jest czwórka-trójka w gomoku?",
      "Ruch, który tworzy naraz czwórkę i otwartą trójkę. Czwórkę trzeba zablokować, a wtedy trójka staje się otwartą czwórką nie do zatrzymania."
    ],
    [
      "Jak zatrzymać otwartą trójkę?",
      "Postaw kamień na jednym z jej dwóch wolnych końców, najlepiej na tym, który pomaga też twoim kamieniom."
    ]
  ],
  "related": [
    "how-to-play-gomoku",
    "how-to-win-connect-4",
    "nine-mens-morris-strategy"
  ]
};

export default article;
