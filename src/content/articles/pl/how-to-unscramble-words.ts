import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-unscramble-words",
  slug: "jak-rozwiazywac-anagramy",
  game: "scramble",
  title: "Jak rozwiązywać anagramy: 9 trików, które działają",
  seoTitle: "Jak rozwiązywać anagramy: 9 prostych trików | GameLake",
  description:
    "Jak rozwiązywać anagramy w głowie: zacznij od pierwszej litery, szukaj typowych par liter i końcówek, rozdziel samogłoski od spółgłosek.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby rozwiązać anagram, **najpierw poszukaj typowych grup liter**: par takich jak SZ, CZ, RZ i CH oraz końcówek jak -ANIE, -OWY, -NIK i -OŚĆ. Odłóż je na bok, a potem układaj resztę liter wokół nich, **zaczynając od prawdopodobnej pierwszej litery**. Pomaga też rozdzielenie samogłosek od spółgłosek, podpowiedź lub temat oraz **zapisanie liter w nowej kolejności** (albo w kółku), bo wtedy słowo samo wyskakuje.",
  sections: [
    {
      heading: "1. Wyłap końcówki",
      blocks: [
        {
          type: "p",
          text: "Większość długich polskich słów kończy się na kilka typowych sposobów. Jeśli widzisz litery na **-ANIE, -ENIE, -OWY, -NIK, -OŚĆ, -ARZ albo -CJA**, odłóż je na bok jako jeden klocek. To, co zostanie, jest o wiele krótszą łamigłówką.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "ZYNECITA", highlight: [2, 3, 5], slots: "_____NIE" },
          alt: "Pomieszane litery Z Y N E C I T A na kremowych kafelkach, z N, E i I podświetlonymi na żółto. Pod spodem rząd odpowiedzi kończy się na N I E, a przed nim jest pięć pustych miejsc.",
          caption: "N, I i E tworzą końcówkę -NIE. Zostają Z, Y, C, T i A: CZYTA + NIE = CZYTANIE.",
        },
      ],
    },
    {
      heading: "2. Szukaj liter, które chodzą parami",
      blocks: [
        {
          type: "p",
          text: "Niektóre litery prawie zawsze występują razem. Gdy je zauważysz, łamigłówka znowu się kurczy:",
        },
        {
          type: "table",
          head: ["Szukaj", "Przykłady"],
          rows: [
            ["SZ, CZ, RZ, DZ, CH", "SZKOŁA, CZAPKA, RZEKA, DZIEŃ, CHMURA"],
            ["DŻ, DŹ (i DZ)", "DŻEM, DŹWIĘK, DZIECKO"],
            ["Samogłoski nosowe Ą, Ę", "WĄŻ, RĘKA, ZĄB"],
            ["Podwójne litery (rzadkie, głównie w słowach obcych)", "WANNA, KASSA, TUNEL"],
            ["Grupy spółgłosek na początku: ST, SP, TR, PR, WR", "STÓŁ, SPACER, TRAWA, PRĄD, WRÓBEL"],
          ],
          caption: "Typowe grupy liter w polskich słowach.",
        },
      ],
    },
    {
      heading: "3. Zgadnij pierwszą literę",
      blocks: [
        {
          type: "p",
          text: "Słowo jest o wiele łatwiej zobaczyć, gdy pierwsza litera jest ustalona. Przymierzaj po kolei każdą spółgłoskę na początek i powiedz głośno początek słowa: „S… ST… STR…”. Litery takie jak Ź, Ć i Ń rzadko zaczynają słowa, a litera Ę nigdy.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "ZOBZAR", slots: "B_____", highlight: [2] },
          alt: "Pomieszane litery Z O B Z A R, z literą B podświetloną na żółto. Pod spodem rząd odpowiedzi zaczyna się od B i ma pięć pustych miejsc.",
          caption: "Spróbuj najpierw B: BRZ to typowy początek polskiego słowa. BRZ + O + Z + A = BRZOZA.",
        },
      ],
    },
    {
      heading: "4. Rozdziel samogłoski i spółgłoski",
      blocks: [
        {
          type: "p",
          text: "Wypisz samogłoski (A, Ą, E, Ę, I, O, Ó, U, Y) w jednym wierszu, a spółgłoski w drugim. W polskich słowach często występują na przemian, więc układ spółgłoska-samogłoska-spółgłoska-samogłoska to dobra pierwsza próba. Jeśli samogłosek jest tylko jedna lub dwie, słowo pewnie ma zbitki spółgłosek, jak STRZ, WSZ czy CHRZ.",
        },
      ],
    },
    {
      heading: "5. Skorzystaj z podpowiedzi lub tematu",
      blocks: [
        {
          type: "p",
          text: "Temat to najmocniejsza wskazówka, jaką dostajesz. Jeśli tematem są **Owoce**, wymień w myślach kilka owoców i sprawdź je z literami: ŚLIWKA, MALINA, WIŚNIA… Większość łamigłówek, w tym [Anagramy w GameLake](/pl/gry/anagramy/), podaje temat właśnie po to.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Owoce", tiles: "NIWAŚ", slots: "WIŚNA", solved: true },
          alt: "Temat Owoce nad pomieszanymi literami N I W A Ś. Pod spodem odpowiedź WIŚNA na zielonych kafelkach.",
          caption: "Z tematem Owoce zestaw NIWAŚ rozwiązuje się szybko: WIŚNA.",
        },
      ],
    },
    {
      heading: "6. Zapisz litery w nowej kolejności",
      blocks: [
        {
          type: "p",
          text: "Mózg utyka na kolejności, którą widzi jako pierwszą. Zapisz litery jeszcze raz, **w kółku**, w kolejności alfabetycznej albo od tyłu. W grze online naciśnij **Tasuj**. Nowy układ często sprawia, że słowo od razu wyskakuje.",
        },
      ],
    },
    {
      heading: "7. Policz litery",
      blocks: [
        {
          type: "p",
          text: "Jeśli znalazłeś słowo, ale została ci jakaś litera, to nie jest odpowiedź. Policz, ile masz których liter, zwłaszcza powtarzających się: KOŁO potrzebuje dwóch O, a MAMA dwóch M i dwóch A.",
        },
      ],
    },
    {
      heading: "8. Szukaj krótszych słów w środku",
      blocks: [
        {
          type: "p",
          text: "Długie słowa często składają się z krótkich. Wypatruj małych słów ukrytych w literach, jak DOM, LAS, KOT czy ROK. Słowa złożone są częste w tematycznych łamigłówkach, np. PARASOL w PARA i SOL albo WODOSPAD w WODO i SPAD.",
        },
      ],
    },
    {
      heading: "9. Ćwicz po trochu codziennie",
      blocks: [
        {
          type: "p",
          text: "Rozwiązywanie anagramów idzie szybciej z wprawą, bo zaczynasz rozpoznawać wzory liter bez zastanowienia. Najłatwiejszy nawyk to codzienna łamigłówka: w [Anagramach na GameLake](/pl/gry/anagramy/) każdego dnia czeka nowy temat dla wszystkich. Na sezonowy trening wypróbuj nasze anagramy [świąteczne](/pl/poradniki/swiateczne-anagramy-z-odpowiedziami/), [na Dzień Dziękczynienia](/guides/thanksgiving-word-scramble/) i [na Halloween](/guides/halloween-word-scramble/), razem z odpowiedziami.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak najszybciej rozwiązać anagram?",
      "Wyłap typowe końcówki, jak -ANIE i -NIK, zauważ pary liter, jak SZ i CZ, a potem spróbuj prawdopodobnej pierwszej litery. Temat albo podpowiedź szybko zawężają wybór.",
    ],
    [
      "Czy z pomieszanych liter da się ułożyć więcej niż jedno słowo?",
      "Często tak: na przykład KOT i TOK, albo RAK i KAR. W Anagramach na GameLake zaliczane jest każde prawdziwe słowo z listy, które używa dokładnie tych samych liter.",
    ],
    [
      "Czy rozwiązywanie anagramów jest dobre dla mózgu?",
      "To dobry trening ortografii, słownictwa i wyłapywania wzorów, a wiele osób traktuje łamigłówki słowne jako krótką, codzienną gimnastykę umysłu.",
    ],
    [
      "Jakie litery najczęściej zaczynają polskie słowa?",
      "Najwięcej polskich słów zaczyna się na P, S i W. Litery takie jak Ć, Ń czy Ź rzadko stoją na początku, a Ę i Ą prawie nigdy.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
