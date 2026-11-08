import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "jak-grac-w-kulki",
  game: "bubbleshooter",
  title: "Jak grać w kulki (Bubble Shooter): zasady i wskazówki",
  seoTitle: "Jak grać w kulki: zasady Bubble Shooter | GameLake",
  description:
    "Zasady kulek (Bubble Shooter) dla początkujących: celowanie i odbicia od ścian, trzy takie same kulki, spadające kulki, punkty i poziomy.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W kulkach celujesz wyrzutnią na dole ekranu i strzelasz kolorowymi kulkami w górę, w pole gry. Kulka przykleja się tam, gdzie się zatrzyma, a gdy połączy się z **co najmniej dwiema kulkami tego samego koloru**, cała grupa pęka. Kulki, które zawisną bez podparcia, spadają i dają dodatkowe punkty. Co kilka strzałów **sufit opada o jeden rząd**: musisz oczyścić całe pole, zanim jakakolwiek kulka przekroczy linię na dole.",
  sections: [
    {
      heading: "Cel gry",
      blocks: [
        {
          type: "p",
          text: "Z góry ekranu zwisa pole kulek. Twoje zadanie to usunąć je wszystkie. Wygrywasz, gdy pęknie lub spadnie ostatnia kulka, a przegrywasz, gdy jakakolwiek kulka znajdzie się poniżej przerywanej linii przy wyrzutni. Pomysł wywodzi się z automatu Puzzle Bobble z 1994 roku, a od tamtej pory powstały niezliczone wersje. Ten poradnik opisuje zasady [kulek na GameLake](/pl/gry/kulki/), które trzymają się klasycznego schematu.",
        },
      ],
    },
    {
      heading: "Celowanie i strzelanie",
      blocks: [
        {
          type: "ul",
          items: [
            "**Celuj**, przeciągając palec (lub mysz) w dowolnym miejscu nad wyrzutnią. Kropkowana linia pokazuje tor kulki.",
            "**Strzelaj**, puszczając palec. Na komputerze możesz też celować strzałkami i strzelać spacją.",
            "**Odbijaj** kulki od bocznych ścian, żeby trafić w miejsca, do których nie da się dotrzeć prosto. Linia celowania pokazuje pierwsze odbicie.",
            "Kulka leci, aż dotknie innej kulki lub sufitu, a potem przykleja się w najbliższej wolnej przestrzeni.",
          ],
        },
        {
          type: "p",
          text: "Pole jest ułożone jak plaster miodu: rzędy po 9 kulek przeplatają się z rzędami po 8, przesuniętymi o pół kulki w prawo, więc każda kulka może stykać się z maksymalnie sześcioma innymi.",
        },
      ],
    },
    {
      heading: "Trzy takie same: jak pękają kulki",
      blocks: [
        {
          type: "p",
          text: "Gdy twoja kulka zatrzyma się przy kulkach **tego samego koloru**, policz całą połączoną grupę razem z nową kulką. Jeśli są co najmniej trzy, grupa pęka. Dwie to za mało: kulka po prostu zostaje na miejscu, ale może się przydać jako początek przyszłej trójki.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "Pole kolorowych kulek. Wyrzutnia trzyma niebieską kulkę-kroplę, wycelowaną w lukę obok dwóch niebieskich kulek. Nowa kulka i dwie niebieskie, z którymi się styka, są obwiedzione limonkową ramką.",
          caption:
            "Niebieska kulka ląduje obok dwóch niebieskich. Powstaje grupa trzech, więc wszystkie trzy pękają.",
        },
        {
          type: "p",
          text: "Na GameLake każdy kolor ma też własny symbol: różowe serce, żółta gwiazdka, zielony listek, niebieska kropla, fioletowy księżyc i pomarańczowy kwiat, więc możesz dopasowywać kulki po kształcie, a nie tylko po kolorze.",
        },
      ],
    },
    {
      heading: "Spadające kulki",
      blocks: [
        {
          type: "p",
          text: "Po pęknięciu grupy wszystkie kulki, które nie są już połączone z sufitem (przez łańcuch innych kulek), odpadają z pola. Ich kolor nie ma znaczenia. Spadające kulki dają podwójne punkty i dzięki nim duże plansze znikają błyskawicznie.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "Pole, w którym siedem kulek zwisa z dwóch niebieskich kulek przy suficie. Strzał dopełnia niebieską grupę trzech, obwiedzioną limonkową ramką, a siedem zwisających kulek ma pomarańczowe przerywane obramowanie.",
          caption:
            "Pęknięcie trzech niebieskich (limonkowa ramka) odcina siedem kulek pod nimi (pomarańczowa przerywana ramka). Na GameLake ten strzał daje 240 punktów przed mnożnikiem poziomu trudności.",
        },
      ],
    },
    {
      heading: "Sufit i linia",
      blocks: [
        {
          type: "p",
          text: "Każdy strzał przybliża do następnego **opadnięcia sufitu**: gdy licznik dojdzie do zera, całe pole obniża się o jeden rząd. Kropki pod wyrzutnią pokazują, ile strzałów zostało, a liczy się **każdy** strzał, także ten, po którym coś pęka.",
        },
        {
          type: "p",
          text: "Jeśli jakakolwiek kulka znajdzie się poniżej przerywanej linii, gra kończy się porażką. Dlatego patrz na **najniższe** kulki, a nie na średnią wysokość pola: pojedyncza kolumna zwisająca na środku dojdzie do linii pierwsza.",
        },
      ],
    },
    {
      heading: "Zamiana i kolejna kulka",
      blocks: [
        {
          type: "p",
          text: "Obok wyrzutni zawsze widzisz **następną** kulkę. Stuknij wyrzutnię (albo naciśnij przycisk zamiany, albo S na klawiaturze), żeby je zamienić. Zamiana jest darmowa i możesz robić ją tyle razy, ile chcesz, zanim strzelisz.",
        },
        {
          type: "p",
          text: "Wyrzutnia ładuje tylko kolory, które **nadal są na polu**. Gdy usuniesz ostatnią kulkę jakiegoś koloru, ten kolor przestaje się pojawiać, więc końcówka planszy robi się łatwiejsza.",
        },
      ],
    },
    {
      heading: "Poziomy trudności i łamigłówka dnia",
      blocks: [
        {
          type: "table",
          head: [
            "Poziom",
            "Kolory",
            "Rzędy na start",
            "Sufit opada co",
            "Linia celowania",
            "Mnożnik punktów",
          ],
          rows: [
            ["Łatwy", "4", "6", "10 strzałów", "Pełna, aż do miejsca przyklejenia", "×1"],
            ["Średni", "5", "7", "7 strzałów", "Średniej długości", "×2"],
            ["Trudny", "6", "8", "6 strzałów", "Krótka", "×3"],
            ["Codziennie", "5", "7", "7 strzałów", "Średniej długości", "×2"],
          ],
          caption:
            "Poziom dnia jest taki sam dla wszystkich graczy, zmienia się o północy i ma własny ranking.",
        },
        {
          type: "p",
          text: "Na łatwym poziomie na start jest też więcej dużych skupisk jednego koloru, więc łatwiej o gotowe trójki. Na trudnym kolory są bardziej wymieszane, a krótsza linia celowania sprawia, że dalekie strzały i odbicia musisz ocenić sam.",
        },
      ],
    },
    {
      heading: "Punkty i gwiazdki",
      blocks: [
        {
          type: "table",
          head: ["Co się dzieje", "Punkty"],
          rows: [
            ["Każda kulka, która pęka", "10"],
            ["Każda kulka, która spada", "20"],
            ["Sześć lub więcej spada jednym strzałem", "+10 za każdą kolejną"],
            ["Oczyszczenie pola", "500 premii"],
          ],
          caption:
            "Całość jest potem mnożona przez mnożnik poziomu: ×1 na łatwym, ×2 na średnim i w łamigłówce dnia, ×3 na trudnym.",
        },
        {
          type: "p",
          text: "Gdy oczyścisz pole, dostajesz też **od jednej do trzech gwiazdek** w zależności od tego, ile strzałów zużyłeś w stosunku do liczby kulek na starcie. Trzy gwiazdki dostaniesz, jeśli zużyjesz nie więcej strzałów niż 30% kulek początkowych, a dwie przy 50%. Na łatwym poziomie, z 51 kulkami na start, to 15 strzałów lub mniej na trzy gwiazdki.",
        },
      ],
    },
    {
      heading: "Pięć wskazówek dla początkujących",
      blocks: [
        {
          type: "ol",
          items: [
            "**Celuj w to, co podtrzymuje resztę.** Rozbicie trzech kulek blisko sufitu może zrzucić całą kępę kulek, za znacznie więcej punktów niż trzy na dole.",
            "**Używaj ścian.** Strzał z odbiciem pozwala wcisnąć kulkę za przeszkody i pod nawisy.",
            "**Sprawdź następną kulkę, zanim strzelisz.** Jeśli obecna nie ma dobrego miejsca, zamień.",
            "**Odkładaj kłopotliwe kolory** przy kulkach tego samego koloru albo na bokach, nigdy na środku, gdzie blokują kolejne strzały.",
            "**Pilnuj licznika.** Tuż przed opadnięciem sufitu zajmij się tym, co zwisa najniżej.",
          ],
        },
        {
          type: "p",
          text: "Więcej o strzałach z odbiciem, planowaniu na dwie kulki do przodu i zdobywaniu trzech gwiazdek znajdziesz w naszym [poradniku ze wskazówkami do kulek](/guides/bubble-shooter-tips/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak grać w kulki (Bubble Shooter)?",
      "Wymierz wyrzutnią i strzelaj kulkami w pole gry. Gdy kulka połączy się z co najmniej dwiema innymi tego samego koloru, grupa pęka, a kulki, które zostaną bez podparcia, spadają. Oczyść całe pole, zanim jakakolwiek kulka przekroczy linię na dole.",
    ],
    [
      "Ile kulek trzeba połączyć?",
      "Co najmniej trzy tego samego koloru, wliczając kulkę, którą właśnie wystrzeliłeś. Dwie kulki tego samego koloru zostają na polu.",
    ],
    [
      "Dlaczego kulki spadają, choć nie pękły?",
      "Kulki muszą być połączone z sufitem przez inne kulki. Gdy rozbijesz te, które trzymały grupę, wszystko pod nimi odpada, niezależnie od koloru.",
    ],
    [
      "Kiedy opada sufit?",
      "Po ustalonej liczbie strzałów: co 10 na łatwym, co 7 na średnim i w łamigłówce dnia, a co 6 na trudnym. Kropki pod wyrzutnią odliczają strzały.",
    ],
    [
      "Jak zdobyć trzy gwiazdki w kulkach?",
      "Oczyść pole, zużywając nie więcej strzałów niż 30% kulek, od których zaczynałeś. Najlepiej robić to dużymi zrzutami spadających kulek.",
    ],
    [
      "Czy kulki na GameLake są darmowe?",
      "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
