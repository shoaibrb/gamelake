import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-by-number",
  slug: "jak-kolorowac-wedlug-numerow",
  game: "colorbynumber",
  title: "Kolorowanie według numerów – jak grać",
  seoTitle: "Kolorowanie według numerów – zasady | GameLake",
  description: "Jak działają kolorowanki z numerami: wybór koloru, malowanie numerowanych kwadratów, przeciąganie, powiększanie, obrazek dnia i wspólne malowanie.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "W kolorowance z numerami każdy kwadrat obrazka ma **numer**, a każdy numer to **kolor** z listy. Wybierz kolor i pomaluj **wszystkie kwadraty z jego numerem**: dotykaj ich po kolei albo **przeciągnij po fragmencie**, by wypełnić go jednym ruchem. Kolor przyjmują tylko kwadraty z właściwym numerem, więc nie da się zepsuć obrazka. Gdy wszystkie kwadraty są pomalowane, obrazek jest gotowy.",
  sections: [
    {
      "heading": "Cel: każdy kwadrat w swoim kolorze",
      "blocks": [
        {
          "type": "p",
          "text": "Kolorowanka z numerami zaczyna się jako siatka jasnych kwadratów z małymi numerami. Lista kolorów obok obrazka (albo pod nim) mówi, który kolor pasuje do którego numeru. Pomaluj wszystkie, a pojawi się obrazek: balon, latarnia morska o zmierzchu, śpiący kot i 22 inne, wszystkie narysowane dla GameLake."
        },
        {
          "type": "ul",
          "items": [
            "Obrazki mają **trzy rozmiary**: Łatwy to 20 × 20 kwadratów, Normalny 32 × 32, a Trudny 48 × 48.",
            "Ten sam obrazek wygląda tak samo w każdym rozmiarze; im większy, tym więcej szczegółów (i więcej czasu).",
            "Twoje postępy **zapisują się w każdym obrazku**, więc możesz przerwać w połowie i wrócić później.",
            "[Zagraj w kolorowanki online](/pl/gry/kolorowanki-online/) za darmo, bez pobierania."
          ]
        }
      ]
    },
    {
      "heading": "Jak malować",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Wybierz kolor.** Jego kwadraty lekko się podbarwiają, żebyś znalazł je jednym spojrzeniem.",
            "**Dotknij kwadratu** z tym numerem, by go pomalować. Gdy dotkniesz innego numeru, gra powie, jaki numer ma ten kwadrat.",
            "**Przeciągaj** po rzędach i fragmentach: jeden ruch maluje wszystkie pasujące kwadraty pod palcem i pomija resztę.",
            "Gdy kolor się skończy, **następny wybiera się sam**."
          ]
        }
      ]
    },
    {
      "heading": "Powiększanie dużych obrazków",
      "blocks": [
        {
          "type": "p",
          "text": "Na telefonie rozsuń dwa palce, by powiększyć, i przesuwaj dwoma palcami, by się poruszać. Na komputerze kręć kółkiem myszy, by powiększyć tam, gdzie jest kursor, przeciągaj prawym przyciskiem albo naciśnij + i - (0 pokazuje cały obrazek). Numery pojawiają się, gdy kwadraty są dość duże, by je odczytać. Klawisze 1–9 wybierają kolory."
        }
      ]
    },
    {
      "heading": "Porady",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Zacznij od dużych kolorów.** Tła jak niebo i trawa idą szybko długimi pociągnięciami i obrazek wcześnie się pokazuje.",
            "**Skończ jeden kolor, zanim zmienisz.** Liczba obok każdego koloru mówi, ile kwadratów zostało.",
            "**Zgubiłeś kwadrat?** Dotknij Hopsa: wskaże najbliższy kwadrat twojego koloru i przybliży go. (Obrazek skończony z jego pomocą nie trafia do rankingu.)",
            "**Spróbuj Trudnego na komputerze** albo z powiększeniem na telefonie: 2304 kwadraty dają najbardziej szczegółowe obrazki."
          ]
        }
      ]
    },
    {
      "heading": "Obrazek dnia i wspólne malowanie",
      "blocks": [
        {
          "type": "p",
          "text": "Codziennie wszyscy dostają ten sam obrazek w rozmiarze Normalnym, a skończenie go podtrzymuje twoją serię. W trybie Malujcie razem do czterech osób maluje ten sam obrazek jednocześnie na swoich telefonach lub komputerach: wyślij link, wybierzcie kolory i patrzcie, jak poruszają się kursory pozostałych. Hops maluje na każdym wolnym miejscu."
        }
      ]
    }
  ],
  related: ["how-to-play-categories-game"],
  faq: [["Czy mogę pomalować kwadrat złym kolorem?", "Nie. Kwadrat przyjmuje tylko kolor swojego numeru, więc obrazek zawsze wychodzi dobrze."], ["Ile trwa jeden obrazek?", "Obrazek 20 × 20 zajmuje kilka minut, 48 × 48 nawet pół godziny lub dłużej. Zegar chodzi tylko wtedy, gdy malujesz."], ["Czy kolorowanki z numerami są darmowe?", "Tak. Wszystkie 25 obrazków w trzech rozmiarach jest za darmo, bez konta i bez pobierania."], ["Czy mogę malować ze znajomymi?", "Tak. Wybierz Malujcie razem na karcie startowej, wyślij link, a do czterech osób maluje ten sam obrazek naraz."]],
};

export default article;
