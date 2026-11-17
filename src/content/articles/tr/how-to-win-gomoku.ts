import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-win-gomoku",
  "slug": "gomoku-nasil-kazanilir",
  "game": "gomoku",
  "title": "Gomoku nasıl kazanılır: üçlüler, dörtlüler ve çifte tehditler",
  "seoTitle": "Gomoku nasıl kazanılır: strateji ve ipuçları | GameLake",
  "description": "Kazandıran Gomoku stratejisi: ortadan başla, her açık üçlüye cevap ver, açık dörtlüyle kazan ve dörtlü-üçlü çifte tehdidi kur.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Gomoku'yu kazanmak için **ortaya yakın oyna**, rakibin **her açık üçlüsünü hemen kapat** ve cevap vermek zorunda kalacağı tehditlerle saldır. **Açık dörtlü** (iki ucu boş dört taş) durdurulamaz; tek taşla yapılan bir dörtlü ve açık üçlü gibi **çifte tehdit** de kazandırır, çünkü rakip yalnızca birini kapatabilir.",
  "sections": [
    {
      "heading": "1. Ortadan başla ve yakın oyna",
      "blocks": [
        {
          "type": "p",
          "text": "Tahtanın ortasındaki taş her yöne beşliye uzanabilir; kenara yakın bir taşın daha az çizgisi vardır. İlk taşlarını birbirine ve ortaya yakın koy, böylece her yeni taş aynı anda **iki ya da daha fazla çizgiye** yardım eder."
        }
      ]
    },
    {
      "heading": "2. Şekilleri tanı: açık üçlü ve açık dörtlü",
      "blocks": [
        {
          "type": "p",
          "text": "**Açık üçlü**, **iki ucu boş** yan yana üç taşındır. Bir taş daha onu, bitirmenin iki yolu olan ve kapatılamayan bir **açık dörtlüye** çevirir. Bu yüzden açık üçlü, rakibin hemen cevap vermesi gereken bir tehdittir."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              "..XXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,1",
              "3,5"
            ]
          },
          "alt": "İki ucu boş, yan yana üç siyah taş; iki uç nokta kırmızı halkayla işaretli.",
          "caption": "Açık üçlü. Beyaz şimdi işaretli uçlardan birine oynamalı."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              ".XXXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,0",
              "3,5"
            ]
          },
          "alt": "İki ucu boş, yan yana dört siyah taş; iki uç da kırmızı halkayla işaretli.",
          "caption": "Açık dörtlü: beşli yapmanın iki yolu var ve beyaz yalnızca birini kapatabilir. Siyah kazandı."
        },
        {
          "type": "tip",
          "text": "**Kapalı dörtlü** (bir ucu kapalı) yine de bir tehdittir: rakip öbür ucu kapatmak zorundadır. Kapalı dörtlülerle rakibin taşını istediğin yere koymaya zorla."
        }
      ]
    },
    {
      "heading": "3. Önce savun: her açık üçlüye cevap ver",
      "blocks": [
        {
          "type": "p",
          "text": "Yeni başlayanların oyunlarının çoğu kapatılmayan bir açık üçlü yüzünden kaybedilir. Saldırmadan önce rakibin her taş çizgisine bak. Açık üçlüsü varsa bir ucunu hemen kapat; dörtlüsü varsa beşinci noktayı kapat. Bunu ancak kendin beşli yapabiliyorsan ya da rakibin önce cevap vermesi gereken bir dörtlü yapabiliyorsan görmezden gelebilirsin."
        },
        {
          "type": "ol",
          "items": [
            "Beşli yapabilir miyim? Yap.",
            "Rakip sonraki hamlede beşli yapabilir mi? Kapat.",
            "Açık dörtlü yapabilir miyim? Yap: kazandırır.",
            "Rakibin açık üçlüsü var mı? Bir ucunu kapat, tercihen kendi çizgilerine de yardım edeni.",
            "Yoksa kur: kendi üçlünü yap ya da iki çizgine yardım eden bir taş koy."
          ]
        }
      ]
    },
    {
      "heading": "4. Çifte tehditle kazan",
      "blocks": [
        {
          "type": "p",
          "text": "En güçlü saldırı **tek taşla iki tehdit** yapar. Klasiği **dörtlü-üçlüdür**: bir taş aynı anda bir dörtlü (kapatılması gerekir) ve bir açık üçlü yapar. Rakip dörtlüyü kapatır, üçlün de sonraki hamlede açık dörtlü olur."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              "...O...",
              "...X...",
              "...X...",
              "...X...",
              ".XX....",
              ".......",
              "......."
            ],
            "play": [
              "4,3"
            ]
          },
          "alt": "Siyahın bir sütunda üç taşı (üstten kırmızı bir taşla kapalı) ve bir sırada iki taşı var; iki çizginin kesiştiği nokta kırmızı halkayla işaretli.",
          "caption": "Siyah işaretli noktaya oynar: sütunda bir dörtlü ve sırada bir açık üçlü aynı anda."
        },
        {
          "type": "p",
          "text": "**İki çizginin kesiştiği** noktaları ara. Güçlü oyuncular böyle kazanır: taşlarını bu noktalardan birkaçı oluşacak şekilde dizer ve çifte tehdit kaçınılmaz olana dek tehdit etmeyi sürdürür."
        }
      ]
    },
    {
      "heading": "5. Hops'a karşı çalış",
      "blocks": [
        {
          "type": "p",
          "text": "Hops'a karşı [Gomoku oyna](/tr/oyunlar/gomoku/): **Kolay** bazen üçlülerini kaçırır, **Orta** gördüğü her tehdidi kapatır, **Zor** ise birkaç hamle ilerisindeki çifte tehditleri arar. Takıldın mı? **Öğret**'e dokun; Hops iyi bir noktayı işaretler ve nedenini söyler."
        }
      ]
    }
  ],
  "faq": [
    [
      "Gomoku'yu her zaman kazanmanın bir yolu var mı?",
      "15×15'lik tahtada serbest Gomoku, kusursuz oynayan ilk oyuncu için kanıtlanmış bir galibiyettir (bunu 1990'ların başında Victor Allis bilgisayarla gösterdi). Kazandıran hamle dizileri ezberlenemeyecek kadar uzundur; gerçek oyunlarda iyi saldıran kazanır."
    ],
    [
      "Gomoku'da en iyi ilk hamle nedir?",
      "Orta nokta. Mümkün olan en çok beşli çizgisinin parçasıdır."
    ],
    [
      "Gomoku'da dörtlü-üçlü nedir?",
      "Aynı anda bir dörtlü ve bir açık üçlü yapan hamle. Dörtlü kapatılmak zorundadır, ardından üçlü durdurulamayan bir açık dörtlüye dönüşür."
    ],
    [
      "Açık üçlüyü nasıl durdururum?",
      "İki açık ucundan birine taş koy, tercihen kendi taşlarına da yardım eden uca."
    ]
  ],
  "related": [
    "how-to-play-gomoku",
    "how-to-win-connect-4",
    "nine-mens-morris-strategy"
  ]
};

export default article;
