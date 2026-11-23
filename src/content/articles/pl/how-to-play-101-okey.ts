import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "jak-grac-w-101-okey",
  game: "okey101",
  title: "Jak grać w 101 Okey: zasady, otwarcie i punkty",
  seoTitle: "Jak grać w 101 Okey: zasady i punkty | GameLake",
  description: "Zasady 101 Okey: 106 kamieni i okey, dobieranie i odrzucanie, serie, grupy i pary, otwarcie 101 punktami, dokładanie na stół, kary i liczenie punktów.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "101 Okey to turecka gra w kamienie dla **czterech graczy** ze **106 kamieniami**. Każdy dostaje **21 kamieni** (zaczynający 22). W swoim ruchu **dobierasz**, wykładasz układy, jeśli możesz, i **odrzucasz jeden kamień**. **Otwierasz**, wykładając w jednym ruchu serie i grupy warte **co najmniej 101 punktów** albo **pięć par**; potem możesz dokładać do każdego układu na stole. Kto pierwszy wyłoży wszystko, wygrywa rozdanie, a grę wygrywa **najniższa suma**.",
  sections: [
    {
      heading: "Kamienie i okey",
      blocks: [
        {
          type: "p",
          text: "Gra się zwykłym kompletem do Okey: **106 kamieni**, od **1 do 13** w kolorach czerwonym, żółtym, niebieskim i czarnym, **po dwa**, i **dwa fałszywe jokery**. Jeden kamień odwraca się jako **wskaźnik**; następny w jego kolorze to **okey**, a oba egzemplarze są jokerami. Fałszywe jokery liczą się jak kamień okeya.",
        },
        {
          type: "ul",
          items: [
            "Zaczynający dostaje **22 kamienie**, reszta **21**; na środku zostaje około dwudziestu.",
            "Gra toczy się w prawo. Zaczynający wykłada (jeśli może) i odrzuca bez dobierania.",
            "[Zagraj w 101 Okey](/pl/gry/101-okey/) za darmo online, solo albo w parach.",
          ],
        },
      ],
    },
    {
      heading: "Jeden ruch",
      blocks: [
        {
          type: "p",
          text: "Każdy ruch to trzy kroki: dobierz kamień, wyłóż układy, jeśli chcesz i możesz, i odrzuć kamień graczowi po prawej.",
        },
        {
          type: "ul",
          items: [
            "**Dobierz** ze środka albo weź kamień, który właśnie odrzucił gracz po lewej, ale tylko jeśli **wyłożysz go w tym ruchu**.",
            "**Wyłóż** układy albo dokładaj na stół (po otwarciu).",
            "**Odrzuć** kamień. Każdy ruch kończy się odrzuceniem.",
          ],
        },
      ],
    },
    {
      heading: "Serie, grupy i pary",
      blocks: [
        {
          type: "ul",
          items: [
            "**Seria** to co najmniej trzy kolejne kamienie jednego koloru, np. czerwone 4-5-6-7. **Jedynka jest tylko na dole**: 12-13-1 się nie liczy.",
            "**Grupa** to trzy lub cztery kamienie tej samej liczby w różnych kolorach.",
            "**Para** to dwa identyczne kamienie; liczą się tylko przy otwarciu parami.",
            "Joker może zająć dowolne miejsce w serii lub grupie.",
          ],
        },
      ],
    },
    {
      heading: "Otwarcie 101 punktami",
      blocks: [
        {
          type: "p",
          text: "Zanim dotkniesz stołu, musisz **otworzyć**: w jednym ruchu wyłóż serie i grupy, których liczby dają razem **101 lub więcej** (joker liczy się jak zastępowany kamień), albo **pięć par**, i wtedy grasz parami do końca rozdania.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Seria · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Grupa · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Seria · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "Otwarcie z trzech układów: czerwone 10-11-12-13 (46 punktów), grupa dwunastek czarnej, niebieskiej i żółtej (36) oraz niebieska 7, okey i niebieska 9, gdzie okey zastępuje niebieską 8 (24). Razem 106 punktów.",
          caption: "Trzy układy warte razem 106: wystarczy do otwarcia. Okey (tu żółta 13) zastępuje niebieską 8.",
        },
        {
          type: "ul",
          items: [
            "Punkty to liczby na kamieniach: grupa trzynastek to 39, seria 1-2-3 tylko 6.",
            "Jeśli w jednym ruchu wyłożysz **wszystko poza jednym kamieniem**, możesz otworzyć poniżej 101. Taki koniec (elden) liczy się podwójnie.",
            "W grze dotknij kamieni i Wyłóż, by trafiły na tackę; Otwórz naciśnij, gdy pokaże 101.",
          ],
        },
      ],
    },
    {
      heading: "Po otwarciu",
      blocks: [
        {
          type: "ul",
          items: [
            "W kolejnych ruchach wykładaj nowe układy swojego rodzaju.",
            "**Dokładaj** kamienie do każdej serii i grupy na stole, swojej lub cudzej.",
            "Do par nikt nie dokłada, a joker na stole zostaje na miejscu.",
            "Zostaw kamień do odrzucenia: kończysz, wykładając wszystko poza jednym i odrzucając ostatni.",
          ],
        },
      ],
    },
    {
      heading: "Kary i punkty",
      blocks: [
        {
          type: "p",
          text: "Liczy się jak w golfie: **mniej znaczy lepiej**. Każde rozdanie dodaje się do sumy, a wygrywa najniższa.",
        },
        {
          type: "ul",
          items: [
            "Zwycięzca rozdania zapisuje **−101**.",
            "Pozostali zapisują **liczby kamieni, które im zostały**; joker w ręce to **101**. Kto **nie otworzył**, zapisuje **202**.",
            "Koniec przez odrzucenie **okeya** albo po otwarciu **parami** podwaja wszystko (oba naraz: razy cztery).",
            "**Elden** (wszystko w jednym ruchu): −202 dla zwycięzcy, 404 dla reszty.",
            "**Kara 101**: odrzucenie jokera albo kamienia pasującego do układu na stole.",
            "Gdy skończy się środek, nikt nie wygrywa: każdy liczy, co ma, 202, jeśli nie otworzył.",
          ],
        },
      ],
    },
    {
      heading: "W parach (eşli)",
      blocks: [
        {
          type: "p",
          text: "W parach drużynę tworzą siedzący naprzeciw siebie: ty i Pip przeciw Hopsowi i Shelly. Każdy liczy punkty jak zwykle, partner zwycięzcy zapisuje w tym rozdaniu **0**, a wygrywa drużyna z niższą sumą.",
        },
      ],
    },
    {
      heading: "Wskazówki",
      blocks: [
        {
          type: "ul",
          items: [
            "**Policz przed otwarciem**: ułóż stojak w układy i zsumuj.",
            "**Wysokie kamienie szybciej otwierają**, ale najwięcej kosztują, gdy zostaną.",
            "**Zachowaj okeya** na otwarcie i nigdy go nie odrzucaj: to 101 punktów.",
            "**Spójrz na stół przed odrzuceniem**: pasujący kamień to prezent za 101.",
            "**Pary to ryzyko**: szybko otwierają, ale to, co zostanie, liczy się podwójnie.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["Ile kamieni dostaje się w 101 Okey?", "Po 21, a zaczynający 22: wykłada, jeśli może, i odrzuca bez dobierania."],
    ["Czy można otworzyć poniżej 101 punktów?", "Tylko gdy w tym samym ruchu wyłożysz wszystko poza jednym kamieniem i skończysz (elden). Inaczej trzeba 101 punktów albo pięciu par."],
    ["Czy mogę wziąć kamień odrzucony przez sąsiada?", "Tak, ten, który właśnie odrzucił gracz po lewej, ale tylko jeśli wyłożysz go na stół w tym samym ruchu."],
    ["Czy 101 to to samo co Okey?", "Nie. W zwykłym Okey kończysz z 14 ułożonymi kamieniami na stojaku, nic nie wykładając. W 101 otwierasz na stole, dokładasz do układów i liczysz to, co zostało."],
  ],
};

export default article;
