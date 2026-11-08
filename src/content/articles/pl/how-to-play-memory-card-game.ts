import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-memory-card-game",
  slug: "jak-grac-w-memory",
  game: "memory",
  title: "Jak grać w memory: zasady gry w pary krok po kroku",
  seoTitle: "Jak grać w memory: zasady gry w pary | GameLake",
  description: "Zasady memory prostymi słowami: jak rozłożyć karty, odkrywać po dwie, zbierać pary, grać solo lub ze znajomymi i jak wygrać.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby zagrać w memory, **rozłóż wszystkie karty obrazkiem do dołu** w rzędach. W swojej turze **odkryj dwie karty**. Jeśli **tworzą parę, zabierasz ją i grasz dalej**; jeśli nie, odwracasz je z powrotem i ruch przechodzi do następnego gracza. **Pamiętaj, gdzie leżał każdy obrazek.** Gdy wszystkie pary są znalezione, **wygrywa osoba z największą liczbą par**, a grając samemu, spróbuj skończyć w jak najmniejszej liczbie ruchów.",
  sections: [
    {
      heading: "Czego potrzebujesz",
      blocks: [
        {
          type: "p",
          text: "Potrzebny jest komplet kart z obrazkami w parach (albo talia zwykłych kart, w której dobierasz karty o tej samej wartości i kolorze) oraz płaski stół. Małe dzieci dobrze radzą sobie z **6 do 10 parami**, dorośli mogą zagrać na 18 parach albo więcej. W tę grę mówi się też **Pexeso**, a po angielsku Memory lub Concentration. [Zagraj w Memory online](/pl/gry/memory/), a karty same się potasują i rozłożą.",
        },
      ],
    },
    {
      heading: "Zasady gry",
      blocks: [
        {
          type: "ol",
          items: [
            "Potasuj karty i rozłóż je **obrazkiem do dołu** w rzędach.",
            "Zaczyna najmłodszy gracz (to popularna zasada domowa).",
            "Odkryj **dowolne dwie karty**, jedną po drugiej, tak żeby wszyscy je widzieli.",
            "**Para?** Zabierz ją i **odkryj kolejne dwie karty**.",
            "**Brak pary?** Odwróć obie karty z powrotem na te same miejsca. Twoja tura się kończy.",
            "Graj, aż znajdziecie wszystkie pary. **Wygrywa ten, kto ma najwięcej par.**",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "memory", cells: [["?", "17", "?", "-"], ["0", "?", "?", "-"], ["?", "?", "17", "?"]], ring: ["0,1", "2,2"] },
          alt: "Plansza memory z 12 miejscami. Dwie karty z sową są odkryte i obwiedzione limonkową ramką jako para, karta z biedronką jest odkryta, dwa miejsca są puste po zabranej parze, a pozostałe karty leżą obrazkiem do dołu.",
          caption: "Dwie sowy: para. Zabierz je i odkryj kolejne dwie karty. Bliźniaczka biedronki wciąż się ukrywa.",
        },
      ],
    },
    {
      heading: "Gra w pojedynkę",
      blocks: [
        {
          type: "p",
          text: "Memory solo to świetny trening dla mózgu. Licz swoje **ruchy** (po dwie karty każdy) i próbuj pobić własny rekord. Przy 12 parach wynik poniżej 20 ruchów jest bardzo dobry. Szybciej niż liczba par się nie da, a to udaje się tylko przy ogromnym szczęściu.",
        },
      ],
    },
    {
      heading: "Proste warianty",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dla małych dzieci:** graj na 6 parach, zrób treningową rundę z odkrytymi kartami albo pozwól, żeby odkryta karta leżała chwilę dłużej.",
            "**Dla dorosłych:** użyj 18 par albo więcej, albo dobieraj zwykłe karty tylko według wartości.",
            "**Drużyny:** dwie drużyny grają na zmianę, a pamiętać może każdy z drużyny.",
            "**Codzienne wyzwanie:** w GameLake plansza dnia jest taka sama dla wszystkich, więc możesz porównać liczbę ruchów ze znajomymi.",
          ],
        },
        {
          type: "tip",
          text: "W [Memory GameLake](/pl/gry/memory/) wybierzesz od 6 do 18 par, zagrasz solo o gwiazdki, zmierzysz się z Hopsem albo zagrasz ze znajomymi online. Chcesz grać lepiej? Przeczytaj nasze [wskazówki do memory](/guides/memory-game-tips/).",
        },
      ],
    },
  ],
  faq: [
    ["Jak grać w memory?", "Rozłóż wszystkie karty obrazkiem do dołu. Na zmianę odkrywajcie po dwie karty. Jeśli tworzą parę, zabierasz je i grasz dalej; jeśli nie, odwracasz je z powrotem. Gdy wszystkie pary są znalezione, wygrywa osoba z największą liczbą par."],
    ["Czy w memory po znalezieniu pary jest kolejny ruch?", "Tak, w większości zasad za znalezioną parę dostajesz kolejny ruch. Dlatego opłaca się zapamiętywać karty od początku."],
    ["Ile kart potrzeba do memory?", "Dowolna parzysta liczba kart w parach. Dla małych dzieci wystarczy 12 do 24 kart (6 do 12 par), a 36 kart (18 par) to dobre wyzwanie dla dorosłych."],
    ["Jak jeszcze nazywa się gra w memory?", "Pexeso, Concentration, gra w pary albo po prostu gra pamięciowa. W Japonii nazywa się Shinkei-suijaku. Zasady są te same."],
    ["Czy można zagrać w memory zwykłą talią kart?", "Tak. Dobieraj karty o tej samej wartości i kolorze (dwie czerwone siódemki, dwie czarne damy). Pełna talia daje 26 par, więc na krótszą grę użyj tylko jej części."],
  ],
  related: ["memory-game-tips", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
