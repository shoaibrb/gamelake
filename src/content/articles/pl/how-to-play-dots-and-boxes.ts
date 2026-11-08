import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dots-and-boxes",
  slug: "jak-grac-w-kropki-i-kreski",
  game: "dotsandboxes",
  title: "Jak grać w Kropki i kreski: zasady dla początkujących",
  seoTitle: "Jak grać w Kropki i kreski: zasady i wskazówki | GameLake",
  description: "Zasady gry w Kropki i kreski prostymi słowami: rysowanie kresek, zdobywanie kwadratów, dodatkowy ruch, wygrana i rozmiary planszy na kartce.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W Kropki i kreski gracze na zmianę **rysują jedną kreskę między dwiema sąsiednimi kropkami**, w poziomie lub w pionie. **Kto narysuje czwarty bok kwadracika, zdobywa go i rysuje jeszcze raz.** Gdy wszystkie kwadraciki są zajęte, **wygrywa osoba z największą liczbą kwadracików**. Złota zasada dla początkujących: **nigdy nie rysuj trzeciego boku kwadracika**, bo następny gracz po prostu go zabierze.",
  sections: [
    {
      heading: "Czego potrzebujesz",
      blocks: [
        {
          type: "p",
          text: "Kartki i dwóch długopisów w różnych kolorach albo [gry w Kropki i kreski online](/pl/gry/kropki-i-kreski/). Narysuj siatkę kropek: **4 × 4 kropki** daje szybką grę z 9 kwadracikami, **6 × 6 kropek** to klasyczna partia z 25. Najczęściej gra się we dwoje, ale mogą grać też 3 lub 4 osoby.",
        },
      ],
    },
    {
      heading: "Zasady gry",
      blocks: [
        {
          type: "ol",
          items: [
            "Ustalcie, kto zaczyna.",
            "W swoim ruchu narysuj **jedną prostą kreskę** łączącą dwie sąsiednie kropki, w poziomie lub w pionie (nigdy po skosie).",
            "Jeśli twoja kreska **domyka kwadracik** (czwarty bok), wpisz w nim swoją inicjał albo zamaluj go, i **zagraj jeszcze raz**. Jedną kreską możesz domknąć dwa kwadraciki naraz i wtedy dostajesz oba.",
            "Jeśli kreska nie domyka kwadracika, twój ruch się kończy.",
            "Gdy wszystkie kwadraciki są zajęte, policz je. **Wygrywa ten, kto ma ich najwięcej**; przy remisie jest remis.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 3, h: ["-..", "-.-", "...", "..-"], v: ["|g..", "...|", "|..."] },
          alt: "Plansza 3 na 3 kwadraciki. W lewym górnym kwadraciku narysowane są górny, lewy i dolny bok, a prawy bok jest zaznaczony na limonkowo jako kreska do narysowania. Na planszy jest też kilka innych kresek.",
          caption: "Lewy górny kwadracik ma już trzy boki. Narysuj czwarty (limonkowy), żeby go zdobyć, i graj dalej.",
        },
      ],
    },
    {
      heading: "Pierwsze wskazówki",
      blocks: [
        {
          type: "ul",
          items: [
            "**Nie rysuj trzeciego boku kwadracika.** To prezent: przeciwnik go domknie i zagra jeszcze raz.",
            "**Na początku rysuj kreski, które nie tworzą kwadracika z trzema bokami.** To bezpieczne ruchy, graj je, dopóki są.",
            "**Pod koniec każda kreska coś oddaje.** Wtedy oddawaj **najmniejszą** możliwą grupę kwadracików.",
            "**Uważaj na łańcuchy:** rzędy kwadracików, w których zabranie jednego pozwala zabrać następny. Kto panuje nad długimi łańcuchami, zwykle wygrywa.",
          ],
        },
        {
          type: "p",
          text: "Łańcuchy, podwójny krzyż i zasadę długiego łańcucha wyjaśniamy w poradniku [jak wygrać w Kropki i kreski](/guides/how-to-win-dots-and-boxes/).",
        },
        {
          type: "tip",
          text: "W [grze Kropki i kreski na GameLake](/pl/gry/kropki-i-kreski/) wybierzesz planszę 3×3, 5×5 lub 7×7, zagrasz z Hopsem na trzech poziomach albo ze znajomymi online, a przyciskiem Naucz mnie zobaczysz dobry ruch razem z uzasadnieniem.",
        },
      ],
    },
  ],
  faq: [
    ["Jak grać w Kropki i kreski?", "Gracze na zmianę rysują kreskę między dwiema sąsiednimi kropkami. Domknięcie czwartego boku kwadracika oznacza jego zdobycie i dodatkowy ruch. Gdy wszystkie kwadraciki są zajęte, wygrywa osoba, która ma ich najwięcej."],
    ["Czy po zdobyciu kwadracika gram jeszcze raz?", "Tak. Za każdym razem, gdy twoja kreska domyka kwadracik, musisz narysować kolejną. Dzięki temu jedna osoba może zabrać cały łańcuch kwadracików pod rząd."],
    ["Czy w Kropkach i kreskach można rysować kreski po skosie?", "Nie. Kreski łączą tylko sąsiednie kropki, w poziomie lub w pionie."],
    ["Ile kropek powinna mieć plansza do Kropek i kresek?", "Na szybką grę: 4 × 4 kropki (9 kwadracików). Na klasyczną: 6 × 6 kropek (25 kwadracików). Większe plansze to dłuższe i bardziej strategiczne partie."],
    ["Kto zaczyna w Kropki i kreski?", "Każdy może zacząć; w kolejnych partiach zaczynajcie na zmianę. Na większości plansz druga osoba nie ma dużej wady."],
    ["Jak jeszcze nazywa się gra w Kropki i kreski?", "Znana jest też jako Kwadraty, Pola, Zagroda, Świnki w zagrodzie albo gra w kropki. Po hiszpańsku to często Timbiriche, po francusku Pipopipette, a po niemiecku Käsekästchen."],
  ],
  related: ["how-to-win-dots-and-boxes", "how-to-win-tic-tac-toe", "how-to-play-nine-mens-morris"],
};

export default article;
