import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-gomoku",
  "slug": "gomoku-nasil-oynanir",
  "game": "gomoku",
  "title": "Gomoku nasıl oynanır: beşli oyununun kuralları",
  "seoTitle": "Gomoku nasıl oynanır: yeni başlayanlara kurallar | GameLake",
  "description": "Yeni başlayanlar için Gomoku kuralları: 15×15 tahta, kim başlar, taş koyma, beşli neyi sayar, beraberlik ve başlıca kural çeşitleri.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Gomoku'da iki oyuncu sırayla **15×15'lik bir tahtanın** noktalarına taş koyar; siyah başlar. Taşlar yer değiştirmez ve alınmaz. **Beş taşı kesintisiz bir sıraya** (yatay, dikey ya da çapraz) ilk dizen kazanır. Tahta beşli olmadan dolarsa oyun berabere biter.",
  "sections": [
    {
      "heading": "Tahta ve taşlar",
      "blocks": [
        {
          "type": "p",
          "text": "Gomoku (五目並べ, gomoku narabe, Japoncada \"beş taş sırada\") Go'daki gibi karelerin içine değil, **çizgilerin kesiştiği noktalara** oynanır. Olağan tahta 15'e 15 çizgidir, yani 225 nokta vardır. Bir oyuncu siyah, diğeri beyaz taşlarla oynar; GameLake'te beyaz taşlar kiremit kırmızısıdır."
        },
        {
          "type": "ul",
          "items": [
            "İki oyuncu: siyah ve beyaz.",
            "**Siyah başlar.** Hops'a karşı renkler her oyundan sonra değişir, böylece ilk hamle sırayla size düşer.",
            "[Gomoku'yu online oyna](/tr/oyunlar/gomoku/): Hops'a karşı, aynı cihazda bir arkadaşınla ya da online biriyle."
          ]
        }
      ]
    },
    {
      "heading": "Bir hamle nasıl yapılır",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Sıran gelince, kendi renginden **bir taşı** herhangi bir boş noktaya koy.",
            "Taşlar oyun sonuna kadar yerinde kalır: hareket etmez, atlamaz, alınmaz.",
            "Sonra sıra diğer oyuncuya geçer. Pas geçmek yoktur."
          ]
        },
        {
          "type": "tip",
          "text": "Telefonda GameLake taşını ilk dokunuşta gösterir, ikincide yerleştirir; böylece parmağın kayınca taş asla yanlış yere gitmez."
        }
      ]
    },
    {
      "heading": "Kazanmak: beşli",
      "blocks": [
        {
          "type": "p",
          "text": "**Beş taşını kesintisiz bir çizgiye** dizdiğin an kazanırsın; dört yönden biri olabilir: yatay, dikey ya da iki çaprazdan biri. Boşluk çizgiyi bozar: dört taş, bir boş nokta ve bir taş daha beşli değildir."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".X.....",
              "..XO...",
              "..OX...",
              "...OX..",
              "...O.X.",
              "......."
            ],
            "line": [
              "1,1",
              "5,5"
            ]
          },
          "alt": "Gomoku tahtasının bir bölümü: sol üstten başlayan çaprazda beş siyah taş, kırmızı noktalı bir çizgiyle birleşmiş, çevresinde birkaç kırmızı taş.",
          "caption": "Çaprazda beş siyah taş: siyah kazanır."
        },
        {
          "type": "p",
          "text": "GameLake **serbest** Gomoku oynar: altı ya da daha fazla taş (\"uzun sıra\") da kazandırır. Bazı turnuvalar yalnızca tam beşin sayıldığı standart Gomoku oynar."
        }
      ]
    },
    {
      "heading": "Beraberlik",
      "blocks": [
        {
          "type": "p",
          "text": "225 noktanın hepsi dolar ve kimsenin beşlisi yoksa oyun berabere biter. Yeni başlayanlar arasında bu neredeyse hiç olmaz: tahta dolmadan çok önce biri beşliyi yapar."
        }
      ]
    },
    {
      "heading": "Gomoku çeşitleri",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Çeşit",
            "Ne değişir"
          ],
          "rows": [
            [
              "Serbest (GameLake)",
              "Beş ya da daha fazla taş kazanır. Kısıtlama yok."
            ],
            [
              "Standart Gomoku",
              "Yalnızca tam beş kazanır; altı taş sayılmaz."
            ],
            [
              "Renju",
              "İlk hamle avantajını dengelemek için siyah çifte üçlü, çifte dörtlü ya da uzun sıra yapamaz."
            ],
            [
              "Değişimli açılış (Swap2)",
              "Bir oyuncu ilk taşları koyar, diğeri hangi renkle oynayacağını seçer. Turnuvalarda kullanılır."
            ],
            [
              "Kâğıtta beşli",
              "Kareli kâğıtta X ve O ile, kenarsız oynanır; gobang diye de bilinir."
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Gomoku'da kim başlar?",
      "Her zaman siyah başlar. Serbest Gomoku'da ilk oyuncunun gerçek bir avantajı vardır; bu yüzden GameLake her oyundan sonra renkleri değiştirir."
    ],
    [
      "Karelere mi, çizgilere mi oynanır?",
      "Go'daki gibi çizgilerin kesiştiği noktalara. 15×15'lik tahtada 225 nokta vardır."
    ],
    [
      "Gomoku'da altı taş kazandırır mı?",
      "Serbest Gomoku'da, GameLake'te olduğu gibi, evet. Standart Gomoku'da yalnızca tam beş kazanır, Renju'da ise siyahın altılı yapması yasaktır."
    ],
    [
      "Gomoku'da taş alınır mı?",
      "Hayır. Konan taş oyunun sonuna kadar yerinde kalır."
    ]
  ],
  "related": [
    "how-to-win-gomoku",
    "how-to-win-connect-4",
    "how-to-play-nine-mens-morris"
  ]
};

export default article;
