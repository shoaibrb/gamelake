import type { HubText } from "../types";

/** solitaire hub, pl (1013 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Pająk, FreeCell i kilka szybkich na krótką przerwę. Codziennie nowe rozdanie.",
  "chips": [
    "Wszystkie",
    "Klasyczne",
    "Długie",
    "Krótkie",
    "Rozdanie dnia"
  ],
  "card": {
    "h2": "Dzisiejsze rozdania",
    "sub": "Dziś wszyscy dostają te same karty. Zagraj we wszystkie, żeby wydłużyć serię",
    "clock": "Nowe rozdania za"
  },
  "special": [
    {
      "h2": "Wybierz poziom",
      "items": [
        {
          "name": "Pasjans, po jednej karcie",
          "line": "Łatwy, jedna karta naraz"
        },
        {
          "name": "Pasjans, po trzy karty",
          "line": "Po staremu"
        },
        {
          "name": "Pająk, 1 kolor",
          "line": "Spokojny początek"
        },
        {
          "name": "Pająk, 2 kolory",
          "line": "Tu zostaje większość"
        },
        {
          "name": "Pająk, 4 kolory",
          "line": "Prawdziwy sprawdzian"
        },
        {
          "name": "FreeCell",
          "line": "Prawie każde rozdanie da się wygrać"
        }
      ]
    }
  ],
  "moreH2": "Więcej dla miłośników kart",
  "guidesH2": "Poradniki do pasjansów"
},
  md: `# Darmowe pasjanse online

Pasjans to gra karciana, w którą grasz sam, i nie ma tylko jednego. Tu są wszystkie nasze: klasyczny Klondike, który zna każdy, Pająk na dłuższą chwilę, FreeCell, kiedy masz ochotę pomyśleć, i kilka szybkich na krótką przerwę. Są darmowe, nie trzeba niczego pobierać i działają w przeglądarce na telefonie i komputerze.

## Klondike, klasyka

Kiedy większość ludzi mówi pasjans, ma na myśli Klondike, i to jest nasz [[solitaire]]. Masz siedem kolumn, pierwsza karta w każdej odkryta, reszta zakryta. Układasz w dół, na zmianę kolorami, czerwona na czarnej na czerwonej, i przenosisz całe ciągi między kolumnami. Każdy as idzie na górę, na stosy bazowe, a tam budujesz każdy kolor od asa do króla. Kiedy wszystkie 52 karty trafią na miejsce, wygrałeś.

Na poziomie Łatwym odkrywasz karty ze stosu po jednej. Na Średnim i Trudnym po trzy naraz, po staremu, przez co trudniej przejść przez talię. Jeśli tak się nauczyłeś, mamy stronę, która od razu otwiera [pasjansa po trzy karty](#solitaire-turn-3).

## Pasjans Pająk, ten długi

W [[spider]] gra się dwiema taliami i na dziesięciu kolumnach. Zamiast odkładać karty na stosy bazowe po jednej, układasz w jednej kolumnie cały kolor, od króla do asa, a on sam znika ze stołu. Zrób to osiem razy i wygrałeś.

Trudność zależy od liczby kolorów. [Pająk w jednym kolorze](#spider-1-suit) to spokojna gra, w której każda karta pasuje na każdą o jeden wyższą. Dwa kolory, czyli poziom Średni, to miejsce, gdzie zostaje większość graczy. A [Pająk w czterech kolorach](#spider-4-suits) to prawdziwy sprawdzian: może zająć godzinę i przyda ci się każda pusta kolumna, jaką zdobędziesz.

## FreeCell, ten do myślenia

W [[freecell]] wszystkie karty od początku leżą odkryte, więc w tym, co widzisz, nie ma szczęścia. Masz cztery wolne komórki, w których możesz odłożyć kartę na chwilę, i cztery stosy bazowe do zbudowania. Prawie każde rozdanie da się wygrać, dlatego to najuczciwszy pasjans, jaki istnieje. Jeśli przegrasz, to przez ruch, który sam zrobiłeś, i następnym razem go zauważysz.

## Szybkie pasjanse na krótką przerwę

Nie masz dużo czasu? Te trzy zajmują po kilka minut.

[[pyramid]] układa karty w trójkąt. Zdejmuj pary, które dają razem 13 (dama to 12, walet 11, a król schodzi sam), i rozbierz piramidę aż do dołu.

W [[tripeaks]] masz trzy szczyty z kart. Bierz każdą kartę o jeden wyższą albo niższą od karty na stosie i ciągnij serię jak najdłużej. To długie serie dają wygraną.

[[golf]] działa jak TriPeaks, ale karty leżą odkryte w siedmiu kolumnach po pięć. Na Łatwym król i as liczą się jako sąsiedzi, na Trudnym król od razu przerywa serię. Jest krótki i trudniejszy, niż wygląda.

## Mahjong, wersja z kamieniami

[[mahjong]] nie jest grą karcianą, ale gra się w niego samemu i chodzi o to samo: oczyścić stół para po parze. Wybierz dwa wolne, takie same kamienie i znikają. Kamień jest wolny, kiedy nic na nim nie leży, a jeden z jego boków jest odsłonięty. Nasz jest pomalowany jak niebiesko-biała porcelana.

## Codziennie nowe rozdanie

Każdy pasjans tutaj ma rozdanie dnia. O północy wszyscy dostają te same karty, więc możesz zagrać dzisiejsze, a potem porównać czas i liczbę ruchów ze znajomym. Graj codziennie, a twoja seria będzie rosła. Na naszej stronie z [codziennymi łamigłówkami](@daily) są wszystkie razem.

## Utknąłeś? Zapytaj Hopsa

Kiedy nie widzisz żadnego ruchu, dotknij Hopsa, a pokaże ci najlepszy i powie dlaczego. Jest po to, żebyś się uczył, więc wkrótce sam zaczniesz dostrzegać takie ruchy. A jeśli się pomylisz, Cofnij odwraca ruch.

## Pasjans na telefonie i bez internetu

Wszystkie nasze pasjanse są zrobione z myślą o grze palcem. Dotknij karty, a sama trafi na najlepsze miejsce, albo przeciągnij ją tam, gdzie chcesz. Stół dopasowuje się do ekranu, więc karty zostają duże nawet na małym telefonie. Możesz skończyć rozdanie w autobusie, w kolejce albo na przerwie, a niedokończona gra poczeka, aż wrócisz. Jeśli nie masz zasięgu, to nic: pobierz grę raz, a potem zagrasz też bez internetu.

## Rekordy i serie

Jeśli założysz konto, twoje najlepsze czasy i codzienne serie pójdą z tobą na każde urządzenie. Każda gra ma własną tabelę wyników, a ponieważ w rozdaniu dnia wszyscy grają tymi samymi kartami, ranking jest tam naprawdę uczciwy. Rozdania, w których pomagał ci Hops, liczą się jako trening i nie trafiają do tabeli, więc każdy czas na liście to czas, który ktoś zrobił sam.

## Od którego pasjansa zacząć?

- Chcesz po prostu pograć w karty: [[solitaire]] na poziomie Łatwym.
- Masz pół godziny i kubek herbaty: [[spider]] w dwóch kolorach.
- Lubisz gry, które wygrywa się, jeśli dobrze pomyślisz: [[freecell]].
- Pięć minut w autobusie: [[tripeaks]] albo [[pyramid]].
- Wolisz kamienie od kart: [[mahjong]].

## Kilka wskazówek

**Klondike:** najpierw odkrywaj zakryte karty. Ruch, który odsłania kartę, jest prawie zawsze lepszy od takiego, który tylko przekłada karty z miejsca na miejsce.

**Klondike:** nie spiesz się z zapełnianiem pustej kolumny byle jaką kartą. Zostaw ją na króla, najlepiej z przydatnym ciągiem pod spodem.

**Pająk:** kiedy tylko możesz, układaj w tym samym kolorze. Ciągi z mieszanych kolorów wyglądają na postęp, ale nie przeniesiesz ich w całości.

**FreeCell:** każda zajęta wolna komórka utrudnia następny ruch. Zanim odłożysz kartę, zaplanuj kilka ruchów do przodu.

**TriPeaks:** kiedy masz wybór, bierz kartę, która odkrywa zakrytą. Więcej odkrytych kart to dłuższe serie.

## Najczęstsze pytania

**Czy te pasjanse są darmowe?**
Tak. Wszystkie są darmowe i nie potrzebujesz konta. Załóż je, jeśli chcesz, żeby twoje najlepsze czasy i serie były na każdym urządzeniu.

**Czym się różni pasjans, Pająk i FreeCell?**
Pasjans (Klondike) ma zakryte karty i jedną talię. Pająk używa dwóch talii, a w kolumnach układasz całe kolory. FreeCell od początku pokazuje wszystkie karty i daje ci cztery komórki do odkładania kart, więc to prawie same umiejętności.

**Który pasjans jest najtrudniejszy?**
Pająk w czterech kolorach najdłużej się wygrywa. Klondike po trzy karty najtrudniej w ogóle wygrać, bo niektóre rozdania po prostu nie mają rozwiązania.

**Czy każde rozdanie pasjansa da się wygrać?**
Nie każde rozdanie Klondike. Wyjątkiem jest FreeCell: prawie każde rozdanie da się wygrać właściwymi ruchami.

**Czy pasjans działa na telefonie?**
Tak. Dotknij karty, żeby wysłać ją na najlepsze miejsce, albo przeciągnij ją tam, gdzie chcesz. Każda gra działa palcem tak samo dobrze jak myszką.`,
};
export default text;
