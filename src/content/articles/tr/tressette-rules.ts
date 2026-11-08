import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "tressette-kurallari",
  "source": "tressette-rules",
  "game": "tressette",
  "title": "Tressette Kuralları: Kart Sırası, Puanlar ve Takıma Uyma",
  "seoTitle": "Tressette Kuralları: Kart Sırası, Puanlar ve Kazanma | GameLake",
  "description": "Tressette kuralları: 40 kartlık İtalyan destesi, Üçlü neden As'ı yener, hangi kart kaç puan eder, açılan takıma uyma kuralı ve oyunu nasıl kazanırsın.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Tressette, 40 kartlık desteyle iki kişi (ya da dört kişi, eşli) oynanan, kozsuz İtalyan el kazanma oyunudur.** Her oyuncunun elinde 10 kart olur. Açılan takımın en yüksek kartı eli alır; sıra **3, 2, As, Papaz, Atlı, Vale, 7, 6, 5, 4**'tür. **As 1 puan, Üçlü, İkili ve resimliler ⅓ puan, son el 1 puan eder; 21 puana ilk ulaşan taraf kazanır.**",
  "sections": [
    {
      "heading": "Deste ve kart sırası",
      "blocks": [
        {
          "type": "p",
          "text": "Tressette, dört takımlı **40 kartlık İtalyan destesiyle** oynanır: **altın, kupa, kılıç ve sopa**. Her takımda bir As, 2'den 7'ye sayılar ve üç resimli kart vardır: **Vale, Atlı ve Papaz**."
        },
        {
          "type": "p",
          "text": "Bir takımın içinde güç sırası alışılmadıktır: **en yüksek kart Üçlü, sonra İkili, sonra As**, ardından Papaz, Atlı, Vale ve 7, 6, 5, 4 gelir. **Koz yoktur**; yani başka takımdan bir kart asla eli almaz."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "en güçlü"
              },
              {
                "code": "2s"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              },
              {
                "code": "9s"
              },
              {
                "code": "8s"
              },
              {
                "code": "7s"
              },
              {
                "code": "6s"
              },
              {
                "code": "5s"
              },
              {
                "code": "4s",
                "tag": "en zayıf"
              }
            ],
            "note": "Takım içindeki sıra: 3, 2, As, Papaz, Atlı, Vale, 7, 6, 5, 4"
          },
          "alt": "Kılıç takımının on kartı güç sırasıyla: 3, 2, As, Papaz, Atlı, Vale, 7, 6, 5, 4.",
          "caption": "Üçlü her takımın en güçlü kartıdır; As yalnızca üçüncüdür."
        },
        {
          "type": "p",
          "text": "GameLake'te oynayabilirsin: [Tressette](/tr/oyunlar/tressette/)."
        }
      ]
    },
    {
      "heading": "Dağıtım",
      "blocks": [
        {
          "type": "p",
          "text": "Her oyuncuya **10 kart** dağıtılır. **İki kişiyle** kalan 20 kart deste olur. **Dört kişiyle** eşli (2'ye 2) oynanır ve bütün deste dağıtılır, yani hiç deste kalmaz."
        },
        {
          "type": "p",
          "text": "İlk eli açan oyuncu her dağıtımda değişir."
        }
      ]
    },
    {
      "heading": "Bir el nasıl oynanır",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Eli açan oyuncu istediği kartı oynar.",
            "Sıradaki oyuncu bir kart oynar, sonra bir sonraki, herkes bir kart oynayana kadar.",
            "**Açılan takımın en yüksek kartı** eli alır. Başka takımdan bir kart asla alamaz.",
            "Eli alan kartları toplar ve bir sonraki eli açar. İki kişiyle eli alan ayrıca desteden **ilk o çeker**, diğer oyuncu sonra çeker."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "açar"
              },
              {
                "code": "10s",
                "tag": "Papaz"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "Üçlü alır"
              },
              {
                "code": "7d",
                "tag": "başka takım"
              }
            ],
            "note": "Üçlü, As'ı ve Papaz'ı yener; başka takımdan bir kart asla eli almaz"
          },
          "alt": "Bir el: kılıç As'ı açılır, ardından bir Papaz ve kılıç Üçlü'sü gelir, eli Üçlü alır; başka takımdan bir kart eli alamaz.",
          "caption": "Üçlü, As'ı ve Papaz'ı yener."
        }
      ]
    },
    {
      "heading": "Açılan takıma uymak zorunda mısın?",
      "blocks": [
        {
          "type": "p",
          "text": "Bu, hâlâ deste olup olmadığına bağlı. **Deste durduğu sürece (iki kişide) istediğin kartı oynayabilirsin.** **Deste bitince ve dört kişide her zaman, açılan takımdan kartın varsa ona uymak zorundasın.** Yoksa istediğin kartı oynarsın."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "açar"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "uymalı"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Deste bittikten sonra kupa açıldıysa, elinde varsa kupa oynamalısın"
          },
          "alt": "Kupa açılmış. Deste kalmadığı için elinde kupa varsa onu oynamak zorundasın.",
          "caption": "Deste yoksa açılan takıma uymalısın."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "açar"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "serbest"
              },
              {
                "code": "9c"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Deste durduğu sürece (iki kişide) istediğin kartı oynayabilirsin"
          },
          "alt": "Kupa açılmış ama deste durduğu sürece istediğin kartı oynayabilirsin.",
          "caption": "Deste varken her kart serbesttir."
        }
      ]
    },
    {
      "heading": "Puanlar",
      "blocks": [
        {
          "type": "p",
          "text": "Puanlar **üçte birlerle** sayılır. Her **As 1 puan** eder; her **Üçlü, İkili, Papaz, Atlı ve Vale ⅓ puan** eder; 7, 6, 5 ve 4 hiçbir şey etmez. **Son eli** alan oyuncu **1 puan** alır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 puan"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "As = 1 puan; Üçlü, İkili, Papaz, Atlı ve Vale = ⅓ puan; 7'den 4'e = 0"
          },
          "alt": "1 puan eden kılıç As'ı ve her biri puanın üçte birini eden Üçlü, İkili, Papaz, Atlı ve Vale.",
          "caption": "Puanlar As'larda ve en yüksek kartlardadır."
        },
        {
          "type": "p",
          "text": "Her dağıtımın sonunda her taraf **kesrini atar**: örneğin 10⅔, 10 sayılır. Kartlar ve son el toplam 11⅔ puan eder; yani bir dağıtımda taraflar arasında 11 puan dağılır."
        }
      ]
    },
    {
      "heading": "Nasıl kazanılır",
      "blocks": [
        {
          "type": "p",
          "text": "Dağıtımlar, bir taraf **21 puana** ulaşana kadar oynanır. GameLake'te **11'e kadar kısa oyun** da oynayabilirsin. İki taraf da aynı dağıtımda hedefe ulaşıp toplamları eşit kalırsa bir dağıtım daha oynanır."
        },
        {
          "type": "p",
          "text": "Çeşitli varyantlar var: bazı masalarda **napoletana** (aynı takımdan As, İkili ve Üçlü'nün aynı elde olması) ekstra puan sayılır, dört kişilik masalarda da eşler arasında işaretler (busso, striscio, volo) kullanılır. GameLake yukarıdaki standart kuralları, bu eklemeler olmadan oynatır."
        }
      ]
    }
  ],
  "faq": [
    [
      "Tressette'te kartların sırası nedir?",
      "3, 2, As, Papaz, Atlı, Vale, 7, 6, 5, 4. Üçlü her takımın en güçlü kartıdır."
    ],
    [
      "Tressette'te hangi kart kaç puan eder?",
      "As 1 puan eder; Üçlü, İkili, Papaz, Atlı ve Vale ⅓ puan eder; 7, 6, 5 ve 4 hiçbir şey etmez. Son el 1 puandır."
    ],
    [
      "Tressette'te koz var mı?",
      "Hayır. Eli yalnızca açılan takım alabilir; başka takımdan bir kart eli asla almaz."
    ],
    [
      "Tressette'te ne zaman açılan takıma uymak zorundasın?",
      "Deste bittikten sonra ve dört kişi oynarken her zaman. İki kişilik oyunda deste durduğu sürece istediğin kartı oynayabilirsin."
    ],
    [
      "Tressette oyununu nasıl kazanırsın?",
      "21 puana ilk ulaşan taraf olarak, gerektiği kadar dağıtım oynayarak (kısa oyunda 11). Her dağıtımın kesirleri atılır."
    ]
  ],
  "related": [
    "how-to-play-tressette",
    "tressette-strategy"
  ]
};

export default article;
