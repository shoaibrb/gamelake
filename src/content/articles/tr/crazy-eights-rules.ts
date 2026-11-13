import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "crazy-eights-rules",
  "slug": "cilgin-sekizler-kurallari",
  "game": "crazyeights",
  "title": "Çılgın Sekizler kuralları: nasıl oynanır, nasıl kazanılır",
  "seoTitle": "Çılgın Sekizler kuralları: nasıl oynanır | GameLake",
  "description": "Çılgın Sekizler kuralları sade bir dille: dağıtım, renge ya da sayıya uymak, joker 8'ler, kart çekmek, son kartı söylemek, puanlar ve aksiyon kartları.",
  "published": "2026-11-13",
  "updated": "2026-11-13",
  "answer": "**Çılgın Sekizler**'de her oyuncu 7 kart alır (ikiden fazla kişiyle birçok evde 5). Sıran gelince **atılan kartların en üstündekine renk ya da sayı olarak uyan** bir kart oynarsın. **8'ler jokerdir**: her kartın üstüne oynayıp sonraki rengi söylersin. Oynayamazsan **bir kart çekersin**. Kartlarını ilk bitiren kazanır ve diğerlerinin elinde kalan kartları puan olarak alır.",
  "sections": [
    {
      "heading": "1. Gerekenler ve dağıtım",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Oyuncular:** 2 ile 7 arası, 52 kartlık bir iskambil destesiyle (kalabalık gruplarda iki deste).",
            "**Dağıtım:** iki oyuncuyla herkese 7 kart; üç ve üstünde 5 kart dağıtmak yaygındır. GameLake'te herkes 7 kart alır.",
            "**Başlangıç:** destenin kalanı kapalı çekme destesi olur, üstteki kart açılıp atılan kartlar destesini başlatır. Bu kart 8 ise çoğu kişi onu desteye geri koyup başka kart açar."
          ]
        }
      ]
    },
    {
      "heading": "2. Bir tur nasıl geçer",
      "blocks": [
        {
          "type": "p",
          "text": "Oyun masanın etrafında döner. Sıran gelince atılan kartların üstüne, üstteki karta **renk ya da sayı olarak** uyan **bir** kart koy: 9♣ üstüne herhangi bir sinek ya da herhangi bir 9 oynanabilir."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "9♣"
              }
            ],
            "columns": [
              {
                "up": [
                  "9♥"
                ]
              },
              {
                "up": [
                  "4♣"
                ]
              },
              {
                "up": [
                  "K♦"
                ]
              },
              {
                "up": [
                  "8♠"
                ]
              },
              {
                "up": [
                  "2♥"
                ]
              }
            ],
            "ring": [
              "c0",
              "c1",
              "c3"
            ],
            "warn": [
              "c2",
              "c4"
            ],
            "note": "9♣ üstüne: 9♥, 4♣ ve joker 8 uyar"
          },
          "alt": "Sinek dokuzunun açık olduğu atılan kartlar destesinin altında beş kartlık bir el. Kupa dokuzu, sinek dörtlüsü ve maça sekizi açık yeşil halkayla; karo papazı ve kupa ikilisi turuncu halkayla işaretli.",
          "caption": "9♥ sayıya, 4♣ renge uyar, 8 ise her şeye uyar. K♦ ve 2♥ oynanamaz."
        },
        {
          "type": "ul",
          "items": [
            "**8'ler jokerdir.** 8'i her kartın üstüne koy ve sıradaki rengi söyle. Sıradaki oyuncu o renge uymalı (ya da başka bir 8 oynamalı).",
            "**Oynayamıyor musun?** Çekme destesinden çek. GameLake sürümünde bir kart çekersin; uyarsa hemen oynayabilirsin, uymazsa sıran biter. (Bazı evlerde uyan kart gelene kadar çekilir.)",
            "**Çekme destesi bitti mi?** Atılan kartları, en üsttekini bırakarak karıştır ve yeni deste yap."
          ]
        }
      ]
    },
    {
      "heading": "3. Son kartı söylemek",
      "blocks": [
        {
          "type": "p",
          "text": "Sondan bir önceki kartını oynarken masayı uyar: **«Son kart!»** Söylemediğin fark edilirse ceza olarak genelde iki kart çekersin. Oyunda oynamadan önce **Son kart!** düğmesine dokun."
        }
      ]
    },
    {
      "heading": "4. Kazanmak ve puanlar",
      "blocks": [
        {
          "type": "p",
          "text": "Kartları ilk biten eli kazanır. Uzun bir oyun için kazanan, diğerlerinin elinde kalan kartları toplar; anlaşılan toplama (iki kişiyle çoğu zaman 100) ilk ulaşan kazanır:"
        },
        {
          "type": "table",
          "head": [
            "Kart",
            "Puan"
          ],
          "rows": [
            [
              "Her 8",
              "50"
            ],
            [
              "K, Q, J",
              "10"
            ],
            [
              "As",
              "1"
            ],
            [
              "2'den 10'a",
              "Üzerindeki sayı"
            ]
          ],
          "caption": "Elde kalan kartlar için yaygın Çılgın Sekizler puanlaması."
        }
      ]
    },
    {
      "heading": "5. Aksiyon kartlarıyla Çılgın Sekizler",
      "blocks": [
        {
          "type": "p",
          "text": "Birçok kişi bazı kartlara ekstra güç vererek oynar; mağazalarda satılan renkli kart oyunlarıyla aynı fikir. GameLake'te bunlar **Aksiyon** kurallarıdır:"
        },
        {
          "type": "table",
          "head": [
            "Kart",
            "Ne yapar"
          ],
          "rows": [
            [
              "8",
              "Joker: rengi değiştirir"
            ],
            [
              "2",
              "Sıradaki 2 kart çeker; başka bir 2 ile karşılık verirse bir sonraki 4 çeker, böyle devam eder"
            ],
            [
              "Q",
              "Sıra atlatır: sıradaki oyuncu sırasını kaçırır"
            ],
            [
              "A",
              "Yönü değiştirir"
            ]
          ],
          "caption": "GameLake Çılgın Sekizler'inde Aksiyon kuralları."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "2♣"
              }
            ],
            "columns": [
              {
                "up": [
                  "2♥"
                ]
              },
              {
                "up": [
                  "7♣"
                ]
              },
              {
                "up": [
                  "Q♣"
                ]
              }
            ],
            "ring": [
              "c0"
            ],
            "arrows": [
              [
                "c0",
                "t1"
              ]
            ],
            "note": "2♣'ye kendi 2♥'nle karşılık ver"
          },
          "alt": "Atılan kartlarda sinek ikilisi ve üç kartlık bir el. Açık yeşil halkalı kupa ikilisinden desteye bir ok gidiyor.",
          "caption": "Biri 2 oynadı: kendi 2'nle karşılık ver, ceza büyür ve sıradakine geçer."
        },
        {
          "type": "p",
          "text": "Yakın akrabaları Almanların **Mau Mau**'su ve Polonyalıların **Makao**'sudur: bu kuralları [Çılgın Sekizler](/tr/oyunlar/cilgin-sekizler/)'de masanın altından seçebilirsin."
        }
      ]
    },
    {
      "heading": "6. Çılgın Sekizler'de kazanmanın yolları",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**8'ini sakla.** Hiçbir şey uymadığında kurtuluşun ve mükemmel bir son karttır. Sırf oynayabildiğin için erken harcama.",
            "**En uzun rengine geç.** 8'den sonra en çok kartın olan rengi iste.",
            "**Kimin çektiğine bak.** Sinek üstüne çeken birinin muhtemelen sineği yoktur: sırası gelince rengi sineğe çevir.",
            "**Önce yüksek kartlardan kurtul.** Biri bitirirse en pahalı olanlar resimli kartlar ve 8'lerdir.",
            "**Aksiyon kurallarında bir 2 sakla.** Sana gelen +2'yi sıradakinin derdine çevirir."
          ]
        },
        {
          "type": "p",
          "text": "Hops'a karşı alıştırma yap: [Çılgın Sekizler'i](/tr/oyunlar/cilgin-sekizler/) Kolay, Orta ya da Zor seviyede ücretsiz oyna, her hamlede ipucu için **Öğret**'e bas ya da çevrimiçi en fazla üç arkadaşını davet et."
        }
      ]
    }
  ],
  "faq": [
    [
      "Çılgın Sekizler'de kaç kart dağıtılır?",
      "İki oyuncuyla herkese yedi. Üç ve üstünde birçok kişi beşer dağıtır; GameLake dört oyuncunun hepsine yedi kart verir."
    ],
    [
      "8'in üstüne 8 oynanır mı?",
      "Evet. 8 jokerdir, başka bir 8 dahil her kartın üstüne gider ve rengi yeniden seçersin."
    ],
    [
      "Oynayamazsam ne olur?",
      "Bir kart çekersin. GameLake sürümünde bir kart çeker, uyarsa oynayabilirsin; bazı ev kurallarında oynayabilene kadar çekilir."
    ],
    [
      "Oyun 8 ile bitirilebilir mi?",
      "Evet. Son kartın oynanabilen herhangi bir kart olabilir, 8 de dahil."
    ],
    [
      "Çılgın Sekizler, Uno ile aynı mı?",
      "Uno, Çılgın Sekizler'e dayanan, kendi özel kartları olan markalı bir oyundur. Çılgın Sekizler normal desteyle oynanır; Aksiyon kuralları aynı ruhla 2 çektir, sıra atlat ve yön değiştir kartları ekler."
    ],
    [
      "Çılgın Sekizler nasıl kazanılır?",
      "Bütün kartlarını ilk oynayan olarak. 8'ini sona sakla, en uzun rengine geç ve yüksek kartlardan erkenden kurtul."
    ]
  ],
  "related": [
    "mau-mau-rules",
    "makao-rules",
    "hearts-strategy"
  ]
};

export default article;
