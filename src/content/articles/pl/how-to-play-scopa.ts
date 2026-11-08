import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "jak-grac-w-scopa",
  "source": "how-to-play-scopa",
  "game": "scopa",
  "title": "Jak grać w scopa: rozdanie kart i pierwsze rozdania",
  "seoTitle": "Jak grać w scopa: rozdanie i pierwsze ręce | GameLake",
  "description": "Jak grać w scopa krok po kroku: ile dostajesz kart, jak brać karty ze stołu, czym jest scopa i jak grać online lub w parach.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**W Scopie dostajesz 3 karty z 40-kartowej talii, a 4 karty leżą odkryte na stole.** W swojej kolejce zagrywasz jedną kartę: jeśli na stole leży karta o tej samej wartości, musisz ją wziąć, w przeciwnym razie bierzesz karty ze stołu, które w sumie dają jej wartość, a jeśli się nie da, twoja karta zostaje na stole. **Zbierz cały stół, żeby zdobyć scopę, i punktuj za najwięcej kart, najwięcej monet, siódemkę monet i najlepszą primierę.**",
  "sections": [
    {
      "heading": "Ile kart dostajesz?",
      "blocks": [
        {
          "type": "p",
          "text": "**Po 3**, z 40-kartowej włoskiej talii, a do tego **4 odkryte** na stole. Gdy ręce się skończą, każdy dostaje 3 kolejne, aż talia się wyczerpie. Przy czterech graczach gracie 2 na 2, a partner siedzi naprzeciwko ciebie."
        }
      ]
    },
    {
      "heading": "Pierwsze kolejki",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Spójrz na stół i policz, co możesz wziąć.",
            "Jeśli karta z ręki pasuje do karty na stole, weź ją: to **najprostsze branie** (i obowiązkowe).",
            "Jeśli nie, szukaj **sum**: siódemka bierze 3 i 4.",
            "Jeśli nic nie pasuje, **odłóż kartę**, która najmniej pomoże przeciwnikowi: niską, która nie jest monetą ani siódemką."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "twoja ręka"
              },
              {
                "code": "3b",
                "ring": "lime",
                "tag": "3"
              },
              {
                "code": "4c",
                "ring": "lime",
                "tag": "+ 4"
              },
              {
                "code": "10d"
              }
            ],
            "note": "3 + 4 = 7: weź obie siódemką"
          },
          "alt": "Siódemka mieczy bierze trójkę buław i czwórkę pucharów.",
          "caption": "3 + 4 = 7: branie sumą."
        }
      ]
    },
    {
      "heading": "Branie kart",
      "blocks": [
        {
          "type": "p",
          "text": "Zawsze bierzesz kartą, którą zagrałeś, a twoja karta i zabrane karty trafiają na twój stos **zakryte**. Figury dodaje się jako 8, 9 i 10, więc **Król (10) może wziąć 3 i 7**, albo Waleta i 2, a także innego Króla."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "twoja ręka"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "musisz wziąć"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "Kartę o tej samej wartości trzeba wziąć: nie 3 + 4"
          },
          "alt": "Siódemka mieczy musi wziąć siódemkę pucharów, a nie trójkę i czwórkę.",
          "caption": "Jeśli jest pasująca karta, musisz ją wziąć."
        }
      ]
    },
    {
      "heading": "Czym jest scopa?",
      "blocks": [
        {
          "type": "p",
          "text": "Jeśli zabierzesz **wszystko ze stołu**, zrobiłeś **scopę** i dostajesz 1 punkt. Nie liczy się, gdy zagrywasz ostatnią kartę rozdania. Uważaj na przeciwnika: kilka kart zostawionych na stole daje mu szansę."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "twoja ręka"
              },
              {
                "code": "3b",
                "ring": "lime"
              },
              {
                "code": "4c",
                "ring": "lime"
              }
            ],
            "note": "Na stole zostały tylko 3 i 4: siódemka bierze obie i czyści stół. Scopa!"
          },
          "alt": "Siódemka monet bierze trójkę i czwórkę, ostatnie karty na stole.",
          "caption": "Scopa."
        }
      ]
    },
    {
      "heading": "Gra w Scopę online",
      "blocks": [
        {
          "type": "p",
          "text": "W [Scopie na GameLake](/pl/gry/scopa/) możesz grać przeciwko Hopsowi na poziomie Łatwym, Średnim lub Trudnym albo otworzyć **stół online** dla znajomego (2 osoby) lub dla 4 graczy w parach: wyślij link z zaproszeniem, a puste miejsca zajmie Hops. Stuknij kartę, żeby ją zagrać; jeśli może brać na kilka sposobów, stuknij karty ze stołu, które chcesz wziąć. Kliknij **Naucz mnie**, żeby zobaczyć najlepszy ruch i dowiedzieć się dlaczego. Szczegóły znajdziesz w [zasadach](/pl/poradniki/zasady-scopa/)."
        }
      ]
    },
    {
      "heading": "Najczęstsze błędy",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Zostawianie na stole 10 punktów lub mniej, co zaprasza do scopy.",
            "Odkładanie siódemki albo monety, które zabierze przeciwnik.",
            "Zapominanie, że kartę o tej samej wartości trzeba wziąć."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile kart rozdaje się w Scopie?",
      "Po 3 każdemu graczowi, a do tego 4 odkryte na stole, z 40-kartowej talii. Gdy ręce się skończą, rozdajecie po 3 kolejne."
    ],
    [
      "Kto zaczyna w Scopie?",
      "W grze z Hopsem pierwsze rozdanie zaczynasz ty, a w kolejnych rozdaniach zaczynający się zmienia."
    ],
    [
      "Czy mogę zagrać w Scopę online za darmo?",
      "Tak. W Scopę na GameLake zagrasz przeciwko Hopsowi albo przy stole online ze znajomym."
    ],
    [
      "Ilu graczy może grać w Scopę?",
      "Dwóch graczy albo czterech w dwóch drużynach po dwie osoby."
    ],
    [
      "Czy w Scopie trzeba brać karty?",
      "Tak: jeśli twoja karta może coś wziąć, musisz to zrobić; nie możesz jej po prostu odłożyć. Gdy możliwych jest kilka brań, wybierasz sam, ale karta o tej samej wartości ma pierwszeństwo."
    ]
  ],
  "related": [
    "scopa-rules",
    "scopa-strategy"
  ]
};

export default article;
