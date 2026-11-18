import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-pangram",
  "slug": "pangram",
  "game": "wordhive",
  "title": "Co to jest pangram? Przykłady i pangramy w grach słownych",
  "seoTitle": "Co to jest pangram? Znaczenie i przykłady | GameLake",
  "description": "Pangram to zdanie, w którym są wszystkie litery alfabetu. Znane polskie przykłady i czym jest pangram w grach z plastrem liter.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "**Pangram** to zdanie, w którym **każda litera alfabetu** pojawia się co najmniej raz, na przykład **„Pchnąć w tę łódź jeża lub ośm skrzyń fig”**. W grach, w których układasz słowa z siedmiu liter (jak [Słowa z liter](/pl/gry/slowa-z-liter/)), pangram to **słowo, które używa wszystkich siedmiu liter**, i to ono daje najwięcej punktów.",
  "sections": [
    {
      "heading": "Znane polskie pangramy",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Pchnąć w tę łódź jeża lub ośm skrzyń fig**: najsłynniejszy polski pangram, używany do pokazywania krojów pisma i testów klawiatury.",
            "**Jeżu klątw, spłódź Finom część gry hańb!**: pangram doskonały, każda litera występuje dokładnie raz.",
            "**Mężny bądź, chroń pułk twój i sześć flag**: krótki i łatwy do zapamiętania.",
            "**Zażółć gęślą jaźń**: nie jest pełnym pangramem, ale ma wszystkie polskie znaki diakrytyczne, więc służy do testów."
          ]
        },
        {
          "type": "p",
          "text": "Słowo pochodzi z greckiego **pan gramma**, „wszystkie litery”. **Pangram doskonały** używa każdej z 32 liter dokładnie raz; to rzadkość, więc większość pangramów powtarza kilka liter."
        }
      ]
    },
    {
      "heading": "Co to jest pangram w grze z plastrem liter?",
      "blocks": [
        {
          "type": "p",
          "text": "W takich grach dostajesz **siedem liter**, jedną w środku, a każde słowo musi zawierać literę środkową. **Pangram** to tu słowo, które używa **wszystkich siedmiu liter** (mogą się powtarzać). Każdy plaster ma co najmniej jeden."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "TACHIKW",
            "word": "KWIATACH",
            "pangram": true
          },
          "alt": "Plaster siedmiu liter z T w złotym środku oraz A, C, H, I, K, W dookoła; pod spodem złote słowo KWIATACH używa wszystkich siedmiu.",
          "caption": "KWIATACH używa wszystkich siedmiu liter: to pangram."
        }
      ]
    },
    {
      "heading": "Ile punktów daje pangram w Słowach z liter",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Słowa z 4 liter: **1 punkt**.",
            "Dłuższe słowa: **1 punkt za literę**.",
            "Pangram: jego długość **plus 7 punktów premii**. KWIATACH daje 8 + 7 = **15**."
          ]
        },
        {
          "type": "p",
          "text": "Jeden pangram jest więc wart tyle, co piętnaście krótkich słów. Znalezienie go wcześnie to najszybsza droga od **Nowej w ulu** do **Królowej ula**."
        }
      ]
    },
    {
      "heading": "Jak znaleźć pangram",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Najpierw połącz **rzadkie litery** (tu H i W): CH, KW, WI.",
            "Spróbuj typowych końcówek: **-ACH, -KI, -KA, -AMI** albo innego przypadka.",
            "Naciśnij **Wymieszaj**: litery w nowym układzie często podsuwają słowo.",
            "Słowa, które już używają wielu liter, jak KWIAT albo ATAKACH, są często o krok od pangramu."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "TACHIKW",
            "word": "KWIAT"
          },
          "alt": "Ten sam plaster ze słowem KWIAT pod spodem; litery K, W, I, A, T świecą, pozostałe są przygaszone.",
          "caption": "KWIAT daje 5: pięć z siedmiu liter świeci."
        },
        {
          "type": "tip",
          "text": "Więcej sposobów na szukanie słów w [poradach do Słów z liter](/pl/poradniki/slowa-z-liter-porady/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Jaki jest najkrótszy polski pangram?",
      "Pangram doskonały „Jeżu klątw, spłódź Finom część gry hańb!” ma dokładnie 32 litery, czyli każdą literę alfabetu tylko raz."
    ],
    [
      "Co to jest pangram w Spelling Bee?",
      "W grach z plastrem liter, takich jak Spelling Bee z New York Timesa czy Słowa z liter od GameLake, pangram to słowo, które używa wszystkich siedmiu liter co najmniej raz."
    ],
    [
      "Co to jest pangram doskonały?",
      "Pangram, w którym każda litera występuje dokładnie raz, więc ma tyle liter, ile alfabet."
    ],
    [
      "Dlaczego „Pchnąć w tę łódź jeża” jest tak popularny?",
      "Jest krótki, łatwy do przeczytania i zawiera wszystkie litery, więc projektanci krojów pisma i testy klawiatur używają go, żeby pokazać każdą literę."
    ]
  ],
  "related": [
    "word-hive-tips",
    "how-to-unscramble-words",
    "best-starting-words"
  ]
};

export default article;
