import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "jak-grac-w-briscola",
  "source": "how-to-play-briscola",
  "game": "briscola",
  "title": "Jak grać w Briscolę: rozdanie kart i pierwsze rozdania",
  "seoTitle": "Jak grać w Briscolę: rozdanie i pierwsze ręce | GameLake",
  "description": "Jak grać w Briscolę krok po kroku: ile dostajesz kart, do czego służy atut, co zagrać na początku i jak grać online lub z partnerem.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**W Briscoli dostajesz 3 karty z 40-kartowej talii i w każdej kolejce zagrywasz jedną.** Jedna karta jest odkryta i wyznacza kolor atutowy. Lewę bierze najwyższa karta w kolorze wyjścia, chyba że ktoś zagra atut. Zwycięzca zabiera obie karty, dobiera pierwszy i wychodzi. **Zbierz 61 ze 120 punktów, żeby wygrać**: As jest wart 11, a Trójka 10.",
  "sections": [
    {
      "heading": "Ile kart dostajesz?",
      "blocks": [
        {
          "type": "p",
          "text": "**Po 3**, z 40-kartowej włoskiej talii. Po każdej lewie najpierw dobiera zwycięzca, potem reszta, więc zawsze wracasz do 3 kart, aż talia się skończy. Przy czterech graczach gracie 2 na 2, a partner siedzi naprzeciwko ciebie."
        }
      ]
    },
    {
      "heading": "Pierwsze rozdania",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Spójrz na odkrytą kartę: jej kolor to **atut**.",
            "Jeśli **wychodzisz**, zagraj niską kartę bez punktów i zachowaj atuty.",
            "Jeśli **odpowiadasz**, zadaj sobie pytanie: czy jest tu coś do wzięcia? As lub Trójka na stole są warte małego atutu.",
            "Jeśli lewa nic nie jest warta, **odpuść ją** najtańszą kartą."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "ring": "lime"
              },
              {
                "code": "4b"
              },
              {
                "code": "7s"
              }
            ],
            "trump": "5c",
            "note": "Twoja ręka: wyjdź tanią czwórką, As zostaw na potem"
          },
          "alt": "Ręka złożona z Asa monet, czwórki buław i siódemki mieczy, a atutem jest piątka pucharów.",
          "caption": "Wyjdź tanią czwórką: As poczeka na lepszy moment."
        }
      ]
    },
    {
      "heading": "Kto bierze lewę",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy obie karty są zagrane, porównuje się je: lewę bierze **najwyższa karta w kolorze wyjścia**, ale **atut zawsze bije** inny kolor. Jeśli nie masz karty w kolorze wyjścia, możesz zagrać cokolwiek: atut, żeby wygrać, albo bezwartościową kartę, żeby tanio przegrać."
        }
      ]
    },
    {
      "heading": "Liczenie punktów",
      "blocks": [
        {
          "type": "p",
          "text": "Na końcu policz, co masz w swoim stosie: **As 11, Trójka 10, Król 4, Kawaler 3, Walet 2**. Wygrywa 61. W [Briscoli na GameLake](/pl/gry/briscola/) zawsze widać, ile punktów już zebrano."
        }
      ]
    },
    {
      "heading": "Gra w Briscolę online",
      "blocks": [
        {
          "type": "p",
          "text": "W [Briscoli na GameLake](/pl/gry/briscola/) możesz grać przeciwko Hopsowi na poziomie Łatwym, Średnim lub Trudnym albo otworzyć **stół online** dla znajomego (2 osoby) lub dla 4 graczy w parach: wyślij link z zaproszeniem, a puste miejsca zajmie Hops. Stuknij kartę, żeby ją zagrać, i kliknij **Naucz mnie**, żeby zobaczyć najlepszą kartę i dowiedzieć się dlaczego. Szczegóły znajdziesz w [zasadach](/pl/poradniki/zasady-briscola/)."
        }
      ]
    },
    {
      "heading": "Najczęstsze błędy",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Wychodzenie Asem lub Trójką za wcześnie, gdy może je zabrać atut.",
            "Wydawanie atutu na lewę, która nic nie jest warta.",
            "Zapominanie, które atuty już wyszły."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile kart rozdaje się w Briscoli?",
      "Po 3 każdemu graczowi, z 40-kartowej talii. Następna karta jest odkryta pod talią jako atut."
    ],
    [
      "Kto zaczyna w Briscoli?",
      "Zwykle gracz siedzący na lewo od rozdającego. W grze z Hopsem zaczynasz ty, a potem wychodzi zwycięzca każdej lewy."
    ],
    [
      "Czy mogę zagrać w Briscolę online za darmo?",
      "Tak. W Briscolę na GameLake zagrasz przeciwko Hopsowi albo przy stole online ze znajomym."
    ],
    [
      "Ilu graczy może grać w Briscolę?",
      "Dwóch graczy albo czterech w dwóch drużynach po dwie osoby."
    ],
    [
      "Co się dzieje, gdy talia się skończy?",
      "Nikt już nie dobiera i rozgrywacie ostatnie trzy lewy. Ostatni gracz, który dobiera, bierze odkrytą kartę atutową."
    ]
  ],
  "related": [
    "briscola-rules",
    "briscola-strategy"
  ]
};

export default article;
