import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "jak-wygrac-w-briscola",
  "source": "briscola-strategy",
  "game": "briscola",
  "title": "Jak wygrać w Briscolę: wskazówki strategiczne",
  "seoTitle": "Jak wygrać w Briscolę: 6 wskazówek | GameLake",
  "description": "Jak wygrać w Briscolę: wychodź niskimi kartami, oszczędzaj atuty na Asy i Trójki, licz zebrane punkty, pomagaj partnerowi i ostrożnie graj końcówkę.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Żeby wygrać w Briscolę, nie marnuj Asów, Trójek i atutów na małe lewy: małym atutem bierz Asa lub Trójkę i wychodź tanimi kartami bez punktów.** Licz Asy i Trójki, które już wyszły, a ostatnie atuty zostaw na koniec. W parach przekazuj punkty partnerowi, gdy on wygrywa lewę.",
  "sections": [
    {
      "heading": "1. Wychodź małymi kartami",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy wychodzisz, zagraj kartę **bez punktów**, która nie jest atutem (2, 4, 5, 6 lub 7). Jeśli przeciwnik ją weźmie, zyska prawie nic; jeśli będzie musiał odpowiedzieć tanio, twoje mocne karty zostaną na później."
        }
      ]
    },
    {
      "heading": "2. Mały atut na dużą wygraną",
      "blocks": [
        {
          "type": "p",
          "text": "Lewa z **Asem (11) lub Trójką (10)** jest warta małego atutu. Lewa z samym Królem lub niższą kartą rzadko jest warta twoich atutów."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "wychodzi"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "bierze"
              }
            ],
            "trump": "7d",
            "note": "Mały atut bije Asa z innego koloru"
          },
          "alt": "Wyjście Asem pucharów bierze dwójka monet jako atut.",
          "caption": "Atutowa dwójka zdobywa 11 punktów: świetna wymiana."
        }
      ]
    },
    {
      "heading": "3. Nie oddawaj Asa za darmo",
      "blocks": [
        {
          "type": "p",
          "text": "Asa w zwykłym kolorze może pobić tylko atut, więc zagraj go, gdy zostało mało atutów. Asa w kolorze atutowym zachowaj na koniec: nic go nie pobije."
        }
      ]
    },
    {
      "heading": "4. Licz Asy i Trójki",
      "blocks": [
        {
          "type": "p",
          "text": "Jest tylko **8 ciężkich kart** (cztery Asy i cztery Trójki), a warte są **84 ze 120 punktów**. Obserwowanie, które już wyszły, podpowiada, co może mieć przeciwnik, zwłaszcza pod koniec."
        }
      ]
    },
    {
      "heading": "5. Pomagaj partnerowi",
      "blocks": [
        {
          "type": "p",
          "text": "W grze 2 na 2, gdy twój partner już wygrywa lewę, a ty zagrywasz ostatni, dorzuć kartę **z punktami** (Asa lub Trójkę, jeśli je masz). Jeśli wygrywa przeciwnik, weź lewę najtańszą kartą, która ją bierze."
        }
      ]
    },
    {
      "heading": "6. Ostatnie trzy lewy graj uważnie",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy talia jest pusta, wszystko da się ustalić: twoja ręka i zagrane karty zdradzają, co ma przeciwnik. Policz pozostałe punkty i myśl dwie lewy do przodu."
        },
        {
          "type": "p",
          "text": "Poćwicz w [Briscoli](/pl/gry/briscola/) z przyciskiem **Naucz mnie**, a wcześniej przejrzyj [zasady](/pl/poradniki/zasady-briscola/) albo [jak grać](/pl/poradniki/jak-grac-w-briscola/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Jak wygrać w Briscolę?",
      "Wychodź tanimi kartami, małymi atutami bierz Asy i Trójki, pilnuj, które ciężkie karty już wyszły, i ostrożnie zagraj ostatnie trzy lewy."
    ],
    [
      "Kiedy użyć atutu?",
      "Gdy w lewie leży As, Trójka albo kilka punktów. Nie wydawaj atutu na lewę, która nic nie jest warta."
    ],
    [
      "Jaką kartą najlepiej wychodzić?",
      "Kartą bez punktów, która nie jest atutem: 2, 4, 5, 6 lub 7."
    ],
    [
      "Jak grać z partnerem?",
      "Dawaj partnerowi punkty, gdy on wygrywa lewę, a gdy prowadzą przeciwnicy, bierz lewę najtańszą kartą, która wygrywa."
    ],
    [
      "Czy w Briscoli można liczyć karty?",
      "Tak, i warto: większość gier rozstrzyga tylko 8 ciężkich kart (Asy i Trójki)."
    ]
  ],
  "related": [
    "briscola-rules",
    "how-to-play-briscola"
  ]
};

export default article;
