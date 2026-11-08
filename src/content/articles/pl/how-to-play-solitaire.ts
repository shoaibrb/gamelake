import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "jak-grac-w-pasjansa",
  game: "solitaire",
  title: "Jak grać w pasjansa: zasady krok po kroku",
  seoTitle: "Jak grać w pasjansa: zasady krok po kroku | GameLake",
  description:
    "Poznaj zasady klasycznego pasjansa (Klondike) i przejdź pierwszą partię ruch po ruchu: stosy docelowe, układanie w dół, talia i puste kolumny.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W pasjansie próbujesz przenieść wszystkie 52 karty na **cztery stosy docelowe**, po jednym na kolor, od **asa do króla**. W siedmiu kolumnach układasz karty **w dół, na przemian czerwona i czarna** (czerwona 6 na czarnej 7), odkrywasz każdą zakrytą kartę, którą uwolnisz, a puste miejsce wypełniasz tylko **królem**. Gdy skończą ci się ruchy, dobieraj karty z talii.",
  sections: [
    {
      heading: "O co chodzi w pasjansie",
      blocks: [
        {
          type: "p",
          text: "Gra, którą większość ludzi nazywa po prostu pasjansem, to **Klondike** (po angielsku Solitaire). Grasz sam, jedną standardową talią 52 kart. Wygrywasz, gdy wszystkie karty trafią na cztery stosy docelowe: wszystkie piki od asa do króla na jeden stos, wszystkie kiery na drugi i tak dalej.",
        },
        {
          type: "p",
          text: "Na początku 28 kart rozkładasz w siedmiu kolumnach (**układ**), przy czym tylko wierzchnia karta każdej kolumny leży odkryta, a pozostałe 24 karty czekają zakryte w **talii**. Jeśli rozkładasz prawdziwe karty, [jak rozłożyć pasjansa](/pl/poradniki/jak-rozlozyc-pasjansa/) pokazuje rozdanie krok po kroku. Ten poradnik jest o tym, co dzieje się dalej: o zasadach i o pierwszej partii rozegranej ruch po ruchu.",
        },
      ],
    },
    {
      heading: "Zasady pasjansa",
      blocks: [
        {
          type: "table",
          head: ["Gdzie", "Co możesz zrobić"],
          rows: [
            [
              "Stosy docelowe",
              "Każdy stos zaczynasz od asa, potem dokładasz 2, 3, 4… **w tym samym kolorze**, aż do króla.",
            ],
            [
              "Kolumny układu",
              "Kartę kładziesz na odkrytej karcie **o jedną wyższej** i w **przeciwnym kolorze**: czarna 9 na czerwonej 10.",
            ],
            [
              "Sekwencje",
              "Odkryte karty przenosisz razem, o ile najwyższa z nich pasuje do miejsca docelowego.",
            ],
            [
              "Zakryte karty",
              "Gdy ostatnia odkryta karta opuści kolumnę, odkryj kartę pod spodem.",
            ],
            [
              "Puste kolumny",
              "Wejść tam może tylko król albo sekwencja zaczynająca się od króla.",
            ],
            [
              "Talia i stos odrzuconych",
              "Dobieraj karty z talii na stos odrzuconych. Zagrać możesz tylko wierzchnią kartę ze stosu.",
            ],
          ],
          caption: "Sześć zasad, które obejmują całą grę.",
        },
        {
          type: "p",
          text: "Początkujących potykają dwie rzeczy. Po pierwsze, w kolumnach **liczy się naprzemienność kolorów, a nie figura**: ósemka kier i ósemka karo pasują na dziewiątkę trefl. Po drugie, kolejność jest sztywna: dama idzie na króla, walet na damę, a na asa w kolumnach nie kładzie się nic. Asy mają swoje miejsce na stosach docelowych.",
        },
        {
          type: "p",
          text: "Gdy talia się skończy, przewróć stos odrzuconych i znów staje się talią. W klasycznej grze, także na GameLake, możesz przechodzić przez talię tyle razy, ile chcesz. Niektóre systemy punktacji, jak Vegas, ograniczają liczbę przejść.",
        },
      ],
    },
    {
      heading: "Twoja pierwsza partia, ruch po ruchu",
      blocks: [
        {
          type: "p",
          text: "Oto prawdziwe rozdanie z poziomu Łatwego na GameLake, w którym dobierasz z talii jedną kartę naraz. Każdy ruch poniżej sprawdziliśmy według zasad samej gry, więc możesz powtarzać go z talią kart albo po prostu czytać.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Talia" },
              { from: 1, to: 1, text: "Odrzucone" },
              { from: 3, to: 6, text: "Stosy docelowe" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "Świeże rozdanie w pasjansie. Kolumny od 1 do 7 pokazują odkryte K♠, 7♠, A♠, J♥, J♣, Q♦ i A♣. Strzałki wysyłają asa pik i asa trefl na stosy docelowe, a damę karo na króla pik.",
          caption:
            "Pozycja wyjściowa. Oba asy od razu idą na stosy docelowe, a czerwona dama pasuje na czarnego króla.",
        },
        {
          type: "ol",
          items: [
            "**A♠ na stos docelowy.** Asy zawsze idą na górę od razu. W kolumnie 3 odkrywa się 5♥.",
            "**A♣ na stos docelowy.** W kolumnie 7 odkrywa się 8♦.",
            "**Q♦ na K♠.** Czerwona dama na czarnego króla. W kolumnie 6 odkrywa się K♣.",
            "**J♣ na Q♦.** Czarny walet na czerwoną damę, sekwencja w kolumnie 1 rośnie. W kolumnie 5 odkrywa się 6♦.",
            "**7♠ na 8♦.** Kolumna 2 traci jedyną zakrytą kartę i pokazuje 6♠.",
            "**6♦ na 7♠.** Sekwencja w kolumnie 7 rośnie do 8♦ 7♠ 6♦, a w kolumnie 5 odkrywa się 6♣.",
            "**5♥ na 6♠.** W kolumnie 3 odkrywa się ostatnia ukryta karta, J♠.",
          ],
        },
        {
          type: "p",
          text: "Siedem ruchów, siedem odkrytych kart, a po talię jeszcze nie sięgnęliśmy. Właśnie ten nawyk warto zbudować: **najpierw patrz na kolumny**, a dobieraj dopiero wtedy, gdy nie mają ci już nic do zaoferowania.",
        },
        {
          type: "p",
          text: "Teraz w układzie nie ma już nic pożytecznego (Q♦ i J♣ mogłyby przejść na K♣, ale to tylko przesuwanie ich w kółko), więc czas na talię. Pierwsza karta to 7♥, która nie ma gdzie pójść: potrzebuje czarnej ósemki, a żadnej nie widać. Następna to 5♠, która idzie na 6♦. Potem 2♥, która czeka na swojego asa, i 4♠, która idzie na 5♥.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Talia" },
              { from: 1, to: 1, text: "Odrzucone" },
              { from: 3, to: 6, text: "Stosy docelowe" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "Ta sama gra kilka ruchów później. Asy pik i trefl leżą na stosach docelowych, 2 kier na stosie odrzuconych, kolumna 1 zawiera K♠ Q♦ J♣, kolumna 2 zawiera 6♠ 5♥ 4♠, a kolumna 7 ma pięć zakrytych kart pod sekwencją 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Dziewięć ruchów i cztery dobrania za nami. 2♥ czeka na swojego asa, a kolumna 7 wciąż kryje pięć kart, więc tam warto kopać dalej.",
        },
        {
          type: "p",
          text: "Dalej gra toczy się tak samo: dobieraj karty z talii, graj to, co pasuje, a za każdym razem, gdy pojawi się ukryta karta, spójrz na cały stół od nowa. To rozdanie da się wygrać, jak każde na GameLake.",
        },
      ],
    },
    {
      heading: "Jak kończy się partia",
      blocks: [
        {
          type: "ul",
          items: [
            "**Wygrywasz**, gdy wszystkie 52 karty leżą na stosach docelowych. Gdy każda karta jest odkryta, a talia pusta, reszta to formalność: na GameLake pojawia się przycisk **Zakończ**, który odsyła wszystkie karty na miejsce za ciebie.",
            "**Utknąłeś**, gdy przeszedłeś całą talię i nie dało się zagrać ani jednej karty. Z prawdziwymi kartami to koniec gry; na GameLake możesz cofnąć ruchy i spróbować innej drogi.",
          ],
        },
        {
          type: "tip",
          text: "Za wcześnie przeniosłeś kartę na stos docelowy? Na GameLake możesz przeciągnąć ją z powrotem na kolumnę, o czym wielu początkujących nie wie. To często ruch, który odblokowuje zablokowaną grę.",
        },
      ],
    },
    {
      heading: "Pasjans z prawdziwymi kartami w pojedynkę",
      blocks: [
        {
          type: "p",
          text: "Zasady są dokładnie takie same z papierową talią. Kilka rzeczy ułatwia grę:",
        },
        {
          type: "ul",
          items: [
            "**Zakładaj kolumny na zakładkę** w dół, żeby widzieć każdą odkrytą kartę. Zakryte karty mogą leżeć prawie jedna na drugiej.",
            "**Trzymaj talię w ręku** i odkładaj karty na stos odrzuconych po jednej (albo po trzy w trudniejszej wersji).",
            "**Ustal ze sobą zasady** przed startem: dobierasz 1 czy 3 karty i ile przejść przez talię dopuszczasz. Obie opcje są w porządku, tylko nie zmieniaj ich w połowie gry.",
            "**Bez cofania.** Z prawdziwymi kartami każdy ruch jest ostateczny, więc zastanów się przed ruchami, których nie da się wycofać, jak odesłanie karty na stos docelowy.",
          ],
        },
        {
          type: "p",
          text: "Nie każde potasowane rozdanie da się wygrać, nawet grając bezbłędnie, więc przegrana z prawdziwymi kartami nie zawsze jest twoją winą. Online na GameLake każde rozdanie jest wcześniej sprawdzane przez solver.",
        },
      ],
    },
    {
      heading: "Błędy początkujących, których warto unikać",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dobieranie przed sprawdzeniem kolumn.** Najpierw ruchy w układzie, potem talia.",
            "**Układanie w tym samym kolorze.** Czerwona 5 nie pójdzie na czerwoną 6, jakkolwiek kusi.",
            "**Opróżnianie kolumny, gdy nie ma króla do jej wypełnienia.** Miejsce wykorzysta tylko król.",
            "**Zapominanie o kolumnach po prawej.** Kryją najwięcej kart, nawet sześć w kolumnie 7.",
          ],
        },
        {
          type: "p",
          text: "Chcesz więcej? [Jak wygrać w pasjansa](/pl/poradniki/jak-wygrac-w-pasjansa/) podaje dziesięć strategii, od wyboru odpowiedniego króla po to, kiedy wstrzymać karty przed stosami docelowymi. Wolisz trudniejszą grę karcianą? Spróbuj [Pasjansa Pająk](/pl/poradniki/jak-grac-w-pasjansa-pajaka/) albo [FreeCell](/pl/poradniki/jak-grac-w-freecell/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak grać w pasjansa krok po kroku?",
      "Rozłóż siedem kolumn (od 1 do 7 kart, wierzchnia odkryta), a 24 karty zostaw jako talię. Przenoś asy na stosy docelowe, układaj kolumny w dół na przemian w kolorach, odkrywaj ukryte karty, gdy je uwolnisz, i dobieraj z talii, gdy skończą ci się ruchy. Wygrywasz, gdy ułożysz każdy kolor od asa do króla.",
    ],
    [
      "Czy w pasjansie można położyć dowolną kartę w pustej kolumnie?",
      "Nie. W klasycznym Klondike w pustej kolumnie może znaleźć się tylko król albo sekwencja kart zaczynająca się od króla.",
    ],
    [
      "Czy kolor figury ma znaczenie przy układaniu kolumn?",
      "Liczy się tylko to, czy karta jest czerwona czy czarna. Układasz w dół na przemian, więc ósemka kier i ósemka karo pasują na czarną dziewiątkę. Figury (kiery, piki, karo, trefle) mają znaczenie dopiero na stosach docelowych.",
    ],
    [
      "Ile razy można przejść przez talię w pasjansie?",
      "W klasycznym pasjansie, także na GameLake, tyle razy, ile chcesz. Niektóre systemy punktacji, jak Vegas, ograniczają cię do jednego albo trzech przejść.",
    ],
    [
      "Czy można cofnąć kartę ze stosu docelowego?",
      "Wiele wersji na to pozwala, w tym GameLake: przeciągnij wierzchnią kartę stosu docelowego z powrotem na kolumnę, do której pasuje. Niektóre ścisłe zasady domowe z prawdziwymi kartami tego nie dopuszczają.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
