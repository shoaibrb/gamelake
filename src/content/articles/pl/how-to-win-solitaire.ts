import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-solitaire",
  slug: "jak-wygrac-w-pasjansa",
  game: "solitaire",
  title: "Jak wygrać w pasjansa: 10 strategii, które działają",
  seoTitle: "Jak wygrać w pasjansa: 10 strategii Klondike | GameLake",
  description:
    "Odkrywaj zakryte karty, zostaw puste kolumny dla króli, nie śpiesz się z kartami na stosy. Dziesięć strategii w pasjansa Klondike.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby częściej wygrywać w pasjansa, **odkrywaj zakryte karty**, zwłaszcza w najdłuższych kolumnach. Wolej ruchy na stole od dobierania z talii, opróżniaj kolumnę tylko wtedy, gdy masz gotowego **króla**, i nie wysyłaj kart na stosy końcowe za szybko, dopóki są ci potrzebne do układania innych kart.",
  sections: [
    {
      heading: "Dlaczego niektóre rozdania są przegrane, zanim zaczniesz",
      blocks: [
        {
          type: "p",
          text: "Nie każde rozdanie pasjansa Klondike da się wygrać. Czasem potrzebne karty leżą jedna pod drugą tak, że żadna kolejność ruchów ich nie rozplącze, nawet przy idealnej grze. Dlatego nie oceniaj siebie po każdej partii: licz, ile wygrywalnych partii kończysz zwycięstwem.",
        },
        {
          type: "p",
          text: "Na GameLake ten problem znika: każde rozdanie sprawdza komputerowy solver, zanim je zobaczysz, więc zawsze da się wygrać. Jeśli utknąłeś, to wina strategii, nie kart.",
        },
        {
          type: "p",
          text: "Pierwszy raz widzisz układ kart? Zacznij od [jak rozłożyć pasjansa](/pl/poradniki/jak-rozlozyc-pasjansa/), gdzie opisane są zasady.",
        },
      ],
    },
    {
      heading: "10 strategii",
      blocks: [
        {
          type: "h3",
          text: "1. Najpierw odkrywaj zakryte karty",
        },
        {
          type: "p",
          text: "To 21 zakrytych kart na stole sprawia, że pasjans jest trudny. Każdy ruch, który jedną z nich odwraca, daje ci nowe informacje i nowe możliwości. Gdy możesz wybrać między dwoma ruchami, wybierz ten, który odsłania ukrytą kartę.",
        },
        {
          type: "h3",
          text: "2. Zajmij się największymi kolumnami",
        },
        {
          type: "p",
          text: "Kolumny po prawej stronie zaczynają się nawet od sześciu ukrytych kart. Uwolnienie ich wcześnie jest ważniejsze niż czyszczenie krótkich kolumn po lewej, bo właśnie w tych głębokich stosach najczęściej utykają potrzebne karty.",
        },
        {
          type: "h3",
          text: "3. Najpierw ruchy na stole, potem talia",
        },
        {
          type: "p",
          text: "Zanim odwrócisz kartę z talii, wykonaj wszystkie sensowne ruchy w kolumnach. Talia nigdzie nie ucieknie, a okazja do przestawienia kart na stole może zniknąć, gdy położysz kartę z odrzutów na miejsce, które było ci potrzebne.",
        },
        {
          type: "h3",
          text: "4. Nie opróżniaj kolumny, jeśli nie masz króla na jej miejsce",
        },
        {
          type: "p",
          text: "Do pustej kolumny można położyć tylko króla. Puste miejsce bez dostępnego króla to zmarnowany ruch. Planuj odwrotnie: gdy pojawi się król, wtedy czyść dla niego kolumnę.",
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "kingSpace" },
          alt: "Pusta kolumna po lewej i po prawej król kier z damą trefl na nim. Strzałka pokazuje, jak król z całym ciągiem przechodzi do pustej kolumny.",
          caption:
            "Pusta kolumna przyjmuje tylko króla albo ciąg, który się od niego zaczyna.",
        },
        {
          type: "h3",
          text: "5. Wybierz właściwego króla",
        },
        {
          type: "p",
          text: "Jeśli możesz wybierać między królami do pustej kolumny, zobacz, co czeka na przeniesienie. Gdy gotowa jest czerwona dama, czarny król da jej miejsce; jeśli potrzebne są czarne damy, wybierz czerwonego króla.",
        },
        {
          type: "h3",
          text: "6. Nie śpiesz się z kartami na stosy końcowe",
        },
        {
          type: "p",
          text: "Asy i dwójki wysyłaj od razu. Wyżej zastanów się, zanim przeniesiesz kartę na stos końcowy: czerwona piątka na stole może być jedynym miejscem dla czarnej czwórki, która blokuje ukrytą kartę. Bezpieczna zasada jest taka: przenieś kartę wyżej, gdy obie karty przeciwnego koloru o jedną wartość niższe są już na stosach końcowych, bo wtedy nic nie będzie trzeba na niej układać.",
        },
        {
          type: "h3",
          text: "7. Buduj ciągi, które zostawiają ci wybór kolorów",
        },
        {
          type: "p",
          text: "Gdy kartę możesz położyć na jednej z dwóch pasujących (np. czarną dziewiątkę na dziesiątkę kier albo dziesiątkę karo), wybierz tę, której przeniesienie coś odblokuje, zwykle dziesiątkę leżącą na ukrytych kartach.",
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "build" },
          alt: "Kolumna z dwiema zakrytymi kartami i ciągiem: król pik, dama kier, walet trefl, dziesiątka karo. Obok dziewiątka pik przechodzi na dziesiątkę karo.",
          caption:
            "Budowanie w dół na przemian kolorami: czarną dziewiątkę kładziemy na czerwoną dziesiątkę.",
        },
        {
          type: "h3",
          text: "8. Przenoś część ciągu, gdy to pomaga",
        },
        {
          type: "p",
          text: "Nie musisz przenosić całego ciągu. Podzielenie go, na przykład przeniesienie samej dziewiątki i ósemki z długiego ciągu na inną dziesiątkę, może uwolnić kartę pod spodem, żeby poszła na stos końcowy albo do innej kolumny.",
        },
        {
          type: "h3",
          text: "9. Przy dobieraniu po 3 myśl o kolejności w talii",
        },
        {
          type: "p",
          text: "Przy dobieraniu po 3 zagranie jednej karty z odrzutów zmienia to, które karty wyjdą w następnym przejściu. Jeśli potrzebna karta tkwi w środku trójki, zagranie karty z odrzutów teraz zmienia kolejność i może wynieść ją na wierzch przy następnym okrążeniu.",
        },
        {
          type: "h3",
          text: "10. Ucz się z Cofnij i Podpowiedzią",
        },
        {
          type: "p",
          text: "Na GameLake Cofnij i Podpowiedź są zawsze pod ręką. To nie oszustwo, jeśli używasz ich do nauki: spróbuj jakiegoś wariantu, a jeśli do niczego nie prowadzi, cofnij i porównaj. Szybko zaczniesz dostrzegać ważne ruchy bez pomocy.",
        },
      ],
    },
    {
      heading: "Lista kontrolna ruchów",
      blocks: [
        {
          type: "p",
          text: "Gdy nie wiesz, co zagrać, przejdź po tej liście i wykonaj pierwszy pasujący ruch:",
        },
        {
          type: "ol",
          items: [
            "Zagraj każdego asa i dwójkę na stosy końcowe.",
            "Wykonaj ruch na stole, który odkryje zakrytą kartę (najpierw największa kolumna).",
            "Przenieś króla do pustej kolumny, jeśli coś to uwolni.",
            "Wykonaj ruch na stole, który przygotuje któryś z powyższych na następną turę.",
            "Zagraj kartę z odrzutów na stół lub stos końcowy, jeśli to pomaga.",
            "Dopiero potem odwróć następną kartę z talii.",
          ],
        },
      ],
    },
    {
      heading: "Najczęstsze błędy",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dobieranie na autopilocie.** Odwracanie kart z talii przed sprawdzeniem stołu to najczęstszy sposób na przeoczenie zwycięskiego ruchu.",
            "**Czyszczenie kolumny bez celu.** Pusta kolumna bez króla na jej miejsce nic nie daje.",
            "**Wysyłanie wszystkiego na stosy końcowe.** Karty na stosach końcowych nie pomogą ci już w budowaniu.",
            "**Ignorowanie prawych kolumn.** Tam jest najwięcej ukrytych kart.",
          ],
        },
        {
          type: "p",
          text: "Zacznij od poziomu Łatwy (dobieranie po 1), żeby poćwiczyć te pomysły, a potem spróbuj Średniego i Trudnego (dobieranie po 3) albo rozdania dnia, które jest takie samo dla wszystkich tego dnia i ma własny ranking.",
        },
      ],
    },
  ],
  faq: [
    [
      "Czy każdą partię pasjansa da się wygrać?",
      "Nie. Niektórych losowych rozdań Klondike nie da się wygrać nawet przy idealnej grze. Na GameLake każde rozdanie najpierw sprawdza solver, więc każdą partię, którą dostajesz, da się wygrać.",
    ],
    [
      "Czy pasjans to szczęście czy umiejętności?",
      "Jedno i drugie. Rozdanie decyduje, czy partię da się wygrać, ale dobre decyzje wygrywają znacznie więcej wygrywalnych partii niż losowa gra.",
    ],
    [
      "Czy zawsze przenosić karty na stos końcowy?",
      "Asy i dwójki tak. Wyższe karty tylko wtedy, gdy nie będą ci potrzebne na stole do ułożenia niższej karty przeciwnego koloru.",
    ],
    [
      "Co jest łatwiejsze: dobieranie po 1 czy po 3?",
      "Po 1. Przy każdym przejściu widzisz wszystkie karty z talii. Przy dobieraniu po 3 widzisz tylko co trzecią, chyba że zagrasz część z nich.",
    ],
    [
      "Jaka jest najważniejsza wskazówka w pasjansie?",
      "Odkrywaj zakryte karty, gdy tylko możesz, zaczynając od największych kolumn. To ukryte karty blokują większość partii.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-set-up-solitaire",
    "how-to-win-minesweeper",
    "sudoku-when-stuck",
  ],
};

export default article;
