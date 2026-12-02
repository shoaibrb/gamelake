import type { GuideSet } from "./types";

const pl: GuideSet = {
  labels: { howToPlay: "Jak grać", tips: "Wskazówki", faq: "Pytania", controls: "Sterowanie", modes: "Tryby" },
  games: {
    starbattle: {
      intro:
        "Graj w Star Battle za darmo: łamigłówka logiczna, w której każdy wiersz, każda kolumna i każdy kolor ma dokładnie jedną gwiazdę, a żadne dwie gwiazdy się nie stykają. Łatwy 6×6, Średni 8×8, Trudny 10×10 i codziennie nowa łamigłówka dnia, wszystkie do rozwiązania samą logiką.",
      howTo: [
        "Postaw jedną gwiazdę w każdym wierszu, każdej kolumnie i każdym kolorowym polu.",
        "Gwiazdy nie mogą się stykać, nawet po skosie.",
        "Dotknij pola raz, by postawić kropkę (tu nie ma gwiazdy), dwa razy, by postawić gwiazdę; przeciągnij, by wykropkować rząd.",
        "Gdy ostatnia gwiazda stanie zgodnie z zasadami, witraż się rozświetli.",
      ],
      tips: [
        "Zacznij od najmniejszych pól: kolor z kilkoma kratkami zawęża miejsce na gwiazdę.",
        "Każda gwiazda wyklucza swój wiersz, kolumnę, kolor i osiem pól dookoła: od razu postaw tam kropki.",
        "Jeśli dwa kolory mieszczą się tylko w tych samych dwóch wierszach, żaden inny kolor nie postawi tam gwiazdy.",
        "Utknąłeś? Dotknij Hopsa, by skorzystać z Naucz mnie: pokaże następny krok i wyjaśni dlaczego.",
      ],
      faq: [
        ["Czym jest Star Battle?", "To łamigłówka logiczna na planszy podzielonej na kolorowe pola. Stawiasz gwiazdy tak, by każdy wiersz, kolumna i pole miały po jednej i żeby się nie stykały."],
        ["Czy to to samo co gra w królowe?", "Ma te same zasady co popularne łamigłówki z królowymi: jedna w wierszu, kolumnie i polu, bez stykania się. Tu nosi swoją oryginalną nazwę, Star Battle."],
        ["Czy trzeba zgadywać?", "Nie. Każda łamigłówka ma jedno rozwiązanie, sprawdzone przez program, który używa tylko logiki."],
        ["Czy jest łamigłówka dnia?", "Tak. Codziennie o północy pojawia się nowa plansza 8×8, taka sama dla wszystkich."],
        ["Do czego służą kropki?", "Kropka oznacza pole, na którym nie może stać gwiazda. Zaznaczanie wykluczonych pól to najszybszy sposób, by zobaczyć, gdzie musi trafić następna."],
      ],
    },
    wordhive: {
      intro:
        "Graj w Słowa z liter za darmo: siedem liter w plastrze miodu, z których układasz jak najwięcej słów, zawsze ze złotą literą w środku. Codziennie nowy ul dnia i dowolnie wiele uli treningowych.",
      howTo: [
        "Dotykaj liter (albo je wpisuj), by ułożyć słowo z co najmniej 4 liter, i naciśnij Zatwierdź.",
        "Każde słowo ma złotą literę ze środka; pozostałe litery mogą się powtarzać.",
        "Słowa z 4 liter dają 1 punkt, dłuższe punkt za literę, a słowo ze wszystkimi siedmioma literami daje 7 punktów więcej.",
        "Awansuj od Nowej w ulu do Królowej ula. Pracowita pszczoła kończy ul, ale możesz grać dalej.",
      ],
      tips: [
        "Szukaj częstych końcówek, np. -ANIE, -OWY, -AĆ czy -EK, z liter ula.",
        "Wymieszaj litery na zewnątrz: nowy układ pokazuje przeoczone słowa.",
        "Szukaj od razu słowa ze wszystkimi siedmioma literami: daje najwięcej punktów.",
        "Dotknij Hopsa, by skorzystać z Naucz mnie: poda dwie pierwsze litery i długość brakującego słowa.",
      ],
      faq: [
        ["Jak się gra w Słowa z liter?", "Układasz słowa z siedmiu liter w plastrze. Każde słowo ma co najmniej 4 litery i literę ze środka."],
        ["Jakie słowa są poprawne?", "Popularne słowa ze słownika i ich odmiany. Imiona, skróty i wulgaryzmy się nie liczą."],
        ["Czy Ą, Ę, Ł, Ó, Ś, Ż to osobne litery?", "Tak. W polskim to osobne litery i w ulu są osobnymi płytkami."],
        ["Czy to za darmo?", "Tak. Graj za darmo w przeglądarce, z nowym ulem każdego dnia."],
        ["Co to jest pangram?", "Słowo, które używa wszystkich siedmiu liter ula przynajmniej raz. Każdy ul ma co najmniej jeden i daje on 7 punktów premii."],
      ],
    },
    tangram: {
      intro:
        "Graj w tangram online za darmo: wypełnij każdy kształt siedmioma klasycznymi elementami, dwoma dużymi trójkątami, średnim, dwoma małymi, kwadratem i równoległobokiem. Setki kształtów, trzy poziomy i codziennie nowy tangram dnia.",
      howTo: [
        "Przeciągnij siedem elementów z tacy do ciemnego kształtu.",
        "Dotknij elementu, by obrócić go o jedną ósmą obrotu; Odbij odwraca równoległobok.",
        "Blisko rogów elementy same się dopasowują.",
        "Kształt jest gotowy, gdy jest cały wypełniony i nic nie wystaje.",
      ],
      tips: [
        "Najpierw połóż dwa duże trójkąty: zakrywają połowę każdego kształtu.",
        "Patrz na ostre kąty 45°: wypełni je tylko trójkąt albo równoległobok.",
        "Kwadrat i małe trójkąty zostaw na ostatnie luki.",
        "Na poziomie Łatwym linie w kształcie pokazują, gdzie idzie każdy element.",
      ],
      faq: [
        ["Z jakich siedmiu elementów składa się tangram?", "Z dwóch dużych trójkątów, średniego trójkąta, dwóch małych trójkątów, kwadratu i równoległoboku, wyciętych z jednego kwadratu."],
        ["Czy trzeba użyć wszystkich elementów?", "Tak. Każdy kształt układa się ze wszystkich siedmiu elementów, bez nakładania."],
        ["Czy jest tylko jedno rozwiązanie?", "Czasem jest ich kilka. Liczy się każde ułożenie, które dokładnie wypełnia kształt."],
        ["Czy tangram jest dobry dla dzieci?", "Tak. Rozwija wyobraźnię przestrzenną, a na Łatwym poziomie widać linie pomocnicze."],
        ["Co to jest tangram?", "Chińska układanka: kwadrat pocięty na siedem płaskich elementów, które układasz bez nakładania, żeby wypełnić kształt. GameLake ma ponad 500 kształtów i tangram dnia taki sam dla wszystkich."],
        ["Czym różnią się poziomy Łatwy, Średni i Trudny?", "Łatwy pokazuje łączenia wewnątrz kształtu, Średni je ukrywa, a Trudny dodatkowo obraca elementy na tacy, więc kąt każdego znajdujesz sam."],
      ],
    },
    spotdiff: {
      intro:
        "Graj w Znajdź różnice za darmo online: dwa obrazki wyglądają tak samo, ale kilka rzeczy się zmieniło. Dotknij każdej różnicy na którymkolwiek obrazku, by przejść poziom. Poziomy nigdy się nie powtarzają i grasz w stylu, który nosisz: Komiks z gazety, Pracownia akwareli albo Diorama z plasteliny.",
      howTo: [
        "Patrz z jednego obrazka na drugi. Czegoś może brakować, coś może mieć inny kolor lub kształt, być większe albo mniejsze, przesunięte, odwrócone, albo może być czegoś więcej lub mniej.",
        "Dotknij różnicy na którymkolwiek obrazku. Kółko zaznaczy ją na obu, a kropki pod spodem liczą, ile zostało.",
        "Błędne dotknięcie dodaje 5 sekund, więc najpierw patrz, potem dotykaj. Znajdź wszystkie, by skończyć poziom.",
        "Łatwy ma 5 większych różnic, Normalny 7, a Trudny 9 mniejszych i subtelniejszych. Wyzwanie dnia to jeden Normalny obrazek dla wszystkich, jedna próba dziennie.",
      ],
      tips: [
        "Działaj pasami: porównaj górę obu obrazków, potem środek, potem dół, po jednej rzeczy.",
        "Najpierw sprawdź kolory, potem policz rzeczy (książki, kwiaty, świeczki), potem zobacz, w którą stronę są zwrócone.",
        "Na Trudnym szukaj drobnych zmian: podobny kolor, coś trochę mniejszego, jedna książka mniej.",
        "Utknąłeś? Dotknij Hopsa: zakreśli miejsce, gdzie kryje się różnica. Ta gra nie trafi do rankingu.",
      ],
      faq: [
        ["Jak grać w znajdź różnice?", "Porównaj dwa prawie identyczne obrazki i dotknij każdego miejsca, w którym się różnią. Znajdź wszystkie, by skończyć; błędne dotknięcie dodaje 5 sekund."],
        ["Ile jest różnic?", "Łatwy ma 5, Normalny 7, a Trudny 9. Obrazek dnia ma 7."],
        ["Czy poziomy się powtarzają?", "Nie. Każdy poziom ma własną scenę i własne różnice: poziom 12 jest taki sam dla wszystkich, ale nigdy taki jak poziom 13."],
        ["Jak odblokować inne style?", "Komiks z gazety jest za darmo. Pracownia akwareli otwiera się na poziomie 10, a Diorama z plasteliny na 20; wybierz je na karcie startowej albo w Profil › Nagrody."],
        ["Czy mogę grać ze znajomymi?", "Tak. Online 2–4 graczy dzieli jeden obrazek: kto pierwszy dotknie różnicy, ten ją zdobywa, a błędne dotknięcie zamraża na 2 sekundy. Wygrywa ten, kto znajdzie najwięcej."],
      ],
    },
    hidden: {"intro": "Zagraj w ukryte przedmioty za darmo online: zatłoczony obrazek i lista rzeczy do znalezienia. Przybliż, przejrzyj półki i zajrzyj pod stoły, a potem dotknij każdej rzeczy, gdy ją zobaczysz. Poziomy nigdy się nie powtarzają i grasz w trzech stylach do odblokowania.", "howTo": ["Wybierz poziom: Łatwy ukrywa 6 rzeczy, Średni 8, a Trudny 10, mniejszych i lepiej schowanych.", "Spójrz na listę i szukaj na obrazku. Rozsuń palce albo użyj kółka, by przybliżyć, i przeciągnij, by się rozejrzeć; mała mapa pokazuje, gdzie jesteś.", "Dotknij rzeczy, gdy ją zobaczysz. Zostanie odhaczona na liście i zakreślona na obrazku.", "Złe dotknięcie dolicza 5 sekund. Znajdź wszystko, by ukończyć poziom."], "tips": ["Przeglądaj każdą półkę, ladę i podłogę od lewej do prawej, zamiast patrzeć wszędzie naraz.", "Szukaj kształtu, nie koloru: rzeczy mogą mieć dowolny kolor.", "Rzecz może stać za inną: jeśli jest w połowie zasłonięta, zwykle widać jej górę.", "Utknąłeś? Dotknij Hopsa: zakreśli obszar, w którym jest jedna rzecz, a poziom liczy się jako trening."], "faq": [["Czy ta gra w ukryte przedmioty jest darmowa?", "Tak. Wszystkie poziomy, obrazek dnia i gra online są za darmo, bez pobierania."], ["Czy poziomy się powtarzają?", "Nie. Każdy poziom powstaje w jednej z 30 scen, z innym bałaganem i innymi rzeczami do znalezienia."], ["Czy mogę grać ze znajomymi?", "Tak. Online od 2 do 4 osób szuka na tym samym obrazku; kto pierwszy dotknie rzeczy, ten ją zdobywa, a błąd zamraża cię na 2 sekundy."], ["Jak odblokować inne style?", "Targ naklejek jest darmowy; Sklep z osobliwościami otwiera się na 10. poziomie, a Rysunki ołówkiem na 20."]]},
    applegame: {
      intro:
        "Zagraj za darmo w Grę w Jabłka: przeciągnij ramkę nad jabłkami, których liczby dają razem dokładnie 10, a wypadną ze skrzynki. Masz 2 minuty, by zebrać jak najwięcej jabłek ze skrzynki ze 170 sztukami.",
      howTo: [
        "Naciśnij skrzynkę i przeciągnij, by narysować ramkę. Liczy się każde jabłko, którego środek jest w ramce.",
        "Jeśli liczby w ramce dają dokładnie 10, jabłka wypadają, a każde jest punktem. Każda inna suma nic nie robi.",
        "Ramka może objąć dwa jabłka albo dziesięć: 1 + 9, 2 + 3 + 5 i 1 + 1 + 2 + 2 + 4 są w porządku. Puste miejsca się nie liczą.",
        "Tryb klasyczny daje 2 minuty. Na luzie nie ma zegara i kończy się, gdy żadna ramka nie daje 10. Wyzwanie dnia to ta sama skrzynka dla wszystkich, a złote jabłka liczą się podwójnie.",
      ],
      tips: [
        "Najwięcej dają duże ramki z wieloma małymi liczbami: bierz je, póki małe liczby są obok siebie.",
        "Łatwe pary (9 + 1, 8 + 2) zostaw na później; rzadko w czymś przeszkadzają.",
        "Zebrane jabłka zostawiają luki, a ramka może przejść nad luką i połączyć jabłka, które były daleko.",
        "Dotknij Hopsa, by użyć Naucz mnie: obrysuje ramkę, która daje 10, i powie sumę.",
      ],
      faq: [
        ["Jak grać w grę w jabłka?", "Przeciągnij ramkę nad jabłkami tak, by ich liczby dawały dokładnie 10. Te jabłka znikają, a każde daje punkt. Zbierz jak najwięcej w 2 minuty."],
        ["Jaki wynik jest dobry?", "60 jabłek daje jedną gwiazdkę, 90 dwie, a 120 trzy. Opróżnienie całej skrzynki zdarza się bardzo rzadko."],
        ["Czy ramka może przechodzić przez puste miejsca?", "Tak. Liczą się tylko jabłka, które są jeszcze w ramce, więc może ona przechodzić nad lukami."],
        ["Czy mogę zagrać ze znajomym?", "Tak. Wyzwij znajomego online: oboje dostajecie tę samą skrzynkę, a wygrywa ten, kto zbierze więcej jabłek w 2 minuty."],
      ],
    },
    reaction: {
      intro:
        "Sprawdź swój czas reakcji za darmo: poczekaj, aż ekran zmieni się z czerwonego na zielony, i dotknij jak najszybciej. Po pięciu próbach zobaczysz swój średni czas reakcji w milisekundach. Większość ludzi mieści się między 200 a 300 ms.",
      howTo: [
        "Dotknij, aby zacząć. Ekran robi się czerwony: nie ruszaj się i czekaj.",
        "Po losowym czasie zmienia się na zielony. Dotknij (albo naciśnij klawisz), gdy tylko to zobaczysz.",
        "Jeśli dotkniesz, gdy ekran jest jeszcze czerwony, próba liczy się jako za wcześnie. Pięć prób to jeden test, a wynikiem jest twoja średnia.",
        "Wybierz test na karcie startowej: Wzrok (z czerwonego na zielony), Słuch (dotknij, gdy usłyszysz sygnał) albo Celność (dotknij celu, który pojawia się gdzieś na ekranie).",
      ],
      tips: [
        "Patrz na środek ekranu, nie na palec, i trzymaj palec tuż nad szybką.",
        "Nie zgaduj momentu: czas oczekiwania za każdym razem jest inny, a za wczesne dotknięcie kosztuje próbę.",
        "Komputer z myszką lub klawiaturą jest zwykle o kilka milisekund szybszy niż ekran dotykowy.",
        "Większość ludzi szybciej reaguje na dźwięk niż na obraz. Spróbuj obu i porównaj.",
      ],
      faq: [
        ["Jaki czas reakcji jest dobry?", "W teście Wzrok poniżej 200 ms to bardzo szybko, 200–250 ms szybko, a większość ludzi ma średnią między 250 a 300 ms."],
        ["Dlaczego mój czas zmienia się z próby na próbę?", "Wpływ mają uwaga, zmęczenie i urządzenie. Dlatego test bierze średnią z pięciu prób, a nie najlepszą."],
        ["Czy telefon wpływa na wynik?", "Trochę. Ekrany i panele dotykowe dodają kilka milisekund. Porównuj czasy na tym samym urządzeniu."],
        ["Czy mogę zmierzyć się ze znajomym?", "Tak. Wyzwij znajomego online: oboje dostajecie te same pięć sygnałów w tej samej chwili, a wygrywają szybsze dotknięcia."],
      ],
    },
    wordtiles: {
      intro:
        "Zagraj za darmo w Słowne Kafelki: klasyczną planszową grę w słowa, w której z siedmiu płytek z literami układasz słowa jak w krzyżówce. Kładź płytki w jednej linii, tak by łączyły się ze słowami na planszy, trafiaj w kolorowe pola, które podwajają albo potrajają literę lub całe słowo, a za wyłożenie wszystkich siedmiu płytek w jednym ruchu dostaniesz 50 punktów premii. Graj z Hopsem na poziomie Łatwym, Normalnym albo Trudnym, podawaj jeden telefon we dwoje z ukrytymi płytkami albo graj online w 2–4 osoby przez link. Każde słowo jest sprawdzane w słowniku języka strony, a worek miesza się raz na początku, tak samo uczciwie dla wszystkich.",
      howTo: [
        "Wybierz poziom Hopsa, 2 graczy na jednym urządzeniu albo Online i naciśnij Graj. Dostajesz siedem płytek; pierwsze słowo przechodzi przez gwiazdę na środku.",
        "Przeciągaj płytki ze stojaka na planszę albo dotknij płytki, a potem pola. Dotknij położonej płytki, by ją zabrać. Płytki z jednego ruchu leżą w jednym rzędzie albo kolumnie, bez przerw.",
        "Przycisk Ułóż pokazuje, ile jest wart ruch. Naciśnij go: każde nowe słowo jest sprawdzane i liczone, a stojak uzupełnia się z worka.",
        "Utknąłeś? Wymień kilka płytek (gdy w worku jest ich co najmniej siedem) albo spasuj. Gdy worek jest pusty i ktoś wyłoży ostatnią płytkę, gra się kończy, a wygrywa najwyższy wynik.",
      ],
      tips: [
        "Jasnoniebieskie pole podwaja literę, ciemnoniebieskie ją potraja, jasnoróżowe podwaja słowo, a różowe je potraja. Najcenniejszą literę kładź na polu literowym, które tworzy dwa słowa.",
        "Krótkie słowa ułożone wzdłuż innego liczą się podwójnie: każda płytka tworzy też małe słowo w poprzek.",
        "Trzymaj stojak w równowadze: mniej więcej trzy samogłoski i cztery spółgłoski. Stojak pełen powtórzeń wymień wcześnie.",
        "Nie otwieraj następnemu graczowi pola potrójnego słowa. Jeśli ruch zostawia je w zasięgu, poszukaj spokojniejszego miejsca.",
        "Wszystkie siedem płytek naraz to 50 punktów więcej: trzymaj częste litery jak A, I i E i celuj w słowo z siedmiu liter.",
      ],
      faq: [
        ["Jak grać w Słowne Kafelki?", "Na zmianę układacie słowa na planszy 15 × 15 z siedmiu płytek na stojaku. Płytki leżą w jednej linii i łączą się ze słowami na planszy, pierwsze słowo przechodzi przez gwiazdę, a każde słowo musi być w słowniku. Kolorowe pola mnożą punkty, wygrywa najwyższy wynik."],
        ["Do czego służy blank?", "W worku są dwa blanki. Blank staje się literą, którą wybierzesz przy kładzeniu, ale jest wart 0 punktów."],
        ["Kiedy kończy się gra?", "Gdy worek jest pusty i ktoś wyłoży ostatnią płytkę: dostaje punkty z płytek, które zostały innym, a oni je tracą. Gra kończy się też po sześciu ruchach z rzędu bez punktów."],
        ["Jakie słowa są dozwolone?", "Słowa z listy słów języka strony: zwykłe słowa i ich częste formy, co najmniej dwuliterowe. Bez imion, skrótów i wulgaryzmów."],
        ["Czy mogę grać online ze znajomymi?", "Tak. Naciśnij Online na karcie startowej, żeby założyć stół i wysłać link, albo użyj szybkiej gry. 2–4 osoby, 90 sekund na ruch; gdy czas minie, ruch przepada, a puste miejsca zajmuje Hops."],
        ["Czy to jest darmowe?", "Tak, za darmo na telefonie i komputerze, bez konta i pobierania."],
      ],
    },
    wordchain: {
      intro:
        "Zagraj za darmo w łańcuch słów: powiedz słowo zaczynające się na ostatnią literę poprzedniego, bez powtórzeń i w 15 sekund. Graj z Hopsem na poziomie Łatwym, Normalnym lub Trudnym, podawaj telefon między 2 a 4 graczy albo spróbuj wyzwania dnia: to samo słowo startowe dla wszystkich i 60 sekund na najdłuższy łańcuch.",
      howTo: [
        "Wybierz poziom Hopsa albo liczbę graczy na jednym urządzeniu i naciśnij Graj.",
        "Wpisz słowo zaczynające się na czerwoną literę z końca ostatniego słowa i naciśnij Enter.",
        "Hops (lub następny gracz) odpowiada słowem na twoją ostatnią literę i tak dalej.",
        "Gdy skończy się czas, poddasz się albo zostawisz rywala bez słowa, łańcuch się kończy. Długie słowa dostają większe pieczęcie.",
      ],
      tips: [
        "Kończ na literach, na które zaczyna się mało słów, jak y. Hops też ma tylko 15 sekund.",
        "Miej w głowie kilka pewnych słów na częste litery, jak a i e, żeby nigdy nie utknąć.",
        "Długie słowa dają więcej punktów, ale krótkie z trudną końcówką może wygrać grę.",
        "Na Trudnym Hops może zagrać słowo-pułapkę, po którym prawie nic nie pasuje. Pomyśl, gdzie zostawia go twoje słowo.",
      ],
      faq: [
        ["Jakie słowa są dozwolone?", "Słowa ze słownika gry, co najmniej trzyliterowe. Imiona i powtórzenia się nie liczą."],
        ["Czy polskie znaki mają znaczenie?", "Nie. ą liczy się jak a, ł jak l, więc po słowie na ą można zacząć od a."],
        ["Co to jest słowo-pułapka?", "Słowo, po którym nie pasuje żadne słowo ze słownika. Na Łatwym i Normalnym jest odrzucane, żeby gra była uczciwa; na Trudnym wolno nim zagrać."],
        ["Czy jest wyzwanie dnia?", "Tak. Każdego dnia wszyscy dostają to samo słowo startowe, a ty układasz łańcuch sam przez 60 sekund. Twoje punkty trafiają do rankingu dnia."],
        ["Czy mogę grać w łańcuch słów online ze znajomymi?", "Tak. Na karcie startowej wybierz Online, aby otworzyć stół i wysłać znajomym link, albo wybierz Szybka gra, żeby zagrać z kimś, kto gra w twoim języku. Od 2 do 4 osób gra po kolei; gdy skończy ci się czas albo się poddasz, odpadasz, a wygrywa ostatnia osoba w grze. Hops zajmuje wolne miejsca."],
      ],
    },
    arrowwords: {
      intro:
        "Rozwiązuj krzyżówki panoramiczne za darmo online: hasła są w środku diagramu, a każde pole z hasłem pokazuje strzałką słowo, które opisuje, poziomo albo pionowo. Wybierz poziom Łatwa, Średnia lub Trudna (diagramy 9, 11 i 13 pól), rozwiąż krzyżówkę dnia, taką samą dla wszystkich, albo zmierz się ze znajomym: dostajecie tę samą krzyżówkę, a wygrywa ten, kto pierwszy wypełni ją bez błędów. Bez konta i bez pobierania.",
      howTo: [
        "Dotknij niebieskiego pola z hasłem albo białego pola, żeby wybrać słowo. Strzałka pokazuje, gdzie słowo się zaczyna i w którą stronę biegnie: → poziomo, ↓ pionowo.",
        "Wpisz odpowiedź z klawiatury. Pola słowa robią się żółte, a kursor sam przechodzi dalej po każdej literze.",
        "Dotknij tego samego pola jeszcze raz albo naciśnij spację, żeby przejść między słowem poziomym i pionowym. Tab przechodzi do następnego słowa.",
        "Wypełnij wszystkie pola. Gdy diagram jest pełny, gra go sprawdza: błędne litery są przekreślone na czerwono, a diagram bez błędów jest rozwiązany.",
      ],
      tips: [
        "Zacznij od krótkich słów: odpowiedzi z dwóch, trzech liter dają litery dłuższym słowom, które je krzyżują.",
        "Polskie litery wpisuje się w osobnych polach: Ą, Ę, Ł czy Ż to osobne litery.",
        "Na komputerze przycisk Sprawdź przekreśla błędne litery, ale nic nie zdradza.",
        "Dalej utknąłeś? Dotknij twarzy Hopsa, a wpisze jedną dobrą literę. Krzyżówka liczy się wtedy jako trening.",
      ],
      faq: [
        ["Jak rozwiązywać krzyżówkę panoramiczną?", "Wybierz hasło, idź za strzałką i wpisz słowo w pola, które wskazuje. Słowa krzyżują się jak w zwykłej krzyżówce, więc każda odpowiedź pomaga w innych."],
        ["Czy to jest za darmo?", "Tak. Wszystkie krzyżówki są za darmo, bez konta i bez pobierania, na telefonie i komputerze."],
        ["Czy codziennie jest nowa krzyżówka?", "Tak. Każdego dnia wszyscy dostają tę samą krzyżówkę 9 × 9. Masz jedną próbę."],
        ["Jak działa wyzwanie?", "Wybierz Wyzwanie, wyślij link albo użyj szybkiej gry. Dostajecie tę samą krzyżówkę w tej samej chwili, a wygrywa, kto pierwszy wypełni ją bez błędów."],
      ],
    },
    guessfootballer: {
      intro:
        "Zagraj za darmo w Zgadnij Piłkarza: codziennie w teczce skauta czeka tajemniczy piłkarz, a ty masz 8 prób, żeby go znaleźć. Każde wpisane nazwisko daje pięć wskazówek: kraj, liga, klub, pozycja i rok urodzenia. Zielony to to samo, pomarańczowy to blisko, a strzałki mówią, czy jest młodszy, czy starszy. Codziennie nowy piłkarz dla wszystkich, tryb bez limitu, a ZAGRAJ MECZ stawia cię przeciw rywalowi szukającemu tego samego piłkarza: wygrywa mniej prób.",
      howTo: [
        "Wpisz nazwisko piłkarza i wybierz go z listy. W teczce są tylko piłkarze klubów Premier League, LaLigi, Serie A, Bundesligi i Ligue 1.",
        "Przeczytaj pięć pól. Zielony z ✓ to trafienie. Pomarańczowy to blisko: ta sama konfederacja, urodzony do 2 lat różnicy albo klub, w którym kiedyś grał.",
        "Pole roku ma strzałkę: w górę znaczy urodzony później, w dół wcześniej.",
        "Masz 8 prób. Hops daje dwie podpowiedzi dziennie: numer na koszulce, a potem pierwszą literę nazwiska.",
      ],
      tips: [
        "Zacznij od znanego piłkarza z dużej ligi: jedna próba pokaże ligę, pozycję i wiek.",
        "Gdy liga jest zielona, próbuj piłkarzy z różnych klubów tej ligi i patrz na pole klubu: pomarańczowy znaczy, że tam grał.",
        "Pozycja jest trafiona albo nie: wybieraj próby, które sprawdzą też niepewną pozycję.",
        "W meczu czas liczy się tylko przy tej samej liczbie prób: myśl przed każdym nazwiskiem.",
      ],
      faq: [
        ["Jak grać w Zgadnij Piłkarza?", "Wpisz piłkarza z pięciu największych lig Europy, a gra pokaże, jak blisko jest tajemniczego: kraj, liga, klub, pozycja i rok urodzenia. Znajdź go w 8 próbach."],
        ["Skąd jest lista piłkarzy?", "Z Wikidata, wolnej bazy wiedzy: ponad 2000 piłkarzy z obecnym klubem w pięciu wielkich ligach."],
        ["Czy to za darmo?", "Tak, na telefonie i komputerze, bez pobierania. ZAGRAJ MECZ znajdzie rywala w kilka sekund."],
      ],
    },
    footballbingo: {
      intro:
        "Zagraj za darmo w Piłkarskie Bingo: co 7 sekund wypada naklejka z piłkarzem, a ty przyklejasz ją na stronę albumu z 16 polami. Każde pole czegoś wymaga: klubu, w którym grał, kraju, ligi, w której gra teraz, pozycji, dekady urodzenia albo trofeum jak mistrzostwo świata czy Liga Mistrzów. Wypełnij stronę, zanim stracisz 3 życia. Codziennie jest nowa strona dla wszystkich, a ZAGRAJ MECZ stawia cię przeciw rywalowi z tą samą stroną i paczką.",
      howTo: [
        "Otwórz paczkę. Tablica LED pokazuje aktualną naklejkę, jej 7-sekundowy zegar i ile z 24 naklejek już wypadło.",
        "Przeciągnij naklejkę na pasujące pole albo dotknij pola. Klub liczy się, jeśli gra tam teraz lub grał wcześniej; liga to obecna.",
        "Złe pole drze jedno z 3 żyć. Za wolno i naklejka wraca na spód paczki; za drugim razem odpada.",
        "Dwie zamiany od razu odsyłają naklejkę. Każda dobra naklejka z rzędu podnosi serię do x5.",
      ],
      tips: [
        "Najpierw wypełniaj trudne pola: mały klub albo trofeum pasuje do niewielu piłkarzy.",
        "Każde pole ma w paczce co najmniej jednego swojego piłkarza.",
        "Złe pole nie zatrzymuje zegara: w razie wątpliwości zamiana kosztuje mniej niż życie.",
      ],
      faq: [
        ["Jak grać w piłkarskie bingo?", "Co 7 sekund wypada piłkarz, a ty przyklejasz go na pasujące pole: klub, kraj, liga, pozycja, dekada albo trofeum. Wypełnij 16 pól, zanim stracisz 3 życia."],
        ["Czy codziennie jest nowe bingo?", "Tak. Strona dnia jest taka sama dla wszystkich i masz jedną próbę."],
      ],
    },
    goalkeeper: {
      intro:
        "Graj za darmo w Bramkarza online: stoisz w bramce przy jupiterach w deszczowy wieczór, a kolejni strzelcy próbują cię pokonać jeden po drugim. Każdy nabiega inaczej, a rozbieg to twoja najlepsza wskazówka: długi rozbieg oznacza siłę, wolny strzał plasowany albo podcinkę, rozbieg pod kątem podkręca piłkę na zewnątrz. Rzucaj się, łap, zbieraj płaskie piłki z murawy albo wybijaj strzał w okienko obok słupka. Trzy gole i twoja gra się kończy. GRAJ znajduje ci rywala, który broni dokładnie tych samych strzałów: wygrywa ten, kto obroni więcej.",
      howTo: [
        "Na telefonie trzymaj go poziomo i przesuń palcem od bramkarza w stronę, w którą leci piłka: im dłuższy ruch, tym dalej się wyciąga. Krótkie dotknięcie sprawia, że się powiększa przy strzale w środek.",
        "Na komputerze naciśnij strzałki albo W A S D (dwie naraz na róg, na przykład w górę i w lewo), kliknij miejsce w bramce, które chcesz zasłonić, albo naciśnij Spację, żeby się powiększyć.",
        "Możesz zdecydować przed strzałem: bramkarz wybiera stronę i rusza w chwili, gdy strzelec kopie piłkę. Jeśli poczekasz na strzał, rusza od razu, trochę szybciej, gdy piłka jest już blisko, ale tylko do pewnej granicy.",
        "Dwie rękawice na piłce ją łapią: chwyt, chwyt w locie albo piłka zebrana z ziemi. Jedna rękawica albo końcówki palców ją odbijają. Wybicie obok słupka albo nad poprzeczką to też obrona.",
        "Każda obrona to 100 punktów; złapana piłka dodaje 30, obrona końcówkami palców 50, a obrona w okienku 50. Obrony z rzędu podnoszą mnożnik serii aż do pięciu razy.",
      ],
      tips: [
        "Patrz na biodra strzelca w ostatnich krokach. Zwykle pokazują, gdzie poleci piłka, ale biodra Cwaniaka kłamią: przeciw niemu czekaj na strzał.",
        "Płaskie strzały przy słupku najtrudniej sięgnąć. Przeciw Lisowi pola karnego kładź się wcześnie, nie późno.",
        "Strzały z dystansu drgają i opadają na końcu. Nie rzucaj się przy pierwszym spojrzeniu na piłkę: daj jej chwilę.",
        "Piłkę, której nie złapiesz, lepiej wybić na bok niż z powrotem w środek. Celuj w skok trochę na zewnątrz toru lotu.",
        "Obrona dnia ma piętnaście strzałów, takich samych dla wszystkich. Hops może pokazać, gdzie każdy strzał przetnie linię, ale wtedy twoja gra liczy się jako trening.",
      ],
      faq: [
        ["Jak się gra w grę bramkarz?", "Przesuń palcem (na telefonie) albo użyj strzałek lub kliknięcia (na komputerze), żeby rzucić się w stronę strzału, a dotknij albo naciśnij Spację, żeby się powiększyć. Broń jak najwięcej strzałów z rzędu; trzy gole kończą grę."],
        ["Czy codziennie jest nowe wyzwanie dla bramkarza?", "Tak. Obrona dnia daje wszystkim te same piętnaście strzałów raz dziennie, a twoje punkty trafiają do dziennego rankingu."],
        ["Z kim gram?", "GRAJ znajduje ci rywala, który dostaje dokładnie te same strzały co ty; wygrywa ten, kto obroni więcej, a wynik liczy się w rankingu online. Zagraj ze znajomym daje ci kod do wysłania komuś, kogo znasz."],
        ["Czy to jest darmowe?", "Tak. Bramkarz jest darmowy na telefonie i komputerze, bez pobierania i bez rejestracji."],
      ],
    },
    footballquiz: {
      intro:
        "Zagraj za darmo w Quiz Piłkarski: serię rzutów karnych, w której każdy strzał to pytanie o piłkarzy. Cztery odpowiedzi są w czterech rogach bramki; dobra to gol, zła i bramkarz broni. Pytania dotyczą klubów, reprezentacji, lig, pozycji, wieku, kadr oraz zwycięzców mistrzostw świata i Ligi Mistrzów. Wykonaj dzisiejsze dziesięć karnych albo zagraj mecz: po pięć strzałów, potem nagła śmierć.",
      howTo: [
        "Przeczytaj pytanie i dotknij odpowiedzi w rogu, w który chcesz strzelić. Na komputerze działają też klawisze 1–4.",
        "Masz 8 sekund na strzał. Dobra odpowiedź to gol, zła lub brak to obrona.",
        "W meczu strzelacie na zmianę. Przy strzale rywala odpowiedz dobrze przed nim, a obronisz.",
        "Po pięciu strzałach wygrywa ten, kto strzelił więcej; przy remisie nagła śmierć.",
      ],
      tips: [
        "Pytania o kluby liczą wszystkie kluby, w których grał.",
        "Liga to ta, w której gra teraz.",
        "Przy strzale rywala liczy się szybkość.",
      ],
      faq: [
        ["Jak działają karne w quizie?", "Każdy karny to pytanie z czterema odpowiedziami w rogach. Dobra to gol, zła to obrona."],
        ["Czy codziennie jest nowy quiz?", "Tak, dziesięć tych samych karnych dla wszystkich, jedna próba dziennie."],
      ],
    },
    gkquiz: {
      intro:
        "Zagraj za darmo w quiz wiedzy ogólnej: dziesięć pytań dziennie z nauki, historii, geografii, sztuki i książek, sportu, przyrody, jedzenia i kosmosu. Każde pytanie ma cztery odpowiedzi i 15 sekund; dobra odpowiedź to 100 punktów i do 50 więcej za szybkość, a po każdej pojawia się ciekawostka. Dzisiejszy quiz jest taki sam dla wszystkich i zmienia się o północy, rundy treningowe są zawsze otwarte, a ZAGRAJ MECZ stawia cię przeciw rywalowi z tymi samymi dziesięcioma pytaniami.",
      howTo: [
        "Przeczytaj pytanie i dotknij jednej z czterech odpowiedzi, zanim skończy się czas. Na komputerze możesz też wciskać klawisze 1–4.",
        "Dobra odpowiedź to 100 punktów i do 50 więcej za szybkość. Zła albo brak odpowiedzi nic nie daje.",
        "Po każdej odpowiedzi dobra robi się zielona i pojawia się ciekawostka. Dotknij Dalej, by przejść do kolejnej.",
        "Raz dziennie Hops może skreślić dwie złe odpowiedzi w dzisiejszym quizie albo w treningu. Trafienie z jego pomocą liczy się za pół.",
      ],
      tips: [
        "Odpowiadaj, gdy tylko masz pewność: premia za szybkość spada co sekundę i przez dziesięć pytań robi różnicę.",
        "Przeczytaj wszystkie cztery odpowiedzi przed dotknięciem. Złe wyglądają na dobre, jak sąsiedni kraj albo malarz z tej samej epoki.",
        "Zostaw pomoc Hopsa na trudny temat: masz ją tylko raz dziennie.",
        "Indeks na komputerze (albo karta końcowa na telefonie) pokazuje, które tematy ci poszły. Trenuj te, w których się pomyliłeś.",
      ],
      faq: [
        ["Jak działa quiz wiedzy ogólnej?", "Codziennie jest dziesięć pytań z ośmiu tematów, każde z czterema odpowiedziami i 15 sekundami. Dobra odpowiedź to 100 punktów plus do 50 za szybkość, więc maksimum to 1500."],
        ["Czy codziennie są nowe pytania?", "Tak. Dzisiejsze dziesięć pytań jest takich samych dla wszystkich i zmienia się o północy. 200 pytań przechodzi w nowej kolejności w każdej rundzie, więc przez tygodnie nie zobaczysz powtórki."],
        ["Czy mogę zagrać ze znajomym?", "Tak. Zagraj ze znajomym daje kod i link; dostajecie te same dziesięć pytań, nawet w różnych językach, a wygrywa więcej punktów."],
        ["Kto pisze pytania?", "Są napisane dla GameLake i sprawdzone w źródłach, z ciekawostką do każdej odpowiedzi. Każde pytanie jest we wszystkich dwunastu językach strony."],
      ],
    },
    footballgrid: {
      intro:
        "Zagraj za darmo w Football Grid: piłkarskie kółko i krzyżyk, w którym każde pole to pytanie. Każdy wiersz i każda kolumna to kraj, klub albo osiągnięcie, na przykład mistrzostwo świata, a ty podajesz piłkarza, który pasuje do obu. Codziennie wychodzi nowa plansza dla wszystkich, im rzadsze odpowiedzi, tym lepszy wynik, a ZAGRAJ MECZ stawia cię przeciw rywalowi w meczu 1 na 1, w którym wygrywają trzy pola w rzędzie.",
      howTo: [
        "Dotknij pustego pola. Odznaki nad kolumną i na początku wiersza mówią, czego potrzeba: klubu w barwach koszulki, flagi kraju albo trofeum.",
        "Wpisz nazwisko i wybierz je z listy. Liczy się, jeśli grał w klubie (kiedykolwiek w karierze), reprezentuje kraj albo zdobył trofeum.",
        "Plansza dnia daje dwanaście prób na dziewięć pól: złe nazwisko zabiera próbę, a każdego piłkarza można użyć raz.",
        "ZAGRAJ MECZ znajduje przeciwnika. Gracie na zmianę: dotknij wolnego pola i podaj piłkarza, żeby je zająć. Złe nazwisko albo 20 sekund ciszy oddaje ruch, a wygrywają trzy w rzędzie (albo więcej pól).",
      ],
      tips: [
        "Zacznij od pola, które znasz najlepiej. Każde wypełnione pole otwiera planszę i zostawia próby na trudne.",
        "Pomyśl o piłkarzach, którzy często zmieniali kluby: wędrowny napastnik może pasować do dwóch klubów naraz.",
        "Rzadkość to odsetek graczy, którzy wybrali to samo nazwisko. Gwiazda jest pewna, zapomniany zawodnik daje więcej.",
        "W meczu środkowe pole leży w czterech liniach: zajmij je wcześnie i zablokuj pole potrzebne rywalowi, zanim zaczniesz własną linię.",
      ],
      faq: [
        ["Jak grać w piłkarskie kółko i krzyżyk?", "Każde pole leży na skrzyżowaniu wiersza i kolumny. Podaj piłkarza pasującego do obu, na przykład Brazylijczyka z Realu Madryt. Na planszy dnia wypełniasz dziewięć pól; w meczu dwóch graczy zajmuje pola na zmianę i wygrywają trzy w rzędzie."],
        ["Skąd jest lista piłkarzy?", "Z Wikidanych i list zwycięzców mistrzostw świata i Ligi Mistrzów z Wikipedii: ponad 23 000 piłkarzy, którzy grali w 48 największych klubach."],
        ["Co znaczy procent?", "Pokazuje, ilu dzisiejszych graczy wybrało tego piłkarza do tego pola. 5% lub mniej to rzadki wybór, a twoja rzadkość sumuje wszystkie pola (100 za pudło): im mniej, tym lepiej."],
        ["Czy to darmowe i kto jest moim rywalem?", "Gra jest darmowa na telefonie i komputerze, bez pobierania. ZAGRAJ MECZ znajduje rywala w kilka sekund, a Zagraj ze znajomym daje kod do wysłania."],
      ],
    },
    colorlines: {
      intro:
        "Zagraj w kulki za darmo online: przesuwaj szklane kulki po planszy 9 × 9 i ustawiaj pięć lub więcej kulek jednego koloru w rzędzie, kolumnie albo po skosie, żeby je zbić i zdobyć punkty. Każdy ruch, który niczego nie zbija, wpuszcza trzy nowe kulki, więc plansza powoli się zapełnia. Wybierz poziom Łatwy, Normalny lub Trudny, zagraj planszę dnia albo wyzwij znajomego na 75 ruchów z tymi samymi kulkami.",
      howTo: [
        "Dotknij kulki, żeby ją podnieść, a potem pustego pola. Kulka dojdzie tylko wtedy, gdy prowadzi tam droga z pustych pól (w górę, w dół, w lewo lub w prawo).",
        "Ustaw pięć lub więcej kulek tego samego koloru w rzędzie, kolumnie lub po skosie: znikną i dadzą punkty.",
        "Jeśli ruch niczego nie zbije, trzy kulki z podglądu spadną na losowe puste pola.",
        "Gra kończy się, gdy plansza jest pełna. Łatwy ma pięć kolorów, Normalny sześć, a Trudny siedem.",
      ],
      tips: [
        "Trzymaj środek planszy wolny: kulki w rogach trudno przesunąć.",
        "Buduj dwie lub trzy linie naraz, każdą o jedną lub dwie kulki od celu.",
        "Przed ruchem sprawdź trzy następne kulki i zostaw miejsce na nadchodzący kolor.",
        "Utknąłeś? Dotknij twarzy Hopsa: pokaże dobry ruch, ale gra liczy się wtedy jako trening.",
      ],
      faq: [
        ["Jak grać w kulki?", "W każdym ruchu przesuwasz jedną kulkę na puste pole, do którego może dojść. Pięć lub więcej kulek jednego koloru w linii znika i daje punkty. Gdy nic nie zbijesz, wchodzą trzy nowe kulki, a gra kończy się, gdy plansza jest pełna."],
        ["Ile punktów daje linia?", "Pięć kulek daje 10 punktów, sześć 12, siedem 16, osiem 22, a dziewięć 30."],
        ["Czy gra w kulki jest darmowa?", "Tak, za darmo na telefonie i komputerze, bez konta i bez pobierania."],
        ["Jak działa wyzwanie?", "Ty i znajomy dostajecie te same kulki w tych samych miejscach. Każdy gra 75 ruchów, a wygrywa ten, kto ma więcej punktów."],
      ],
    },
    colorbynumber: {
      intro:
        "Graj za darmo w kolorowanki z numerami: wybierz kolor, pomaluj każde pole z jego numerem i patrz, jak pojawia się obrazek. 25 obrazków narysowanych dla GameLake w trzech rozmiarach, nowy obrazek codziennie i tryb, w którym nawet cztery osoby malują jeden obrazek razem.",
      howTo: [
        "Wybierz rozmiar na karcie startowej (20, 32 albo 48 pól na bok) i obrazek z galerii albo naciśnij Zacznij malować.",
        "Dotknij koloru. Jego pola rozjaśnią się delikatnym odcieniem, żeby łatwo je znaleźć.",
        "Dotknij pola z tym numerem, żeby je pomalować, albo przeciągnij po całym fragmencie. Kolor przyjmują tylko pola z właściwym numerem.",
        "Gdy kolor się skończy, wybierze się następny. Pomaluj wszystkie pola, żeby skończyć obrazek.",
      ],
      tips: [
        "Przeciągaj wzdłuż rzędów: jeden ruch maluje wszystkie pasujące pola pod palcem i pomija resztę.",
        "Rozsuń palce, użyj kółka albo klawiszy + i -, żeby przybliżyć duże obrazki 48 × 48; klawisze 1–9 wybierają kolory.",
        "Brakuje ostatnich pól? Dotknij Hopsa: wskaże najbliższe i pokaże je na ekranie.",
        "Postęp zapisuje się przy każdym obrazku, więc możesz zostawić jeden w połowie i wrócić później.",
      ],
      faq: [
        ["Jak działają kolorowanki z numerami?", "Każde pole obrazka ma numer, a każdy numer to kolor z listy. Wybierz kolor, pomaluj wszystkie jego pola, a obrazek pojawi się w miarę wypełniania kolorów."],
        ["Czy to jest darmowe?", "Tak. Wszystkie obrazki i rozmiary są za darmo, bez konta i bez pobierania, na telefonie lub komputerze."],
        ["Czy mogę malować ze znajomymi?", "Tak. Wybierz Malujcie razem, wyślij link i nawet cztery osoby malują ten sam obrazek naraz, każda swoim pędzlem i kursorem, który widzą inni. Na wolnych miejscach maluje Hops."],
        ["Czy jest obrazek dnia?", "Tak. Każdego dnia wszyscy dostają ten sam obrazek w rozmiarze Normalnym. Skończ go, żeby utrzymać codzienną serię."],
      ],
    },
    stop: {
      intro:
        "Zagraj w Państwa Miasta online za darmo: jedna litera, osiem kategorii i wyścig, kto pierwszy wypełni wszystko. Wpisz państwo, miasto, zwierzę i resztę na tę literę, a potem naciśnij STOP przed innymi. Z Hopsem na poziomie Łatwym, Normalnym albo Trudnym, z literą dnia albo online z 2–8 znajomymi.",
      howTo: [
        "Wybierz poziom Hopsa i naciśnij Graj. Na złotym kafelku pojawia się litera.",
        "Do każdej kategorii wpisz odpowiedź na tę literę. Zielony znaczek pokazuje, że początek się zgadza.",
        "Gdy wszystkie osiem są wypełnione, naciśnij STOP. Pozostali mają trzy sekundy, żeby dokończyć słowo.",
        "Potem odpowiedzi się porównuje: odpowiedź, której nikt inny nie ma, to 10 punktów, powtórzona 5, pusta albo błędna 0. Gra ma pięć liter.",
      ],
      tips: [
        "Najpierw wypełnij łatwe kategorie (imiona, państwa, zwierzęta), a potem wróć do trudnych.",
        "Nietypowe odpowiedzi są warte podwójnie: Malta wygrywa z Meksykiem, gdy wszyscy piszą Meksyk.",
        "Obserwuj innych: jeśli ktoś ma już prawie wszystko, wpisz coś w każdą linię zamiast szukać idealnego słowa.",
        "Kolorów i rzeczy w domu na niektóre litery jest mało. Odcienie się liczą: miętowy, miedziany, malinowy.",
      ],
      faq: [
        ["Jak grać w Państwa Miasta?", "Losuje się literę i każdy wpisuje do każdej kategorii słowo na tę literę: państwo, miasto, zwierzę, imię… Kto pierwszy wypełni wszystko, woła STOP, a odpowiedzi, których nikt inny nie ma, dają najwięcej."],
        ["Jakie są kategorie?", "W każdej rundzie losujemy osiem z dziesięciu: państwo, miasto, zwierzę, owoc lub warzywo, imię, zawód, jedzenie, ubranie, rzecz w domu i kolor."],
        ["Co, jeśli moja odpowiedź nie zostanie przyjęta?", "Hops sprawdza odpowiedzi w swoim notesie. Jeśli twoja jest dobra, ale jej tam nie ma, dotknij Zaliczam: liczy się, a gra staje się treningiem, żeby ranking był uczciwy."],
        ["Czy mogę grać online ze znajomymi?", "Tak. Dotknij Online na karcie startowej i wyślij link. Od 2 do 8 osób dostaje tę samą literę, nikt nie widzi cudzych słów do końca, a każdy może skreślić wątpliwą odpowiedź. Wolne miejsca zajmuje Hops."],
        ["Czy jest wyzwanie dnia?", "Tak. Codziennie wszyscy dostają tę samą literę i kategorie, a na wypełnienie mają 90 sekund. Twoje punkty trafiają do rankingu dnia."],
      ],
    },
    yutnori: {
      intro:
        "Zagraj za darmo w Yut Nori online, koreańską grę planszową na Nowy Rok Księżycowy (Seollal). Rzuć czterema drewnianymi patyczkami, przesuwaj cztery pionki po planszy z 29 polami i doprowadź wszystkie do domu przed innymi. Graj z Hopsem na poziomie Łatwym, Normalnym lub Trudnym, na zmianę w 2–4 osoby na jednym urządzeniu albo online ze znajomymi.",
      howTo: [
        "Naciśnij Rzuć patyczkami. Płaskie strony do góry dają ruch: Do 1, Gae 2, Geol 3, Yut 4 (wszystkie) i Mo 5 (żadna). Gdy płasko leży tylko oznaczony patyczek, to Back-do: jedno pole do tyłu.",
        "Yut i Mo dają kolejny rzut, więc w jednej kolejce można zebrać kilka rzutów. Użyj ich w dowolnej kolejności: wybierz rzut, potem dotknij pionka. Na telefonie pierwsze dotknięcie pokazuje, gdzie stanie, drugie go przesuwa.",
        "Stań na pionku rywala, żeby odesłać go na start, i rzucaj jeszcze raz. Stań na swoim, żeby je połączyć: odtąd idą razem.",
        "Zatrzymaj się dokładnie na rogu, a ten pionek następnym razem pójdzie skrótem przez środek. Minie róg startowy i jest w domu. Wygrywa ten, kto pierwszy doprowadzi cztery pionki.",
      ],
      tips: [
        "Zatrzymanie się na pierwszym rogu (5 pól) to najlepszy rzut: przekątna przez środek skraca drogę z 20 pól do 11.",
        "Stosy są szybkie, ale ryzykowne: jedno zbicie odsyła na start wszystkie pionki stosu.",
        "Zachowaj Back-do dla pionka tuż za startem: pole do tyłu stawia go na rogu startowym, krok od domu.",
        "Mając kilka rzutów, dużym dojdź do rogu, a małe zostaw na zbijanie.",
      ],
      faq: [
        ["Ile pionków ma każdy gracz?", "Cztery. Czekają obok planszy, aż rzut wprowadzi je do gry."],
        ["Co to jest Back-do?", "Gdy płasko do góry leży tylko oznaczony patyczek: jeden pionek cofa się o pole. Bez pionków na planszy nic się nie dzieje."],
        ["Czy mogę grać ze znajomymi?", "Tak. Do czterech graczy na zmianę na jednym urządzeniu albo online: zaproś znajomych lub użyj szybkiej gry, a Hops zajmie wolne miejsca."],
        ["Czy to uczciwe?", "Każdy rzut jest losowy. Online patyczkami rzuca stół, więc nikt nie wybiera rzutu."],
      ],
    },
    shogi: {
      intro:
        "Zagraj w shogi za darmo online: japońskie szachy. Każda strona ma króla, dwa złote i dwa srebrne generały, dwa skoczki, dwie lance, wieżę, gońca i dziewięć pionów na planszy 9 na 9. Wyjątkowe jest to, że zbite bierki zmieniają stronę i można je postawić z powrotem na planszy. Graj z Hopsem na poziomie Łatwym, Normalnym lub Trudnym, we dwoje na jednym urządzeniu albo ze znajomym online.",
      howTo: [
        "Wybierz poziom Hopsa i naciśnij Graj. Jesteś sente (▲) i zaczynasz od dołu.",
        "Dotknij swojej bierki: zielone pola pokazują, dokąd może iść. Dotknij jednego, żeby wykonać ruch.",
        "Zbite bierki trafiają na twoją podstawkę (komadai). W swoim ruchu dotknij jednej, a potem pustego pola, żeby ją postawić.",
        "Gdy bierka wchodzi w trzy ostatnie rzędy, porusza się w nich lub z nich wychodzi, może awansować: plansza zapyta. Piony, lance i skoczki, które nie miałyby już ruchu, muszą awansować.",
        "Zamatuj króla, żeby wygrać. Nie wolno zostawić króla w szachu, mieć dwóch nieawansowanych pionów w jednej kolumnie ani matować postawieniem piona.",
      ],
      tips: [
        "Zbuduj zamek: przed atakiem schowaj króla z boku za złotymi i srebrnymi.",
        "Wieża i goniec to twoje najsilniejsze bierki; po awansie stają się smokiem i smoczym koniem, które ruszają się też o jedno pole w każdą stronę.",
        "Bierka w ręce często jest warta więcej niż na planszy: postawisz ją tam, gdzie najbardziej zaboli.",
        "Ucz się z Podpowiedzią: Hops pokazuje dobry ruch i mówi dlaczego. Cofnij anuluje twój ostatni ruch.",
      ],
      faq: [
        ["Czym shogi różni się od szachów?", "Zbite bierki wracają jako twoje, większość awansuje w trzech ostatnich rzędach, nie ma roszady ani pata: kto nie ma legalnego ruchu, przegrywa."],
        ["Co daje awans?", "Pion, lanca, skoczek i srebrny ruszają się po awansie jak złoty. Wieża zyskuje krok po skosie (smok), goniec krok prosto (smoczy koń). Złoty i król nie awansują."],
        ["Co to jest nifu?", "Nie możesz mieć dwóch swoich nieawansowanych pionów w jednej kolumnie, więc nie postawisz piona tam, gdzie już jakiś masz."],
        ["Co jeśli pozycja się powtarza?", "Cztery razy ta sama pozycja to sennichite, remis, chyba że jedna strona dawała szacha każdym ruchem: wtedy ona przegrywa."],
      ],
    },
    go: {
      intro:
        "Zagraj w go za darmo online, starożytną grę o terytorium. Dwóch graczy na zmianę kładzie czarne i białe kamienie na przecięciach linii; kamienie się nie ruszają, ale grupa bez pustych punktów obok zostaje zbita. Wygrywa ten, kto otoczy więcej planszy. Graj na planszy 9×9, 13×13 lub 19×19 z Hopsem na poziomie Łatwym, Normalnym lub Trudnym, we dwoje na jednym urządzeniu albo ze znajomym online.",
      howTo: [
        "Wybierz rozmiar planszy i poziom Hopsa, a potem naciśnij Graj. Grasz czarnymi i zaczynasz.",
        "Dotknij przecięcia, żeby położyć kamień (na telefonie pierwsze dotknięcie go pokazuje, a drugie kładzie).",
        "Puste punkty obok grupy to jej oddechy. Zajmij ostatni, a grupa zostanie zbita: kamienie trafią do twojej miseczki jako jeńcy.",
        "Nie możesz położyć kamienia bez oddechów, chyba że coś zbija, ani od razu odbić pojedynczego kamienia (ko): najpierw zagraj gdzie indziej.",
        "Gdy nic dużego nie zostało, spasuj. Dwa pasy z rzędu kończą grę: liczy się terytorium i jeńcy, a białe dostają 6,5 punktu komi za grę jako drugie.",
      ],
      tips: [
        "Zacznij od rogów, potem przejdź na brzegi: tam kamienie najtaniej robią terytorium.",
        "Trzymaj grupy połączone i daj każdej miejsce na dwa oddzielne oczy: grupy z dwoma oczami nie da się zbić.",
        "Zanim zaatakujesz, policz oddechy. Strona z większą liczbą zwykle wygrywa wyścig.",
        "Ucząc się, korzystaj z podpowiedzi: Hops zaznacza dobry punkt i mówi dlaczego. Cofnij cofa twój ostatni ruch. Zacznij od 9×9.",
      ],
      faq: [
        ["Jak wygrać w go?", "Mając więcej punktów na końcu: puste punkty otoczone twoimi kamieniami (terytorium) plus zbite kamienie. Białe dodają 6,5 punktu komi, więc nie ma remisów."],
        ["Co to jest ko?", "Gdy pojedynczy kamień zbija jeden kamień i mógłby zostać od razu odbity, przeciwnik musi najpierw zagrać gdzie indziej. Dzięki temu gra się w kółko nie powtarza."],
        ["Od jakiej planszy zacząć?", "9×9 zajmuje około dziesięciu minut i szybko uczy zasad. 13×13 to kolejny krok, a 19×19 to pełna plansza turniejowa."],
        ["Jak liczy się martwe kamienie?", "Gdy obaj gracze spasują, GameLake liczy planszę za was: kamienie, które nie uciekną, schodzą jako jeńcy, a ich punkty liczą się jako terytorium. Ekran końcowy pokazuje terytorium obu stron."],
      ],
    },
    janggi: {
      intro:
        "Zagraj za darmo w Janggi online, czyli koreańskie szachy. Każda strona ma generała w pałacu, dwóch strażników, dwa słonie, dwa konie, dwa rydwany, dwie armaty i pięciu żołnierzy na planszy 9 na 10 punktów. Osacz generała przeciwnika, zanim padnie twój. Graj z Hopsem na poziomie Łatwym, Normalnym lub Trudnym, we dwoje na jednym urządzeniu albo online ze znajomym.",
      howTo: [
        "Wybierz poziom Hopsa i swoje ustawienie (po której stronie zaczynają konie i słonie), potem naciśnij Graj. Zaczyna zielony (Cho).",
        "Dotknij swojej bierki: kropki pokazują, dokąd może pójść, a pierścień oznacza bierkę do zbicia. Dotknij kropki, żeby wykonać ruch.",
        "Generał i strażnicy nie wychodzą z pałacu i idą o jeden punkt po jego liniach, także po przekątnych. Rydwan idzie prosto dowolnie daleko. Armata musi przeskoczyć dokładnie jedną bierkę, nigdy inną armatę.",
        "Koń idzie jeden punkt prosto i jeden ukośnie, słoń jeden prosto i dwa ukośnie. Bierka na drodze je blokuje. Żołnierze idą do przodu lub w bok.",
        "Mat wygrywa. Gdy nie ma szacha, możesz spasować. Jeśli generałowie staną naprzeciw siebie na wolnej linii, następny ruch musi to przerwać, inaczej decydują punkty.",
      ],
      tips: [
        "Rydwany to twoje najsilniejsze bierki: wcześnie otwórz im linie i wprowadź je do środka.",
        "Armata potrzebuje zasłony. Zostaw bierkę przed nią do ataku, a zabierz zasłonę, gdy celuje w ciebie armata rywala.",
        "Uważaj na przekątne pałacu: rydwany, armaty i żołnierze tamtędy się wdzierają.",
        "Wymieniaj bierki, gdy prowadzisz na punkty; czerwony (Han) zaczyna z przewagą 1,5 punktu za ruch jako drugi.",
      ],
      faq: [
        ["Czy Janggi to to samo co chińskie szachy?", "Mają wspólnego przodka i prawie te same bierki, ale w Janggi nie ma rzeki, armata zawsze skacze, słonie sięgają dalej, a generał zaczyna na środku pałacu."],
        ["Ile są warte bierki?", "Rydwan 13, armata 7, koń 5, słoń 3, strażnik 3, żołnierz 2. Czerwony dodaje 1,5 za ruch jako drugi, więc remisów nie ma."],
        ["Czy mogę spasować?", "Tak, gdy nie ma szacha. Jeśli obie strony spasują po kolei, decydują punkty."],
        ["Co to jest bikjang?", "Gdy dwaj generałowie stoją naprzeciw siebie na linii bez niczego pomiędzy. Druga strona musi to przerwać w następnym ruchu; jeśli nie, decydują punkty."],
      ],
    },
    lanternnight: {
      intro:
        "Zagraj za darmo w Lantern Night: grę idle clicker o reakcjach łańcuchowych, w mieście kanałów 3D w noc święta. Miasto zaczyna w ciemności: kilka papierowych lampionów na sznurku i lampion na słupku przy nabrzeżu. Dotknij lampionu, a jego blask zapali każdy lampion w zasięgu; te zapalą swoich sąsiadów i płomień pobiegnie dalej. Każdy zapalony lampion daje światło, a każdy w łańcuchu daje trochę więcej niż poprzedni, więc jedno dobrze wybrane dotknięcie jest warte więcej niż sto szybkich. Wydawaj światło na lampiony, zasięg i latarników, którzy zapalają dalej, gdy cię nie ma. Długie łańcuchy wysyłają lampiony w niebo, a gdy niebo się zapełni, święto przenosi się do nowego miasta. Bez pobierania.",
      howTo: [
        "Naciśnij Graj i dotknij lampionu. Jego blask zapala sąsiednie, a te kolejne: długość łańcucha widać nad miastem.",
        "Otwórz zakładkę Lampiony na dole i kupuj papierowe lampiony. Każdy trafia na sznurki obok innych, więc łańcuchy rosną. Lampiony na słupku, światła mostu, lampiony na rzece, lampiony latawce i wielki lampion otwierają się, gdy zbierasz światło.",
        "Zapalony lampion pali się kilka sekund, gaśnie i można go zapalić znowu. Lampion, który wciąż się pali, przekazuje płomień, ale nic nie daje.",
        "Zakładka Miasto ulepsza wszystkie lampiony: Dłuższy blask sięga dalej, Jaśniejszy papier mnoży światło, Wolny płomień pali się dłużej, a Bęben święta sprawia, że długie łańcuchy dają więcej.",
        "W zakładce Pomocnicy zatrudniasz latarników. Co kilka sekund zapalają lampion i pracują z połową prędkości do ośmiu godzin, gdy cię nie ma.",
        "Łańcuchy z 40 lampionów lub dłuższe wysyłają lampion w niebo i dają o jedną czwartą więcej. Gdy niebo jest pełne, dotknij Następne święto i wybierz miasto.",
      ],
      tips: [
        "Jeśli dwie grupy lampionów się nie łączą, jeden poziom Dłuższego blasku często robi z nich jeden wielki łańcuch.",
        "Poczekaj, aż lampiony zgasną, zanim znowu dotkniesz: zapalona grupa nic nie daje.",
        "Zatrudnij latarnika wcześnie: nawet jeden utrzymuje miasto w ruchu.",
        "Lampiony latawce sięgają trzy razy dalej i przenoszą łańcuch na drugi brzeg.",
        "Utknąłeś? Dotknij Hopsa: Teach me zaznacza lampion, który zaczyna najdłuższy łańcuch, albo zakup, który najszybciej się zwróci.",
      ],
      faq: [
        ["Czym jest gra idle clicker?", "Grą, w której zaczynasz od klikania, a potem wydajesz zarobek na rzeczy, które zarabiają same, więc gra idzie dalej, gdy cię nie ma. W Lantern Night walutą jest światło."],
        ["Jak działają łańcuchy?", "Każdy lampion ma zasięg. Zapalony lampion zapala każdy zgaszony w zasięgu, jeden po drugim, a każdy daje trochę więcej niż poprzedni."],
        ["Co zostaje, gdy święto się przenosi?", "Stała premia 50% światła za każde ukończone święto, księga lampionów i twoje rekordy. Światło, lampiony i ulepszenia zaczynają od nowa w mieście o innym układzie."],
        ["Czym jest księga lampionów?", "Łańcuchy z 20 lampionów lub dłuższe czasem znajdują wzór. Jest ich 30, a każdy daje na stałe 3% więcej światła."],
        ["Czy gra trwa, gdy ją zamknę?", "Tak, jeśli masz latarników: zapalają lampiony z połową prędkości do ośmiu godzin (dłużej z Długą nocą)."],
        ["Czy mogę zagrać ze znajomym?", "Tak. Wyzwij znajomego daje wam to samo miasto na trzy minuty; wygrywa ten, kto zbierze więcej światła."],
      ],
    },
    candycounter: {
      intro:
        "Zagraj w Candy Counter za darmo online: grę idle clicker w sklepie ze słodyczami. Zaczynasz od budki na rogu i pustej lady. Stukaj w ladę, żeby wyciągać cukier, wydawaj go na maszyny do słodyczy, które same robią cukier, i zmień budkę w sklepik, sklep ze słodyczami, cukiernię, a w końcu w dom słodyczy. Każda maszyna ma swój smak, a dwie maszyny obok siebie tworzą mieszankę: truskawka obok cytryny to różowa lemoniada, czekolada obok mięty to czekolada z miętą. Przeciągaj maszyny po ladzie, żeby znaleźć wszystkie 21 mieszanek, podawaj zamówienia, włączaj godzinę szczytu, a potem otwórz sklep w większym mieście, z cukrowymi gwiazdkami, które zostają na zawsze. Bez pobierania, a maszyny pracują dalej, gdy cię nie ma.",
      howTo: [
        "Naciśnij Graj i stuknij ladę: każde stuknięcie wyciąga cukier. Spacja lub Enter na klawiaturze robią to samo.",
        "Otwórz na dole kartę Maszyny i kup hak do toffi. Robi cukier co sekundę. Kolejny zakup podnosi jego poziom; co 25 poziomów podwaja się.",
        "Każdy etap sklepu ma miejsce na więcej maszyn: dwie w budce, cztery w sklepiku, pięć w sklepie ze słodyczami i siedem w cukierni.",
        "Maszyny obok siebie tworzą mieszankę i obie dają więcej. Przeciągnij maszynę w lewo lub w prawo, żeby zmienić jej sąsiadów. Etykiety na ladzie pokazują każdą mieszankę i ile mnoży.",
        "Gdy dwa smaki pierwszy raz staną obok siebie, mieszanka trafia do książki przepisów: +4% cukru na zawsze, w każdym sklepie, który otworzysz.",
        "Czasem klient prosi o mieszankę. Postaw te dwa smaki obok siebie i stuknij Podaj, zanim skończy się pasek.",
        "Godzina szczytu ładuje się w trakcie gry. Włącz ją, żeby przez 30 sekund mieć pięć razy więcej cukru. W domu słodyczy możesz otworzyć sklep w większym mieście i dostać cukrowe gwiazdki (każda +50% cukru, na zawsze).",
      ],
      tips: [
        "Postaw największą maszynę między dwoma smakami, które najlepiej z nią pasują: każda maszyna liczy mieszanki po obu stronach.",
        "Pomarańcza w czekoladzie i czekolada z miętą to najmocniejsze mieszanki. Wanilia pasuje prawie do wszystkiego.",
        "Próbuj nowych par wcześnie. Każda mieszanka w książce przepisów daje +4% cukru na zawsze, nawet jeśli potem rozdzielisz maszyny.",
        "Zostaw godzinę szczytu na moment tuż po dużym zakupie, gdy maszyny dają najwięcej.",
        "Zamówienia dobrze płacą: gdy przyjdzie jedno, przesuń maszynę, podaj i odstaw ją z powrotem, jeśli chcesz.",
        "Utknąłeś? Stuknij Hopsa: Teach me pokaże, którą maszynę przesunąć i gdzie, które zamówienie podać albo co zwróci się najszybciej.",
      ],
      faq: [
        ["Czym jest gra idle clicker?", "To gra, w której zaczynasz od stukania, a potem wydajesz zarobek na rzeczy, które same dalej zarabiają, więc gra toczy się, nawet gdy cię nie ma. W Candy Counter pieniądzem jest cukier, a budujesz sklep ze słodyczami."],
        ["Jak działają mieszanki?", "Każda maszyna ma smak. Dwie maszyny obok siebie na ladzie tworzą mieszankę i obie dają więcej: od ×1,25 przy łagodnej mieszance do ×2 przy pomarańczy w czekoladzie lub czekoladzie z miętą. Maszyna w środku liczy mieszanki po obu stronach."],
        ["Ile jest mieszanek?", "21: wszystkie pary siedmiu smaków (truskawka, cytryna, pomarańcza, borówka, wanilia, czekolada i mięta). Książka przepisów pokazuje te, które już znalazłeś."],
        ["Co zostaje, gdy otwieram nowy sklep?", "Cukrowe gwiazdki, książka przepisów i ulepszenia sklepu. Cukier i maszyny zaczynają od zera, a nowy sklep rośnie szybciej."],
        ["Czy gra toczy się, gdy ją zamknę?", "Tak. Gdy wrócisz, twoje maszyny będą robić cukier z połową prędkości przez maksymalnie osiem godzin (dłużej z Workami cukru)."],
        ["Gdzie zapisuje się mój postęp?", "Co kilka sekund w tej przeglądarce, a także na twoim koncie GameLake, jeśli je masz, więc możesz grać dalej na innym urządzeniu."],
        ["Czy gra jest taka sama dla wszystkich?", "Tak. Ceny, zamówienia i godzina szczytu działają według stałych zasad; nic nie zmienia się zależnie od tego, ile i jak często grasz."],
      ],
    },
    starseed: {
      intro:
        "Zagraj za darmo w Starseed: grę idle clicker w realistycznie wyglądającym układzie gwiezdnym 3D. Zaczynasz jako mały czerwony karzeł. Stuknij gdziekolwiek, a twoja gwiazda przyciągnie gwiezdny pył; wydawaj go na światy, które same go wydobywają, i patrz, jak twoja gwiazda rośnie w żółtą gwiazdę, białą gwiazdę i niebieskiego olbrzyma. Przeciągaj orbity światów do rezonansu, żeby mnożyły się nawzajem, stuknij gwiazdę, gdy ustawią się w linii, a dostaniesz rozbłysk ×10, łap komety po wzmocnienia i zostań supernową, aby zacząć większą gwiazdę z gwiezdnymi nasionami, które zostają na zawsze. Planety mają prawdziwe mapy Marsa, Ziemi, Saturna, Jowisza i Neptuna. Bez pobierania, a twoje światy pracują dalej, gdy cię nie ma.",
      howTo: [
        "Naciśnij Graj i stuknij gdziekolwiek w układzie: każde stuknięcie przyciąga gwiezdny pył do twojej gwiazdy. Spacja lub Enter na klawiaturze działają tak samo.",
        "Otwórz kartę Światy na pasku na dole i kup skalisty świat. Wydobywa gwiezdny pył co sekundę. Lodowe światy, światy z pierścieniami, dalekie, światy oceanów i gazowe olbrzymy otwierają się, gdy gwiazda rośnie. Księżyc podwaja świat, wokół którego krąży.",
        "Przeciągnij świat do środka albo na zewnątrz. Gdy dwie sąsiednie orbity zgrają się w 2 : 1 lub 3 : 2, orbita robi się złota, a wszystko, co wytwarzasz, się mnoży. Panel Rezonans pokazuje każdą parę.",
        "Zgrane światy ustawiają się w linii co 90 sekund. Stuknij gwiazdę dokładnie wtedy, a dostaniesz rozbłysk ×10 (×3, jeśli trochę się spóźnisz lub pospieszysz).",
        "Stukaj komety, gdy przelatują przez układ: każda daje porcję gwiezdnego pyłu, a czasem wzmocnienie.",
        "Karta Gwiazda ulepsza samą gwiazdę: mocniejsze stuknięcia, korona, która stuka za ciebie, więcej komet, silniejszy rezonans i dłuższy czas nieobecności.",
        "Przy masie 500B twój niebieski olbrzym może zostać supernową. Dostajesz gwiezdne nasiona (każde +50% pyłu na zawsze) i zaczynasz nowy, szybszy układ.",
      ],
      tips: [
        "Zgrywaj wcześnie. Już dwa światy w 2 : 1 robią wszystko 1,5 raza mocniejszym, a każda nowa para znowu mnoży.",
        "Nie każda para zmieści się w 2 : 1: w układzie jest ograniczone miejsce. Mieszając 2 : 1 i 3 : 2, zgrasz wszystkie sześć światów.",
        "Pilnuj zegara ustawienia w prawym górnym rogu i trzymaj palec w gotowości: idealny rozbłysk mnoży wszystko przez dziesięć przez 15 sekund.",
        "Księżyce są tanie jak na to, co dają. Kup jeden, gdy tylko jakiś świat stanowi dużą część twojego zysku.",
        "Trzymaj wzmocnienia na dobry moment: Rozbłysk słoneczny zaraz po dużym zakupie, Blokadę orbit, gdy przestawiasz światy.",
        "Czekanie trochę dłużej niż do 500B daje więcej nasion. Więcej nasion bardzo przyspiesza następny układ.",
        "Nie wiesz, co dalej? Stuknij Hopsa: Naucz mnie wskaże kometę, orbitę do przeciągnięcia albo zakup, który zwróci się najszybciej.",
      ],
      faq: [
        ["Czym jest gra idle clicker?", "To gra, w której zaczynasz od stukania, a potem wydajesz zarobek na rzeczy, które same dalej zarabiają, więc gra toczy się, gdy cię nie ma. W Starseed pieniądzem jest gwiezdny pył, a budujesz układ gwiezdny."],
        ["Czym jest rezonans orbitalny?", "W prawdziwych układach sąsiednie planety często krążą w prostych proporcjach, jak Neptun i Pluton w 3 : 2. W Starseed dwa światy, których orbity zgrały się w 2 : 1 lub 3 : 2, mnożą cały twój gwiezdny pył."],
        ["Co zostaje po supernowej?", "Twoje gwiezdne nasiona, życie odkryte na światach oceanów, wzmocnienia i ulepszenia gwiazdy. Światy i pył zaczynają od nowa, a nowy układ rośnie szybciej."],
        ["Czy gra toczy się, gdy ją zamknę?", "Tak. Gdy wrócisz, twoje światy wydobywały z połową prędkości przez maksymalnie osiem godzin (dłużej z Długą nocą)."],
        ["Czy planety są prawdziwe?", "Ziemia tak: korzysta z map Blue Marble i Black Marble od NASA, oświetlonych twoją gwiazdą. Pozostałe światy powstały dla GameLake na wzór Marsa, Saturna, Jowisza, Neptuna, lodowej planety karłowatej i Księżyca."],
        ["Gdzie zapisuje się mój postęp?", "W tej przeglądarce co kilka sekund oraz na twoim koncie GameLake, jeśli je masz, więc możesz grać dalej na innym urządzeniu."],
        ["Czy gra jest dla wszystkich taka sama?", "Tak. Ceny, komety i ustawienia planet działają według stałych zasad; nic się nie zmienia w zależności od tego, ile i jak często grasz."],
      ],
    },
    puddle: {
      intro:
        "Zagraj za darmo w Od Kałuży do Morza: grę idle typu clicker w realistycznej dolinie 3D. Dotykaj chmury, żeby padało na małą kałużę, wydawaj krople na mżawkę, strumienie, rzeki i wodospady, które padają same, i patrz, jak woda staje się stawem, jeziorem, wielkim jeziorem i w końcu morzem. Każda kropla zostaje w dolinie, więc wydawanie nigdy nie zmniejsza wody, a kamera oddala się, gdy rośnie. Bez pobierania, a w dolinie pada, nawet kiedy cię nie ma.",
      howTo: [
        "Naciśnij Graj i dotykaj chmury (albo dowolnego miejsca w dolinie). Każde dotknięcie to deszcz kropli; na klawiaturze działa też Spacja lub Enter.",
        "W zakładce Deszcz kupuj deszcz, który pada sam: najpierw mżawkę i rosę, potem strumienie, źródła, rzeki, wodospady, lodowce, monsuny i pływy, gdy woda rośnie.",
        "Powiększaj też chmurę: każdy poziom sprawia, że dotknięcia dają więcej.",
        "W zakładce Dolina kupuj rzeczy do doliny: kamienie, trzciny, pomost, kaczki, łódkę i więcej. Każda pojawia się w dolinie i wzmacnia cały deszcz.",
        "Gdy burza jest naładowana, naciśnij ją (albo S): przez 30 sekund pada pięć razy mocniej.",
        "Drabinka po lewej pokazuje kałużę, staw, jezioro, wielkie jezioro i morze. Przybliżaj przyciskami + i −, kółkiem myszy lub dwoma palcami.",
      ],
      tips: [
        "Kupuj wcześnie i często: deszcz, który pada sam, powiększa wodę, nawet gdy nie dotykasz.",
        "Rzeczy w dolinie mnożą wszystko i często są lepsze niż kolejny poziom deszczu.",
        "Dotykaj dużo w pierwszych minutach: na początku prawie cały deszcz to twoje dotknięcia.",
        "Użyj burzy tuż po dużych zakupach deszczu: mnoży wszystko.",
        "Dotykaj często, żeby zapełnić księgę doliny: każde znalezisko dodaje 3% do deszczu.",
        "Nie wiesz, co kupić? Dotknij Hopsa: Naucz mnie podświetli zakup, który najszybciej się zwróci.",
        "Wróć później: kiedy cię nie ma, w dolinie pada z połową siły do ośmiu godzin.",
      ],
      faq: [
        ["Co to jest gra idle typu clicker?", "Gra, w której zaczynasz od klikania, a potem wydajesz zarobek na rzeczy, które zarabiają same, więc gra toczy się nawet bez ciebie. Tu pieniądze to krople deszczu, a budujesz jezioro."],
        ["Czy wydawanie kropli zmniejsza jezioro?", "Nie. Woda rośnie ze wszystkimi zebranymi kroplami; te, które masz, decydują tylko o zakupach."],
        ["Czy gra toczy się po zamknięciu?", "Tak. Gdy wrócisz, w dolinie padało z połową siły do ośmiu godzin."],
        ["Co to jest księga doliny?", "Kolekcja 28 znalezisk: ptaki, ryby, rośliny, zwierzęta i dziwne rzeczy. Pojawiają się, gdy dotykasz, a każde wzmacnia deszcz o 3%."],
      ],
    },
    maze: {
      intro:
        "Zagraj za darmo w labirynt online: przenieś latarnię nocą przez labirynt z żywopłotów, od kamiennej latarni w jednym rogu do świecącej księżycowej bramy w drugim. Każdy labirynt ma dokładnie jedno wyjście. Wybierz Łatwy, Normalny lub Trudny (ciemna noc, w której świeci tylko twoja latarnia), spróbuj labiryntu dnia albo zmierz się z przyjacielem w tym samym labiryncie.",
      howTo: [
        "Wybierz rozmiar na karcie startowej i naciśnij Graj.",
        "Przeciągaj palcem lub myszą po ścieżkach. Latarnia idzie ścieżką pod twoim palcem i nigdy nie przechodzi przez żywopłot. Na klawiaturze strzałka prowadzi cię do następnego rozwidlenia.",
        "Znajdź księżycową bramę w przeciwnym rogu. Zegar rusza z pierwszym ruchem i staje przy bramie.",
        "W niektórych ślepych zaułkach czekają świetliki. Złap połowę, a dostaniesz drugą gwiazdkę, wszystkie — trzecią.",
      ],
      tips: [
        "Patrz, zanim ruszysz: prześledź ścieżkę wzrokiem i sprawdź, czy prowadzi do bramy.",
        "W ślepym zaułku wróć do ostatniego rozwidlenia. Świecący ślad skraca się, gdy się cofasz, więc zawsze widzisz, skąd przyszedłeś.",
        "Na Trudnym noc jest ciemna. Idź krótkimi krokami i patrz na brzeg światła latarni, by znaleźć przejścia.",
        "Utknąłeś? Naucz mnie oświetla kolejne kroki do wyjścia, ale ta gra nie trafia do rankingu.",
      ],
      faq: [
        ["Czy zawsze jest wyjście?", "Tak. Każdy labirynt jest zrobiony tak, by między dwoma miejscami była dokładnie jedna droga, więc zawsze jest droga od startu do bramy."],
        ["Czy labirynt dnia jest dla wszystkich ten sam?", "Tak. Każdego dnia wszyscy dostają ten sam labirynt Normalny i jedną próbę. Twój czas trafia do rankingu dnia."],
        ["Do czego służą świetliki?", "Są nieobowiązkowe. Wyjście daje jedną gwiazdkę, połowa świetlików drugą, a wszystkie trzecią. Rankingi liczą tylko czas."],
        ["Czy mogę zagrać z przyjacielem?", "Tak. Wyzwij przyjaciela online: oboje dostajecie ten sam labirynt w tej samej chwili, a wygrywa ten, kto pierwszy dotrze do bramy."],
      ],
    },
    typing: {
      intro:
        "Ćwicz pisanie na klawiaturze za darmo: przepisz linijkę z kartki jak najszybciej i najdokładniej i sprawdź szybkość w słowach na minutę oraz dokładność. Wybierz położenie klawiszy, częste słowa, krótkie zdania albo długie teksty i spróbuj zadania dnia: pięć zdań, takich samych dla wszystkich.",
      howTo: [
        "Wybierz rodzaj ćwiczenia na karcie startowej i naciśnij Graj.",
        "Przepisz linijkę z kartki do pola pod nią. Czas rusza z pierwszym klawiszem.",
        "Dobre litery robią się zielone, złe czerwone. Błąd możesz poprawić Backspace'em, ale liczy się do dokładności.",
        "Gdy skończysz linijkę, pojawia się następna. Na końcu widzisz szybkość, dokładność, czas i litery, w których myliłeś się najczęściej.",
      ],
      tips: [
        "Połóż palce wskazujące na F i J; małe wypustki na tych klawiszach pozwalają znaleźć je bez patrzenia.",
        "Patrz na ekran, nie na klawiaturę. Na komputerze mapa pod kartką podświetla następny klawisz i palec, którym go naciskasz.",
        "Zwolnij, aż prawie przestaniesz się mylić. Dokładność buduje nawyki, które dają szybkość.",
        "Jeśli patrzysz na klawiaturę podczas pisania, zacznij od Położenia klawiszy.",
      ],
      faq: [
        ["Jaka szybkość pisania jest dobra?", "Około 40 słów na minutę to średnia. 60 i więcej to szybko, a wielu zawodowców osiąga 70–90."],
        ["Jak liczona jest szybkość?", "Liczy się każde dobre uderzenie, a 5 uderzeń to jedno słowo. Błędy zostawione w linijce nie liczą się do szybkości."],
        ["Czy działa na telefonie?", "Tak. Klawiatura telefonu pisze w polu. Mapa klawiatury pokazuje się tylko na komputerze, a Położenie klawiszy wymaga prawdziwej klawiatury."],
        ["Czy mogę zmierzyć się ze znajomym?", "Tak. Wyzwij znajomego online: piszecie te same trzy zdania, a wygrywa ten, kto skończy pierwszy."],
      ],
    },
    fruitmerge: {
      intro:
        "Graj w grę w arbuza za darmo online: upuszczaj owoce do skrzynki, a gdy dwa takie same się zetkną, łączą się w większy, od wiśni aż do arbuza. Trzymaj owoce pod czerwoną linią jak najdłużej.",
      howTo: [
        "Przesuwaj nad skrzynką i dotknij (albo naciśnij spację), by upuścić owoc.",
        "Dwa takie same owoce, które się zetkną, łączą się w następny.",
        "Większe owoce dają więcej punktów; arbuz jest największy.",
        "Gra kończy się, gdy owoce zostaną nad czerwoną linią.",
      ],
      tips: [
        "Duże owoce trzymaj na dole i przy ściankach, małe w środku.",
        "Zanim upuścisz, zerknij na następny owoc (w koszyku).",
        "Upuszczaj małe owoce obok bliźniaka, żeby od razu się połączyły.",
        "Dotknij Hopsa, by skorzystać z Naucz mnie: pokaże dobre miejsce na owoc.",
      ],
      faq: [
        ["Jak zrobić arbuza?", "Łącząc dwa melony. Każdy owoc łączy się z bliźniakiem w następny: wiśnia, truskawka, winogrono, cytryna, pomarańcza, jabłko, gruszka, brzoskwinia, ananas, melon, arbuz."],
        ["Czy to gra w arbuza?", "Tak, gra się jak w popularną grę łączenia owoców: upuść, połącz i dojdź do arbuza."],
        ["Kiedy kończy się gra?", "Gdy owoc przez dwie sekundy zostaje nad czerwoną linią."],
        ["Czy jest gra dnia?", "Tak. Skrzynka dnia daje wszystkim te same owoce w tej samej kolejności, z jedną próbą dziennie."],
        ["Co znaczy suika?", "Suika to po japońsku arbuz, dlatego oryginalna gra w łączenie owoców nazywa się Suika Game. Gra w Arbuza działa tak samo: łącz owoce aż do arbuza."],
        ["Czy gra dobiera owoce tak, żebym przegrał?", "Nie. Owoce przychodzą w stałej losowej kolejności, która nigdy nie patrzy na twoją skrzynkę: dobra partia zależy od tego, gdzie je upuszczasz."],
      ],
    },
    lingle: {
      intro: "Graj za darmo w Endless Lingle: zgadnij pięcioliterowe słowo w sześciu próbach, potem następne i następne, aż któregoś nie zgadniesz. Jeśli zgadniesz szybko, pozostałe próby przechodzą na kolejne słowo. Autor: Bastiaan Burghardt.",
      howTo: [
        "Wpisz prawdziwe pięcioliterowe słowo i naciśnij Enter. Zielony: litera na swoim miejscu. Złoty (z kropką): jest w słowie, ale gdzie indziej. Szary: nie ma jej.",
        "Zgadnij w sześciu próbach, a następne słowo pojawi się tuż pod spodem. Plansza zachowuje wszystkie zgadnięte słowa.",
        "Jeśli zostaną próby, maksymalnie trzy przechodzą na kolejne słowo. Widać je jako przerywane rzędy i jako +1, +2 lub +3 w liczniku.",
        "Gra kończy się na pierwszym słowie, którego nie znajdziesz. Twój wynik to liczba słów zgadniętych z rzędu.",
      ],
      tips: [
        "Zgadnięcie w trzech lub czterech próbach opłaca się podwójnie: szybciej punktujesz i odkładasz próby na trudne słowo.",
        "Zacznij od słowa z pięciu różnych, popularnych liter, a w drugiej próbie wypróbuj pięć nowych.",
        "Utknąłeś? „Naucz mnie” pokaże słowo pasujące do wszystkich wskazówek; gra liczy się wtedy jako trening.",
      ],
      faq: [
        ["Czy Endless Lingle jest darmowe?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania."],
        ["Kto stworzył Endless Lingle?", "Bastiaan Burghardt, niezależny twórca z Holandii. Oryginał jest na endlesslingle.com."],
        ["Jak działają dodatkowe próby?", "Jeśli zgadniesz przed szóstą próbą, niewykorzystane przechodzą na kolejne słowo, maksymalnie trzy."],
      ],
    },
    wordguess: {
      intro:
        "Zagraj w Zgadnij słowo online za darmo: odgadnij ukryte pięcioliterowe słowo w 6 próbach, a po każdym strzale dostaniesz kolorowe wskazówki. Codziennie nowe słowo dnia, a do tego bez limitu gier treningowych od łatwych do trudnych.",
      howTo: [
        "Wpisz dowolne prawdziwe pięcioliterowe słowo na klawiaturze ekranowej (albo na klawiaturze komputera) i naciśnij Enter.",
        "Każde pole zmienia kolor: zielony oznacza literę na właściwym miejscu, złoty (z kropką) literę, która jest w słowie, ale gdzie indziej, a szary literę, której w słowie nie ma.",
        "Wykorzystaj te wskazówki w kolejnej próbie. Masz 6 prób, żeby odgadnąć słowo.",
        "Powtórzone litery liczą się osobno: jeśli w słowie jest jedno A, a wpiszesz dwa, zaświeci się tylko jedno.",
        "Słowo dnia jest takie samo dla wszystkich i zmienia się codziennie. Łatwy, Średni i Trudny to gry treningowe, które możesz powtarzać do woli. Na poziomie Trudnym musisz wykorzystać każdą odkrytą wskazówkę.",
      ],
      tips: [
        "Zacznij od słowa z pięcioma różnymi, popularnymi literami, na przykład SERIA, SALON albo TORBA.",
        "W drugiej próbie sprawdź pięć nowych liter zamiast powtarzać te, które zrobiły się szare.",
        "Pamiętaj, że litery mogą się powtarzać. Jeśli utkniesz, odpowiedzią może być słowo w stylu BABKA albo KOKOS.",
        "Utknąłeś? Kliknij Naucz mnie (Łatwy i Średni), a Hops wyjaśni, co już wiesz, i podpowie słowo pasujące do wszystkich wskazówek.",
      ],
      faq: [
        ["Czy Zgadnij słowo jest darmowe?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Kiedy zmienia się słowo dnia?", "O północy, według twojego czasu. Wszyscy grający w tym samym języku dostają to samo słowo dnia, więc przyciskiem Udostępnij możesz porównać wyniki ze znajomymi."],
        ["Co oznaczają kolory?", "Zielony: dobra litera na dobrym miejscu. Złoty z kropką: litera jest w słowie, ale gdzie indziej. Szary: tej litery nie ma w słowie."],
        ["Jakie jest najlepsze pierwsze słowo?", "Najwięcej powie ci słowo z pięcioma różnymi, popularnymi literami, jak SERIA, SALON albo TORBA. W pierwszej próbie unikaj powtarzania liter."],
        ["Czy mogę zagrać więcej niż jedno słowo dziennie?", "Tak. Słowo dnia jest raz na dobę, ale na poziomach Łatwy, Średni i Trudny dostajesz nowe słowo treningowe, kiedy tylko chcesz."],
      ],
    },
    battleship: {
      intro:
        "Zagraj w statki online za darmo z żółwiem Hops: ukryj swoje drewniane statki na mapie morskiej, a potem na zmianę strzelajcie, aż jedna flota pójdzie na dno. Klasyczna gra w statki, stworzona na telefon. W statki zagrasz też online ze znajomym: wyślij link, a dołączy z dowolnego telefonu lub komputera.",
      howTo: [
        "Ty i Hops ukrywacie po pięć statków na mapie morskiej 10×10: o długości 5, 4, 3, 3 i 2. Statki nigdy nie stykają się ze sobą.",
        "Tasuj statki, aż spodoba ci się ustawienie, i naciśnij Zacznij bitwę.",
        "Stuknij pole na morzu Hopsa, żeby strzelić. Pomarańczowy znacznik to trafienie, biały krąg to pudło.",
        "Trafienie (albo zatopienie statku) daje ci kolejny strzał. Po pudle strzela Hops, w twoje morze.",
        "Zatop wszystkie statki Hopsa, zanim on zatopi twoje, i wygrywasz. Poziomy Łatwy, Średni i Trudny określają, jak sprytnie celuje Hops.",
      ],
      tips: [
        "Zacznij od wzoru szachownicy: każdy statek ma co najmniej dwa pola, więc wystarczy strzelać w co drugie pole, żeby je znaleźć.",
        "Po trafieniu strzelaj w cztery pola dookoła, a po drugim trafieniu idź wzdłuż linii.",
        "Statki nigdy się nie stykają, więc pola wokół zatopionego statku są puste. Nie marnuj tam strzałów.",
        "Pod koniec gry pomyśl, gdzie zmieściłby się największy statek, który jeszcze pływa, i celuj właśnie tam.",
        "Żeby zagrać ze znajomym online, otwórz kartę Online, wybierz Zagraj ze znajomym i wyślij link. Gra zacznie się, gdy tylko go otworzy: oboje ustawiacie statki w tym samym czasie i naciskacie Gotowy!, a na każdy strzał macie 30 sekund. Szybka gra łączy cię z następną osobą, która szuka przeciwnika, a jeśli nikt nie pojawi się w 20 sekund, jego miejsce zajmie Hops.",
      ],
      faq: [
        ["Czy gra w statki jest darmowa?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Jak sprytny jest Hops?", "Na poziomie Łatwym Hops strzela na ślepo, ale dobija trafione statki. Na Średnim poluje według wzoru. Na Trudnym sam wylicza, gdzie najpewniej stoją twoje statki."],
        ["Czy to klasyczne statki?", "Tak, to klasyczna gra w statki, którą wszyscy znają, tylko rozgrywana na mapie morskiej z zabawkowymi łódkami."],
        ["Czy mogę zagrać w statki online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link w wiadomości lub na czacie. Znajomy go stuknie i gra ruszy na jego telefonie lub komputerze. Szybka gra znajdzie ci losowego przeciwnika, a twoje wygrane z ludźmi trafią do rankingu online."],
        ["Czy do gry online potrzebuję konta?", "Nie. Jest za darmo i nie trzeba się nigdzie rejestrować: GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Nie ma otwartego czatu, tylko kilka przyjaznych emotek. Konto możesz założyć później, żeby zachować postępy na innym urządzeniu."],
      ],
    },
    "2048": {
      intro:
        "Zagraj w 2048 online za darmo: przesuwaj kafelki, łącz takie same liczby i dojdź do złotego kafelka 2048. Zasady poznasz w minutę, a oderwać się trudno. Gra jest idealna do przesuwania palcem na telefonie.",
      howTo: [
        "Przesuń palcem w górę, w dół, w lewo lub w prawo (albo użyj strzałek na klawiaturze), a wszystkie kafelki na planszy pojadą tak daleko, jak się da.",
        "Gdy zetkną się dwa kafelki z tą samą liczbą, łączą się w jeden o podwójnej wartości: 2 i 2 dają 4, 4 i 4 dają 8 i tak dalej.",
        "Po każdym ruchu na pustym polu pojawia się nowa dwójka (czasem czwórka).",
        "Zdobądź kafelek 2048, żeby wygrać. Potem możesz grać dalej o wyższy wynik. Gra kończy się, gdy plansza jest pełna i nic już nie da się połączyć.",
        "Łatwy to większa plansza 5×5, Średni to klasyczna 4×4. W obu możesz cofnąć ostatni ruch. Trudny i tryb Codziennie to plansza 4×4 bez cofania.",
      ],
      tips: [
        "Wybierz róg i trzymaj w nim największy kafelek. W większości dobrych partii wszystko buduje się w stronę jednego rogu.",
        "Ruszaj się głównie w dwóch kierunkach (np. w dół i w lewo), a trzeciego użyj tylko wtedy, gdy musisz.",
        "Trzymaj rząd obok dużego kafelka pełny i uporządkowany. Dzięki temu połączenia będą się sypać jedno za drugim w stronę rogu.",
        "Nie goń za małymi połączeniami na środku planszy. Rozrzucają kafelki i zajmują miejsce.",
      ],
      faq: [
        ["Czy 2048 jest darmowe?", "Tak. Zagraj w 2048 za darmo w przeglądarce na telefonie, tablecie lub komputerze. Bez pobierania i bez rejestracji."],
        ["Co się dzieje po zdobyciu 2048?", "Wygrywasz! Możesz grać dalej, zbudować 4096 i jeszcze więcej, żeby podbić wynik."],
        ["Czy jest codzienne 2048?", "Tak. W trybie Codziennie wszyscy dostają te same nowe kafelki w tych samych miejscach, więc wyniki w codziennym rankingu to uczciwy wyścig."],
        ["Czy mogę cofnąć ruch?", "Na poziomach Łatwy i Średni możesz cofnąć ostatni ruch. Na Trudnym i w trybie Codziennie nie ma cofania."],
      ],
    },
    nonograms: {
      intro:
        "Zagraj w nonogramy online za darmo: na podstawie liczb ustal, które pola zamalować, i odkryj ukryty obrazek, od małej żabki po latarnię morską. Każdą łamigłówkę da się rozwiązać samą logiką, bez zgadywania. Do wyboru poziomy Łatwy, Średni, Trudny i codzienny obrazek.",
      howTo: [
        "Liczby przy każdym wierszu i nad każdą kolumną pokazują po kolei bloki zamalowanych pól w tej linii. „3 1” oznacza blok trzech pól, potem co najmniej jedną przerwę, a potem jedno pole.",
        "Stuknij pole, żeby je zamalować, albo przeciągnij palcem po wierszu lub kolumnie, żeby zamalować kilka naraz.",
        "Przełącz na ✕ (albo przytrzymaj pole), żeby oznaczyć pola, które na pewno są puste. Krzyżyki pomagają zobaczyć, gdzie bloki jeszcze się zmieszczą.",
        "Gdy każdy wiersz i każda kolumna zgadza się z liczbami, ukryty obrazek pojawi się w kolorze.",
        "Łatwy (od 5×5 do 8×8) i Średni (10×10) od razu pokazują błędy. Średni i tryb Codziennie dają trzy życia. Trudny (15×15) niczego nie sprawdza, dopóki obrazek nie jest gotowy.",
      ],
      tips: [
        "Zacznij od dużych liczb. W wierszu z 10 pól siódemka zawsze pokryje 4 środkowe pola, niezależnie od tego, gdzie się zaczyna. Policz od obu końców i zamaluj część wspólną.",
        "Szukaj linii, które są dokładnie pełne. Przy 10 polach „4 5” plus jedna przerwa to właśnie 10, więc cały wiersz jest już znany.",
        "Gdy wszystkie bloki w linii są narysowane, przekreśl resztę. Może to zrobić za ciebie Auto ✕.",
        "Przekreślaj pola, do których nie dosięgnie żaden blok, oraz pola po obu stronach skończonego bloku.",
        "Przeskakuj między wierszami i kolumnami: każde zamalowane lub przekreślone pole daje ci nowe wskazówki dla drugiego kierunku.",
        "Utknąłeś? Stuknij Naucz mnie, a Hops pokaże następne pole, które da się wyliczyć, i powie, jakiego triku użyć.",
      ],
      faq: [
        ["Co to jest nonogram?", "Nonogram to obrazkowa łamigłówka logiczna. Liczby przy wierszach i kolumnach mówią, ile pól z rzędu jest zamalowanych, a po rozwiązaniu wszystkich linii wyłania się obrazek z pikseli. Znasz je też jako obrazki logiczne, krzyżówki japońskie, malowanie liczbami, hanjie albo picross."],
        ["Jak rozwiązywać nonogramy?", "Zacznij od największych liczb i zamaluj pola, które muszą być zakryte, gdziekolwiek stanie blok (część wspólna). Przekreśl pola, których nie można zamalować, a potem przełączaj się między wierszami i kolumnami, wykorzystując to, co już ustaliłeś."],
        ["Czy w nonogramach trzeba zgadywać?", "Tutaj nie. Każdy nonogram w GameLake sprawdził solver: ma jedno jedyne rozwiązanie, do którego dojdziesz linia po linii, więc nigdy nie musisz zgadywać."],
        ["Co oznacza 0 w nonogramie?", "0 znaczy, że w tej linii nie ma żadnego zamalowanego pola, więc możesz przekreślić wszystkie jej pola."],
        ["Czy nonogramy są darmowe?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta. Co dzień czeka nowy obrazek."],
      ],
    },
    blockpuzzle: {
      intro:
        "Zagraj w Klocki (Block Puzzle) online za darmo, w przeglądarce: przeciągaj klocki z kolorowego szkła na witraż 9×9, wypełniaj rzędy, kolumny i kwadraty 3×3, żeby je usunąć, i łącz kombosy dla wysokiego wyniku. Bez pobierania, stworzone z myślą o telefonach, z nową Łamigłówką dnia każdego dnia.",
      howTo: [
        "Dostajesz naraz trzy klocki. Przeciągnij jeden na planszę i puść tam, gdzie cień pokazuje, że wyląduje.",
        "Wypełnij cały rząd, całą kolumnę albo jeden z dziewięciu kwadratów 3×3, a te klocki znikną i zrobi się miejsce.",
        "Usuń kilka linii jednym klockiem, żeby zdobyć kombo, i czyść plansze ruch po ruchu, żeby dostać bonus za serię.",
        "Gdy położysz wszystkie trzy klocki, dostajesz trzy nowe. Klocków nie można obracać.",
        "Gra kończy się, gdy żaden z twoich klocków nigdzie się nie mieści. Łatwy daje mniejsze klocki i jedno cofnięcie, Trudny podrzuca bardziej kłopotliwe kształty. W grze Codziennie wszyscy dostają te same klocki.",
      ],
      tips: [
        "Zostaw wolny środek planszy: duże klocki, jak poprzeczka na 5 pól albo duży narożnik, potrzebują miejsca.",
        "Zanim coś położysz, spójrz na wszystkie trzy klocki i największy ustaw jako pierwszy, póki jeszcze się mieści.",
        "Buduj wzdłuż krawędzi i w rogach, a unikaj pojedynczych pustych pól, które zapełni tylko klocek 1×1.",
        "Przygotuj dwie linie, które znikną razem, i zgarnij kombo zamiast czyścić po jednej linii.",
        "Nie wiesz, co zrobić? Kliknij Naucz mnie, a Hops pokaże ci dobre miejsce i wyjaśni, dlaczego.",
      ],
      faq: [
        ["Czy Klocki są darmowe?", "Tak. Graj w Klocki za darmo w przeglądarce na telefonie, tablecie albo komputerze, bez pobierania i bez rejestracji."],
        ["Jak zdobywać punkty w Klockach?", "Każdy położony klocek daje punkt. Usunięcie linii to 20 punktów, dwóch naraz 50, trzech naraz 90, a seria ruchów z usuwaniem mnoży twoje punkty nawet czterokrotnie."],
        ["Kiedy kończy się gra?", "Gdy żaden z trzech klocków z twojej tacki nie mieści się nigdzie na planszy. Zostawianie miejsca na duże klocki to klucz do długich gier."],
        ["Czy można obracać klocki?", "Nie. Jak w klasycznych Klockach, elementy zachowują swój kształt, więc musisz planować, gdzie który trafi."],
        ["Czy jest codzienna wersja Klocków?", "Tak. W grze Codziennie wszyscy dostają te same klocki w tej samej kolejności, więc możecie uczciwie porównać wyniki. Zdobądź docelowy wynik, żeby utrzymać swoją serię."],
        ["Czy gra celowo daje złe klocki?", "Nie. Klocki zależą tylko od ziarna i stałego zestawu dla poziomu trudności, takiego samego dla wszystkich. Gra nigdy nie patrzy, jak grasz, żeby było trudniej; sprawdza planszę tylko po to, żebyś nigdy nie dostał zestawu, z którego nic nie pasuje. Liczą się tylko umiejętności."],
      ],
    },
    mahjong: {
      intro:
        "Zagraj w Mahjong online za darmo, w przeglądarce: to układanka polegająca na dobieraniu par kafelków, w stylu Porcelana i Piwonia od GameLake: klasyczne znaki, koła i bambusy malowane jak biało-niebieska porcelana, w spokojnej herbaciarni. Każda plansza jest zbudowana tak, że da się ją rozwiązać.",
      howTo: [
        "Czyść planszę, dobierając pary identycznych kafelków.",
        "Możesz wybrać tylko wolny kafelek: taki, na którym nic nie leży i którego lewa albo prawa strona jest odsłonięta.",
        "Kliknij jeden wolny kafelek, potem jego bliźniaka, a oba znikną. Każdy kwiat pasuje do każdego innego kwiatu, a każda pora roku do każdej innej pory roku.",
        "Łatwy ma 72 kafelki i przyciemnia te, których jeszcze nie możesz wybrać. Średni ma 108 kafelków, a Trudny 144, bez przyciemniania.",
        "Utknąłeś i nie ma już par? Przetasowanie miesza pozostałe kafelki w planszę, którą nadal da się skończyć.",
      ],
      tips: [
        "Zaczynaj od góry i od długich rzędów: kafelki ze środka rzędu są blokowane najdłużej.",
        "Gdy widzisz wolne trzy albo cztery pasujące kafelki, pomyśl, zanim wybierzesz: weź parę, która uwolni najwięcej nowych kafelków.",
        "Nie spiesz się z łatwymi parami na brzegach, jeśli niczego nie odsłaniają.",
        "Szybkie dobieranie par jedna po drugiej buduje kombo i daje dodatkowe punkty.",
      ],
      faq: [
        ["Czy każdą planszę Mahjonga da się rozwiązać?", "Tak. Każda plansza powstaje przez rozegranie całej partii od końca, więc zawsze istnieje sposób, żeby ją wyczyścić. Przetasowanie to nie zmienia."],
        ["Jakie kafelki mogę ze sobą łączyć?", "Identyczne, na przykład dwie piątki kół. Wszystkie cztery kwiaty pasują do siebie nawzajem, tak samo jak cztery pory roku."],
        ["Czy ten Mahjong jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie albo komputerze, bez pobierania i bez konta."],
        ["Czy jest codzienny Mahjong?", "Tak. Plansza dnia jest taka sama dla wszystkich graczy tego dnia i ma własny ranking."],
        ["Czym różni się Mahjong od pasjansa Mahjong?", "Klasyczny Mahjong to gra dla czterech osób, które dobierają i odrzucają kamienie, by ułożyć układ. Pasjans Mahjong używa tych samych kamieni w łamigłówce dla jednej osoby: łączysz pary wolnych kamieni, aż plansza będzie pusta."],
        ["Czy Mahjong jest trudny do nauczenia?", "Pasjansa Mahjong nauczysz się w minutę: dotknij dwóch takich samych wolnych kamieni (nic na nich, jeden bok wolny). Kwiaty pasują do kwiatów, pory roku do pór roku, a na Łatwym zablokowane kamienie są przyciemnione."],
      ],
    },
    solitaire: {
      intro:
        "Zagraj w pasjans online za darmo: to klasyczny Klondike, stworzony z myślą o telefonach i komputerach. Każde rozdanie na GameLake sprawdził solver, więc każdą partię da się wygrać.",
      howTo: [
        "Przenieś wszystkie 52 karty na cztery stosy docelowe u góry, układając każdy kolor od asa do króla.",
        "W siedmiu kolumnach układaj karty malejąco, na przemian czerwone i czarne: czerwona 9 pasuje na czarną 10. Możesz przenosić razem cały ciąg odkrytych kart.",
        "Na puste miejsce w kolumnie możesz położyć tylko króla (albo ciąg zaczynający się od króla).",
        "Stuknij w talię, żeby odkrywać karty. Poziom Łatwy i Codziennie dobierają po jednej karcie, Średni i Trudny po trzy.",
        "Stuknij kartę, żeby sama poszła w najlepsze miejsce, albo przeciągnij ją tam, gdzie chcesz. Cofnij masz zawsze pod ręką, a w trybie Naucz mnie Hops pokaże dobry ruch i wyjaśni, dlaczego jest dobry.",
      ],
      tips: [
        "Odkrywaj zakryte karty, kiedy tylko możesz. To zwykle one blokują grę.",
        "Nie opróżniaj kolumny, jeśli nie masz pod ręką króla, który może na nią trafić.",
        "Jeśli możesz wybierać, graj kartami z kolumn, zanim sięgniesz po talię.",
        "Nie śpiesz się z odkładaniem niskich kart na stosy docelowe, jeśli jeszcze potrzebujesz ich do ciągu w drugim kolorze.",
      ],
      faq: [
        ["Czy każdy pasjans da się wygrać?", "Na GameLake tak. Każde rozdanie przed pokazaniem go tobie rozwiązał komputer, więc zawsze istnieje droga do wygranej."],
        ["Czym różni się dobieranie 1 karty od 3 kart?", "Przy jednej karcie odkrywasz z talii po jednej i jest łatwiej. Przy trzech możesz zagrać tylko wierzchnią, więc trudniej to zaplanować."],
        ["Czy pasjans jest darmowy?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez zakładania konta."],
        ["Czy jest codzienny pasjans?", "Tak. Rozdanie dnia jest tego dnia takie samo dla wszystkich i ma własny ranking."],
      ],
    },
    spider: {
      intro:
        "Zagraj w Pasjans Pająk online za darmo, z 1, 2 lub 4 kolorami. Dwie talie, dziesięć kolumn i duża satysfakcja za każdym razem, gdy pełny ciąg znika ze stołu.",
      howTo: [
        "Uprzątnij stół, układając osiem pełnych ciągów od króla do asa w jednym kolorze.",
        "Dowolną kartę możesz położyć na karcie o jeden wyższej, bez względu na kolor. Ale razem przenosisz tylko ciągi w tym samym kolorze.",
        "Gdy ułożysz pełny ciąg jednego koloru od króla do asa, sam zniknie ze stołu.",
        "Stuknij w talię, żeby rozdać po jednej nowej karcie na każdą kolumnę. Nie rozdasz kart, gdy któraś kolumna jest pusta.",
        "Poziom Łatwy to 1 kolor, Średni 2 kolory, a Trudny wszystkie 4. Gra Codziennie używa 2 kolorów.",
      ],
      tips: [
        "Jeśli możesz, układaj karty w jednym kolorze. Ciągów z mieszanych kolorów nie przeniesiesz razem.",
        "Puste kolumny są na wagę złota. Użyj ich do rozplątania ciągów, zamiast od razu je zapełniać.",
        "Odkrywaj zakryte karty, zanim rozdasz nowy rząd. Każde rozdanie przysypuje kolumny.",
        "Przy 2 i 4 kolorach Cofnij to twój przyjaciel: wypróbuj pomysł i wróć, jeśli nic z niego nie wyjdzie.",
      ],
      faq: [
        ["W ilu kolorach grać w Pasjansa Pająka?", "Zacznij od 1 koloru (Łatwy), żeby poznać grę, potem przejdź na 2 kolory (Średni), a 4 kolory (Trudny) zostaw na prawdziwe wyzwanie."],
        ["Dlaczego nie mogę rozdać nowych kart?", "Przed rozdaniem nowego rzędu w każdej kolumnie musi leżeć co najmniej jedna karta. Najpierw przenieś kartę na puste miejsce."],
        ["Czy Pasjans Pająk jest darmowy?", "Tak, grasz za darmo w przeglądarce na każdym urządzeniu, bez pobierania."],
        ["Co to jest Pasjans Pająk?", "Pasjans na dwie talie i dziesięć kolumn. Układasz sekwencje od Króla do Asa, a każda pełna sekwencja w jednym kolorze schodzi ze stołu."],
        ["Czy jest codzienny Pasjans Pająk?", "Tak. Rozdanie dnia ma dwa kolory, jest takie samo dla wszystkich tego dnia i ma własny ranking."],
      ],
    },
    freecell: {
      intro:
        "Zagraj w FreeCell online za darmo, w klasycznych ponumerowanych rozdaniach. Wszystkie karty są odkryte od początku, więc liczy się planowanie, a prawie każde rozdanie da się rozwiązać.",
      howTo: [
        "Przenieś wszystkie karty na cztery stosy docelowe, układając każdy kolor od asa do króla.",
        "W ośmiu kolumnach układaj karty malejąco, na przemian czerwone i czarne, np. czarna 7 na czerwonej 8.",
        "Cztery wolne pola u góry służą do odkładania pojedynczych kart, kiedy robisz porządek.",
        "Możesz przenieść kilka kart naraz, jeśli masz dość wolnych pól i pustych kolumn, żeby przenieść je po jednej.",
        "Stuknij kartę, żeby poszła w najlepsze miejsce, albo ją przeciągnij. Karty, które już się nie przydadzą, same trafiają na stosy docelowe.",
      ],
      tips: [
        "Wolne pola szybko się zapełniają. Używaj ich tylko wtedy, gdy ruch wyraźnie przybliża cię do uwolnienia asa lub niskiej karty.",
        "Pusta kolumna jest warta więcej niż wolne pole: pozwala przenosić dłuższe ciągi.",
        "Najpierw uwalniaj asy i dwójki. To zakopane niskie karty blokują większość gier.",
        "Zanim zaczniesz, zaplanuj kilka ruchów do przodu. Widać wszystkie karty, więc nic cię nie zaskoczy.",
      ],
      faq: [
        ["Czy każde rozdanie FreeCell da się wygrać?", "Prawie każde. Wśród klasycznych ponumerowanych rozdań tylko jedno (nr 11982) jest znane jako nierozwiązywalne i nie używamy go tutaj."],
        ["Co oznaczają numery rozdań?", "To klasyczne numery rozdań FreeCell, więc możesz porównać wyniki z tego samego rozdania ze znajomymi."],
        ["Czy FreeCell jest darmowy?", "Tak. Grasz za darmo w przeglądarce na telefonie lub komputerze, bez pobierania."],
        ["Co to jest FreeCell?", "Pasjans na jedną talię, w którym wszystkie 52 karty leżą odkryte w ośmiu kolumnach, a cztery wolne komórki służą do odkładania kart. Nic nie jest ukryte i nie ma talii do dobierania: wygrywa plan, nie szczęście."],
        ["Czy jest codzienny FreeCell?", "Tak. Rozdanie dnia jest takie samo dla wszystkich tego dnia i ma własny ranking."],
      ],
    },
    minesweeper: {
      intro:
        "Klasyczny Saper w nowej wersji na telefon: oczyść planszę, nie wykopując min ukrytych pod polami. Każdą planszę da się rozwiązać samą logiką, więc nigdy nie musisz zgadywać.",
      howTo: [
        "Dotknij dowolnego pola, żeby kopać. Pierwsze dotknięcie jest zawsze bezpieczne i zwykle odkrywa spory kawałek pola.",
        "Liczba pokazuje, ile min styka się z tym polem, licząc też po skosie.",
        "Gdy masz pewność, że pod polem jest mina, przytrzymaj je (albo przełącz na tryb Flagi), żeby wbić flagę.",
        "Odkryj wszystkie bezpieczne pola, żeby oczyścić planszę. Wykopanie miny kończy grę.",
        "Wybierz Łatwy (9×9, 10 min), Średni (14×10, 21) lub Trudny (18×12, 36) albo zagraj w Pole dnia, takie samo dla wszystkich.",
      ],
      tips: [
        "Zacznij od brzegów odkrytego piasku: 1, które dotyka tylko jednego zakrytego pola, oznacza, że to pole jest miną.",
        "Jeśli liczba ma już oznaczone wszystkie swoje miny, każde inne pole wokół niej jest bezpieczne.",
        "Szukaj przy krawędziach wzorów 1-2-1 i 1-2-2-1; zawsze rozwiązują się tak samo.",
        "Utknąłeś? Dotknij Naucz mnie: Hops podświetli liczby do odczytania i pola, które rozstrzygają, wyjaśni dlaczego, a koniczyna na szczęście raz na grę cię uratuje.",
      ],
      faq: [
        ["Czy ten Saper jest darmowy?", "Tak. Saper w GameLake jest darmowy w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i bez rejestracji."],
        ["Czy kiedykolwiek muszę zgadywać?", "Nie. Każda plansza jest tworzona tak, żeby dało się ją rozwiązać logiką od pierwszego dotknięcia."],
        ["Jak postawić flagę na telefonie?", "Przytrzymaj pole albo przełącz przycisk trybu na Flagę i dotknij."],
        ["Czym jest Pole dnia?", "Jedna plansza dziennie, taka sama dla wszystkich graczy. Twój czas i wynik trafiają do dzisiejszego rankingu, a rozwiązywanie codziennie wydłuża serię."],
        ["Co oznaczają liczby w Saperze?", "Każda liczba mówi, ile min dotyka tego pola, licząc wszystkich ośmiu sąsiadów, także po skosie. Jedynka obok tylko jednego zakrytego pola oznacza, że jest tam mina."],
        ["Jak grać w Sapera?", "Dotknij pola, żeby kopać; pierwsze jest zawsze bezpieczne. Z liczb wywnioskuj, gdzie są miny, oznacz je flagami i odkryj wszystkie bezpieczne pola, żeby wygrać."],
      ],
    },
    sudoku: {
      intro:
        "Zagraj w sudoku online za darmo: codziennie nowa łamigłówka i trzy poziomy trudności. Każde sudoku ma dokładnie jedno rozwiązanie i jest oceniane według potrzebnych technik, więc Łatwy naprawdę jest łatwy, a Trudny naprawdę trudny.",
      howTo: [
        "Wypełnij siatkę 9×9 tak, żeby w każdym wierszu, każdej kolumnie i każdym kwadracie 3×3 każda cyfra od 1 do 9 pojawiła się dokładnie raz.",
        "Stuknij pole, a potem cyfrę, którą chcesz wpisać. Na komputerze możesz używać strzałek i klawiszy 1–9.",
        "Włącz notatki, żeby zapisywać kandydatów, kiedy myślisz.",
        "Zła cyfra kosztuje życie, a masz ich trzy. Zacięło się? Stuknij Naucz mnie: Hops zakreśli cyfry, na które warto spojrzeć, podświetli pole do wypełnienia i wyjaśni dlaczego. Uczysz się sztuczki, a nie dostajesz samej odpowiedzi.",
      ],
      tips: [
        "Najpierw przejrzyj każdą cyfrę od 1 do 9 w kwadratach: te „ukryte jedynki” rozwiązują większość łatwych łamigłówek.",
        "Na poziomie Średnim i Trudnym używaj notatek. Gdy dwa pola w wierszu mogą być tylko tymi samymi dwiema cyframi, usuń te cyfry z reszty wiersza.",
        "Zacznij od wiersza, kolumny lub kwadratu z największą liczbą cyfr. Ma najmniej możliwości.",
        "Jeśli nie masz pewności, zostaw pole puste. Strzał, który kosztuje życie, jest gorszy niż chwila namysłu.",
      ],
      faq: [
        ["Ile jest łamigłówek sudoku?", "Nieskończenie wiele. Nowa łamigłówka generuje się za każdym razem, gdy klikniesz Nowa gra, a do tego jest jedna Łamigłówka dnia dla wszystkich."],
        ["Czym różnią się poziomy?", "Łatwy da się rozwiązać, szukając pojedynczych cyfr, Średni wymaga par, a Trudny trudniejszych technik opartych na parach i liniach w kwadratach."],
        ["Czy mogę wrócić do łamigłówki później?", "Tak. Gra zapisuje się na twoim urządzeniu i wracasz do niej dokładnie w tym samym miejscu."],
        ["Jak grać w sudoku?", "Wypełnij planszę 9×9 tak, żeby w każdym wierszu, każdej kolumnie i każdym kwadracie 3×3 cyfry od 1 do 9 były dokładnie raz. Zacznij od najbardziej wypełnionych wierszy i kwadratów: tam jest najmniej możliwości."],
        ["Czy sudoku jest dobre dla mózgu?", "To dobry codzienny trening logiki, skupienia i pamięci roboczej, zwłaszcza gdy rozwiązujesz je myśleniem, a nie zgadywaniem. To przyjemny nawyk, a nie leczenie."],
      ],
    },
    wordsearch: {
      intro:
        "Zagraj w wykreślankę online za darmo: tematyczne łamigłówki w ośmiu językach. Znajdź wszystkie ukryte słowa w siatce liter, od spokojnych plansz 8×8 po podchwytliwe siatki 12×12, gdzie słowa biegną w każdą stronę. Możesz też ścigać się ze znajomym online: oboje dostajecie tę samą łamigłówkę, a wygrywa ten, kto pierwszy znajdzie wszystkie słowa.",
      howTo: [
        "Spójrz na listę słów i znajdź każde z nich w siatce.",
        "Przeciągnij palcem lub myszką po słowie albo stuknij jego pierwszą, a potem ostatnią literę.",
        "Znalezione słowa zostają zakreślone i skreślone na liście. Znajdź wszystkie, żeby skończyć.",
        "Łatwy ukrywa 6 słów w poziomie i w pionie, Średni dodaje przekątne, a Trudny to siatka 12×12 ze słowami w każdym z ośmiu kierunków, także od tyłu.",
      ],
      tips: [
        "Zacznij od rzadkich liter, jak Q, Z, X czy J. Łatwo je wypatrzyć i zawężają miejsce, w którym może być słowo.",
        "Szukaj od razu dwóch pierwszych liter słowa, a nie samej pierwszej.",
        "Na Trudnym pamiętaj, że słowa mogą biec od prawej do lewej i od dołu do góry.",
        "Żeby się ścigać, otwórz zakładkę Wyścig. Zagraj ze znajomym daje link do wysłania, a Szybka gra znajdzie kolejnego gracza w twoim języku. Jeśli nikt nie pojawi się w 20 sekund, zagrasz z Hopsem. Oboje dostajecie tę samą siatkę, a wygrywa ten, kto pierwszy znajdzie wszystkie słowa.",
      ],
      faq: [
        ["Czy wykreślanka jest darmowa?", "Tak, jest darmowa w przeglądarce, bez pobierania. Każda gra to nowa łamigłówka, a do tego jest Łamigłówka dnia."],
        ["Jakie są tematy?", "Łamigłówki mają swoje tematy, na przykład życie nad jeziorem, zwierzęta, owoce, pogoda i sport, a słowa są w twoim języku."],
        ["Czy mogę grać na telefonie?", "Tak. Gra jest stworzona pod dotyk: przeciągnij palcem po słowie albo stuknij jego pierwszą i ostatnią literę."],
        ["Czy jest wykreślanka dla dwóch graczy?", "Tak. Wybierz Wyścig, a potem Zagraj ze znajomym, żeby wysłać link, albo Szybka gra, żeby ścigać się z kimś, kto szuka gry w twoim języku. Oboje dostajecie tę samą łamigłówkę, a wygrywa ten, kto skończy pierwszy. Gra jest darmowa i nie wymaga konta."],
      ],
    },
    scramble: {
      intro:
        "Zagraj w anagramy online za darmo: ułóż litery w poprawne słowo, a podpowiedzią będzie temat rundy. W każdej rundzie osiem słów od Łatwego do Trudnego, nowe Anagramy dnia codziennie i wyścigi ze znajomym.",
      howTo: [
        "Każda runda ma temat, na przykład Owoce albo Pod wodą, i rząd słów do odgadnięcia.",
        "Stukaj w pływające litery po kolei, żeby ułożyć słowo, albo wpisuj je na klawiaturze. Stuknij ułożoną literę, żeby ją cofnąć.",
        "Gdy wszystkie pola są pełne, słowo zostaje sprawdzone. Liczy się też inne prawdziwe słowo z tych samych liter.",
        "Pomieszaj tasuje litery od nowa, Pomiń przechodzi do innego słowa, a Podpowiedź wstawia następną dobrą literę (trzy na rundę).",
        "Łatwy ma krótkie słowa z podaną pierwszą literą, Średni 4 do 8 liter, Trudny 6 do 10. Anagramy dnia są takie same dla wszystkich.",
      ],
      tips: [
        "Najpierw znajdź pierwszą literę. Gdy już leży na miejscu, resztę słowa widać dużo łatwiej.",
        "Szukaj par liter, które często występują razem, jak SZ, CZ, RZ, CH czy PRZ.",
        "Skorzystaj z tematu: wymyśl w głowie kilka pasujących słów i sprawdź, które ma właśnie te litery.",
        "Utknąłeś? Pomieszaj litery. Gdy zobaczysz je w innej kolejności, słowo często samo rzuca się w oczy.",
      ],
      faq: [
        ["Jak rozwiązywać anagramy?", "Zacznij od tematu i pierwszej litery, poszukaj częstych par liter, a potem dopasuj pozostałe. Pomieszanie liter pomaga spojrzeć na słowo świeżym okiem."],
        ["Czy Anagramy są darmowe?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Czy są codzienne anagramy?", "Tak. Anagramy dnia mają tego dnia ten sam temat i te same słowa dla wszystkich, a do tego liczą się do twojej serii."],
        ["Czy mogę zagrać w anagramy ze znajomym?", "Tak. Wybierz Wyścig, potem Zagraj ze znajomym i wyślij link. Oboje dostajecie te same litery, a wygrywa ten, kto pierwszy odgadnie wszystkie słowa."],
      ],
    },
    memory: {
      intro:
        "Zagraj w memory online za darmo: odkrywaj po dwie karty i znajdź wszystkie pasujące pary. Wybierz planszę od 6 do 18 par ze skarbami z bazaru (karty Kosmiczne pocztówki i Odkrywca wysp odblokujesz, zdobywając poziomy), pobij swój rekord w Solo, zmierz się z Hopsem na poziomie Łatwym, Średnim lub Trudnym, zagraj ze znajomymi na jednym urządzeniu albo online i spróbuj planszy dnia, tej samej dla wszystkich.",
      howTo: [
        "Wszystkie karty zaczynają zakryte. Stuknij kartę, żeby ją odkryć, a potem drugą.",
        "Jeśli obrazki pasują, para jest twoja i ruszasz jeszcze raz. Jeśli nie, obie karty znowu się zakrywają, więc zapamiętaj, gdzie leżały!",
        "W Solo opróżnij planszę w jak najmniejszej liczbie ruchów. Im mniej ruchów, tym więcej gwiazdek, a twój rekord dla każdego rozmiaru planszy zostaje zapisany.",
        "Przeciwko Hopsowi lub znajomym gracie na zmianę. Wygrywa ten, kto ma najwięcej par po znalezieniu ostatniej.",
        "Plansza dnia ma tego dnia te same 12 par dla wszystkich, więc możesz porównać liczbę ruchów ze znajomymi.",
      ],
      tips: [
        "Zacznij od rogu i odkrywaj planszę po kolei: miejsca w rzędzie łatwiej zapamiętać niż rozrzucone losowo.",
        "Nazywaj w myślach obrazki, gdy się pojawiają (czapla, lewy górny róg; kaczka, środek), a zapamiętasz je lepiej.",
        "Jeśli bliźniak twojej pierwszej karty jeszcze się nie pokazał, odkryj kartę, której nikt nie widział: tak czy inaczej dowiesz się czegoś nowego.",
        "Obserwuj też ruchy Hopsa: każda karta, którą odkrywa, to darmowa informacja dla ciebie.",
        "Utknąłeś? Wybierz Naucz mnie, a Hops wskaże parę, którą już widziałeś, albo podpowie, którą kartę wypróbować.",
      ],
      faq: [
        ["Jak grać w memory?", "Rozłóż wszystkie karty zakryte. W swoim ruchu odkryj dwie karty. Pasująca para jest twoja i grasz dalej, a dwa różne obrazki wracają zakryte. Gdy znajdziecie wszystkie pary, wygrywa gracz z największą liczbą par."],
        ["Ile kart jest w memory?", "Tutaj sam wybierasz: 12 kart (6 par), 16 (8 par), 20 (10 par), 24 (12 par) lub 36 kart (18 par). Małe plansze są dobre dla młodszych dzieci, a 36 kart to prawdziwy trening pamięci."],
        ["Czy memory jest dobre dla dzieci?", "Tak. Szukanie par ćwiczy pamięć krótkotrwałą, koncentrację i uwagę, a obrazki nie wymagają czytania. Zacznij od 6 par i przejdź wyżej, gdy zrobi się łatwo."],
        ["Jaka jest najlepsza strategia w memory?", "Odkrywaj nowe karty, gdy nie znasz żadnej pary, a pary, które już widziałeś, zbieraj w pierwszej kolejności. Pamiętaj też karty, które odkrywają przeciwnicy."],
        ["Czy mogę zagrać w memory ze znajomymi?", "Tak. Wybierz Znajomi, żeby grać we 2 do 4 osób na zmianę na jednym urządzeniu, albo Online, żeby zagrać ze znajomymi gdziekolwiek przez link lub kod, albo w szybkim meczu."],
      ],
    },
    drawtogether: {
      intro:
        "Graj za darmo w Rysujcie razem: dwie osoby rysują ten sam obraz w tym samym czasie, każda na swoim telefonie lub komputerze, i widzą na żywo, jak pojawiają się linie drugiej osoby. Proste, szybkie narzędzia (pióro, półprzezroczysty marker, kredka świecowa, tęcza, stemple i wypełnianie), które działają płynnie, nawet gdy rysunek robi się bardzo szczegółowy, i darmowy link z zaproszeniem bez rejestracji. Możesz też rysować sam na tym urządzeniu i zapisać obrazek.",
      howTo: [
        "Wybierz Online, utwórz stół i wyślij link drugiej osobie. Gdy go otworzy, jesteście na tym samym płótnie.",
        "Wybierz narzędzie pod płótnem: Pióro, Marker, Kredka świecowa, Tęcza, Stemple, Gumka albo Wypełnij. Potem dotknij koloru albo ostatniego, żeby zmieszać własny.",
        "Maluj palcem, myszką albo rysikiem. Linie drugiej osoby pojawiają się, gdy je rysuje, z jej imieniem przy pędzlu.",
        "Cofnij zabiera tylko twoje linie. Przyciskiem menu zmienisz papier albo zaczniesz nowe płótno (online oboje musicie się zgodzić).",
        "Dotknij Zapisz, by zachować gotowy obraz na urządzeniu. Nic nie jest wysyłane.",
      ],
      tips: [
        "Najpierw pokoloruj duże obszary półprzezroczystym Markerem, a potem narysuj kontury Piórem na wierzchu.",
        "Narysuj Piórem zamknięty kształt i wypełnij go jednym dotknięciem. Stemple rozsypują serduszka, gwiazdki albo kwiatki wzdłuż linii.",
        "Powiększ dwoma palcami drobne szczegóły i dotknij procentów, żeby znów zobaczyć cały rysunek.",
        "Brak pomysłu? Dotknij Potrzebujesz pomysłu?, a Hops podsunie wam coś do wspólnego malowania.",
        "Podzielcie się pracą: jedno maluje tło, drugie to, co z przodu. To fajny sposób, by rozmawiać bez słów.",
      ],
      faq: [
        ["Czy dwie osoby mogą rysować online na jednym płótnie?", "Tak. Wybierz **Online**, utwórz stół i wyślij link. Każde z was maluje na swoim urządzeniu i widzicie linie drugiej osoby, gdy powstają, bez konta i bez aplikacji."],
        ["Czy Rysujcie razem jest za darmo?", "Tak, za darmo w przeglądarce na telefonie, tablecie i komputerze. Bez zakupów i bez instalowania."],
        ["Czy druga osoba może cofnąć moje linie?", "Nie. Cofnij zabiera tylko twoje linie, nigdy linii drugiej osoby. Gumki możecie oboje używać w dowolnym miejscu rysunku, jak na papierze."],
        ["Jak zapisać nasz rysunek?", "Dotknij **Zapisz**. Obraz powstaje na twoim urządzeniu, z wybranym papierem, i stamtąd go zapisujesz lub udostępniasz. Nie jest nigdzie wysyłany."],
        ["Co się stanie, gdy druga osoba wyjdzie?", "Obraz zostaje. Możesz malować dalej sam albo zaprosić ją ponownie, a nowy stół zacznie od tego samego obrazu."],
      ],
    },
    lovetester: {
      intro:
        "Zagraj za darmo w Love Tester: retro automat miłości dla dwojga. Zamiast zgadywać po imionach, sprawdza coś prawdziwego: czy potraficie stukać w tym samym rytmie. Każde ma swój przycisk; im bliżej siebie wypadną stuknięcia, tym goręcej na mierniku, od Lodowato do Bratnich dusz. Na jednym telefonie lub klawiaturze, albo na dwóch telefonach z linkiem.",
      howTo: [
        "Wpiszcie imiona, wybierzcie rytm (Wolny taniec, Popowe zauroczenie albo Szybka randka) i naciśnijcie Uruchom maszynę.",
        "Po odliczaniu pierścienie lecą w stronę serca. Stuknij w swój przycisk, gdy pierścień do niego dotrze. Na klawiaturze lewy przycisk to A, prawy to L.",
        "Każde uderzenie ocenia, jak blisko siebie i rytmu były wasze stuknięcia. Wspólne stuknięcia najszybciej napełniają miernik.",
        "Po 30 sekundach maszyna ogłasza werdykt: poziom miłości, jak często byliście zgrani, najlepszą serię i kto stuka za wcześnie lub za późno.",
      ],
      tips: [
        "Patrzcie na ten sam pierścień, nie na kciuk drugiej osoby.",
        "Zacznijcie od Wolnego tańca, a gdy złapiecie rytm, spróbujcie szybszego.",
        "Liczcie rytm razem na głos. Działa lepiej, niż myślicie.",
      ],
      faq: [
        ["Jak działa Love Tester?", "Mierzy rytm, nie imiona. Przy każdym uderzeniu oboje stukacie, a im bliżej siebie i rytmu, tym wyższy wynik miłości."],
        ["Czy możemy grać na dwóch telefonach?", "Tak. Wybierzcie Online i wyślij partnerowi link. Oboje naciskacie Gotowe, a maszyna odlicza wam start w tej samej chwili."],
        ["Jak zdobyć 100% w teście miłości?", "Stukajcie razem, równo w rytm, przez całą rundę. Im bliżej siebie trafiają wasze stuknięcia, tym bardziej rośnie wskaźnik; zostańcie zgrani do końca, a maszyna powie Bratnie dusze."],
      ],
    },
    escaperoom: {
      intro:
        "Zagraj za darmo w przeglądarce w escape room online dla dwojga: Dom zegarmistrza. Ty jesteś zamknięty w gabinecie, twój przyjaciel w warsztacie obok, a każdy pokój ma wskazówki do kłódek drugiego. Przeczytaj mu swoje zegary, niech on przeczyta ci swoje słoiki, podajcie sobie kółko zębate i klucz przez klapkę, a na koniec przekręćcie klamki razem. Około 20 minut, bez pobierania, każdy pokój w prawdziwym 3D. Do rozwiązania są cztery sprawy: Dom zegarmistrza, Wagon sypialny (dwa przedziały nocnego pociągu), Apartament 214 (dwa apartamenty wielkiego hotelu z lat dwudziestych) i ta trudna, Nocna galeria: muzeum po zamknięciu, trzy sale i czternaście kłódek.",
      howTo: [
        "Wybierz sprawę, naciśnij Graj z przyjacielem i wyślij link z zaproszeniem. Każde z was dostaje jeden z jej dwóch pokoi.",
        "Przeciągaj, żeby rozejrzeć się po całym pokoju, i dotknij tego, co przyciągnie twój wzrok, żeby obejrzeć to z bliska. Kłódki otwierasz w zbliżeniach.",
        "Twoje wskazówki otwierają jego kłódki, a jego twoje, więc rozmawiajcie: piszcie w tubie głosowej, wysyłajcie szybkie wiadomości albo zadzwońcie do siebie.",
        "Podawajcie przedmioty przez klapkę w ścianie. Gdy oboje drzwi są otwarte, przekręćcie klamki w tej samej chwili, żeby uciec.",
      ],
      tips: [
        "Opisuj dokładnie, co widzisz: liczą się rozmiary, kolory, symbole i kolejność.",
        "Utknęliście? Każda kłódka ma trzy podpowiedzi, od szturchnięcia do odpowiedzi. Co trzy podpowiedzi tracicie gwiazdkę.",
        "Grajcie na komputerze i telefonie albo na dwóch telefonach na jednej kanapie: każde potrzebuje własnego ekranu.",
      ],
      faq: [
        ["Jak grać w escape room online we dwoje?", "Każdy gracz otwiera swój pokój na swoim urządzeniu. Wskazówki do kłódek jednego pokoju są w drugim, więc opisujecie sobie, co widzicie, i podajecie przedmioty przez klapkę, aż oboje drzwi się otworzą."],
        ["Czy ten escape room online jest darmowy?", "Tak. Jest darmowy, działa w przeglądarce na telefonie i komputerze, bez pobierania i bez konta."],
        ["Czy mogę grać w escape room sam?", "Tak. Wybierz Graj sam przy dowolnej sprawie i grasz w obu pokojach: przełączasz się przyciskiem pokoju u góry, a to, co włożysz do klapy, trafia od razu do twojego drugiego pokoju. Zamek, który wymaga was obojga, daje ci 15 sekund na przejście od jednych drzwi do drugich. Ucieczki solo liczą się w tym samym rankingu co ucieczki we dwoje."],
        ["Ile to trwa?", "Większość par ucieka z domu zegarmistrza w 15–30 minut. Skończcie w mniej niż 18 minut z niewieloma podpowiedziami, żeby zdobyć trzy gwiazdki."],
        ["Ile jest spraw?", "Cztery: Dom zegarmistrza, Wagon sypialny, Apartament 214 i Nocna galeria. Każda ma swoje pokoje, własne zagadki i własny sposób podawania rzeczy: klapkę, szparę pod drzwiami, windę kuchenną albo szczelinę biura rzeczy znalezionych."],
        ["Dlaczego Nocna galeria jest trudna?", "Każda wskazówka jest podzielona między dwie sale, więc nikt nie otworzy kłódki sam. Trzy błędne kody z rzędu blokują tę kłódkę na 20 sekund, podpowiedzi otwierają się po trzech minutach, a każda dodaje dwie minuty do waszego czasu. Na koniec spotykacie się w skarbcu i pociągacie obie dźwignie w ciągu dwóch sekund."],
      ],
    },
    twotruths: {
      intro:
        "Zagraj za darmo online w Dwie prawdy i jedno kłamstwo: klasyczną grę na poznanie się dla par, znajomych i na imprezy. Napisz trzy rzeczy o sobie, dwie prawdziwe i jedno kłamstwo, a reszta spróbuje je złapać. Brak pomysłów? Dotknij Daj mi pomysł, by zobaczyć początki zdań z pięciu zestawów, od Przyjaciele po Impreza. Podawajcie sobie jeden telefon albo grajcie każde na swoim z linkiem zaproszenia.",
      howTo: [
        "Dodaj imiona (od 2 do 8), wybierz zestaw i liczbę kolejek na osobę, a potem dotknij Otwórz akta.",
        "Opowiadający pisze trzy zdania o sobie, zaznacza kłamstwo i zatwierdza. Reszta nie patrzy.",
        "Podaj telefon: każdy zgadujący wybiera zdanie, które uważa za kłamstwo. Najpierw możesz zadać jedno pytanie.",
        "Kłamstwo dostaje pieczątkę: 10 punktów dla każdego, kto je złapał, i 10 dla opowiadającego za każdego nabranego. Potem opowiada historię jednej z prawd.",
      ],
      tips: [
        "Najlepsze kłamstwa są nudne: mały, wiarygodny szczegół wygrywa z szaloną historią.",
        "Niech jedna prawda brzmi tak nieprawdopodobnie, że wygląda na kłamstwo.",
        "Online wszyscy piszą jednocześnie, więc runda idzie szybko nawet w osiem osób.",
      ],
      faq: [
        ["Jak grać w Dwie prawdy i jedno kłamstwo?", "Każdy gracz mówi trzy zdania o sobie: dwa prawdziwe i jedno kłamstwo. Reszta zgaduje, które to kłamstwo. Złapanie go daje punkty zgadującemu, a nabranie innych opowiadającemu."],
        ["Jakie są dobre pomysły na dwie prawdy i jedno kłamstwo?", "Najlepiej działają małe, konkretne fakty: pierwsza praca, jedzenie, którego nie znosisz, miejsce, w którym byłeś. W grze dotknij Daj mi pomysł, by zobaczyć początki zdań o dzieciństwie, podróżach, związku i nie tylko."],
        ["Czy w Dwie prawdy i jedno kłamstwo można grać online?", "Tak. Wybierz Online, zaproś znajomych albo partnera linkiem i każde gra na swoim telefonie. To darmowe i nie wymaga pobierania."],
      ],
    },
    minddial: {
      intro:
        "Zagraj za darmo w Mind Dial: grę we wskazówki dla 2–8 graczy. Każda karta to skala między dwoma przeciwieństwami, na przykład Zimne i Gorące. Jeden gracz w tajemnicy widzi, gdzie jest cel, i daje wskazówkę; reszta obraca strzałkę, żeby go znaleźć. Punkty zdobywa cała drużyna, więc to świetna gra dla par, przyjaciół i rodziny. Podawajcie sobie jeden telefon albo grajcie na kilku z linkiem.",
      howTo: [
        "Dodaj imiona (od 2 do 8), wybierz 6 albo 10 kart i naciśnij Start.",
        "Osoba dająca wskazówkę bierze telefon, patrzy na tajny cel i wymyśla wskazówkę pasującą do tego miejsca na skali. Mówi ją na głos albo wpisuje.",
        "Podaj dalej: reszta czyta wskazówkę, przeciąga strzałkę tam, gdzie ich zdaniem jest cel, i zatwierdza.",
        "Pojawia się cel: 4 punkty za trafienie w dziesiątkę, 3 za blisko, 2 za prawie. Dający wskazówkę zmienia się co kartę. Na końcu sumujecie punkty drużyny.",
      ],
      tips: [
        "Dobra wskazówka leży gdzieś pośrodku: między Zimnym a Gorącym „zupa” wskazuje cieplej niż „lody”.",
        "Pogadajcie, zanim zatwierdzicie. Kłótnia o strzałkę to połowa zabawy.",
        "Na kilku telefonach każdy ustawia swoją strzałkę, a drużyna dostaje średnią.",
      ],
      faq: [
        ["Jak grać w Mind Dial?", "Jeden gracz widzi ukryty punkt na skali między dwoma przeciwieństwami i daje wskazówkę. Reszta obraca strzałkę tam, gdzie ich zdaniem jest punkt. Im bliżej, tym więcej punktów dla całej drużyny."],
        ["Ile osób może grać?", "Od 2 do 8, na jednym telefonie albo każde na swoim z linkiem zaproszenia."],
        ["Czy to za darmo?", "Tak, za darmo w przeglądarce, bez pobierania i konta."],
      ],
    },
    mash: {
      intro:
        "Zagraj w MASH online za darmo: klasyczną papierową wróżbę ze szkolnej ławki, na kartce z zeszytu. MASH to angielskie inicjały czterech domów: Mansion, Apartment, Shack, House (rezydencja, mieszkanie, szałas, dom). Wpisz po cztery opcje na miesiąc miodowy, pracę, zwierzaka, pojazd i randkę marzeń (albo zostaw nasze pomysły), narysuj spiralę, a MASH odliczy twoją przyszłość. W parze? Wpiszcie sobie nawzajem opcje, śmiech gwarantowany.",
      howTo: [
        "Wpisz, czyja to przyszłość, i uzupełnij cztery opcje w każdej linijce albo dotknij kostki, żeby dostać nowe pomysły.",
        "Naciśnij Narysuj spiralę, a potem Stop, kiedy chcesz. Liczba zwojów to twoja magiczna liczba.",
        "MASH liczy po wszystkich opcjach i skreśla tę, na którą trafi, pomijając linijki z jedną opcją.",
        "Gdy w każdej linijce zostanie jedna opcja, to twoja przyszłość. Udostępnij ją, zakręć jeszcze raz albo zrób przyszłość partnera.",
      ],
      tips: [
        "Mieszaj opcje marzeń z absurdalnymi: zabawne przyszłości najlepiej się udostępnia.",
        "W parze: w tajemnicy wpisz opcje partnera i pozwól mu narysować spiralę.",
      ],
      faq: [
        ["Co znaczy MASH?", "To angielskie inicjały Mansion, Apartment, Shack i House: czterech miejsc, gdzie możesz zamieszkać. Pozostałe linijki wybierasz ty."],
        ["Jak działa liczenie?", "Magiczna liczba odlicza po wszystkich pozostałych opcjach i skreśla tę, na którą trafi, aż w każdej linijce zostanie jedna."],
        ["Co to jest gra MASH?", "Papierowa wróżba ze szkolnych lat: wpisujesz opcje na dom, pracę, zwierzaka i więcej, rysujesz spiralę, żeby dostać magiczną liczbę, i odliczasz do jednej przyszłości. To tylko zabawa."],
        ["Jak grać w MASH na papierze?", "Napisz MASH na górze, po cztery opcje na listę i rysuj spiralę, aż ktoś powie stop; policz jej zwoje. Odliczaj opcje tą liczbą i skreślaj tę, na którą trafisz, aż na każdej liście zostanie jedna."],
      ],
    },
    fortune: {
      intro:
        "Zagraj za darmo w papierowe piekło-niebo: klasyk ze szkoły, zrobiony dla dwojga. Jedno porusza papierem, drugie wybiera kolor i dwie liczby, a ostatnia klapka zdradza wróżbę. Cztery zestawy (Miłość, Nasza przyszłość, Wyzwania dla dwojga i Pomysły na randkę) albo napisz własne osiem wróżb i wyślij link drugiej osobie.",
      howTo: [
        "Wybierz zestaw. Druga osoba wybiera jeden z czterech kolorów.",
        "Piekło-niebo otwiera się raz na każdą literę koloru, na zmianę wszerz i wzdłuż. Druga osoba wybiera jedną z widocznych liczb.",
        "Otwiera się tyle razy. Druga osoba wybiera ostatnią liczbę i ta klapka podnosi się z wróżbą.",
        "Zapytaj jeszcze raz tym samym albo złóż nowe z ośmioma świeżymi wróżbami.",
      ],
      tips: [
        "Na zmianę: jedno porusza papierem, drugie wybiera, potem zamiana.",
        "Wyzwania dla dwojga i Pomysły na randkę są do zrobienia naprawdę: spróbujcie jednego dziś wieczorem.",
        "Zrób własne: napisz osiem miłych zdań i wyślij link, żeby druga osoba otworzyła piekło-niebo od ciebie.",
      ],
      faq: [
        ["Jak działa papierowe piekło-niebo?", "Wybierasz kolor i otwiera się raz na literę, wybierasz liczbę i otwiera się tyle razy, potem wybierasz ostatnią liczbę i podnosisz jej klapkę, żeby przeczytać wróżbę."],
        ["Mogę napisać własne wróżby?", "Tak. Wybierz Zrób własne, napisz osiem wróżb i graj nimi albo wyślij link drugiej osobie."],
        ["Czy to jest darmowe?", "Tak. Jest darmowe w przeglądarce na telefonie i komputerze, bez pobierania."],
        ["Jak zrobić piekło-niebo z papieru?", "Weź kwadratową kartkę, zegnij cztery rogi do środka, odwróć i znów zegnij rogi do środka. Złóż na pół w obie strony i włóż palce w cztery kieszonki. Na zewnątrz napisz kolory, w środku liczby, a pod każdą klapką wiadomość."],
        ["Co napisać w piekle-niebie?", "Kolory na czterech zewnętrznych ściankach, osiem liczb w środku i osiem wiadomości pod klapkami: pytania, wyzwania albo pomysły. Tutaj możesz wybrać zestaw albo napisać własne osiem wiadomości."],
      ],
    },
    coupleshow: {
      intro:
        "Zagraj za darmo w Quiz dla par: retro teleturniej dla dwojga w duchu klasycznych quizów dla nowożeńców, na jednym telefonie. Przy każdym pytaniu osoba, której ono dotyczy, w tajemnicy wybiera swoją odpowiedź, podaje telefon, a druga osoba zgaduje. Trafienie daje punkty: 10 w rundzie 1, 20 w rundzie 2 i 30 w finale. Trzy rundy, dwanaście pytań, dwa pulpity i wielki czerwony przycisk.",
      howTo: [
        "Wpiszcie imiona i dotknijcie Zaczynamy show.",
        "Karta mówi, kogo dotyczy pytanie. Ta osoba wybiera odpowiedź, a druga nie patrzy.",
        "Podajcie telefon. Druga osoba zgaduje; trafienie daje punkty rundy.",
        "Naciśnijcie przycisk, żeby przejść dalej. Po trzech rundach finał pokazuje, ile razy trafiliście.",
      ],
      tips: [
        "Nie myślcie za długo: pierwsze przeczucie zwykle jest trafne.",
        "Rozmawiajcie o każdym pudle. Niespodzianki są najlepsze.",
        "Runda 3 jest o was i liczy się potrójnie, więc wszystko może się odwrócić.",
      ],
      faq: [
        ["Jak grać w teleturniej dla par w domu?", "Jedno w tajemnicy odpowiada na pytanie o siebie, drugie zgaduje, a trafienie daje punkty. Show dla par prowadzi pytania, kolejkę i punkty na jednym telefonie."],
        ["Czy punktujemy oboje?", "Tak. Punkty dostaje ten, kto trafnie zgadnie, więc zbieracie je oboje."],
        ["Czy to jest darmowe?", "Tak. Jest darmowe w przeglądarce, bez pobierania i rejestracji."],
        ["Jak zagrać w quiz dla par w domu?", "Jedna osoba w sekrecie odpowiada na pytanie o sobie, a druga zgaduje; jeśli się zgadza, są punkty. Quiz dla par prowadzi pytania, kolejkę i punkty na jednym telefonie."],
        ["Ile jest pytań?", "Każdy show ma trzy rundy po cztery pytania, wybrane z większej puli, więc następny pyta o co innego."],
      ],
    },
    duet: {
      intro:
        "Rytm w Duecie to darmowa gra rytmiczna dla dwojga w przeglądarce. Jedno gra melodię na keytarze, drugie na perkusji, a nuty spadają dwiema ścieżkami w rytm muzyki. Złote nuty duetu spadają na obu ścieżkach naraz: trafcie je razem, żeby napełnić Harmonię i włączyć tryb Duetu z podwójnymi punktami. 24 autorskie piosenki, od walca po disco, trzy poziomy trudności i żółwi zespół. Grajcie na jednej klawiaturze, na jednym telefonie z trzema przyciskami dla każdego albo online na dwóch telefonach z linkiem zaproszenia.",
      howTo: [
        "Gracz 1 (różowy, melodia) gra klawiszami A, S i D. Gracz 2 (niebieski, perkusja) klawiszami J, K i L albo strzałkami. Na telefonie każde ma na dole trzy przyciski.",
        "Naciśnij klawisz ścieżki dokładnie wtedy, gdy nuta dotyka linii na dole. Idealnie, Świetnie i Dobrze dają punkty; nuta, która przeleci, to Pudło.",
        "Złote nuty spadają na obu ścieżkach naraz. Trafcie je razem, a Harmonia skacze w górę; idealne trafienia też ją napełniają, pudła ją opróżniają.",
        "Gdy Harmonia jest pełna, zaczyna się tryb Duetu: przez osiem uderzeń każdy punkt liczy się podwójnie. Skończcie piosenkę, by dostać ocenę od S do D; każda piosenka otwiera następną.",
      ],
      tips: [
        "Słuchajcie, nie tylko patrzcie: nuty melodii idą za piosenką, a nuty perkusji za stopą, werblem i hi-hatem.",
        "Odliczajcie razem przed złotymi nutami, choćby na głos. Trafienie ich razem jest warte dużo więcej niż długie solowe combo.",
        "Zacznijcie od Łatwego: mniej nut, bez hi-hatów i spadają wolniej.",
      ],
      faq: [
        ["Możemy grać na dwóch telefonach?", "Tak. Wybierz Online, załóż stół i wyślij link partnerowi: każde gra swoją partię na swoim telefonie, a piosenka startuje na obu w tej samej chwili."],
        ["Mogę grać sam?", "Nie, Rytm w Duecie jest dla dwojga: jedno gra melodię, drugie perkusję. Online zagrasz z kimś, kto nie siedzi obok."],
        ["Jak zdobyć S?", "Trafcie razem około 94% nut. Idealne trafienia liczą się najbardziej, a pełna Harmonia podwaja wynik."],
      ],
    },
    armory: {
      intro:
        "Zagraj za darmo w Armory Range: strzelankę z perspektywy pierwszej osoby, w której budujesz zbrojownię i czyścisz strzelnicę z wrogów. Kupuj broń, upuszczaj broń na jej bliźniaka, żeby ją ulepszyć, i przejdź od małego pistoletu do karabinów z lunetą, karabinu maszynowego na taśmę i minigana: 16 modeli w trzech seriach, a potem gwiazdki bez końca. Na strzelnicy broń strzela sama, dopóki celownik jest na celu, więc liczy się, gdzie celujesz i kiedy przeładowujesz. Strzały w głowę płacą podwójnie, serie mnożą monety, a skrzynia z zaopatrzeniem co kilka minut daje darmową broń. Bez pobierania, na komputerze i telefonie.",
      howTo: [
        "Naciśnij Graj, żeby zacząć kolejną misję. Wrogowie wchodzą drzwiami i chowają się za skrzyniami i beczkami.",
        "Celuj myszą albo przeciągając palcem na telefonie. Broń strzela sama, dopóki celownik jest na kimś; kliknięcie lub przytrzymany przycisk też strzela.",
        "Pierścień każdego wroga wypełnia się, zanim do ciebie strzeli. Najpierw powal tego, czyj pierścień jest prawie pełny, i nie pozwól, żeby pasek zdrowia spadł do zera.",
        "Naciśnij R (lub Przeładuj na telefonie), żeby przeładować. Naciśnij jeszcze raz, gdy pasek jest w złotym polu, a przeładowanie będzie idealne: pełny magazynek od razu i większe obrażenia, aż się skończy.",
        "Otwórz Zbrojownię (przycisk u góry albo E), żeby kupować broń. Upuść broń na jej bliźniaka, żeby wejść poziom wyżej, i dotknij broni, żeby wziąć ją do ręki. Każda broń na stojaku też zarabia monety.",
        "Zakładka Amunicja sprzedaje ciężkie naboje, powiększone magazynki, szybkie ręce i pociski z wydrążonym czubkiem. Kończ misje dla monet i maksymalnie trzech gwiazdek, a ukończone możesz powtarzać.",
      ],
      tips: [
        "Celuj w głowę: strzał w głowę zadaje podwójne obrażenia, a zabicie strzałem w głowę płaci podwójnie.",
        "Trzymaj serię: co trzy zabicia bez otrzymania trafienia rośnie mnożnik monet, do ×2,5.",
        "Połącz parę, zanim kupisz kolejną: ceny rosną z każdą kupioną bronią, a łączenie nic nie kosztuje.",
        "Otwieraj skrzynię z zaopatrzeniem, gdy tylko zacznie drżeć: daje darmową broń, czasem poziom wyżej.",
        "Tarcze zatrzymują strzały w tułów: poczekaj na głowę albo weź karabin snajperski.",
        "Ze snajperką zabójczy strzał w głowę przybliża widok, a zabicie jednym strzałem na chwilę spowalnia czas.",
        "Przeładowuj między falami, nie w środku walki, i zawsze celuj w złote pole.",
      ],
      faq: [
        ["Czy Armory Range jest darmowe?", "Tak. Działa w przeglądarce na gamelake.com, bez pobierania i rejestracji, na komputerze, tablecie i telefonie."],
        ["Jak ulepszyć broń?", "Upuść broń na inną z tego samego poziomu w zbrojowni. Para staje się bronią kolejnego poziomu, z większymi obrażeniami i większym zarobkiem na sekundę."],
        ["Ile jest broni?", "Szesnaście modeli, od pistoletu Pip do minigana Spinner, w trzech seriach: Field, Mk II ze złotym pierścieniem i Mk III z cyjanowym. Po poziomie 48 broń zdobywa gwiazdki."],
        ["Czy zachowuję monety, gdy przegram misję?", "Tak. Każde zabicie płaci od razu i zostaje u ciebie, czy wygrasz, czy przegrasz. Ukończenie misji dodaje premię i do trzech gwiazdek."],
        ["Czy zarabiam, kiedy nie gram?", "Tak. Stojak zarabia dalej z połową szybkości przez maksymalnie dwie godziny, gdy gra jest zamknięta."],
        ["Czy muszę klikać, żeby strzelać?", "Nie. Broń strzela sama, dopóki celownik jest na celu, więc możesz skupić się na celowaniu, głowach i przeładowaniu."],
        ["Czy mogę zagrać przeciwko znajomemu?", "Tak. Rzuć wyzwanie znajomemu daje wam obojgu tych samych wrogów i tę samą pożyczoną broń na dwie minuty; decydują zabicia, strzały w głowę i szybkie ukończenie z dużą ilością zdrowia."],
      ],
    },
    riftpatrol: {
      intro:
        "Zagraj za darmo w Rift Patrol: strzelankę na szynach, w której potwory wylewają się przez szczeliny otwarte wzdłuż całej ulicy miasta. Kamera prowadzi cię ulicą przystanek po przystanku i obraca się tam, skąd wychodzą: do szczeliny na jezdni, rozdarcia przy garażu, bramy ciemnego podwórka albo dziury w niebie, z której diablik spada tuż przed tobą. Ty celujesz i strzelasz. Gdy potwór ma zaatakować, zaciska się na nim celownik: zielony, żółty, czerwony. Strzel, zanim się zablokuje. Oczyść przystanek, a jego szczelina się zamknie. Strzały w głowę napełniają Szał, który spowalnia czas. Mapa 1 kończy się Królem Brutalem.",
      howTo: [
        "Naciśnij Graj: kamera idzie Czwartą Ulicą do pierwszej szczeliny.",
        "Celuj i kliknij, żeby strzelić, albo dotknij ekranu telefonu. Masz sześć naboi: R, prawy przycisk albo Przeładuj.",
        "Gdy potwór ma zaatakować, celownik zaciska się na nim od zielonego do czerwonego. Strzel, zanim się zablokuje, inaczej tracisz życie.",
        "Oczyść każdy przystanek, a kamera obróci się do następnego. Na końcu strzelaj w oczy Króla Brutala, gdy unosi buzdygan.",
      ],
      tips: [
        "Celuj w głowę: podwójne obrażenia, podwójne punkty i Szał rośnie.",
        "Najpierw strzelaj w najbardziej czerwony celownik, nie w najbliższego potwora.",
        "Gdy w niebie otwiera się szczelina, zaraz spadnie przed tobą diablik.",
        "Przeładowuj, gdy kamera jedzie, a nie gdy celownik jest czerwony.",
      ],
      faq: [
        ["Czy Rift Patrol jest darmowy?", "Tak. Działa w przeglądarce, bez pobierania i rejestracji, na komputerze i telefonie."],
        ["Co oznacza celownik na potworze?", "Że zaraz zaatakuje. Zaczyna się szeroki i zielony, zaciska na żółtym i robi się czerwony tuż przed ciosem."],
        ["Jak pokonać Króla Brutala?", "Strzelaj w jego świecące oczy, gdy unosi buzdygan: dwa trafienia go ogłuszają. Zestrzel diabliki, które przywołuje."],
      ],
    },
    hardest: {
      intro:
        "Zagraj za darmo w Najtrudniejszą Grę: grę w unikanie widzianą z góry, w której prowadzisz czerwoną kostkę z zielonego pola startu do złotej mety, a niebieskie kule przesuwają się po podłodze stałymi torami. Zbierz wszystkie monety, odpoczywaj na zielonych polach i licz wpadki w 40 poziomach w czterech światach. Bez pobierania, na komputerze i na telefonie.",
      howTo: [
        "Wybierz świat i poziom na ekranie startowym i naciśnij Graj. Każdy ukończony poziom otwiera następny.",
        "Poruszaj się strzałkami albo WASD. Na telefonie połóż palec w dowolnym miejscu i przeciągnij w stronę, w którą chcesz iść; kostka jedzie, dopóki trzymasz, i staje, gdy puścisz.",
        "Dotknięcie niebieskiej kuli to wpadka: wracasz na ostatnie zielone pole, do którego dotarłeś, a monety zebrane od tamtej pory wracają na miejsce. Czerwona kostka-duch zaznacza to miejsce.",
        "Zbierz wszystkie złote monety i dotrzyj do złotej mety, żeby ukończyć poziom. Naciśnij R albo przycisk restartu na pasku, żeby w każdej chwili zacząć poziom od nowa.",
      ],
      tips: [
        "Najpierw patrz, potem ruszaj. Każda kula powtarza ten sam tor w tym samym tempie, więc luka, która raz się otworzy, otworzy się znowu.",
        "Stój na zielonym polu, aż kule ustawią się tak, jak chcesz, a potem idź jednym ciągiem.",
        "Weź monetę i od razu wracaj na bezpieczne pole: moneta liczy się dopiero wtedy, gdy dotrzesz z nią na zielone pole.",
        "Idź za kulą jej torem, zamiast wychodzić jej naprzeciw. Tuż za kulą jest najbezpieczniej.",
        "Korzystaj z kostek-duchów. Tam, gdzie się zbierają, zawodzi twoje wyczucie czasu.",
        "Ruch po skosie nie jest szybszy niż prosto: ścinaj róg tylko wtedy, gdy droga naprawdę się skraca.",
        "Utknąłeś? Naucz mnie wysyła ducha Hopsa przez poziom obok ciebie. Przejdź za nim raz, potem spróbuj sam; ta gra nie liczy się do rankingu.",
      ],
      faq: [
        ["Czy gra jest uczciwa?", "Tak. Kule poruszają się stałymi torami zależnymi tylko od czasu, nigdy od tego, gdzie jesteś. Każdy poziom przeszedł gracz testowy, który przy każdym ruchu może się trochę spóźnić albo pospieszyć, więc każdy da się przejść umiejętnościami."],
        ["Czy wpadki coś kosztują?", "Nie. Wpadki się liczy, a nie karze. Bez wpadek dostajesz trzy gwiazdki, z najwyżej trzema dwie, w innym razie jedną."],
        ["Ile jest poziomów?", "Czterdzieści poziomów w czterech światach po dziesięć: Patrol, Zębatki, Labirynt i Burza."],
        ["Czy mogę grać na telefonie?", "Tak. Trzymaj telefon pionowo, a poziom obróci się tak, żeby start był na dole; przeciągaj w dowolnym miejscu ekranu, żeby sterować."],
        ["Co liczy ranking?", "Gwiazdki zdobyte we wszystkich ukończonych poziomach: mniej wpadek w większej liczbie poziomów przesuwa cię w górę."],
      ],
    },
    streetfootball: {
      intro:
        "Piłka uliczna to darmowa gra piłkarska 3D w przeglądarce: mecz jeden na jednego na boisku w starym magazynie. Biegaj, skacz, główkuj, uderzaj z woleja, wchodź wślizgiem i napełnij pasek Super, by oddać płonący strzał, który przewraca rywala. Naciśnij Graj, a w kilka sekund znajdziesz przeciwnika, albo wyślij znajomemu link z ekranu startowego i grajcie online. Mecz trwa 90 sekund; przy remisie wygrywa następny gol. Bez pobierania i rejestracji.",
      howTo: [
        "Poruszaj się klawiszami A i D (lub strzałkami), skacz klawiszem W. Bramka, którą atakujesz, jest po drugiej stronie; twoja jest za tobą.",
        "Naciśnij Spację, by kopnąć. Na ziemi to strzał na bramkę, w powietrzu wolej. Trzymaj w stronę bramki dla mocnego, płaskiego strzału albo do tyłu dla podcinki.",
        "Naciśnij E, by skoczyć i zagrać głową. Główka na szczycie skoku kieruje piłkę na bramkę.",
        "Naciśnij S, by zrobić wślizg. Jeśli pierwszy dosięgniesz piłki, ta wylatuje; jeśli tylko przewrócisz gracza, to faul. Drugi faul to żółta kartka, trzeci czerwona, a rywal dostaje gola.",
        "Gdy piłka jest za tobą, naciśnij Spację: od wysokości kolan to przewrotka, na ziemi obrót zakończony strzałem. Biegnąc do tyłu na toczącą się piłkę, sam obracasz się razem z nią.",
        "Każde dobre zagranie napełnia pasek Super. Gdy jest pełny, następny strzał lub główka to Super: piłka płonie i przewraca każdego, w kogo trafi.",
      ],
      tips: [
        "Nie goń piłki aż pod własną bramkę: miń ją i pozwól, by obrót ją wyprowadził.",
        "Zachowaj Super na piłkę przed bramką. Jeśli trafi rywala, ten upada, ale piłka się odbija.",
        "Wchodź wślizgiem tylko wtedy, gdy będziesz pierwszy przy piłce. Po dwóch faulach dzieli cię jeden wślizg od gola w prezencie.",
        "Główki wygrywają górne piłki. Skacz wcześnie, gdy piłka spada w twoją stronę.",
      ],
      faq: [
        ["Czy mogę grać ze znajomym?", "Tak. Na ekranie startowym czeka gotowy link dla znajomego: wyślij go, a mecz zacznie się na obu ekranach, gdy go otworzy."],
        ["Czy mogę grać na telefonie?", "Tak. Obróć telefon poziomo; przyciskami na ekranie biegasz, skaczesz, główkujesz, robisz wślizg i strzelasz."],
        ["Dlaczego piłka leżąca na bramce nie liczyła się?", "Gol liczy się tylko wtedy, gdy piłka wpadnie pod poprzeczką. Góra każdej bramki jest zamknięta siatką, a piłka wraca do gry."],
        ["Czy gra jest gotowa?", "To wersja testowa: nowa i wciąż dopracowywana. Jeśli coś jest nie tak, daj znać przez Zgłoś problem pod grą."],
      ],
    },
    penalty: {
      intro:
        "Rzuty karne to darmowa gra w karne 3D w przeglądarce. Po pięć strzałów przeciw Hopsowi, potem nagła śmierć: strzelasz i bronisz. Przesuń przez piłkę, by ułożyć strzał, wygnij ruch, by podkręcić ją w okienko, albo zrób podcinkę bramkarzowi, który rzuca się za wcześnie. W bramce czytaj rozbieg strzelca i rzuć się przy strzale. Graj z Hopsem na poziomie Łatwym, Normalnym lub Trudnym albo online ze znajomym przez link. Bez pobierania, bez rejestracji i bez pieniędzy: sam futbol.",
      howTo: [
        "Żeby strzelić, przesuń od piłki w stronę punktu w bramce, który chcesz trafić. Im szybciej, tym mocniej; liczy się tylko ostatni ruch, więc puść, gdy palec jeszcze się rusza.",
        "Wygnij ruch, by podkręcić piłkę: łuk w lewo kręci ją w lewo, łuk w prawo w prawo. Prosty ruch to prosty strzał.",
        "Naciśnij Podcinka (albo przytrzymaj Shift na komputerze), a piłka spadnie pod poprzeczkę, idealnie na bramkarza, który rusza wcześnie.",
        "W bramce przesuń tam, gdzie chcesz się rzucić. Rzuć się dokładnie przy strzale: za wcześnie, a dobry strzelec to zobaczy i strzeli w drugi róg.",
        "Każda strona strzela pięć karnych. Przy remisie jest nagła śmierć: po jednym strzale, aż jeden trafi, a drugi nie.",
      ],
      tips: [
        "Nisko i mocno w róg pokonuje bramkarza częściej niż słaby strzał w okienko. Okienka zostaw na naprawdę mocne strzały.",
        "Zmieniaj rogi. Na Normalnym i Trudnym Hops pamięta, gdzie strzelasz, i zaczyna zgadywać.",
        "Patrz na rozbieg: szeroki rozbieg z jednej strony zwykle oznacza strzał po przekątnej. Dotknij twarzy Hopsa, by dostać podpowiedź.",
      ],
      faq: [
        ["Czy mogę strzelać karne ze znajomym?", "Tak. Wybierz Graj online i wyślij link. Wybieracie jednocześnie, strzał i rzut, a potem karny rozgrywa się na obu ekranach."],
        ["Czy to gra hazardowa?", "Nie. Rzuty karne to darmowa gra piłkarska bez pieniędzy, bez zakładów i bez nagród. Grasz o wynik i miejsce w rankingu."],
        ["Czy mogę grać na telefonie?", "Tak. Trzymaj telefon pionowo i przesuwaj kciukiem. Na komputerze grasz myszką."],
        ["Jak podkręcić piłkę?", "Wygnij ruch. Im większy łuk, tym mocniej kręci się piłka; widać to na wskaźniku podkręcenia podczas przesuwania."],
      ],
    },
    pool: {
      intro:
        "Bilard to darmowa gra w ósemkę w przeglądarce. Rozbij trójkąt, weź bile całe albo połówki, wyczyść stół ze swojej grupy i wbij czarną do zapowiedzianej łuzy. Stół zachowuje się jak prawdziwy: biała łapie nakrętkę, dociąg i boczną rotację, bile reagują na siebie przy zetknięciu, a od band odbijają się tak, jak powinny. Zagraj z Hopsem na poziomie łatwym, średnim lub trudnym albo podaj telefon drugiemu graczowi. Bez pobierania i bez rejestracji.",
      howTo: [
        "Przeciągnij palcem w dowolnym miejscu stołu, żeby obracać kij wokół białej. Kij nie skacze pod palec, tylko obraca się o tyle, o ile przesuniesz. Dotknij bili, żeby wycelować prosto w nią, a paskiem pod stołem dopracuj ustawienie.",
        "Pociągnij suwak mocy po prawej stronie w dół i puść, żeby uderzyć. Im dalej pociągniesz, tym mocniejsze uderzenie. W widoku z góry możesz też złapać kij za białą i cofnąć go ręką.",
        "Dotknij białej w rogu ekranu, żeby nadać jej rotację. Uderzenie nisko daje dociąg, wysoko nakrętkę, a w lewo lub w prawo boczną rotację.",
        "Pierwsza bila wbita po rozbiciu wyznacza twoją grupę: bile całe (1–7) albo połówki (9–15). Wbij wszystkie siedem, a potem ósemkę. Przed jej uderzeniem wybierasz łuzę, a wbicie czarnej do innej oznacza przegraną.",
        "Faul daje przeciwnikowi bilę z ręki. Faulem jest wbicie białej, trafienie najpierw bili z niewłaściwej grupy, niedotknięcie żadnej bili albo sytuacja, w której po zetknięciu żadna bila nie dojdzie do bandy.",
      ],
      tips: [
        "Myśl o jedno uderzenie do przodu. Po wbiciu bili zastanów się, gdzie zatrzyma się biała. Odrobina dociągu albo nakrętki ustawi ci łatwą następną bilę.",
        "Na rozbiciu uderz pełno w pierwszą bilę trójkąta i mocno. Słabe rozbicie zostawia ciasny trójkąt i otwiera przeciwnikowi stół.",
        "Gdy nie masz dobrej bili do wbicia, zagraj obronnie: zostaw białą za swoimi bilami, żeby przeciwnik nie miał czystego ruchu.",
      ],
      faq: [
        ["Czy mogę zagrać w bilard ze znajomym?", "Tak. Wybierz tryb na zmianę i po każdej kolejce podawaj telefon dalej albo grajcie na jednym komputerze."],
        ["Co się stanie, jeśli wbiję ósemkę za wcześnie?", "Przegrywasz, tak jak w prawdziwej ósemce. Jedyny wyjątek to wbicie czarnej na rozbiciu: wtedy wraca ona na punkt."],
        ["Jak nadać białej rotację?", "Dotknij białej bili w rogu ekranu i przeciągnij czerwoną kropkę: nisko dla dociągu, wysoko dla nakrętki, w bok dla rotacji bocznej. Czubek kija ustawi się odpowiednio."],
        ["Czy da się grać na telefonie?", "Tak. Bilard na telefonie działa w pionie: stół biegnie wzdłuż ekranu, a sterowanie masz pod kciukami."],
      ],
    },
    seesaw: {
      intro:
        "Huśtawka to darmowa kooperacyjna gra zręcznościowa dla dwojga w przeglądarce. Dwoje przyjaciół dzieli deskę na podporze: wskocz na jeden koniec, a drugi wyrzuci twojego partnera w powietrze. Tymi rzutami zbierzcie wszystkie smakołyki na ekranie. Grajcie na jednej klawiaturze, na jednym telefonie z przyciskami dla każdego albo online na dwóch telefonach z linkiem. 36 poziomów w trzech światach, z pingwinami, króliczkami albo solą i pieprzem.",
      howTo: [
        "Gracz 1 chodzi A i D, skacze W i tupie S. Gracz 2 używa strzałek. Na telefonie każdy ma swoją stronę ekranu.",
        "Stań na końcu huśtawki. Gdy partner wyląduje na drugim końcu, twój podskoczy i wyrzuci cię w powietrze.",
        "Im mocniej ktoś wyląduje, tym wyżej poleci drugi: zeskocz z wysokiego bloku albo w powietrzu wciśnij w dół, żeby tupnąć w deskę.",
        "W locie skręcaj w lewo albo w prawo, żeby złapać smakołyk albo półkę. Zbierz wszystkie smakołyki, żeby zaliczyć poziom; szybko, a dostaniesz trzy gwiazdki.",
      ],
      tips: [
        "Przed rzutem sprawdź, czy ten, kto ma lecieć, stoi na samym końcu deski: stamtąd leci najwyżej.",
        "Nie wyszło? Deska zostaje przechylona w twoją stronę, partner musi tylko znowu wskoczyć.",
        "Daleko od siebie? Wybierz Online i wyślij link: każde gra na swoim telefonie.",
      ],
      faq: [
        ["Czy możemy grać na dwóch telefonach?", "Tak. Wybierz Online, załóż stół i wyślij partnerowi link: każde gra na swoim telefonie."],
        ["Czy dwie osoby mogą grać na jednym telefonie?", "Tak. W trybie Dwóch graczy każdy ma przyciski po swojej stronie ekranu: w lewo, w prawo, skok i tupnięcie."],
        ["Jak zdobyć trzy gwiazdki?", "Zbierz szybko wszystkie smakołyki. Każdy poziom ma czas do pobicia: pobij go po trzy gwiazdki, trochę dłużej daje dwie."],
      ],
    },
    threelegged: {
      intro:
        "Bieg na trzech nogach to darmowa gra w bieg na trzech nogach dla par, prosto w przeglądarce. Ty i partner macie wewnętrzne nogi związane czerwoną wstążką i biegniecie dobrze tylko wtedy, gdy ruszacie się jak jeden: oboje stukacie Krok na każde uderzenie muzyki i razem wciskacie Skok przed każdym płotkiem. Ścigajcie się z drużynami Hopsa w Pucharze Dnia Sportu z trzech biegów na jednej klawiaturze (jedna lub dwie pary), na telefonie trzymanym poziomo albo online, nawet w cztery pary, każde na swoim urządzeniu. Bez pobierania.",
      howTo: [
        "Stukaj Krok na każde uderzenie. Uderzenia się zmieniają: przy WIĄŻ idą do przodu związane nogi, przy ZEWN zewnętrzne. Śledź pola na torze kroków i stukaj, gdy każde dotrze do żółtej linii.",
        "Oboje stukacie na każde uderzenie. W rytm i razem robicie pełny krok; trochę obok rytmu chwiejecie się i zwalniacie; pominięte uderzenie (albo dwa stuknięcia) to potknięcie, a dwa z rzędu przewracają was oboje.",
        "Gdy pojawi się „Skaczcie razem!”, oboje wciśnijcie Skok w ciągu ćwierć sekundy, tuż przed płotkiem. Za późno, a wpadniecie na niego i upadniecie.",
        "Na jednej klawiaturze gracz 1 robi krok klawiszem A i skacze W, gracz 2 robi krok L i skacze I; druga para używa V i F oraz N i J. Na telefonie trzymanym poziomo każde ma w swoim rogu duży przycisk Krok i przycisk Skok.",
        "Puchar to trzy biegi: Rozgrzewka, Płotki i Finał, za każdym razem trochę szybciej. Każdy bieg daje 4, 3, 2 lub 1 punkt za miejsce, a puchar zdobywa para z największą liczbą punktów.",
      ],
      tips: [
        "Stukaj w rytm, nie jak najszybciej: dodatkowe stuknięcie liczy się jak potknięcie.",
        "Liczcie na głos: „wiąż, zewn, wiąż, zewn”. Pary, które rozmawiają, trzymają rytm.",
        "Długa seria kroków w rytm za każdym razem trochę was przyspiesza: czysty bieg wygrywa z chaotycznym.",
      ],
      faq: [
        ["Ile osób może grać?", "Dwoje graczy to para. Grajcie jedną parą na telefonie, jedną lub dwiema na klawiaturze albo od 2 do 8 osób online, po dwoje w parze. Hops biega na pustych torach i tworzy parę z każdym, kto przyjdzie sam."],
        ["Jak wygrać bieg na trzech nogach?", "Trzymając rytm: razem ruszacie związanymi nogami, potem razem zewnętrznymi, w równym tempie. Krótkie, równe kroki wygrywają z długimi i pospiesznymi, a rozmowa („wiąż, zewn”) trzyma was razem."],
        ["Czy gra jest darmowa?", "Tak. Jest darmowa w przeglądarce na telefonie i komputerze, bez pobierania i rejestracji."],
        ["Czy mogę grać online ze znajomymi?", "Tak. Wybierz Online i zaproś znajomych linkiem lub kodem albo użyj szybkiej gry. Każde z was prowadzi jedną nogę pary na swoim urządzeniu."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush to darmowa gra io dla 16 graczy w przeglądarce, w której każdy gra na siebie. Biegasz po wielkiej papierowej planszy i z każdym krokiem stawiasz za sobą kostkę domina: to twój rząd. Paczki na ziemi uzupełniają twoją rękę. Przewróć swój rząd, a fala przebiegnie przez niego od końca najbliższego tobie; każda przewrócona kostka to punkt dla ciebie. Padająca kostka przewraca też każdą stojącą kostkę obok, także cudze, i te punkty są twoje, więc przed przewróceniem przetnij rząd rywala. Ale jeśli fala, którą zaczął ktoś inny, przejdzie cały twój rząd, gdy stoisz przy jego końcu, zostajesz przewrócony. Graj od razu i dołącz do trwającej planszy albo otwórz pokój imprezowy i zaproś znajomych. Bez limitu czasu, bez pobierania i bez rejestracji.",
      howTo: [
        "Steruj myszką, strzałkami albo WASD. Na telefonie przeciągnij palcem w dowolnym miejscu planszy, a pobiegniesz w tę stronę.",
        "Przebiegaj przez paczki, żeby uzupełnić rękę. Każda daje pięć kostek, a dopóki je masz, z każdym krokiem stawiasz jedną.",
        "Przewracaj spacją, kliknięciem albo dużym przyciskiem Przewróć na telefonie. Fala biegnie przez twój rząd od najbliższego końca, a każda przewrócona kostka to punkt. Następna kostka zaczyna nowy rząd.",
        "Padająca kostka przewraca każdą stojącą kostkę tuż obok, niezależnie od tego, czyja jest. Przetnij rząd rywala, a potem przewróć: twoja fala przeskoczy do jego rzędu, a każda jego kostka to twój punkt.",
        "Pilnuj swojego rzędu. Gdy twój biegacz miga na czerwono, wspina się po nim fala, której nie zacząłeś. Przewróć od razu: twoja własna fala od twojego końca cię chroni.",
        "Jeśli cudza fala dojdzie do najnowszej kostki twojego rzędu, gdy stoisz obok, zostajesz przewrócony i widzisz kartę końcową: punkty, największe przewrócenie, najlepsze miejsce i czas.",
      ],
      tips: [
        "Przewracaj często, gdy w pobliżu są inni biegacze. Długi rząd jest dużo wart, ale to też długi lont.",
        "Najlepsze punkty dają cudze rzędy. Znajdź długi rząd w pobliżu, przetnij go i przewróć.",
        "Trzymaj pełną rękę. Bez kostek nie zostawiasz rzędu i nie masz czego przewrócić.",
        "Krzyżujące się rzędy padają razem. Zanim przetniesz długi rząd, pomyśl, czyja fala może do niego dotrzeć pierwsza.",
        "Czerwony pierścień wokół twojego biegacza oznacza niebezpieczeństwo. Przewrócenie od razu to prawie zawsze dobra odpowiedź.",
      ],
      faq: [
        ["Czym jest Domino Rush?", "Domino Rush to gra io w przeglądarce dla 16 graczy. Biegnąc, układasz rząd domina i przewracasz go dla punktów, a fala może przeskoczyć z twojego rzędu do cudzych."],
        ["Czy gra się w drużynach?", "Nie. Każdy gra na siebie. Wolne miejsca zajmuje Hops pod zwykłymi imionami, więc plansza jest zawsze pełna."],
        ["Jak odpadam?", "Tylko przez falę, którą zaczął ktoś inny. Jeśli dojdzie po twoim rzędzie do najnowszej kostki, gdy stoisz obok, zostajesz przewrócony. Wcześniejsze przewrócenie własnego rzędu cię chroni."],
        ["Czy tracę punkty, gdy zostanę przewrócony?", "Nie. Każda kostka przewrócona dla ciebie zostaje na twoim koncie. Gra się kończy, a karta końcowa pokazuje wynik."],
        ["Jak grać ze znajomymi?", "Wybierz Pokój imprezowy, zaproś znajomych linkiem albo kodem i wybierz, ile miejsc jest dla ludzi. Wszyscy biegacie po tej samej planszy, a wolne miejsca gra Hops."],
        ["Czy Domino Rush jest darmowe?", "Tak. Działa za darmo w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i rejestracji. Zaloguj się, żeby trafić do rankingu."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag to darmowa gra io w berka dla 16 graczy, prosto w przeglądarce, i każdy gra tu na siebie. Słońce przesuwa się nad szkolnym boiskiem, a każdy gracz rzuca cień w przeciwną stronę: długi rano i o zachodzie, krótki w południe i tym dłuższy, im jesteś większy. Rzuć cień na rywala, a jego blask popłynie do ciebie. Przytrzymaj mniejszego gracza całego w swoim cieniu przez chwilę, a zostanie złapany i połowa jego blasku jest twoja. Cień drzew jest bezpieczny, a w nocy nikogo nie można złapać. Zagraj od razu i wpadnij na boisko, na którym już trwa gra, albo otwórz pokój imprezowy i zaproś znajomych. Bez limitu czasu, bez pobierania i bez rejestracji.",
      howTo: [
        "Steruj myszą, strzałkami albo WASD. Na telefonie przeciągnij palcem w dowolnym miejscu boiska, a pobiegniesz w tę stronę.",
        "Przebiegaj po iskrach słońca rozrzuconych po boisku, żeby je zebrać. Każda dodaje blasku, a więcej blasku sprawia, że rośniesz.",
        "Patrz na słońce u góry ekranu. Cienie wskazują w przeciwną stronę: rano na zachód, w południe na północ, o zachodzie na wschód, i są najdłuższe na początku i na końcu dnia.",
        "Stań tak, żeby twój cień padł na innego gracza, a jego blask przejdzie do ciebie. Jeśli mniejszy gracz przez chwilę jest cały w twoim cieniu, zostaje złapany, a ty zabierasz połowę jego blasku.",
        "Unikaj cieni większych graczy. Gdy któryś przykrywa cię w całości, wokół ciebie wypełnia się pierścień: zrób zryw, zanim się zamknie, albo biegnij w cień drzewa, gdzie nic nie zabierze ci blasku ani cię nie złapie.",
        "Zryw robisz spacją, kliknięciem albo okrągłym przyciskiem Zryw na telefonie. Jest krótki i chwilę się odnawia, więc używaj go do ucieczki albo pościgu.",
        "Gdy zostaniesz złapany, zobaczysz kartę końcową: największy blask, ilu graczy złapałeś, najlepsze miejsce i czas w słońcu.",
      ],
      tips: [
        "Poluj o wschodzie i o zachodzie słońca. Długie cienie sięgają daleko: wtedy duzi łapią małych, a jeśli jesteś mały, wtedy trzeba się chować.",
        "W południe bezpiecznie zbierzesz iskry na otwartej przestrzeni: cienie są krótkie i trudno kogoś złapać.",
        "Złapać może cię tylko ktoś większy, ale cień każdego zabiera blask. Nie stój w miejscu obok innych.",
        "Cień drzew przesuwa się ze słońcem. Zanim do niego pobiegniesz, sprawdź, gdzie pada.",
        "Bardzo duży blask powoli wysypuje się za tobą jako iskry. Ruszaj się i łap dalej, żeby zostać na szczycie.",
      ],
      faq: [
        ["Czym jest Shadow Tag?", "Shadow Tag to przeglądarkowa gra io dla 16 graczy, w której łapią cienie. Twój cień zabiera blask każdemu, na kogo pada, a cień większego gracza może złapać mniejszego."],
        ["Czy gra się w drużynach?", "Nie. Każdy gra na siebie. Wolne miejsca zajmuje Hops pod zwykłymi imionami, więc na boisku zawsze jest pełno."],
        ["Dlaczego nie mogę złapać kogoś większego?", "Żeby złapać, drugi gracz musi być cały w twoim cieniu, a cień jest tylko trochę szerszy od gracza, który go rzuca. Blask większemu i tak możesz zabierać."],
        ["Co się dzieje w nocy?", "Pod koniec każdego dnia słońce zachodzi na kilka sekund. W nocy nie ma cieni, więc nikt nie zabiera blasku ani nikogo nie łapie, a potem zaczyna się nowy ranek."],
        ["Jak grać ze znajomymi?", "Wybierz Pokój imprezowy, zaproś znajomych linkiem lub kodem i wybierz, ile miejsc jest dla ludzi. Wszyscy biegacie po tym samym boisku, a Hops gra na wolnych miejscach."],
        ["Czy Shadow Tag jest darmowy?", "Tak. Działa za darmo w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i bez rejestracji. Zaloguj się, żeby wpisać swój największy blask do rankingu."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir to darmowa rytmiczna gra io dla 16 graczy prosto w przeglądarce. Prowadzisz chór świetlików przez otoczony murem ogród o północy, a cały ogród trzyma jeden rytm. Mrugnij w takt, a twój chór zaśpiewa: rozchodzi się pierścień światła i wszystkie dzikie świetliki w środku dołączają do ciebie. Mrugaj dalej w rytm, żeby budować serię, bo im dłuższa, tym silniejsza pieśń, a silniejsza pieśń obok innego chóru zabiera mu część świetlików. Mrugniesz poza taktem, a seria spadnie o stopień i na chwilę zamilkniesz: wygrywa wyczucie rytmu, a nie szybkość. Zagraj i wejdź do ogrodu, który już trwa, albo otwórz pokój imprezowy i zaproś znajomych. Bez limitu czasu, bez pobierania i bez rejestracji.",
      howTo: [
        "Steruj swoim świetlikiem myszką, strzałkami lub WASD. Na telefonie przeciągnij w dowolnym miejscu ogrodu, a chór skręci w tę stronę.",
        "Słuchaj rytmu albo patrz na kropkowany pierścień wokół chóru: w każdym takcie zamyka się na tobie, a kropki na dole liczą takty każdej frazy.",
        "Mrugnij w takt spacją, kliknięciem albo okrągłym przyciskiem Mrugnij na telefonie. Twój chór zaśpiewa, a wszystkie dzikie świetliki w pierścieniu światła dołączą.",
        "Mrugaj takt po takcie, żeby budować serię. Każde mrugnięcie w rytm gra wyższą nutę, pierścień sięga dalej, a pieśń staje się silniejsza.",
        "Zaśpiewaj obok innego chóru silniejszą pieśnią, a część jego świetlików przejdzie do ciebie. Mrugnięcie poza taktem zabiera jeden stopień serii i na chwilę cię wycisza, a chór, który przestaje śpiewać, powoli się rozprasza.",
        "Jeśli ktoś cię przegłuszy, gdy chór jest prawie pusty, rozproszy się i zobaczysz podsumowanie: największy chór, ile ogrodu rozświetliłeś, najlepszą serię i czas.",
      ],
      tips: [
        "Licz razem z muzyką: raz, dwa, trzy, cztery. Równe mrugnięcie w każdym takcie jest warte dużo więcej niż szybkie klikanie, które tylko cię wycisza.",
        "Atakuj inny chór tylko wtedy, gdy twoja seria jest dłuższa niż jego. Sprawdź, zanim podlecisz.",
        "Bardzo duże chóry latają wolniej i łatwo je dogonić. Mały chór z długą serią może zabrać świetliki olbrzymowi.",
        "Mrugaj dalej, nawet gdy nic nie ma w pobliżu. Seria zostaje gotowa na następną walkę, a chór się nie rozprasza.",
        "Włącz dźwięk: rytm cicho tyka, a nuty, które śpiewasz, idą w górę razem z serią, więc słychać, czy trzymasz rytm.",
      ],
      faq: [
        ["Czym jest Firefly Choir?", "Firefly Choir to przeglądarkowa gra io, w którą gra się w rytm. Każdy prowadzi chór świetlików, a mruganie w takt to sposób, żeby zebrać ich więcej i zabrać innym chórom."],
        ["Czy szybkie klikanie pomaga?", "Nie. Mrugnięcie poza taktem zabiera jeden stopień serii i na chwilę cię wycisza, więc równy rytm zawsze wygrywa."],
        ["Ile osób gra w jednym ogrodzie?", "Szesnaście chórów. Ludzie dołączają w każdej chwili, a Hops prowadzi każdy wolny chór, więc ogród jest zawsze pełny."],
        ["Jak zagrać ze znajomymi?", "Wybierz Pokój imprezowy, zaproś znajomych linkiem lub kodem i ustal, ile miejsc jest dla ludzi. Każdy prowadzi własny chór."],
        ["Czy Firefly Choir jest darmowa?", "Tak. Jest darmowa w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i bez rejestracji. Zaloguj się, żeby wpisać swój największy chór do rankingu."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight to darmowa gra io w walkę latawców dla 16 graczy w parach, prosto w przeglądarce. Twój latawiec leci nad złotym morzem chmur i zostawia za sobą linkę. Zbieraj szpulki, żeby wydłużyć linkę, a potem przecinaj latawce rywali, przelatując przez ich linki. Złota część każdej linki, tuż przy latawcu, to szyja: przetnij ją, a ten latawiec odleci na dobre. Przetnij linkę dalej, a odpadnie tylko jej stary koniec, w postaci szpulek, które każdy może zebrać. Zagraj teraz i wskocz na niebo, na którym już trwa gra, albo otwórz pokój i zaproś znajomych. Bez limitu czasu, bez pobierania i bez rejestracji.",
      howTo: [
        "Steruj myszą, strzałkami albo WASD. Na telefonie przeciągnij palcem w dowolnym miejscu nieba, a latawiec skręci w tę stronę.",
        "Twój latawiec nigdy się nie zatrzymuje. Wszędzie, gdzie leci, zostawia linkę, a linka ma tyle metrów, ile pokazuje liczba u góry ekranu.",
        "Przelatuj nad szpulkami na chmurach, żeby je zebrać: każda dodaje metr linki. Złote szpulki pochodzą z przeciętych linek i znikają po pół minuty.",
        "Przeleć przez linkę innego latawca, żeby ją przeciąć. Przy błyszczącej złotej szyi tuż przy latawcu latawiec odlatuje; dalej odcinasz stary koniec, który spada jako szpulki.",
        "Przytrzymaj Ciągnij (spacja, lewy przycisk myszy albo okrągły przycisk na telefonie), żeby lecieć szybciej. Ciągnij zużywa linkę, więc zostaw je na ucieczki i ataki.",
        "Linka twojego partnera jest przed tobą zawsze bezpieczna, a twoja przed nim. Gdy ktoś przetnie twoją szyję, zobaczysz kartę końcową: najdłuższą linkę, przecięte latawce, czas w powietrzu i najlepsze miejsce.",
      ],
      tips: [
        "Patrz, dokąd lecą latawce rywali, a nie tylko, gdzie są. Jeśli któryś skręca w stronę twojej złotej szyi, skręć mocno albo ciągnij.",
        "Długa linka daje dużo punktów, ale to też długi cel. Trzymaj ją zwiniętą blisko partnera.",
        "Odcinaj stare końce rywali, gdy są blisko: szpulki spadają tuż przed tobą.",
        "Atakuj szyję z boku, nie od czoła, żeby twoja własna szyja została za tobą.",
        "Używaj Ciągnij krótkimi zrywami. Dwie sekundy we właściwym momencie są lepsze niż dziesięć sekund zmarnowanej linki.",
      ],
      faq: [
        ["Czym jest Kite Fight?", "Kite Fight to przeglądarkowa gra io oparta na dawnych walkach latawców, w których każdy próbuje przeciąć linkę innych. Tutaj linka każdego latawca to droga, którą przeleciał, a przelot twoim latawcem przez linkę rywala ją przecina."],
        ["Czym jest złota część linki?", "To szyja: ostatnie 15 metrów linki tuż przy każdym latawcu. Przetnij szyję rywala, a jego latawiec odleci; trzymaj swoją z dala od innych latawców."],
        ["Ile osób gra na jednym niebie?", "Szesnaście latawców w ośmiu parach. Ludzie dołączają w dowolnej chwili, a Hops lata na każdym wolnym miejscu, więc niebo jest zawsze pełne."],
        ["Jak zagrać ze znajomymi?", "Wybierz Pokój ze znajomymi, zaproś ich linkiem albo kodem i wybierz, ile miejsc jest dla ludzi. Znajomi na sąsiednich miejscach latają w tej samej parze."],
        ["Czy Kite Fight jest darmowe?", "Tak. Jest darmowe w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i bez rejestracji. Zaloguj się, żeby wpisać swoją najdłuższą linkę do rankingu."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad to darmowa gra io dla 16 graczy w drużynach dwuosobowych, prosto w przeglądarce. Każdy glut to błyszcząca kropla na zielonej macie do cięcia: wyjdź z terenu swojej drużyny, narysuj linię i wróć, żeby zająć wszystko, co ona zamyka. Rozpłaszczaj rywali, dotykając ich linii, wskrzeszaj partnera, gdy ktoś go rozpłaszczy, i łączcie swoje pętle w ogromne zdobycze. Po kliknięciu Graj trafiasz do pokoju, w którym gra już trwa, albo otwierasz pokój ze znajomymi i ich zapraszasz. Bez limitu czasu, bez pobierania i bez rejestracji.",
      howTo: [
        "Steruj myszą, strzałkami albo WASD. Na telefonie przeciągnij palcem w dowolnym miejscu maty, a glut ruszy w tę stronę.",
        "Na terenie swojej drużyny jesteś bezpieczny. Gdy tylko z niego wyjdziesz, glut zostawia za sobą linię.",
        "Wróć na swój teren: linia i wszystko, co odcina od brzegu maty, staje się glutem twojej drużyny. Pasiasty obszar pokazuje, co zajmiesz, jeśli wrócisz teraz.",
        "Dotknij linii innej drużyny, żeby rozpłaszczyć tego gluta. Jeśli ktoś dotknie twojej linii albo przetniesz własną, rozpłaszczony zostajesz ty.",
        "Gdy linia partnera dotknie twojej, zajmujecie teren obaj naraz: to szew. Rozpłaszczony glut zostawia ducha na 5 sekund; partner wskrzesza go dotykiem, rywal przebija. Wskrzeszać można raz na 45 sekund.",
        "Gdy duch zniknie, pojawia się twoja karta: największa część maty, twoje plaśnięcia i czas gry. Zagraj jeszcze raz stawia cię obok partnera.",
      ],
      tips: [
        "Zacznij od krótkich pętli, które wychodzą i wracają blisko siebie: małe, bezpieczne zdobycze szybko się sumują.",
        "Patrz, kto zbliża się do twojej linii, a nie tylko, dokąd jedziesz. Wracaj, gdy tylko rywal skręci w twoją stronę.",
        "Planujcie pętle we dwoje: jeden rysuje lewą stronę, drugi prawą, a w środku spotykacie się na szew.",
        "Rywale są najbardziej odsłonięci daleko od swojego terenu, z długą linią za sobą. Wtedy ją przetnij.",
        "Trzymaj się na tyle blisko partnera, żeby go wskrzesić; wskrzeszony glut zachowuje teren i tarczę na 3 sekundy.",
      ],
      faq: [
        ["Czym jest gra io?", "Gra io to szybka gra wieloosobowa w przeglądarce, w której wielu graczy dzieli jedną mapę, a dołączyć można w każdej chwili. Goo Squad to gra io o zajmowaniu terenu: rośniesz, rysując pętle, a tracisz, gdy ktoś przetnie twoją linię."],
        ["Ile osób gra w jednym pokoju?", "Szesnaście: osiem drużyn po dwie osoby. W pokoju ze znajomymi przyjaciele zajmują miejsca, a Hops wypełnia wolne, więc pokój jest zawsze pełny."],
        ["Jak grać ze znajomymi?", "Wybierz Pokój ze znajomymi, zaproś ich linkiem lub kodem i ustal, ile miejsc jest dla ludzi. Znajomi na sąsiednich miejscach grają w jednej drużynie."],
        ["Czy gra ma limit czasu?", "Podczas gry nie ma zegara, ale pokój gra w rundach. Gdy większość maty jest zajęta, nie pojawiają się nowe bazy: rozpłaszczony odpadasz, chyba że partner cię ożywi, a rundę wygrywa ostatnia drużyna w grze (albo największa po trzech minutach). Potem wszyscy zaczynają od nowa na czystej macie."],
        ["Czy Goo Squad jest darmowe?", "Tak. Działa za darmo w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i bez rejestracji. Zaloguj się, żeby wpisać swój największy teren do rankingu."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up to darmowa imprezowa gra online dla 2–8 znajomych, prosto w przeglądarce. Każdy gra okrągłym ludzikiem z gliny, a poziom kończy się dopiero wtedy, gdy wszyscy przejdziecie przez drzwi. Ciężkie skrzynie wymagają kilku osób pchających naraz, na wysokie półki wejdziesz tylko po czyjejś głowie, a płyty trzymają kraty otwarte tylko wtedy, gdy ktoś na nich czeka. Grajcie do czterech osób przy jednej klawiaturze, we dwoje na jednym telefonie trzymanym poziomo albo od 2 do 8 osób online, każdy na swoim urządzeniu. Dziesięć ręcznie zrobionych poziomów na Wzgórzach o Zachodzie, bez pobierania.",
      howTo: [
        "Chodź w lewo i w prawo i skacz. Przy klawiaturze gracz 1 używa A, D i W, gracz 2 strzałek, gracz 3 J, L i I, a gracz 4 F, H i T. Na telefonie trzymanym poziomo każdy ma przyciski po swojej stronie.",
        "Weź klucz i zanieś go do drzwi. Gdy się otworzą, wszyscy muszą wejść: poziom kończy się, gdy przejdzie ostatnia osoba.",
        "Skrzynia pokazuje, ile osób musi ją pchać naraz (nigdy więcej, niż gra). W dole staje się mostem, a dosunięta do półki stopniem.",
        "Jeśli półka jest za wysoko, jedna osoba stoi spokojnie, a druga wskakuje jej na głowę i wyżej.",
        "Płyty trzymają kratę otwartą albo most na miejscu tylko wtedy, gdy stoi na nich dość osób albo skrzynia. Kolce cofają na start każdego, kto ich dotknie.",
      ],
      tips: [
        "Pogadajcie, zanim ruszycie: prawie każdy poziom wymaga, żeby ktoś czekał na płycie albo był stopniem dla reszty.",
        "Nie stawaj na kimś, kto zaraz skoczy: twój ciężar blokuje jego skok.",
        "Trzy gwiazdki: wszyscy w środku, nikt nie spada i bijecie czas poziomu.",
      ],
      faq: [
        ["Ile osób może grać w Huddle Up?", "Od 2 do 8. Do czterech przy jednej klawiaturze, dwie na jednym telefonie albo od 2 do 8 online, każdy na swoim urządzeniu."],
        ["Jak grać online?", "Wybierz Online i zaproś znajomych linkiem albo kodem, albo znajdź grupę szybką grą. Każdy steruje swoją postacią."],
        ["Czy Huddle Up jest darmowe?", "Tak. Działa za darmo w przeglądarce na telefonie i komputerze, bez pobierania i rejestracji."],
        ["Co jeśli ktoś wyjdzie w połowie poziomu?", "Poziom toczy się dalej z tymi, którzy zostali, a skrzynie i płyty wymagają mniej osób."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove to darmowa gra w ogień i wodę dla dwojga, prosto w przeglądarce. Wick jest z ognia, a Drip z wody: Wick przechodzi przez lawę, Drip przez morze, a każdą wyspę przejdziecie tylko, pomagając sobie nawzajem. Grajcie na jednej klawiaturze (WASD i strzałki), na jednym telefonie trzymanym poziomo, każde ze swoim padem, albo online na dwóch urządzeniach, z linkiem od znajomego lub w szybkiej grze. Dziesięć ręcznie zrobionych poziomów na Wyspach Latarni, bez pobierania.",
      howTo: [
        "Wick chodzi klawiszami A i D, a skacze W. Drip używa strzałek. Na telefonie trzymanym poziomo przyciski Wicka są po lewej, a Drip po prawej.",
        "Lawa nie szkodzi Wickowi, a morze nie szkodzi Drip. Jeśli ktoś wejdzie w kałużę drugiej osoby, oboje wracacie na start. Fioletowa smoła cofa każdego.",
        "Wick zbiera pomarańczowe iskry, a Drip niebieskie perły.",
        "Stań na płycie, żeby otworzyć jej kratę albo zapalić świetlny most. Często jedno trzyma płytę, a drugie przechodzi.",
        "Gdy Wick stoi na kominie, unosi się para i niesie Drip w górę. Skończcie, stając każde w swoich drzwiach: Wick w drzwiach ze słońcem, Drip w drzwiach z falami.",
      ],
      tips: [
        "Rozmawiajcie: prawie każdy poziom wymaga, żeby jedno czekało na płycie albo kominie, a drugie szło dalej.",
        "Kałuża drugiej osoby nigdy nie jest szersza niż jeden skok: weź rozbieg.",
        "Trzy gwiazdki: dojść do domu, zebrać wszystkie iskry i perły i pobić czas poziomu.",
      ],
      faq: [
        ["Czy Cinder Cove to gra w ogień i wodę?", "Tak. To oryginalna kooperacyjna gra w ogień i wodę zrobiona dla GameLake: jedno jest ogniem, drugie wodą, a każde przechodzi tylko przez swoje kałuże."],
        ["Czy możemy grać na dwóch urządzeniach?", "Tak. Wybierz Online i wyślij link znajomemu albo skorzystaj z szybkiej gry, żeby zagrać z kimś nowym. Każde steruje swoją postacią na swoim urządzeniu."],
        ["Czy dwie osoby mogą grać na jednym telefonie?", "Tak. Obróćcie telefon poziomo: przyciski Wicka są po lewej, a Drip po prawej."],
        ["Czy Cinder Cove jest jak Fireboy and Watergirl?", "Jeśli lubisz zagadki z ogniem i wodą jak Fireboy and Watergirl, Cinder Cove gra się w podobnym duchu: dwoje przyjaciół, jeden z ognia, drugi z wody, każdy ze swoimi kałużami, klejnotami i drzwiami. To oryginalna gra z własnymi postaciami i poziomami, nie należy do tamtej serii."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring to darmowa platformówka w kooperacji dla dwojga, prosto w przeglądarce. Rosę i Blu, dwa małe duszki-lampiony, łączy jedna świecąca nitka, a każdy dach kończy się dopiero wtedy, gdy oboje dojdziecie do drzwi z lampionem. Grajcie na jednej klawiaturze (WASD i strzałki), na jednym telefonie z przyciskami dla każdego albo online na dwóch telefonach z linkiem. 48 ręcznie zrobionych poziomów w czterech światach (Dachy z lampionami, Wieża zegarowa, Śnieżna przełęcz i Noc festynu), bez pobierania.",
      howTo: [
        "Rosa chodzi klawiszami A i D, skacze W i ciągnie S. Blu używa strzałek. Na telefonie każde z was bierze jedną stronę ekranu.",
        "Nitka jest krótka: gdy się napina, zatrzymuje was, a kto stoi na twardym gruncie, trzyma tego w powietrzu.",
        "Różowe bloki trzymają tylko Rosę, a niebieskie tylko Blu. Kamień trzyma oboje. Różowe ściany zatrzymują Rosę i przepuszczają Blu, a niebieskie odwrotnie.",
        "Stań na płytce, żeby otworzyć jej bramę albo zapalić świetlny most. Kolce odsyłają was oboje na początek poziomu.",
        "Stój na twardym gruncie i trzymaj Ciągnij, żeby przyciągnąć drugie, nawet po ścianie za wysokiej na skok. Wejdźcie oboje do drzwi, żeby skończyć, i zbierzcie po drodze trzy gwiazdki.",
      ],
      tips: [
        "Rozmawiajcie: prawie każdy poziom wymaga, żeby jedno czekało, trzymało płytkę albo kotwiczyło nitkę, gdy drugie idzie.",
        "Za wysoka półka? Niech pierwsze wejdzie to, które potrafi się wspiąć, a potem wciągnie drugie.",
        "Wisisz na nitce? Wciśnij w lewo albo w prawo, żeby rozbujać się do gwiazdki.",
      ],
      faq: [
        ["Czy możemy grać na dwóch telefonach?", "Tak. Wybierz Online, załóż stół i wyślij partnerowi link: każde gra na swoim telefonie."],
        ["Czy dwie osoby mogą grać na jednym telefonie?", "Tak. W trybie Dwoje graczy każde ma swoje przyciski po swojej stronie ekranu: chodzenie, skok i ciągnięcie."],
        ["Jak zdobyć trzy gwiazdki?", "Zbierzcie wszystkie trzy gwiazdki z poziomu, zanim oboje wejdziecie do drzwi. Do niektórych dociera tylko Rosa albo tylko Blu."],
        ["Co nowego w Nocy festynu?", "Balony, które wyrzucają cię w górę (trzymaj Skok przy lądowaniu, żeby odbić się wyżej), papierowe lampiony, które na kilka sekund zapalają mosty, i haki: trzymaj Ciągnij w powietrzu, żeby się złapać, a partner przeleci pod tobą."],
      ],
    },
    thisorthat: {
      intro:
        "Zagraj w Wolisz? online za darmo ze swoją drugą połówką: wybierz kartę, która bardziej ci się podoba, a potem zgadnij, co wybrała druga osoba. To łagodny sposób, żeby sprawdzić, jak dobrze się znacie. Gracie na jednym telefonie, razem online przez link albo w Codziennej piątce, czyli tych samych pięciu pytaniach dla wszystkich każdego dnia. W grze jest 100 pytań w pięciu zestawach: Codzienne, Randka, Podróże, Jedzenie i Marzenia.",
      howTo: [
        "Wybierz zestaw pytań (albo Mix) i liczbę rund, potem naciśnij Start. Na jednym telefonie gracie na zmianę i podajecie go sobie; online każde z was gra na swoim.",
        "W każdej rundzie dotknij karty, która bardziej ci się podoba, i zatwierdź wybór. Twój wybór zostaje tajemnicą aż do odsłonięcia.",
        "Potem zgadnij, którą kartę wybrała druga osoba. Za każdy trafny typ dostajesz punkt.",
        "Odsłonięcie pokazuje oba wybory. Takie same wybory to miła chwila, różne to pretekst, żeby dopytać o coś nowego.",
        "Na koniec Hops pokazuje, jak bardzo jesteście zgodni, i podsuwa jeden temat, o którym warto pogadać. Dotknij Odkrywajcie dalej, żeby dostać nowy zestaw pytań.",
      ],
      tips: [
        "Nie ma złych odpowiedzi. Inny wybór to nie pudło, tylko historia, której jeszcze nie znasz.",
        "Pytaj, dlaczego. Najlepsza w tej grze jest rozmowa po każdym odsłonięciu.",
        "Sięgnij po zestaw, którego zwykle nie wybierasz: Marzenia wyciągają wielkie odpowiedzi, a Randka świetnie sprawdza się na pierwszym spotkaniu.",
        "Grajcie razem w Codzienną piątkę co wieczór: pięć pytań to około trzech minut, a pytania zmieniają się każdego dnia.",
        "Związek na odległość? Utwórzcie stół online i wyślij link. Widzicie swoje odpowiedzi w tej samej chwili.",
      ],
      faq: [
        ["Jak grać w Wolisz? z partnerem?", "W każdej rundzie widzicie dwie karty. Oboje po cichu wybieracie tę, która bardziej wam się podoba, a potem każde z was zgaduje wybór drugiej osoby. Po odsłonięciu widać zgodności, niespodzianki i to, kto trafił."],
        ["Czy możemy grać w Wolisz? online jako para?", "Tak. Wybierz **Graj online**, utwórz stół i wyślij partnerowi link. Każde z was gra na swoim telefonie, a obie odpowiedzi odsłaniają się w tym samym momencie."],
        ["Czy jest wersja codzienna?", "Tak. Codzienna piątka to pięć nowych pytań każdego dnia, takich samych dla wszystkich, i liczy się do waszej serii. Zagrajcie w nią razem na jednym telefonie."],
        ["Ile jest pytań?", "W grze jest 100 pytań w pięciu zestawach: Codzienne, Randka, Podróże, Jedzenie i Marzenia. Jedna gra to 8 lub 12 z nich, a gra unika pytań, które widziałaś lub widziałeś niedawno, więc nie robi się nudno."],
        ["A jeśli często wybieramy co innego?", "To dobry znak, nie zły. Różne wybory są najciekawsze: każdy z nich to drobiazg, który właśnie odkryliście o sobie nawzajem."],
      ],
    },
    bingo: {
      intro:
        "Graj w bingo za darmo online: bingo na 90 kul (kupony z trzema rzędami) albo amerykańskie bingo na 75 kul (karta 5 × 5 z wolnym polem). Hops losuje liczby, ty je zaznaczasz i jako pierwszy wołasz przy każdej nagrodzie: linia, dwie linie, pełna karta. Graj z Hopsem i jego przyjaciółmi, online z maksymalnie 8 osobami albo losuj kule do gry w domu i drukuj karty. Bez pieniędzy i bez rejestracji.",
      howTo: [
        "Wybierz 90 lub 75 kul, jedną lub dwie karty i tempo, i zacznij.",
        "Hops losuje kulę co kilka sekund. Jeśli liczba jest na twojej karcie, dotknij jej, by zaznaczyć (albo włącz Zaznaczaj samo).",
        "Bieżąca nagroda jest podświetlona: linia, dwie linie, pełna karta. Uzupełnij ją i dotknij dużego przycisku przed innymi.",
        "Tryb Losowanie służy do bingo w domu: losuj kule, pokaż tablicę na telewizorze, czytaj liczby na głos i wydrukuj sześć kart.",
      ],
      tips: [
        "Weź dwie karty, gdy już szybko zaznaczasz.",
        "Naucz mnie pokazuje przeoczone liczby i to, czego jeszcze brakuje.",
        "Pilnuj rzędu z najmniejszą liczbą brakujących liczb.",
        "Przyjaciele Hopsa wołają chwilę po wygranej: kto szybki, ten wygrywa.",
      ],
      faq: [
        ["Jak grać w bingo?", "Każdy ma kartę z liczbami. Kule losuje się po jednej, a każdy zaznacza liczby ze swojej karty. Kto pierwszy uzupełni bieżącą nagrodę (linię lub pełną kartę), woła bingo i wygrywa."],
        ["Czym różni się bingo na 75 i na 90 kul?", "Bingo na 75 kul to gra amerykańska: karta 5 × 5 pod literami B I N G O z wolnym polem. Bingo na 90 kul to wersja europejska z kuponami 3 × 9 i nagrodami za linię, dwie linie i pełną kartę."],
        ["Czy można grać w bingo online ze znajomymi?", "Tak. Wybierz Online i Zagraj ze znajomym, a potem wyślij link. Gra do 8 osób; stół losuje liczby i sprawdza każdą wygraną."],
        ["Czy mogę użyć tego do losowania w domu?", "Tak. Tryb Losowanie losuje kule, pokazuje wszystkie liczby na tablicy, czyta je na głos i drukuje karty."],
        ["Czy gra się na pieniądze?", "Nie. To tylko zabawa: za darmo, bez pieniędzy, bez zakładów i bez rejestracji."],
      ],
    },
    xmasquiz: {
      intro:
        "Zagraj za darmo w quiz świąteczny: 130 pytań o święta w pięciu zestawach (tradycje świąteczne, filmy świąteczne, piosenki świąteczne, zagadki i quiz emoji), z czterema odpowiedziami i zegarem, który daje punkty bonusowe. Graj solo, podawajcie sobie telefon przy stole w trybie Impreza, rozwiązuj codziennie pięć pytań dnia albo graj online z maksymalnie 8 znajomymi, którzy odpowiadają jednocześnie. Każda odpowiedź ma ciekawostkę, bez rejestracji i pobierania.",
      howTo: [
        "Wybierz zestaw: quiz świąteczny, filmy, piosenki, zagadki, emoji albo mieszankę, oraz 10, 15 lub 20 pytań.",
        "Przeczytaj pytanie i dotknij jednej z czterech odpowiedzi, zanim skończy się pasek czasu. Dobra odpowiedź to 100 punktów i do 100 więcej za szybkość.",
        "Po każdym pytaniu widzisz dobrą odpowiedź i ciekawostkę. Dotknij Następne pytanie.",
        "Tryb Impreza: od 2 do 6 osób gra po kolei na jednym telefonie, każdy ma swoje pytania. Online: wszyscy odpowiadają na to samo pytanie naraz, a pierwsze dobre odpowiedzi dostają dodatkowe punkty.",
      ],
      tips: [
        "Przeczytaj wszystkie cztery odpowiedzi, zanim dotkniesz: złe często są bardzo podobne.",
        "W quizie emoji czytaj emoji na głos: zwykle układają się po kolei w tytuł.",
        "Zagadki opisują coś, co widać w święta: wyobraź sobie pokój w Wigilię.",
        "Utknąłeś? Naucz mnie pokaże odpowiedź i jej historię (pytania dnia rozwiązujesz sam).",
      ],
      faq: [
        ["Jakie pytania nadają się do quizu świątecznego?", "Dobry quiz świąteczny łączy tradycje (gdzie narodziła się choinka: w Niemczech), filmy (dokąd leci rodzina w filmie Kevin sam w domu: do Paryża), piosenki i zagadki. Tu jest ich 130 w pięciu zestawach, każde z ciekawostką."],
        ["Jak grać z rodziną?", "Wybierz Impreza, od 2 do 6 graczy, i podawajcie sobie telefon. Każdy odpowiada na swoje pytanie, wygrywa ten, kto ma najwięcej punktów. Albo grajcie Online, każdy na swoim telefonie."],
        ["Czy można grać razem online?", "Tak. Wybierz Online i Zagraj ze znajomym, wyślij link: dołączyć może do 8 osób. Wszyscy dostają to samo pytanie naraz, każdy w swoim języku."],
        ["Czy codziennie jest nowy quiz świąteczny?", "Tak. Pytania dnia to pięć nowych pytań każdego dnia, takich samych dla wszystkich, więc możecie porównać wyniki."],
        ["Czy to jest darmowe?", "Tak. Działa za darmo w przeglądarce na telefonie, tablecie i komputerze, bez konta i pobierania."],
      ],
    },
    hopsketch: {
      intro:
        "Zagraj za darmo w Hopsketch, grę w zgadywanie rysunków dla 2–8 graczy: w każdej turze jedna osoba wybiera hasło i je rysuje, a reszta ściga się, by je wpisać. Litery trafione na właściwym miejscu wypełniają twoje kratki, a kto pierwszy wpisze całe hasło, wygrywa turę. Online znajomi dołączają przez link ze swoich telefonów lub komputerów; na jednym urządzeniu podajecie je sobie. Czas, podpowiedzi liter i nagrody na koniec: świetna gra na imprezę, bez rejestracji i pobierania.",
      howTo: [
        "Wybierz Online i Zagraj ze znajomym, ustaw liczbę graczy, kolejek i sekund, i wyślij link. Gospodarz zaczyna, gdy wszyscy są (albo grajcie na Jednym urządzeniu i podawajcie je sobie).",
        "W swojej kolejce wybierz jedno z trzech haseł: łatwe, średnie lub trudne. Trudne są warte więcej punktów.",
        "Narysuj je, zanim skończy się czas. Żadnych liter ani cyfr! Masz pióro, marker, wypełnianie, gumkę, kolory i trzy rozmiary.",
        "Reszta wpisuje odpowiedzi. Litery na właściwym miejscu wypełniają twoje kratki i dają kilka punktów; kto pierwszy wpisze całe hasło, wygrywa turę. Błędne odpowiedzi widzą wszyscy, a Hops po cichu mówi ci, gdy jesteś blisko.",
        "Kratki pokazują, ile liter ma hasło, a w połowie czasu i gdy zostaje ćwierć, pojawiają się litery dla wszystkich. Gdy wszyscy narysują, wygrywa najwyższy wynik.",
      ],
      tips: [
        "Najpierw narysuj duży kształt, potem jeden szczegół, który go zdradza: uszy i wąsy zmieniają kółko w kota.",
        "Przy trudnych hasłach rysuj części: „zamek z piasku” to wiaderko piasku i zamek.",
        "Zgadujący: piszcie dalej. Każda litera na właściwym miejscu wypełnia kratki, a pomyłka nic nie kosztuje.",
        "Patrz na kreski: liczba liter i spacji mocno zawęża wybór.",
      ],
      faq: [
        ["Jak grać w kalambury rysunkowe?", "Jeden gracz dostaje tajne hasło i rysuje je bez liter i cyfr; reszta wpisuje odpowiedzi. Litery na właściwym miejscu się odkrywają, a kto pierwszy wpisze całe hasło, wygrywa turę i najwięcej punktów. Wszyscy rysują po kolei."],
        ["Ile osób może grać?", "Od 2 do 8 graczy. Online każdy gra na swoim urządzeniu z linkiem zaproszenia. Na jednym urządzeniu rysujący rysuje, a reszta po kolei wpisuje na nim odpowiedzi."],
        ["Jak liczone są punkty?", "Wpisanie hasła wygrywa turę: do 150 punktów, mniej z upływem czasu. Wcześniej każda litera trafiona na właściwym miejscu jest warta 5. Trudne hasła mnożą punkty, a rysujący dostaje połowę punktów zwycięzcy."],
        ["Czy Hopsketch jest darmowy?", "Tak. Działa za darmo w przeglądarce na telefonie, tablecie i komputerze, bez konta, pobierania i reklam w grze."],
        ["Czy mogę grać w kalambury online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym, i wyślij link lub kod. Do jednego stołu może dołączyć do 8 osób."],
      ],
    },
    hangman: {
      intro:
        "Zagraj w Wisielca online za darmo: odgadnij ukryte słowo litera po literze, zanim ludzik na szubienicy będzie gotowy. Do każdego słowa dostajesz kategorię jako podpowiedź, na przykład Owoce albo Ptaki. Na poziomie łatwym masz 10 pomyłek, na normalnym 7, a na trudnym 5. Do tego nowe słowo Codziennie, gra dla 2 osób na jednym urządzeniu i stoły online dla 2 do 6 znajomych.",
      howTo: [
        "Obok szubienicy czeka ukryte słowo, jeden kafelek na każdą literę. Kategoria nad nim mówi, jakiego rodzaju to słowo.",
        "Dotknij litery na klawiaturze albo wpisz ją. Jeśli jest w słowie, pojawi się we wszystkich polach, w których występuje.",
        "Jeśli jej nie ma, dorysowuje się kolejna część: głowa, tułów, ręce i nogi ludzika (na poziomie łatwym najpierw powstaje szubienica).",
        "Odgadnij całe słowo, zanim skończą ci się pomyłki. Jedna podpowiedź na rundę odkrywa literę, a przerywane kontury pokazują, ile prób zostało.",
        "Im mniej pomyłek, tym więcej gwiazdek. Słowo Codziennie jest tego dnia takie samo dla wszystkich; w grze dla 2 osób jedna wpisuje tajne słowo, a druga je zgaduje.",
      ],
      tips: [
        "Zacznij od samogłosek: A, E, I i O są w większości słów i szybko pokazują kształt słowa.",
        "Potem spróbuj częstych spółgłosek, jak N, S, R, W i Z, zanim sięgniesz po rzadkie, jak Ć, Ź czy Ń.",
        "Korzystaj z kategorii: gdy widać już kilka liter, pomyśl o słowach z tej grupy, które pasują do luk.",
        "Utknęłaś lub utknąłeś? Dotknij Naucz mnie, a Hops podpowie literę, która występuje w największej liczbie pasujących jeszcze słów.",
      ],
      faq: [
        ["Jak grać w Wisielca?", "Jedna osoba wymyśla słowo i pokazuje puste pole za każdą literę, a druga zgaduje litery. Trafiona litera wypełnia swoje pola, a pudło dorysowuje kreskę. Odgadnij słowo, zanim rysunek będzie gotowy, żeby wygrać."],
        ["Od jakiej litery najlepiej zacząć w Wisielcu?", "Najlepiej od samogłoski. W polskich słowach najczęściej pojawiają się A, I, O i E, więc to one najszybciej pokazują kształt słowa."],
        ["Ile mam pomyłek?", "Tutaj masz 10 pomyłek na poziomie łatwym (rysuje się też szubienica), 7 na normalnym i w słowie Codziennie oraz 5 na trudnym, gdzie ręce i nogi dochodzą parami."],
        ["Czy mogę zagrać w Wisielca ze znajomym?", "Tak. Wybierz grę dla 2 osób, żeby na zmianę wpisywać tajne słowo na jednym urządzeniu, albo Graj online, a potem Zagraj ze znajomym, żeby grać w 2 do 6 osób: jedna osoba wpisuje tajne słowo, reszta na zmianę zgaduje litery, a wymyślanie słowa przechodzi przy stole w każdej rundzie dalej."],
      ],
    },
    wordladder: {
      intro:
        "Zagraj w drabinę słów online za darmo: zamień słowo startowe w docelowe, zmieniając po jednej literze. Każdy krok musi być prawdziwym słowem, np. MAK, MAT, KAT, KOT. Poziom Łatwy to słowa 3-literowe, Średni 4-literowe, a Trudny 5-literowe. Do tego codzienna drabina i wyścigi ze znajomym.",
      howTo: [
        "Zaczynasz na dole drabiny ze słowem startowym. Słowo docelowe czeka na samej górze.",
        "Stuknij literę w swoim słowie, a potem nową literę na klawiaturze. Jeśli nowe słowo istnieje, staje się kolejnym szczeblem. Możesz też wpisać całe słowo i nacisnąć Enter.",
        "W każdym kroku zmieniasz dokładnie jedną literę, a pozostałe zostają na swoich miejscach. Słowo spoza listy albo zmiana więcej niż jednej litery zostaną odrzucone.",
        "Par to najmniejsza liczba kroków, w jakiej da się wejść po drabinie. Dojdź do celu w par, a dostaniesz trzy gwiazdki. Cofnij wycofuje krok w każdej chwili.",
        "Pokaż krok zagra za ciebie następny szczebel, ale kosztuje gwiazdkę. Codzienna drabina ma 4 litery i jest taka sama dla wszystkich tego dnia.",
      ],
      tips: [
        "Najpierw spójrz na słowo docelowe i policz litery, które już się zgadzają. Zmieniaj po kolei te, które się różnią.",
        "Samogłoski najtrudniej podmienić. Zaplanuj krok ze zmianą samogłoski jak najwcześniej, dopóki masz jeszcze pole manewru.",
        "Jeśli utkniesz, zmień na chwilę literę, która jest już dobra. Objazd o jeden szczebel często otwiera drogę.",
        "Obserwuj Hopsa: podpowie ci, czy krok przybliżył cię do celu, nic nie zmienił, czy cię oddalił.",
      ],
      faq: [
        ["Jak działa drabina słów?", "Zmieniasz po jednej literze, żeby dojść od słowa startowego do docelowego, a każde słowo pośrednie musi być prawdziwym słowem. Z MAK na KOT: MAK, MAT, KAT, KOT."],
        ["Kto wymyślił drabinę słów?", "Lewis Carroll, autor Alicji w Krainie Czarów. W 1879 roku opublikował ją jako „Doublets”. Zamieniał w niej HEAD w TAIL i APE w MAN."],
        ["Czy Drabina słów jest darmowa?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Czy mogę zagrać w Drabinę słów ze znajomym?", "Tak. Wybierz Wyścig, a potem Zagraj ze znajomym, żeby wysłać link. Oboje dostajecie tę samą drabinę, a wygrywa ten, kto pierwszy dojdzie do celu."],
      ],
    },
    groups: {
      intro:
        "Grupy słów to darmowa gra w łączenie słów: szesnaście słów kryje cztery grupy po cztery, a ty szukasz tego, co je łączy. Niektóre słowa pasują do dwóch grup, więc pomyśl, zanim zatwierdzisz. Po czterech błędach runda się kończy. Graj od Łatwego do Trudnego, codzienna plansza co dzień albo wyścig ze znajomym.",
      howTo: [
        "Spójrz na szesnaście słów i znajdź cztery, które coś łączy: rodzaj rzeczy, słowo pasujące do luki albo ukryty wzór.",
        "Stuknij cztery słowa, a potem Zatwierdź. Dobra odpowiedź zamienia je w kolorowy pasek z nazwą grupy.",
        "Zły typ kosztuje jeden z czterech liści lilii. Jeśli trzy z czterech słów były dobre, Hops powie ci, że brakuje jednego.",
        "Grupy mają cztery poziomy, oznaczone kolorami: żółty (najłatwiejszy), zielony, niebieski i różowy (gra słów). Łatwe plansze używają pierwszych dwóch, Średnie po jednym z każdego, a Trudne opierają się na najtrudniejszych.",
        "Wymieszaj przestawia słowa, co często pokazuje powiązanie, które umknęło. Naucz mnie sprawia, że Hops nazywa najłatwiejszą z pozostałych grup i podaje jedno jej słowo.",
      ],
      tips: [
        "Najpierw znajdź słowo, które pasuje tylko do jednej grupy, i zbuduj ją wokół niego.",
        "Uważaj na fałszywe tropy: jeśli pięć słów pasuje do jednej grupy, jedno z nich należy gdzie indziej.",
        "Dopisuj do słów lukę z przodu lub z tyłu, np. ___DOM albo ŚNIEG___. Grupy z luką trudno wypatrzyć na początku.",
        "Szukaj wewnątrz długich słów ukrytych zwierząt, liczb albo innych słów. Różowa grupa to zwykle gra słów.",
      ],
      faq: [
        ["Jak grać w grę w łączenie słów?", "Znajdź cztery grupy po cztery słowa, które mają coś wspólnego. Wybierz cztery słowa i zatwierdź. Możesz pomylić się cztery razy, zanim runda się skończy."],
        ["Czy Grupy słów są podobne do innych gier w łączenie słów?", "Tak. Jeśli lubisz Connections z New York Timesa, pomysł będzie ci znajomy. Grupy słów mają własne plansze napisane w ośmiu językach, przycisk Naucz mnie i wyścigi ze znajomym."],
        ["Czy jest codzienna łamigłówka w Grupach słów?", "Tak. Codzienna plansza jest taka sama dla wszystkich tego dnia, a swój wynik możesz udostępnić jako kolorowe kwadraty, bez zdradzania odpowiedzi."],
        ["Czy gra jest darmowa?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    crossword: {
      intro:
        "Darmowa krzyżówka każdego dnia na pełnej siatce 9×9 i nowe krzyżówki, kiedy tylko chcesz, na poziomach Łatwy, Średni i Trudny. Siatka jest zawsze pełna, a poziom zmienia tylko trudność haseł i podpowiedzi. Rozwiązuj sam, ścigaj się ze znajomym na tej samej siatce albo wypełniajcie ją razem.",
      howTo: [
        "Wybierz Łatwy, Średni lub Trudny i dotknij Graj. Każdy poziom ma tę samą pełną siatkę 9×9; trudniejsze mają rzadsze słowa i bardziej podchwytliwe podpowiedzi.",
        "Dotknij kratki i pisz klawiaturą na ekranie albo swoją. Dotknij tej samej kratki jeszcze raz, żeby przełączyć poziomo i pionowo.",
        "Podpowiedź do słowa, w którym jesteś, widać nad siatką (na komputerze obok). Strzałkami albo Tab i Enter przejdziesz do następnej.",
        "Sprawdź zaznacza na czerwono złe litery, Odkryj wypełnia kratkę, w której jesteś, a Ołówek pisze na szaro, gdy nie masz pewności. Dotknij zegara, żeby zrobić pauzę: siatka się chowa, dopóki nie wrócisz.",
        "Wypełnij poprawnie wszystkie kratki, żeby skończyć. Zagraj ze znajomym daje kod stołu: w Wyzwaniu każdy rozwiązuje tę samą siatkę i wygrywa najszybszy, w trybie Razem wypełniacie jedną siatkę ramię w ramię.",
      ],
      tips: [
        "Zacznij od haseł, których jesteś pewien. Krzyżujące się litery bardzo ułatwiają resztę.",
        "Najlepiej zaczynać od krótkich słów z popularnymi literami (samogłoski, S, T, R).",
        "Najpierw użyj Sprawdź, potem Odkryj: Sprawdź pokaże błędne litery i nie zdradzi odpowiedzi.",
      ],
      faq: [
        ["Czy codziennie jest nowa krzyżówka?", "Tak. Krzyżówka dnia zmienia się o północy, jest taka sama dla wszystkich graczy i ma własny ranking."],
        ["Czy krzyżówka jest darmowa?", "Tak, w pełni darmowa. Grasz w przeglądarce, bez pobierania i bez zakładania konta."],
        ["W jakich językach są hasła?", "Po angielsku, hiszpańsku, portugalsku, turecku, francusku i niemiecku. Każda wersja ma własne słowa i hasła, to nie są tłumaczenia."],
        ["Jak zacząć rozwiązywać krzyżówkę?", "Przeczytaj wszystkie hasła i najpierw wpisz te, których jesteś pewien, zaczynając od krótkich słów. Każda odpowiedź daje litery słowom, które ją krzyżują, więc reszta idzie łatwiej."],
        ["Jak być lepszym w krzyżówkach?", "Rozwiązuj trochę codziennie: krzyżówka dnia zajmuje kilka minut. Używaj Sprawdź przed Pokaż, żeby odpowiedź znaleźć samemu, i przejdź z Łatwego na Trudny, gdy Łatwy idzie szybko."],
      ],
    },
    bubbleshooter: {
      intro:
        "Zagraj w Bubble Shooter online za darmo: wyceluj świecącą wyrzutnią, odbijaj strzały od ścian i łącz po trzy kulki w tym samym kolorze, żeby je rozbić. Czekają na ciebie niekończące się poziomy na spokojnej, nocnej planszy, każdy z własnym celem i ograniczoną liczbą strzałów: oczyść planszę, uwolnij uwięzione lampiony, zrzuć kulki albo zdobądź wynik. Do tego specjalne kulki, wzmocnienia zdobywane w grze i do trzech gwiazdek za poziom. Bez pobierania, stworzone z myślą o telefonach.",
      howTo: [
        "Przeciągnij w dowolnym miejscu nad wyrzutnią, żeby wycelować, i puść, żeby strzelić. Na ekranie dotykowym możesz też przesuwać palec w bok po pasku na dole (tam, gdzie są kieszenie) i puścić go tam, więc kciuk nigdy nie zasłania linii celowania. Na komputerze celujesz strzałkami, a strzelasz spacją.",
        "Kulka przykleja się tam, gdzie dotknie innej kulki albo sufitu. Połącz trzy lub więcej w tym samym kolorze, a pękną. Kulki, których nic już nie trzyma, spadają do pięciu kieszeni z punktami na dole: 100, 250, 500, 250 i 100 punktów.",
        "Każdy poziom pokazuje u góry swój cel i liczbę pozostałych strzałów: oczyść planszę, uwolnij uwięzione lampiony (strąć ich kulki), zrzuć określoną liczbę kulek albo zdobądź wynik. Strzały, które zostaną ci po wygranej, dają premię.",
        "Dotknij wyrzutni (albo wciśnij S), żeby zamienić kulkę na następną. Dostajesz tylko kolory, które zostały na planszy.",
        "Z czasem dochodzą specjalne kulki: bomba, tęcza, gwiazda, lód i kulka na łańcuchu. Twoje wzmocnienia (Kula ognia, Bomba, Tęcza i Długi celownik) leżą pod planszą: dotknij jednego albo wciśnij 1–4, żeby je załadować.",
        "Na dalszych poziomach sufit opada o rząd co kilka strzałów (na poziomie trudnym od samego początku). Jeśli kulka przekroczy linię na dole albo skończą ci się strzały przed osiągnięciem celu, po prostu zagraj poziom jeszcze raz.",
      ],
      tips: [
        "Odcinaj, a nie tylko rozbijaj: rozbij te kilka kulek, na których wisi duże grono, a spadnie całe, i każda spadająca kulka daje więcej punktów niż rozbita.",
        "Zrzucaj grona nad środkiem: kulki spadają mniej więcej pod miejscem, w którym wisiały, a środkowa kieszeń jest warta 500.",
        "Podtrzymuj combo. Każdy kolejny strzał, który coś rozbija, podnosi mnożnik aż do podwójnych punktów, więc strzał, który nic nie rozbija, kosztuje więcej, niż myślisz.",
        "Korzystaj ze ścian. Strzał z odbicia pozwala trafić za przeszkody i w luki, do których nie dosięgniesz na wprost.",
        "Rozmrażaj lodowe kulki i uwalniaj te na łańcuchach, rozbijając coś tuż obok, zanim zaczniesz na nie liczyć.",
        "Zachowaj wzmocnienia na poziomy, które ich wymagają: Kula ognia przez środek poziomu z bossem jest warta dużo więcej niż na łatwej planszy.",
        "Każdy kolor ma swój symbol (serce, gwiazdka, liść, kropla, księżyc i kwiatek), więc kulki możesz dopasowywać też po kształcie. Utknąłeś? Dotknij Naucz mnie, a Hops pokaże ci najlepszy strzał.",
      ],
      faq: [
        ["Jak wygrać w Bubble Shooter?", "Osiągnij cel poziomu, zanim skończą ci się strzały i zanim jakakolwiek kulka przekroczy linię na dole. Oczyszczenie całej planszy zawsze daje wygraną, niezależnie od celu. Celuj w kulki, które podtrzymują duże grupy: wszystko, co pod nimi wisi, spada naraz."],
        ["Ile jest poziomów?", "Nie mają końca. Łatwy, średni i trudny to osobne wędrówki przez poziomy 1, 2, 3 i dalej, a postęp i gwiazdki zapisują się osobno dla każdego. Każdy poziom powstaje z kształtu (rzędy, serce, romb, łuk, kolumny, zygzak, lejek, pierścienie albo skrzydła) i jest taki sam dla wszystkich graczy. Trudność rośnie krok po kroku, a co 10. poziom to trudniejszy poziom z bossem."],
        ["Jak uwolnić lampiony?", "Lampiony siedzą uwięzione w kulkach, które nie pasują do żadnego koloru. Żeby uwolnić lampion, strąć jego kulkę: rozbij albo odetnij kulki, które łączą ją z sufitem, a odpadnie. Patrz na to, co trzyma lampion, a nie na sam lampion."],
        ["Co robią specjalne kulki?", "Bomba wysadza dwa pierścienie kulek wokół siebie, gdy twój strzał jej dotknie albo obok niej coś pęknie. Tęcza dołącza do dowolnej grupy kolorów. Gwiazda rozbija wszystkie kulki w kolorze, którym w nią trafisz. Lód nie pasuje do niczego, dopóki obok nie pęknie kulka i go nie rozmrozi. Kulka na łańcuchu trzyma się nawet wtedy, gdy wszystko wokół odpadnie, dopóki obok niej nie pęknie kulka."],
        ["Jak zdobyć wzmocnienia?", "Na start dostajesz kilka, a kolejne zdobywasz, grając, nigdy płacąc: za pierwsze ukończenie poziomu na 3 gwiazdki, za ukończenie co 5. poziomu i za wygranie wyzwania dnia. Kula ognia przepala się przez każdą kulkę na swojej drodze, odbijając się od ścian; Bomba wybucha tam, gdzie wyląduje; Tęcza rozbija każdą grupę kolorów, której dotknie; Długi celownik przez 4 strzały pokazuje pełną linię celowania i miejsce lądowania."],
        ["Jak działają gwiazdki?", "Wygrany poziom daje jedną gwiazdkę. Pasek gwiazdek u góry pokazuje, ile punktów trzeba na drugą i trzecią. Duże zrzuty, środkowa kieszeń, combo i strzały, które ci zostały (każdy daje premię), to sposób na trzy."],
        ["Czym się różni poziom łatwy, średni i trudny?", "Łatwy zaczyna się od mniejszej liczby kolorów, pokazuje pełną linię celowania i opuszcza sufit dopiero znacznie później. Średni i trudny zaczynają z większą liczbą kolorów i rzędów i mają krótszą linię celowania, a na trudnym sufit opada co kilka strzałów od pierwszego poziomu."],
        ["Czy w Bubble Shooter jest codzienny poziom?", "Tak. Wyzwanie dnia to jeden specjalny poziom dziennie, taki sam dla wszystkich graczy, z własnym rankingiem. Wygrana daje też wzmocnienia."],
        ["Czy Bubble Shooter jest darmowy?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie albo komputerze, bez pobierania, bez konta i bez żadnych zakupów."],
        ["Czy osoby z zaburzeniami widzenia barw mogą grać?", "Tak. Każdy kolor kulki ma też własny symbol, więc możesz dopasowywać kulki po kształcie."],
      ],
    },
    watersort: {
      intro:
        "Zagraj w Water Sort online za darmo: przelewaj kolorową wodę między szklanymi słoikami, aż w każdym zostanie jeden kolor. Spokojna łamigłówka z setkami poziomów, Łamigłówką dnia, dodatkowym słoikiem, gdy go potrzebujesz, i przyciskiem Naucz mnie, który pokazuje kolejne przelanie. Bez pobierania, stworzona z myślą o telefonach.",
      howTo: [
        "Dotknij słoika, żeby go podnieść, a potem drugiego, żeby przelać do niego wodę.",
        "Wodę można przelać tylko na ten sam kolor albo do pustego słoika. Wszystkie warstwy wierzchniego koloru przelewają się razem, o ile się zmieszczą.",
        "Każdy słoik mieści 4 warstwy. Słoik pełny jednego koloru dostaje złoty korek i jest gotowy.",
        "Rozdziel wszystkie kolory do osobnych słoików, żeby wygrać. Im mniej przelań, tym więcej gwiazdek: trzy dostaniesz, jeśli dorównasz najlepszemu wynikowi Hopsa (par).",
        "Łatwy ma 4–5 kolorów, Średni 7–8, a Trudny 10–12. Możesz cofnąć kilka przelań, a na poziomach Łatwym i Średnim dodać jeden pusty słoik na poziom. Łamigłówka dnia jest taka sama dla wszystkich.",
      ],
      tips: [
        "Staraj się jak najdłużej zachować przynajmniej jeden pusty słoik. To twoje najprzydatniejsze narzędzie, gdy trzeba wydobyć ukryty kolor.",
        "Kończ słoik, gdy tylko możesz: pełny słoik przestaje przeszkadzać i możesz skupić się na reszcie.",
        "Zanim przelejesz do pustego słoika, sprawdź, jaki kolor odsłonisz pod spodem, i upewnij się, że ma gdzie trafić.",
        "Nie rozdzielaj koloru na dwa słoiki, jeśli nie musisz. Zebranie go w jednym miejscu kosztuje później dodatkowe przelania.",
        "Utknąłeś? Dotknij Naucz mnie: Hops znajdzie drogę do wygranej i prostymi słowami wyjaśni kolejne przelanie.",
      ],
      faq: [
        ["Jak grać w Water Sort?", "Dotknij jednego słoika, potem drugiego, żeby przelać wodę z pierwszego do drugiego. Woda może trafić tylko na ten sam kolor albo do pustego słoika. Wygrywasz, gdy każdy kolor trafi do osobnego słoika."],
        ["Czy każdy poziom w Water Sort da się rozwiązać?", "Tak. Każdy poziom sprawdza solver, zanim w niego zagrasz, a zbyt łatwe poziomy są odrzucane. Par to liczba przelań w najlepszym rozwiązaniu solvera."],
        ["Co zrobić, gdy utknę w Water Sort?", "Cofnij kilka przelań, dodaj dodatkowy słoik na poziomach Łatwym i Średnim albo zacznij poziom od nowa. Naucz mnie zawsze pokaże przelanie, po którym nadal można wygrać, albo powie ci, że z tej pozycji nie ma już wygranej."],
        ["Czy Water Sort jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Czy osoby z zaburzeniami widzenia barw mogą grać w Water Sort?", "Tak. Każdy kolor ma też własny symbol (serce, gwiazdka, kropla, liść, księżyc i inne) na każdej warstwie, więc możesz sortować według kształtu."],
      ],
    },
    rivercrossing: {
      intro:
        "Zagraj w Przeprawę przez rzekę online za darmo: przewoź małą łódką lisy i kury na drugi brzeg tak, żeby nikt nie został zjedzony. Spokojna łamigłówka logiczna z siedmioma poziomami, od gospodarza z lisem po sześć par, z gwiazdkami za jak najmniejszą liczbę przepraw, Rzeką dnia i przyciskiem Naucz mnie, który pokazuje kolejną przeprawę. Bez pobierania, stworzona z myślą o telefonach.",
      howTo: [
        "Wszyscy zaczynają na brzegu startowym (na komputerze po lewej, na telefonie na dole). Dotknij zwierzaka, żeby wsadzić go do łódki, albo dotknij go jeszcze raz w łódce, żeby go wyjąć.",
        "Naciśnij Przepłyń rzekę. Łódka płynie na drugi brzeg, a zwierzęta wysiadają.",
        "Nigdy nie zostawiaj na brzegu więcej lisów niż kur, bo kury zostaną zjedzone. Hops cię ostrzeże, a ta przeprawa się nie liczy.",
        "Do łódki zmieści się tylko kilka zwierząt (poziom podaje ile) i nie popłynie bez nikogo na pokładzie. Na pierwszym poziomie wiosłuje gospodarz, więc łódka może płynąć pusta, a lis nie może zostać sam z kurą, ani kura ze zbożem.",
        "Przewieź wszystkich na bezpieczny brzeg po prawej. Im mniej przepraw, tym więcej gwiazdek: trzy dostaniesz za najlepszy możliwy wynik (par). Ukończ poziom z gwiazdką, żeby otworzyć następny.",
      ],
      tips: [
        "Po każdej przeprawie sprawdzaj oba brzegi, nie tylko łódkę: niebezpieczeństwo czeka na brzegu, który właśnie opuściłeś, i na tym, do którego dopłynąłeś.",
        "Przewożenie najpierw lisów często jest bezpieczne, bo na brzegu bez kur może stać dowolnie wiele lisów.",
        "Zabranie zwierzaka z powrotem to nie błąd. Prawie w każdym rozwiązaniu ktoś przynajmniej raz wraca, żeby oba brzegi były bezpieczne.",
        "Utknąłeś? Naciśnij Cofnij, żeby wycofać przeprawę, albo Naucz mnie: Hops załaduje do łódki kolejne zwierzęta z najkrótszego rozwiązania i powie, dlaczego.",
        "Poziom 4, Trzy i trzy, to klasyczna zagadka. Najlepszy możliwy wynik to 11 przepraw, a nasz poradnik pokazuje każdą z nich.",
      ],
      faq: [
        ["Jak grać w Przeprawę przez rzekę?", "Dotykaj zwierząt, żeby załadować łódkę, naciśnij Przepłyń rzekę i przewieź wszystkich na drugi brzeg. Jeśli na którymś brzegu będzie więcej lisów niż kur, kury zostaną zjedzone, więc dobrze wybieraj, kto płynie."],
        ["Czy Przeprawa przez rzekę to zagadka o misjonarzach i kanibalach?", "Tak. Poziom 4 to ta klasyczna zagadka, z kurami zamiast misjonarzy i lisami zamiast kanibali. Pozostałe poziomy to zagadka z lisem, kurą i zbożem oraz większe wersje z większymi łódkami."],
        ["Czy każdy poziom da się rozwiązać?", "Tak. Każdy poziom sprawdza solver, zanim w niego zagrasz, a par to liczba przepraw w jego najkrótszym rozwiązaniu. Naucz mnie zawsze pokaże przeprawę, po której nadal można wygrać, albo powie ci, że z tej pozycji nie ma wyjścia."],
        ["Jak działa Rzeka dnia?", "Codziennie jest jedna nowa rzeka, taka sama dla wszystkich graczy, z własnym rankingiem. Zmienia się o północy i nie powtarza się przez wiele tygodni."],
        ["Czy Przeprawa przez rzekę jest darmowa?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    snake: {
      intro:
        "Zagraj w grę Wąż online za darmo, prosto w przeglądarce. To klasyczny Wąż na miękkim ogrodowym trawniku: steruj wężem, zjadaj jabłka, jagody i złote gruszki i rośnij jak najdłużej, nie gryząc własnego ogona.",
      howTo: [
        "Przesuwaj palcem po planszy, używaj strzałek lub WASD albo dotykaj przycisków na ekranie, żeby skręcać.",
        "Jabłka i jagody dają 10 punktów i wydłużają węża o jeden segment. Złota gruszka to 50 punktów i aż trzy segmenty więcej.",
        "Jedz szybko jedno po drugim, żeby nabić mnożnik combo do ×5.",
        "Na poziomie łatwym i średnim wąż przechodzi przez krawędzie na drugą stronę. Na trudnym krawędzie są ścianami, a wąż jest najszybszy.",
        "Gra kończy się, gdy wąż ugryzie sam siebie (lub uderzy w ścianę na trudnym). Długość 10 liczy się jako wygrana.",
      ],
      tips: [
        "Gdy jesteś długi, trzymaj się przy brzegach planszy i zostaw wolny środek.",
        "Planuj skręt przed jedzeniem, a nie dopiero przy nim. Ostry zakręt przy dużej prędkości kończy większość podejść.",
        "Złote gruszki szybko znikają. Sięgaj po nie, gdy droga jest wolna, a nie przez ciasną lukę.",
      ],
      faq: [
        ["Czy mogę grać w Węża na telefonie?", "Tak. Przesuwaj palcem po planszy, żeby skręcać, albo używaj strzałek na ekranie."],
        ["Czy Wąż jest darmowy?", "Tak. Grasz za darmo w przeglądarce, bez pobierania. Twój rekord zapisuje się osobno dla każdej prędkości."],
        ["Czym różnią się poziomy prędkości?", "Łatwy jest wolny i ma przechodnie krawędzie, średni jest szybszy, a trudny najszybszy, z pełnymi ścianami i większą liczbą punktów."],
        ["Jak wygrać w Węża?", "Wąż nie ma ostatniego poziomu: grasz o najlepszy wynik, a długość 10 liczy się jako wygrana. Żeby zajść daleko, trzymaj się brzegów, gdy jesteś długi, i skręcaj przed jedzeniem, nie na nim."],
        ["Jak działa kombo?", "Zjedz następny kąsek tuż po poprzednim, a mnożnik rośnie do ×5. Jeśli zwlekasz za długo, wraca do ×1."],
      ],
    },
    tictactoe: {
      intro:
        "Zagraj w kółko i krzyżyk online za darmo, prosto w przeglądarce. Na miękkiej glinianej planszy zmierzysz się z żółwiem Hops na trzech poziomach albo podasz telefon i zagrasz ze znajomym na jednym ekranie. Możesz też zagrać online ze znajomym: wyślij link, a on dołączy z dowolnego telefonu lub komputera.",
      howTo: [
        "Ty jesteś białym kredowym krzyżykiem, a Hops gra żółtym kredowym kółkiem. Na zmianę stawiacie po jednym znaku na pustym polu.",
        "Ustaw trzy swoje znaki w jednej linii (poziomo, pionowo lub po przekątnej), żeby wygrać.",
        "Jeśli wszystkie dziewięć pól się zapełni i nie powstanie żadna trójka, jest remis.",
        "Wybierz poziom łatwy, średni lub trudny przeciwko Hopsowi albo tryb dla 2 graczy, żeby zagrać ze znajomym na jednym urządzeniu.",
      ],
      tips: [
        "Jeśli możesz, zajmij środek już pierwszym ruchem. Należy do czterech możliwych linii.",
        "Jeśli nie możesz zająć środka, weź róg, a nie bok.",
        "Zanim zaczniesz budować własną linię, zawsze sprawdź, czy Hops nie ma zaraz trzech w rzędzie.",
        "Zrób widelec: dwie linie, w których brakuje jeszcze jednego znaku. Hops zablokuje tylko jedną.",
        "Żeby zagrać ze znajomym online, otwórz zakładkę Online, wybierz Zagraj ze znajomym i wyślij link. Gra zaczyna się, gdy tylko znajomy go otworzy, a na każdy ruch macie 30 sekund. Szybka gra łączy cię z następną osobą, która szuka przeciwnika. Jeśli nikt się nie pojawi w 20 sekund, miejsce zajmie Hops.",
      ],
      faq: [
        ["Czy da się pokonać Hopsa na poziomie trudnym?", "Na trudnym Hops gra bezbłędnie, więc najlepszy możliwy wynik to remis. Na łatwym i średnim popełnia błędy, które możesz wykorzystać."],
        ["Czy mogę zagrać ze znajomym?", "Tak. Wybierz tryb dla 2 graczy i grajcie na zmianę na jednym telefonie lub komputerze."],
        ["Czy kółko i krzyżyk jest darmowe?", "Tak, grasz za darmo w przeglądarce, bez pobierania."],
        ["Czy mogę zagrać w kółko i krzyżyk online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link wiadomością lub na czacie. Znajomy go dotyka i gra zaczyna się na jego telefonie lub komputerze. Szybka gra znajdzie ci za to losowego przeciwnika, a twoje wygrane z ludźmi trafiają do rankingu online."],
        ["Czy do gry online potrzebne jest konto?", "Nie. Jest za darmo i nie trzeba się rejestrować: GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Nie ma otwartego czatu, tylko kilka miłych emotek. Konto możesz założyć później, żeby zachować postępy na innym urządzeniu."],
      ],
    },
    karuta: {
      intro:
        "Zagraj za darmo w karutę Hyakunin Isshu, japońską grę karcianą opartą na zbiorze 100 klasycznych wierszy. Lektor czyta wiersz, a ty ścigasz się z Hopsem, by pierwszy dotknąć karty z jego drugą połową. Z włączonym romaji zagrasz nawet bez znajomości japońskiego.",
      howTo: [
        "Każda strona rozkłada swoje karty (8, 12 lub 15 zależnie od poziomu). Karta pokazuje tylko drugą połowę wiersza, zapisaną kaną.",
        "Lektor czyta wiersz: najpierw pierwszą, potem drugą połowę. Niektóre wiersze należą do kart, których nie ma na stole: to martwe karty.",
        "Dotknij właściwej karty przed Hopsem. Jeśli leży po twojej stronie, schodzi ze stołu; jeśli zabierzesz ją ze strony Hopsa, wysyłasz mu jedną ze swoich.",
        "Dotknięcie złej karty, albo jakiejkolwiek przy martwej karcie, to błąd: Hops wysyła ci kartę, a tego wiersza nie możesz już zabrać.",
        "Wygrywa ten, kto pierwszy opróżni swoją stronę.",
      ],
      tips: [
        "Każdy wiersz jest rozstrzygnięty po pierwszych dźwiękach, czyli sylabach rozstrzygających (kimariji). Włącz opcję, by się ich uczyć.",
        "Siedem wierszy rozstrzyga już pierwszy dźwięk: mu, su, me, fu, sa, ho, se. Zacznij od nich.",
        "Na poziomie Łatwy możesz czekać na drugą połowę; na Trudnym Hops łapie zaraz po sylabach rozstrzygających.",
      ],
      faq: [
        ["Czym jest Hyakunin Isshu?", "Zbiorem 100 wierszy 100 poetów z XIII wieku. Gra karciana karuta jest w Japonii bardzo lubiana, zwłaszcza w Nowy Rok."],
        ["Czy muszę znać japoński?", "Nie. Włącz romaji, a lektor i karty pokażą wiersze alfabetem łacińskim."],
        ["Co to są martwe karty?", "Wiersze, których karty nie ma na stole. Też są czytane: nie dotykaj niczego, dopóki nie padnie wiersz, który widzisz."],
      ],
    },
    daifugo: {
      intro:
        "Zagraj za darmo w Prezydenta, grę karcianą znaną w Japonii jako Daifugō (大富豪). Pozbądź się kart przed innymi, przebijając każde zagranie, czyść stół ósemką i odwracaj kolejność rewolucją. Graj z trzema rywalami na poziomie Łatwy, Średni lub Trudny, przez 3 lub 5 rozdań.",
      howTo: [
        "53 karty rozdaje się czterem graczom: 52 i joker. Pierwsze rozdanie zaczyna ten, kto ma 3 karo.",
        "Wychodzący kładzie jedną kartę, grupę tej samej wartości (od 2 do 4) albo strit z 3+ kart w jednym kolorze. Kolejni muszą zagrać ten sam kształt wyżej albo spasować.",
        "3 to najniższa karta, 2 najwyższa; joker zastępuje każdą kartę. Gdy wszyscy inni spasują, stół się czyści i znów wychodzi ten, kto zagrał ostatni.",
        "Każde zagranie z ósemką od razu czyści stół. Czwórka uruchamia rewolucję: do następnej niskie karty biją wysokie.",
        "Kto skończy pierwszy, zostaje Prezydentem, potem Wiceprezydent, Biedak i Żebrak. W następnym rozdaniu Żebrak oddaje 2 najlepsze karty Prezydentowi i dostaje 2; Biedak i Wiceprezydent wymieniają się 1.",
      ],
      tips: [
        "Pozbywaj się wcześnie pojedynczych niskich kart, póki inni grają nisko.",
        "Trzymaj dwójkę lub jokera, by odzyskać stół, gdy go potrzebujesz.",
        "Licz zagrane jokery i dwójki: gdy ich zabraknie, twoje asy rządzą.",
      ],
      faq: [
        ["Czy Prezydent to Daifugō?", "Tak. Daifugō (大富豪) to nazwa japońska; gdzie indziej gra nazywa się Prezydent."],
        ["Co robi ósemka?", "Każde zagranie z ósemką od razu kończy kolejkę i znów wychodzisz ty."],
        ["Co to jest rewolucja?", "Zagranie czwórki odwraca kolejność: 3 staje się najsilniejszą kartą, a 2 najsłabszą, aż do kolejnej rewolucji."],
      ],
    },
    tarot: {
      intro:
        "Zagraj za darmo we francuskiego tarota, grę karcianą z francuskich kawiarni, a nie tarota do wróżenia. W 78 kart (cztery kolory z kawalerem, 21 atutów i Wymówka) jeden gracz bierze kontrakt i gra przeciw pozostałym, by zdobyć punkty, których żądają jego oudlery. We trzech, czterech lub pięciu z Hopsem albo online ze znajomymi.",
      howTo: [
        "Każdy dostaje tyle samo kart (24 we trzech, 18 we czterech, 15 w pięciu), a kilka leży zakrytych na środku: to pies.",
        "Po kolei licytujecie Małą, Gardę, Gardę bez albo Gardę przeciw, za każdym razem wyżej, albo pasujecie. Najwyższy gra sam przeciw reszcie (w pięciu woła króla i jego posiadacz gra z nim).",
        "Przy Małej lub Gardzie rozgrywający odkrywa psa, bierze go do ręki i odkłada tyle samo kart: bez królów i oudlerów.",
        "Trzeba dokładać do koloru. Bez niego musisz przebić atutem, w miarę możliwości wyżej; bez atutów zagraj dowolną kartę. Wymówkę można zagrać zawsze.",
        "Na końcu rozgrywający liczy punkty. Oudlery (atut 1, atut 21 i Wymówka) ustalają cel: 56 punktów bez żadnego, 51 z jednym, 41 z dwoma, 36 z trzema.",
      ],
      tips: [
        "Licytuj na atutach i oudlerach: około dziesięciu atutów z jednym lub dwoma oudlerami to dobra Garda we czterech.",
        "W obronie dokładaj punkty do lew, które bierze twoja strona.",
        "Chroń atutową jedynkę: jeśli trafi do drugiej strony, rozgrywający traci oudlera.",
      ],
      faq: [
        ["Czy to tarot do wróżenia?", "Nie. Francuski tarot to gra w lewy talią 78 kart; nikt tu nie wróży."],
        ["Jak liczy się punkty?", "Oudlery i króle po 4,5, damy 3,5, kawalerowie 2,5, walety 1,5, reszta po 0,5: razem 91. Rozdanie warte jest 25 plus różnica, razy kontrakt."],
        ["Co to jest garść?", "Mając dużo atutów, możesz je pokazać przy pierwszej karcie: 20, 30 lub 40 punktów dla strony, która wygra."],
        ["Jak gra się w pięciu?", "Każdy ma 15 kart, a pies 3. Rozgrywający woła króla, a jego posiadacz gra z nim w tajemnicy."],
      ],
    },
    koikoi: {
      intro:
        "Zagraj za darmo w Koi-Koi, klasyczną grę dla dwojga w hanafudę (japońskie karty kwiatowe). Łącz karty z tego samego miesiąca, zbieraj układy zwane yaku, a gdy ułożysz nowy, zdecyduj: zatrzymać się i zapisać punkty czy powiedzieć koi-koi i grać dalej po więcej. Graj z Hopsem na poziomie Łatwy, Średni lub Trudny przez 3, 6 albo 12 miesięcy.",
      howTo: [
        "48 kart pokazuje kwiaty 12 miesięcy, po cztery karty na miesiąc. Każdy dostaje 8 kart, a 8 leży odkrytych na stole.",
        "W swoim ruchu zagraj kartę. Jeśli na stole jest ten sam kwiat (miesiąc), bierzesz obie; jeśli pasują dwie, wybierasz jedną; jeśli pasują trzy, bierzesz wszystkie cztery. W przeciwnym razie karta zostaje na stole.",
        "Potem odkrywa się wierzchnią kartę talii, która robi to samo.",
        "Zebrane karty tworzą układy (yaku): Trzy światła, Koniczyna-jeleń-motyle, czerwone wstęgi z wierszem, niebieskie wstęgi, 5 zwierząt, 5 wstęg, 10 zwykłych i inne.",
        "Gdy ułożysz nowy układ, wybierasz: Stop, by zapisać punkty teraz, albo Koi-koi, by grać dalej. Jeśli po twoim koi-koi Hops zapunktuje pierwszy, nie dostajesz nic. Od 7 punktów liczy się podwójnie.",
      ],
      tips: [
        "Światła i czarka sake są warte najwięcej: bierz je, kiedy tylko możesz.",
        "Patrz na karty Hopsa: jeśli brakuje mu jednej karty do układu, weź ją albo nie zostawiaj jej na stole.",
        "Mów koi-koi wcześnie przy małym wyniku; zatrzymaj się, gdy Hops jest blisko układu albo kończą ci się karty.",
      ],
      faq: [
        ["Jak grać w Koi-Koi?", "Zagraj kartę, by wziąć ze stołu kartę z tego samego miesiąca, potem odkryj kartę z talii i zrób to samo. Zbieraj yaku, a po ułożeniu nowego zatrzymaj się albo powiedz koi-koi."],
        ["Co znaczy koi-koi?", "To mniej więcej „chodź, chodź”: grasz dalej, by zdobyć więcej. Jeśli rywal zapunktuje przed tobą, w tym miesiącu nie dostajesz nic."],
        ["Jakie yaku są najlepsze?", "Pięć świateł (10 pkt), Cztery światła (8), Cztery światła w deszczu (7), potem Trzy światła, Koniczyna-jeleń-motyle i wstęgi (po 5)."],
        ["Czy gra się na pieniądze?", "Nie. Tu w Koi-Koi gra się tylko o punkty z Hopsem. Niczego się nie stawia ani nie kupuje."],
      ],
    },
    gomoku: {
      intro:
        "Graj w gomoku za darmo online, japońską grę w pięć w rzędzie (五目並べ). Na zmianę stawiacie kamienie na planszy 15×15, a wygrywa ten, kto pierwszy ułoży pięć w linii. Zagraj z Hops na poziomie Łatwy, Średni lub Trudny, ze znajomym na tym samym urządzeniu albo online przez link.",
      howTo: [
        "Plansza ma 15 × 15 punktów. Jedna strona gra czarnymi, druga białymi, a czarne zaczynają.",
        "Na zmianę stawiacie po jednym kamieniu na dowolnym wolnym punkcie. Kamienie się nie ruszają i nie są zbijane.",
        "Wygrywa ten, kto pierwszy ułoży pięć kamieni bez przerwy: poziomo, pionowo lub po skosie. Tutaj sześć i więcej też wygrywa (zasady wolne).",
        "Jeśli plansza się zapełni bez piątki, jest remis.",
        "Na telefonie pierwsze dotknięcie pokazuje kamień, a drugie go stawia, więc omsknięty palec nie kosztuje cię partii. Myszką wystarczy jedno kliknięcie.",
      ],
      tips: [
        "Zacznij blisko środka: kamień tam może urosnąć do piątki w każdą stronę.",
        "Pilnuj otwartej trójki przeciwnika (trzy w rzędzie z wolnymi końcami). Od razu zamknij jeden koniec, bo zrobi się z niej otwarta czwórka nie do zatrzymania.",
        "Otwarta czwórka wygrywa: są dwa miejsca, by ją dokończyć, a zablokować można tylko jedno.",
        "Najsilniejszy atak to podwójna groźba, np. czwórka i otwarta trójka jednym kamieniem. Szukaj punktów, gdzie krzyżują się dwie twoje linie.",
        "Utknąłeś? Dotknij Naucz mnie: Hops pokaże dobry punkt i powie dlaczego, np. zablokować trójkę albo zrobić czwórkę.",
      ],
      faq: [
        ["Jak wygrać w gomoku?", "Ułóż pierwszy pięć kamieni w rzędzie bez przerwy: poziomo, pionowo lub po skosie. Tutaj sześć i więcej też wygrywa."],
        ["Kto zaczyna w gomoku?", "Zawsze zaczynają czarne. Z Hops kolory zmieniają się po każdej partii, więc pierwszy ruch macie na zmianę."],
        ["Co to jest otwarta trójka?", "Trzy twoje kamienie w rzędzie z wolnymi oboma końcami. Jeszcze jeden kamień daje otwartą czwórkę, której nie da się zablokować, więc trzeba od razu odpowiedzieć."],
        ["Czy gomoku to to samo co pięć w rzędzie?", "Tak. Gomoku po japońsku znaczy pięć kamieni w rzędzie. Nazywa się też gobang albo renju (renju dodaje zasady dla czarnych)."],
        ["Czy mogę grać w gomoku ze znajomym?", "Tak. Wybierz 2 graczy, by grać na jednym telefonie lub komputerze, albo Online, by wysłać znajomemu link."],
      ],
    },
    connect4: {
      intro:
        "Zagraj w Cztery w rzędzie online za darmo przeciwko żółwiowi Hops albo znajomemu. Wrzucaj krążki, blokuj rywala i jako pierwszy ułóż cztery w jednej linii. To klasyczna gra, którą wiele osób zna jako Connect 4. W Cztery w rzędzie możesz też zagrać online ze znajomym: wyślij link, a on dołączy z dowolnego telefonu albo komputera.",
      howTo: [
        "Kliknij kolumnę, żeby wrzucić krążek. Spadnie na najniższe wolne pole.",
        "Grasz czerwonymi krążkami, a Hops żółtymi. Ruchy wykonujecie na zmianę, po jednym krążku.",
        "Ułóż cztery swoje krążki w jednej linii: poziomo, pionowo albo po skosie, a wygrasz.",
        "Jeśli plansza się zapełni i nikt nie ułoży czterech w rzędzie, jest remis. Wybierz poziom Łatwy, Średni lub Trudny albo grę dla 2 osób na jednym urządzeniu.",
      ],
      tips: [
        "Zagraj wcześnie w środkową kolumnę: należy do największej liczby możliwych linii.",
        "Przed każdym ruchem sprawdź, czy Hops może wygrać w następnej kolejce, i zablokuj go.",
        "Szukaj zagrożeń leżących jedno nad drugim: jeśli potrzebujesz tej samej kolumny dwa razy, rywal może być zmuszony oddać ci drugie pole.",
        "Nie wrzucaj krążka bezpośrednio pod pole, którego potrzebuje rywal.",
        "Żeby zagrać ze znajomym online, otwórz zakładkę Online, wybierz Zagraj ze znajomym i wyślij link. Gra zaczyna się, gdy tylko znajomy go otworzy, a na każdy ruch macie 45 sekund. Szybki mecz łączy cię z następną osobą, która szuka gry. Jeśli nikt nie pojawi się w 20 sekund, jego miejsce zajmie Hops.",
      ],
      faq: [
        ["Jak silny jest Hops?", "Na poziomie Łatwym patrzy kilka ruchów w przód, na Średnim cztery, a na Trudnym sześć, co jest już prawdziwym wyzwaniem."],
        ["Czy mogę zagrać w Cztery w rzędzie we dwoje?", "Tak. Wybierz 2 graczy i przekazujcie sobie urządzenie po każdym ruchu."],
        ["Czy Cztery w rzędzie jest darmowe?", "Tak. Grasz za darmo w przeglądarce na telefonie lub komputerze, bez pobierania."],
        ["Czy mogę zagrać w Cztery w rzędzie online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link wiadomością albo na czacie. Znajomy go kliknie i gra ruszy na jego telefonie lub komputerze. Szybki mecz znajdzie ci za to losowego rywala, a twoje wygrane z ludźmi trafiają do rankingu online."],
        ["Czy do gry online potrzebuję konta?", "Nie. Jest za darmo i nie trzeba się nigdzie rejestrować: GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Nie ma otwartego czatu, tylko kilka sympatycznych emotek. Konto możesz założyć później, żeby zachować postępy na innym urządzeniu."],
      ],
    },
    towerdefense: {
      intro:
        "Zagraj za darmo w Tower Defense online w 3D. Szkielety wychodzą ze zrujnowanych bram i idą drogami wyspy z heksów aż do twojego zamku. Stawiaj łuczników, katapulty, magów i rycerzy na polach trawy przy drodze, ulepszaj ich za zdobyte złoto i broń zamku do ostatniej fali. Dwanaście ręcznie zrobionych map otwiera się jedna po drugiej, każda z własnymi rzekami, mostami, wzgórzami i lasami, na poziomie Łatwym, Normalnym lub Trudnym. Zachowaj życia, aby zdobyć trzy gwiazdki, albo brońcie mapy razem ze znajomym online.",
      howTo: [
        "Wybierz mapę i poziom. Łatwy daje 20 żyć i więcej złota, Normalny to klasyczna gra, a Trudny daje 10 żyć i twardsze fale.",
        "Dotknij pola trawy lub wzgórza przy drodze i wybierz wieżę: Łucznicy (szybkie strzały w jednego szkieleta), Katapulta (wolne kamienie w tłum), Mag (magia przez tarcze, spowalnia) albo Rycerze (wchodzą na drogę, zatrzymują szkielety i walczą).",
        "Naciśnij Zacznij pierwszą falę, gdy będziesz gotów. Każdy pokonany szkielet daje złoto; każdy, który dotrze do zamku, kosztuje życie, a Władca Kości aż pięć.",
        "Dotknij wieży, aby ulepszyć ją dwa razy albo sprzedać za 70% ceny. Następna fala przychodzi sama po krótkiej przerwie, możesz też wysłać ją wcześniej po dodatkowe złoto.",
        "Przetrwaj wszystkie fale, aby wygrać mapę. Strać najwyżej jedną dziesiątą żyć, aby zdobyć trzy gwiazdki; po wygranej otwiera się kolejna mapa.",
      ],
      tips: [
        "Buduj tam, gdzie droga skręca. Wieża po wewnętrznej stronie zakrętu widzi te same szkielety dwa razy dłużej.",
        "Mieszaj wieże. Tarczownicy dobrze znoszą strzały i kamienie, więc jeden czy dwóch magów opłaca się od pierwszej fali z nekromantami.",
        "Stawiaj rycerzy tuż przed najlepszymi strzelcami: każda sekunda, w której szkielet stoi i walczy, to sekunda ciosów twoich wież.",
        "Wzgórza dają wieżom 20% większy zasięg, a złoty pierścień z podpowiedzi Hopsa wskazuje pole obejmujące najwięcej drogi.",
        "Ulepszaj, zanim się rozproszysz. Łucznik na 3. poziomie zadaje więcej niż dwóch nowych i nie zajmuje miejsca przy drodze.",
      ],
      faq: [
        ["Czy ta gra Tower Defense jest darmowa?", "Tak. Działa w przeglądarce na telefonie, tablecie i komputerze, bez pobierania, rejestracji i zakupów."],
        ["Co robi każda wieża?", "Łucznicy szybko strzelają w jednego szkieleta, katapulta rzuca wolne kamienie, które trafiają wszystko w miejscu upadku, magia maga przechodzi przez tarcze i spowalnia, a rycerze zagradzają drogę i walczą. Magia zadaje nekromantom podwójne obrażenia."],
        ["Kim są nekromanci?", "To szkielety magowie w czerwonych kapeluszach, którzy co kilka sekund wskrzeszają pokonane szkielety obok siebie. Pokonaj ich najpierw, najlepiej wieżą maga."],
        ["Jak zdobyć trzy gwiazdki?", "Wygraj mapę, tracąc najwyżej jedną dziesiątą żyć: dwa na poziomie Łatwym lub Normalnym, jedno na Trudnym. Każda mapa zapisuje najlepsze gwiazdki dla każdego poziomu."],
        ["Czy mogę grać w Tower Defense ze znajomym?", "Tak. Wybierz Brońcie razem na karcie startowej i wyślij link. Budujecie na tej samej wyspie ze wspólnym złotem, a każde z was może wysłać następną falę."],
        ["Czy wszystkie mapy są takie same?", "Nie. Dwanaście map leży w trzech światach po cztery. Na Zielonych Łąkach wieże na wzgórzach sięgają o 20% dalej; na oblodzonych drogach Mroźnej Przełęczy szkielety idą o 8% szybciej, ale zaczynasz z większą ilością złota; na Jesiennych Wyżynach wieże na wzgórzach sięgają o 40% dalej, więc wysoki teren jest bardzo cenny."],
      ],
    },
    dirtflip: {
      intro:
        "Zagraj w Dirt Flip, darmową grę motocyklową w 3D. Jedź motocyklem crossowym po trasie z drewnianych ramp, dziur, skrzyń, pni i beczek, od startu do łuku mety. Przechylaj się do tyłu i do przodu, żeby lądować na obu kołach, rób salta w powietrzu, żeby odjąć czas, i zdobywaj do trzech gwiazdek na każdym z 20 poziomów w dwóch światach: Sosnowa Grań w porannym słońcu i Złota Godzina o zachodzie. Codziennie jest nowa trasa dnia i Wyzwanie, w którym ścigasz się ze znajomym na tym samym poziomie.",
      howTo: [
        "Trzymaj gaz, żeby jechać: koralowy przycisk GAS na telefonie, ↑ lub W na klawiaturze. Hamuj drugim przyciskiem, ↓ lub S.",
        "Przechylaj się do tyłu ← lub A, do przodu → lub D. W powietrzu obraca się cały motocykl; na ziemi przechyl się do tyłu z wciśniętym gazem, żeby jechać na tylnym kole i przeskakiwać kłody i skrzynie.",
        "Ląduj na obu kołach. Jeśli głowa albo plecy kierowcy w coś uderzą, to upadek i wracasz do ostatniej żółtej flagi.",
        "Każdy pełny obrót w powietrzu z czystym lądowaniem odejmuje 1,5 sekundy. Przejedź pod łukiem mety, żeby skończyć poziom.",
      ],
      tips: [
        "Nie puszczaj gazu na rampach: wolny wybicie kończy się w dziurze.",
        "Dopasuj kąt do rampy lądowania: przy rampie w dół opuść lekko przód.",
        "Rób salta tylko na dużych skokach: obrót potrzebuje prawie sekundy w powietrzu.",
        "Utknąłeś? Dotknij Hopsa: jego duch jedzie obok i pokazuje, kiedy się przechylać (przejazd liczy się jako trening).",
      ],
      faq: [
        ["Czy Dirt Flip jest darmowy?", "Tak. Działa w przeglądarce na telefonie, tablecie i komputerze, bez pobierania, rejestracji i zakupów."],
        ["Jak zrobić salto?", "Trzymaj przechył w powietrzu. Motocykl obraca się, dopóki trzymasz; puść tuż przed lądowaniem."],
        ["Co się dzieje po upadku?", "Po sekundzie wracasz do ostatniej flagi. Czas płynie dalej: upadek kosztuje czas, nigdy poziom."],
        ["Czy zagram na telefonie?", "Tak, poziomo: gaz i hamulec pod prawym kciukiem, przechyły pod lewym."],
        ["Czy mogę ścigać się ze znajomym?", "Tak. Wybierz Wyzwanie i wyślij link: jedziecie ten sam poziom w tej samej chwili, wygrywa pierwszy na mecie."],
      ],
    },
    goose: {
      intro:
        "Zagraj w grę w gęś za darmo online w 3D. Sześćdziesiąt trzy pola wiją się po wzgórzu wyspy aż do zamku. Rzucaj dwiema kostkami, idź drogą w górę i ścigaj się z Hopsem i jego przyjaciółmi do pola 63. Gęsi niosą cię dalej, a most, gospoda, studnia, labirynt, wieża i burza zmieniają drogę. Graj z 1-3 rywalami, w 2-4 osoby na jednym telefonie albo online przez link.",
      howTo: [
        "Naciśnij Rzuć kostkami. Kostki spadają na drogę, a pionek idzie o sumę oczek, pole po polu.",
        "Gęsi stoją przy polach 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 i 59: stań tam, a polecisz jeszcze raz o tę samą liczbę.",
        "Pole 6 to most na 12, pole 19 to gospoda (jedna kolejka przerwy), pole 31 to studnia: utkniesz, aż ktoś inny wpadnie, albo na trzy kolejki.",
        "Pole 42 to labirynt z powrotem na 30, pole 52 to wieża na dwie kolejki, pole 58 to burza z powrotem na 46.",
        "Staniesz na innym pionku? Wraca tam, skąd ruszyłeś. Kto dojdzie do 63 albo dalej, wygrywa.",
      ],
      tips: [
        "Nie ma tu decyzji: wszystko zależy od kostek, uczciwie dla wszystkich.",
        "Przy większej liczbie graczy studnia mniej straszy: gdy ktoś wpadnie, wychodzisz.",
        "Online: wybierz Online, Zagraj ze znajomym i wyślij link. Do czterech graczy.",
      ],
      faq: [
        ["Jakie są zasady gry w gęś?", "Rzuca się dwiema kostkami i idzie o sumę. Gęsi pozwalają lecieć dalej o tę samą liczbę; most, gospoda, studnia, labirynt, wieża i burza zmieniają drogę. Wygrywa ten, kto pierwszy dojdzie do 63."],
        ["Czy można grać online ze znajomymi?", "Tak: wybierz Online, Zagraj ze znajomym i wyślij link. Od 2 do 4 graczy."],
      ],
    },
    isolation: {
      intro:
        "Zagraj za darmo w Izolację online, grę planszową znaną w Turcji jako Abluka. Każda tura ma dwa kroki: przesuń pionek o jedno pole w jednym z ośmiu kierunków, a potem zablokuj puste pole do końca gry. Plansza kurczy się z każdą turą, a kto w swojej turze nie może się ruszyć, przegrywa. Graj z Hopsem na poziomie Łatwym, Normalnym lub Trudnym, we dwoje na jednym ekranie albo online przez link. Mecz może mieć jeden set albo trwać do dwóch lub trzech wygranych.",
      howTo: [
        "Plansza ma 7 × 7 białych płytek w kamiennej tacy. Twój słonecznikowożółty pionek zaczyna na środku dolnego rzędu, morski na środku górnego.",
        "W swojej turze dotknij jednej z ciemnych kropek, by przesunąć pionek o jedno pole: w poziomie, w pionie lub po skosie, na wolne pole bez drugiego pionka.",
        "Potem dotknij dowolnego pustego pola, by je zablokować. Płytka zapada się w ciemny dołek i nikt już tam nie stanie.",
        "Jeśli gracz, który ma ruch, nie ma wolnego pola obok pionka, jest otoczony i przegrywa seta. Wygraj dość setów, by zdobyć mecz.",
      ],
      tips: [
        "Na początku trzymaj się środka. Na otwartej przestrzeni masz do ośmiu wyjść, przy krawędzi pięć, w rogu tylko trzy.",
        "Blokuj tam, gdzie boli: najlepsze pole zwykle leży tuż obok drugiego pionka, takie, którego potrzebowałby do ucieczki.",
        "Licz wyjścia obu stron. Zanim się ruszysz, sprawdź, ile ich zostanie tobie, a ile rywalowi po twojej blokadzie.",
        "Uważaj na mury. Gdy dołki dzielą planszę na dwie części, zwykle wygrywa ten, kto zostanie w większej.",
      ],
      faq: [
        ["Co to jest Abluka?", "Abluka to turecka nazwa tej gry, przez lata sprzedawanej jako drewniana gra planszowa: dwa pionki na małej planszy, jeden krok i jedna blokada na turę, aż ktoś zostanie otoczony. Znana jest też jako Isolation."],
        ["Czy pionki ruszają się jak hetman?", "Nie. Tutaj każdy pionek przesuwa się dokładnie o jedno pole na turę w jednym z ośmiu kierunków, jak w Abluce."],
        ["Czy może być remis?", "Nie. Każda tura zabiera jedno pole, więc na końcu ktoś zawsze jest otoczony. Jeśli jeden ruch zamyka oba pionki, wygrywa ten, kto go wykonał."],
        ["Jak mocny jest Hops?", "Na Łatwym rusza się i blokuje bez planu, na Normalnym patrzy turę naprzód, na Trudnym liczy kilka tur. Naciśnij Naucz mnie, by zobaczyć jego najlepszy ruch; gra liczy się wtedy jako trening."],
        ["Czy mogę zagrać online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym, i wyślij link. Szybka gra znajdzie kogoś, kto akurat szuka. Twój pionek zawsze jest na dole twojego ekranu."],
      ],
    },
    reversi: {
      intro:
        "Zagraj w Reversi online za darmo z żółwiem Hops albo ze znajomym na jednym ekranie. Układaj czarne pionki tak, by otoczyć białe pionki Hopsa, przerzucaj je na swoją stronę i skończ partię z największą liczbą pionków na planszy. Poziomy Łatwy, Średni i Trudny oraz przycisk Naucz mnie, który pokazuje dobry ruch i tłumaczy, dlaczego jest dobry. W Reversi możesz też zagrać online ze znajomym: wyślij link, a on dołączy z dowolnego telefonu lub komputera.",
      howTo: [
        "Plansza to zielone sukno, 8×8 pól. Na początku w środku leżą cztery pionki, po dwa w każdym kolorze. Grasz czarnymi i zaczynasz pierwszy, Hops gra białymi.",
        "Stuknij jedną z kropek, żeby położyć pionek. Kropki pokazują wszystkie dozwolone ruchy: ruch musi zamknąć co najmniej jedną linię pionków Hopsa między nowym pionkiem a twoim już leżącym na planszy, w poziomie, w pionie lub po skosie.",
        "Każdy otoczony pionek zmienia się na twój kolor, we wszystkich kierunkach naraz. Jednym ruchem możesz przerzucić kilka linii.",
        "Jeśli nie masz żadnego dozwolonego ruchu, pasujesz i Hops gra jeszcze raz. Partia kończy się, gdy żadna ze stron nie może się ruszyć, zwykle przy pełnej planszy.",
        "Wygrywa ten, kto na końcu ma więcej pionków. Wybierz poziom Łatwy, Średni lub Trudny albo grę we dwoje na jednym urządzeniu i naciśnij Naucz mnie, gdy potrzebujesz podpowiedzi.",
      ],
      tips: [
        "Zajmuj rogi. Pionka w rogu nie da się już przerzucić, a do tego pomaga ci utrzymać sąsiednie brzegi.",
        "Unikaj pól tuż obok pustego rogu, zwłaszcza tego po przekątnej. Zagranie tam zwykle oddaje róg przeciwnikowi.",
        "Na początku nie przerzucaj jak największej liczby pionków. Mniej pionków często oznacza mniej ruchów dla przeciwnika, a partie przegrywa się, gdy kończą się dobre ruchy.",
        "Zanim zagrasz, policz odpowiedzi przeciwnika: ruch, który zostawia mu tylko jedną lub dwie opcje, zwykle jest mocny.",
        "Na brzegach graj ostrożnie. Bezpieczny pionek na brzegu to dobra sprawa, ale pionek, który można otoczyć z obu stron, to prezent dla przeciwnika.",
        "Żeby zagrać ze znajomym online, otwórz kartę Online, wybierz Zagraj ze znajomym i wyślij link. Gra zaczyna się, gdy tylko go otworzy, a na każdy ruch masz 45 sekund. Szybki mecz łączy cię z następną osobą, która szuka gry. Jeśli nikt nie pojawi się w 20 sekund, miejsce zajmuje Hops.",
      ],
      faq: [
        ["Jakie są zasady Reversi?", "Dwóch graczy na zmianę kładzie pionki na planszy 8×8, na której na początku leżą cztery pionki w środku. Każdy ruch musi zamknąć co najmniej jedną prostą linię pionków przeciwnika między nowym pionkiem a innym twoim, a otoczone pionki zmieniają się na twój kolor. Jeśli nie możesz się ruszyć, pasujesz. Gdy nikt nie może zagrać, wygrywa gracz z największą liczbą pionków."],
        ["Jak wygrać w Reversi?", "Zdobywaj rogi, omijaj pola obok pustych rogów i staraj się, żeby przeciwnikowi brakowało dobrych ruchów. Duża liczba pionków w środku partii znaczy znacznie mniej niż rogi i ostatnie dobre ruchy."],
        ["Czy Reversi to to samo co Othello?", "Othello to zastrzeżona marka tej samej gry. Zasady są tu standardowe: ta sama plansza 8×8, ten sam start z czterema pionkami i ta sama zasada przerzucania."],
        ["Co się dzieje, gdy w Reversi nie możesz się ruszyć?", "Pasujesz, a przeciwnik gra jeszcze raz. Jeśli żaden z graczy nie może się ruszyć, partia się kończy i liczy się pionki."],
        ["Jak mocny jest Hops?", "Na poziomie Łatwym popełnia mnóstwo błędów i często oddaje rogi, na Średnim patrzy dwa ruchy do przodu, a na Trudnym pięć ruchów do przodu i ostatnie dziesięć pól gra bezbłędnie."],
        ["Czy Reversi jest darmowe?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Czy mogę zagrać w Reversi online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link w wiadomości lub na czacie. Znajomy go stuka i gra zaczyna się na jego telefonie lub komputerze. Szybki mecz znajdzie ci za to losowego przeciwnika, a twoje wygrane z ludźmi trafiają do rankingu Online."],
        ["Czy do gry online potrzebne jest konto?", "Nie. Jest za darmo i nie trzeba się nigdzie rejestrować: GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Nie ma otwartego czatu, tylko kilka przyjaznych emotek. Konto możesz założyć później, żeby zachować postępy na innym urządzeniu."],
      ],
    },
    chess: {
      intro:
        "Zagraj w szachy online za darmo z Hopsem na trzech poziomach trudności albo ze znajomym na jednym ekranie. Pełne zasady, w tym roszada, bicie w przelocie i promocja piona. W szachy online możesz też zagrać ze znajomym: wyślij link, a on dołączy z dowolnego telefonu lub komputera.",
      howTo: [
        "Grasz białymi i zaczynasz pierwszy. Stuknij bierkę, żeby zobaczyć jej legalne ruchy, a potem podświetlone pole. Możesz też po prostu przeciągnąć bierkę.",
        "Każda bierka porusza się inaczej: pion do przodu, skoczek na literę L, goniec po skosie, wieża po liniach prostych, hetman w dowolnym kierunku, a król o jedno pole.",
        "Wygrywasz, gdy dasz szach królowi przeciwnika i nie będzie miał jak go uniknąć (szach-mat).",
        "Partia kończy się remisem przy pacie, trzykrotnym powtórzeniu pozycji, regule 50 ruchów albo gdy brakuje materiału do mata.",
        "Gdy pion dojdzie na drugi koniec planszy, wybierz bierkę, w którą się zmieni. Cofanie ruchu jest dostępne na poziomach Łatwy i Średni.",
      ],
      tips: [
        "Kontroluj centrum pionami i szybko wyprowadzaj skoczki oraz gońce.",
        "Zrób roszadę w pierwszych dziesięciu ruchach, żeby ochronić króla.",
        "Przed każdym ruchem zastanów się, co zagraża ci po ostatnim ruchu przeciwnika.",
        "W debiucie nie ruszaj dwa razy tą samą bierką bez dobrego powodu.",
        "Po partii stuknij Analiza partii: Hops oceni każdy ruch od najlepszego do błędu, pokaże skuteczność obu stron i narysuje lepszy ruch jako strzałkę.",
        "Żeby zagrać ze znajomym online, otwórz kartę Online, wybierz Zagraj ze znajomym i wyślij link. Gra zaczyna się, gdy tylko go otworzy. Przed wysłaniem wybierasz zegar: 1, 3 + 2, 5, 10, 10 + 5 lub 30 minut, a znajomy zobaczy go przed pierwszym ruchem. Kolory zmieniają się co partię, a szybka gra to 10 minut plus 5 sekund na ruch. Możesz zaproponować remis albo się poddać. Szybka gra łączy cię z następną osobą, która szuka przeciwnika. Jeśli nikt nie pojawi się w 20 sekund, miejsce zajmie Hops.",
      ],
      faq: [
        ["Czy mogę zagrać w szachy z komputerem?", "Tak. Hops gra na poziomach Łatwy, Średni i Trudny. Na poziomie Trudny szuka ruchów głębiej i nie pozwala cofać ruchów."],
        ["Czy dwie osoby mogą grać na jednym urządzeniu?", "Tak. Wybierz 2 graczy, a plansza będzie wspólna na jednym ekranie. Przed pierwszym ruchem stuknij przycisk zegara, żeby dodać zegar (3 + 2, 5 lub 10 minut)."],
        ["Czy te szachy są darmowe?", "Tak. Grasz za darmo w przeglądarce, bez pobierania i bez konta."],
        ["Czy mogę zagrać w szachy online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link w wiadomości albo na czacie. Znajomy go stuka i gra zaczyna się na jego telefonie lub komputerze. Szybka gra znajdzie ci za to losowego przeciwnika, a twoje wygrane z ludźmi trafią do rankingu Online."],
        ["Czy do gry online potrzebuję konta?", "Nie. To nic nie kosztuje i nie musisz się nigdzie rejestrować: GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Nie ma otwartego czatu, tylko kilka miłych emotek. Konto możesz założyć później, żeby zachować postępy na innym urządzeniu."],
      ],
    },
    checkers: {
      intro:
        "Zagraj w warcaby online za darmo z żółwiem Hopsem na trzech poziomach trudności albo ze znajomym na jednym ekranie. To klasyczne warcaby angielskie 8×8 z przymusowym biciem, biciem wielokrotnym i damkami, stworzone z myślą o telefonach. Możesz też zagrać w warcaby online ze znajomym: wyślij link, a on dołączy z dowolnego telefonu lub komputera.",
      howTo: [
        "Grasz czarnymi pionkami na dole i zaczynasz pierwszy, a Hops gra kremowymi. Pionki stoją tylko na ciemnoczerwonych polach.",
        "Stuknij pionek, a potem jedno z podświetlonych pól albo po prostu go przeciągnij. Zwykły pionek rusza się o jedno pole po skosie do przodu.",
        "Przeskocz po skosie przez pionek przeciwnika na puste pole za nim, żeby go zbić. Jeśli możesz bić, musisz, i bijesz dalej, dopóki się da. Pionki, które muszą bić, mają pomarańczową przerywaną obwódkę.",
        "Gdy dojdziesz do ostatniego rzędu, pionek zostaje damką. Damka porusza się i bije po skosie do przodu i do tyłu, ale o jedno pole.",
        "Wygrywasz, gdy zbijesz wszystkie pionki Hopsa albo zostawisz go bez legalnego ruchu. Remis jest po 40 ruchach każdego gracza bez bicia albo po trzykrotnym powtórzeniu tej samej pozycji.",
      ],
      tips: [
        "Jak najdłużej trzymaj pionki w ostatnim rzędzie: dopóki te pola są strzeżone, Hops nie zrobi damki.",
        "Pionków przy bocznych krawędziach nie da się zbić, więc to bezpieczne punkty oparcia.",
        "Zanim ruszysz, sprawdź, czy po ruchu przed twoim pionkiem po skosie nie stanie pionek przeciwnika z wolnym polem za nim.",
        "Wykorzystaj przymus bicia: poświęć jeden pionek, żeby Hops musiał bić, a potem odpowiedz podwójnym biciem.",
        "Gdy prowadzisz, wymieniaj pionki jeden za jeden. Im mniej pionków na planszy, tym więcej znaczy twoja przewaga.",
        "Utknąłeś? Naciśnij „Naucz mnie”, a Hops podświetli dobry ruch i wyjaśni, dlaczego jest dobry.",
        "Żeby zagrać ze znajomym online, otwórz zakładkę Online, wybierz „Zagraj ze znajomym” i wyślij link. Gra zacznie się, gdy tylko go otworzy, a na każdy ruch macie 45 sekund. „Szybki mecz” łączy cię z następną osobą, która szuka gry. Jeśli nikt nie pojawi się w 20 sekund, jego miejsce zajmie Hops.",
      ],
      faq: [
        ["Jakie są zasady gry w warcaby?", "Każdy gracz zaczyna z 12 pionkami na ciemnych polach planszy 8×8. Pionki ruszają się o jedno pole po skosie do przodu, a biją, przeskakując przez pionek przeciwnika. Bicie jest obowiązkowe, można bić wielokrotnie, a pionek, który dojdzie do ostatniego rzędu, zostaje damką i może ruszać się także do tyłu. Wygrywasz, gdy przeciwnik nie ma już pionków albo nie może wykonać ruchu."],
        ["Czy w warcabach trzeba bić?", "Tak. W warcabach angielskich, jeśli możesz bić, musisz. Gdy do wyboru jest kilka bić, wybierasz, które wykonasz, ale musisz dokończyć całą serię skoków."],
        ["Czy zwykły pionek może bić do tyłu?", "Nie. W klasycznych zasadach 8×8, w które tu grasz, pionki ruszają się i biją tylko do przodu. Do tyłu mogą ruszać się i bić wyłącznie damki. To różnica w porównaniu z warcabami polskimi (10×10), w których pionki biją też do tyłu, a damka lata po całej przekątnej."],
        ["Jak wygrać w warcaby?", "Zbij wszystkie pionki przeciwnika albo zablokuj je tak, żeby nie mógł się ruszyć. Trzymaj pionki w ostatnim rzędzie, nie zostawiaj luk, które pozwalają na podwójne bicie, i jak najwcześniej zdobywaj damki."],
        ["Czy mogę zagrać w warcaby z komputerem?", "Tak. Hops gra na poziomach: łatwym, średnim i trudnym. Łatwy świetnie nadaje się do nauki, a na trudnym Hops myśli wiele ruchów do przodu."],
        ["Czy dwie osoby mogą grać na jednym urządzeniu?", "Tak. Wybierz „2 graczy” i grajcie na zmianę na tym samym telefonie, tablecie lub komputerze."],
        ["Czy ta gra w warcaby jest darmowa?", "Tak. Jest darmowa w przeglądarce, bez pobierania i bez konta."],
        ["Czy mogę zagrać w warcaby online ze znajomym?", "Tak. Wybierz Online, potem „Zagraj ze znajomym” i wyślij link wiadomością lub na czacie. Znajomy go stuka i gra zaczyna się na jego telefonie lub komputerze. „Szybki mecz” znajdzie ci losowego przeciwnika, a twoje wygrane z ludźmi trafiają do rankingu online."],
        ["Czy do gry online potrzebuję konta?", "Nie. Jest darmowa i nie trzeba się nigdzie rejestrować: GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Nie ma otwartego czatu, tylko kilka miłych emotek. Konto możesz założyć później, żeby zachować postępy na innym urządzeniu."],
      ],
    },
    jigsaw: {
      intro:
        "Zagraj w puzzle online za darmo: prawdziwe elementy z wypustkami i wcięciami, wycięte z 16 szczegółowych ilustracji: lisy, pandy, maskonury, rafa koralowa, portowe miasteczko i nie tylko. Przeciągaj elementy na planszę, słuchaj, jak wskakują na miejsce, i wybierz od 12 do 63 elementów. Bez pobierania, stworzone z myślą o telefonach.",
      howTo: [
        "Wybierz tryb: Łatwy ma 12 elementów, Średni 35, a Trudny 63. Łamigłówka dnia to ten sam obrazek i to samo cięcie dla wszystkich.",
        "Luźne elementy czekają w tacce pod planszą (na dużym ekranie obok niej). Przesuń tackę w bok, żeby zobaczyć więcej.",
        "Przeciągnij element na planszę. Gdy jest blisko swojego miejsca, wskakuje na nie i już tam zostaje.",
        "Dwa luźne elementy, które do siebie pasują, łączą się, gdy upuścisz jeden obok drugiego, i dalej poruszają się razem.",
        "Utknąłeś? Duch pokazuje na planszy blady obraz całości, Brzegi tylko elementy z prostym bokiem, a Naucz mnie podświetla element i jego miejsce.",
      ],
      tips: [
        "Zacznij od czterech rogów, potem ułóż resztę ramki: elementy z prostym bokiem zawsze idą na brzeg.",
        "Sortuj według kolorów. Niebo ląduje u góry, woda i trawa bliżej dołu.",
        "Rozbudowuj to, co już leży na planszy: elementy obok gotowego fragmentu najłatwiej wypatrzyć.",
        "Patrz też na kształt. Element z wypustkami po obu stronach pasuje między dwa elementy z wcięciami.",
        "Łącz małe grupki luźnych elementów poza planszą, a potem połóż całą grupę na miejscu.",
      ],
      faq: [
        ["Czy puzzle online są darmowe?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Ile jest elementów?", "Łatwy ma 12 elementów, Średni 35, Trudny 63, a Łamigłówka dnia 30."],
        ["Czy mogę wybrać obrazek?", "Tak. W trybach Łatwy, Średni i Trudny stuknij Obrazek i wybierz dowolną z 16 scen. W Łamigłówce dnia obrazek wybierany jest za ciebie."],
        ["Co to jest obrazek-duch?", "Blada kopia gotowego obrazka na planszy, dzięki której widzisz, gdzie pasuje każdy element. W trybie Łatwym jest włączona, w Średnim i w Łamigłówce dnia możesz ją włączyć, a w Trudnym jej nie ma."],
        ["Czy są codzienne puzzle?", "Tak. Każdego dnia czeka nowa Łamigłówka dnia: ten sam obrazek i to samo cięcie dla wszystkich graczy, z własnym rankingiem."],
        ["Jak układać puzzle na telefonie?", "Plansza mieści się na ekranie, a elementy czekają w tacce pod nią. Przesuwaj tackę w bok, żeby je przeglądać, i przeciągaj element w górę na planszę."],
      ],
    },
    ludo: {
      intro:
        "Zagraj w chińczyka online za darmo z żółwiem Hopsem i jego znajomymi albo podaj telefon dalej i grajcie w 2 do 4 osób. Rzucaj kostką, prowadź cztery pionki dookoła planszy i dotrzyj z nimi do mety jako pierwszy. W chińczyka możesz też zagrać online ze znajomymi, w 2 do 4 osób: wyślij link, a oni dołączą z dowolnego telefonu lub komputera.",
      howTo: [
        "Wybierz Łatwy, Średni lub Trudny, żeby grać z 1 do 3 botami, albo Znajomi, żeby grać w 2 do 4 osób na jednym urządzeniu. Ustaw liczbę graczy i naciśnij Start.",
        "Dotknij kostki, żeby rzucić. Żeby wyprowadzić pionek z domku na pole startowe, potrzebujesz szóstki.",
        "Dotknij świecącego pionka, żeby przesunąć go o tyle pól, ile wyrzucisz. Gdy jest tylko jeden możliwy ruch, pionek rusza sam.",
        "Szóstka daje ci dodatkowy rzut, ale trzy szóstki z rzędu oznaczają utratę kolejki. Jeśli staniesz na pionku rywala, wraca on do domku. Pola z gwiazdką i pola startowe są bezpieczne.",
        "Okrąż planszę raz, a potem wejdź na swoją kolorową ścieżkę do mety. Do mety musisz dojść dokładnym rzutem. Wygrywa ten, kto pierwszy doprowadzi wszystkie cztery pionki do mety.",
      ],
      tips: [
        "Wyprowadzaj nowy pionek szóstką już na początku: im więcej pionków na planszy, tym więcej możliwości przy każdym rzucie.",
        "Nie zatrzymuj się od jednego do sześciu pól przed rywalem. Właśnie tam może na ciebie wskoczyć. Gwiazdki i pola startowe są bezpieczne.",
        "Zbicie pionka, który przeszedł długą drogę, boli rywala najbardziej.",
        "Pionka na ścieżce do mety nikt nie ruszy, więc spiesz się z tymi zagrożonymi, a bezpieczne zostaw na później.",
        "Włącz Naucz mnie, a Hops będzie co turę wskazywał dobry ruch i tłumaczył, dlaczego jest dobry.",
        "Żeby zagrać ze znajomym online, otwórz zakładkę Online, wybierz Zagraj ze znajomym i ustaw 2, 3 lub 4 graczy, a potem wyślij link. Gdy znajomy dołączy, możesz nacisnąć „Zacznij teraz z Hopsem”, a Hops zajmie wolne miejsca. Szybka gra łączy cię z kolejną osobą, która szuka partii, a jeśli nikt się nie pojawi w 20 sekund, miejsce zajmuje Hops. Na każdy ruch masz 20 sekund.",
      ],
      faq: [
        ["Jak wyprowadzić pionek w chińczyka?", "Musisz wyrzucić szóstkę. Pionek wskakuje na twoje pole startowe, a że wypadła szóstka, rzucasz jeszcze raz."],
        ["Co się stanie, jeśli wyrzucę trzy szóstki z rzędu?", "Twoja kolejka kończy się od razu, a trzecia szóstka nie jest zagrana. Rzuca następny gracz."],
        ["Czy można zbić pionek stojący na gwiazdce?", "Nie. Gwiazdki i kolorowe pola startowe są bezpieczne: stojące tam pionki nie wracają do domku, a pionki różnych kolorów mogą na nich stać razem."],
        ["Czy do wejścia na metę trzeba wyrzucić dokładną liczbę?", "Tak. Pionek wejdzie do trójkąta mety tylko dokładnym rzutem. Jeśli wypadnie za dużo, ruszysz innym pionkiem."],
        ["Ile osób może grać w chińczyka?", "Od dwóch do czterech. Możesz grać z 1, 2 lub 3 botami (Hops, kaczka Pip i ślimak Shelly) albo wybrać Znajomi i podawać urządzenie dalej w 2 do 4 osób."],
        ["Jak mądre są boty?", "Łatwy rusza się prawie losowo, Średni gra rozsądnie, choć czasem się potknie, a Trudny zawsze szuka zbić, bezpiecznych pól i najkrótszej drogi do mety."],
        ["Czy chińczyk jest darmowy?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta. Jeśli wyjdziesz w trakcie, gra się zapisze."],
        ["Czy mogę zagrać w chińczyka online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link w wiadomości lub na czacie. Znajomy go dotknie i gra ruszy na jego telefonie lub komputerze. Przy jednym stole zmieści się do czterech osób. Szybka gra znajdzie ci losowego przeciwnika, a twoje wygrane z ludźmi trafiają do rankingu Online."],
        ["Czy do gry online potrzebuję konta?", "Nie. Gra jest darmowa i nie musisz się nigdzie rejestrować: GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Nie ma otwartego czatu, tylko kilka przyjaznych emotek. Konto możesz założyć później, żeby mieć postępy na innym urządzeniu."],
      ],
    },
    dominoes: {
      intro:
        "Zagraj w domino online za darmo z żółwiem Hops. Klasyczne domino z dobieraniem, zestaw do dubletu szóstek: dokładaj kamienie do końców rzędu, pozbądź się wszystkich jako pierwszy i zdobądź 100 punktów. Do wyboru poziomy Łatwy, Średni i Trudny. Wolisz bez dobierania? Przełącz się na domino w wersji Block. Gra jest dopasowana do telefonu i nie wymaga pobierania. W domino online możesz też zagrać ze znajomym: wyślij link, a on dołączy z dowolnego telefonu lub komputera.",
      howTo: [
        "Ty i Hops dostajecie po 7 kamieni z zestawu 28 kamieni (do dubletu szóstek). Reszta leży zakryta na stosie.",
        "Zaczyna ten, kto ma najwyższy dublet (6-6, potem 5-5…). Jeśli nikt nie ma dubletu, zaczyna najcięższy kamień.",
        "W swojej turze połóż kamień, którego liczba pasuje do jednego z dwóch otwartych końców rzędu. Kamienie, które możesz zagrać, podnoszą się: stuknij w taki kamień albo przeciągnij go na koniec rzędu. Jeśli pasuje do obu końców, stuknij ten, który chcesz.",
        "Nie masz pasującego kamienia? Stuknij stos i dobieraj, aż trafisz na pasujący. Gdy stos jest pusty, pasujesz. W zasadach Block nie ma dobierania: po prostu pasujesz.",
        "Pozbądź się wszystkich kamieni, żeby wygrać rundę i zdobyć oczka, które zostały w ręce Hopsa. Jeśli nikt nie może zagrać, gra jest zablokowana i wygrywa lżejsza ręka. Mecz wygrywa ten, kto pierwszy zdobędzie 100 punktów (50 na poziomie Łatwy).",
      ],
      tips: [
        "Pozbywaj się ciężkich kamieni, takich jak 6-6 i 6-5, jak najwcześniej. Jeśli Hops skończy pierwszy, wszystkie oczka z twojej ręki liczą się dla niego.",
        "Dublety też zagrywaj wcześnie: dublet pasuje tylko do jednej liczby, więc najłatwiej się zablokuje.",
        "Trzymaj w ręce różne liczby, żeby móc odpowiedzieć na każdy koniec, który zostawi Hops.",
        "Masz kilka kamieni z tą samą liczbą? Zrób z niej otwarty koniec: będziesz mógł ją dokładać raz za razem.",
        "Zwróć uwagę, kiedy Hops dobiera albo pasuje: w tym momencie nie ma żadnej z liczb na końcach. Zostaw te liczby otwarte, a znów będzie musiał dobierać.",
        "Utknąłeś? Naciśnij Naucz mnie: Hops podświetli dobry kamień i wyjaśni, dlaczego.",
        "Żeby zagrać ze znajomym online, otwórz zakładkę Online, wybierz Zagraj ze znajomym i wyślij link. Gra zaczyna się, gdy tylko znajomy go otworzy, a na każdy ruch macie 45 sekund. Szybka gra łączy cię z następną osobą, która szuka rywala. Jeśli nikt nie pojawi się w ciągu 20 sekund, miejsce zajmuje Hops.",
      ],
      faq: [
        ["Jak grać w domino?", "Każdy gracz dobiera 7 kamieni. Zaczyna ten z najwyższym dubletem, a potem gracze na zmianę dokładają kamień, którego liczba pasuje do otwartego końca rzędu. Jeśli nie możesz zagrać, dobierasz ze stosu (albo pasujesz, gdy jest pusty). Kto pierwszy zagra wszystkie kamienie, wygrywa rundę i zdobywa oczka, które zostały w ręce przeciwnika."],
        ["Jak liczy się punkty w domino?", "W tej klasycznej wersji z dobieraniem zwycięzca rundy dostaje sumę oczek, które zostały w ręce drugiego gracza. Jeśli gra jest zablokowana, wygrywa gracz z mniejszą liczbą oczek i dostaje punkty za oczka z drugiej ręki. Mecz toczy się do 100 punktów, a na poziomie Łatwy do 50."],
        ["Co się dzieje, gdy nikt nie może zagrać?", "Gra jest zablokowana. Liczy się oczka w obu rękach, a rundę wygrywa gracz z niższą sumą. Jeśli sumy są równe, nikt nie dostaje punktów."],
        ["Czym różni się domino z dobieraniem od domina Block?", "W domino z dobieraniem, gdy nie możesz zagrać, bierzesz kamienie ze stosu. W domino Block nie ma stosu, więc po prostu pasujesz. Przez to ważniejsze jest blokowanie przeciwnika."],
        ["Ile kamieni ma zestaw domina do dubletu szóstek?", "28 kamieni: każda para liczb od 0 do 6 występuje dokładnie raz, razem z siedmioma dubletami od 0-0 do 6-6. W całym zestawie jest 168 oczek."],
        ["Jaka jest najlepsza strategia w domino?", "Pozbywaj się wcześnie ciężkich kamieni i dubletów, trzymaj w ręce mieszankę liczb, graj w stronę liczb, których masz najwięcej, i pamiętaj, na które liczby przeciwnik nie mógł zagrać."],
        ["Czy to domino jest darmowe?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Czy mogę zagrać w domino online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link wiadomością albo na czacie. Znajomy go stuka i gra zaczyna się na jego telefonie lub komputerze. Szybka gra znajdzie ci losowego rywala, a twoje wygrane z ludźmi trafią do rankingu Online."],
        ["Czy do gry online potrzebuję konta?", "Nie. Jest za darmo i nie trzeba się nigdzie rejestrować: GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Nie ma otwartego czatu, tylko kilka miłych emotek. Konto możesz założyć później, żeby zachować postępy na innym urządzeniu."],
      ],
    },
    spacerocks: {
      intro:
        "Zagraj w Asteroidy online za darmo: poprowadź neonowy statek kosmiczny przez rozgwieżdżone niebo głębokiego kosmosu i rozbij kosmiczne skały, zanim w ciebie uderzą. Duże skały rozpadają się na średnie, średnie na małe, a do tego wpadają talerze, które strzelają do ciebie. Graj na telefonie lub komputerze, podejmij Codzienną falę albo zmierz się ze znajomym online.",
      howTo: [
        "Skręcaj strzałkami w lewo i w prawo (albo A i D), leć strzałką w górę (albo W), a strzelaj spacją. Na telefonie wybierz Celuj (dotknij nieba tam, gdzie chcesz strzelić, a twój statek sam się obróci i wystrzeli) albo Pad (przyciski skrętu i lotu po lewej, Strzał po prawej).",
        "Statek dryfuje dalej, gdy puścisz Leć, tak jak w kosmosie. Żeby zwolnić, obróć się i leć w przeciwną stronę.",
        "Plansza się zapętla: wylecisz jedną krawędzią, wrócisz drugą. Skały i pociski robią to samo.",
        "Duża skała daje 20 punktów i rozpada się na dwie, średnia 50, mała 100. Duży talerz to 200 punktów, a mały 1000.",
        "Rozbij wszystkie skały, żeby skończyć falę. Kolejna ma ich więcej i są szybsze. Dodatkowy statek dostajesz co 10 000 punktów (na poziomie Łatwy co 5000). Gdy trafią twój ostatni statek, gra się kończy.",
      ],
      tips: [
        "Trzymaj się blisko środka i pozwól skałom do siebie lecieć. Najwięcej statków ginie, gdy ktoś pędzi prosto w tłum.",
        "Rozbijaj duże skały po jednej. Jeśli zniszczysz wszystko naraz, niebo wypełni się szybkimi odłamkami.",
        "Strzelaj do talerzy od razu, gdy się pojawią. Odpowiadają ogniem, a mały celuje prosto w ciebie.",
        "Twoje pociski też przelatują przez krawędzie, więc możesz trafić skałę po drugiej stronie nieba.",
        "Utknąłeś? Włącz Naucz mnie: Hops zakreśla skałę, na którą warto uważać, i rysuje kropkowaną linię tam, gdzie powinien trafić twój strzał. Gry z podpowiedziami to trening i nie zapisują rekordu.",
        "Żeby ścigać się ze znajomym online, otwórz zakładkę Wyścig. Oboje dostajecie te same skały na 3 minuty, a wygrywa lepszy wynik.",
      ],
      faq: [
        ["Jak grać w Asteroidy na telefonie?", "Pod niebem wybierz Celuj albo Pad. W trybie Celuj dotknij miejsca, w które chcesz strzelić, a statek sam się obróci i wystrzeli. Żeby lecieć, przytrzymaj Leć. W trybie Pad masz przyciski skrętu i lotu po lewej oraz przycisk Strzał po prawej."],
        ["Czy Asteroidy są darmowe?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Czy to oryginalna gra z automatów?", "Nie. Asteroidy to własna gra GameLake w stylu automatowego klasyka z 1979 roku. Zasady są podobne: bezwładność, zapętlona plansza, rozpadające się skały, talerze i dodatkowe statki."],
        ["Ile punktów daje każda skała?", "Duża 20, średnia 50, mała 100. Talerze dają 200 (duży) lub 1000 (mały)."],
        ["Czym różnią się poziomy Łatwy, Średni i Trudny?", "Na poziomie Łatwy masz 5 statków, wolniejsze skały, łagodne talerze i mniejszy obszar trafienia. Średni gra się jak automat. Na poziomie Trudny od fali 2 zaczynasz z większą liczbą szybszych skał i celnymi małymi talerzami."],
        ["Co to jest Codzienna fala?", "Każdego dnia wszyscy dostają tę samą grę na poziomie Średni, z tymi samymi skałami w każdej fali. Zagraj, żeby podtrzymać serię i porównać wyniki."],
      ],
    },
    minigolf: {
      intro:
        "Graj w Minigolfa za darmo online w 3D na czterech polach po 9 dołków: ogrodowe trawniki i labirynty z żywopłotu Parku Żywopłotów, labirynty Neonowego Miasta nad miastem nocą, łamigłówki z czerwonej skały Kanionowych Płaskowyżów i śnieżne pola Mroźnego Szczytu. Znajdź drogę przez labirynty, stocz się ze stopni, wyczuj moment przy wiatrakach, kosiarkach, belkach laserowych, śnieżkach i chodzących bałwanach i zbieraj przedmioty ze skrzynek ?. Codzienne wyzwanie to sześć dołków, takich samych dla wszystkich. Graj online z maksymalnie 8 znajomymi na tym samym dołku albo imprezę przeciw Hopsowi. Bez pobierania, stworzone na telefony.",
      howTo: [
        "Pociągnij do tyłu od swojej piłki, jak przy naciąganiu procy: im dalej pociągniesz, tym mocniejsze uderzenie. Puść, żeby uderzyć. Na komputerze strzałkami celujesz i ustawiasz siłę, a spacja uderza.",
        "Przeciągnij gdziekolwiek indziej, żeby obrócić kamerę, a dwoma palcami albo kółkiem myszy przybliż. 🔭 patrzy dalej, na następny dołek, a ⟲ wraca kamerą do piłki. Każdy dołek zaczyna się widokiem na całość, więc możesz zaplanować linię.",
        "Wbij piłkę do dołka w jak najmniejszej liczbie uderzeń. Każdy dołek ma par, czyli liczbę uderzeń, której potrzebuje dobry gracz; 9 dołków Parku Żywopłotów ma par 29. Skończ na parze albo poniżej, żeby zdobyć trzy gwiazdki.",
        "Przerwa w krawężniku stopnia pozwala piłce bez kary stoczyć się poziom niżej. Dziury kosztują jedno uderzenie i odkładają piłkę tam, skąd uderzyłeś. Rabaty kwiatów, piasek i zaspy mocno ją hamują, na lodzie się ślizga, przyspieszacze ją pchają, odbijacze odbijają, a obrotowe belki, wiatraki i wszystko, co się rusza, wybija ją z linii. Na Łatwym i Średnim piłka jest podnoszona po 8 uderzeniach, na Trudnym po 6.",
        "Przetocz się przez skrzynkę ?, żeby wygrać przedmiot (torba mieści trzy): Piłka duch przechodzi przez odbijacze, wiatraki i ruchome przeszkody, Dołek magnes przyciąga piłkę z dalszej odległości, Lepka piłka szybciej się zatrzymuje, a Mulligan pozwala powtórzyć ostatnie uderzenie. Dotknij przedmiotu, żeby włączyć go na następne uderzenie.",
      ],
      tips: [
        "Najpierw siła. Wolno tocząca się piłka wpada do dołka, a szybka zahacza o krawędź i toczy się dalej. Celuj tak, żeby zatrzymała się tuż za dołkiem.",
        "Korzystaj z band. Piłka odbija się od bandy mniej więcej pod takim kątem, pod jakim w nią trafia, więc możesz puścić ją za zakrętem albo obok przeszkód.",
        "Przed uderzeniem poszukaj przerw w krawężnikach. Zjazd poziom niżej to często skrót, ale pomyśl, gdzie piłka spadnie i dokąd się potoczy.",
        "Popatrz, jak wiatrak robi jeden obrót, i uderz tak, żeby piłka dotarła do przejścia, gdy skrzydła są w górze. Dotarcie tam chwilę trwa, więc uderz tuż przed otwarciem przejścia.",
        "Zachowaj Piłkę ducha na Bramę wiatraka i Aleję kosiarek, a Lepką piłkę na oblodzone dołki, gdzie piłka by przejechała. Trzymaj Mulligana na uderzenie, które kończy się w dziurze.",
        "Utknąłeś? Naciśnij Naucz mnie: Hops zaplanuje uderzenie z prawdziwą fizyką, narysuje linię na polu i ją wyjaśni. Stuknij Uderz jak Hops, żeby je zagrać. Runda, w której pomagał Naucz mnie, liczy się jako trening.",
      ],
      faq: [
        ["Jak grać w minigolfa?", "Uderzaj piłkę z pola startowego do dołka w jak najmniejszej liczbie uderzeń, grając zawsze z miejsca, w którym się zatrzymała. Każdy dołek ma par, czyli wynik, jakiego oczekuje się od dobrego gracza. Po wszystkich dołkach wygrywa najniższa suma."],
        ["Co oznacza par w minigolfie?", "Par to liczba uderzeń, których dobry gracz powinien potrzebować na dołek, w minigolfie zwykle od 2 do 4. Jedno poniżej paru to birdie, dwa poniżej to eagle, jedno powyżej to bogey. W Parku Żywopłotów 9 dołków ma par 29."],
        ["Co się stanie, gdy piłka wpadnie do wody?", "Dostajesz jedno uderzenie karne i grasz jeszcze raz z miejsca, z którego uderzyłeś. Plusk kosztuje więc łącznie dwa uderzenia: samo uderzenie i karę."],
        ["Do czego służą skrzynki ??", "Przetocz się przez nią, żeby wygrać przedmiot. Torba mieści trzy: Piłkę ducha (przez jedno uderzenie przechodzi przez odbijacze, wiatraki i ruchome przeszkody), Dołek magnes (dołek przyciąga piłkę z dalszej odległości), Lepką piłkę (szybciej się zatrzymuje) i Mulligana (powtórz ostatnie uderzenie)."],
        ["Czy mogę zagrać w minigolfa ze znajomymi?", "Tak. Wybierz Online i udostępnij link: do 8 graczy uderza ten sam dołek jednocześnie na każdym polu, z limitem czasu na dołek, a Hops zajmuje wolne miejsca. Piłki obijają się o siebie, a skrzynki ? dają też przedmioty do sabotażu: Mróz, Podmuch, Mgła, Zamiana, Błoto i Mini dołek. Impreza przeciw Hopsowi to ta sama gra offline przeciw trzem Hopsom."],
        ["Czym różnią się poziomy Łatwy, Średni i Trudny?", "Wszystkie trzy to wszystkie 9 dołków. Łatwy pokazuje kropki tam, gdzie potoczy się piłka, razem z odbiciami, a dołki przyciągają piłkę z dalszej odległości. Średni ma tylko strzałkę celowania (zielona słabo, żółta średnio, czerwona mocno). Trudny ma zwykłą białą strzałkę, szybsze wiatraki i ruchome przeszkody, a piłka jest podnoszona po 6 uderzeniach zamiast 8."],
        ["Czy są inne pola do minigolfa?", "Tak, cztery pola po 9 dołków, wybierane na mapie pól, która otwiera się przed rundą (i przyciskiem Menu): Park Żywopłotów, ogrodowe trawniki z labiryntami z żywopłotu, kosiarkami, zraszaczami, wiatrakami i rabatami kwiatów; Neonowe Miasto, labirynty unoszące się nad miastem nocą z obracającymi się drągami, przesuwanymi belkami laserowymi, przyspieszaczami, uskokami i fioletową mazią, która hamuje; Kanionowe Płaskowyże, dołki-łamigłówki schodzące w dół płaskowyżów z czerwonej skały, z uskokami, skoczniami, dziurami, mostkami z desek, obrotowymi belkami, wagonikami i toczącymi się głazami; oraz Mroźny Szczyt, zimowe dołki w górę i w dół po ośnieżonych zboczach, z toczącymi się śnieżkami, chodzącymi bałwanami, odbijaczami, lodowiskami i zaspami. Każde pole ma własną rundę i najlepsze wyniki, a stoły online mogą wybrać dowolne pole. Codzienne wyzwanie jest w Parku Żywopłotów."],
        ["Jak działają skocznie i przepaście na Kanionowych Płaskowyżach?", "Skocznia wyrzuca szybką piłkę w powietrze nad przepaścią albo murem; wolna piłka po prostu po niej przejeżdża. Przepaście nie mają bandy: piłka, która do niej wtoczy się albo w niej wyląduje, spada, kosztuje jedno uderzenie i wraca tam, skąd uderzałeś, jak przy wodzie. Przejdź po moście linowym albo zaryzykuj skok."],
        ["Czy mogę obejrzeć cały duży dołek?", "Tak. Przeciągnij pole, żeby obrócić kamerę, zsuń palce albo użyj kółka myszy, żeby oddalić widok i zobaczyć cały dołek, a dwoma palcami (albo prawym przyciskiem myszy lub z Shiftem) przesuwaj się po polu. Przycisk ⟲ wraca kamerą do twojej piłki."],
        ["Czy jest codzienny tor minigolfa?", "Tak. Codzienne wyzwanie to sześć dołków z Parku Żywopłotów, takich samych dla wszystkich graczy danego dnia, więc możesz porównać wyniki ze znajomymi."],
        ["Czy ten minigolf jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie albo komputerze, bez pobierania i bez zakładania konta."],
      ],
    },
    brickbreaker: {
      intro:
        "Zagraj w Łamacz cegieł online za darmo: przesuwaj drewnianą tacę, odbijaj kremową piłkę i rozbijaj cegły w przytulnej kawiarence. Niekończące się poziomy na łatwym, średnim i trudnym, boss co 10 poziomów, osiem bonusów, łańcuchy wybuchów TNT, kombo do ×5, nowy poziom dnia każdego dnia i wyścigi na punkty ze znajomymi. Bez pobierania, stworzony z myślą o telefonach.",
      howTo: [
        "Przeciągaj palcem w dowolnym miejscu, żeby przesuwać paletkę w lewo i w prawo. Na telefonie możesz też przesuwać kciuk po pasku pod planszą, więc nigdy nie zasłaniasz piłki. Na komputerze poruszaj myszką albo użyj strzałek lub klawiszy A i D.",
        "Stuknij, kliknij albo naciśnij spację, żeby wystrzelić piłkę. Kąt odbicia zależy od miejsca uderzenia w paletkę: środek wysyła piłkę prosto w górę, a końce na boki.",
        "Wykonaj cel poziomu: wyczyść planszę, uwolnij kotki, zbierz monety, pokonaj bossa albo zdobądź wymagany wynik. Kolorowe cegły pękają po jednym uderzeniu, stalowe po dwóch, a kryształowe po trzech. Murów nie da się zniszczyć, więc celuj obok nich.",
        "Łap kapsuły, które spadają z rozbitych cegieł: Szeroka paletka, Trzy piłki, Wolna piłka, Lepka paletka, Laser, Kula ognia, Tarcza i Magnes. Unikaj dwóch złych: Zmniejszenia i Szybkiej piłki.",
        "Gdy piłka wypadnie dołem, tracisz życie: na łatwym masz 5 na poziom, na średnim i trudnym 3. Za przejście poziomu dostajesz od 1 do 3 gwiazdek i odblokowujesz kolejny. P albo Esc włącza pauzę.",
      ],
      tips: [
        "Celuj końcami paletki. Uderzenie piłki blisko krawędzi wyśle ją pod ostrym kątem, dzięki czemu dotrzesz do boków i przerw między murami.",
        "Wyprowadź piłkę nad cegły. Gdy zacznie odbijać się między górną ścianą a tyłem cegieł, rozbije ich mnóstwo za darmo i nabije duże kombo.",
        "Kombo rośnie, dopóki piłka rozbija cegły bez dotykania paletki: ×2 od 4. cegły, ×3 od 7., aż do ×5. Długie kombo i zostawione życia dają więcej gwiazdek.",
        "Trafiaj w TNT, gdy leży obok twardych cegieł albo innego TNT: jeden wybuch może odpalić cały łańcuch.",
        "Nie goń za każdą kapsułą. Najpierw patrz na piłkę, dobre kapsuły łap, gdy piłka jest wysoko, a Zmniejszenie i Szybką piłkę przepuść.",
        "Co 10. poziom czeka boss: wielki stwór z cegieł, który sunie po górze i wytrzymuje mnóstwo uderzeń. Unikaj tego, co zrzuca, a Kula ognia albo Laser bardzo skrócą walkę.",
        "Dopiero się uczysz? Naciśnij „Naucz mnie”: Hops pokaże, gdzie spadnie piłka, gdzie ustawić paletkę i w którą cegłę piłka uderzy.",
      ],
      faq: [
        ["Jak grać w łamacza cegieł?", "Ustaw paletkę pod piłką, żeby odbiła się w górę, i rozbijaj cegły, aż wykonasz cel poziomu. Kąt odbicia zależy od miejsca, w które piłka uderzy w paletkę. Jeśli wypadnie dołem, tracisz życie."],
        ["Jak celować w łamaczu cegieł?", "Wykorzystaj część paletki, w którą trafia piłka. Środek wysyła ją niemal prosto w górę, a im bliżej końca, tym bardziej skręca w tę stronę. Z Lepką paletką możesz przytrzymać piłkę i wycelować, zanim znów ją wystrzelisz."],
        ["Co robią bonusy?", "Szeroka paletka poszerza paletkę, Trzy piłki dają ci trzy piłki, Wolna piłka ją spowalnia, Lepka paletka łapie piłkę, żebyś mógł wycelować, Laser strzela w cegły nad paletką, Kula ognia przelatuje przez cegły, Tarcza dodaje pod paletką linię, która ratuje jedną piłkę, a Magnes przyciąga do ciebie kapsuły. Zmniejszenie i Szybka piłka są złe, więc ich unikaj."],
        ["Ile jest poziomów?", "Nie mają końca. Łatwy, średni i trudny zaczynają się od 5 ręcznie zrobionych poziomów, a potem przychodzą kolejne, coraz trudniejsze. Poziom 25 jest taki sam dla wszystkich, co 10. poziom to boss, a na mapie poziomów możesz zagrać jeszcze raz w każdy, do którego doszedłeś."],
        ["Czy Łamacz cegieł jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Czy jest codzienny poziom w łamaczu cegieł?", "Tak. Nowy codzienny poziom pojawia się każdego dnia o północy. Jest taki sam dla wszystkich, więc możesz porównać wyniki ze znajomymi i w rankingu."],
        ["Czy mogę zagrać w łamacza cegieł ze znajomym?", "Tak. Wybierz Wyścig, potem „Zagraj ze znajomym” i wyślij link. Oboje dostajecie te same poziomy i te same bonusy na dwie i pół minuty, a wygrywa lepszy wynik po upływie czasu."],
      ],
    },
    pinball: {
      intro:
        "Zagraj w flipper online za darmo, na telefonie albo komputerze. Stół stoi pod rozgwieżdżonym niebem. Posyłaj kulkę na tor Teleskopu i lewą orbitę, do Zatoki Komety i Wiru, zablokuj trzy kulki na multiball, wykonaj sześć misji i bij rekordy. Są trzy poziomy trudności, codzienny stół taki sam dla wszystkich i 3-minutowy wyścig na punkty online.",
      howTo: [
        "Wystrzel kulkę wyrzutnią: przeciągnij palcem w dół po stole i puść (albo przytrzymaj spację i puść). Im dłuższe pociągnięcie, tym mocniejszy strzał.",
        "Dotknij lewej lub prawej połowy stołu, żeby podnieść daną łapkę. Przytrzymaj, a łapka zostanie w górze. Na klawiaturze użyj ← i → (albo Z i M).",
        "Punkty zdobywasz za trafianie w bumpery, cele, orbity i Zatokę Komety. Przejedź przez wszystkie cztery tory S-T-A-R na górze, żeby podnieść mnożnik punktów, maksymalnie do ×5.",
        "Zbij trzy opadające cele, żeby odblokować zamek Wiru, a potem wpuść kulkę do Wiru, żeby ją zablokować. Zablokuj trzy, a ruszy multiball: dołączą dwie kolejne kulki, a Wir wypłaci jackpot.",
        "Gdy kulka wpadnie między łapki albo w boczny tor po którejś stronie, przepada. Masz 3 kulki (5 na poziomie Łatwy). Gra kończy się, gdy przepadnie ostatnia.",
      ],
      tips: [
        "Dopiero zaczynasz z flipperem? Wciśnij Naucz mnie: Hops zakreśla kolejny strzał, który warto zrobić, stawia złotą kropkę na łapce i woła, kiedy ją podbić. Gry z podpowiedziami to trening i nie liczą się do rekordów.",
        "Przytrzymaj łapkę w górze, żeby złapać kulkę i ją zatrzymać. Wtedy możesz spokojnie wycelować zamiast machać na oślep.",
        "O strzale decyduje miejsce, w którym kulka leży na łapce: blisko podstawy poleci niemal prosto w górę, blisko czubka poleci w poprzek stołu.",
        "Boczne tory to strzały na krzyż: lewą łapką trafiasz w tor Teleskopu, prawą w lewą orbitę, uderzając blisko czubka. Wystarczy dotrzeć do przerywanej płytki na dole: wyrzutnia sama posyła kulkę w górę toru.",
        "Patrz na pasek misji nad stołem: każda misja pokazuje, jakie strzały warto teraz zrobić, a po wykonaniu daje duży bonus.",
        "Nie podbijaj obu łapek naraz z przyzwyczajenia: robi się dziura na środku i trudniej opanować kulkę.",
        "Wystrzel z odpowiednią siłą, żeby kulka przejechała przez migający tor na górze: to strzał za 5000 punktów.",
        "Podbicie łapki przesuwa podświetlone tory na górze w lewo lub w prawo. Wykorzystaj to, żeby podstawić niepodświetlony tor pod kulkę.",
        "Ułóż M-O-O-N czterema celami po prawej, żeby zapalić oba kickbacki, które ratują kulkę wpadającą w boczny tor.",
      ],
      faq: [
        ["Jak grać w flipper?", "Wystrzel kulkę wyrzutnią, a potem utrzymuj ją w grze dwiema łapkami na dole. Każdy bumper, cel i tor, których dotknie kulka, dają punkty. Jeśli kulka przeleci obok łapek, przepada, a gdy przepadnie ostatnia, gra się kończy. Celem jest jak najwyższy wynik."],
        ["Jak sterować łapkami na telefonie?", "Dotknij i przytrzymaj lewą połowę stołu, żeby podbić lewą łapkę, a prawą połowę dla prawej łapki. Możesz używać obu kciuków naraz. Żeby wystrzelić kulkę, przeciągnij palcem w dół w dowolnym miejscu stołu i puść albo po prostu dotknij toru wyrzutni po prawej."],
        ["Co to jest multiball?", "Zbij trzy opadające cele na środku, żeby odblokować zamek Wiru, a potem wpuść kulkę do Wiru, żeby ją zablokować. Zablokuj trzy kulki, a wystartują dwie dodatkowe. Gdy w grze jest więcej niż jedna kulka, Wir wypłaca jackpot 7500 punktów (razy twój mnożnik), a orbita albo strzał do Zatoki Komety zapala go na nowo."],
        ["Co to jest skill shot?", "Gdy kulka leży na wyrzutni, jeden z torów na górze miga. Wystrzel z odpowiednią siłą, żeby kulka wpadła przez ten tor, a dostaniesz bonus 5000 punktów."],
        ["Czy w tym flipperze jest tilt?", "Nie. Nie da się tu potrząsać stołem ani go popychać, więc nie stracisz kulki przez tilt. Na poziomie Łatwy działa też stały kickback i dłuższa ochrona kulki."],
        ["Czy ten flipper jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie albo komputerze, bez pobierania i bez konta. Twój rekord zapisuje się osobno dla każdego poziomu."],
        ["Czy mogę zagrać we flippera online z kimś innym?", "Tak. Wybierz Wyścig, żeby zagrać 3-minutowy wyścig na punkty: oboje dostajecie ten sam stół i to samo szczęście, a wygrywa wyższy wynik, gdy skończy się czas. Wyślij link, żeby zagrać ze znajomym."],
      ],
    },
    whackamole: {
      intro:
        "Zagraj w Uderz kreta online za darmo: to klasyczna gra, w której stukasz w krety, tym razem w jarmarcznej budzie nocą. Krety wyskakują z dziur w ladzie, a ty walisz je miękkim zabawkowym młotkiem, zanim znowu się schowają. Złote krety dają więcej punktów, śpiący krecik je odbiera, a każda runda trwa 60 sekund. Graj za darmo na telefonie lub komputerze, spróbuj rundy dnia albo ścigaj się ze znajomym online.",
      howTo: [
        "Stuknij kreta (albo kliknij go), gdy tylko wychyli się z norki. Na komputerze możesz też używać klawiszy Q W E, A S D i Z X C: jeden klawisz na norkę, ułożone tak jak norki.",
        "Brązowy kret daje 10 punktów, a złoty w koronie aż 50. Złote krety chowają się szybciej, więc łap je w pierwszej kolejności.",
        "Nie uderzaj śpiącego krecika w szlafmycy: to koszt 25 punktów i koniec combo. Po prostu pozwól mu zniknąć.",
        "Trafiaj krety jeden po drugim, żeby zbudować combo: 5 z rzędu podwaja punkty, 10 potraja, a 20 mnoży je razy cztery. Jeśli kret ci ucieknie, combo zaczyna się od nowa. Stuknięcie w pustą norkę nic nie kosztuje.",
        "Z każdą sekundą z tych 60 krety wychodzą szybciej i szybciej się chowają. Gdy czas się skończy, dostajesz gwiazdki za wynik. Na poziomie Łatwym jest 6 norek, na Średnim i Trudnym 9.",
      ],
      tips: [
        "Trzymaj palec albo młotek blisko środka planszy: do każdej norki masz wtedy niedaleko.",
        "Gdy wychodzą dwa krety naraz, uderz ten, który pojawił się pierwszy. On też pierwszy się schowa.",
        "Zawsze łap najpierw złotego kreta: jeden wart jest tyle co pięć brązowych, a z combo jeszcze więcej.",
        "Zanim stukniesz, zerknij, gdy wyskoczy szlafmyca. Krecik jest mniejszy i jaśniejszy od kreta, ma zamknięte oczy i nosi niebieską szlafmycę.",
        "Combo liczy się bardziej niż pojedynczy kret: przy combo 20 każdy kret daje 40 punktów.",
        "Utknąłeś? Włącz Naucz mnie: Hops pokaże ci następnego kreta, zanim wyskoczy, ostrzeże przed krecikiem i trochę zwolni rundę. Rundy z podpowiedziami to trening i nie ustanawiają rekordu.",
      ],
      faq: [
        ["Jak grać w Uderz kreta?", "Krety na chwilę wyskakują z norek, a ty uderzasz je, zanim się schowają. Za każdego trafionego kreta dostajesz punkty. W GameLake runda trwa 60 sekund, złote krety dają 50 punktów, brązowe 10, a uderzenie śpiącego krecika kosztuje 25."],
        ["Czy gra Uderz kreta jest darmowa?", "Tak. Zagrasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Jak zdobyć wysoki wynik w Uderz kreta?", "Buduj combo. Pięć trafień z rzędu podwaja punkty, a dwadzieścia mnoży je razy cztery, więc nieprzepuszczenie żadnego kreta jest warte więcej niż samo tempo. Łap każdego złotego kreta i nigdy nie uderzaj krecika."],
        ["Czym różnią się poziomy Łatwy, Średni i Trudny?", "Łatwy ma 6 norek i wolne krety, które siedzą na wierzchu prawie dwie sekundy. Średni ma 9 norek i do trzech kretów naraz. Trudny ma 9 norek, pod koniec krety chowają się już po około pół sekundy, a krecików jest więcej."],
        ["Czy mogę zagrać w Uderz kreta ze znajomym?", "Tak. Otwórz zakładkę wyścigu i wyślij znajomemu link albo poczekaj na szybki mecz. Oboje dostajecie dokładnie te same krety w tych samych momentach przez 60 sekund, na żywo widzicie swoje wyniki, a wygrywa ten, kto zdobędzie więcej punktów."],
        ["Czym jest runda dnia?", "Codziennie wszyscy dostają tę samą rundę na poziomie Średnim, z tymi samymi kretami w tych samych norkach. Zagraj, żeby utrzymać dzienną serię i porównać wyniki ze znajomymi."],
      ],
    },
    airhockey: {
      intro:
        "Zagraj w cymbergaj online za darmo: przesuwaj błyszczący odbijak po świecącym neonowym stole i wbij perłowobiały krążek do bramki Hopsa. Wygrywa pierwszy, kto zdobędzie 7 goli. Podkręcaj krążek, żeby leciał łukiem, oddawaj mocne strzały, zbieraj bonusy w trybie Impreza, graj z Hopsem na poziomie łatwym, średnim lub trudnym, we dwoje na jednym urządzeniu albo ze znajomym online w czasie rzeczywistym. Bez pobierania, stworzony z myślą o telefonach.",
      howTo: [
        "Przeciągaj swój odbijak (ten limonkowy) po swojej połowie stołu: na telefonie to dolna połowa, na komputerze lewa. Myszką po prostu go przesuwaj. Możesz też sterować klawiszami W A S D albo strzałkami. Na telefonie pełny ekran powiększa stół.",
        "Uderz perłę (krążek) w bramkę Hopsa, czyli przerwę na drugim końcu stołu. Hops gra różowym odbijakiem. Nie możesz przekroczyć linii środkowej, więc poczekaj, aż perła przyjedzie na twoją stronę.",
        "Uderzaj z zamachem, zamiast tylko dotykać perły: prędkość odbijaka przechodzi na perłę. Bardzo mocne uderzenie to mocny strzał: perła świeci na bursztynowo, zostawia smugę, a jej prędkość pojawia się w km/h. Wskaźnik na prawej bandzie pokazuje siłę uderzenia, a wynik świeci na tabliczkach graczy obok stołu.",
        "Uderzaj ruchem w bok, żeby podkręcić perłę: wtedy leci łukiem. Podkręcenie słabnie w locie, a odbicie od bandy zabiera prawie całe.",
        "Pilnuj własnej bramki między strzałami. Stań na linii między perłą a środkiem bramki, trochę przed nią.",
        "Każdy gol to punkt, a po straconym golu serwuje ten, kto go stracił. Mecz wygrywa pierwszy, kto zdobędzie 7 goli, a zwycięski gol wraca w zwolnionym tempie (dotknij, by pominąć).",
      ],
      tips: [
        "Odbicia od bandy pokonują bramkarza stojącego na środku: celuj w boczną bandę, a perła wpadnie pod kątem, który trudno zablokować.",
        "Omiń blokującego łukiem: uderzenie w bok zakrzywia lot perły, więc strzał lecący na odbijak Hopsa może go minąć. Strzelaj z bliższa, bo łuk słabnie z odległością.",
        "Mocne strzały zostaw na wolny róg. Perłę lecącą z pełną prędkością trudno zatrzymać, ale jeśli trafi w jego odbijak, wraca równie szybko.",
        "Nie goń perły na połowę Hopsa. Uderz i od razu wracaj przed swoją bramkę.",
        "Nie pchaj perły w stronę własnej bramki, stojąc przed nią. Jeśli jest za twoim odbijakiem, najpierw ją obejdź.",
        "Na poziomie łatwym Hops nie czyta odbić od bandy. Na trudnym już tak, więc mieszaj proste strzały, odbicia i strzały z podkręceniem, żeby nie wiedział, czego się spodziewać.",
        "W trybie Impreza przeprowadzaj perłę przez świecące żetony: Dwie perły dają ci drugą perłę na 12 sekund, Wielka bramka poszerza bramkę Hopsa na 10 sekund, a Tarcza stawia przed twoją bramką zaporę, która zatrzymuje jeden strzał.",
        "Dopiero się uczysz? Wciśnij Naucz mnie: Hops zaznacza, gdzie stanąć albo jaki strzał oddać, pokazuje przerywaną linią tor perły i jednym zdaniem tłumaczy dlaczego. Perła porusza się trochę wolniej, a mecze z trenerem to trening, więc nie liczą się do twojego rekordu.",
      ],
      faq: [
        ["Jak grać w cymbergaj?", "Każdy gracz ma odbijak na swojej połowie stołu. Uderzaj krążek (tutaj perłę) w bramkę przeciwnika i nie dopuść do gola we własnej. Każdy gol to punkt, a wygrywa pierwszy, kto zdobędzie 7."],
        ["Jakie są podstawowe zasady cymbergaja?", "Zostajesz na swojej połowie, a punkt zdobywasz, gdy krążek w całości wpadnie do bramki przeciwnika. Po straconym golu serwuje ten, kto go stracił. W tej grze mecz toczy się do 7 goli, tak jak zwykle na prawdziwych stołach."],
        ["Jak wygrać w cymbergaja?", "Najpierw broń: trzymaj odbijak między krążkiem a środkiem swojej bramki. Potem atakuj odbiciami od band, strzałami po łuku i szybkimi, prostymi strzałami w tę stronę bramki, której przeciwnik nie zasłania."],
        ["Jak podkręcić krążek, żeby leciał łukiem?", "Przesuń odbijak w bok w chwili uderzenia. Ten ruch podkręca perłę i leci ona po łuku. Podkręcenie powoli słabnie, a odbicie od bandy zabiera prawie całe."],
        ["Czy mogę grać w cymbergaja online ze znajomym?", "Tak. Wybierz Online, a potem Szybka gra, żeby zagrać z kolejną osobą, która szuka gry, albo zaproś znajomego linkiem lub kodem do prywatnego stołu. Gra toczy się w czasie rzeczywistym, jeden na jednego, a wygrywa pierwszy, kto zdobędzie 7 goli."],
        ["Co daje tryb Impreza?", "Impreza to mecz z Hopsem, w którym na stole pojawiają się żetony z bonusami. Traf w żeton perłą, a dostaniesz Dwie perły (druga perła na 12 sekund), Wielką bramkę (bramka rywala jest szersza przez 10 sekund) albo Tarczę (zapora przed twoją bramką na 10 sekund, która zatrzymuje jeden strzał). W zwykłych meczach nie ma bonusów."],
        ["Czy w cymbergaja mogą grać dwie osoby na jednym urządzeniu?", "Tak. Wybierz 2 graczy. Na telefonie jeden gracz ma dolną połowę, a drugi górną. Na komputerze gracz 1 steruje myszką albo klawiszami W A S D, a gracz 2 strzałkami."],
        ["Czy cymbergaj jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez zakładania konta."],
        ["Czy jest wersja dla dzieci?", "Tak. Na poziomie łatwym Hops jest wolny i często o krok z tyłu, więc młodzi gracze mogą wygrać, a Naucz mnie pokazuje, gdzie stanąć i gdzie strzelać."],
      ],
    },
    dinorun: {
      intro:
        "Zagraj w grę dinozaur online za darmo: Dino Run to niekończący się bieg, w którym mały dinozaur pędzi wulkaniczną ścieżką. Przeskakuj trzciny, kamienie i kłody, schylaj się przed ważkami i sprawdź, jak daleko dobiegniesz, gdy tempo rośnie, a dzień zmienia się w noc. Działa na telefonie i komputerze.",
      howTo: [
        "Stuknij w ścieżkę (albo naciśnij spację lub ↑), żeby skoczyć. Przytrzymaj, a skok będzie wyższy i dłuższy. Przyda się przy długich kłodach i dwóch przeszkodach pod rząd.",
        "Przesuń palcem w dół (albo naciśnij ↓, a na telefonie przycisk schylania), żeby się schylić. Schylaj się przed ważkami lecącymi na wysokości głowy. Niskie przeskakujesz, a wysokie przelatują nad tobą.",
        "Schylenie w powietrzu sprawia, że dino szybko opada. Ratuje, gdy skoczysz za wcześnie.",
        "Twój wynik to przebiegnięte metry plus 10 punktów za każdą jagodę. Część jagód wisi wysoko, więc trzeba po nie skoczyć.",
        "Bieg z czasem przyspiesza, a co 700 m na jakiś czas zapada noc. Na poziomie Łatwy masz 3 serca. Na Średni, Trudny, w trybie Codziennie i w wyścigach online bieg kończy jedno uderzenie.",
      ],
      tips: [
        "Patrz na prawą stronę ekranu, a nie na dinozaura: im wcześniej zobaczysz przeszkodę, tym spokojniej skoczysz.",
        "Przy trzcinach i kamieniach stuknij, a przy długich kłodach przytrzymaj. Przytrzymany skok trwa dłużej, więc przeskoczysz też parę przeszkód naraz.",
        "Schylaj się tylko przed ważkami na wysokości głowy. Niską ważkę przeskakujesz jak kamień, a wysoką możesz po prostu zignorować.",
        "Nie skacz za wcześnie: zbyt wczesny skok kończy się lądowaniem na przeszkodzie, a szybki skok działa aż do ostatniej chwili. Skok wciśnięty tuż przed lądowaniem wykona się, gdy tylko dotkniesz ziemi.",
        "Włącz Naucz mnie, żeby poćwiczyć: Hops zaznacza następną przeszkodę i w odpowiednim momencie woła „skocz” albo „schyl się”, razem z wyjaśnieniem. Biegi z podpowiedziami nie liczą się do rekordu.",
      ],
      faq: [
        ["Jak grać w grę dinozaur?", "Stuknij albo naciśnij spację, żeby skoczyć, a przesuń palcem w dół albo naciśnij ↓, żeby się schylić. Przeskakuj trzciny, kamienie i kłody, schylaj się przed ważkami i biegnij jak najdłużej. Im dalej dobiegniesz, tym wyższy wynik."],
        ["Czy gra dinozaur ma koniec?", "Nie, to niekończący się bieg: trasa nigdy się nie kończy. Tempo rośnie aż do prędkości maksymalnej, a bieg kończy się dopiero, gdy w coś uderzysz."],
        ["Jak wyżej skakać w Dino Run?", "Przytrzymaj skok (nie odrywaj palca albo przytrzymaj spację), zamiast tylko stukać. Im dłużej trzymasz, aż do krótkiego limitu, tym skok jest wyższy i dłuższy."],
        ["Czy mogę się ścigać ze znajomym?", "Tak. Wybierz Wyścig, żeby biec tą samą trasą co inny gracz w tym samym czasie. Obok siebie widzisz jego ducha dino, a wygrywa ten, kto dobiegnie dalej. Tabela odtwarza każdy skok i unik, żeby sprawdzić dystans, więc wyników nie da się podrobić."],
        ["Czy Dino Run jest darmowe?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    pingpong: {
      intro:
        "Zagraj w ping ponga online za darmo: szybkie zręcznościowe wymiany na niebieskim turniejowym stole w klubowej hali sportowej, widzianym z góry. Przesuwaj paletkę, kieruj piłkę pod kątem krawędzią, podkręcaj ją ruchem przy uderzeniu i zdobywaj punkt, gdy piłka minie drugą paletkę. Zagraj z żółwiem Hopsem na poziomie Łatwym, Średnim lub Trudnym, ze znajomym na jednym urządzeniu albo z kimś online. Chcesz prawdziwego sportu, z odbiciami od stołu i rotacją? Wypróbuj Tenis stołowy 3D.",
      howTo: [
        "Przesuwaj paletkę wzdłuż swojego końca stołu: na telefonie przeciągaj w dowolnym miejscu, na komputerze użyj myszki (albo W/S, ↑/↓). Dotknij, kliknij albo naciśnij spację, żeby zaserwować.",
        "Wyjdź paletką naprzeciw piłce. Środek odbija ją prosto; im bliżej krawędzi trafi, tym większy kąt.",
        "Rusz paletką przy uderzeniu, żeby piłka skręciła. Wymiany przyspieszają, im dłużej trwają.",
        "Zdobywasz punkt, gdy piłka minie paletkę rywala. Wygrywa ten, kto pierwszy zdobędzie 11 punktów z przewagą 2; serwis zmienia się co 2 punkty, a od 10:10 po każdym punkcie.",
      ],
      tips: [
        "Uderzaj krawędzią, żeby posłać piłkę w rogi, a następną celuj w drugą stronę.",
        "Ruch przy uderzeniu wygina lot piłki z dala od paletki rywala: świetne na kończący punkt, ryzykowne pod presją.",
        "Między uderzeniami wracaj na środek swojej strony, żeby sięgnąć w obie strony.",
        "Uczysz się? Naciśnij Naucz mnie, a Hops pokaże, dokąd leci piłka i gdzie ustawić paletkę. Gry z pomocą to trening, więc nie trafiają do rankingu.",
      ],
      faq: [
        ["Jak grać w ping ponga online?", "Przesuń paletkę do piłki i odbij ją tak, żeby minęła rywala. Krawędź paletki kieruje piłkę pod kątem, a ruch przy uderzeniu ją podkręca. Punkt zdobywasz, gdy piłka minie drugą paletkę; wygrywa ten, kto pierwszy ma 11 punktów z przewagą 2."],
        ["Czy mogę zagrać w ping ponga ze znajomym?", "Tak. Wybierz 2 graczy, żeby grać na jednym urządzeniu: na telefonie gracz 1 przeciąga w dolnej połowie, a gracz 2 w górnej; na komputerze gracz 1 używa W i S, a gracz 2 strzałek. Albo wybierz Online, potem Zagraj ze znajomym, i wyślij link; Szybka gra znajdzie ci losowego rywala."],
        ["Czym różni się Ping Pong od Tenisa stołowego 3D?", "Ping Pong to szybka gra zręcznościowa widziana z góry: piłka nie odbija się od stołu, a punkt zdobywasz, gdy minie drugą paletkę. Tenis stołowy 3D to prawdziwy sport w neonowym klubie, widziany zza twojej paletki, z odbiciami, siatką, topspinem, podcięciem i rotacją boczną oraz Turniejem rywali."],
        ["Czy ta gra w ping ponga jest darmowa?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    stickragdoll: {
      intro:
        "Zagraj w Ragdoll Ruckus, darmową bijatykę stickman ragdoll online: ośmiu wiotkich patyczaków, każdy z własnym charakterem, własną drwiną i szalonym ciosem specjalnym, leje się na czterech arenach. Łącz ciosy z kopnięciami, wyrzucaj rywala w górę i bij go dalej w powietrzu, chwytaj i rzucaj, i łap bronie, które spadają, od kija bejsbolowego po gumowego kurczaka. Pokonaj rywala na poziomie Łatwym, Średnim lub Trudnym albo zmierz się online z kumplem lub kimś losowym.",
      howTo: [
        "Wybierz wojownika, arenę i czy mają spadać bronie. Każda walka toczy się do 2 wygranych rund: wygrywasz rundę nokautem albo mając więcej życia, gdy skończy się czas.",
        "Ruszaj się w lewo i w prawo, skacz i kucaj. Trzymaj w tył (od przeciwnika), by blokować; stuknij w tył dokładnie w chwili ciosu, by go sparować. Kucając w tył blokujesz niskie kopnięcia. Stuknij dwa razy w kierunek, by biec.",
        "Cios kilka razy daje: prosty, prosty, mocny prosty, podbródkowy; Kop kończy serię kopnięciem z obrotu, po którym rywal odbija się od ściany; Wyrzut podrzuca go w górę, a ty skaczesz za nim i bijesz dalej w powietrzu.",
        "Chwyt to duszenie: kolano, a potem rzut. Chwyty przechodzą przez blok. Złapali cię? Szybko naciśnij Chwyt, by się wyrwać. Leżysz? Trzymaj kierunek, by odturlać się.",
        "Pasek chi napełnia się w walce. Gdy świeci, naciśnij Specjalny. Gdy bronie są włączone, spadają na arenę: stań na broni i naciśnij Chwyt, by ją podnieść, Cios lub Kop, by nią uderzyć, i znowu Chwyt, by nią rzucić.",
      ],
      tips: [
        "Blokuj i karz. Prawie każda seria kończy się mocnym ciosem, który widać z daleka: zablokuj go lub sparuj i oddaj, zanim rywal się pozbiera.",
        "Chwyć tego, kto tylko się blokuje. Chwyt przechodzi przez gardę, a rzut posyła rywala tam, gdzie patrzyłeś.",
        "Poznaj cios specjalny swojego wojownika. Skok Lagu Scripta zamarza, teleportuje się i cięcie dochodzi z opóźnieniem; Sztuczka z Kapeluszem Trickstera cię zmniejsza i nie możesz atakować; Samon je, by się leczyć, ale kto go uderzy przy jedzeniu, dostaje brzuchem za podwójne obrażenia; Wewnętrzny Spokój Syli sadza cię na ziemi, a ona się leczy.",
        "Bronie zużywają się po kilku uderzeniach, a krzesło łamie się przy pierwszym. Rzuć broń, gdy jest prawie zużyta, i uważaj na skórki od banana.",
        "Uczysz się? Włącz Wskazówki trenera na ekranie tytułowym lub w pauzie: podpowiedź w walce mówi, kiedy blokować, podcinać, chwytać i użyć ciosu specjalnego. Walki z podpowiedziami to trening i nie trafiają do rankingu.",
      ],
      faq: [
        ["Jak grać w bijatyki stickman ragdoll?", "Ruszaj się, skacz i kucaj, blokuj, trzymając kierunek od przeciwnika, i atakuj Ciosem, Kopem, Wyrzutem i Chwytem. Ciosy łączą się w komba, a patyczaki latają, odbijają się od ścian i koziołkują. Wygraj 2 rundy, by wygrać walkę."],
        ["Kim są wojownicy?", "Jest ich ośmiu: Script, poważny i wiecznie z lagiem; Trickster, psotnik w cylindrze; Syla, której nic nie rusza; Samon, wiecznie głodny; Kuro, magik; i trójka nowych, którzy właśnie się pojawili: Volt, Ronin i Juno. Wszyscy się znają (poza nowymi), więc gadają w trakcie walki."],
        ["Jakie są bronie?", "W zależności od areny: kij bejsbolowy, patelnia, nunczaku, gumowy kurczak, składane krzesło, banan, pachołek, parasol i grabie. Każda bije inaczej i zużywa się po kilku uderzeniach; można nimi też rzucać."],
        ["Czy mogę zagrać w Ragdoll Ruckus online z kumplem?", "Tak. Wybierz Graj online na ekranie tytułowym, potem Zagraj ze znajomym i wyślij link albo Szybka gra, by walczyć z kolejną osobą, która szuka gry. Każdy wybiera swojego wojownika; arena i bronie pochodzą z ustawień stołu."],
        ["Czy da się grać na telefonie?", "Tak. Na telefonie pod walką jest panel sterowania: drążek do chodzenia, skakania, kucania i blokowania oraz przyciski Cios, Kop, Wyrzut, Chwyt, Specjalny i Drwina, więc kciuki nigdy nie zasłaniają wojowników. Na komputerze: A i D ruch, W skok, S kucnięcie, J cios, K kopnięcie, U wyrzut, O chwyt, I specjalny i E drwina."],
        ["Czy Ragdoll Ruckus jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble to darmowa gra parkour w przeglądarce: niekończący się wyścig po dachach miasta dla maksymalnie 8 graczy. Zmieniaj tory, przeskakuj barierki i przepaści, prześlizguj się pod sznurami z praniem, skręcaj na każdym rogu i nie daj się dogonić stadu gołębi, które goni ostatnich. Graj solo przeciwko Hopsowi, w Duetach, gdzie partnerzy wybijają się nawzajem do przodu, albo załóż drużynę i ścigaj się online ze znajomymi.",
      howTo: [
        "Na telefonie przesuń palcem w lewo lub w prawo, żeby zmienić tor, w górę, żeby skoczyć, i w dół, żeby się prześlizgnąć. Na komputerze używaj ← → (A D) do ruchu, ↑ / W / spacji do skoku i ↓ / S / Shift do ślizgu.",
        "Każdy dach kończy się rogiem. Dobiegając, przesuń palcem (albo naciśnij) w stronę zakrętu: strzałka robi się zielona, kiedy skręt się liczy, a z rogu wybiegasz tym samym torem, którym wbiegłeś. Przegapisz go i wpadasz na ścianę.",
        "Q wytrąca z równowagi biegacza obok ciebie albo tuż przed tobą (w Duetach wybija do przodu twojego partnera i kontruje pchnięcie w twoją stronę). E używa wzmocnienia, a R oddaje je komuś innemu.",
        "Wzmocnienia: Przyspieszenie, Tarcza bańka i Podwójny skok pomagają tobie; Lepki granat i Lodowisko przewracają tych, którzy biegną za tobą; Torbą chleba i Balonem z wodą rzucasz w kogoś przed sobą (czerwony krąg pokazuje, gdzie spadną).",
        "Stado gołębi goni koniec stawki i z czasem przyspiesza. Zostaniesz za daleko w tyle, to cię dopadnie. Wygrywa ostatni biegacz (albo drużyna), który wciąż biegnie. Żeby ścigać się ze znajomymi, dotknij Graj ze znajomymi, udostępnij zaproszenie, każdy dotyka swojego miejsca, a gospodarz startuje wyścig; wolne miejsca zajmuje Hops.",
      ],
      tips: [
        "Przesuń palcem do skrętu jakąś sekundę przed rogiem. Na dobiegu nadal możesz zmienić tor: przesunięcie w stronę zakrętu przenosi cię o tor i od razu liczy się jako skręt.",
        "Chleb ściąga gołębie na tego, kogo trafi, i na ciebie, jeśli przebiegniesz przez własne okruchy.",
        "W Duetach stań tuż za partnerem i naciśnij Q, żeby wybić go w długi skok do przodu.",
        "Ktoś cię pcha? Naciśnij Q na czas, żeby skontrować, a przewróci się rywal.",
        "Skrzynki na końcu stawki mają więcej rzeczy do rzucania, więc bycie z tyłu to jeszcze nie koniec.",
      ],
      faq: [
        ["Ile osób może grać razem w Rooftop Scramble?", "Do 8 w jednej drużynie, online. Wolne miejsca zajmuje Hops, więc możecie zacząć we dwoje."],
        ["Czym są Duety?", "To drużyny dwuosobowe: ty i partner przenikacie przez siebie, twoje pchnięcia nigdy go nie trafiają i możecie wybijać się nawzajem do przodu. Wygrywa ostatnia drużyna, która wciąż biegnie."],
        ["Czy w Rooftop Scramble można grać na telefonie?", "Tak. Gra jest zrobiona pod przesuwanie palcem: w lewo i w prawo, żeby zmieniać tor i skręcać, w górę do skoku, w dół do ślizgu, a do pchania i wzmocnień są przyciski. Na komputerze grasz klawiaturą."],
        ["Czy Rooftop Scramble jest darmowe?", "Tak. Graj za darmo w przeglądarce, bez pobierania i bez konta. Za monety z biegów kupisz bluzy i buty w zakładce Wygląd."],
      ],
    },
    drift: {
      intro:
        "Zagraj w Drift Racing, darmową grę drift online: osiem aut, dwa okrążenia i dwa tory 3D, widziane zza twojego auta. Ścigaj się na Torze Północ, w neonowym mieście nocą, albo w Mieście Sakura, na słonecznych ulicach pod wiśniami. Wybierz w garażu coupé GT, hatchbacka albo muscle cara, driftuj w zakrętach, żeby zdobywać punkty i napełniać nitro, odpalaj turbo na prostych i trzymaj się z dala od ścian i innych aut, bo każde uderzenie kosztuje cię prędkość i combo. Ścigaj się z Hopsem i sześcioma rywalami na poziomie Łatwym, Średnim lub Trudnym albo online z maksymalnie siedmioma innymi osobami, na telefonie albo komputerze.",
      howTo: [
        "Na telefonie gaz działa sam: skręcaj przyciskami ze strzałkami. Na komputerze ↑ to gaz, ↓ hamulec, a ← → skręt.",
        "Przytrzymaj Drift (spacja na komputerze), wchodząc w zakręt, i dalej skręcaj do środka: tył ucieka, a auto przejeżdża bokiem. Puść i wyprostuj, żeby opony znów złapały przyczepność.",
        "Drift daje punkty: większy kąt i większa prędkość dają więcej, a mnożnik rośnie, im dłużej trzymasz poślizg. Punkty dopisują się, gdy drift się kończy.",
        "Drift napełnia też nitro. Na prostej dotknij Turbo (Shift), żeby nagle przyspieszyć.",
        "Ściany i auta mają konsekwencje: uderzenie kosztuje prędkość, mocne obraca cię i kasuje uzbierane combo, a stuknięcie w tył może obrócić rywala. Kałuże w dwóch zakrętach mają mniejszą przyczepność, a pobocze przy torze jest wolne i śliskie. Przejedź dwa okrążenia pierwszy, żeby wygrać.",
      ],
      tips: [
        "Wejdź w zakręt odrobinę wcześniej, dotknij Drift i skręcaj w poślizg. Za duży kąt hamuje; równe 30–40 stopni jest najszybsze.",
        "Zachowaj nitro na długą prostą startową i wyjście z nawrotu, tam działa najdłużej.",
        "Wyprzedzaj po wewnętrznej zakrętu. Stuknięcie rywala w tylny róg go obraca, ale mocne uderzenie kasuje też twoje combo.",
        "Uczysz się? Naciśnij Naucz mnie: Hops zapowiada zakręty i podpowiada, kiedy driftować, a kiedy odpalić turbo. Wyścigi z pomocą to trening, więc nie trafiają do rankingu.",
      ],
      faq: [
        ["Jak driftować w Drift Racing?", "Przytrzymaj Drift (spacja na komputerze), wchodząc w zakręt, i dalej skręcaj do środka. Tył auta zaczyna się ślizgać; trzymaj gaz i kontruj, żeby utrzymać kąt, a potem puść Drift i wyprostuj, żeby odzyskać przyczepność."],
        ["Do czego służy nitro?", "Nitro daje nagły zastrzyk prędkości. Napełnia się podczas driftu, więc im więcej się ślizgasz, tym więcej masz turbo. Dotknij Turbo (Shift) na prostej; wyczerpuje się po kilku sekundach."],
        ["Co się dzieje, gdy się rozbiję?", "Uderzenie w ścianę kosztuje prędkość zależnie od siły uderzenia, a mocne lub skośne uderzenie obraca auto, zabiera nitro i kasuje combo driftu. Auta też się zderzają: pchnięcie od tyłu przesuwa auto z przodu, a uderzenie w tylny róg może je obrócić."],
        ["Czy Drift Racing jest darmowy?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
        ["Jakie są tory i auta?", "Dwa tory: Tor Północ, neonowe miasto nocą z kałużami w dwóch zakrętach, i Miasto Sakura, słoneczne ulice w stylu Tokio. W garażu wybierasz coupé GT, hatchbacka albo muscle cara, każde z własną prędkością, przyspieszeniem i przyczepnością, w ośmiu kolorach."],
        ["Czy mogę grać w tę grę drift ze znajomymi online?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link albo Szybka gra, żeby ścigać się z kimś, kto akurat szuka gry. Na torze może jechać do ośmiu kierowców, każdy wybranym autem, a wolne miejsca zajmują boty Hopsa."],
        ["Czy Drift Racing jest odblokowany?", "Działa w przeglądarce na gamelake.com, bez pobierania, instalacji i konta. Możesz go też zapisać przyciskiem Pobierz offline w odtwarzaczu i grać bez internetu (wyścigi online nadal wymagają połączenia)."],
      ],
    },
    tabletennis: {
      intro:
        "Zagraj w tenisa stołowego online za darmo w neonowym klubie: lasery, publiczność machająca świecącymi pałeczkami i lśniący stół, widziany w 3D zza twojej paletki. Piłka naprawdę leci w górę: odbija się od stołu, zahacza o siatkę i wypada na aut, więc każdy punkt rozgrywasz jak w prawdziwym sporcie. Graj topspinem, podcięciem i rotacją boczną, napełnij pasek mocy i zrób smecz. Wspinaj się w niekończącym się Turnieju przeciw rywalom z własnym stylem albo zagraj z żółwiem Hopsem na poziomie Łatwym, Średnim lub Trudnym.",
      howTo: [
        "Ruszaj paletką na boki oraz do przodu i do tyłu: przesuń w górę, by podejść, w dół, by się cofnąć (na telefonie przeciągnij w dowolnym miejscu ekranu, na komputerze myszką albo strzałkami). Paletka odbija piłkę tam, gdzie ją spotka po odbiciu od stołu, więc podejdź, by wziąć ją wcześnie. Dotknij, kliknij lub naciśnij spację, by zaserwować.",
        "Odbij piłkę tak, żeby odbiła się po drugiej stronie siatki. Środek paletki to bezpieczne odbicie, a krawędź posyła piłkę szeroko i może sprawić, że nie trafi w stół.",
        "Rotacja bierze się z ruchu: pchnij paletkę do przodu w piłkę (przesuń w górę albo trzymaj ↑), żeby zagrać topspin, szybszy, niższy i dłuższy, a cofnij ją (↓), żeby podciąć, wolniej, wyżej i krócej. Przesuń w prawo albo w lewo przy uderzeniu, a piłka poleci w tę stronę z rotacją boczną, skręcając w locie; nawet lekkie cofnięcie daje podcięcie.",
        "Tracisz punkt, gdy twoje uderzenie trafi w siatkę, wyjdzie na aut albo minie stół, lub gdy piłka odbije się dwa razy po twojej stronie. Przesuń na skos (do przodu i w bok) przy uderzeniu, żeby zrobić smecz; twoje odbicia w wymianie napełniają też pasek mocy: gdy jest pełny, dotknij SMECZ (albo naciśnij S), a następne uderzenie będzie szybkim, długim smeczem.",
        "Sety gra się do 11 punktów i trzeba wygrać przewagą 2. Serwis zmienia się co 2 punkty, a od 10:10 po każdym punkcie. Wybierz Turniej albo Łatwy, Średni lub Trudny przeciw Hopsowi.",
      ],
      tips: [
        "Pod presją graj środkiem paletki. Krawędź jest do kończenia punktów: posyła piłkę szeroko, ale właśnie przez nią piłki lądują poza stołem.",
        "Celuj z dala od rywala. Szeroka piłka ściąga go na jedną stronę, a następna może polecieć na drugą.",
        "Mieszaj rotacje. Topspin przylatuje szybko i długo, podcięcie spada krótko i wolno. Zmieniając je, wybijasz rywala z rytmu.",
        "Zachowaj smecz na właściwą piłkę. Pasek napełnia się z każdym odbiciem w wymianie, więc najpierw utrzymaj piłkę w grze, a smeczuj, gdy dobrze stoisz. Smecz bardzo trudno odebrać.",
        "Poznaj rywali z Turnieju: krab Pinch podkręca każde uderzenie, sowa Hoot odbiera wszystko (bądź cierpliwy i graj szeroko), żaba Zap smeczuje wysokie piłki (graj nisko), a lis Dash gra krótkie skróty.",
        "Uczysz się? Naciśnij Naucz mnie: Hops pokaże, gdzie piłka się odbije, i świecący pierścień, w który masz wstawić paletkę, a do tego wyjaśni bezpieczny środek, krawędź i rotację. Gry z pomocą to trening, więc nie trafiają do rankingu.",
      ],
      faq: [
        ["Jak grać w ping ponga online?", "Przesuń paletkę do piłki i odbij ją tak, żeby odbiła się po drugiej stronie. Środek paletki daje bezpieczne odbicie, krawędź pozwala zagrać szeroko, a pchnięcie do przodu lub cofnięcie paletki przy uderzeniu nadaje rotację. Punkt jest twój, gdy rywal nie trafi, zagra w siatkę albo piłka wyjdzie na aut; wygrywa ten, kto pierwszy zdobędzie 11 punktów z przewagą dwóch."],
        ["Czy ping pong i tenis stołowy to to samo?", "Tak. Tenis stołowy to oficjalna nazwa sportu, a ping pong to nazwa potoczna; zasady są takie same. Ta gra się ich trzyma: piłka musi odbić się po drugiej stronie, dwa odbicia po twojej stronie to strata punktu, sety gra się do 11, a serwis zmienia się co 2 punkty."],
        ["Jak nadać piłce rotację?", "Rotacja bierze się z ruchu. Przy uderzeniu pchnij paletkę do przodu w piłkę (przesuń w górę albo trzymaj ↑), żeby zagrać topspin: piłka leci szybciej, niżej i dłużej. Cofnij ją (↓), żeby podciąć: wolniej, wyższym łukiem i krócej. Przesuń w prawo albo w lewo przy uderzeniu, a piłka poleci w tę stronę, skręcając z rotacją boczną."],
        ["Czym jest Turniej?", "Niekończącą się drabinką rywali: pingwin Pip gra wszystkiego po trochu, krab Pinch podkręca każde uderzenie, sowa Hoot odbiera wszystko, żaba Zap smeczuje wysokie piłki, a dalej lis Dash gra krótkie skróty. Co 5. mecz grasz z bossem, DJ-em Octo, do dwóch wygranych setów. Im wyżej jesteś, tym lepsi rywale. Każda wygrana daje od 1 do 3 gwiazdek (3, gdy rywal zdobywa średnio 3 punkty lub mniej w secie, 2 przy 6 lub mniej), a na mapie Turnieju możesz powtórzyć każdy mecz, do którego już doszedłeś."],
        ["Czy mogę zagrać w tenisa stołowego online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym, i wyślij link albo wybierz Szybka gra, żeby zagrać z następną osobą, która szuka rywala. Ty grasz przy bliższym końcu stołu na swoim ekranie, a znajomy na swoim, uderzenie po uderzeniu w czasie rzeczywistym, z tą samą rotacją i smeczami. Do 11, z przewagą 2."],
        ["Czy ta gra w ping ponga jest darmowa?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta. Klub ma własną muzykę, a pełny ekran powiększa stół."],
      ],
    },
    mancala: {
      intro:
        "Zagraj w Mancalę online za darmo na rzeźbionej drewnianej planszy. Weź szklane kamyki z jednego ze swoich dołków i rozsiej je po planszy, po jednej do każdego dołka. Ostatnia w twoim magazynie daje dodatkowy ruch, a w pustym dołku po twojej stronie pozwala zbić kamienie rywala. Zagraj z żółwiem Hops na poziomie łatwym, średnim lub trudnym, ze znajomym na jednym ekranie albo online, albo rozwiąż łamigłówkę dnia.",
      howTo: [
        "Plansza ma dwa rzędy po sześć dołków, w każdym po cztery kamienie, a na obu końcach magazyn. Twoje dołki to dolny rząd, a twój magazyn jest po prawej.",
        "Stuknij jeden ze swoich dołków, żeby wziąć z niego wszystkie kamienie. Rozsiewasz je po jednym do kolejnych dołków: w prawo wzdłuż twojego rzędu, do twojego magazynu i dalej górnym rzędem. Magazyn przeciwnika jest pomijany.",
        "Jeśli ostatni kamień trafi do twojego magazynu, masz kolejny ruch.",
        "Jeśli ostatni kamień wyląduje w pustym dołku po twojej stronie, a dołek naprzeciw ma kamienie, zbijasz je wszystkie i razem ze swoim kamieniem wrzucasz prosto do magazynu.",
        "Gdy jeden rząd jest pusty, gra się kończy, a każdy gracz dorzuca do magazynu kamienie, które zostały po jego stronie. Wygrywa ten, kto ma w magazynie najwięcej kamieni.",
      ],
      tips: [
        "Najpierw szukaj dodatkowych ruchów. Dołek daje kolejny ruch, gdy liczba kamieni równa się jego odległości od magazynu: 1 kamień w dołku obok magazynu, 2 w tym przed nim i tak dalej.",
        "Gdy dołek najbliżej magazynu jest gotowy, zagraj nim wcześnie. Jeśli najpierw ruszysz dalsze dołki, mogą dorzucić do niego kamień i zepsuć dodatkowy ruch.",
        "Pilnuj pustych dołków. Pusty dołek naprzeciw pełnego to bicie, które czeka na ciebie, i dotyczy to też przeciwnika.",
        "Nie zostawiaj dużej kupki naprzeciw pustego dołka przeciwnika. Przesuń ją albo wrzuć kamień do jego pustego dołka, żeby zablokować bicie.",
        "Pod koniec gry zostaw trochę kamieni po swojej stronie. Gdy rząd się opróżni, pozostałe kamienie trafiają do właściciela, więc pełny rząd na końcu to punkty.",
        "Utknąłeś? Wciśnij Naucz mnie: Hops podświetli najlepszy dołek i powie dlaczego, czy to dodatkowy ruch, bicie, czy dołek do obrony. Gry z podpowiedziami liczą się jako trening.",
      ],
      faq: [
        ["Jak grać w Mancalę?", "W swoim ruchu bierzesz wszystkie kamienie z jednego z sześciu twoich dołków i rozsiewasz je po jednym do kolejnych dołków, przeciwnie do ruchu wskazówek zegara, wliczając twój magazyn, ale bez magazynu przeciwnika. Ostatni w magazynie daje kolejny ruch, a w twoim pustym dołku pozwala zbić kamienie naprzeciw. Gra kończy się, gdy jedna strona jest pusta, a wygrywa ten, kto ma najwięcej kamieni."],
        ["Jak wygrać w Mancalę?", "Łącz dodatkowe ruchy, grając dołkami, które kończą dokładnie w twoim magazynie, przygotowuj bicia swoimi pustymi dołkami i chroń duże kupki przed pustymi dołkami przeciwnika. Naucz mnie pokazuje najlepszy ruch i tłumaczy, dlaczego."],
        ["Co się dzieje, gdy ostatni kamień trafi do pustego dołka?", "Jeśli to twój dołek, a ten naprzeciw ma kamienie, zbijasz je i razem ze swoim ostatnim kamieniem wrzucasz do magazynu. Jeśli dołek naprzeciw jest pusty albo pusty dołek jest po stronie przeciwnika, nic się nie dzieje, a twoja tura się kończy."],
        ["Jakie zasady ma ta Mancala?", "Popularne zasady Kalah: 6 dołków po każdej stronie, po 4 kamienie w każdym, dodatkowy ruch za zakończenie w twoim magazynie, bicia z twoich pustych dołków, a na koniec pozostałe kamienie trafiają do magazynu ich właściciela. Pokrewne gry, takie jak Oware czy Congkak, mają własne zasady."],
        ["Co to jest łamigłówka dnia w Mancali?", "Codziennie wszyscy dostają tę samą końcówkę. Ty zaczynasz, a Hops gra bezbłędnie, ale zawsze jest sposób, żeby wygrać. Rozwiąż ją, żeby podtrzymać dzienną serię. Możesz próbować tyle razy, ile chcesz."],
        ["Czy mogę zagrać w Mancalę online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link. Znajomy go otwiera i gra się zaczyna, a stół sprawdza każdy ruch. Szybka gra znajdzie ci losowego przeciwnika, a jeśli nikt nie pojawi się w 20 sekund, jego miejsce zajmie Hops."],
        ["Jak silny jest Hops?", "Na poziomie łatwym Hops często wybiera dołek losowo, więc to dobry start dla dzieci. Średni patrzy trzy ruchy naprzód, a trudny około jedenastu."],
        ["Czy Mancala jest darmowa?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    hearts: {
      intro:
        "Zagraj w kierki online za darmo, w przeglądarce, przeciwko żółwiowi Hops i jego stawowym kumplom Pip i Shelly. Przekaż trzy karty, dokładaj do koloru i unikaj kierów oraz damy pik: każda kier to 1 punkt, a dama to aż 13. Zbierz wszystkie 26, a strzelisz do księżyca. Gra kończy się, gdy ktoś dobije do 100 punktów, a wygrywa ten, kto ma ich najmniej. Wybierz poziom Łatwy, Średni lub Trudny, spróbuj Rozdania dnia albo zagraj w kierki online z 2–4 znajomymi.",
      howTo: [
        "W każdym rozdaniu dostajesz 13 kart. Zanim zaczniesz grać, dotknij 3 kart do przekazania i naciśnij Przekaż. Najpierw podajesz w lewo, potem w prawo, potem naprzeciwko, a co czwarte rozdanie nikt nic nie przekazuje.",
        "Kto ma dwójkę trefl, wykłada ją na początek pierwszej lewy. Potem idziecie w lewo i każdy kładzie jedną kartę.",
        "Musisz dokładać do koloru: jeśli masz kartę w kolorze, którym wyszedł pierwszy gracz, musisz ją zagrać. Jeśli nie masz, możesz położyć dowolną kartę. To twoja szansa, żeby pozbyć się damy pik albo kiera.",
        "Lewę bierze najwyższa karta w kolorze wyjścia, a zwycięzca wychodzi do następnej. Kierami nie można wyjść, dopóki jakaś kier nie padła w wcześniejszej lewie.",
        "Po 13 lewach każda wzięta kier to 1 punkt, a dama pik to 13. Weź wszystkie, a strzelisz do księżyca: ty dostajesz 0, a reszta po 26. Wygrywa ten, kto ma najmniej punktów, gdy ktoś dobije do 100.",
      ],
      tips: [
        "Oddaj damę pik, chyba że masz co najmniej cztery niższe piki, którymi możesz ją osłonić. Oddaj też asa i króla pik: to właśnie one najczęściej ją łapią.",
        "Pozbywaj się krótkiego koloru, na przykład dwóch trefli, żeby szybko go wyczerpać. Gdy ktoś wyjdzie w ten kolor, możesz zrzucić damę albo wysoką kier.",
        "Odpuszczaj lewy: gdy musisz dołożyć do koloru, zagraj najwyższą kartę, która jest jeszcze niższa od zwycięskiej. Tracisz lewę, ale pozbywasz się groźnej karty.",
        "W pierwszej lewie nikt nie może zrzucać punktów, więc to darmowa okazja, żeby wyrzucić swojego najwyższego trefla.",
        "Jeśli nie masz damy, wychodź niskimi pikami. Kto ją trzyma, może być zmuszony ją zagrać, a ty pod nią jesteś bezpieczny.",
        "Patrz na punkty, które każdy gracz zebrał w tym rozdaniu (mała liczba przy wyniku). Jeśli jedna osoba ma wszystkie punkty, weź sam jedną kier, żeby nie strzeliła do księżyca.",
        "Dopiero się uczysz? Naciśnij Naucz mnie: Hops podświetli karty do przekazania albo kartę do zagrania i w jednym zdaniu wyjaśni dlaczego. Gry z nauką to trening, więc nie liczą się jako wygrane.",
      ],
      faq: [
        ["Jak grać w kierki?", "Każdy gracz dostaje 13 kart, przekazuje 3, a potem w każdej lewie kładzie jedną kartę, dokładając do koloru, jeśli może. Każda wzięta kier to 1 punkt, a dama pik to 13. Gdy ktoś dobije do 100 punktów, wygrywa gracz z najmniejszą liczbą punktów."],
        ["Co to znaczy strzelić do księżyca w kierkach?", "Jeśli w jednym rozdaniu weźmiesz wszystkie 13 kierów i damę pik, strzelasz do księżyca: za to rozdanie dostajesz 0 punktów, a każdy inny gracz po 26."],
        ["Ile punktów jest warta dama pik?", "13, czyli tyle, co wszystkie kiery razem. Dlatego większość graczy oddaje ją dalej albo zrzuca w lewie, której nie wygrają."],
        ["Kiedy można wyjść kierem?", "Dopiero gdy kiery zostaną „przełamane”, czyli któraś kier padła we wcześniejszej lewie, bo ktoś nie mógł dołożyć do koloru. Jeśli masz same kiery, możesz wyjść kierem od razu."],
        ["Czym jest Rozdanie dnia?", "Każdego dnia wszyscy dostają to samo rozdanie i te same przekazane karty. Wynik wzorcowy (par) to liczba punktów, które weźmie Hops, grając z twojego miejsca. Weź tyle samo lub mniej, żeby go pobić."],
        ["Czy mogę zagrać w kierki online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym, ustaw 2, 3 lub 4 graczy i wyślij link. Wolne miejsca zajmą Hops i jego stawowi kumple, a stół pilnuje każdego przekazania i ruchu. Szybka gra znajdzie ci innego gracza."],
      ],
    },
    spades: {
      intro:
        "Zagraj w Spades online za darmo w przeglądarce: razem z żółwiem Hops rywalizujesz z Pip i Shelly, licytujesz liczbę lew, a piki zawsze biją pozostałe kolory. Wybierz poziom Łatwy, Średni lub Trudny, spróbuj rozdania dnia albo zagraj ze znajomymi do 500 punktów.",
      howTo: [
        "Każdy dostaje 13 kart. Grasz w parze z Hops, który siedzi naprzeciw ciebie, a Pip i Shelly tworzą drugi zespół. Licytujesz, ile lew weźmiesz (od 1 do 13), albo Nil, czyli zero lew.",
        "Zaczyna gracz po lewej od rozdającego. Dokładaj do koloru wiodącego, a jeśli go nie masz, zagraj dowolną kartę, także pika. Pikiem możesz wyjść dopiero wtedy, gdy ktoś zagra pika na inny kolor.",
        "Lewę bierze najwyższy pik, a jeśli nie padł żaden, najwyższa karta koloru wiodącego.",
        "Wykonany kontrakt daje 10 punktów za każdą zgłoszoną lewę i 1 punkt za każdą nadwyżkę. Przegrany kontrakt kosztuje 10 punktów za zgłoszoną lewę. Nil to +100 lub −100. Wygrywa zespół, który pierwszy zdobędzie 500 punktów (250 w krótkiej grze).",
      ],
      tips: [
        "Policz pewne lewy: asy, chronione króle (z jedną kartą więcej w kolorze) i wysokie piki. Licytuj raczej trochę niżej niż wyżej.",
        "Dopiero się uczysz? Wciśnij Naucz mnie: Hops podpowie licytację lub podświetli kartę do zagrania i w jednym zdaniu wyjaśni dlaczego. Takie gry to trening, więc nie liczą się jako wygrane.",
      ],
      faq: [
        ["Jak grać w Spades?", "Czterech graczy w dwóch parach licytuje, ile lew weźmie. Potem rozgrywacie 13 lew, dokładając do koloru, jeśli możecie, a piki są zawsze atutem. Jeśli twój zespół wykona zgłoszony kontrakt, dostaje 10 punktów za lewę. Wygrywa zespół, który pierwszy zdobędzie 500 punktów."],
        ["Czy mogę zagrać w Spades online ze znajomymi?", "Tak. Wybierz Graj online, potem Zagraj ze znajomym i wyślij link. Pustych miejsc nie zostawiamy: zajmą je Hops i jego koledzy. Szybka gra znajdzie ci innego gracza."],
      ],
    },
    pyramid: {
      intro:
        "Zagraj w Pasjans Piramida online za darmo: 28 odkrytych kart tworzy piramidę z siedmiu rzędów, a ty czyścisz ją, zdejmując pary wolnych kart, które dają razem 13. Król to 13 sam w sobie. Każde rozdanie sprawdził algorytm, więc zawsze da się je wygrać. Wybierz poziom Łatwy, Średni lub Trudny (od niego zależy, ile razy przejdziesz przez talię) albo zagraj w codzienne rozdanie.",
      howTo: [
        "Zdejmij dwie wolne karty, które dają razem 13. As to 1, Walet 11, a Dama 12, więc pary to As+Dama, 2+Walet, 3+10, 4+9, 5+8 i 6+7. Król to 13 sam w sobie: dotknij go, a zniknie.",
        "Karta w piramidzie jest wolna, gdy nic jej nie przykrywa. Zakryte karty są przyciemnione, więc od razu widać, którymi możesz grać.",
        "Dotknij karty, a potem jej pary, albo przeciągnij jedną kartę na drugą. Na poziomie Łatwym pasujące karty do wybranej podświetlają się.",
        "Dotknij talii, żeby odwrócić kartę na stos obok. Wierzchnia karta stosu też bierze udział w grze: zestaw ją z kartą z piramidy albo, jeśli to Król, zdejmij samą.",
        "Gdy talia się skończy, dotknij pustej talii, żeby odwrócić stos i przejść przez niego jeszcze raz: bez limitu na Łatwym, dwa razy na Średnim i w codziennym rozdaniu, raz na Trudnym. Plakietka na talii pokazuje, ile przejść zostało.",
        "Zdejmij wszystkie 28 kart z piramidy, żeby wygrać. Karty, które zostaną w talii, nie mają znaczenia.",
      ],
      tips: [
        "Najpierw łącz karty z piramidy. Karty ze stosu wracają przy kolejnym przejściu przez talię, a karty z piramidy znikają tylko wtedy, gdy je sparujesz.",
        "Pracuj od dolnych rzędów w górę: każda dolna karta przykrywa dwie nad sobą, więc oczyszczenie dołu odsłania najwięcej kart.",
        "Zanim zdejmiesz parę, zobacz, co odsłoni. Jeśli możliwe są dwie pary, wybierz tę, która uwolni więcej kart albo te, których potrzebujesz.",
        "Uważaj na karty z tej samej pary, które się nawzajem blokują, np. 4 leżąca na jedynej 9. Zostają ci wtedy tylko pozostałe 4 i 9, więc nie marnuj ich gdzie indziej.",
        "Na Średnim i Trudnym użyj karty ze stosu, gdy pasuje: gdy skończą ci się przejścia, już nie wróci.",
        "Utknąłeś? Naciśnij Naucz mnie: Hops pyta algorytm o ruch, po którym rozdanie nadal da się wygrać, podświetla go i wyjaśnia w jednym zdaniu, dlaczego. Jeśli nie ma już drogi do wygranej, radzi cofnąć kilka ruchów.",
      ],
      faq: [
        ["Jak grać w Pasjans Piramida?", "Zdejmuj pary wolnych kart, które dają razem 13 (As to 1, Walet 11, Dama 12). Króle zdejmujesz pojedynczo. Odwracaj karty z talii, gdy potrzebujesz nowych par, i zdejmij wszystkie 28 kart z piramidy, żeby wygrać."],
        ["Które karty dają 13 w Pasjansie Piramida?", "As i Dama, 2 i Walet, 3 i 10, 4 i 9, 5 i 8, 6 i 7. Król jest wart 13 sam w sobie."],
        ["Czy każdy Pasjans Piramida da się wygrać?", "Nie, wielu losowych rozdań nie da się rozwiązać. Każde rozdanie w GameLake sprawdził algorytm według zasad danego poziomu, więc każde da się wygrać."],
        ["Ile razy mogę przejść przez talię?", "Bez limitu na Łatwym, dwa razy na Średnim i w codziennym rozdaniu oraz raz na Trudnym."],
        ["Co to jest codzienna Piramida?", "Każdy dostaje codziennie to samo rozdanie, grane według zasad poziomu Średniego. Rozwiąż je, żeby podtrzymać codzienną serię, i porównaj swój czas ze znajomymi."],
        ["Czy Pasjans Piramida jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez rejestracji."],
      ],
    },
    toepen: {"intro": "Zagraj w Toepen za darmo online: to holenderska gra barowa, w której liczy się tylko ostatnia lewa, a blef to połowa zabawy. Grasz z Pip, Hops i Shelly, każdy ma cztery karty: weź czwartą lewę, a wszyscy pozostali dostaną punkty karne. Pukaj (Toep!), by podbić stawkę, i obserwuj, kto gra dalej, a kto pasuje. Kto osiągnie limit, odpada; wygrywa ostatni w grze. Poziomy od łatwego do trudnego albo Toepen online ze znajomymi.", "howTo": ["32 karty, od 7 do asa. Każdy dostaje 4 karty i gra na siebie; gra toczy się w lewo.", "Kolejność kart w każdym kolorze: 10, 9, 8, 7, as, król, dama, walet. 10 jest najwyższa, walet najniższy. Nie ma atutów.", "Dokładaj do koloru, jeśli możesz; w przeciwnym razie zagraj dowolną kartę. Lewę bierze najwyższa karta w kolorze wyjścia, a jej zwycięzca wychodzi do następnej.", "Liczy się tylko czwarta lewa: kto ją weźmie, wygrywa rozdanie, a wszyscy pozostali nadal w grze dostają punkty karne równe stawce.", "W swojej kolejce możesz zapukać (Toep!): stawka rośnie o 1. Pozostali grają dalej albo pasują; pasując, dostają stawkę sprzed puknięcia. Nie można pukać dwa razy z rzędu.", "Brudne pranie (vuile was): jeśli wszystkie cztery karty to asy i figury, możesz je pokazać i przed rozpoczęciem gry wziąć cztery nowe.", "Po osiągnięciu 10 punktów karnych (lub 15) odpadasz. Wygrywa ostatni gracz w grze."], "tips": ["Najmocniejszą kartę zachowaj na ostatnią lewę, a pierwszych trzech użyj, by pozbyć się słabych.", "Wzięcie trzeciej lewy daje wyjście do ostatniej: z dziesiątką na ręku to często całe rozdanie.", "Pukaj, gdy masz dziesiątkę w kolorze, którym możesz wyjść, albo by blefem wystraszyć rywali, gdy stawka jest jeszcze niska.", "Pasuj wcześnie, gdy stawka jest niska, a karty słabe; gra dalej ze słabą ręką może kosztować kilka punktów naraz.", "Obserwuj, kto pasuje: gdy mocni gracze odpadną z rozdania, średnia karta może wziąć ostatnią lewę.", "Dopiero się uczysz? Naciśnij Naucz mnie: Hops podpowie, czy pukać, grać dalej czy pasować, albo podświetli kartę do zagrania, z uzasadnieniem w jednym zdaniu."], "faq": [["Jak się gra w Toepen?", "Każdy dostaje cztery karty i gra cztery lewy, dokładając do koloru, gdy może. Liczy się tylko ostatnia lewa: jej zwycięzca wygrywa rozdanie, a pozostali dostają punkty karne. W swojej kolejce każdy może zapukać, by podbić stawkę; pozostali grają dalej albo pasują. Odpada się przy 10 punktach karnych, a wygrywa ostatni w grze."], ["Jaka jest najwyższa karta w Toepen?", "Dziesiątka. Kolejność to 10, 9, 8, 7, as, król, dama, walet, więc walet jest najniższą kartą."], ["Co znaczy pukać (toepen)?", "Puknięcie podbija stawkę o jeden punkt. Pozostali decydują, czy grać dalej, ryzykując wyższą stawkę, czy spasować i dostać stawkę sprzed puknięcia."], ["Co to jest brudne pranie (vuile was)?", "Ręka złożona wyłącznie z asów, króli, dam i waletów. Przed rozpoczęciem gry możesz ją pokazać i wziąć cztery nowe karty."], ["Czy mogę zagrać w Toepen online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link. Może grać od dwóch do czterech osób; puste miejsce zajmie Hops."], ["Czy Toepen jest darmowe?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i rejestracji."]]},
    plump: {"intro": "Zagraj w Oh Hell za darmo online. To gra karciana, w której deklarujesz dokładnie, ile lew weźmiesz. Zmierz się z Pipem, Hopsem i Shelly: w każdej rundzie rozdaje się o jedną kartę mniej, od 10 do 1 i z powrotem. Policz swoje lewy, zadeklaruj je i weź dokładnie tyle: jedna lewa za dużo boli tak samo jak jedna za mało. Graj w Oh Hell z odkrytym atutem albo przełącz się na szwedzki Plump (bez atutu) lub holenderski Boerenbridge, solo albo online ze znajomymi.", "howTo": ["Zwykła talia 52 kart, as najwyższy. Każdy gra na własną rękę, a kolejka idzie w lewo.", "W 1. rundzie każdy dostaje 10 kart, w 2. rundzie 9 i tak do 1, potem z powrotem do 10 (19 rund, a w krótkiej grze 10).", "Kolejna karta z talii zostaje odkryta: jej kolor jest atutem w tej rundzie (w Plump nie ma atutu).", "Zaczynając od gracza na lewo od rozdającego, każdy deklaruje, ile lew weźmie. Rozdający deklaruje jako ostatni i nie może dopełnić sumy deklaracji do liczby lew.", "Dokładaj do koloru, jeśli masz; jeśli nie, rzucaj dowolną kartę. Lewę bierze najwyższy atut, a bez atutu najwyższa karta w kolorze wyjścia.", "Weź dokładnie tyle lew, ile zadeklarowałeś, a dostaniesz 10 punktów plus liczbę lew. Pudło, nawet o jedną lewę, to zero punktów w tej rundzie.", "Po ostatniej rundzie wygrywa najwyższa suma punktów."], "tips": ["Asy i wysokie atuty licz jako pewne lewy; króla tylko wtedy, gdy ma towarzystwo w kolorze, albo w małych rękach.", "Przy ręce z samych niskich kart zero to często najlepsza deklaracja: wtedy pozbywaj się najwyższych kart, gdy nie możesz wygrać.", "Gdy masz już swoje lewy, odpuszczaj: rzucaj pod zwycięską kartę i oddawaj wysokie karty na cudze lewy.", "Ograniczenie rozdającego sprawia, że ktoś przy stole musi spudłować: patrz, kto potrzebuje lew, a kto żadnej nie chce.", "Uczysz się? Naciśnij Naucz mnie: Hops podpowie deklarację z uzasadnieniem albo podświetli kartę do zagrania."], "faq": [["Jak się gra w Oh Hell?", "W każdej rundzie wszyscy dostają tyle samo kart i deklarują, ile lew wezmą. Potem rozgrywa się lewy, dokładając do koloru, gdy się da. Punkty dostają tylko ci, którzy wezmą dokładnie tyle, ile zadeklarowali: 10 plus liczba lew. Liczba kart zmienia się z rundy na rundę, a na końcu wygrywa najwyższa suma."], ["Dlaczego rozdający nie może zadeklarować dowolnej liczby?", "Rozdający deklaruje jako ostatni i nie może sprawić, żeby suma deklaracji była równa liczbie lew. Dzięki temu w każdej rundzie co najmniej jedna osoba przy stole spudłuje."], ["Czym jest Plump?", "To szwedzka wersja: bez atutu, wychodzi gracz z najwyższą deklaracją, trafiona deklaracja daje 10 plus lewy, a udane zero daje 5 punktów. Nietrafiona deklaracja to plump."], ["Czym jest Boerenbridge?", "To holenderska wersja: odkryty atut, 10 punktów plus 2 za każdą lewę przy trafionej deklaracji i minus 2 za każdą lewę różnicy."], ["Czy mogę grać online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link. Może grać od dwóch do czterech osób, a puste miejsca zajmuje Hops. Gospodarz wybiera zasady i długość gry."], ["Czy to jest za darmo?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i rejestracji."]]},
    klaverjassen: {"intro": "Graj w Klaverjassen za darmo online – holenderską kawiarnianą grę w karty – razem z żółwiem Hops jako partnerem, przeciwko Pip i Shelly. Wybieraj atut, dokładaj do koloru, przebijaj atutem i zbieraj roem za sekwencje, stuk i cztery jednakowe karty w lewie. Drużyna, która wybrała atut, musi zdobyć ponad połowę punktów, inaczej jest nat. Rozegraj pełną partię 16 rozdań (lub 8) według zasad Rotterdam albo Amsterdam, od poziomu łatwego do trudnego, albo graj w Klaverjassen online ze znajomymi.", "howTo": ["32 karty, od siódemki do asa. Ty i Hops (naprzeciwko siebie) gracie przeciwko Pip i Shelly. Każdy dostaje 8 kart, a gra toczy się w lewo.", "Losowany jest kolor. Po kolei każdy gracz może zagrać nim jako atutem albo spasować. Jeśli spasują wszyscy czterej, pierwszy gracz (po lewej od rozdającego) musi wybrać inny kolor. Przy opcji Przymus pierwszy gracz zawsze wybiera sam.", "Dokładaj do koloru. Gdy wyszedł atut, dołóż wyższy atut, jeśli masz. Jeśli nie masz koloru, musisz przebić atutem, a gdy ktoś już przebił – przebić jeszcze wyżej. Niższy atut możesz dać tylko wtedy, gdy masz same atuty.", "Zasady Rotterdam: zawsze przebijaj atutem, gdy nie możesz dołożyć do koloru. Zasady Amsterdam: gdy lewę bierze Twój partner, możesz zagrać dowolną kartę.", "Atuty: W 20, 9 14, A 11, 10 10, K 4, D 3. Pozostałe kolory: A 11, 10 10, K 4, D 3, W 2. Ostatnia lewa daje 10 punktów więcej: razem 162.", "Roem w lewie dostaje ten, kto ją bierze: trzy karty po kolei 20, cztery po kolei 50, król i dama atutu (stuk) 20, cztery asy, dziesiątki, króle lub damy 100, cztery walety 200.", "Drużyna, która wybrała atut, musi zdobyć ponad połowę wszystkich punktów, razem z roem, inaczej jest nat: rywale dostają 162 punkty plus całe roem. Wzięcie wszystkich 8 lew to pit: 100 roem więcej. Po 16 rozdaniach wygrywa drużyna z wyższą sumą."], "tips": ["Graj, mając waleta atutowego i co najmniej dwa inne atuty, najlepiej dziewiątkę. Bez waleta potrzebujesz bardzo mocnej ręki.", "Gdy to Twoja drużyna wybrała atut, wychodź atutami na początku, żeby wyciągnąć je rywalom, a potem zbieraj asy.", "Gdy Hops na pewno bierze lewę, dorzuć punkty: dziesiątkę lub asa, którego możesz oddać, albo kartę tworzącą roem.", "Uważaj na roem, gdy lewę bierze druga drużyna: nie dawaj im sekwencji ani stuka, jeśli możesz zagrać coś innego.", "Licz atuty: jest ich 8. Gdy wyjdą walet i dziewiątka, Twój as atutowy jest najwyższy.", "Dopiero się uczysz? Naciśnij Naucz mnie: Hops podpowie, czy grać, czy pasować, albo podświetli kartę do zagrania i w jednym zdaniu wyjaśni dlaczego. Gry z podpowiedziami to trening, więc nie liczą się jako wygrane."], "faq": [["Jak się gra w Klaverjassen?", "Klaverjassen to gra dla czterech osób w dwóch drużynach, rozgrywana 32 kartami. Jedna drużyna wybiera atut, potem wszyscy rozgrywają 8 lew, dokładając do koloru, a gdy nie mogą – przebijając atutem. Punkty za karty dają 162 na rozdanie, plus roem. Drużyna, która wybrała atut, musi zdobyć ponad połowę, a po 16 rozdaniach wygrywa drużyna z największą liczbą punktów."], ["Co to jest roem w Klaverjassen?", "Premia punktowa za układy w jednej lewie, dla drużyny, która ją bierze: trzy karty po kolei w jednym kolorze 20, cztery po kolei 50, król i dama atutu (stuk) 20, cztery asy, dziesiątki, króle lub damy 100, cztery walety 200. Kolejność w sekwencjach: 7 8 9 10 W D K A."], ["Co znaczy nat?", "Jeśli drużyna, która wybrała atut, nie zdobędzie ponad połowy wszystkich punktów (karty plus roem), jest nat: w tym rozdaniu nie dostaje nic, a przeciwnicy dostają wszystkie 162 punkty plus całe roem."], ["Co to jest pit?", "Wzięcie wszystkich 8 lew. Pit daje 100 roem ponad 162 punkty za karty."], ["Czym różnią się zasady Rotterdam i Amsterdam?", "Według zasad Rotterdam zawsze musisz przebić atutem, gdy nie możesz dołożyć do koloru. Według zasad Amsterdam nie musisz przebijać, gdy lewę już bierze Twój partner. W obu wariantach nie wolno dać niższego atutu, chyba że zostały Ci same atuty."], ["Czy mogę grać w Klaverjassen online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link. Przy czterech osobach grają dwie drużyny; przy dwóch lub trzech wolne miejsca zajmują Hops i jego koledzy. Gry online mają 8 rozdań (16, jeśli gospodarz tak wybierze), według zasad Rotterdam lub Amsterdam."], ["Czy Klaverjassen jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i rejestracji."]]},
    belote: {
      intro:
        "Zagraj w Belote online za darmo, w klasyczną francuską grę karcianą, w której Hops jest twoim partnerem przeciwko Pip i Shelly. Wybierz poziom Łatwy, Średni lub Trudny, włącz annonces, jeśli chcesz, albo zagraj w Belote online ze znajomymi.",
      howTo: [
        "32 karty, od 7 do asa. Ty i Hops (naprzeciwko) gracie przeciwko Pip i Shelly. Każdy dostaje 5 kart, jedna leży odkryta.",
        "Weź kolor odkrytej karty jako atut albo spasuj. Jeśli wszyscy spasują, w drugiej rundzie możesz wskazać inny kolor.",
        "Dokładaj do koloru. Jeśli nie możesz, bij atutem, chyba że lewę bierze Hops. Gra toczy się w prawo.",
        "Atuty: walet 20, 9 14, as 11, 10 10, król 4, dama 3. Inne kolory: as 11, 10 10, król 4, dama 3, walet 2. W sumie 162 punkty. Kto wziął, musi zdobyć więcej niż obrońcy, inaczej jest dedans. Pierwsza drużyna do 1000 wygrywa.",
      ],
      tips: [
        "Bierz, gdy masz waleta atutowego i co najmniej dwa inne atuty, najlepiej dziewiątkę lub asa.",
        "Uczysz się? Naciśnij Naucz mnie: Hops podpowie, czy brać, czy pasować, albo podświetli kartę do zagrania. Gry z podpowiedziami to trening, więc nie liczą się jako wygrane.",
      ],
      faq: [
        ["Jak grać w Belote?", "W Belote grają cztery osoby w dwóch drużynach, na 32 kartach. Po licytacji, w której wybiera się atut, rozgrywacie 8 lew: dokładacie do koloru, a gdy nie możecie, bijecie atutem. W jednym rozdaniu jest 162 punkty, a drużyna, która wzięła atut, musi zdobyć ich więcej niż przeciwnicy. Pierwsza drużyna do 1000 punktów wygrywa."],
        ["Czy mogę zagrać w Belote online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link. Jeśli jest was czworo, gracie dwóch na dwóch, a jeśli dwoje lub troje, puste miejsca zajmują Hops i jego koledzy. Gry online toczą się do 500 punktów."],
      ],
    },
    chinesecheckers: {
      intro:
        "Zagraj w chińskie warcaby online za darmo w 2, 3, 4 lub 6 osób: naciśnij Graj, a gra znajdzie ci rywali, albo grajcie wszyscy na jednym urządzeniu. Przeskocz dziesięcioma kulkami przez sześcioramienną gwiazdę i jako pierwszy zapełnij trójkąt po drugiej stronie. Zagrasz też online ze znajomymi: wyślij swój kod, a dołączą z dowolnego telefonu lub komputera.",
      howTo: [
        "Wybierz 2, 3, 4 lub 6 graczy i naciśnij Graj w środku gwiazdy: ramię każdego gracza zapala się, gdy siada. Jedno urządzenie pozwala grać wszystkim na jednym telefonie lub komputerze.",
        "W swojej turze przesuń jedną kulkę: dotknij jej (albo ją przeciągnij), potem dotknij złotego pierścienia. Gdy wybierzesz skok, każdy skok łańcucha ma na planszy swój numer.",
        "Krok przesuwa kulkę na puste pole tuż obok. Skok przenosi ją nad jedną kulką dowolnego koloru na puste pole tuż za nią.",
        "Po skoku możesz skakać dalej z miejsca, w którym wylądujesz, tyle razy, ile się da, w dowolnym kierunku. Przeskoczone kulki zostają na planszy: nic się nie zbija.",
        "Wygrywa ten, kto pierwszy zapełni trójkąt naprzeciwko swojego startu. Jeśli w twoim celu nadal siedzą kulki rywala, wygrywasz, gdy wszystkie pola tam są zajęte i co najmniej jedna kulka jest twoja.",
      ],
      tips: [
        "Buduj drabinki: kulki w linii, co jedno pole, pozwalają łączyć długie skoki przez całą gwiazdę.",
        "Nie zostawiaj maruderów. Kulka utknięta z tyłu kosztuje na końcu mnóstwo wolnych kroków.",
        "Kulki rywali też są dobrymi stopniami: przeskoczyć można kulkę dowolnego koloru.",
        "Najpierw zapełnij daleki czubek celu, żeby kulki z tyłu miały jeszcze miejsce.",
        "Wyprowadź kulki z trójkąta startowego jak najwcześniej: według nowoczesnej zasady kulki zostawione w domu mogą pomóc rywalowi skończyć.",
        "Nie wiesz, co dalej? Naciśnij Naucz mnie, a Hops pokaże dobry ruch i wyjaśni dlaczego, np. o ile rzędów do przodu zaprowadzi cię seria skoków.",
        "Żeby zagrać ze znajomymi online, wyślij kod z ekranu startowego: jest gotowy od razu po otwarciu strony. Każda tura ma zegar, a gdy ktoś wyjdzie, jego miejsce zajmie inny gracz.",
      ],
      faq: [
        ["Jak grać w chińskie warcaby?", "Każdy gracz ma 10 kulek w jednym ramieniu gwiazdy. Ruszacie się na zmianę jedną kulką: krokiem na sąsiednie pole albo skokami nad pojedynczymi kulkami na puste pola za nimi, tyle razy z rzędu, ile się da. Wygrywa ten, kto pierwszy zapełni przeciwległe ramię."],
        ["Czy można skakać przez własne kulki?", "Tak. Możesz przeskoczyć dowolną pojedynczą kulkę, swoją lub rywala, o ile pole tuż za nią jest puste. Nic się nie zbija."],
        ["Czy można zrobić krok, a potem skok w jednej kolejce?", "Nie. Kolejka to albo jeden krok, albo jeden lub kilka skoków z rzędu. Po kroku twoja tura się kończy."],
        ["Co, jeśli rywal zostawi kulki w moim trójkącie docelowym?", "GameLake stosuje popularną, nowoczesną zasadę przeciw blokowaniu: wygrywasz, gdy tylko wszystkie pola twojego trójkąta docelowego są zajęte i co najmniej jedna z tych kulek jest twoja. Zaparkowanie kulek w czyimś celu nie powstrzyma go przed wygraną."],
        ["Czy kulka może znowu opuścić trójkąt docelowy?", "Nie. Gdy kulka dotrze do twojego trójkąta docelowego, nadal może się w nim poruszać, ale nie może z niego wyjść."],
        ["Ile osób może grać?", "Dwie, trzy, cztery lub sześć. Dwoje graczy zaczyna naprzeciwko siebie, trzech zajmuje co drugie ramię, czterech dwie przeciwległe pary, a sześciu wypełnia całą gwiazdę. Karta każdego gracza stoi przy jego ramieniu, z dziesięcioma kropkami na kulki, które już dotarły."],
        ["Czy chińskie warcaby pochodzą z Chin?", "Nie. Wymyślono je w Niemczech w 1892 roku jako Stern-Halma, gwiaździstą wersję starszej gry Halma. Nazwę Chinese Checkers nadali im amerykańscy sprzedawcy pod koniec lat 20."],
        ["Z kim gram?", "Naciśnij Graj, a gra znajdzie rywali dla wybranej liczby graczy. Każda partia to nowi gracze na twoim poziomie. Wybierz Jedno urządzenie, żeby grać ze znajomymi na jednym ekranie; tam Hops może pokazać ci dobry ruch."],
        ["Czy mogę zagrać w chińskie warcaby online ze znajomymi?", "Tak. Wyślij kod albo link z ekranu startowego; przy jednym stole może usiąść do sześciu osób. Konto nie jest potrzebne."],
        ["Czy chińskie warcaby są darmowe?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta. Jeśli wyjdziesz w trakcie, gra się zapisze."],
      ],
    },
    batak: {
      intro:
        "Zagraj w Batak online za darmo w przeglądarce: to popularna turecka gra karciana w lewy, w której grasz z żółwiem Hopsem i jego przyjaciółmi ze stawu, Shelly i Pip. Wybierz Batak z licytacją (İhaleli Batak) albo w parach (Eşli Batak), ustaw poziom Łatwy, Średni lub Trudny, a jeśli znasz Spades albo Wista, od razu poczujesz się jak w domu.",
      howTo: [
        "Każdy dostaje 13 kart. Gra toczy się w prawo (przeciwnie do ruchu wskazówek zegara), a licytację zaczyna gracz po prawej od rozdającego.",
        "W licytacji podajesz, ile lew weźmiesz, więcej niż poprzednik, albo pasujesz. Stawki zaczynają się od 4 (w parach od 7) i sięgają 13.",
        "Kto wygra licytację, wybiera atu i wychodzi pierwszy. Dokładasz do koloru, a jeśli możesz, bijesz wyższą kartą. Bez koloru musisz zagrać atu, a bez atu dowolną kartę. Atu możesz wyjść dopiero wtedy, gdy ktoś już je zagrał, chyba że masz same atu.",
        "Lewę bierze najwyższe atu albo najwyższa karta w kolorze wyjścia, a każda lewa to 1 punkt. Licytujący, który weźmie co najmniej tyle lew, ile zapowiedział, zapisuje wszystkie swoje lewy. Jeśli mu się nie uda, traci stawkę. Pozostali zapisują swoje lewy.",
      ],
      tips: [
        "Licz lewy, przyjmując swój najdłuższy kolor za atu: asy, króle z asem obok, najwyższe atu i po jednej lewie za każde atu ponad pięć. Licytuj tylko tyle, ile naprawdę policzysz.",
        "Uczysz się? Wciśnij Naucz mnie: Hops podpowie stawkę, atu albo kartę do zagrania i w jednym zdaniu wyjaśni dlaczego. Gry z podpowiedziami to trening, więc nie liczą się jako wygrane.",
      ],
      faq: [
        ["Jak grać w Batak?", "Czterech graczy dostaje po 13 kart i licytuje, ile lew weźmie. Kto da najwięcej, wybiera atu i wychodzi pierwszy. Musisz dokładać do koloru i bić kartę ze stołu, jeśli możesz, a bez koloru grasz atu. Licytujący zapisuje wzięte lewy, jeśli wypełni stawkę, a jeśli nie, traci ją. Pozostali zapisują swoje lewy."],
        ["Czy mogę zagrać w Batak online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym, ustaw 2, 3 lub 4 graczy i wyślij link. Puste miejsca zajmą przyjaciele Hopsa ze stawu, a stół pilnuje poprawności każdej licytacji i karty."],
      ],
    },
    farkle: {
      intro:
        "Zagraj w Farkle online za darmo, klasyczną grę w kości, w której liczy się ryzyko. Znasz ją też jako Zilch albo 10 000. Rzucasz sześcioma kośćmi, odkładasz te, które punktują, i decydujesz: rzucić jeszcze raz po więcej punktów czy zbankować, zanim Farkle zabierze ci całą turę. Ścigaj się z żółwiem Hopsem i jego kumplami do 10 000, graj na jednym telefonie we 2 do 4 osób albo zagraj w Farkle online ze znajomymi.",
      howTo: [
        "Wybierz Łatwy, Średni lub Trudny, żeby grać z 1 do 3 botami, albo Znajomi, żeby podawać sobie jedno urządzenie we 2 do 4 osób. Ustaw liczbę graczy i naciśnij Start.",
        "Naciśnij Rzuć, żeby rzucić sześcioma kośćmi, a potem stuknij kości, które punktują, żeby je odłożyć: każda jedynka to 100, każda piątka to 50, a trzy takie same kości to oczka × 100 (trzy jedynki to 1000). Stuknij jedną kość z trójki, a wybierzesz od razu wszystkie trzy.",
        "Większe układy dają więcej punktów: cztery, pięć lub sześć takich samych kości to 1000, 2000 lub 3000, a strit 1–6, trzy pary albo czwórka plus para to 1500. Dwie trójki dają 2500. Stuknij ? obok sumy tury, żeby zobaczyć pełną listę.",
        "Potem naciśnij Rzuć, żeby rzucić pozostałymi kośćmi, albo Bank, żeby dodać punkty z tury do wyniku. Rzut bez punktujących kości to Farkle i tracisz całą turę. Jeśli punktuje wszystkie sześć kości, masz gorące kości: rzucasz znowu wszystkimi sześcioma.",
        "Kto pierwszy dobije do 10 000, ustawia cel, a reszta dostaje jeszcze jedną turę, żeby go pobić. Wygrywa najwyższy wynik. W trybie Codziennie wszyscy dostają te same kości: zdobądź jak najwięcej punktów w 5 turach i pokonaj Hopsa.",
      ],
      tips: [
        "Przy 6 lub 5 kościach rzucaj dalej: Farkle zdarza się tylko w ok. 2% albo 8% rzutów. Przy 2 kościach to już 44%, a przy 1 kości 67%, więc bankuj, chyba że tura jest jeszcze mała.",
        "Nie musisz zostawiać każdej punktującej kości. Jeśli masz 1 i 5, zostaw samą jedynkę: do rzutu zostaje ci pięć kości zamiast czterech, więc jest bezpieczniej i średnio punktuje się więcej.",
        "Przegrywasz pod koniec gry? Ryzykuj odważniej. Masz sporą przewagę? Bankuj mniejsze tury i niech to inni cię gonią.",
        "W ostatniej rundzie musisz pobić lidera, więc rzucaj, aż go przeskoczysz. Zbankowanie za mało to to samo, co przegrana.",
        "Włącz Naucz mnie, a Hops podpowie ci, które kości zostawić i czy rzucać, czy bankować, razem z szansą na Farkle.",
        "Wolisz zasadę domową, że pierwszy bank musi mieć co najmniej 500 punktów? Włącz 500, zanim naciśniesz Start.",
        "Żeby zagrać ze znajomymi online, otwórz Online, wybierz Zagraj ze znajomym, ustaw 2, 3 lub 4 graczy i wyślij link. Hops może zająć puste miejsca. Kośćmi dla wszystkich rzuca stół, więc nikt nie oszuka, a na każdy ruch jest 30 sekund.",
      ],
      faq: [
        ["Jak grać w Farkle?", "Rzucasz sześcioma kośćmi i odkładasz co najmniej jedną punktującą. Potem albo rzucasz resztą, żeby powiększyć turę, albo bankujesz punkty. Jeśli w rzucie nie ma nic punktującego, to Farkle i punkty z tury przepadają. Kto pierwszy osiągnie 10 000, uruchamia ostatnią rundę, a wygrywa najwyższy wynik."],
        ["Za co są punkty w Farkle?", "Każda jedynka to 100, a każda piątka to 50. Trzy takie same kości to oczka × 100, a trzy jedynki to 1000. Cztery, pięć i sześć takich samych kości to 1000, 2000 i 3000. Strit 1–6, trzy pary albo czwórka plus para to 1500, a dwie trójki to 2500. Punktujące kości muszą pochodzić z tego samego rzutu."],
        ["Co to jest Farkle?", "To rzut, w którym żadna kość nie punktuje: bez jedynki, bez piątki, bez trzech takich samych i bez układu z sześciu kości. Twoja tura kończy się od razu, a wszystkie punkty odłożone w tej turze przepadają."],
        ["Co to są gorące kości?", "Kiedy w jednej turze odłożysz wszystkie sześć kości jako punktujące, zbierasz je i rzucasz znowu sześcioma, zachowując zdobyte punkty. Możesz tak grać dalej, dopóki nie trafisz na Farkle."],
        ["Jaka jest szansa na Farkle?", "Zależy od liczby kości w rzucie: ok. 2,3% przy 6 kościach, 7,7% przy 5, 15,7% przy 4, 27,8% przy 3, 44,4% przy 2 i 66,7% przy 1."],
        ["Czy Farkle to to samo co Zilch albo 10 000?", "Tak, to nazwy tej samej rodziny gier w kości, a punktacja różni się nieco w zależności od stołu. GameLake używa najpopularniejszej współczesnej punktacji: do 10 000 i z ostatnią rundą."],
        ["Jak mądry jest Hops?", "Na Łatwym gra na wyczucie i bankuje mniej więcej przy ustalonych progach. Na Średnim zostawia każdą punktującą kość i bankuje, gdy tak wynika ze średniej liczby punktów. Na Trudnym gra o wygraną: czasem zostawia mniej kości, żeby rzucić więcej, a decyzja o banku zależy od liczby kości i wyników wszystkich graczy."],
        ["Czy mogę zagrać w Farkle online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym, ustaw od 2 do 4 graczy i wyślij link. Znajomi stukają w niego i dołączają z dowolnego telefonu albo komputera, bez aplikacji i bez konta. Szybka gra znajdzie ci za to losowego przeciwnika."],
        ["Czy Farkle jest darmowe?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie albo komputerze, bez pobierania i bez konta. Jeśli wyjdziesz w środku partii, gra się zapisze."],
      ],
    },
    shutthebox: {
      intro:
        "Zagraj w Zamknij pudełko online za darmo: rzucasz dwiema kośćmi i zamykasz klapki, których suma równa się wynikowi rzutu, aż nic już nie pasuje. Otwarte klapki to twój wynik, więc im mniej, tym lepiej, a zamknięcie wszystkich klapek od razu daje wygraną. Graj solo, z Hopsem i znajomymi, na jednym telefonie, online albo w codzienną rundę z kośćmi.",
      howTo: [
        "Rzuć kośćmi. Dopóki otwarta jest którakolwiek klapka od 7 w górę, rzucasz dwiema kośćmi. Gdy wszystkie są zamknięte, możesz wybrać jedną kość lub dwie.",
        "Stuknij otwarte klapki, których suma dokładnie równa się wynikowi rzutu. Możesz użyć ich tyle, ile chcesz (9 to 9, 8+1, 5+4 albo 6+2+1).",
        "Rzucaj dalej i zamykaj klapki. Gdy żadne otwarte klapki nie dają sumy twojego rzutu, runda się kończy.",
        "Twój wynik to suma klapek, które zostały otwarte. Każdy gra jedną rundę, a wygrywa najniższy wynik.",
        "Zamknij wszystkie klapki, a zamkniesz pudełko: wynik 0 i natychmiastowa wygrana. Długie pudełko ma klapki od 1 do 12 i jest trudniejsze.",
      ],
      tips: [
        "Zamykaj najpierw wysokie klapki. 9 albo 8 zamkniesz tylko wysokim rzutem, a niskie klapki da się łączyć na wiele sposobów.",
        "Gdy rzut daje ci wybór, trzymaj otwarte klapki rozrzucone, żeby jak najwięcej kolejnych rzutów nadal pasowało.",
        "Gdy 7, 8 i 9 są zamknięte, rzucaj jedną kością, jeśli wszystkie otwarte klapki to 6 lub mniej: małe sumy pasują znacznie częściej.",
        "Licz, co zostało: runda zakończona na 4 jest lepsza niż na 12, więc nawet jeśli nie zamkniesz pudełka, liczy się każda klapka.",
        "Utknąłeś? Stuknij Naucz mnie: Hops pokaże najlepsze klapki do twojego rzutu i powie, jak często następny rzut nadal będzie pasował.",
      ],
      faq: [
        ["Jak grać w Zamknij pudełko?", "Rzuć dwiema kośćmi i zamknij otwarte klapki, których suma równa się wynikowi, jedną lub kilka. Rzucaj, aż nic nie będzie pasować. Otwarte klapki to twój wynik, a wygrywa najniższy."],
        ["Kiedy można rzucać jedną kością?", "W GameLake możesz rzucać jedną kością, gdy 7, 8 i 9 są już zamknięte (oraz klapki powyżej nich w długim pudełku). Wcześniej zawsze rzucasz dwiema."],
        ["Co znaczy zamknąć pudełko?", "To zamknąć wszystkie klapki. Twój wynik to 0 i od razu wygrywasz, niezależnie od wyników pozostałych graczy."],
        ["Jaka jest najlepsza strategia?", "Zamykaj najwyższe klapki, jakie możesz, trzymaj otwarte różne liczby i przełącz się na jedną kość, gdy zostaną same małe klapki. Naucz mnie pokaże najlepszy ruch przy każdym rzucie."],
        ["Czy mogę zagrać w Zamknij pudełko ze znajomymi?", "Tak. Podawajcie sobie telefon (2-4 graczy na jednym ekranie) albo wybierz Online i wyślij link. Możesz też zagrać z Hopsem i jego znajomymi albo solo."],
      ],
    },
    morris: {
      intro:
        "Zagraj w Młynek online za darmo, jedną z najstarszych gier planszowych na świecie. Rozstaw dziewięć pionków, przesuwaj je po liniach i ustaw trzy w rzędzie, żeby zrobić młynek i zbić pionek rywala. Naciśnij Graj, by znaleźć przeciwnika, zagraj ze znajomym na jednym urządzeniu albo wyślij swój kod, by grać online.",
      howTo: [
        "Plansza ma 24 punkty na trzech zagnieżdżonych kwadratach połączonych czterema liniami. Grasz białymi i zaczynasz. Każda strona ma 9 pionków.",
        "Najpierw na zmianę kładziecie po jednym pionku na dowolny pusty punkt, aż wszystkie 18 znajdą się na planszy.",
        "Potem na zmianę przesuwacie jeden ze swoich pionków po linii na sąsiedni pusty punkt.",
        "Trzy twoje pionki w rzędzie na jednej linii tworzą młynek: stuknij pionek przeciwnika, żeby go zdjąć. Pionki w młynku są bezpieczne, chyba że wszystkie są w młynkach.",
        "Gdy komuś zostają trzy pionki, może latać na dowolny pusty punkt (wyłącz Skoki na ekranie startowym). Wygrywasz, gdy przeciwnikowi zostają dwa pionki albo nie może się ruszyć.",
      ],
      tips: [
        "Przy stawianiu zajmuj punkty, w których linie się krzyżują (środki boków): mają czterech sąsiadów, a narożniki tylko dwóch.",
        "Nie spiesz się z młynkiem przy stawianiu. Pionek, który blokuje dwa pionki Hopsa w rzędzie, często jest wart więcej.",
        "Zbuduj podwójny młynek: pionek, który przesuwa się tam i z powrotem między dwoma młynkami, zbija pionek co ruch.",
        "Dbaj o to, żeby twoje pionki mogły się ruszać. Gracz bez legalnego ruchu przegrywa, nawet jeśli ma jeszcze dużo pionków.",
        "Nie wiesz, co dalej? Stuknij Naucz mnie: Hops pokaże dobry ruch i wyjaśni dlaczego, np. zablokowanie młynka albo otwarcie własnego na następną turę.",
      ],
      faq: [
        ["Jak wygrać w Młynek?", "Zostaw przeciwnikowi tylko dwa pionki albo odbierz mu możliwość ruchu. Każdy zamknięty młynek zbija jeden jego pionek."],
        ["Co to jest młynek?", "Trzy pionki tego samego koloru w rzędzie na jednej linii. Gdy zamkniesz młynek, zbijasz pionek przeciwnika, ale nie ten, który stoi w młynku, chyba że wszystkie w nim stoją."],
        ["Co to znaczy latać?", "Gdy stronie zostają tylko trzy pionki, może przenieść pionek na dowolny pusty punkt zamiast po linii. Wyłącz Skoki na ekranie startowym, jeśli chcesz grać bez tego."],
        ["Czy partia może skończyć się remisem?", "Tak. Remis jest wtedy, gdy ta sama pozycja powtórzy się trzy razy albo gdy minie 50 ruchów z rzędu bez młynka."],
        ["Czy mogę zagrać w Młynek ze znajomym?", "Tak. Wybierz Jedno urządzenie, żeby grać na jednym telefonie lub komputerze, albo wyślij swój kod z ekranu startowego, by grać online."],
      ],
    },
    truco: {
      intro:
        "Zagraj w Truco online za darmo, pełną blefu grę karcianą z Argentyny i Urugwaju. W każdym rozdaniu dostajesz trzy karty z hiszpańskiej talii, a Envido i Truco podbijają stawkę. Zagrasz z Hops na poziomie Łatwy, Średni lub Trudny albo ze znajomym online.",
      howTo: [
        "Gra się hiszpańską talią 40 kart: miecze, buławy, monety i puchary, numerowane od 1 do 7 i od 10 do 12. Każdy dostaje trzy karty.",
        "Karty mają własną kolejność. Od najwyższej: 1 mieczy, 1 buław, 7 mieczy, 7 monet, wszystkie 3, wszystkie 2, jedynki monet i pucharów, 12, 11, 10, pozostałe 7, potem 6, 5 i 4. W każdej lewie zagrywacie po jednej karcie, a wyższa ją bierze. Wygraj dwie z trzech lew, żeby wziąć rozdanie. Remis (parda) rozstrzyga następna lewa.",
        "W pierwszej lewie, zanim zagrasz kartę, możesz zawołać Envido: punkty bierze wyższe envido. Twoje envido to 20 plus dwie najlepsze karty jednego koloru (10, 11 i 12 liczą się jako 0) albo twoja najwyższa karta, gdy nie masz pary w kolorze.",
        "W swojej turze możesz zawołać Truco: rozdanie jest warte 2. Rywal odpowiada Quiero (przyjmuje), No quiero (dostajesz 1 punkt i rozdanie się kończy) albo podbija do Retruco (3), a ty możesz podbić do Vale cuatro (4). Wygrywa pierwszy, kto dobije do 15 lub 30 punktów.",
      ],
      tips: [
        "Policz envido od razu po rozdaniu: od 27 warto wołać, a 30 i więcej to mocna ręka.",
        "Utknąłeś? Kliknij Naucz mnie: Hops wybierze za ciebie kartę lub wołanie i wyjaśni dlaczego.",
      ],
      faq: [
        ["Jaka jest najwyższa karta w Truco?", "Jedynka mieczy (ancho de espadas), potem jedynka buław, siódemka mieczy i siódemka monet. Za nimi idą wszystkie trójki i wszystkie dwójki."],
        ["Czy mogę zagrać w Truco ze znajomym?", "Tak. Wybierz Online i wyślij znajomemu link, a gospodarz ustawi grę do 15 lub do 30 punktów."],
      ],
    },
    yatzy: {
      intro:
        "Zagraj w Yatzy online za darmo, czyli klasyczną grę w pięć kości, w Polsce znaną też jako Generał albo poker na kościach. W jednej turze rzucasz do trzech razy, zostawiasz kości, które ci pasują, i wypełniasz 13 pól karty wyników, od Jedynek aż po Yatzy: pięć takich samych kości daje 50 punktów. Pokonaj żółwia Hops na poziomie Łatwy, Średni albo Trudny, podawaj telefon dalej w grze dla 2 do 4 osób, graj online ze znajomymi albo spróbuj gry Codziennie, w której wszyscy dostają te same kości.",
      howTo: [
        "Wybierz Łatwy, Średni albo Trudny, żeby zagrać z 1 do 3 botami, albo Znajomi, żeby podawać jedno urządzenie między 2 a 4 graczami. Ustaw liczbę graczy i kartę wyników (klasyczna lub skandynawska), a potem naciśnij Start.",
        "Naciśnij Rzuć, żeby rzucić pięcioma kośćmi. Stuknij kości, które chcesz zachować (podniosą się i pojawi się napis „Zostaw”), a potem rzuć pozostałymi. W jednej turze rzucasz maksymalnie trzy razy, a kropki na przycisku Rzuć pokazują, ile rzutów ci zostało.",
        "Po każdym rzucie wolne pola na karcie pokazują, ile punktów dałyby w nich obecne kości. Stuknij pole, żeby wpisać wynik. Każde pole wykorzystasz dokładnie raz, więc czasem trzeba wpisać 0: stuknij pole dwa razy, żeby je skreślić.",
        "Górna część: od Jedynek do Szóstek liczysz kości z danym oczkiem. Jeśli uzbierasz tam 63 punkty lub więcej (po trzy kości z każdego oczka), dostajesz 35 punktów premii. Dolna część: Trójka i Kareta (suma wszystkich pięciu kości), Full 25, Mały strit (cztery po kolei) 30, Duży strit (pięć po kolei) 40, Yatzy 50 i Szansa (dowolny rzut, suma wszystkich kości).",
        "Każde kolejne Yatzy po wpisanych 50 punktach daje +100 i działa jak joker. Gdy wszystkie 13 pól jest pełnych, wygrywa osoba z najwyższą sumą. Zakładki u góry pokazują wynik każdego gracza, a po stuknięciu którejś zobaczysz jego kartę.",
      ],
      tips: [
        "W górnej części celuj w trzy kości z każdego oczka: to dokładnie 63 punkty i premia. Kareta piątek lub szóstek na górze wynagrodzi słabsze pole gdzie indziej.",
        "Nie goń za stritem, mając tylko parę. Zostawiaj ciągi 3-4-5 albo 2-3-4-5, ale przy parze i trzech przypadkowych kościach zwykle lepiej zostawić parę.",
        "Szansy używaj jako zabezpieczenia na wysoki rzut, który nigdzie indziej nie pasuje, a nie na początku gry za niską sumę.",
        "Gdy tura idzie źle, skreślaj pole, które mało dla ciebie znaczy, na przykład Jedynki albo pod koniec gry Yatzy, zamiast pola, które średnio punktuje dobrze.",
        "Duży strit daje 40, a Full 25, niezależnie od oczek. Wpisuj je od razu, gdy tylko wypadną.",
        "Włącz Naucz mnie, a Hops podpowie, które kości zostawić albo które pole wybrać, i uzasadni to jednym zdaniem. Trudny Hops gra według wartości oczekiwanej i jest wymagającym rywalem.",
        "Wolisz zasady skandynawskie? Wybierz tę kartę przed Startem. Dochodzą na niej Para i Dwie pary, liczą się tylko pasujące kości, strity to 1-2-3-4-5 (15) i 2-3-4-5-6 (20), a premia wynosi 50.",
      ],
      faq: [
        ["Jak grać w Yatzy?", "W swojej turze rzucasz pięcioma kośćmi do trzech razy, zatrzymując wybrane kości między rzutami, a potem wpisujesz wynik w jedno z 13 pól karty. Każde pole wykorzystujesz raz, więc po 13 turach karta jest pełna, a wygrywa najwyższa suma."],
        ["Jak liczy się punkty w Yatzy?", "Od Jedynek do Szóstek liczysz kości z danym oczkiem, a za 63 punkty lub więcej dostajesz premię 35. Trójka i Kareta dają sumę wszystkich pięciu kości, Full 25, Mały strit 30, Duży strit 40, Yatzy (pięć takich samych) 50, a Szansa sumę wszystkich kości."],
        ["Na czym polega premia w Yatzy?", "Jeśli suma od Jedynek do Szóstek wynosi 63 lub więcej, dostajesz 35 punktów extra (50 w Yatzy skandynawskim). 63 to po trzy kości z każdego oczka, więc wystarczy wpisać co najmniej trójkę w każdym polu górnej części."],
        ["Co się dzieje, gdy wypadnie drugie Yatzy?", "Jeśli w polu Yatzy masz już 50 punktów, każde kolejne Yatzy daje +100. Działa też jak joker: musi trafić do własnego pola w górnej części, jeśli jest wolne, a w przeciwnym razie możesz je wpisać w dowolne pole dolnej części, gdzie Full i strity dostają pełną wartość."],
        ["Czy Yatzy to to samo co Yahtzee albo Generał?", "To ta sama gra w pięć kości pod różnymi nazwami. U nas klasyczna karta ma znane 13 pól, a karta skandynawska działa według zasad nordyckich, z parami i stałymi stritami."],
        ["Jakie są szanse na Yatzy?", "Przy trzech rzutach i zatrzymywaniu najczęstszego oczka około 4,6% tur kończy się pięcioma takimi samymi kośćmi. W jednym rzucie pięcioma kośćmi to tylko 6 szans na 7776, czyli około 0,08%."],
        ["Jaki jest najwyższy możliwy wynik?", "Bez dodatkowych Yatzy to 375 punktów na karcie klasycznej i 374 na skandynawskiej. Z +100 za każde kolejne Yatzy wynik na karcie klasycznej może być znacznie wyższy."],
        ["Jak mądry jest Hops?", "Łatwy zostawia oczko, którego ma najwięcej, i wybiera pole z największą liczbą punktów. Średni patrzy o jeden rzut do przodu. Trudny liczy wartość oczekiwaną każdego sposobu zatrzymania kości przy pozostałych rzutach, wliczając premię z góry, i zdobywa średnio około 250 punktów."],
        ["Czy mogę grać w Yatzy online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym, ustaw od 2 do 4 graczy i wyślij link. Stół rzuca kośćmi za wszystkich, więc nikt nie oszuka, a wolne miejsca zajmie Hops. Szybka gra znajdzie ci przeciwnika od ręki."],
      ],
    },
    okey: {
      intro:
        "Zagraj w Okey online za darmo, turecką grę w kamienie, w którą gra się w każdej kawiarni: 106 kamieni i czterech graczy. Grasz razem z żółwiem Hopsem i jego przyjaciółmi ze stawu, Pip i Shelly. Dobierz kamień, odrzuć kamień i jako pierwszy ułóż wszystkie 14 kamieni w szeregi i grupy albo w siedem par. Okey to dżoker, a wskaźnik podpowiada, który to kamień. Wybierz poziom Łatwy, Średni lub Trudny albo zagraj w Okey online ze znajomymi, nawet w cztery osoby przy jednym stole.",
      howTo: [
        "W grze jest 106 kamieni: liczby od 1 do 13 w kolorach czerwonym, żółtym, niebieskim i czarnym, po dwa z każdego, plus dwa fałszywe jokery. Po rozdaniu jeden kamień zostaje odkryty jako wskaźnik.",
        "Okey to kamień o jeden wyższy niż wskaźnik, w tym samym kolorze (po 13 jest 1). Oba okey to dżokery i mogą zastąpić dowolny kamień, a fałszywe jokery udają numer i kolor okey. Na środku stołu okey ma złotą obwódkę.",
        "Gracz rozpoczynający dostaje 15 kamieni i od razu jeden odrzuca, pozostali mają po 14. Gra toczy się w prawo. W swojej turze weź wierzchni kamień ze stosu na środku albo kamień, który właśnie odrzucił gracz po twojej lewej, a potem odrzuć jeden kamień do swojego rogu.",
        "Ułóż swój stojak. Szereg to co najmniej 3 kamienie w jednym kolorze z kolejnymi liczbami (1 może następować po 13, np. 12-13-1), a grupa to 3 lub 4 kamienie z tą samą liczbą w różnych kolorach. Przeciągaj kamienie, żeby je przesuwać, albo dotknij Szeregi, Grupy lub Pary, żeby je posortować.",
        "Gdy 14 kamieni tworzy komplet układów albo siedem par, dotknij Zakończ: 15. kamień ląduje na środku, a rozdanie jest twoje. Każdy z pozostałych graczy traci 2 punkty, 4 jeśli skończysz, odrzucając okey, albo siedmioma parami, a 8 przy obu naraz.",
        "Jeśli w pierwszej turze masz bliźniaka wskaźnika, dotknij Pokaż, a każdy z pozostałych graczy straci 1 punkt. Wszyscy zaczynają z 20 punktami (10 w krótkiej grze). Gdy ktoś zejdzie do 0, wygrywa gracz z najwyższym wynikiem.",
      ],
      tips: [
        "Najpierw znajdź okey: spójrz na wskaźnik, policz jeden w górę w jego kolorze i zachowaj oba okey. Odrzucenie okey to darmowy dżoker dla gracza po twojej prawej.",
        "Trzymaj pary, które mogą rosnąć z obu stron (czerwone 5-6 czeka na 4 albo 7), zamiast dziur (czerwone 5-7 potrzebuje dokładnie 6).",
        "Obserwuj kamień po lewej: gdy go weźmiesz, wszyscy widzą, co zbierasz, więc bierz go, gdy kończy układ albo pasuje do mocnej pary.",
        "Nie dokarmiaj gracza po prawej. Jeśli wcześniej wziął niebieską 8, dwa razy się zastanów, zanim odrzucisz niebieską 7, niebieską 9 albo kolejną 8.",
        "Licz, co już wyszło. Gdy oba egzemplarze kamienia leżą w rogach, każdy układ, który na niego czeka, jest martwy, więc rozbij go jako pierwszy.",
        "Jeśli na początku masz pięć lub więcej par, gra na siedem par jest często szybsza, a każdy przeciwnik traci wtedy 4 punkty.",
        "Zachowaj okey na koniec: skończenie z odrzuceniem okey podwaja twoją wygraną.",
        "Dopiero się uczysz? Naciśnij Naucz mnie: Hops wskaże kamień do wzięcia albo odrzucenia, albo powie, że możesz skończyć, i w jednym zdaniu wyjaśni dlaczego.",
      ],
      faq: [
        ["Jak grać w Okey?", "Czterech graczy dostaje po 14 kamieni, a gracz rozpoczynający 15. W swojej kolejce bierzesz kamień ze środka albo ten, który właśnie odrzucił sąsiad z lewej, a potem odrzucasz jeden. Kto pierwszy ułoży 14 kamieni w szeregi i grupy albo w siedem par, kładzie 15. kamień na środku i wygrywa rozdanie."],
        ["Czym jest kamień okey?", "Okey to kamień o jeden wyższy niż odkryty wskaźnik, w tym samym kolorze; po 13 jest 1. Oba egzemplarze to dżokery. Dwa fałszywe jokery (sahte okey) przyjmują numer i kolor okey."],
        ["Czy 13 i 1 mogą być razem w szeregu?", "Tak. 1 może następować po 13, więc 11-12-13-1 to szereg. Nie da się jednak „zawinąć” dalej: 13-1-2 szeregiem nie jest."],
        ["Jak działa punktacja w Okey?", "W klasycznej grze na punkty każdy zaczyna z 20 punktami. Gdy ktoś skończy, każdy z pozostałych traci 2. Skończenie z odrzuceniem okey albo siedmioma parami kosztuje wszystkich 4, a oba naraz 8. Pokazanie bliźniaka wskaźnika w pierwszej turze kosztuje pozostałych 1 punkt. Gdy gracz dojdzie do 0, wygrywa ten z najwyższym wynikiem."],
        ["Co oznacza pokazanie wskaźnika?", "Jeśli masz drugi egzemplarz odkrytego kamienia wskaźnikowego, możesz go pokazać w pierwszej turze, a każdy z pozostałych graczy straci 1 punkt. Po pierwszej turze jest już za późno."],
        ["Co się dzieje, gdy skończą się kamienie na środku?", "Jeśli nikt nie skończy, zanim ostatni kamień zostanie dobrany i odrzucony, rozdanie kończy się bez zwycięzcy i nikt nie traci punktów."],
        ["Czy mogę zagrać w Okey online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym, ustaw 2, 3 lub 4 graczy i wyślij link. Puste miejsca zajmą przyjaciele Hopsa ze stawu, więc zawsze są cztery stojaki. Szybka gra znajdzie ci innego gracza."],
        ["Czy to Okey 101?", "Nie. To standardowy Okey, w którym kończysz kompletną ręką. Okey 101, w którym otwierasz układami wartymi 101 punktów, to inna gra."],
      ],
    },
    okey101: {
      intro:
        "Graj za darmo w 101 Okey online, turecką grę w kamienie, w której otwierasz rękę na stole: 106 kamieni, czterech graczy i wyścig, kto pierwszy wszystko wyłoży. Grasz z żółwiem Hopsem i jego przyjaciółmi Pipem i Shelly, solo albo w parach (eşli), a po ostatnim rozdaniu wygrywa najniższa suma. Otwórz seriami i grupami za 101 punktów albo pięcioma parami, a potem dokładaj na stół, aż opróżnisz stojak. Wybierz Łatwy, Średni lub Trudny albo graj online ze znajomymi, do czterech osób przy stole.",
      howTo: [
        "Jest 106 kamieni: od 1 do 13 w kolorach czerwonym, żółtym, niebieskim i czarnym, po dwa, oraz dwa fałszywe jokery. Jeden kamień odwraca się jako wskaźnik; następny w jego kolorze to okey, a oba okeye są jokerami. Fałszywe jokery liczą się jak kamień okeya.",
        "Zaczynający dostaje 22 kamienie i gra bez dobierania; reszta ma po 21. W swoim ruchu dobierz ze środka albo weź kamień, który właśnie odrzucił gracz po twojej lewej, ale tylko jeśli wyłożysz go na stół w tym ruchu.",
        "Układy to serie (co najmniej trzy kolejne kamienie jednego koloru; 1 tylko na dole, więc 12-13-1 się nie liczy), grupy (trzy lub cztery tej samej liczby w różnych kolorach) i pary (dwa identyczne kamienie).",
        "Aby otworzyć, wyłóż w jednym ruchu serie i grupy warte 101 lub więcej (zsumuj liczby; joker liczy się jak kamień, który zastępuje) albo pięć par. Dotykaj kamieni, Wyłóż przenosi każdy układ na tackę, a Otwórz naciśnij, gdy tacka pokaże 101.",
        "Po otwarciu możesz wykładać kolejne układy swojego rodzaju i dokładać kamienie do każdej serii i grupy na stole: dotknij kamienia, potem świecącego układu. Do par nikt nie dokłada, a joker na stole zostaje na miejscu.",
        "Każdy ruch kończysz odrzuceniem kamienia. Odrzucenie jokera albo kamienia pasującego do stołu kosztuje 101 punktów. Wyłóż wszystko poza jednym i odrzuć ostatni, a wygrasz rozdanie: −101 dla ciebie, reszta liczy to, co im zostało (202, jeśli nie otworzyli). Koniec okeyem albo po otwarciu parami podwaja wszystko; wyłożenie wszystkiego w jednym ruchu (elden) to −202.",
      ],
      tips: [
        "Policz przed otwarciem: przycisk Układy ustawia twoje najlepsze serie i grupy, więc widać, ile brakuje do 101.",
        "Wysokie kamienie szybciej otwierają: grupa trzynastek to sama 39. Ale to też one najwięcej kosztują, gdy ktoś skończy.",
        "Zachowaj okeya na otwarcie: łączy dwie połówki serii, a joker, który zostanie w ręce, kosztuje 101.",
        "Zanim odrzucisz, spójrz na stół: kamień pasujący do jakiejś serii lub grupy to błąd za 101 punktów. Gra ostrzega i pyta ponownie.",
        "Pilnuj kamienia po lewej. Wziąć go możesz tylko, jeśli od razu go wyłożysz: najlepiej, gdy domyka twoje otwarcie.",
        "Otwarcie parami to ryzyko: gdy skończysz, wszyscy płacą podwójnie, ale to, co zostanie w twojej ręce, też liczy się podwójnie.",
        "W parach pomagaj drużynie: nie odrzucaj przeciwnikowi po prawej tego, czego potrzebują jego układy.",
        "Uczysz się? Naciśnij Naucz mnie: Hops pokaże kamień do wzięcia, układ do wyłożenia albo kamień do odrzucenia, a gdy możesz otworzyć, wypełni tackę.",
      ],
      faq: [
        ["Jak grać w 101 Okey?", "Każdy ma 21 kamieni (zaczynający 22). W swoim ruchu dobierasz, wykładasz układy, jeśli możesz, i odrzucasz kamień. Otwierasz, wykładając w jednym ruchu serie i grupy za co najmniej 101 punktów albo pięć par; potem możesz dokładać na stół. Kto wyłoży wszystko poza odrzucanym kamieniem, wygrywa rozdanie, a grę wygrywa najniższa suma."],
        ["Ile punktów trzeba do otwarcia w 101?", "101 punktów z serii i grup wyłożonych w tym samym ruchu, licząc liczbę na każdym kamieniu; joker liczy się jak kamień, który zastępuje. Można też otworzyć pięcioma parami."],
        ["Jak liczy się punkty w 101 Okey?", "Zwycięzca rozdania zapisuje −101. Pozostali zapisują liczby, które im zostały, albo 202, jeśli nie otworzyli. Koniec przez odrzucenie okeya albo po otwarciu parami podwaja punkty, oba naraz mnożą je przez cztery. Odrzucenie jokera albo kamienia pasującego do stołu dodaje 101 punktów kary."],
        ["Co się dzieje, gdy skończy się środek?", "Rozdanie kończy się bez zwycięzcy: każdy liczy swoje kamienie (podwójnie po otwarciu parami), a 202, jeśli nie otworzył."],
        ["Czy 13 i 1 mogą być w jednej serii?", "Nie. W 101 Okey jedynka jest tylko na dole: 1-2-3 to seria, 12-13-1 nie."],
        ["Czym jest 101 w parach (eşli)?", "Ty i Pip gracie przeciw Hopsowi i Shelly, siedząc naprzeciw siebie. Każdy liczy punkty jak zwykle, partner zwycięzcy zapisuje w tym rozdaniu 0, a wygrywa drużyna z niższą sumą."],
        ["Czy mogę grać w 101 Okey online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym, od 2 do 4 graczy, solo lub w parach i 3, 5 lub 11 rozdań, i wyślij link. Przyjaciele Hopsa zajmują wolne miejsca, więc zawsze są cztery stojaki."],
        ["Czy to to samo co Okey?", "Nie. W zwykłym Okey kończysz, układając 14 kamieni na stojaku. W 101 wykładasz układy na stół, do otwarcia trzeba 101 punktów i liczy się to, co zostało: wygrywa najniższa suma."],
      ],
    },
    golf: {
      intro:
        "Zagraj w Pasjans Golf online za darmo: 35 kart leży odkrytych w siedmiu kolumnach, a ty zbierasz je, przekładając na stos karty o jedną wyższe lub niższe, niezależnie od koloru. Gra toczy się na dziewięciu dołkach jak prawdziwy golf: każdy dołek liczy karty, które zostały w kolumnach, więc im mniej, tym lepiej. Każde rozdanie sprawdził solver i da się je rozegrać do końca. Wybierz poziom Łatwy, Średni lub Trudny albo zagraj w dołek dnia.",
      howTo: [
        "Dolna karta każdej kolumny jest wolna. Połóż ją na stosie, jeśli jest o jedną wyższa lub niższa od wierzchniej karty stosu: siódemka pasuje do szóstki i ósemki. Kolory się nie liczą.",
        "Stuknij wolną kartę, żeby ją przełożyć, albo przeciągnij ją na stos. Na Łatwym pasujące karty się podświetlają.",
        "Gdy nic nie pasuje, stuknij stos rezerwowy, żeby odkryć nową kartę. Liczba na stosie pokazuje, ile kart jeszcze w nim zostało.",
        "Króle zależą od poziomu: na Łatwym króle i asy sąsiadują (D–K–A–2), na Średnim damę można położyć na króla, ale dalej nic się nie zapętla, a na Trudnym na króla nie kładzie się nic.",
        "Dołek kończy się, gdy kolumny są puste albo gdy skończy się stos rezerwowy i nic nie pasuje. Wynik to liczba kart zostawionych w kolumnach. Jeśli zbierzesz wszystkie, każda niewykorzystana karta ze stosu rezerwowego daje minus jeden.",
        "Runda to dziewięć dołków, każdy z parem 3, 4 lub 5. Na karcie wyników birdie są zakreślone kółkiem, a bogey ramką. Skończ na parze lub poniżej, żeby wygrać rundę.",
      ],
      tips: [
        "Gdy pasują dwie karty, weź tę, która otwiera dłuższą serię. Szóstka, po której zagrasz 5, 4, 3, jest lepsza niż szóstka prowadząca donikąd.",
        "Zacznij od wysokich kolumn. W kolumnie z pięcioma kartami cztery są jeszcze poza zasięgiem, a krótkie kolumny łatwo skończyć później.",
        "Licz karty, które już poszły: każdej wartości są cztery. Jeśli trzy ósemki leżą już na stosie, siódemka lub dziewiątka czekająca na ósemkę może potrzebować innego wyjścia.",
        "Stos rezerwowy odkrywaj oszczędnie: gdy kolumny są puste, każda niepotrzebna karta z rezerwy obniża twój wynik o kolejny punkt.",
        "Na Trudnym król na stosie kończy serię, więc zagrywaj króle dopiero wtedy, gdy nic innego nie pasuje.",
        "Utknąłeś? Naciśnij Naucz mnie: Hops zapyta solver o ruch, po którym rozdanie nadal da się wyczyścić, podświetli go i wyjaśni w jednym zdaniu dlaczego.",
      ],
      faq: [
        ["Jak grać w Pasjansa Golfa?", "Połóż dolną kartę dowolnej z siedmiu kolumn na stosie, gdy jest o jedną wartość wyższa lub niższa od wierzchniej karty stosu, niezależnie od koloru. Gdy nic nie pasuje, odkryj nową kartę ze stosu rezerwowego. Zbierz wszystkie 35 kart, żeby uzyskać najlepszy wynik na dołku."],
        ["Jak liczy się punkty w Pasjansie Golfie?", "Jak w golfie: im mniej, tym lepiej. Wynik dołka to liczba kart zostawionych w kolumnach. Jeśli zbierzesz wszystkie, każda niewykorzystana karta ze stosu rezerwowego daje minus jeden. Runda to dziewięć dołków, każdy z parem 3, 4 lub 5."],
        ["Czy w Pasjansie Golfie można położyć króla na asa?", "Na Łatwym tak: króle i asy sąsiadują, więc pasuje zarówno K na A, jak i A na K. Na Średnim nie, ale damę można położyć na króla. Na Trudnym na króla nie kładzie się nic, to najostrzejsza z tradycyjnych zasad."],
        ["Czy każde rozdanie w Pasjansie Golfie da się wygrać?", "Nie. Przy ścisłych zasadach mniej niż połowę losowych rozdań da się rozegrać do końca. Każde rozdanie w GameLake sprawdził solver według zasad danego poziomu, więc każde da się wyczyścić."],
        ["Co to jest dołek dnia?", "Codziennie wszyscy dostają to samo rozdanie, rozgrywane według zasad poziomu Średni i z własnym parem. Rozegraj je, żeby utrzymać dzienną serię i porównać wynik ze znajomymi."],
        ["Czy Pasjans Golf jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez rejestracji."],
      ],
    },
    tripeaks: {
      intro:
        "Zagraj w Pasjans TriPeaks online za darmo: 28 kart tworzy trzy nakładające się szczyty, a ty rozbierasz je, dokładając karty o jeden wyższe lub niższe od karty na stosie, niezależnie od koloru. Długie serie dają coraz więcej punktów, a każdy szczyt to bonus. Każde rozdanie sprawdził solver, więc zawsze da się je wygrać. Wybierz poziom Łatwy, Średni lub Trudny albo zagraj w rozdanie dnia.",
      howTo: [
        "Dolny rząd dziesięciu kart na starcie leży odkryty. Kartę możesz zagrać, gdy nic jej nie zakrywa: stuknij ją albo przeciągnij na stos.",
        "Musi być o jeden wyższa lub niższa od wierzchniej karty stosu: 9 pasuje do 8 i do 10. Kolor nie ma znaczenia. Na poziomie Łatwym i Średnim król i as sąsiadują ze sobą (Q–K–A–2), na Trudnym nie.",
        "Zakryta karta odwraca się, gdy znikną obie karty, które ją zakrywały.",
        "Gdy nic nie pasuje, stuknij talię i wyłóż nową kartę na stos. Licznik na talii pokazuje, ile kart jeszcze w niej zostało.",
        "Każda karta w serii jest warta o 10 punktów więcej niż poprzednia, więc długie serie dają dużo. Dobranie karty zaczyna nową serię. Każdy szczyt daje bonus, a niewykorzystane karty z talii liczą się po wygranej.",
        "Rozbierz wszystkie trzy szczyty, żeby wygrać. Jeśli talia się skończy i nic nie pasuje, cofnij kilka ruchów albo zagraj to rozdanie jeszcze raz.",
      ],
      tips: [
        "Najpierw zagrywaj karty, które odsłaniają zakryte: każda nowa karta to kolejna szansa, żeby przedłużyć serię.",
        "Zanim zaczniesz serię, poszukaj najdłuższej ścieżki: 7, 8, 9, 10 daje o wiele więcej niż zatrzymanie się na 8.",
        "Gdy pasują dwie karty, zostaw tę, która lepiej posłuży później jako most, zwłaszcza jeśli to ostatnia karta danej wartości na stole.",
        "Pracuj nad wszystkimi trzema szczytami. Szczyt, który pomijasz, trzyma swoje zakryte karty zablokowane aż do końca.",
        "Dobieraj z talii tylko wtedy, gdy nic sensownego nie pasuje: każda karta z talii, której nie zużyjesz, daje punkty po wygranej.",
        "Utknąłeś? Naciśnij Naucz mnie: Hops zapyta solver o ruch, który zachowa rozdanie do wygrania, podświetli go i wyjaśni dlaczego w jednym zdaniu, nie zdradzając żadnej zakrytej karty.",
      ],
      faq: [
        ["Jak grać w Pasjans TriPeaks?", "Zagraj dowolną odkrytą kartę na stos, gdy jest o jeden wyższa lub niższa od wierzchniej karty, niezależnie od koloru. Karty odwracają się, gdy przestają być zakryte. Gdy nic nie pasuje, odkryj kartę z talii. Rozbierz wszystkie trzy szczyty, żeby wygrać."],
        ["Czy w TriPeaks król pasuje do asa?", "Na poziomie Łatwym i Średnim tak: wartości zataczają koło, więc król pasuje do asa i do damy, a as do króla i do dwójki. Na Trudnym tak nie jest."],
        ["Jak działa punktacja w TriPeaks?", "Każda karta w serii daje o 10 punktów więcej niż poprzednia (10, 20, 30…), więc długie serie się opłacają. Dobranie z talii zaczyna nową serię. Każdy szczyt to bonus 150 punktów, ostatni 500, a każda karta z talii, która zostanie po wygranej, dodaje 25. Szybkie zakończenie daje dodatkowy bonus, a na poziomie Średnim i w rozdaniu dnia wynik się podwaja, na Trudnym potraja."],
        ["Czy każdą grę w TriPeaks da się wygrać?", "Nie każde losowe rozdanie, ale większość tak, jeśli wiesz, gdzie leży każda karta. Każde rozdanie na GameLake sprawdził solver według zasad danego poziomu, więc każde da się wygrać."],
        ["Czym jest codzienny TriPeaks?", "Każdy dostaje codziennie to samo rozdanie, grane według zasad poziomu Średniego. Rozbierz je, żeby utrzymać codzienną serię, i porównaj wynik ze znajomymi."],
        ["Czy Pasjans TriPeaks jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez rejestracji."],
      ],
    },
    backgammon: {
      intro:
        "Zagraj w tryktraka online za darmo na drewnianej planszy. Rzucaj kośćmi, przeprowadź 15 pionków dookoła planszy, zbijaj samotne pionki rywala i pierwszy wyprowadź swoje z gry. Rozegraj mecz do 1, 3 lub 5 punktów z żółwiem Hops na poziomie Łatwym, Średnim lub Trudnym, z kostką podwajającą albo bez niej. Możesz też zagrać ze znajomym na jednym ekranie albo online.",
      howTo: [
        "Grasz zielonymi pionkami i prowadzisz je do swojego domu w prawym dolnym rogu, od pola 24 do pola 1. Hops gra drewnianymi pionkami w przeciwnym kierunku.",
        "Na początek każdy rzuca jedną kostką. Wyższy wynik zaczyna i gra oba wyrzucone oczka. Potem kości rzucają się za ciebie na początku każdej tury.",
        "Stuknij pionek, a potem podświetlone pole, albo przeciągnij pionek na to pole. Każda kostka przesuwa jeden pionek o tyle pól, ile wskazuje, a obie mogą przesunąć ten sam pionek. Dublet gra się cztery razy. Jeśli się da, musisz wykorzystać obie kostki, a jeśli tylko jedną, to tę z większym oczkiem.",
        "Możesz stanąć na pustym polu, na swoich pionkach albo na pojedynczym pionku rywala (samotnym pionku). Stanięcie na nim bije go: pionek trafia na bar i zanim ruszy cokolwiek innego, musi wrócić do gry przez dom przeciwnika. Dwa lub więcej pionków na polu blokują je.",
        "Cofnij wycofuje ruch, a gdy skończysz turę, naciśnij Gotowe. Kiedy wszystkie twoje pionki są już w domu, zdejmuj je do tacy po prawej. Kto pierwszy wyprowadzi wszystkie 15, wygrywa grę.",
        "Wygrana to 1 punkt, gammon (przegrany nie wyprowadził ani jednego pionka) to 2, a backgammon (przegrany ma jeszcze pionek na barze albo w domu zwycięzcy) to 3. Z włączoną kostką podwajającą możesz podwoić stawkę przed rzutem: rywal przyjmuje i gra dalej o dwa razy więcej albo pasuje i przegrywa grę o aktualną stawkę.",
      ],
      tips: [
        "Zajmuj pola, przede wszystkim swoje pole 5, pole 4 i pole barowe (7). Dwóch pionków stojących razem nie da się zbić, a do tego blokują Hopsowi drogę do domu.",
        "Jeśli możesz, nie zostawiaj samotnych pionków w odległości do sześciu pól od pionków Hopsa: taki pionek zostaje zbity mniej więcej co trzeci rzut. Dalej od rywala jest dużo bezpieczniej.",
        "Zbuduj blokadę. Sześć pól z rzędu całkowicie zamyka pionek za sobą, a nawet cztery czy pięć z rzędu bardzo utrudnia ucieczkę.",
        "Ruszaj tylnymi pionkami wcześnie albo zrób kotwicę na polu 5 lub 4 Hopsa, żeby zawsze miały bezpieczne miejsce do lądowania.",
        "Patrz na liczbę oczek na tacy. Prowadzisz w wyścigu? Przestań walczyć i biegnij do domu. Przegrywasz? Trzymaj kotwicę i czekaj na okazję do bicia.",
        "Przegrywasz i grozi ci gammon? Szybko wyprowadź jeden pionek: jeden zdjęty pionek ratuje cię przed podwójną porażką.",
        "Podwajaj, gdy wyraźnie prowadzisz, ale gra nie jest jeszcze wygrana. Przyjmuj podwojenie, jeśli nadal wygrasz mniej więcej co czwartą grę.",
        "Utknąłeś? Naciśnij Naucz mnie: Hops podświetli najlepszy ruch dla twojego rzutu i wyjaśni go w jednym zdaniu, a podpowie też, kiedy podwoić, przyjąć albo spasować. Mecze z podpowiedziami liczą się jako trening.",
      ],
      faq: [
        ["Jak grać w tryktraka?", "Każdy gracz ma 15 pionków i przesuwa je po planszy zgodnie z wynikiem rzutu dwiema kostkami, w stronę własnego domu. Nie możesz stanąć na polu zajętym przez dwa lub więcej pionków rywala, a stanięcie na pojedynczym pionku wysyła go na bar. Gdy wszystkie twoje pionki są w domu, zdejmujesz je z planszy. Wygrywa ten, kto pierwszy wyprowadzi wszystkie 15."],
        ["Jak wygrać w tryktraka?", "Zajmuj pola, żeby blokować rywala, zbijaj jego samotne pionki, gdy jest to bezpieczne, nie zostawiaj własnych w zasięgu i ścigaj się do domu, gdy prowadzisz w liczbie oczek. Blokada z kilku pól z rzędu może uwięzić pionki przeciwnika do końca gry."],
        ["Czym są gammon i backgammon?", "Jeśli wyprowadzisz wszystkie pionki, zanim rywal wyprowadzi choćby jeden, wygrywasz gammona wartego 2 punkty. Jeśli ma on dodatkowo pionek na barze albo w twoim domu, to backgammon, wart 3 punkty. Kostka podwajająca mnoży te wartości."],
        ["Jak działa kostka podwajająca?", "Przed rzutem gracz, który może użyć kostki, może podwoić stawkę. Rywal albo przyjmuje, czyli gra dalej o dwa razy więcej punktów i przejmuje kostkę (tylko on może podwoić następny), albo pasuje i przegrywa grę o aktualną stawkę. W meczu partia zaraz po tym, jak ktoś zbliży się na jeden punkt do wygranej, to partia Crawforda, grana bez podwajania."],
        ["Co jeśli nie mogę wykonać ruchu?", "Jeśli żaden pionek nie może się ruszyć przy twoim rzucie, tracisz kolejkę. Jeśli możesz zagrać tylko jedną z dwóch liczb, grasz tę jedną, a jeśli możesz zagrać każdą z nich, ale nie obie, musisz zagrać większą. Gra pokazuje tylko ruchy dozwolone przez zasady."],
        ["Co oznaczają liczby na planszy?", "Każde pole jest ponumerowane od twojej strony, od 1 do 24, w kolejności, w jakiej poruszają się twoje pionki. Taca po prawej pokazuje liczbę oczek każdej strony: łączną liczbę pól, które jej pionki muszą jeszcze przejść."],
        ["Czy mogę grać w tryktraka online ze znajomym?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link. Gry online to mecz do 3 punktów z kostką podwajającą, a stół rzuca kośćmi i sprawdza każdy ruch. Na każdą turę masz 60 sekund. Szybka gra znajdzie ci innego gracza, a jeśli nikt nie dołączy w 20 sekund, jego miejsce zajmie Hops."],
        ["Jak mocny jest Hops?", "Na poziomie Łatwym Hops gra swobodnie i często się myli, co dobrze pasuje początkującym. Na Średnim rozważa każdy możliwy ruch dla swojego rzutu, a na Trudnym patrzy dodatkowo, jak mógłbyś na każdy z nich odpowiedzieć."],
        ["Czy tryktrak jest darmowy?", "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    dotsandboxes: {
      intro:
        "Zagraj w Kropki i kreski online za darmo z żółwiem Hopsem albo podaj telefon dalej i grajcie w 2 do 4 osób. Rysujecie na zmianę kreski między kropkami, a kto domknie czwarty bok pola, zabiera je i rysuje jeszcze raz. Wybierz małą, średnią lub dużą planszę. Możesz też zagrać w Kropki i kreski online ze znajomymi: wyślij link, a dołączą z dowolnego telefonu lub komputera.",
      howTo: [
        "Wybierz Łatwy, Średni lub Trudny, żeby grać z Hopsem (przy 3 lub 4 graczach dołączają jego koledzy), albo Znajomi, żeby grać na jednym urządzeniu. Wybierz planszę 3×3, 5×5 lub 7×7 pól i naciśnij Start.",
        "W swojej turze narysuj jedną kreskę między dwiema sąsiednimi kropkami: stuknij w przerwę między nimi albo przeciągnij palcem od jednej kropki do drugiej.",
        "Jeśli narysujesz czwarty bok pola, jest twoje: wypełnia się twoim kolorem, a ty rysujesz kolejną kreskę.",
        "Twoja tura kończy się kreską, która nie domyka żadnego pola. Kreska, która daje polu trzeci bok, oddaje to pole następnemu graczowi.",
        "Gdy wszystkie pola są zajęte, wygrywa gracz z największą liczbą pól.",
      ],
      tips: [
        "Na początku nigdy nie rysuj trzeciego boku pola: następny gracz po prostu je zabierze.",
        "Prędzej czy później każda kreska będzie coś oddawać. Wtedy oddawaj najpierw najkrótszy łańcuch.",
        "Łańcuch z dwóch pól oddawaj kreską pośrodku, żeby rywal nie mógł ci go odesłać.",
        "Podwójne oddanie (double-cross): gdy rywal otworzy długi łańcuch, weź wszystkie pola oprócz dwóch ostatnich i zostaw je z jedną kreską między nimi. Rywal je zabierze, ale potem musi otworzyć dla ciebie następny łańcuch.",
        "Reguła długich łańcuchów dla dwóch graczy: na wszystkich trzech planszach tutaj (parzysta liczba kropek) ten, kto zaczynał, chce parzystej liczby długich łańcuchów (3 pola lub więcej), a drugi gracz nieparzystej. Walcz o to, dopóki są bezpieczne kreski.",
        "Pętle drogo kosztują, jeśli chcesz zachować kontrolę: oddajesz cztery pola zamiast dwóch.",
        "Utknąłeś? Naciśnij Naucz mnie, a Hops pokaże dobrą kreskę i powie, dlaczego jest dobra, np. „Ta kreska niczego nie oddaje”.",
        "Żeby zagrać ze znajomymi online, otwórz zakładkę Online, wybierz Zagraj ze znajomym, ustaw 2, 3 lub 4 graczy i wyślij link. Gry online toczą się na planszy 5×5, a na każdą kreskę masz 30 sekund.",
      ],
      faq: [
        ["Jak grać w Kropki i kreski?", "Zaczynacie od planszy z kropek. Gracze rysują na zmianę kreskę między dwiema sąsiednimi kropkami. Kto narysuje czwarty bok pola, zabiera je i rysuje jeszcze raz. Gdy wszystkie pola są zajęte, wygrywa ten, kto ma ich najwięcej."],
        ["Czy po domknięciu pola mam kolejny ruch?", "Tak. Domknięcie pola (albo dwóch naraz) oznacza, że musisz narysować jeszcze jedną kreskę. Twoja tura kończy się pierwszą kreską, która nie domyka pola."],
        ["Jaka jest najlepsza strategia w Kropkach i kreskach?", "Dopóki się da, nie oddawaj trzecich boków. Gdy każda kreska coś oddaje, oddawaj najpierw najkrótsze łańcuchy i walcz o kontrolę nad długimi: w każdym łańcuchu otwartym przez rywala bierz wszystkie pola oprócz dwóch ostatnich, a te dwa oddaj, żeby rywal musiał otworzyć następny łańcuch."],
        ["Co to jest reguła długich łańcuchów?", "To reguła dla dwóch graczy, która podpowiada, kto dostanie długie łańcuchy. Na planszy z parzystą liczbą kropek, jak wszystkie trzy tutaj, pierwszy gracz chce parzystej liczby długich łańcuchów (3 pola lub więcej), a drugi nieparzystej."],
        ["Co to jest podwójne oddanie (double-cross)?", "Gdy zabierasz wszystkie pola łańcucha oprócz dwóch ostatnich i zostawiasz je z jedną kreską między nimi, rywal może zabrać oba pola jedną kreską. To właśnie double-cross. Potem musi ruszyć się jeszcze raz, zwykle otwierając dla ciebie kolejny łańcuch."],
        ["Jak ta gra nazywa się w innych językach?", "Po hiszpańsku to Timbiriche (albo puntos y cajas), po portugalsku Jogo dos Pontinhos, po turecku Kutu Kapmaca, po francusku Pipopipette, a po niemiecku Käsekästchen. Pierwszy opisał tę grę w 1889 roku francuski matematyk Édouard Lucas."],
        ["Jak mądry jest Hops?", "Na poziomie Łatwy gra na luzie i czasem oddaje pola. Średni zabiera każde darmowe pole i unika trzecich boków. Trudny liczy łańcuchy i pętle, walczy o kontrolę według reguły długich łańcuchów, a w końcówce robi ci podwójne oddanie."],
        ["Czy mogę grać w Kropki i kreski online ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym, ustaw 2, 3 lub 4 graczy i wyślij link. Puste miejsca zajmują Hops i jego koledzy. Szybka gra znajdzie ci zamiast tego innego gracza. Nie potrzebujesz konta."],
        ["Czy Kropki i kreski są darmowe?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta. Jeśli wyjdziesz w trakcie, gra się zapisze."],
      ],
    },
    cribbage: {
      intro:
        "Zagraj w cribbage online za darmo przeciwko Hops, na prawdziwej tablicy do liczenia punktów nad jeziorem. Odrzucasz karty do cribu, zbierasz punkty za piętnastki, pary i sekwencje, a Hops liczy na głos: piętnaście dwa, piętnaście cztery. Kto pierwszy dojdzie do 121, wygrywa. Wybierz poziom Łatwy, Średni lub Trudny albo zagraj ze znajomym online.",
      howTo: [
        "Ty i Hops dostajecie po 6 kart. Odkładasz 2 do cribu, czyli dodatkowej ręki rozdającego. Potem odkrywana jest karta z talii, tak zwana starter. Liczy się jak piąta karta w każdej ręce i w cribie.",
        "Pegging: na zmianę wykładacie karty, a suma rośnie, ale nie może przekroczyć 31. Za 15 lub 31 dostajesz 2 punkty, tyle samo za parę, a za sekwencję po punkcie za kartę. Kto nie może zagrać, mówi „Go”, a ostatnia zagrana karta daje 1 punkt.",
        "Pokazanie kart: liczycie ręce i crib razem ze starterem. Każdy zestaw kart dający 15 to 2 punkty, para to 2, a sekwencja to 1 punkt za kartę. Dochodzi kolor i walet w kolorze startera.",
        "Punkty przesuwasz kołkiem na tablicy. Kto pierwszy dojdzie do 121, wygrywa od razu, nawet w środku rozdania.",
      ],
      tips: [
        "Do własnego cribu odkładaj karty, które do siebie pasują, na przykład piątkę, parę albo dwie karty dające 15. Do cribu Hops odkładaj karty dalekie od siebie i unikaj piątek.",
        "Nie wiesz, co odłożyć? Naciśnij Naucz mnie: Hops podpowie najlepsze karty i wyjaśni dlaczego. Gry z podpowiedziami liczą się jako trening.",
      ],
      faq: [
        ["Jak grać w cribbage?", "Dwoje graczy dostaje po 6 kart i odkłada 2 do cribu rozdającego, potem odkrywana jest karta starter. Na zmianę wykładacie karty, nie przekraczając 31, i zbieracie punkty za piętnastki, pary i sekwencje. Następnie liczycie ręce i crib ze starterem. Pierwszy do 121 punktów wygrywa."],
        ["Czy cribbage jest darmowy?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    burraco: {
      intro:
        "Zagraj w Burraco za darmo z Hopsem: włoska gra karciana w stylu remika dla dwojga, z dwiema taliami i czterema jokerami. Wykładaj sekwencje i trójki, zrób burraco z siedmiu kart, weź pozzetto i skończ pierwszy. Wybierz szybką grę do 1005 albo pełną do 2005 i naciśnij Naucz mnie, by Hops pokazał najlepszy ruch. Graj jeden na jeden, w parach (dwóch na dwóch, pozostałe miejsca zajmują Hops, Pip i Shelly) albo online ze znajomymi i innymi graczami.",
      howTo: [
        "Każdy dostaje 13 kart. Dwa dodatkowe stosy po 11 kart, pozzetti, czekają na stole. Jedna karta otwiera stos odrzuconych, reszta to talia.",
        "W swoim ruchu dobierz kartę z talii albo weź cały stos odrzuconych, jeśli jego wierzchnia karta pasuje do układu (trzeba jej użyć od razu).",
        "Wykładaj układy: 3+ karty tej samej figury albo jednego koloru po kolei (as może być niski lub wysoki). Jokery i dwójki są dzikie, ale tylko jedna na układ.",
        "Układ z 7 lub więcej kart to burraco: +200 punktów bez dzikiej karty (czysty), +100 z nią (brudny). Do swoich układów możesz dokładać karty w dowolnej chwili.",
        "Zakończ ruch odrzuceniem karty. Gdy pierwszy raz opróżnisz rękę, bierzesz pozzetto. Aby skończyć na dobre, potrzebujesz burraco na stole: dostajesz +100 i rozdanie jest liczone. Wygrywa pierwszy, kto osiągnie cel.",
      ],
      tips: [
        "Weź stos, gdy jest duży albo jego wierzchnia karta wydłuża układ: wszystkie te karty to dodatkowy materiał i punkty.",
        "Celuj wcześnie w czyste burraco: jest warte dwa razy tyle co brudne, więc jokery i dwójki zachowaj na luki, których nie wypełnisz inaczej.",
        "Nie odrzucaj kart, które pasują do układu na stole, a dzikiej karty tylko w ostateczności: Hops zgarnie stos.",
        "Obserwuj, co Hops bierze i co odrzuca. Jeśli ciągle bierze stos, zakopuj karty pasujące do jego układów.",
        "Weź pozzetto szybko. Jeśli rozdanie skończy się bez niego, tracisz 100 punktów.",
        "Karty zostające w ręce liczą się przeciw tobie, więc wyłóż wysokie (asy, jokery), zanim rozdanie się skończy.",
        "Uczysz się? Naciśnij Naucz mnie: Hops pokaże, czy dobrać, czy wziąć stos, co wyłożyć i co odrzucić, z powodem w jednej linijce. Gry z podpowiedziami to trening i nie liczą się jako wygrane.",
      ],
      faq: [
        ["Jak się gra w Burraco?", "Dwóch graczy dostaje po 13 kart z dwóch talii i czterech jokerów. W każdym ruchu dobierasz (albo bierzesz stos), wykładasz sekwencje i trójki, po czym odrzucasz. Układy z 7 kart to burraco i dają duże premie. Weź pozzetto, gdy opróżnisz rękę, i skończ z burraco na stole. Każde rozdanie jest liczone, wygrywa pierwszy, kto osiągnie cel."],
        ["Co to jest burraco?", "Układ z siedmiu lub więcej kart. Czyste burraco nie ma dzikiej karty i daje +200; brudne używa jokera lub dwójki jako zastępstwa i daje +100. Karty liczą się dodatkowo."],
        ["Co to jest pozzetto?", "Osobny stos 11 kart dla każdej strony. Gdy opróżnisz rękę (wykładając lub odrzucając), bierzesz pozzetto i grasz dalej. Jeśli skończysz rozdanie, nie biorąc go, tracisz 100 punktów."],
        ["Czy mogę wziąć stos odrzuconych w dowolnej chwili?", "Przy dobieraniu, jeśli wierzchnią kartę da się od razu wyłożyć: dołożyć do własnego układu albo połączyć z dwiema kartami z ręki. Bierzesz cały stos i musisz użyć tej karty przed końcem ruchu."],
        ["Jak liczy się punkty w Burraco?", "Każda wyłożona karta daje swoją wartość: as 15, dwójka 20, joker 30, od 8 do króla 10, od 3 do 7 pięć. Dodajesz premie za burraco (+200 czyste, +100 brudne), +100 za skończenie, odejmujesz karty z ręki oraz 100, jeśli nie wziąłeś pozzetto."],
        ["Czy w burraco można grać w parach albo online?", "Tak. Wybierz Pary (2 na 2) do gry we czworo: ty i Hops przeciw Pipowi i Shelly, po 11 kart, wspólne układy i jedno pozzetto na drużynę. Wciśnij Online, by zagrać ze znajomym lub inną osobą przy stole dla dwóch albo czterech graczy; puste miejsca zajmuje Hops."],
      ],
    },
    scopa: {
      "intro": "Zagraj w Scopę za darmo online przeciwko Hopsowi: to włoska gra w zbieranie kart dla dwóch osób albo dla czterech w parach (2 na 2). W każdej kolejce zagrywasz jedną kartę z 40-kartowej włoskiej talii, bierzesz ze stołu karty o tej samej wartości albo takie, które w sumie dają twoją kartę, i zamiatasz stół, żeby zdobyć scopę. Punkty dają najwięcej kart, najwięcej monet, siódemka monet i najlepsza primiera, a wygrywasz przy 11 punktach. Wybierz poziom Łatwy, Średni lub Trudny, kliknij Naucz mnie, jeśli potrzebujesz podpowiedzi, albo otwórz stół online ze znajomym.",
      "howTo": [
        "Włoska talia ma 40 kart w czterech kolorach (monety, puchary, miecze, buławy): As, od 2 do 7, Walet (8), Kawaler (9) i Król (10). Każdy dostaje 3 karty, a 4 karty leżą odkryte na stole.",
        "W swojej kolejce zagrywasz jedną kartę. Jeśli na stole leży karta o tej samej wartości, musisz ją wziąć (jedną z nich, gdy jest ich kilka).",
        "Jeśli nie, bierzesz zestaw kart ze stołu, których wartości w sumie dają twoją kartę (sam wybierasz które), na przykład 3 i 4 siódemką. Jeśli nic nie możesz wziąć, twoja karta zostaje na stole.",
        "Zabranie wszystkich kart ze stołu to scopa i daje punkt (ale nie ostatnią kartą rozdania). Gdy obie ręce są puste, rozdajecie po 3 karty, aż talia się skończy; kto brał ostatni, zabiera też karty, które zostały na stole.",
        "Po każdym rozdaniu po punkcie dostaje ten, kto ma najwięcej kart, najwięcej monet, siódemkę monet (settebello) i najlepszą primierę, a do tego po jednym za każdą scopę. Wygrywa ten, kto pierwszy zdobędzie 11."
      ],
      "tips": [
        "Bierz siódemkę monet, kiedy tylko możesz: to punkt sam w sobie, a siódemki są też najcenniejsze w primierze.",
        "Nie zostawiaj na stole 10 punktów lub mniej w sumie: jedna karta o właściwej wartości zamiecie go jako scopa.",
        "Odkładaj karty o niskiej wartości, które nie są monetami, a siódemki, szóstki i monety zachowaj do brania.",
        "Gdy możesz wziąć na dwa sposoby, wybierz zestaw z największą liczbą monet i siódemek, a nie po prostu z największą liczbą kart.",
        "Licz, które siódemki i monety już wyszły: to one rozstrzygają primierę i punkt za monety.",
        "Dopiero się uczysz? Kliknij Naucz mnie: Hops pokaże najlepsze branie i wyjaśni je. Gry z podpowiedziami to trening i nie liczą się jako wygrane."
      ],
      "faq": [
        [
          "Jak się gra w Scopę?",
          "Każdy gracz trzyma 3 karty, a 4 leżą na stole. Zagrywasz kartę i bierzesz kartę ze stołu o tej samej wartości albo karty, które w sumie dają jej wartość; jeśli się nie da, karta zostaje na stole. Zebranie całego stołu to scopa. Punkty dostaje ten, kto ma najwięcej kart, najwięcej monet, siódemkę monet, primierę i scope; wygrywa pierwszy, kto zdobędzie 11."
        ],
        [
          "Ile kart dostaje się w Scopie?",
          "Po 3 z 40-kartowej włoskiej talii, a 4 karty leżą odkryte na stole. Gdy ręce się skończą, rozdajecie po 3 karty, aż talia się wyczerpie."
        ],
        [
          "Czym jest scopa?",
          "Zabranie wszystkich kart ze stołu jednym ruchem. Daje punkt, chyba że zrobisz to ostatnią kartą rozdania."
        ],
        [
          "Czym jest primiera?",
          "To punkt za najlepszy zestaw czterech kart, po jednej z każdego koloru: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, a figury = 10. Żeby się liczyć, potrzebujesz karty z każdego koloru."
        ],
        [
          "Czy w Scopę można grać w czterech?",
          "Tak: 2 na 2 w parach, a partner siedzi naprzeciwko ciebie. Partnerzy łączą swoje karty i punkty."
        ]
      ]
    },
    tressette: {
      "intro": "Zagraj w Tressette za darmo online z Hopsem: włoski klasyk w lewy bez atutów, dla dwóch osób albo dla czterech w parach (2 na 2). Każdy z was trzyma 10 kart z 40-kartowej włoskiej talii, lewę bierze najwyższa karta w kolorze wyjścia, a Trójka bije nawet Asa. Przy dwóch graczach po każdej lewie dobierasz z talii; gdy się skończy (a przy czterech graczach od początku), musisz dokładać do koloru. Zbieraj lewy pełne Asów, Trójek i Dwójek, zostaw pewną kartę na ostatnią lewę i dojdź do 21 punktów (albo 11 w krótkiej grze). Wybierz poziom Łatwy, Średni lub Trudny, kliknij Naucz mnie, żeby dostać podpowiedź, albo załóż stół online ze znajomym.",
      "howTo": [
        "Włoska talia ma 40 kart w czterech kolorach (monety, puchary, miecze, buławy): As, od 2 do 7, Walet, Kawaler i Król. Każdy gracz dostaje 10 kart; przy dwóch graczach pozostałe 20 tworzy talię.",
        "W swojej kolejce zagrywasz jedną kartę, a lewę bierze najwyższa karta w kolorze wyjścia. Kolejność to Trójka, Dwójka, As, Król, Kawaler, Walet, 7, 6, 5, 4. Nie ma atutów: karta z innego koloru nigdy nie bierze lewy.",
        "Zwycięzca lewy zabiera karty, dobiera pierwszy z talii (przy dwóch graczach) i wychodzi do następnej lewy. Dopóki jest talia, możesz zagrać dowolną kartę; gdy się skończy (a przy czterech graczach zawsze), musisz dołożyć do koloru, jeśli masz.",
        "Punkty liczy się w trzecich częściach: As = 1 punkt; Trójka, Dwójka, Król, Kawaler i Walet = ⅓ punktu każda; ostatnia lewa = 1 punkt. Po rozdaniu każda strona odrzuca ułamek, więc jedno rozdanie daje w sumie 11 punktów.",
        "Gracie kolejne rozdania, aż któraś strona zdobędzie 21 punktów (11 w krótkiej grze). Czterech graczy gra 2 na 2: partnerzy siedzą naprzeciw siebie i dodają swoje punkty."
      ],
      "tips": [
        "Nie wychodź Asem, dopóki Trójka i Dwójka z tego koloru są jeszcze w grze: obie go biją. Wyjdź nim, gdy jest najlepszą kartą, jaka została.",
        "Zostaw pewną kartę na ostatnią lewę: jest warta cały punkt.",
        "Twój partner wygrywa lewę? Dorzuć do niej kartę z punktami (Asa, Trójkę, Dwójkę lub figurę) i nie wydawaj dobrej karty na lewę, która i tak jest wasza.",
        "Gdy nie możesz wygrać lewy, oddaj najsłabszą kartę, a Trójki, Dwójki i Asy zachowaj na później.",
        "Uczysz się? Kliknij Naucz mnie: Hops pokaże najlepszą kartę i wyjaśni dlaczego. Gry z podpowiedziami to trening i nie liczą się jako wygrane."
      ],
      "faq": [
        [
          "Jak się gra w Tressette?",
          "Każdy gracz trzyma 10 kart z 40-kartowej włoskiej talii. W swojej kolejce zagrywasz jedną kartę, a lewę bierze najwyższa karta w kolorze wyjścia (Trójka, Dwójka, As, Król, Kawaler, Walet, 7, 6, 5, 4). As jest wart 1 punkt, Trójki, Dwójki i figury po ⅓, a ostatnia lewa 1 punkt. Wygrywa ten, kto pierwszy zdobędzie 21 punktów."
        ],
        [
          "Czy w Tressette Trójka naprawdę bije Asa?",
          "Tak. Kolejność to Trójka, Dwójka, As, Król, Kawaler, Walet, 7, 6, 5, 4, więc Trójka jest najsilniejszą kartą, a As dopiero trzecią, choć to on jest wart cały punkt."
        ],
        [
          "Czy w Tressette trzeba dokładać do koloru?",
          "Tak, ale dopiero gdy skończy się talia. Przy dwóch graczach, dopóki w talii są karty, możesz zagrać dowolną; przy czterech graczach talii nie ma, więc musisz dokładać do koloru od pierwszej lewy."
        ],
        [
          "Ile punktów jest warte jedno rozdanie w Tressette?",
          "11: cztery Asy (4), dwadzieścia kart po ⅓ (6⅔) i ostatnia lewa (1) dają 11⅔, a każda strona odrzuca swój ułamek. Gra toczy się do 21 punktów, a krótka do 11."
        ],
        [
          "Czy w Tressette można grać w 4 osoby?",
          "Tak: 2 na 2 w parach, a partner siedzi naprzeciw ciebie. Każdy ma 10 kart i nie ma talii, więc zawsze musisz dokładać do koloru."
        ]
      ]
    },
    wordquad: {
      "intro": "Zagraj w Zgadnij 4 słowa online za darmo: cztery ukryte 5-literowe słowa naraz, jedna klawiatura i 9 prób. Każde wpisane słowo trafia na wszystkie cztery plansze, a każda plansza koloruje je według swojej odpowiedzi, więc jedna dobra próba może rozświetlić kilka słów. Przełącz na 8 słów, jeśli chcesz większego wyzwania z 13 próbami, wracaj po Łamigłówkę dnia (te same cztery słowa dla wszystkich, codziennie), a kiedy utkniesz, kliknij Naucz mnie: Hops wybierze planszę najbliższą rozwiązania i pokaże pasujące słowo.",
      "howTo": [
        "Wpisz dowolne prawdziwe 5-literowe słowo i naciśnij Enter. Trafia ono na wszystkie cztery plansze naraz.",
        "Każda plansza koloruje próbę według swojego ukrytego słowa: zielony = dobra litera na dobrym miejscu, żółty (z kropką) = litera jest w tym słowie, ale gdzie indziej, ciemny = tej litery nie ma w tym słowie.",
        "Plansza jest rozwiązana, gdy wpiszesz jej słowo. Wtedy się zatrzymuje, a pozostałe grają dalej.",
        "Rozwiąż wszystkie cztery w 9 próbach, żeby wygrać. W trybie 8 słów masz 13 prób na osiem plansz.",
        "Na klawiaturze każdy klawisz ma jedną małą łatkę na planszę, więc od razu widzisz, co dana litera dała na każdej planszy."
      ],
      "tips": [
        "Zacznij od dwóch lub trzech słów z różnymi, częstymi literami, na przykład DANIE, WZROK i PUSTY: razem sprawdzają piętnaście liter na każdej planszy.",
        "Po słowach na start dokończ planszę, na której pasuje najmniej słów, a to, czego się tam dowiesz, wykorzystaj na pozostałych.",
        "Nie marnuj ostatnich prób na plansze, których jeszcze nie da się rozwiązać: celuj każdą próbą w planszę, na której to słowo może być odpowiedzią.",
        "Patrz na łatki na klawiaturze: litera ciemna na trzech planszach i zielona na jednej mówi ci dokładnie, gdzie pasuje.",
        "Uczysz się? Kliknij Naucz mnie: Hops powie, nad którą planszą pracować, i poda słowo pasujące do wszystkich wskazówek. Gry z podpowiedziami też liczą się jako wygrane."
      ],
      "faq": [
        [
          "Jak grać w Zgadnij 4 słowa?",
          "Wpisz 5-literowe słowo i naciśnij Enter. Próba pojawia się na wszystkich czterech planszach, a każda koloruje ją według swojego ukrytego słowa. Znajdź wszystkie cztery słowa w 9 próbach, żeby wygrać."
        ],
        [
          "Ile masz prób?",
          "9 prób na cztery słowa i 13 prób na osiem słów. Plansza zatrzymuje się, gdy tylko ją rozwiążesz."
        ],
        [
          "Czy jest łamigłówka dnia?",
          "Tak. Łamigłówka dnia to cztery słowa, codziennie takie same dla wszystkich grających w twoim języku, z serią na GameLake."
        ],
        [
          "Co pokazuje klawiatura?",
          "Każdy klawisz ma małą łatkę na każdą planszę: zieloną, żółtą albo ciemną, zależnie od tego, co ta litera dała na tej planszy, i pustą, gdy plansza jest już rozwiązana."
        ],
        [
          "Czy to gra podobna do Quordle i Octordle?",
          "Tak, to ten sam pomysł: kilka 5-literowych słów naraz i wspólne próby, ale z własnymi listami słów GameLake w 8 językach i darmową łamigłówką dnia."
        ]
      ]
    },
    flags: {
      "intro": "Zagraj za darmo w quiz flagi online: rozpoznawaj flagi państw i przechodź kolejne poziomy. Poziom Łatwy to najbardziej znane flagi świata i 4 odpowiedzi do wyboru, Średni obejmuje wszystkie 194 kraje, a podchwytliwe odpowiedzi pochodzą z tego samego kontynentu, na Trudnym musisz sam wpisać nazwę. Potem spróbuj trybu Codziennie: zgadnij kraj dnia po jego kształcie w 6 próbach, a po każdej z nich zobaczysz odległość, kierunek i to, jak blisko jesteś.",
      "howTo": [
        "Wybierz poziom: Łatwy, Średni albo Trudny. Pojawia się flaga, a ty wybierasz (lub wpisujesz) kraj, do którego należy.",
        "Każdy poziom ma 10 flag: rozpoznaj 8, żeby go przejść i odblokować następny, a im dalej, tym mniej znane flagi. Po trzech pomyłkach poziom się kończy.",
        "Na Średnim złe odpowiedzi pochodzą z tego samego kontynentu, więc flagi są do siebie bardziej podobne.",
        "W trybie Codziennie wpisz dowolny kraj, żeby zgadnąć dzisiejszy kształt. Każda próba pokazuje, ile kilometrów dzieli cię od odpowiedzi, strzałkę w jej stronę i procent bliskości (100% = trafione).",
        "Naucz mnie: w quizie Hops podaje kontynent i usuwa dwie złe odpowiedzi, a w trybie Codziennie zdradza kontynent, potem pierwszą literę nazwy, a na końcu flagę."
      ],
      "tips": [
        "Ucz się flag rodzinami: krzyże skandynawskie, panarabska czerwień, biel, czerń i zieleń, panafrykańska zieleń, żółć i czerwień oraz panslawistyczna biel, błękit i czerwień.",
        "Patrz na szczegóły, które odróżniają bliźniaki: flagi Czadu i Rumunii są prawie identyczne, ale Andora i Mołdawia mają pośrodku herb.",
        "W trybie Codziennie zacznij od dużego kraju w środku mapy, żeby szybko poznać kierunek, a potem idź za strzałką.",
        "Bliskość powyżej 90% oznacza sąsiada: pomyśl o krajach, które graniczą z twoim typem.",
        "Graj codziennie: kraj dnia jest taki sam dla wszystkich, a twoja seria rośnie."
      ],
      "faq": [
        [
          "Jak grać w quiz flagi?",
          "Pojawia się flaga, a ty wybierasz kraj, do którego należy, spośród 4 odpowiedzi (na Trudnym wpisujesz nazwę). Każdy poziom ma 10 flag; rozpoznaj 8, żeby go przejść i odblokować następny poziom."
        ],
        [
          "Ile flag państw jest w quizie?",
          "194 kraje, od największych po najmniejsze. Poziom Łatwy to około 130 największych i najbardziej znanych."
        ],
        [
          "Na czym polega tryb Codziennie (zgadnij kraj)?",
          "Zgadujesz kraj po jego kształcie w 6 próbach. Po każdej próbie widzisz odległość w km, kierunek i to, jak blisko jesteś. Każdego dnia wszyscy zgadują ten sam kraj."
        ],
        [
          "Czy muszę wpisywać nazwy po angielsku?",
          "Nie, wpisuj po polsku. Popularne skróty, jak USA czy ZEA, też działają, a lista podpowiada nazwy w trakcie pisania."
        ],
        [
          "Czy to coś jak Worldle?",
          "Tryb Codziennie działa tak samo (kształt, odległość i kierunek), a quiz flagi to osobny tryb z trzema poziomami."
        ]
      ]
    },
    mapquiz: {
      "intro": "Quiz geograficzny za darmo online: pojawia się nazwa państwa, a ty wskazujesz je na mapie. Ucz się Europy, Afryki, Azji, Bliskiego Wschodu, Ameryki Północnej, Środkowej i Południowej, Oceanii albo całej mapy świata poziom po poziomie: najpierw duże państwa, potem coraz mniejsze. W trybie Trudnym wpisujesz nazwę państwa, które się podświetla, a w trybie Codziennie wszyscy dostają te same 10 państw na mapie świata.",
      "howTo": [
        "Wybierz mapę na górze: cały świat albo region, np. Europę lub Afrykę.",
        "Nad mapą pojawia się nazwa państwa. Dotknij go na mapie. Na każde państwo masz 3 próby, a po pomyłce widzisz, w które państwo trafiłeś.",
        "Każdy poziom to 10 państw: znajdź 8, by go przejść i odblokować następny. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.",
        "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe państwa mają kółko, które możesz dotknąć.",
        "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym leży państwo (w trybie Trudnym podaje pierwszą literę)."
      ],
      "tips": [
        "Region zacznij od dużych państw, a małe umieszczaj między nimi: Słowenia leży między Włochami, Austrią i Chorwacją, a Rwanda i Burundi między Ugandą, Tanzanią i DR Konga.",
        "Korzystaj z wybrzeży i mórz: łatwiej zapamiętać, które państwa leżą nad Bałtykiem, Morzem Czerwonym czy Karaibskim, niż granice na lądzie.",
        "Po pomyłce przeczytaj nazwę państwa, którego dotknąłeś: podpowie ci, w którą stronę szukać.",
        "Zanim dotkniesz małego państwa, przybliż mapę, żeby trafić za pierwszym razem.",
        "Zaglądaj każdego dnia do trybu Codziennie: 10 państw z całego świata, te same dla wszystkich."
      ],
      "faq": [
        [
          "Jak grać w quiz geograficzny?",
          "Pojawia się nazwa państwa, a ty dotykasz go na mapie. Na każde państwo masz 3 próby; znajdź 8 z 10 państw na poziomie, by go przejść."
        ],
        [
          "Jakie mapy są w grze?",
          "Cały świat, Europa, Afryka, Azja, Bliski Wschód, Ameryka Północna, Ameryka Środkowa i Karaiby, Ameryka Południowa oraz Oceania."
        ],
        [
          "Jak trafić w bardzo małe państwo?",
          "Przybliż mapę dwoma palcami, kółkiem myszy albo przyciskiem +. Maleńkie państwa, takie jak Malta, Monako czy wyspiarskie państwa Pacyfiku, mają też kółko, które możesz dotknąć."
        ],
        [
          "Na czym polega tryb Trudny?",
          "Na mapie podświetla się państwo, a ty wpisujesz jego nazwę po polsku. W trakcie pisania pojawiają się podpowiedzi."
        ],
        [
          "Czy jest tryb Codziennie?",
          "Tak: 10 państw na mapie świata, każdego dnia te same dla wszystkich. Podziel się wynikiem i wróć jutro po 10 nowych."
        ]
      ]
    },
    briscola: {
      "intro": "Zagraj w Briscolę za darmo online przeciwko Hopsowi: to włoska gra w lewy dla dwóch osób albo dla czterech w parach (2 na 2). W każdej kolejce zagrywasz jedną kartę z 40-kartowej włoskiej talii, bierzesz lewy najwyższą kartą w kolorze wyjścia albo atutem i zbierasz Asy oraz Trójki. Wygrywasz, gdy zdobędziesz 61 z 120 punktów. Wybierz poziom Łatwy, Średni lub Trudny, kliknij Naucz mnie, jeśli potrzebujesz podpowiedzi, albo otwórz stół online ze znajomym.",
      "howTo": [
        "Włoska talia ma 40 kart w czterech kolorach (monety, puchary, miecze, buławy): As, od 2 do 7, Walet, Kawaler i Król. Każdy dostaje 3 karty, a jedna karta jest odkryta pod talią: jej kolor to atut.",
        "Zaczyna gracz siedzący na lewo od rozdającego (w grze z Hopsem zaczynasz ty). W każdej lewie wszyscy zagrywają po jednej karcie i nie musisz dokładać do koloru.",
        "Lewę bierze najwyższa karta w kolorze wyjścia, chyba że ktoś zagrał atut: wtedy wygrywa najwyższy atut. Kolejność kart to As, 3, Król, Kawaler, Walet, 7, 6, 5, 4, 2.",
        "Zwycięzca zabiera karty, dobiera pierwszy i wychodzi do następnej lewy. Na końcu ten, kto dobiera ostatni, bierze odkrytą kartę atutową.",
        "Punkty: As 11, Trójka 10, Król 4, Kawaler 3, Walet 2, reszta 0 (razem 120). Przy 61 punktach lub więcej wygrywasz, a 60:60 to remis."
      ],
      "tips": [
        "Wychodź małymi kartami: zagraj kartę bez punktów, a atuty, Asy i Trójki zachowaj na później.",
        "Małym atutem bierz lewę, w której leży As albo Trójka, a nie taką za parę punktów.",
        "Nie marnuj atutu na lewę wartą 0: odpuść ją tanią kartą.",
        "Licz Asy i Trójki: gdy wszystkie już wyszły, twoje Króle są najlepszymi kartami, jakie zostały.",
        "W parach dorzuć partnerowi kartę z punktami, gdy on już wygrywa lewę.",
        "Gdy talia się skończy, wszystko jest jawne: policz, co zostało, i ostatnie trzy lewy zagraj uważnie.",
        "Dopiero się uczysz? Kliknij Naucz mnie: Hops pokaże, jaką kartę zagrać i dlaczego. Gry z podpowiedziami to trening i nie liczą się jako wygrane."
      ],
      "faq": [
        [
          "Jak się gra w Briscolę?",
          "Każdy gracz dostaje 3 karty, a kolor atutowy jest odkryty. Zagrywacie po jednej karcie na zmianę; lewę bierze najwyższa karta w kolorze wyjścia, chyba że ktoś zagra atut. Zwycięzca zabiera karty, dobiera i wychodzi. Na końcu wygrywa ten, kto zdobył 61 z 120 punktów lub więcej."
        ],
        [
          "Ile kart dostaje się w Briscoli?",
          "Po 3 z 40-kartowej włoskiej talii. Po każdej lewie dobierasz do 3 kart, aż talia się skończy."
        ],
        [
          "Ile punktów jest warta każda karta w Briscoli?",
          "As 11, Trójka 10, Król 4, Kawaler 3, Walet 2. Pozostałe karty (2, 4, 5, 6, 7) nie są warte nic. Razem jest 120 punktów."
        ],
        [
          "Czy w Briscolę można grać w czterech?",
          "Tak: 2 na 2 w parach, a partner siedzi naprzeciwko ciebie. Ty i partner dodajecie swoje punkty razem."
        ],
        [
          "Czym jest briscola?",
          "To kolor atutowy: wyznacza go karta odkryta pod talią. Każdy atut bije kartę z innego koloru."
        ]
      ]
    },
    machiavelli: {
        "intro": "Zagraj w Machiavelli za darmo online przeciwko Hopsowi: włoski remik dla dwóch do czterech graczy, w którym stół jest wspólny, a ty możesz go rozebrać i ułożyć od nowa. W każdej turze zagraj co najmniej jedną kartę z ręki, dziel sekwensy, pożyczaj karty z grup i wymieniaj jokery, byle po zakończeniu tury każdy układ był prawidłowy. Nie możesz zagrać? Dobierz kartę. Bądź pierwszy, który opróżni rękę.",
        "howTo": [
              "Każdy gracz dostaje 13 kart z dwóch talii plus cztery jokery (108 kart). Reszta tworzy stos do dobierania, a stół na początku jest pusty.",
              "W swojej turze możesz przekładać wszystkie układy na stole: dzielić sekwensy, łączyć je, przenosić karty z jednego układu do drugiego i dokładać karty z ręki.",
              "Na koniec tury każdy układ musi być prawidłowy: grupa 3 lub 4 kart tej samej wartości w różnych kolorach albo sekwens z 3+ kart jednego koloru po kolei. As jest niski albo wysoki, nigdy jednocześnie (D-K-A działa, K-A-2 nie). W jednym układzie może być tylko jeden joker.",
              "Musisz dołożyć co najmniej jedną kartę z ręki, a żadna karta nie może zniknąć ze stołu. Jeśli nie możesz (albo nie chcesz), dobierz jedną kartę i twoja tura się kończy.",
              "Kto pierwszy opróżni rękę, wygrywa. Jeśli skończy się stos i nikt nie może zagrać, wygrywa gracz z najmniejszą liczbą punktów w ręce."
        ],
        "tips": [
              "Szukaj sposobu, by zagrywać po jednej karcie: dołożenie jednej karty do układu to najbezpieczniejszy ruch.",
              "Podziel długi sekwens (7+ kart) na dwa, by uwolnić środkową kartę do własnej grupy.",
              "Pożycz kartę z grupy czterech albo z końca sekwensu z czterech lub więcej kart, by ułożyć nowy układ z dwóch kart z ręki.",
              "Zachowaj jokera na ruch, który pozwoli ci wyjść z ręki; dzięki jokerowi możesz też wyciągnąć kartę ze stołu.",
              "Wymień jokera w układzie na prawdziwą kartę, a potem użyj go w innym miejscu.",
              "Gdy przeciwnikowi zostało kilka kart, zagrywaj od razu karty, które pasują do stołu: jeśli poczekasz, on skończy pierwszy.",
              "Dopiero się uczysz? Naciśnij Naucz mnie: Hops pokaże, którą kartę zagrać jako następną i gdzie. Gry z podpowiedziami to trening i nie liczą się jako wygrane."
        ],
        "faq": [
              [
                    "Jak się gra w Machiavelli?",
                    "Każdy gracz dostaje 13 kart z dwóch talii plus cztery jokery. W swojej turze możesz przełożyć cały stół, byle na koniec każdy układ był prawidłowy, a ty dołożył co najmniej jedną kartę z ręki. Jeśli nie możesz, dobierasz kartę. Wygrywa pierwszy gracz, który opróżni rękę."
              ],
              [
                    "Ile kart rozdaje się w Machiavelli?",
                    "Po 13 kart każdemu graczowi z talii liczącej 108 kart (dwie talie i cztery jokery). Reszta tworzy stos do dobierania."
              ],
              [
                    "Czy mogę zabierać karty z cudzych układów?",
                    "Tak. Możesz przenieść dowolną kartę z jednego układu do drugiego, dzielić sekwensy i łączyć układy, byle po zakończeniu tury każdy układ był prawidłowy."
              ],
              [
                    "Co robi joker?",
                    "Zastępuje dowolną kartę, jeden na układ. Jeśli masz prawdziwą kartę, możesz położyć ją w miejsce jokera, a jokera użyć gdzie indziej."
              ],
              [
                    "Co jeśli nikt nie może zagrać?",
                    "Gdy stos jest pusty i wszyscy muszą spasować, wygrywa gracz z najmniejszą liczbą punktów w ręce (As 11, 10 i figury po 10, joker 25, pozostałe karty według wartości na karcie)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Zagraj w Makao online za darmo, klasyczną grę karcianą dla wszystkich: dokładaj karty w tym samym kolorze lub o tej samej wartości, broń się kartami bojowymi i jako pierwszy pozbądź się kart. Graj na zasadach Makao z dwójkami, trójkami, królami, czwórkami i żądaniami waleta, w niemieckie Mau Mau albo w Crazy Eights, klasycznie lub z kartami akcji. Przeciw Hopsowi i jego znajomym na poziomie Łatwym, Średnim lub Trudnym albo online z maksymalnie trzema znajomymi.",
      howTo: [
        "Każdy dostaje 5 kart (6 w Mau Mau, 7 w Crazy Eights), a jedna karta zaczyna stos odrzuconych.",
        "W swoim ruchu połóż kartę w tym samym kolorze lub o tej samej wartości co karta na wierzchu. Stuknij ją albo stuknij talię, żeby dobrać, jeśli nie możesz (lub nie chcesz) zagrać.",
        "Jeśli dobrana karta pasuje, możesz ją od razu zagrać, inaczej twój ruch się kończy.",
        "Karty bojowe: 2 i 3 każą dobrać 2 lub 3 karty, król kier każe następnemu dobrać 5, a król pik poprzedniemu. Bronisz się kartą bojową w tym samym kolorze lub wartości, a kara rośnie i idzie dalej.",
        "Czwórka to „czekasz”: następny traci kolejkę, chyba że położy czwórkę. Walet żąda karty od 5 do 10, a as zmienia kolor.",
        "Zostaje ci jedna karta? Przed zagraniem stuknij „Makao!”, inaczej dobierasz 5 kart karnych. Wygrywa ten, kto pierwszy zagra ostatnią kartę.",
      ],
      tips: [
        "Trzymaj kartę bojową na obronę: gdy ktoś da ci dwójkę, przekażesz karę dalej zamiast dobierać.",
        "Żądaj waleta tylko wtedy, gdy masz co najmniej dwie żądane karty: inaczej sam utkniesz.",
        "Asem zmieniaj kolor na ten, którego masz najwięcej.",
        "Patrz, ile kart mają inni: uderz kartą bojową w tego, komu zostały jedna lub dwie.",
        "Pozbywaj się wysokich kart wcześnie: liczą się, gdy ktoś inny skończy.",
        "Uczysz się? Naciśnij Naucz mnie: Hops pokaże kartę do zagrania i wyjaśni dlaczego. Gry z pomocą to trening i nie liczą się jako wygrane.",
      ],
      faq: [
        ["Jakie są zasady Makao?", "Dokładasz kartę w tym samym kolorze lub o tej samej wartości. 2 i 3 to karty bojowe (dobierz 2 lub 3), król kier każe następnemu dobrać 5, król pik poprzedniemu. 4 to czekanie, walet żąda karty od 5 do 10, as zmienia kolor. Wygrywa ten, kto pierwszy pozbędzie się kart."],
        ["Kiedy mówi się „Makao”?", "Gdy zostaje ci jedna karta: stuknij „Makao!” przed zagraniem przedostatniej karty. Jeśli zapomnisz, dobierasz 5 kart karnych."],
        ["Jak bronić się przed kartą bojową?", "Połóż inną kartę bojową w tym samym kolorze lub o tej samej wartości (2, 3, król kier lub pik). Kara się sumuje i przechodzi dalej. Jeśli nie masz czym, dobierasz całość."],
        ["Czy Makao to to samo co Uno?", "Uno to markowa gra oparta na tej samej rodzinie gier. Tu grasz zwykłą talią, a Makao ma karty bojowe, czekanie i żądania w podobnym duchu."],
        ["Czy mogę grać ze znajomymi?", "Tak. Wybierz Online, potem Zagraj ze znajomym i wyślij link: do czterech osób przy stole, a wolne miejsca zajmują znajomi Hopsa. Gospodarz wybiera zasady."],
        ["Czy to za darmo?", "Tak. Grasz za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."],
      ],
    },
    scala40: {
      intro:
        "Graj w Scala 40 za darmo przeciw Hopsowi: włoski remik dla dwóch do czterech graczy z dwiema taliami i czterema jokerami. Otwórz za 40 punktów, dokładaj do każdego układu na stole, podmieniaj jokery na prawdziwe karty i skończ pierwszy. Od 101 odpadasz, więc liczy się każde rozdanie. Naciśnij Naucz mnie, a Hops pokaże najlepszy ruch, albo graj online ze znajomymi.",
      howTo: [
        "Każdy dostaje 13 kart z dwóch talii plus cztery jokery. Jedna karta zaczyna stos odrzuconych.",
        "W swoim ruchu dobierz z talii albo weź wierzchnią odrzuconą, jeśli możesz od razu jej użyć (żeby otworzyć albo w układzie, gdy już otworzyłeś).",
        "Pierwsze wyłożenie musi mieć 40 punktów lub więcej za jednym razem: trójki i czwórki jednej figury w różnych kolorach albo sekwencje 3+ kart jednego koloru. As jest niski albo wysoki, nigdy oba (Q-K-A można, K-A-2 nie). As 11 (1 w A-2-3), figury 10, joker liczy się jak karta, którą zastępuje.",
        "Po otwarciu możesz dokładać karty do każdego układu na stole, także przeciwników, wykładać nowe układy i podmieniać jokera na prawdziwą kartę (joker zostaje u ciebie).",
        "Zakończ ruch odrzuceniem karty. Kto opróżni rękę, kończy rozdanie. Pozostali liczą karty w ręce (As 11, figury 10, joker 25, 100 jeśli nie otworzyli). Przy 101 odpadasz; wygrywa ostatni w grze.",
      ],
      tips: [
        "Policz punkty przed otwarciem: 40 łatwiej zrobić z trójki wysokich kart (trzech króli to 30) i sekwencji.",
        "Nie otwieraj za wcześnie równo za 40: z większą liczbą kart wyłożysz więcej naraz i skończysz szybciej.",
        "Jokery zostaw na sekwencje i trójki, których inaczej nie dokończysz: w ręce kosztują 25.",
        "Bierz odrzuconą, gdy pozwala ci otworzyć albo dokończyć układ; branie tylko żeby zobaczyć jest zabronione.",
        "Podmień jokera ze stołu, gdy tylko masz prawdziwą kartę: dostajesz jokera.",
        "Wcześnie wyrzucaj wysokie karty, których nie użyjesz: asy i króle w ręce kosztują dużo.",
        "Uczysz się? Naciśnij Naucz mnie: Hops pokaże, czy dobrać, czy wziąć odrzuconą, czym otworzyć i co wyrzucić. Gry z podpowiedziami to trening i nie liczą się jako wygrane.",
      ],
      faq: [
        ["Jak się gra w Scala 40?", "Od dwóch do czterech graczy dostaje po 13 kart z dwóch talii plus cztery jokery. Dobierasz albo bierzesz wierzchnią odrzuconą, wykładasz układy (trójki jednej figury w różnych kolorach albo sekwencje jednego koloru) i odrzucasz. Pierwsze wyłożenie musi mieć 40 punktów. Kto pierwszy opróżni rękę, wygrywa rozdanie; pozostali liczą karty, a kto dobije do 101, odpada."],
        ["Skąd nazwa Scala 40?", "Scala znaczy drabina albo sekwencja, a 40 to punkty potrzebne do otwarcia. To klasyczny włoski remik."],
        ["Czy mogę dokładać do układów przeciwników?", "Tak, po otwarciu możesz dokładać karty do każdego układu na stole, bez względu na to, kto go wyłożył."],
        ["Co robi joker?", "Zastępuje dowolną kartę, jeden na układ. Jeśli masz prawdziwą kartę, możesz ją wstawić i zabrać jokera."],
        ["Jak liczy się rozdanie?", "Kto kończy, dostaje 0. Pozostali liczą karty w ręce: As 11, 10 i figury 10, reszta wg wartości, joker 25. Kto nie otworzył, dostaje 100. Przy 101 odpadasz."],
      ],
    },
    pinochle: {
      intro:
        "Zagraj w Pinochle online za darmo w przeglądarce: to klasyczna amerykańska gra karciana dla czterech osób, rozgrywana talią 48 kart. Ty i Shelly gracie w parze przeciwko Hopsowi i Pipowi na poziomie łatwym, średnim lub trudnym, z trybem Naucz mnie uczysz się w trakcie gry, a możesz też zagrać online z maksymalnie trzema znajomymi.",
      howTo: [
        "Talia ma 48 kart: po dwie z każdej figury 9, J, Q, K, 10 i A w czterech kolorach. Kolejność kart: A, 10, K, Q, J, 9. Partner siedzi naprzeciwko.",
        "Licytujecie, ile punktów zdobędzie wasza para z układów i lew. Licytacja zaczyna się od 250, podbijasz co 10, a pas jest ostateczny.",
        "Zwycięzca licytacji wybiera atut, a wszyscy pokazują układy, np. sekwens (150), cztery asy (100) albo pinochle, czyli Q♠ J♦ (40).",
        "Dokładasz do koloru i bijesz kartę, jeśli możesz; bez koloru musisz dać atut. Asy, dziesiątki i króle w lewach to po 10 punktów, ostatnia lewa daje 10 więcej. Kto nie osiągnie swojej oferty, traci ją.",
      ],
      tips: [
        "Policz przed licytacją: układy z najlepszym kolorem jako atutem, około 100–150 punktów z lew i trochę za układy partnera.",
        "Dopiero się uczysz? Włącz Naucz mnie: Hops podpowie licytację, atut lub kartę i wyjaśni dlaczego jednym zdaniem. Gry z podpowiedziami to trening, więc nie liczą się jako wygrane.",
      ],
      faq: [
        ["Jak grać w Pinochle?", "Czterech graczy w dwóch parach dostaje po 12 kart z talii 48 kart. Licytujecie, ile punktów zdobędzie wasza para, zwycięzca wybiera atut, wszyscy pokazują układy i rozgrywacie 12 lew. Dokładaj do koloru, bij kartę, jeśli możesz, a bez koloru dawaj atut. Strona, która licytowała, musi osiągnąć swoją ofertę, inaczej ją traci."],
        ["Czy mogę zagrać w Pinochle online ze znajomymi?", "Tak. Wybierz Graj online, potem Zagraj ze znajomym, ustaw 2, 3 lub 4 graczy i wyślij link. Puste miejsca zajmują Hops i jego znajomi, a stół pilnuje każdej licytacji i karty. Gry online toczą się do 1000 punktów. Całość jest darmowa, bez pobierania i bez konta."],
      ],
    },
  },
};

export default pl;
