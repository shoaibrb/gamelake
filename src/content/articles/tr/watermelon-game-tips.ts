import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "watermelon-game-tips",
  "slug": "karpuz-oyunu-taktikleri",
  "game": "fruitmerge",
  "title": "Karpuz Oyunu Taktikleri: Karpuz Nasıl Yapılır?",
  "seoTitle": "Karpuz Oyunu Taktikleri: Karpuz Nasıl Yapılır? | GameLake",
  "description": "Karpuz oyunu taktikleri: en büyük meyveyi köşede tut, büyükten küçüğe bir sıra kur, küçük meyveyi gömme ve sıradaki meyveye göre oyna.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Karpuz yapmak için **en büyük meyveni alttaki bir köşede tut**, diğerlerini yanına **büyükten küçüğe** diz ve **küçük bir meyveyi büyüğün üstüne düşeceği yere asla bırakma**. **Sıradaki** meyveye bak ve her meyveyi **ikizinin üstüne** ya da en alçak boşluğa bırak; böylece birleşmeler kasanın tepesinde değil, sıranın boyunca olur.",
  "sections": [
    {
      "heading": "Karpuz oyunu nasıl oynanır?",
      "blocks": [
        {
          "type": "p",
          "text": "Kasaya meyve bırakırsın. Aynı iki meyve birbirine değince bir üst meyveye dönüşür, o da yeniden birleşebilir. Amaç en büyük meyveye, **karpuza** ulaşmak. Bir meyve kırmızı çizginin üstünde 2 saniye kalırsa oyun biter."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Küçükten büyüğe sıralanmış on bir meyve: kiraz, çilek, üzüm, limon, portakal, elma, armut, şeftali, ananas, kavun ve karpuz.",
          "caption": "Küçükten büyüğe 11 meyve. Aynı iki meyve bir sonrakini yapar."
        },
        {
          "type": "p",
          "text": "Yalnızca en küçük beş meyveyi (kirazdan portakala) bırakırsın; bu yüzden karpuz için çok sayıda birleşme gerekir: bir karpuz **1.024 kiraz** eder."
        }
      ]
    },
    {
      "heading": "1. Büyük meyve köşede, sonra büyükten küçüğe",
      "blocks": [
        {
          "type": "p",
          "text": "En büyük meyven için alttaki köşelerden birini seç ve onu orada tut. Yanına bir sonraki boyları merdiven gibi küçülerek diz. Böylece her birleşme köşeye doğru ilerler: iki şeftali, ananasının hemen yanında yeni bir ananas olur."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                8,
                16,
                116
              ],
              [
                7,
                45.7,
                118.2
              ],
              [
                6,
                71.7,
                119.8
              ],
              [
                5,
                89.4,
                105.5
              ],
              [
                4,
                91.2,
                86.2
              ],
              [
                2,
                60.7,
                105
              ],
              [
                1,
                33.2,
                104.4
              ],
              [
                0,
                3.6,
                100.8
              ]
            ]
          },
          "alt": "Sol altta bir ananas, ardından tabanda sağa doğru küçülen bir şeftali, bir armut ve bir elma, üstlerinde küçük meyveler olan bir kasa.",
          "caption": "İyi bir kasa: en büyük meyve köşede, diğerleri tabanda giderek küçülüyor."
        },
        {
          "type": "tip",
          "text": "Bu, [2048](/tr/rehberler/2048-nasil-kazanilir/) oyununda en büyük taşı köşede tutmakla aynı fikir."
        }
      ]
    },
    {
      "heading": "2. Küçük meyveyi asla gömme",
      "blocks": [
        {
          "type": "p",
          "text": "Bir armudun altında kalan kiraz, armut birleşip gidene kadar orada sıkışır ve oyun boyunca yer kaplar. Küçük meyveleri **yığının üstüne ya da ikizinin üstüne** bırak; büyük bir meyvenin düşeceği boşluğa asla bırakma."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                1,
                50,
                127.2
              ],
              [
                6,
                22,
                119.8
              ],
              [
                7,
                74,
                118.2
              ],
              [
                0,
                50,
                118.9
              ],
              [
                5,
                50,
                104.7
              ]
            ],
            "ring": [
              0,
              3
            ]
          },
          "alt": "Bir elmanın altında, bir armutla bir şeftalinin arasında tabanda sıkışmış küçük bir çilek ve bir kiraz; sıkışan meyveler kırmızı halkayla işaretli.",
          "caption": "Kötü: çilek ve kiraz elmanın altında sıkıştı."
        }
      ]
    },
    {
      "heading": "3. Sıradaki meyveyi kullan",
      "blocks": [
        {
          "type": "p",
          "text": "**Sıradaki** kutusu bu atıştan sonra ne geleceğini gösterir. Üstteki bir meyvenin ikiziyse o yeri onun için boş bırak. Kiraz geliyorsa ortada tek başına bir kiraz değil, bir kiraz çifti planla."
        }
      ]
    },
    {
      "heading": "4. İşe yarayan küçük hileler",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Meyveyi ikizinin üstüne değil, **yanına** bırak; arada başka meyve olmasın: yuvarlanıp birbirini bulurlar.",
            "Bir birleşme yanındaki meyveleri **itebilir**; bırakmadan önce zincirleme etkiyi düşün.",
            "**Ortayı** boş tut: ortada duran bir elma kasayı ikiye böler.",
            "Acele etme: iki meyve arasında kısa bir bekleme var ama süre sınırı yok."
          ]
        }
      ]
    },
    {
      "heading": "Ücretsiz pratik yap",
      "blocks": [
        {
          "type": "p",
          "text": "[Karpuz Oyunu](/tr/oyunlar/karpuz-oyunu/), GameLake'in ücretsiz karpuz oyunu: **Öğret** düğmesi Hops'un en iyi atışını (bir birleşme, en alçak boşluk ya da kenar) ve nedenini gösterir. **Günün kasası** herkese aynı meyveleri tek denemelik verir."
        }
      ]
    }
  ],
  "faq": [
    [
      "Karpuz oyununda karpuz nasıl yapılır?",
      "İki kavunu birleştirerek. Oraya varmak için en büyük meyveni köşede tut ve büyükten küçüğe bir sıra kur, böylece her birleşme bir sonrakini besler."
    ],
    [
      "Karpuz oyununda meyvelerin sırası nedir?",
      "Karpuz Oyunu'nda: kiraz, çilek, üzüm, limon, portakal, elma, armut, şeftali, ananas, kavun ve karpuz. [Meyve sırasının tamamına](/tr/rehberler/karpuz-oyunu-meyve-sirasi/) bak."
    ],
    [
      "İki karpuz birbirine değince ne olur?",
      "Patlayıp kasadan çıkarlar; 66 puan kazandırır ve çok yer açarlar."
    ],
    [
      "Oyun ne zaman biter?",
      "Bir meyve kırmızı çizginin üstünde 2 saniye kalınca."
    ]
  ],
  "related": [
    "fruit-merge-fruit-order",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
