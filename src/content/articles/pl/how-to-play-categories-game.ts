import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-categories-game",
  slug: "panstwa-miasta-zasady",
  game: "stop",
  title: "Państwa Miasta – zasady gry i porady",
  seoTitle: "Państwa Miasta – zasady i punktacja | GameLake",
  description: "Zasady gry w Państwa Miasta: litera, osiem kategorii, okrzyk STOP, punkty 10 i 5 oraz porady, jak wygrać – z Hopsem albo ze znajomymi.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "W Państwa Miasta losuje się **literę**, a każdy wpisuje **jedną odpowiedź w każdej kategorii**, zaczynającą się na tę literę: państwo, miasto, zwierzę, imię i tak dalej. Kto pierwszy wypełni **wszystkie kategorie**, woła **STOP** i wszyscy odkładają długopisy. Odpowiedź, **której nikt inny nie wpisał, daje 10**, odpowiedź wpisana przez **dwie osoby lub więcej daje 5**, a pusta lub błędna 0. Po pięciu literach wygrywa ten, kto ma najwięcej punktów.",
  sections: [
    {
      "heading": "Cel: słowo w każdej kategorii",
      "blocks": [
        {
          "type": "p",
          "text": "Każda runda to jedna litera i osiem kategorii. Musisz wypełnić wszystkie osiem prawdziwymi odpowiedziami na tę literę, szybciej niż inni i słowami, na które oni nie wpadną. Gra ma wiele nazw: Państwa Miasta w Polsce, Stop gdzie indziej, Stadt Land Fluss w Niemczech, Petit Bac we Francji, Nomi Cose Città we Włoszech, İsim Şehir w Turcji i Adedonha w Brazylii. Gra planszowa Scattergories wyrosła z tego samego pomysłu."
        },
        {
          "type": "ul",
          "items": [
            "Każda runda losuje **8 z 10 kategorii**: państwo, miasto, zwierzę, owoc lub warzywo, imię, zawód, jedzenie, ubranie, rzecz w domu i kolor.",
            "Runda trwa najwyżej **90 sekund**. Gdy ktoś zawoła STOP, pozostali mają **3 sekundy**, by dokończyć słowo.",
            "Gra to **5 liter** z Hopsem, a online 3 lub 5 liter.",
            "[Zagraj w Państwa Miasta](/pl/gry/panstwa-miasta/) za darmo, bez pobierania."
          ]
        }
      ]
    },
    {
      "heading": "Wołanie STOP",
      "blocks": [
        {
          "type": "p",
          "text": "STOP możesz zawołać dopiero wtedy, gdy wszystkie osiem odpowiedzi zaczyna się na literę (przy każdej pojawia się zielony znaczek). Wczesny STOP to najsilniejsza broń w grze: inni tracą odpowiedzi, których jeszcze nie wpisali. Jeśli nikt nie zawoła STOP, długopisy odkłada się, gdy skończy się czas."
        }
      ]
    },
    {
      "heading": "Punktacja",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**10 punktów**: dobra odpowiedź, której nikt inny nie podał.",
            "**5 punktów**: dobra odpowiedź, którą podał też ktoś inny (Meksyk i Meksyk).",
            "**0 punktów**: pusta rubryka, odpowiedź na inną literę albo skreślona przez grających.",
            "Wielkie litery nie mają znaczenia. Polskie litery liczą się osobno: słowo na Ł nie pasuje do litery L."
          ]
        },
        {
          "type": "p",
          "text": "Hops sprawdza odpowiedzi w swoim zeszycie słów. Jeśli wpiszesz prawdziwą odpowiedź, której on nie zna, dotknij Zaliczam: dostaje punkty, a ta gra liczy się jako trening, żeby rankingi były uczciwe. Online odpowiedzi spoza zeszytu się liczą, chyba że skreśli je co najmniej połowa pozostałych graczy."
        }
      ]
    },
    {
      "heading": "Porady, jak wygrać",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Najpierw łatwe rubryki.** Imiona, państwa i zwierzęta przychodzą od razu; kolory i rzeczy w domu zostaw na koniec.",
            "**Stawiaj na nietypowe.** Rzadka odpowiedź jest warta dwa razy więcej niż popularna. Jeśli wszyscy wpiszą Meksyk na M, Malta da podwójnie.",
            "**Obserwuj stół.** Gdy ktoś ma już prawie osiem, wpisz *cokolwiek* w każdą rubrykę, zamiast szukać idealnego słowa.",
            "**Odcienie i gatunki się liczą.** Magenta i miętowy to kolory; mors i mrówkojad to zwierzęta tak samo jak małpa.",
            "**Wołaj STOP, gdy tylko możesz.** Jeśli nie jesteś daleko z tyłu, skończenie pierwszym odbiera punkty wszystkim innym."
          ]
        }
      ]
    },
    {
      "heading": "Gra online ze znajomymi",
      "blocks": [
        {
          "type": "p",
          "text": "Dotknij Online na karcie startowej, załóż stół i wyślij znajomym link. Od 2 do 8 osób dostaje tę samą literę, a nikt nie widzi cudzych słów, dopóki długopisy nie zostaną odłożone. Wtedy wszystkie odpowiedzi pojawiają się obok siebie: śmiejcie się z powtórzeń i skreślajcie wymyślone. Hops zajmuje każde wolne miejsce."
        }
      ]
    }
  ],
  related: ["best-starting-words"],
  faq: [["Ile osób może grać w Państwa Miasta?", "Ile chcecie. Z Hopsem gracie we dwoje, online od 2 do 8 osób przy jednym stole."], ["Jakie są kategorie?", "Państwo, miasto, zwierzę, owoc lub warzywo, imię, zawód, jedzenie, ubranie, rzecz w domu i kolor. Każda litera używa ośmiu z nich."], ["Jakie litery się losują?", "Tylko litery, na które zaczyna się wiele słów, żeby każda kategoria miała odpowiedzi. Trudne litery, jak F, H, Ł, N czy Ż, odpadają."], ["Czy jest codzienna gra w Państwa Miasta?", "Tak. Codziennie wszyscy dostają tę samą literę i kategorie, z 90 sekundami na samodzielne wypełnienie."]],
};

export default article;
