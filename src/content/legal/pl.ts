import type { LegalSet } from "./types";

const pl: LegalSet = {
  updatedLabel: "Ostatnia aktualizacja",
  about: {
    title: "O GameLake",
    description: "GameLake to darmowa strona z grami w przeglądarce: {games} gier do grania w pojedynkę, ze znajomymi online lub na jednym urządzeniu, w 12 językach.",
    sections: [
      {
        heading: "Czym jest GameLake",
        body: [
          "GameLake to darmowa strona z grami, która działa w przeglądarce na telefonie, tablecie i komputerze. Jest tu {games} gier, wszystkie zrobione przez nas, każda z własnym wyglądem i dźwiękiem.",
          "Kategorie: gry karciane, planszowe, logiczne, słowne, zręcznościowe, gry io i gry idle, a do tego gry dla par i na imprezy.",
        ],
      },
      {
        heading: "Grajcie razem",
        body: [
          "W {online} gier można grać online. Wyślij znajomemu link albo sześcioliterowy kod, opublikuj otwarte wyzwanie lub grajcie na jednym urządzeniu. Jeśli nikt nie dołączy, wolne miejsce zajmie Hops.",
          "Z kontem możesz dodawać znajomych, widzieć, kto jest online, i czatować przy prywatnych stołach (13+).",
        ],
      },
      {
        heading: "Codziennie coś nowego",
        body: [
          "{daily} gier ma codzienne wyzwanie, tego dnia takie samo dla wszystkich. Utrzymuj serię, zdobywaj poziomy i nagrody, pnij się w rankingach.",
        ],
      },
      {
        heading: "Dwanaście języków",
        body: [
          "Angielski, hiszpański, portugalski, turecki, francuski, niemiecki, polski, włoski, niderlandzki, szwedzki, japoński i koreański. Gry słowne korzystają z prawdziwych list słów każdego języka: polska krzyżówka jest naprawdę po polsku.",
        ],
      },
      {
        heading: "Uczciwie z założenia",
        body: [
          "Decydują umiejętności. Łamigłówki, rozdania i poziomy wynikają tylko z zasad gry, nigdy z tego, jak grasz, więc nic nie jest ustawione tak, żebyś przegrał. Utknąłeś? Dotknij Hopsa, żeby wybrać Naucz mnie: pokaże następny ruch i wyjaśni dlaczego.",
          "Reklamy nigdy nie pojawiają się w grze ani na stronie głównej. Poradniki i strony gier mogą wyświetlać reklamy Google wokół treści.",
        ],
      },
      {
        heading: "Graj po swojemu",
        body: [
          "Graj jako gość, niczego nie wypełniając. Konto wymaga tylko nazwy użytkownika i hasła, bez e-maila, i zachowuje postępy na wszystkich urządzeniach. Każdą grę można zapisać do grania offline.",
        ],
      },
      {
        heading: "Kto prowadzi GameLake",
        id: "contact",
        body: [
          "GameLake jest niezależny i sam tworzy swoje gry. Pomysły, błędy lub pytania: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Informacje o open source",
        body: [
          "Listy słów korzystają z danych wordfreq autorstwa Robyn Speer i współtwórców (CC BY-SA 4.0). Analiza partii w Szachach korzysta ze [Stockfish](https://stockfishchess.org) (GNU GPL v3; [licencja i kod](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Polityka prywatności",
    description: "Jakie dane GameLake przechowuje na twoim urządzeniu i naszych serwerach, po co i jak długo, jakie masz wybory i prawa oraz jak je usunąć.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "W skrócie",
        body: [
          "GameLake zbiera jak najmniej danych. Do gry nie musisz podawać nam imienia ani adresu e-mail. Nie sprzedajemy twoich danych, a konto i wyniki możesz usunąć w każdej chwili. Reklamy nigdy nie pojawiają się w grze; poradniki i strony gier mogą wyświetlać reklamy Google wokół treści, które używają plików cookie tylko za twoją zgodą tam, gdzie wymaga tego prawo.",
        ],
      },
      {
        heading: "Kto prowadzi GameLake",
        body: ["GameLake (gamelake.com) odpowiada za dane opisane w tym dokumencie. Kontakt: hello@gamelake.com."],
      },
      {
        heading: "Co jest przechowywane na twoim urządzeniu",
        body: [
          "Żeby gry działały, zapisujemy kilka rzeczy w pamięci lokalnej (local storage) twojej przeglądarki: postępy w grach i zapisane partie, ustawienia, takie jak dźwięk, twój poziom, punkty XP i kapelusze Hopsa oraz, gdy skończysz grę, losowy klucz sesji, który łączy to urządzenie z twoim profilem gościa lub kontem.",
          "Dopóki karta jest otwarta, przechowuje też krótki znacznik najnowszych danych, jakie dostała z naszej bazy danych, żeby kolejne strony pokazywały twoje najnowsze wyniki i ustawienia. Nie zawiera niczego o tobie i znika po zamknięciu karty.",
          "Te dane zostają na twoim urządzeniu. Możesz je usunąć w każdej chwili, czyszcząc dane tej strony w przeglądarce.",
        ],
      },
      {
        heading: "Co jest przechowywane na naszych serwerach",
        body: [
          "Profil gracza: losowy identyfikator gracza, twój pseudonim (losowy, np. „Ripple902”, dopóki go nie zmienisz), twój poziom, wybrany kapelusz i postępy w grach, żeby można je było przywrócić na innym urządzeniu. Zapisujemy też przybliżony kraj (dwuliterowy kod od Cloudflare, nigdy adres IP ani miasto), widoczny dla naszego zespołu obok twojego profilu.",
          "Konto (tylko jeśli je założysz): twoja nazwa użytkownika i bezpiecznie zahaszowane hasło. Nigdy nie przechowujemy samego hasła a adres e-mail tylko wtedy, gdy go dodasz albo zalogujesz się przez Google lub Discorda (patrz niżej). Jeśli nie możesz wejść na swoje konto, nasz zespół może utworzyć jednorazowy link (działa raz, przez 24 godziny), żebyś ustawił nowe hasło; nigdy go nie widzimy. Zapisujemy zmiany, jakie nasz zespół wprowadza na koncie, na przykład poprawiony wynik albo podarowaną nagrodę, dopóki konto nie zostanie usunięte. Niektóre gry zapisują też kopię twojej rozgrywki na koncie, żebyś mógł grać dalej na innym urządzeniu (na razie: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Jest zastępowana przy każdej grze i usuwana razem z kontem.",
          "Wyniki: gra, tryb, wynik, informacja, czy wygrałeś, i kiedy grałeś, żeby działały rankingi i twoja historia. Twój pseudonim, kapelusz i poziom są publicznie widoczne w rankingach.",
          "Ligi (z kontem): każda ukończona runda dodaje na naszym serwerze punkty ligowe na podstawie gry, trybu, tego, czy wygrałeś, i dnia; gry online dodaje serwer stołów. Przechowujemy twoje punkty, ligę i grupę z każdego tygodnia, dni, w które grałeś, jak skończył się każdy tydzień (miejsce oraz awans lub spadek), nagrody ligowe, gry, w których zdobyłeś punkty, i szturchnięcia między znajomymi (jedno dziennie). Twój pseudonim, flaga, poziom, ramka, punkty i dni gry są widoczne dla innych graczy w twojej grupie i w rankingach. Liczniki dzienne są usuwane po 3 dniach, a szturchnięcia po 2; historia tygodni zostaje, dopóki masz konto, i jest usuwana razem z nim. To urządzenie pamięta ostatnio widziane miejsca w twojej grupie (gl-lb-seen) i rundy czekające na wysłanie (gl-league-q).",
          "Anonimowe statystyki użycia: codziennie liczymy, ile razy otwarto strony oraz ile razy rozpoczęto i ukończono gry, z podziałem na język i typ urządzenia (telefon, tablet lub komputer). Te liczby nie są powiązane z tobą, twoim urządzeniem ani adresem IP. Żeby odróżnić odwiedzających od odsłon stron, każda wizyta dostaje też dzienny kod odwiedzającego: jednokierunkowy kod utworzony z twojego adresu IP i typu przeglądarki, zmieszanych z losowym kluczem, który zmienia się codziennie, a potem jest usuwany. Nigdy nie przechowujemy adresu IP; kodu nie da się powiązać z tobą, jest inny każdego dnia i jest usuwany po 35 dniach.",
          "Aktywność podczas wizyt i gier: podczas wizyty zapisujemy, które gry otwierasz, zaczynasz, kończysz lub porzucasz, jak długo aktywnie grasz (tylko gdy strona jest otwarta i z niej korzystasz) oraz czy udostępniasz grę, zapraszasz kogoś lub prosisz o rewanż, razem z kodem kraju, rodzajem urządzenia, językiem i tym, skąd przyszedłeś (na przykład z wyszukiwarki, z aplikacji, która otworzyła link, lub z linku z oznaczeniami kampanii) oraz stroną, na którą trafiłeś. Jeśli masz konto albo profil gościa, te dane są z nim powiązane, żeby nasz zespół mógł zobaczyć aktywność gracza. Aby liczyć powracających odwiedzających, ustawiamy plik cookie gl_v z losowym kodem. Jest wysyłany tylko na nasz adres zliczania, działa 13 miesięcy i odnawia się, gdy wracasz. Tam, gdzie prawo wymaga zgody (UE/EOG, Wielka Brytania, Szwajcaria, Turcja i Brazylia), powstaje dopiero po Twojej zgodzie w informacji o cookies, a nigdy, gdy przeglądarka wysyła sygnał Global Privacy Control; jeśli później odmówisz, usuniemy go przy następnej wizycie. Żeby odsiać boty, sprawdzamy też, czy wizyta pochodzi z sieci centrum danych. Te dane usuwamy po 13 miesiącach. Liczymy też, kiedy logo lub przycisk sponsora zostaje pokazany lub kliknięty oraz kiedy sponsorowana nagroda zostaje zdobyta lub użyta, aby przekazywać sponsorom sumy; sponsorzy nigdy nie wiedzą, kim jesteś. W każdej rundzie liczymy też, ile razy dotykasz ekranu lub naciskasz klawisz w grze, i zapisujemy, czy wyszedłeś, gdy ekran startowy był jeszcze widoczny, żeby widzieć, w którym miejscu gra traci graczy. Gdy publikujemy powiadomienie (w dzwonku na stronie Profil albo jako kartę w rogu strony), liczymy, kiedy zostanie pokazane, zamknięte lub kiedy dotkniesz jego przycisku. Twoja przeglądarka pamięta, które powiadomienia widziałeś i zamknąłeś (gl-notice-seen, gl-notice-closed, gl-notice-shown), a jeśli masz konto, zamknięte zapisujemy z Twoimi postępami, żeby zostały zamknięte także na innych urządzeniach. Gdy udostępniasz lub otwierasz link z zaproszeniem, zakładasz stół online lub do niego dołączasz albo grasz w szybkiej grze, zapisujemy też krótki kod tego stołu i to, czy udało ci się zająć miejsce (a jeśli nie, dlaczego: na przykład stół był pełny albo nasz serwer nie odpowiedział), żeby nasz zespół widział, które zaproszenia działają i kto z kim grał. Zapisujemy też strefę czasową twojego urządzenia (na przykład UTC+3), żeby nasz zespół widział godziny gry w twoim czasie. W niektórych grach zapisujemy też, jak daleko doszła runda (na przykład które pytanie, kartę lub zamek osiągnąłeś), żeby widzieć, gdzie ludzie przestają. Zapisujemy też, które strony otwierasz podczas wizyty (na przykład poradnik, grę lub stronę kategorii), w jakiej kolejności i ile czasu aktywnie spędzasz na każdej, żeby widzieć, które strony ludzie czytają i czy potem zaczynają grać. Te zapisy stron usuwamy po 100 dniach.",
          "Raporty o błędach: gdy coś się zepsuje na stronie, wysyła nam ona komunikat o błędzie, stronę i grę, wersję serwisu i krótki opis urządzenia (na przykład \"iOS, Safari, telefon\"), żebyśmy mogli to naprawić. Nie ma w nich nic, co Cię identyfikuje, a raporty usuwamy po 30 dniach.",
          "Zapisy bezpieczeństwa: żeby uniemożliwić zgadywanie haseł lub zalewanie serwisu zapytaniami, krótko zapisujemy adres IP użyty przy próbach logowania, rejestracji i tworzenia konta gościa. Te zapisy są usuwane po 24 godzinach.",
        ],
      },
      {
        heading: "Logowanie przez Google, Discorda lub e-mail",
        body: [
          "Zamiast hasła możesz zarejestrować się lub zalogować przez Google albo Discorda. Wtedy dostajemy od nich numer twojego konta u nich, nazwę, której tam używasz, i twój adres e-mail (od Discorda tylko wtedy, gdy Discord go sprawdził). Używamy ich tylko do logowania, do pokazania nazwy za pierwszym razem i po to, żeby „Nie pamiętasz hasła?” mogło do ciebie trafić. Nigdy niczego nie publikujemy za ciebie i nigdy nie dostajemy twoich kontaktów ani hasła. Google lub Discorda możesz odłączyć w Ja › Ustawienia › Sposoby logowania (o ile zostaje jeden sposób logowania); usunięcie konta usuwa wszystko.",
          "Jeśli sam dodasz e-mail, wysyłamy wiadomość z linkiem do potwierdzenia; link działa przez 24 godziny. Gdy używasz „Nie pamiętasz hasła?”, wysyłamy link na e-mail twojego konta, żebyś sam ustawił nowe hasło; działa raz, przez 30 minut. Nie wysyłamy żadnych innych e-maili i nie dodajemy cię do list mailingowych. E-maile wychodzą przez usługę pocztową Cloudflare.",
        ],
      },
      {
        heading: "Czat przy prywatnych stołach",
        body: [
          "Przy stołach otwartych z linku od znajomego gracze z kontem, którzy ukończyli 3 gry online, mogą pisać wiadomości; przy stołach z szybkiego dobierania są tylko gotowe emotki. Czat jest dla osób w wieku 13+.",
          "Każdą napisaną wiadomość przechowujemy z twoim identyfikatorem gracza, nazwą użytkownika, kodem stołu, grą i godziną, także te zatrzymane przez nasz automatyczny filtr (nikt ich nie widzi). Trzymamy je 30 dni, żeby móc sprawdzać zgłoszenia i chronić graczy, a potem usuwamy. Jeśli gracz zostanie zgłoszony, ostrzeżony, wyciszony lub zablokowany, jego wiadomości są przechowywane razem z tą sprawą do 1 roku.",
          "Gdy ktoś zgłosi gracza, zgłoszenie zachowuje kopię ostatnich wiadomości przy stole. Zgłoszenia, wyciszenia i blokady oraz twoje odwołania przechowujemy przez 1 rok jako zapis tego, jak je rozpatrzyliśmy; jeśli wymaga tego prawo, możemy je przekazać władzom. Ukrycie czyichś wiadomości zmienia tylko twój ekran i nie jest zapisywane.",
          "Żeby zablokowani gracze nie mogli po prostu założyć nowego konta, przechowujemy też zakodowany odcisk sieci, z której piszesz: jednokierunkowy skrót Twojego adresu IP utworzony z tajnym kluczem (sam adres nigdy nie jest przechowywany). Usuwamy go po 30 dniach. Jeśli konto zostanie zablokowane, odciski jego sieci są przechowywane, dopóki trwa blokada, najwyżej 30 dni, a nowe konto założone po blokadzie, które pisze z jednej z nich, jest wstrzymane, dopóki tego nie sprawdzimy. Konta założone przed blokadą nigdy nie są objęte tym sprawdzeniem.",
          "Filtr i automatyczne wyciszenia działają na naszych serwerach; zgłoszenia i odwołania sprawdza człowiek z naszego zespołu. Od wyciszenia lub blokady możesz raz odwołać się z okna czatu.",
        ],
      },
      {
        heading: "Znajomi, wyzwania i powiadomienia",
        body: [
          "Zanim zaczniesz czat lub dodasz znajomych, pytamy o rok urodzenia. Zapisujemy tylko, czy masz co najmniej 13 lat, nigdy sam rok: na koncie i na tym urządzeniu (gl-age). Poniżej 13 lat nie ma czatu ani znajomych; wszystkie gry, także online, działają dalej. Aby chronić dzieci poniżej 13 lat, wiadomości na czacie są automatycznie sprawdzane, czy ktoś nie pisze, że ma mniej niż 13 lat, a gracze mogą zgłosić kogoś, kto wydaje się mieć mniej niż 13 lat. Nasz zespół może wtedy obejrzeć czat, gry i osoby, z którymi gra to konto, oraz oznaczyć je jako poniżej 13 lat albo ponownie zadać pytanie o wiek.",
          "Z kontem możesz dodawać znajomych. Przechowujemy twoich znajomych, zaproszenia (usuwane po 60 dniach bez odpowiedzi), zablokowanych graczy oraz to, z którym kontem i kiedy grałeś online (usuwane po 90 dniach; służy do „Graliście razem” i do ustalenia, kto może wysłać ci zaproszenie). Twoje ustawienia prywatności (kto może wysyłać zaproszenia, rzucać ci wyzwania i widzieć cię online) są zapisane na koncie. Wszystko zaczyna się prywatnie i wszystko jest usuwane razem z kontem.",
          "Otwarte wyzwania, które rzucasz, zostają na naszym serwerze stołów najwyżej 10 minut z twoją nazwą gracza, poziomem i grą; nic więcej nie jest zapisywane. Znajomi widzą, że jesteś online, tylko gdy GameLake jest otwarty w jednej z twoich kart, i tylko jeśli na to pozwolisz. Przy stole online inni gracze widzą małą flagę kraju, z którego pochodzi twoje połączenie; stół zapomina ją po zamknięciu.",
          "Gdy znajomi mogą widzieć, że jesteś online, widzą też, na stronie której gry jesteś („Gra w Szachy”); po jej zamknięciu nic nie zostaje. Przy grze między dwoma kontami zapisujemy, ile razy każde z was wygrało z drugim w tej grze (usuwane po roku), żeby Znajomi mogli pokazać „prowadzisz z nią 2–1”.",
          "Jeśli włączysz powiadomienia, zapisujemy adres push przeglądarki, język, strefę czasową i, gdy jesteś zalogowany, twoje konto, aby dotarło do ciebie wyzwanie od znajomego lub wiadomość, że ktoś przyjął twoje. Każdy push jest pusty; urządzenie pyta nas o treść, którą przechowujemy 30 dni w skrzynce w Profilu. Nie wysyłamy ich między 23:00 a 8:00 twojego czasu. Wyłączysz je w każdej chwili w Profil › Ustawienia.",
          "W Profil › Ustawienia wybierasz, jakie powiadomienia dostajesz: dzienne łamigłówki, seria zaraz się skończy (o 20:00, na podstawie zapisanego postępu: ostatni dzień z dzienną, seria i tarcze), wyzwania i rewanże oraz odblokowane nagrody (np. korona z zeszłego tygodnia). Ten wybór przechowujemy razem z twoim adresem push i na tym urządzeniu (gl-push-off). Z kontem wyzwania, kończąca się seria i korony trafiają też do skrzynki w Profilu, nawet gdy powiadomienia są wyłączone; to urządzenie pamięta, co tam przeczytano lub odrzucono i jakie nagrody widziało odblokowane (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). Twój postęp zapisuje też kilka liczb z każdego miesiąca (rozegrane gry, ulubiona gra, najdłuższa seria dziennych, najlepsze miejsce w tygodniu i nowe odznaki) do podsumowania miesiąca w Profilu; obraz podsumowania powstaje na twoim urządzeniu i nigdzie nie trafia, chyba że go udostępnisz lub zapiszesz. To urządzenie pamięta, kiedy ostatnio był otwarty Profil, i twoje miejsce w tygodniu (gl-me-seen, gl-me-rank0), na potrzeby karty „Gdy cię nie było” i miejsc zdobytych w tym tygodniu. Gdy gracz tuż nad tobą w tygodniowym rankingu pobije jeden z twoich rekordów, Profil i skrzynka powiadomień to pokażą, na podstawie wyników, które już są w rankingach; to urządzenie zapamiętuje, kiedy pokazało to pierwszy raz (gl-rival-seen).",
        ],
      },
      {
        heading: "Jeśli zgłaszasz grę",
        body: [
          "Gdy wysyłasz grę przez stronę Dla twórców, zapisujemy twoje imię lub nazwę studia, twój adres e-mail, tytuł, opis, kategorię i języki gry, podane przez ciebie linki, język strony oraz czas wysłania. Używamy tego wyłącznie do oceny gry i odpowiedzi do ciebie, za twoją zgodą. Nie dodajemy cię do żadnej listy mailingowej.",
          "Zgłoszenia przechowujemy do 12 miesięcy po zakończeniu ich oceny, a w przypadku gier, które publikujemy, dłużej (żeby podać twoje autorstwo). Napisz do nas na hello@gamelake.com, a usuniemy twoje zgłoszenie wcześniej. Żeby ograniczyć spam, adres IP użyty do wysłania formularza jest przechowywany w naszych zapisach bezpieczeństwa do 24 godzin.",
          "Gry osadzone: gdy gra z GameLake jest osadzona na innej stronie, liczymy, ile razy ładuje się dziennie i na której stronie (tylko nazwa domeny), oraz ile różnych osób ją danego dnia widziało, korzystając z tego samego dziennego kodu odwiedzającego. Osadzone gry nie tworzą profilu gracza ani nie wysyłają wyników; postępy zostają w przeglądarce.",
        ],
      },
      {
        heading: "Jeśli napiszesz do nas maila",
        body: [
          "Gdy piszesz na hello@gamelake.com, przechowujemy Twoją wiadomość, adres email i imię w takiej postaci, w jakiej wysyła je Twój program pocztowy, załączniki oraz nasze odpowiedzi w naszej własnej skrzynce w Cloudflare (który dostarcza też maile wysyłane przez nas). Używamy ich tylko po to, żeby Ci odpowiedzieć, i nigdy nie dopisujemy Cię do listy mailingowej. Każdą rozmowę przechowujemy do 2 lat od ostatniej wiadomości; wiadomości, które usuwamy lub oznaczamy jako spam, znikają po 30 dniach. Poproś, a usuniemy Twoje wcześniej.",
        ],
      },
      {
        heading: "Jeśli wspierasz GameLake na Patreonie",
        onlyWhen: "support",
        body: [
          "Jeśli zdecydujesz się wspierać GameLake na Patreonie, płatności obsługuje Patreon zgodnie z własną polityką prywatności; nigdy nie widzimy twojej karty ani danych bankowych. Gdy połączysz Patreon z kontem GameLake, Patreon przekazuje nam tylko numer twojego konta na Patreonie, informację, czy wspierasz GameLake, i ile miesięcznie. Przechowujemy to przy twoim koncie, by włączać lub wyłączać korzyści i odznakę, a Patreon informuje nas o zmianach. Twoja nazwa w GameLake może pojawić się na ścianie wspierających (nigdy kwota); możesz ją ukryć lub odłączyć Patreon w Ja › Ustawienia, a dane są usuwane razem z kontem.",
        ],
      },
      {
        heading: "Po co tego używamy",
        body: [
          "Używamy tych danych wyłącznie do prowadzenia gier, zapisywania twoich postępów, wyświetlania rankingów, dbania o bezpieczeństwo serwisu i sprawdzania, jakie gry lubią gracze. Naszą podstawą prawną jest świadczenie usługi, o którą prosisz, oraz nasz prawnie uzasadniony interes w zapewnieniu jej bezpieczeństwa i ulepszaniu.",
        ],
      },
      {
        heading: "Pliki cookie",
        body: [
          "GameLake nie używa plików cookie do samej gry. Ustawiamy jedno cookie bezpieczeństwa dla administratorów serwisu. Korzystamy też z Google Analytics (Google Ireland Limited i Google LLC), który ustawia pliki cookie _ga i _ga_ z dodatkowym kodem. Są ważne do 2 lat i pomagają nam zobaczyć, z jakich stron i gier korzystają gracze, przy zanonimizowanym adresie IP. Tam, gdzie prawo wymaga twojej zgody (UE/EOG, Wielka Brytania, Szwajcaria, Turcja i Brazylia), pytamy raz, w małym powiadomieniu, i nic od Google nie jest ładowane, dopóki się nie zgodzisz; „Odrzuć” działa tak samo jak „Akceptuj”. W innych miejscach, w tym w Stanach Zjednoczonych, Google Analytics działa, dopóki z niego nie zrezygnujesz. Wszędzie możesz w każdej chwili zmienić swój wybór w „Ustawieniach plików cookie” w stopce (odrzucenie usuwa pliki cookie), a my respektujemy sygnał Global Privacy Control z twojej przeglądarki. W UE/EOG, Wielkiej Brytanii i Szwajcarii ta informacja może mieć postać komunikatu Google o zgodzie, który pyta też o reklamy w naszych poradnikach (zob. \"Reklamy w poradnikach\"). Nasz własny licznik wizyt ustawia też jeden plik cookie, gl_v (losowy kod do liczenia powracających odwiedzających, 13 miesięcy), na tych samych zasadach zgody. Nasz komunikat ma też „Więcej opcji”, gdzie możesz osobno zezwolić na analitykę i spersonalizowane reklamy; gdy spersonalizowane reklamy są wyłączone, reklamy w GameLake nie używają plików cookie do profilowania cię.",
        ],
      },
      {
        heading: "Reklamy w poradnikach",
        body: [
          "Nasze poradniki mogą wyświetlać reklamy Google AdSense (Google Ireland Limited i Google LLC). Same gry i strona główna nigdy nie wyświetlają reklam. Strony gier mogą je pokazywać wokół gry (obok niej, pod rzędem gier i obok poradnika), nigdy w samej grze; wszystko, co ta sekcja mówi o poradnikach, dotyczy też ich. W poradnikach Google i jego partnerzy reklamowi mogą używać plików cookie i podobnych technologii, aby wyświetlać reklamy, ograniczać liczbę ich wyświetleń, mierzyć je i zapobiegać oszustwom, a jeśli się zgodzisz, dobierać reklamy do twoich zainteresowań. Google działa tu jako odrębny administrator danych; jak Google wykorzystuje dane, sprawdzisz na [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "W UE/EOG, Wielkiej Brytanii i Szwajcarii prosimy o zgodę w komunikacie Google, który wymienia cele i partnerów reklamowych; możesz się zgodzić, odmówić albo wybrać i w każdej chwili zmienić decyzję w \"Ustawienia cookies\" w stopce. Jeśli odmówisz, poradniki mogą nadal wyświetlać proste reklamy, które nie używają plików cookie do tworzenia twojego profilu. W Stanach Zjednoczonych możesz wyłączyć reklamy spersonalizowane linkiem prywatności, który Google pokazuje w poradnikach, albo w każdej chwili na [myadcenter.google.com](https://myadcenter.google.com).",
          "Zewnętrzni dostawcy, w tym Google, używają plików cookie, aby wyświetlać reklamy na podstawie twoich wcześniejszych wizyt w GameLake lub na innych stronach. Pliki cookie reklamowe pozwalają Google i jego partnerom wyświetlać ci reklamy na podstawie twoich wizyt w GameLake i/lub na innych stronach w internecie. Reklamy spersonalizowane możesz wyłączyć w [Ustawieniach reklam](https://adssettings.google.com) Google, a pliki cookie niektórych zewnętrznych dostawców do reklam spersonalizowanych na stronie [aboutads.info](https://www.aboutads.info/choices/) (w Europie [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Kto jeszcze przetwarza dane",
        body: [
          "Serwis jest hostowany przez Cloudflare, który dostarcza strony i przechowuje bazę danych. Jak każdy dostawca hostingu, Cloudflare przetwarza twój adres IP, żeby dostarczyć serwis i chronić go przed atakami. Jeśli zaakceptujesz pliki cookie analityczne, Google (Google Analytics) otrzymuje też informacje o twoich odsłonach stron i zanonimizowany adres IP oraz działa jako nasz podmiot przetwarzający; dane mogą być przekazywane poza twój kraj z zastosowaniem standardowych zabezpieczeń Google. Przy tym samym wyborze Ahrefs (Ahrefs Pte. Ltd., Singapur) liczy dla nas odsłony stron w Ahrefs Web Analytics: nie używa plików cookie i niczego nie zapisuje na twoim urządzeniu, otrzymuje adres strony, informację, skąd przyszedłeś, i twój adres IP (tylko do ustalenia kraju, nie jest przechowywany) oraz działa jako nasz podmiot przetwarzający. Poza tym nie udostępniamy twoich danych nikomu innemu.",
          "W poradnikach Google (AdSense) i partnerzy reklamowi wymienieni w komunikacie Google o zgodzie otrzymują dane, takie jak adres IP i informacje o urządzeniu, aby wyświetlać i mierzyć reklamy, jak opisano w części \"Reklamy w poradnikach\".",
        ],
      },
      {
        heading: "Jak długo je przechowujemy",
        body: [
          "Twój profil, konto i wyniki przechowujemy, dopóki ich nie usuniesz. Gracze-goście, którzy bardzo długo nie grali, mogą zostać usunięci. Zapisy bezpieczeństwa są usuwane po 24 godzinach.",
        ],
      },
      {
        heading: "Twoje wybory i prawa",
        body: [
          "Na stronie Moje gry możesz w każdej chwili zmienić pseudonim, wylogować się albo usunąć konto razem ze wszystkimi wynikami. W zależności od miejsca zamieszkania możesz mieć też prawo dostępu do swoich danych, ich sprostowania, przeniesienia lub usunięcia albo sprzeciwu wobec ich przetwarzania; napisz na hello@gamelake.com, a pomożemy. Możesz też złożyć skargę do organu nadzorczego ds. ochrony danych w swoim kraju (w Polsce jest to Prezes Urzędu Ochrony Danych Osobowych).",
        ],
      },
      {
        heading: "Dzieci",
        body: [
          "GameLake to serwis dla ogółu odbiorców i każdy może grać jako gość. Nie zbieramy świadomie danych osobowych od dzieci poniżej 13. roku życia ponad to, co jest potrzebne do prowadzenia gier. Jeśli uważasz, że dziecko założyło konto, skontaktuj się z nami, a je usuniemy.",
        ],
      },
      {
        heading: "Zmiany",
        body: ["Jeśli zmienimy sposób postępowania z danymi, zaktualizujemy tę stronę i datę na samej górze."],
      },
    ],
  },
  terms: {
    title: "Regulamin",
    description: "Proste zasady korzystania z GameLake: konta i pseudonimy, uczciwa gra, nasze treści, osadzanie gier, zgłaszanie gier oraz zmiany.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "Korzystanie z GameLake",
        body: [
          "Z GameLake można korzystać za darmo do osobistej rozrywki. Grając, akceptujesz ten regulamin. Jeśli się z nim nie zgadzasz, nie korzystaj z serwisu.",
        ],
      },
      {
        heading: "Konta i pseudonimy",
        body: [
          "Nie udostępniaj nikomu swojego hasła; odpowiadasz za to, co dzieje się na twoim koncie. Pseudonimy są publicznie widoczne w rankingach, więc nie używaj nazw obraźliwych, podszywających się pod kogoś ani zawierających dane osobowe. Możemy zmienić dowolny pseudonim lub usunąć dowolne konto, które łamie te zasady.",
        ],
      },
      {
        heading: "Graj fair",
        body: [
          "Nie oszukuj, nie używaj botów ani skryptów, nie wysyłaj fałszywych wyników i nie próbuj zepsuć, przeciążyć ani uzyskać nieautoryzowanego dostępu do serwisu. Możemy usuwać wyniki i zawieszać graczy, którzy to robią.",
        ],
      },
      {
        heading: "Czat",
        body: [
          "Bądź miły. Żadnych obelg, nienawiści, treści seksualnych, gróźb, spamu ani reklam i nigdy nie pytaj o dane osobowe ani ich nie podawaj (prawdziwe imiona, adresy, telefony, media społecznościowe czy inne aplikacje). Nie próbuj obchodzić filtra.",
          "Wiadomości łamiące te zasady są zatrzymywane automatycznie, a powtarzanie ich cię wycisza: 2 w 10 minut na godzinę, trzecia tego samego dnia na 24 godziny. Zgłoszenia od 2 osób wyciszają cię do czasu, aż to sprawdzimy. Możemy każdego ostrzec, wyciszyć, zablokować na czacie lub zamknąć jego konto; 3 potwierdzone ostrzeżenia lub wyciszenia w ciągu roku oznaczają 7 dni blokady czatu. Możesz raz odwołać się z okna czatu. Zakładanie nowego konta, żeby obejść blokadę, jest zabronione: nowe konta, które piszą z sieci zablokowanego gracza, są wstrzymane, dopóki tego nie sprawdzimy.",
        ],
      },
      {
        heading: "Nasze treści",
        body: [
          "Gry, grafiki, postacie (w tym Hops), teksty i kod w GameLake należą do GameLake. Chętnie widzimy udostępniane linki i zrzuty ekranu, ale nie kopiuj ani nie publikuj ponownie gier ani grafik.",
        ],
      },
      {
        heading: "Osadzanie naszych gier",
        body: [
          "Możesz bezpłatnie osadzać własne gry GameLake na swojej stronie, używając kodu z przycisku Osadź lub ze strony Dla twórców. Zostaw ramkę, pasek GameLake i link do źródła bez zmian: nie przycinaj ich, nie zasłaniaj, nie nakładaj niczego na nie ani nie ukrywaj, nie przedstawiaj gier jako własnych i nie osadzaj ich na stronach z treściami nielegalnymi, dla dorosłych, szerzącymi nienawiść lub związanymi z hazardem. Osadzenie nie daje ci żadnych praw do gier poza wyświetlaniem ich w ten sposób. Możemy wyłączyć osadzanie na stronach, które łamią te zasady (gra zostaje wtedy zastąpiona linkiem do zagrania w nią w GameLake), oraz w każdej chwili zmieniać lub wycofywać gry.",
        ],
      },
      {
        heading: "Zgłaszanie gier",
        body: [
          "Jeśli wyślesz nam grę, zachowujesz prawa autorskie. Udzielasz GameLake bezpłatnej, niewyłącznej licencji, ważnej na całym świecie, na hostowanie, adaptowanie, tłumaczenie i wyświetlanie gry z oznaczeniami GameLake, w tym w osadzeniach na innych stronach, i potwierdzasz, że masz prawa do wszystkiego, co w niej jest. W zamian podajemy twoje autorstwo, z imieniem i linkiem, na stronie gry oraz w naszych podziękowaniach. Nie płacimy za zgłoszenia i nie mamy obowiązku publikować żadnej gry. Przyjęte gry oceniamy i odbudowujemy sami; przesłany kod nigdy nie działa w GameLake bez sprawdzenia.",
        ],
      },
      {
        heading: "Brak gwarancji",
        body: [
          "Dokładamy starań, żeby GameLake działał sprawnie, ale serwis jest udostępniany w stanie, w jakim jest, bez gwarancji. Postępy zapisane tylko na twoim urządzeniu mogą przepaść, jeśli dane przeglądarki zostaną wyczyszczone. W zakresie dozwolonym przez prawo GameLake nie ponosi odpowiedzialności za żadne straty wynikające z korzystania z serwisu.",
        ],
      },
      {
        heading: "Zmiany",
        body: [
          "Możemy od czasu do czasu aktualizować gry i ten regulamin. Data na górze pokazuje najnowszą wersję. Pytania? Napisz na hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default pl;
