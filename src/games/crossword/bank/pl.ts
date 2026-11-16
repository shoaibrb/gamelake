/** Polskie słowa do krzyżówki: „SŁOWO|podpowiedź” w każdej linii (polskie znaki zostają, bez Q, V, X). */
const bank = `
AKTOR|Gra role w filmie
ALFABET|Wszystkie litery po kolei
ANANAS|Tropikalny owoc z liściastą czupryną
ARBUZ|Wielki zielony owoc, w środku czerwony
AUTOBUS|Wozi pasażerów po mieście
BABCIA|Mama mamy albo táty
BAGAŻ|Walizki i torby w podróży
BALON|Napełniony powietrzem unosi się w górę
BANAN|Długi żółty owoc
BARSZCZ|Czerwona zupa z buraków
BASEN|Tu się pływa, ale nie w morzu
BATUT|Skaczesz na nim jak na sprężynie
BIAŁY|Kolor śniegu
BIBLIOTEKA|Miejsce pełne książek do wypożyczenia
BIEGAĆ|Szybko przebierać nogami
BILET|Trzeba go mieć do pociągu albo kina
BLUZA|Ciepła część ubioru z kapturem
BOCIAN|Ptak z długimi nogami, gniazdo ma na dachu
BRAT|Chłopiec z tej samej rodziny co ty
BRĄZOWY|Kolor czekolady
BRZOZA|Drzewo z białą korą
BUDYNEK|Dom, szkoła lub blok
BUTY|Zakładasz je na stopy
BURZA|Grzmoty i błyskawice
BUŁKA|Okrągłe pieczywo na śniadanie
CEBULA|Warzywo, które wyciska łzy
CEGŁA|Z niej buduje się mury
CHLEB|Podstawowe pieczywo
CHMURA|Biała lub szara na niebie
CHODNIK|Tędy chodzą piechurzy
CIASTO|Słodki wypiek na urodziny
CIEPŁY|Nie zimny, nie gorący
CUKIER|Słodki biały proszek
CYTRYNA|Kwaśny żółty owoc
CZAPKA|Nakrycie głowy zimą
CZARNY|Kolor węgla
CZERWONY|Kolor truskawki
CZEKOLADA|Słodka tabliczka, topi się w dłoni
CZYTAĆ|Patrzeć na literki i rozumieć tekst
DACH|Na górze domu
DESZCZ|Kapie z chmur
DŁOŃ|Część ręki z palcami
DOM|Tu mieszka rodzina
DROGA|Jadą nią samochody
DRZEWO|Ma pień, gałęzie i liście
DRZWI|Otwierasz je, żeby wejść
DYNIA|Pomarańczowe warzywo na Halloween
DZIADEK|Tata taty albo mamy
DZIECKO|Mały człowiek
DZIEŃ|Jasna część doby
DZWONEK|Brzęczy na przerwę w szkole
DŹWIG|Podnosi ciężary na budowie
EKRAN|Świeci w telewizorze
FARTUCH|Chroni ubranie podczas gotowania
FILM|Oglądasz go w kinie
FIOLETOWY|Kolor śliwki
FLET|Dęty instrument, na którym gra się ustami
FOTEL|Wygodne miękkie siedzisko
FRYZJER|Obcina włosy
GARAŻ|Tu parkuje samochód
GARNEK|Gotuje się w nim zupę
GITARA|Ma sześć strun
GŁOWA|Na niej rosną włosy
GOŁĄB|Ptak, który siedzi na rynku
GORĄCY|Parzy jak ogień
GÓRA|Bardzo duże wzniesienie
GRAĆ|Bawić się albo muzykować
GRUSZKA|Owoc w kształcie dzwonka
GRZYB|Rośnie w lesie, zbiera się go w koszyk
GWIAZDA|Błyszczy na nocnym niebie
HAMAK|Wisząca sieć do leżenia
HOKEJ|Gra się w niego kijem i krążkiem
HULAJNOGA|Odpychasz się nogą i jedziesz
IGŁA|Mała, ostra, z uszkiem na nitkę
JABŁKO|Czerwony lub zielony owoc
JAGODA|Mała niebieska owocowa kulka z lasu
JAJKO|Znosi je kura
JASNY|Nie ciemny
JESIEŃ|Pora roku, gdy liście spadają
JEŚĆ|Wkładać jedzenie do buzi
JEZIORO|Duża woda otoczona lądem
JEŻ|Zwierzak pełen kolców
KAKTUS|Kolczasta roślina z pustyni
KALENDARZ|Pokazuje dni i miesiące
KAMIEŃ|Twardy, leży na ziemi
KANAPA|Siadasz na niej przed telewizorem
KANAPKA|Chleb z serem lub pomidorem
KAPCIE|Domowe buty
KAPUSTA|Zielona głowa w warzywniaku
KARTKA|Skrawek papieru do pisania
KASZTAN|Brązowy owoc, z którego robi się ludziki
KAWA|Pachnący ciemny napój dorosłych
KIEROWCA|Prowadzi auto
KLASA|Tu uczysz się razem z kolegami
KLUCZ|Otwiera zamek
KOCIAK|Mały kot
KOGUT|Pieje rano
KOLACJA|Wieczorny posiłek
KOLANO|Zgina się w nodze
KOLOR|Czerwony albo niebieski
KOMIN|Wychodzi z niego dym
KOMPUTER|Maszyna z klawiaturą i ekranem
KONIK|Mały kuc lub zabawka na biegunach
KOSZ|Do niego wpada piłka w grze
KOSZULA|Ubranie z guzikami i kołnierzykiem
KOT|Mruczy i łapie myszy
KOWBOJ|Jeździ konno na Dzikim Zachodzie
KRAJ|Polska albo Włochy
KREDKA|Rysujesz nią kolorowe obrazki
KRÓL|Nosi koronę
KRÓLIK|Ma długie uszy i skacze
KROWA|Daje mleko
KRZESŁO|Siadasz na nim przy stole
KSIĄŻKA|Ma kartki i okładkę
KSIĘŻYC|Świeci nocą na niebie
KUCHNIA|Pomieszczenie do gotowania
KURA|Znosi jajka
KURTKA|Zakładasz ją, gdy robi się zimno
KWIAT|Pachnie i ma płatki
LAMPA|Daje światło
LATAĆ|Poruszać się w powietrzu
LATO|Najcieplejsza pora roku
LEKARZ|Leczy chorych
LEŚNY|Związany z lasem
LEW|Król zwierząt z grzywą
LIPIEC|Miesiąc wakacji
LIS|Rudy spryciarz z puszystym ogonem
LISTONOSZ|Przynosi listy
LODY|Zimny deser z wafelkiem
LODÓWKA|Trzyma jedzenie w chłodzie
LOTNISKO|Stąd startują samoloty
ŁAWKA|Siedzisz na niej w parku
ŁAZIENKA|Tu myjesz zęby
ŁĄKA|Zielona trawa i kwiatki
ŁÓDKA|Pływa po wodzie, ma wiosła
ŁÓŻKO|Mebel do spania
ŁYŻKA|Jesz nią zupę
ŁYŻWY|Zakładasz je, by jeździć po lodzie
MAGIK|Wyczarowuje króliki z kapelusza
MAJTKI|Bielizna pod spodniami
MALARZ|Tworzy obrazy farbami
MAMA|Rodzicielka
MAPA|Pokazuje drogę i kraje
MARCHEW|Pomarańczowe warzywo, lubią je króliki
MASŁO|Smarujesz nim chleb
MECZ|Dwie drużyny walczą o wynik
MEDAL|Dostaje go zwycięzca
MIASTO|Dużo domów i ulic
MIÓD|Słodki dar pszczół
MIESIĄC|Styczeń lub luty
MIĘSO|Kotlet jest z niego zrobiony
MLEKO|Biały napój od krowy
MOST|Przechodzisz nim nad rzeką
MOTYL|Kolorowy owad ze skrzydłami
MROZ|Silne zimno zimą
MRÓWKA|Pracowity mały owad
MUCHA|Brzęczący owad przy oknie
MUZYKA|Słuchasz jej w radiu
MYDŁO|Dzięki niemu ręce są czyste
MYSZ|Mały gryzoń, boi się kota
MYŚLEĆ|Pracować głową
NIEBIESKI|Kolor nieba w pogodny dzień
NIEBO|Nad głową, są na nim chmury
NIEDŹWIEDŹ|Wielki brunatny zwierz, lubi miód
NOC|Gdy jest ciemno i śpimy
NOGA|Chodzisz na niej
NOŻYCZKI|Tną papier
NURKOWAĆ|Pływać pod wodą
OBIAD|Główny posiłek w środku dnia
OBRAZ|Wisi na ścianie w ramce
OCEAN|Ogromne wodne przestrzenie
OGON|Pies nim merda
OGRÓD|Przy domu rosną w nim kwiaty
OGÓREK|Zielone podłużne warzywo
OKNO|Przez nie patrzysz na podwórko
OKO|Służy do patrzenia
OPADY|Deszcz lub śnieg
ORZEŁ|Wielki ptak drapieżny
OSA|Żółto-czarny owad, który żądli
OWCA|Daje wełnę
OŁÓWEK|Piszesz nim i możesz zetrzeć gumką
PAJĄK|Osiem nóg i sieć
PALEC|Jeden z pięciu na dłoni
PAN|Grzeczne zwrócenie się do mężczyzny
PAPUGA|Kolorowy ptak, który powtarza słowa
PARASOL|Chroni przed słońcem lub deszczem
PARK|Zielone miejsce do spacerów w mieście
PIEC|Grzeje dom albo piecze chleb
PIEROGI|Ciasto z farszem, gotowane w wodzie
PIES|Wierny przyjaciel człowieka
PIŁKA|Kopiesz ją na boisku
PIOSENKA|Śpiewasz ją z tekstem
PISAĆ|Zostawiać litery na papierze
PIZZA|Okrągłe włoskie danie z serem
PLAC|Otwarta przestrzeń w mieście
PLAŻA|Piasek nad morzem
PLECAK|Nosisz go na plecach do szkoły
POCIĄG|Jedzie po szynach
POGODA|Słońce, deszcz albo śnieg
POKÓJ|Pomieszczenie w mieszkaniu
POLICJANT|Dba o porządek na ulicy
POMIDOR|Czerwone warzywo do sałatki
PONIEDZIAŁEK|Pierwszy dzień tygodnia
POTOK|Mała rzeczka
PRALKA|Pierze ubrania
PRZYJACIEL|Kumpel, z którym się lubisz
PSZCZOŁA|Zbiera nektar i robi miód
PTAK|Ma skrzydła i dziób
PUCHAR|Nagroda dla drużyny
PUSTYNIA|Dużo piasku i mało wody
RADIO|Z niego słychać muzykę i wiadomości
RAKIETA|Leci w kosmos
RAMIĘ|Łączy rękę z tułowiem
RANO|Początek dnia
REKIN|Groźna ryba z ostrymi zębami
RĘKA|Ma palce i dłoń
RĘCZNIK|Wycierasz nim ręce
RIKSZA|Rowerowa taksówka na trzech kołach
ROBOT|Maszyna, która potrafi wykonywać zadania
RODZINA|Mama, tata i dzieci
ROWER|Jeździsz na nim na dwóch kółkach
ROZMAWIAĆ|Wymieniać słowa z kimś
RYBA|Pływa w wodzie
RYŻ|Białe ziarenka do obiadu
RZEKA|Płynie do morza
SAMOCHÓD|Jeździ po drodze na czterech kołach
SAMOLOT|Lata wysoko, wozi pasażerów
SANKI|Zjeżdżasz na nich ze wzgórza
SAŁATA|Zielone liście w misce
SERCE|Bije w piersi
SER|Żółty, z dziurami
SKARPETKI|Noś je na stopach w bucie
SKOCZYĆ|Odbić się nogami od ziemi
SKRZYPCE|Instrument ze smyczkiem
SŁOŃ|Ogromne zwierzę z trąbą
SŁOŃCE|Świeci i grzeje w dzień
SŁODKI|Taki jak cukier
SMOK|Bajkowy gad, który zieje ogniem
SNIEG|Biały puch zimą
SOK|Napój wyciśnięty z owoców
SOWA|Nocny ptak, który huka
SPODNIE|Ubranie na nogi
SPORT|Bieganie, pływanie, gra w piłkę
STÓŁ|Przy nim jemy posiłki
STRAŻAK|Gasi pożary
STRUMIEŃ|Wąski potok
SUKIENKA|Ubranie, które często noszą dziewczynki
SZAFA|Trzymasz w niej ubrania
SZALIK|Owijasz nim szyję zimą
SZKOŁA|Tu chodzą uczniowie
SZPITAL|Tu leczą chorych
KANGUR|Skacze i nosi młode w torbie
ŚLIMAK|Wolno pełza i ma muszlę
ŚLIWKA|Fioletowy owoc z pestką
ŚNIADANIE|Poranny posiłek
ŚNIEG|Leży na ziemi, gdy jest mróz
ŚPIEWAĆ|Wydawać dźwięki jak piosenkarz
ŚPIĄCY|Taki, kto drzemie w łóżku
ŚWIATŁO|Dzięki niemu widzimy
ŚWIECA|Płonie na torcie
TABLICA|Nauczyciel pisze na niej kredą
TANCERKA|Tańczy na scenie
TANIEC|Ruch w rytm muzyki
TATA|Rodzic płci męskiej
TEATR|Aktorzy grają na scenie
TELEFON|Dzwoni, gdy ktoś dzwoni
TELEWIZOR|Pudło z ekranem do oglądania filmów
TENIS|Gra z rakietą i piłeczką nad siatką
TORBA|Noszona na ramieniu
TORT|Urodzinowe ciasto ze świeczkami
TRAKTOR|Maszyna rolnika na polu
TRAWA|Zielona na łące
TRĄBA|Ma ją słoń
TRUSKAWKA|Czerwony owoc z pesteczkami na skórce
TULIPAN|Wiosenny kwiat z cebulki
TYGRYS|Duży pasiasty kot
UCHO|Dzięki niemu słyszysz
UCZEŃ|Chłopiec w szkole
ULICA|Wzdłuż niej stoją domy
UŚMIECH|Pokazujesz go, gdy jesteś wesoły
WAKACJE|Czas bez szkoły
WALIZKA|Pakujesz do niej rzeczy na wyjazd
WARZYWO|Marchew albo ogórek
WĄŻ|Długi gad bez nóg
WIATR|Porusza liśćmi na drzewach
WIEDZA|To, co zdobywasz na lekcjach
WIEŚ|Tu są pola i gospodarstwa
WIEWIÓRKA|Rudy gryzoń zbierający orzechy
WIOSNA|Pora roku, gdy budzi się przyroda
WODA|Pijesz ją, gdy chce ci się pić
WRÓBEL|Mały szary ptaszek
WTOREK|Dzień po poniedziałku
WYSOKI|Taki, który sięga daleko w górę
ZAJĄC|Szybko biega, ma długie uszy
ZAMEK|Mieszka w nim król
ZEGAR|Pokazuje godzinę
ZEGAREK|Nosisz go na nadgarstku
ZEBRA|Pasiasty koń z sawanny
ZIELONY|Kolor trawy
ZIEMIA|Nasza planeta
ZIMA|Pora roku ze śniegiem
ZIMNY|Odwrotnie niż ciepły
ZOO|Tu oglądamy dzikie zwierzęta
ZUPA|Gorące danie w talerzu
ZŁOTY|Kolor monety albo korony
ZĄB|Gryziesz nim jedzenie
ŻABA|Kum, kum i skacze po stawie
ŻAGIEL|Wiatr popycha nim łódź
ŻÓŁTY|Kolor banana
ŻÓŁW|Wolny gad z pancerzem
ŻYRAFA|Zwierzę z bardzo długą szyją
`;

export default bank;
