import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "scopa-kurallari",
  "source": "scopa-rules",
  "game": "scopa",
  "title": "Scopa Kuralları: Kart Alma, Puanlama ve Kazanma",
  "seoTitle": "Scopa Kuralları: Kart Alma, Puanlama ve Kazanma | GameLake",
  "description": "Scopa kuralları: 40 kartlık İtalyan destesi, kartlar nasıl alınır, scopa nedir, kart, altın, altın 7'li ve primiera puanları ve oyunu nasıl kazanırsın.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Scopa, 40 kartlık desteyle iki kişi (ya da dört kişi, eşli) oynanan İtalyan kart toplama oyunudur.** Her oyuncunun elinde 3 kart olur, masada da 4 kart açık durur. Bir kart oynayıp masadan aynı değerde bir kartı ya da toplamı ona eşit kartları alırsın; alamazsan kart masada kalır. **Masayı boşaltmak scopa'dır. Her dağıtımda en çok kart, en çok altın, altın 7'li, en iyi primiera ve her scopa puan getirir; 11 puana ilk ulaşan kazanır.**",
  "sections": [
    {
      "heading": "İtalyan destesi ve kart değerleri",
      "blocks": [
        {
          "type": "p",
          "text": "Scopa, dört takımlı **40 kartlık İtalyan destesiyle** oynanır: **altın, kupa, kılıç ve sopa**. Her takımda bir As, 2'den 7'ye sayılar ve üç resimli kart vardır. Kartları toplarken As **1**'dir, sayılar yazdığı değerdedir, resimliler ise **Vale 8, Atlı 9 ve Papaz 10**'dur."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8d",
                "tag": "Vale = 8"
              },
              {
                "code": "9d",
                "tag": "Atlı = 9"
              },
              {
                "code": "10d",
                "tag": "Papaz = 10"
              },
              {
                "code": "1d",
                "tag": "As = 1"
              }
            ],
            "note": "Toplarken resimliler 8, 9 ve 10 değerindedir"
          },
          "alt": "Altın Vale, Atlı, Papaz ve As; değerleri 8, 9, 10 ve 1.",
          "caption": "Toplama yaparken resimli kartlar 8, 9 ve 10 değerindedir."
        },
        {
          "type": "p",
          "text": "GameLake'te oynayabilirsin: [Scopa](/tr/oyunlar/scopa/)."
        }
      ]
    },
    {
      "heading": "Dağıtım",
      "blocks": [
        {
          "type": "p",
          "text": "Her oyuncuya **3 kart** dağıtılır ve masaya **4 kart açık** konur. Herkes 3 kartını oynayınca deste bitene kadar yeniden 3'er kart dağıtılır; iki kişiyle bu 6 eldir. Başlangıçta masaya üç Papaz açılırsa kartlar yeniden karılır."
        }
      ]
    },
    {
      "heading": "Kartlar nasıl alınır",
      "blocks": [
        {
          "type": "p",
          "text": "Sıran gelince elinden bir kart oynarsın. Üç ihtimal vardır."
        },
        {
          "type": "ol",
          "items": [
            "Masada **aynı değerde** bir kart varsa onu almak zorundasın. İki tane varsa birini seçersin.",
            "Yoksa **toplamı kartına eşit olan masa kartlarını** almak zorundasın (hangilerini alacağını sen seçersin): bir 7, 3 ile 4'ü, 2 ile 5'i ya da As ile 6'yı alabilir.",
            "Hiçbir şey alamıyorsan kart **masaya bırakılır** ve orada kalır."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "elin"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "alır"
              },
              {
                "code": "2b"
              },
              {
                "code": "9d"
              }
            ],
            "note": "Bir kart, masadaki aynı değerdeki kartı alır"
          },
          "alt": "Eldeki kılıç 7'li, masadaki kupa 7'liyi alıyor.",
          "caption": "Bir kart, masadaki aynı değerdeki kartı alır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "elin"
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
            "note": "3 + 4 = 7: 7 ile ikisini birden al"
          },
          "alt": "Kılıç 7'li, toplamı 7 eden sopa 3'lüyü ve kupa 4'lüyü alıyor.",
          "caption": "3 + 4 = 7: 7 ile ikisini birden al."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "elin"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "almalısın"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "Aynı değerdeki kart alınmak zorundadır: 3 + 4 alınamaz"
          },
          "alt": "Elde kılıç 7'li var; masada kupa 7'li, bir 3 ve bir 4 duruyor: kupa 7'li alınmak zorunda.",
          "caption": "Masada aynı değerde bir kart varsa toplama değil, o kartı almalısın."
        }
      ]
    },
    {
      "heading": "Scopa: masayı süpürmek",
      "blocks": [
        {
          "type": "p",
          "text": "Aldığın kartlar **masadaki bütün kartlarsa** bu bir **scopa**'dır (İtalyanca süpürge) ve **1 puan** getirir. **Dağıtımın son kartıyla** yapılan scopa sayılmaz."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "elin"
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
            "note": "Masada yalnızca 3 ile 4 kaldı: 7 ikisini alıp masayı boşaltır. Scopa!"
          },
          "alt": "Altın 7'li, masadaki son iki kartı, bir 3 ve bir 4'ü alıyor: scopa.",
          "caption": "Scopa: masada hiçbir kart kalmadı."
        }
      ]
    },
    {
      "heading": "Bir dağıtımda ne puan getirir",
      "blocks": [
        {
          "type": "p",
          "text": "Son kartlar oynanınca **en son kart alan** oyuncu masada kalan kartları da toplar. Sonra sayım yapılır ve aşağıdakilerin her biri **1 puan** verir:"
        },
        {
          "type": "ul",
          "items": [
            "**En çok kart** (en çok kart toplayan taraf; beraberlikte kimse puan almaz).",
            "**En çok altın** (on altın kartından altı ya da daha fazlası).",
            "**Altın 7'li** (settebello, yani para yedilisi).",
            "**En iyi primiera**: her takımdan elindeki en iyi kart toplanır. 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 ve resimliler = 10. Her takımdan bir kartın olması gerekir.",
            "Yaptığın her **scopa**."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "21"
              },
              {
                "code": "6d",
                "tag": "18"
              },
              {
                "code": "1d",
                "tag": "16"
              },
              {
                "code": "5d",
                "tag": "15"
              },
              {
                "code": "4d",
                "tag": "14"
              },
              {
                "code": "3d",
                "tag": "13"
              },
              {
                "code": "2d",
                "tag": "12"
              },
              {
                "code": "10d",
                "tag": "10"
              }
            ],
            "note": "Primiera değerleri: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, resimliler = 10"
          },
          "alt": "Altın 7, 6, As, 5, 4, 3, 2 ve Papaz; primiera değerleri 21, 18, 16, 15, 14, 13, 12 ve 10.",
          "caption": "Primiera değerleri: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, resimliler = 10."
        }
      ]
    },
    {
      "heading": "Oyunu kazanmak",
      "blocks": [
        {
          "type": "p",
          "text": "Bir oyuncu **11 puana** ulaşana kadar dağıtım dağıtım oynanır; ikisi de aynı dağıtımda 11'i geçer ve puanlar eşitse bir dağıtım daha oynanır. 2'ye 2 oyunda eşler kartlarını, scopalarını ve puanlarını birleştirir."
        },
        {
          "type": "p",
          "text": "[Hops'a karşı Scopa](/tr/oyunlar/scopa/) oyna ve **Bana öğret**'e bas; ya da [Scopa nasıl oynanır](/tr/rehberler/scopa-nasil-oynanir/) ve [strateji rehberini](/tr/rehberler/scopa-nasil-kazanilir/) oku."
        }
      ]
    }
  ],
  "faq": [
    [
      "Scopa kaç kartla oynanır?",
      "40 kartla: dört takımlı (altın, kupa, kılıç, sopa) İtalyan destesi. Her takımda As, 2'den 7'ye sayılar, Vale, Atlı ve Papaz vardır."
    ],
    [
      "Scopa'da kart değerleri nedir?",
      "As 1'dir, 2'den 7'ye kadar sayılar yazdığı değerdedir; Vale 8, Atlı 9 ve Papaz 10'dur."
    ],
    [
      "Scopa ne demek?",
      "İtalyanca süpürge demektir. Scopa, masadaki bütün kartları tek hamlede almaktır ve 1 puan getirir."
    ],
    [
      "Scopa'da settebello nedir?",
      "Altın 7'lidir (para yedilisi). Onu alan oyuncu 1 puan kazanır."
    ],
    [
      "Scopa kaç puana kadar oynanır?",
      "GameLake'te oynandığı gibi 11 puana kadar; bazı gruplar 21'e kadar oynar."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-strategy"
  ]
};

export default article;
