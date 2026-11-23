import type { TranslatedArticle, SeaBattleDiagram } from "../types";

/** A legal fleet (the same layout as the rules guide). */
export const ONLINE_FLEET: SeaBattleDiagram = {
  kind: "seabattle",
  coords: true,
  rows: Array(10).fill(".........."),
  boats: [
    { r: 1, c: 1, len: 5 },
    { r: 3, c: 8, len: 4, vertical: true },
    { r: 4, c: 1, len: 3 },
    { r: 6, c: 4, len: 3, vertical: true },
    { r: 9, c: 7, len: 2 },
  ],
};

/** Mid-game on the other player's waters: one boat sunk, two hits in a column. */
export const ONLINE_MIDGAME: SeaBattleDiagram = {
  kind: "seabattle",
  coords: true,
  rows: [
    "....o.....",
    ".......o..",
    "..o.......",
    "eeeee...t.",
    "exxxe...x.",
    "eeeee...x.",
    "......o.t.",
    ".o........",
    "......o...",
    ".........o",
  ],
  boats: [{ r: 4, c: 1, len: 3, sunk: true }],
};

const article: TranslatedArticle = {
  source: "play-sea-battle-online-with-friends",
  slug: "statki-online-ze-znajomymi",
  game: "battleship",
  title: "Statki online ze znajomymi: jak zagrać",
  seoTitle: "Statki online ze znajomymi: jak zagrać | GameLake",
  description:
    "Zagraj w Statki online ze znajomym za darmo: wyślij link, ukryjcie statki w tym samym czasie i strzelajcie na zmianę. Szybka gra, zegar tury i FAQ.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby zagrać w Statki online ze znajomym, otwórz [Statki](/pl/gry/statki/) na GameLake, wybierz **Online**, potem **Zagraj ze znajomym** i wyślij link, który dostaniesz. Gdy tylko znajomy go otworzy, oboje w tym samym czasie ustawiacie statki, klikacie **Gotowe!** i strzelacie na zmianę. Gra jest darmowa, działa na telefonie i komputerze, a konto nie jest potrzebne.",
  sections: [
    {
      heading: "Zaproś znajomego krok po kroku",
      blocks: [
        {
          type: "p",
          text: "Statki to klasyczna gra w zgadywanie na morzu, którą wiele osób zna też jako Battleship. Na GameLake możesz zagrać z żółwiem Hopsem albo z prawdziwą osobą przy stole online. Tak założysz grę ze znajomym:",
        },
        {
          type: "ol",
          items: [
            "Otwórz [Statki](/pl/gry/statki/) i kliknij **Online** obok poziomów Łatwy, Średni i Trudny.",
            "Wybierz **Zagraj ze znajomym**. GameLake otworzy prywatny stół dla was dwojga i pokaże link.",
            "Kliknij **Udostępnij**, żeby wysłać go w dowolnym komunikatorze, albo **Kopiuj link** i wklej go sam. Znajomy zobaczy podgląd w stylu „Lily557 zaprasza cię do gry w Statki”.",
            "Znajomy klika w link. Gra otwiera się w jego przeglądarce i sadza go przy twoim stole, bez pobierania i rejestracji.",
            "Bitwa zaczyna się w chwili, gdy dołączy. Nie zamykaj strony, dopóki czekasz.",
          ],
        },
        {
          type: "tip",
          text: "Link utrzymuje twój stół otwarty do godziny, więc spokojnie możesz wysłać go teraz, a zagrać, gdy znajomy wróci do domu. Zmieniłeś zdanie? Kliknij **Anuluj**.",
        },
      ],
    },
    {
      heading: "Ukrywanie statków i kolejność tur online",
      blocks: [
        {
          type: "p",
          text: "Online oboje ustawiacie floty **w tym samym czasie**, więc nikt na nikogo nie czeka. Klikaj **Wymieszaj statki**, aż ustawienie ci się spodoba, i potem **Gotowe!**. Masz na to około minuty; jeśli czas się skończy, losowa poprawna flota ustawi się za ciebie. Potem zaczyna się strzelanie, a kto strzela pierwszy, zmienia się w każdej grze.",
        },
        {
          type: "diagram",
          diagram: ONLINE_FLEET,
          alt: "Plansza 10 na 10 z literami od A do J i cyframi od 1 do 10, a na niej pięć drewnianych statków o długości 5, 4, 3, 3 i 2. Żadne dwa statki się nie stykają, nawet rogami.",
          caption: "Poprawna flota: pięć prostych statków, które się nie stykają. Mieszaj, aż trafisz na układ, który ci pasuje, i kliknij Gotowe!",
        },
        {
          type: "table",
          head: ["", "Statki online"],
          rows: [
            ["Gracze", "2"],
            ["Flota", "5 statków: 5, 4, 3, 3 i 2 pola, nigdy się nie stykają"],
            ["Czas na ustawienie statków", "Około 60 sekund (losowa flota, jeśli czas minie)"],
            ["Czas na strzał", "30 sekund"],
            ["Po trafieniu lub zatopieniu", "Strzelasz jeszcze raz"],
            ["Brak strzału w czasie", "Kolejka przechodzi na drugiego gracza"],
            ["Utrata połączenia", "30 sekund na powrót"],
          ],
          caption: "Stół online działa według tych samych zasad co gra z Hopsem, tylko z zegarem.",
        },
      ],
    },
    {
      heading: "Szybka gra: zagraj z kimś nowym",
      blocks: [
        {
          type: "p",
          text: "Nie masz pod ręką znajomego? Wybierz **Szybką grę**. GameLake połączy cię z następną osobą, która szuka partii w Statki. Jeśli nikt nie pojawi się w ciągu **20 sekund**, miejsce zajmie Hops i zagrasz z nim, więc nigdy nie będziesz patrzeć na pusty akwen.",
        },
        {
          type: "p",
          text: "Wygrane z prawdziwymi osobami liczą się w zakładce **Online** rankingu pod grą: dla dzisiaj, tego tygodnia i wszech czasów. Gry z Hopsem trafiają do rankingów poziomów Łatwy, Średni i Trudny.",
        },
      ],
    },
    {
      heading: "Jak pokonać człowieka, a nie bota",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zmieniaj ustawienie w każdej grze.** Ludzie pamiętają, gdzie stały twoje statki poprzednim razem; Hops nie.",
            "**Przeszukuj planszę w szachownicę.** Każdy statek ma co najmniej dwa pola, więc strzelając co drugie pole, znajdziesz je wszystkie.",
            "**Po trafieniu strzelaj dookoła,** a gdy masz dwa trafienia w jednej linii, idź wzdłuż niej.",
            "**Omijaj wodę wokół zatopionego statku.** Statki się nie stykają, więc te pola są zawsze puste.",
            "**Pilnuj zegara.** Trzydzieści sekund to dużo, ale nie oddawaj znajomemu gry przez zbyt długie myślenie.",
          ],
        },
        {
          type: "diagram",
          diagram: ONLINE_MIDGAME,
          alt: "Plansza przeciwnika w trakcie gry. Zatopiony 3-polowy statek leży na polach B5 do D5, a pola wokół niego są przekreślone. Dwa trafienia stoją jedno nad drugim na I5 i I6, a I4 i I7 są zakreślone jako następne strzały.",
          caption: "Jeden statek zatopiony (przekreślone pola to na pewno woda) i dwa trafienia w jednej kolumnie: następny strzał w I4 lub I7.",
        },
        {
          type: "p",
          text: "Pełny plan poszukiwań znajdziesz w poradniku [Statki: strategia](/pl/poradniki/statki-strategia/). Dopiero zaczynasz? Zacznij od [jak grać w Statki](/pl/poradniki/jak-grac-w-statki/).",
        },
      ],
    },
    {
      heading: "Za darmo, bez konta i dla całej rodziny",
      blocks: [
        {
          type: "p",
          text: "Gra online nic nie kosztuje i nie trzeba się nigdzie rejestrować. Gdy zagrasz po raz pierwszy, GameLake nada ci nazwę gościa, na przykład Lily557, i właśnie ją zobaczy twój znajomy. Nie ma otwartego czatu: gracze mogą wysyłać tylko sześć przyjaznych emotek, takich jak „👋 Cześć!”, „👍 Fajny ruch!” i „🤝 Dobra gra!”. Jeśli chcesz zachować postępy na innym telefonie lub komputerze, możesz później założyć konto, ale nie musisz.",
        },
      ],
    },
  ],
  faq: [
    [
      "Czy mogę zagrać w Statki online ze znajomym za darmo?",
      "Tak. Otwórz Statki, wybierz Online, potem Zagraj ze znajomym i wyślij link. Gra jest darmowa na telefonach, tabletach i komputerach, bez pobierania.",
    ],
    [
      "Czy do gry online potrzebujemy konta?",
      "Nie. GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Konto możesz założyć później, jeśli chcesz zachować postępy na innym urządzeniu.",
    ],
    [
      "Czy jedno z nas może grać na telefonie, a drugie na komputerze?",
      "Tak. Gra działa w każdej nowoczesnej przeglądarce, więc telefon może grać z laptopem, tabletem albo innym telefonem.",
    ],
    [
      "Co się stanie, jeśli nikt nie dołączy do mojej gry?",
      "Stół ze znajomym zostaje otwarty do godziny, gdy czekasz. W Szybkiej grze, jeśli nikt nie pojawi się w ciągu 20 sekund, miejsce zajmie żółw Hops i zagrasz z nim.",
    ],
    [
      "Czy możemy zagrać jeszcze raz po skończonej grze?",
      "Tak. Gdy gra się skończy, oboje klikacie Rewanż. Stół zlicza wyniki między grami, a kto strzela pierwszy, zmienia się za każdym razem.",
    ],
  ],
  related: ["how-to-play-sea-battle", "sea-battle-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
