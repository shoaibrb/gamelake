import type { TranslatedArticle } from "../types";

const mobility = [
  "........",
  "........",
  "....P...",
  "..PPP...",
  "..PPPGGG",
  "..G.PGG.",
  "...GPG..",
  "...P....",
];

const xBefore = [
  "........",
  "........",
  "..PPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const xAfter = [
  "........",
  ".G......",
  "..GPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-win-at-reversi",
  slug: "reversi-jak-wygrac",
  game: "reversi",
  title: "Reversi: jak wygrać? Narożniki, krawędzie i mobilność",
  seoTitle: "Reversi: jak wygrać? Narożniki i mobilność | GameLake",
  description:
    "Strategia w Reversi, która działa: zajmuj narożniki, omijaj pola X i C, przewracaj mało pionów, by ograniczyć ruchy rywala, i graj końcówkę z parzystością.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby wygrać w Reversi, myśl o **narożnikach i liczbie ruchów, a nie o liczbie pionów**. Pionów z narożnika nie da się przewrócić, więc zajmuj narożniki i trzymaj się z dala od pól przy pustym narożniku (**pola X i C**), bo oddajesz je przeciwnikowi. W środkowej fazie gry przewracaj niewiele pionów i zostawiaj rywalowi jak najmniej ruchów. Liczy się dopiero wynik na samym końcu.",
  sections: [
    {
      heading: "Krótkie przypomnienie zasad",
      blocks: [
        {
          type: "p",
          text: "Reversi (znane też pod nazwą handlową Othello) rozgrywa się na planszy 8×8, na której na starcie leżą cztery piony w środku, po dwa w każdym kolorze. W GameLake grasz czarnymi i zaczynasz pierwszy, a Hops gra białymi.",
        },
        {
          type: "ul",
          items: [
            "Ruch musi **zamknąć** w prostej linii (poziomo, pionowo lub po przekątnej) przynajmniej jeden pion przeciwnika między nowym pionem a jednym z twoich. Każdy zamknięty pion zmienia się na twój kolor.",
            "Jeśli nie masz żadnego legalnego ruchu, **pasujesz** i przeciwnik gra jeszcze raz.",
            "Gra kończy się, gdy żaden z graczy nie może wykonać ruchu, najczęściej przy pełnej planszy. Wygrywa ten, kto ma więcej pionów. Przy równej liczbie jest remis.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "Pozycja startowa w Reversi: białe piony na d4 i e5, czarne na e4 i d5. Kropki oznaczają cztery legalne pierwsze ruchy czarnych: d3, c4, f5 i e6.",
          caption:
            "Start. Czarne mają cztery pierwsze ruchy (kropki), a każdy z nich przewraca dokładnie jeden pion.",
        },
      ],
    },
    {
      heading: "Dlaczego liczba pionów wprowadza w błąd",
      blocks: [
        {
          type: "p",
          text: "Początkujący przewracają tyle pionów, ile się da. To daje poczucie, że się wygrywa, ale piony przez całą partię zmieniają właściciela, a duże przewrócenie zwykle daje rywalowi więcej celów i więcej ruchów. Partię naprawdę rozstrzyga to, komu pierwszemu skończą się **dobre ruchy**. Dobrzy gracze przez większość partii często mają mniej pionów niż przeciwnik, a i tak spokojnie wygrywają wynik końcowy.",
        },
        {
          type: "p",
          text: "Dlatego zamiast pytać „ile pionów to przewróci?”, przed każdym ruchem zadaj sobie dwa pytania: czy oddaję narożnik i ile odpowiedzi zostawiam przeciwnikowi?",
        },
      ],
    },
    {
      heading: "Narożniki: pola, których nie da się przewrócić",
      blocks: [
        {
          type: "p",
          text: "Pion można przewrócić tylko wtedy, gdy jest zamknięty między dwoma pionami przeciwnika w jednej linii. Za pionem w narożniku nie ma już żadnych pól w żadnym kierunku, więc **nigdy** nie da się go przewrócić. Co więcej, narożnik pozwala zbudować rząd bezpiecznych pionów wzdłuż obu sąsiednich krawędzi. Zajmuj narożnik, kiedy tylko możesz, i planuj ruchy tak, żeby przeciwnik był zmuszony ci go oddać.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
            ],
            good: ["a1", "h1", "a8", "h8"],
            bad: ["b2", "g2", "b7", "g7"],
            labels: {
              a1: "★",
              h1: "★",
              a8: "★",
              h8: "★",
              b2: "X",
              g2: "X",
              b7: "X",
              g7: "X",
              b1: "C",
              a2: "C",
              g1: "C",
              h2: "C",
              a7: "C",
              b8: "C",
              h7: "C",
              g8: "C",
            },
          },
          alt: "Pusta plansza Reversi. Cztery narożniki są obwiedzione na limonkowo i oznaczone gwiazdkami. Pola po przekątnej od każdego narożnika (b2, g2, b7, g7) są oznaczone literą X i obwiedzione na pomarańczowo. Pola przy narożnikach wzdłuż krawędzi są oznaczone literą C.",
          caption:
            "Narożniki (★) to najlepsze pola na planszy. Pola X leżą po przekątnej od narożnika, a pola C obok niego na krawędzi.",
        },
      ],
    },
    {
      heading: "Pola X i C: nie oddawaj narożników",
      blocks: [
        {
          type: "p",
          text: "**Pola X** (b2, g2, b7 i g7) są najgroźniejszymi polami na planszy, dopóki ich narożnik jest pusty. Postawisz tam pion, a przeciwnik często dostaje linię od narożnika przez ten pion. **Pola C** (pola na krawędzi tuż przy narożniku, np. b1 i a2) niosą to samo ryzyko wzdłuż krawędzi, tylko nieco rzadziej.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "reversi", rows: xBefore, bad: ["b2"] },
              alt: "Pozycja w Reversi. Narożnik a1 jest pusty. Czarne mogą zagrać na b2, czyli pole X, co przewróci biały pion na c3.",
              caption: "Ruch czarnych. b2 przewraca c3, więc wygląda niewinnie...",
            },
            {
              diagram: {
                kind: "reversi",
                rows: xAfter,
                good: ["a1"],
                flips: ["b2", "c3", "d4"],
              },
              alt: "Ta sama pozycja po ruchu czarnych na b2. Teraz białe mogą zagrać w narożnik a1 i przewrócić czarne piony na b2, c3 i d4 wzdłuż przekątnej aż do swojego piona na e5.",
              caption:
                "...ale teraz białe zajmują narożnik a1 i przewracają b2, c3 i d4 z powrotem.",
            },
          ],
        },
        {
          type: "p",
          text: "Gdy narożnik jest już zajęty, jego pola X i C przestają być groźne i często dobrze je wypełnić. Pod koniec partii zagranie na pole C też może być w porządku, jeśli przeciwnik nie może go użyć, żeby dostać się do narożnika. W razie wątpliwości sprawdź: czy po moim ruchu przeciwnik może zagrać w narożnik?",
        },
      ],
    },
    {
      heading: "Mobilność: przewracaj mniej, zostawiaj mniej odpowiedzi",
      blocks: [
        {
          type: "p",
          text: "**Mobilność** to liczba twoich legalnych ruchów. Jeśli przeciwnik ma tylko jeden lub dwa ruchy, może być zmuszony zagrać ruch, którego nienawidzi, na przykład na pole X. Ograniczasz jego mobilność **cichymi ruchami**: ruchami, które przewracają niewiele pionów, najlepiej takimi, które leżą wśród innych pionów, a nie zwrócone w stronę pustych pól.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: mobility,
            dots: ["b3", "c3", "d3", "f3", "b5", "d6"],
            good: ["d6"],
            bad: ["c3"],
          },
          alt: "Pozycja ze środkowej fazy gry w Reversi, ruch czarnych, zaznaczono sześć legalnych ruchów. Pole c3 jest obwiedzione na pomarańczowo, a d6 na limonkowo.",
          caption:
            "Ruch czarnych. c3 przewraca 4 piony, ale zostawia białym 15 odpowiedzi. d6 przewraca tylko 1 i zostawia białym zaledwie 6.",
        },
        {
          type: "p",
          text: "Piony stykające się z pustymi polami to **piony frontowe**. Każdy twój taki pion to potencjalny punkt zaczepienia dla następnego ruchu przeciwnika, więc staraj się trzymać swoje piony w zwartej grupie z jak najmniejszą liczbą pustych pól obok, a długie, otwarte ściany zostaw rywalowi.",
        },
      ],
    },
    {
      heading: "Krawędzie: przydatne, ale nie zawsze bezpieczne",
      blocks: [
        {
          type: "p",
          text: "Piony na krawędzi można przewrócić tylko wzdłuż krawędzi, więc trudniej je zaatakować niż piony w środku. Ale pion na krawędzi z pustymi polami po obu stronach można zamknąć, a zajęcie krawędzi zbyt wcześnie często kosztuje mobilność. Dobry ruch na krawędź to taki, którego przeciwnik nie może od razu zaatakować z drugiej strony i który nie otwiera drogi do narożnika.",
        },
      ],
    },
    {
      heading: "Parzystość i końcówka",
      blocks: [
        {
          type: "p",
          text: "Pod koniec partii plansza rozpada się na małe kieszenie pustych pól. Kto zagra **ostatni ruch w kieszeni**, ten przewraca piony, których nie da się już odwrócić, więc warto samemu kończyć kieszenie. Ta zasada to **parzystość**: jeśli nikt nie pasuje, gracz, który rrusza się drugi, dostaje ostatni ruch w całej grze. Ogólnie opłaca się odpowiadać na ruch przeciwnika w tej samej kieszeni i zostawiać kieszenie o nieparzystej liczbie pól tak, żebyś ty grał w nich ostatni.",
        },
        {
          type: "ol",
          items: [
            "Zanim wybierzesz kieszeń do gry, policz puste pola w każdej z nich.",
            "Wybieraj ruchy, po których przeciwnik nie ma w kieszeni dobrego ruchu albo nie ma żadnego. Jego pas daje ci dodatkowe posunięcie.",
            "Gdy zostaje około dziesięciu pól, przestań myśleć strategicznie i licz: który ruch da ci najwięcej pionów na samym końcu?",
          ],
        },
      ],
    },
    {
      heading: "Ćwicz w GameLake",
      blocks: [
        {
          type: "p",
          text: "Zagraj z Hopsem na poziomie **Łatwy**, **Średni** lub **Trudny** albo ze znajomym na jednym ekranie. Łatwy patrzy tylko jeden ruch do przodu i często oddaje narożniki, więc to dobre miejsce, żeby poćwiczyć ich zajmowanie. Średni patrzy dwa ruchy do przodu, a Trudny pięć ruchów do przodu i ostatnie dziesięć pól gra bezbłędnie.",
        },
        {
          type: "p",
          text: "Naciśnij **Naucz mnie**, żeby w dowolnym momencie dostać podpowiedź. Hops obrysowuje mocny ruch i podaje najprostszy powód: zajęcie narożnika, zablokowanie go, uniknięcie pola przy pustym narożniku (pomarańczowa obwódka), pozostawienie ci mniejszej liczby odpowiedzi, a pod koniec gry dokładną przewagę, którą wyliczył.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaka jest najlepsza strategia w Reversi?",
      "Zajmuj narożniki, omijaj pola przy pustych narożnikach i w środkowej fazie gry ograniczaj ruchy przeciwnika, przewracając mało pionów. Piony licz dopiero na końcu.",
    ],
    [
      "Czy w Reversi warto przewracać dużo pionów?",
      "Zwykle nie, przynajmniej przed końcówką. Duże przewrócenie daje przeciwnikowi więcej ruchów i więcej celów. Ciche ruchy, które przewracają jeden lub dwa piony, są często mocniejsze.",
    ],
    [
      "Czym są pola X i C?",
      "Pola X (b2, g2, b7, g7) leżą po przekątnej od narożnika, a pola C obok narożnika wzdłuż krawędzi. Dopóki narożnik jest pusty, zagranie tam często pozwala przeciwnikowi go zająć.",
    ],
    [
      "Kto zaczyna w Reversi?",
      "Tradycyjnie zaczyna strona ciemna. W GameLake pierwszy ruch wykonują czarne, czyli ty.",
    ],
    [
      "Czy Reversi może skończyć się remisem?",
      "Tak. Jeśli obaj gracze mają tyle samo pionów, gdy nikt nie może wykonać ruchu, partia kończy się remisem.",
    ],
    [
      "Kto wymyślił Reversi?",
      "Reversi pochodzi z Anglii z lat 80. XIX wieku. Dwóch Anglików, Lewis Waterman i John W. Mollett, w 1883 roku każdy twierdził, że to on ją wymyślił.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "how-to-win-checkers",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
