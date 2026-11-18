import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "word-hive-tips",
  "slug": "slowa-z-liter-porady",
  "game": "wordhive",
  "title": "Słowa z liter: porady, jak znaleźć więcej słów i zostać Królową",
  "seoTitle": "Słowa z liter: jak znaleźć więcej słów | GameLake",
  "description": "Porady do gier z plastrem liter: zacznij od pangramu, używaj końcówek i podwójnych liter, często mieszaj i zostań Królową ula.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Żeby znaleźć więcej słów w plastrze, **najpierw szukaj pangramu** (jest wart najwięcej), potem **zmieniaj końcówki** słów, które już masz (-ACH, -KI, -KA), **powtarzaj litery** (TATA, WATT) i **naciśnij Wymieszaj**, gdy utkniesz. Idź **litera po literze**: sprawdź wszystkie słowa zaczynające się na każdą z siedmiu liter.",
  "sections": [
    {
      "heading": "Jak działa gra",
      "blocks": [
        {
          "type": "p",
          "text": "Dostajesz siedem liter w plastrze. Każde słowo musi mieć **co najmniej 4 litery** i zawierać **literę środkową**; litery mogą się powtarzać. Słowa z 4 liter dają 1 punkt, dłuższe 1 punkt za literę, a **pangram** (wszystkie siedem liter) dodaje jeszcze 7."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "TACHIKW"
          },
          "alt": "Plaster siedmiu liter: T w złotym środku, a dookoła A, C, H, I, K i W.",
          "caption": "Każde słowo musi zawierać złotą literę środkową, T."
        }
      ]
    },
    {
      "heading": "1. Najpierw znajdź pangram",
      "blocks": [
        {
          "type": "p",
          "text": "Pangram to najcenniejsze słowo, a gdy go znajdziesz, widzisz, które połączenia liter działają. Tu to **KWIATACH**. Zajrzyj do artykułu [co to jest pangram](/pl/poradniki/pangram/), żeby poznać inne sposoby."
        }
      ]
    },
    {
      "heading": "2. Buduj rodziny słów",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy masz jedno słowo, sprawdź jego krewnych. Od **KWIAT**: KWIATKI, KWIATKA. Od **ATAK**: ATAKI. Od **CHATA**: CHATKA, CHATKI. Liczą się tylko prawdziwe słowa, więc próbuj."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "TACHIKW",
            "word": "ATAKACH"
          },
          "alt": "Plaster ze słowem ATAKACH pod spodem; A, T, K, C, H świecą, I i W są przygaszone.",
          "caption": "ATAKACH: 7 punktów, ATAK z końcówką."
        }
      ]
    },
    {
      "heading": "3. Końcówki i podwójne litery",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Końcówki z liter, które masz: **-ACH, -KI, -KA, -A** (jeśli te litery są w plastrze).",
            "**Podwójne litery** są dozwolone: TATA, WATT, TAKT, TIKI.",
            "Krótkie słowa też się liczą: czteroliterowe szybko się sumują."
          ]
        },
        {
          "type": "tip",
          "text": "Nie musisz nic zapisywać: powiedz na głos pary liter (KW, CH, AT, TK) i dodaj wokół nich samogłoski."
        }
      ]
    },
    {
      "heading": "4. Litera po literze",
      "blocks": [
        {
          "type": "p",
          "text": "Bierz po kolei każdą zewnętrzną literę i pytaj „co się na nią zaczyna i ma T?”: **K**: KWIAT, KITA, KWITA. **W**: WITA, WATA, WIWAT. **C**: CHAT, CHATA. **A**: ATAK, AKTA. Metoda wygrywa z czekaniem na natchnienie."
        }
      ]
    },
    {
      "heading": "5. Wymieszaj i weź podpowiedź",
      "blocks": [
        {
          "type": "p",
          "text": "**Wymieszaj** przestawia zewnętrzne litery, a nowi sąsiedzi podsuwają nowe słowa. Jeśli dalej utknąłeś, **Naucz mnie** w grze [Słowa z liter](/pl/gry/slowa-z-liter/) podaje początek i długość słowa, którego jeszcze nie masz."
        },
        {
          "type": "p",
          "text": "Rangi idą od **Nowej w ulu**, przez Robotnicę, Zbieraczkę nektaru, Budowniczkę plastrów, Miodarkę, **Pracowitą pszczołę** (runda liczy się jako ukończona) i Bohaterkę ula, aż do **Królowej ula** (wszystkie słowa)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Czy Słowa z liter to to samo co Spelling Bee?",
      "Gra się tak samo jak w Spelling Bee z New York Timesa (siedem liter, obowiązkowa litera środkowa, pangramy), ale z polskimi listami słów i rangami GameLake. Za darmo, z nowym plastrem każdego dnia."
    ],
    [
      "Czy litery mogą się powtarzać?",
      "Tak. Każdej litery możesz użyć dowolnie wiele razy, byle każde słowo zawierało literę środkową."
    ],
    [
      "Dlaczego moje słowo nie zostało przyjęte?",
      "Może ma mniej niż 4 litery, nie zawiera litery środkowej albo nie ma go na liście: nie ma tam nazw własnych, przekleństw ani bardzo rzadkich słów."
    ],
    [
      "Ile słów ma każdy plaster?",
      "Zwykle od 20 do 50, z co najmniej jednym pangramem."
    ]
  ],
  "related": [
    "what-is-a-pangram",
    "how-to-unscramble-words",
    "word-ladder-tips"
  ]
};

export default article;
