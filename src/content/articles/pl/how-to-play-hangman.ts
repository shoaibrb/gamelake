import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hangman",
  slug: "jak-grac-w-wisielca",
  game: "hangman",
  title: "Jak grać w wisielca: zasady i sposoby na wygraną",
  seoTitle: "Jak grać w wisielca: zasady i wskazówki | GameLake",
  description: "Zasady wisielca prostym językiem: jak wymyślić hasło, jak działają litery i pudła oraz kolejność liter i sztuczki, dzięki którym wygrasz.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W wisielca gra się tak: jedna osoba wymyśla **tajne hasło** i rysuje **kreskę na każdą literę**. Druga zgaduje **po jednej literze**: trafiona litera trafia na wszystkie pasujące miejsca, a pudło dorzuca **kolejną kreskę do rysunku wisielca**. Odgadnij hasło, zanim rysunek będzie gotowy, i wygrywasz. Zacznij od **A, E i innych samogłosek**, a potem sprawdzaj częste spółgłoski, takie jak **N, R, S i T**.",
  sections: [
    {
      heading: "Zasady",
      blocks: [
        {
          type: "ol",
          items: [
            "Osoba układająca hasło wymyśla słowo i rysuje kreskę (_) na każdą literę. Podanie **kategorii** (zwierzę, jedzenie) sprawia, że gra jest uczciwsza.",
            "Zgadujący wymienia jedną literę.",
            "Jeśli litera jest w haśle, wpisujesz ją w **każde** pasujące miejsce.",
            "Jeśli jej nie ma, dorysowujesz kolejną część ludzika, a literę zapisujesz z boku, żeby nikt nie zgadywał jej drugi raz.",
            "Zgadujący może w każdej chwili spróbować podać całe hasło. Błędne hasło zwykle liczy się jako pudło.",
            "Zgadujący wygrywa, gdy odgadnie hasło. Układający wygrywa, jeśli rysunek będzie gotowy wcześniej.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "AOEM", used: [2, 3], slots: "_O_A", theme: "Zwierzęta" },
          alt: "Kafelki z literami A, O, E i M. E i M są wyszarzone jako pudła. Nad nimi wzór _O_A dla zwierzęcia.",
          caption: "Zwierzęta, 4 litery, dwa pudła: _O_A to może być KOZA, ROPA albo SOWA. Dobra następna litera to K, S albo Z.",
        },
      ],
    },
    {
      heading: "Ile masz pudeł?",
      blocks: [
        {
          type: "p",
          text: "To zależy od tego, jak szczegółowy jest rysunek. Klasyczny ludzik to **6 pudeł** (głowa, tułów, dwie ręce, dwie nogi). Jeśli dodasz szubienicę (podstawa, słup, belka, sznur), wychodzi 10. W [Wisielcu na GameLake](/pl/gry/wisielec/) masz **10 pudeł na poziomie łatwym, 7 na normalnym i 5 na trudnym**.",
        },
      ],
    },
    {
      heading: "Od jakich liter zacząć",
      blocks: [
        {
          type: "table",
          head: ["Kolejność", "Litery", "Dlaczego"],
          rows: [
            ["1.", "A, E, I, O", "Samogłoski najszybciej pokazują kształt słowa. A, I, E i O to jedne z najczęstszych liter w polskich słowach."],
            ["2.", "Z, N, R, S, W", "Bardzo częste spółgłoski."],
            ["3.", "Y, T, K, D, P, M, L", "Środek stawki: wybieraj, patrząc na wzór."],
            ["4.", "C, Ł, U, J, B, G, H", "Rzadsze: sięgaj po nie, gdy wzór na to wskazuje."],
            ["Na końcu", "Ć, Ń, Ź, F, Ż, Ą, Ę", "Rzadkie litery i polskie znaki: dopiero gdy hasło ich wymaga."],
          ],
        },
        {
          type: "p",
          text: "**Pamiętaj o polskich znakach.** Ą, Ę, Ó, Ś, Ż i reszta to osobne litery. Jeśli hasło ma ogonek, zgadniesz go dopiero po wpisaniu właściwego znaku, a nie zwykłego A czy E. Gdy w krótkim słowie wypadły już wszystkie typowe samogłoski, a hasło wciąż nie wygląda znajomo, sprawdź Ó, Ą albo Ę.",
        },
      ],
    },
    {
      heading: "Sztuczki, które pomagają wygrać",
      blocks: [
        {
          type: "ul",
          items: [
            "**Myśl wzorami, nie pojedynczymi literami.** Gdy widzisz _O_A, wypisz pasujące słowa (KOZA, SOWA, ROPA, ROLA) i wybierz literę, która najlepiej je rozdziela.",
            "**Patrz na końcówki słów.** -OWAĆ, -ANIE, -ENIE, -ECZ, -ŚĆ i -OŚĆ pojawiają się bardzo często. Jedno trafienie w Ć, Ś albo W potrafi odsłonić całą końcówkę.",
            "**Pamiętaj o parach.** Po C często stoi Z lub H, a po S bywa Z albo Z z kropką. Litera Q w polskich hasłach prawie nie występuje, więc nie marnuj na nią pudła.",
            "**Wykorzystaj kategorię.** W kategorii „Ptaki” hasło _ _ _ A to pewnie SOWA albo CZAPLA, a _ _ _ _ K to może KRUK.",
            "**Podaj hasło, gdy jesteś pewien.** Odgadnięcie go wcześniej oszczędza pudła na następną rundę.",
          ],
        },
        {
          type: "tip",
          text: "Utknąłeś w [Wisielcu na GameLake](/pl/gry/wisielec/)? Naciśnij „Naucz mnie”, a Hops podpowie literę, która występuje w największej liczbie słów pasujących jeszcze do wzoru. To ta sama sztuczka, której używają najlepsi gracze.",
        },
      ],
    },
    {
      heading: "Warianty do wypróbowania",
      blocks: [
        {
          type: "ul",
          items: [
            "**Przysłowia i powiedzenia:** zgaduj całe powiedzenie zamiast jednego słowa, ze spacjami między wyrazami. Zobacz [dobre hasła do wisielca](/pl/poradniki/wisielec-hasla/).",
            "**Tryb trudny:** krótkie słowa z rzadkimi literami. Sprawdź [trudne hasła do wisielca](/guides/hard-hangman-words/).",
            "**Drużyny:** dwie drużyny zgadują na zmianę, a każda ma własne pudła.",
            "**Hasło dnia:** na GameLake jest jedno wspólne hasło każdego dnia, takie samo dla wszystkich.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Jak grać w wisielca?", "Jedna osoba wymyśla tajne hasło i rysuje kreskę na każdą literę. Druga zgaduje litery: trafione wpisuje się w puste miejsca, a pudła dodają kolejną część rysunku wisielca. Odgadnij hasło, zanim rysunek będzie gotowy."],
    ["Ile pudeł masz w wisielcu?", "Zwykle 6 błędnych liter: głowa, tułów, dwie ręce i dwie nogi, a więcej, jeśli rysujesz też szubienicę. GameLake daje 10 pudeł na poziomie łatwym, 7 na normalnym i 5 na trudnym. Trafione litery nigdy nie liczą się jako błąd."],
    ["Od jakiej litery zacząć w wisielcu?", "Od samogłosek: A, E, I, O to jedne z najczęstszych liter w polskich słowach. Potem sprawdzaj spółgłoski Z, N, R, S i W."],
    ["Jakie hasło jest najtrudniejsze w wisielcu?", "Krótkie słowa z rzadkimi literami i polskimi znakami, jak ŹDŹBŁO, ŻÓŁW albo ŚŁÓJ. Zobacz naszą listę trudnych haseł do wisielca."],
    ["Czy w wisielcu można podać całe hasło?", "Tak, w każdej chwili. Większość osób liczy błędne hasło jako jedno pudło."],
    ["Czy mogę zagrać w wisielca online ze znajomymi?", "Tak. W Wisielcu na GameLake wybierz 2 graczy na jednym urządzeniu albo opcję online i „Zagraj ze znajomym”, żeby wysłać link 2–6 graczom."],
  ],
  related: ["hard-hangman-words", "good-hangman-words", "how-to-play-word-ladder"],
};

export default article;
