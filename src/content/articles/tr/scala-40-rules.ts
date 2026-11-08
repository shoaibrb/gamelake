import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "scala-40-kurallari",
  "source": "scala-40-rules",
  "game": "scala40",
  "title": "Scala 40 Kuralları: Perler, 40 ile Açılış ve Eli Bitirme",
  "seoTitle": "Scala 40 Kuralları: 40 ile Açılış ve Perler | GameLake",
  "description": "Scala 40'ın (İtalyan remisi) tüm kuralları: 108 kart, herkese 13, takımlar ve seriler, 40 puanlık açılış, jokerler, atış ve eli bitirme.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**Scala 40, iki deste ve dört jokerle (108 kart) oynanan, 2–4 oyunculu bir İtalyan remisidir.** Herkese 13 kart dağıtılır. Sıra sana geldiğinde bir kart çekersin (ya da hemen kullanabiliyorsan atığın üstündeki kartı alırsın), perlerini indirirsin ve bir kart atarsın. **İlk indirişinin toplamı en az 40 puan olmalıdır**; ondan sonra masadaki herhangi bir pere kart ekleyebilirsin. Elindeki tüm kartlardan kurtularak eli kazanırsın, diğerleri ceza puanı yazar. 101'e ulaşan oyundan çıkar.",
  "sections": [
    {
      "heading": "Dağıtım ve amaç",
      "blocks": [
        {
          "type": "p",
          "text": "Dört jokerle birlikte iki adet 52'lik desteyi karıştırın (**108 kart**). **Her oyuncuya 13 kart** dağıtın, atık destesini başlatmak için bir kartı açık olarak yere koyun, kalanını kapalı deste olarak bırakın. Amaç **elini bitirmektir**: bunu perler ve son bir atışla yaparsın. Eli bitiren oyuncu o el için 0 puan yazar; diğer herkes ceza puanı yazar ve **101**'e ulaşan oyuncu oyundan çıkar. Ayakta kalan son oyuncu kazanır."
        }
      ]
    },
    {
      "heading": "Bir tur",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Kapalı destenin üstündeki kartı **çek** ya da hemen kullanabiliyorsan **atığın üstündeki kartı al** (aşağıya bak).",
            "**Per indir**: takımlar ve seriler indir, masadaki perlere kart ekle.",
            "Bir kartı açık olarak **at**. Per indirdikten ya da attıktan sonra elin boşsa eli bitirmiş olursun."
          ]
        }
      ]
    },
    {
      "heading": "Takımlar ve seriler",
      "blocks": [
        {
          "type": "p",
          "text": "Bir per en az 3 karttan oluşur. **Takım**, farklı renklerden aynı değerde 3 ya da 4 karttır; **seri** (*scala*) ise aynı renkten ardışık 3 veya daha fazla karttır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "7♠",
                  "7♥",
                  "7♦"
                ]
              }
            ]
          },
          "alt": "Farklı renklerden üç yedili: bir takım.",
          "caption": "Takım: aynı değer, farklı renkler."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "5♦",
                  "6♦",
                  "7♦",
                  "8♦"
                ]
              }
            ]
          },
          "alt": "Karo beşliden sekizliye: bir seri.",
          "caption": "Seri: aynı renkten ardışık kartlar."
        },
        {
          "type": "p",
          "text": "As **ya alçaktır ya yüksektir, ikisi birden asla olmaz**: A-2-3 ve Q-K-A geçerlidir, K-A-2 geçerli değildir."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "Q♠",
                  "K♠",
                  "A♠"
                ]
              }
            ]
          },
          "alt": "Maça kız, papaz ve as: geçerli bir seri.",
          "caption": "Q-K-A olur; K-A-2 olmaz."
        }
      ]
    },
    {
      "heading": "Jokerler",
      "blocks": [
        {
          "type": "p",
          "text": "**Joker her kartın yerine geçer**, ama bir per **yalnızca bir joker** taşıyabilir. İkililer sıradan kartlardır. Jokerin yerine geçtiği gerçek kartı o perin içine koyarak jokeri perden alabilirsin; jokeri alırsın ve aynı tur içinde bir perde kullanmak zorundasın."
        }
      ]
    },
    {
      "heading": "Açılış: 40 puan kuralı",
      "blocks": [
        {
          "type": "p",
          "text": "Masaya kart ekleyebilmek için önce **tek bir turda en az 40 puan** değerinde perlerle açmalısın. Kartların değeri: as **11** (A-2-3'te **1**), 2–9 üzerindeki sayı, 10, J, Q, K her biri **10**; joker yerine geçtiği kartın değerini taşır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "K♣",
                  "K♥",
                  "K♦"
                ]
              },
              {
                "up": [
                  "Q♠",
                  "Q♥",
                  "Q♦"
                ]
              },
              {
                "up": [
                  "A♣",
                  "A♥",
                  "A♦",
                  "A♠"
                ]
              }
            ]
          },
          "alt": "Üç papaz, üç kız ve dört as: üç takım.",
          "caption": "30 + 30 + 44: açmak için fazlasıyla yeter."
        },
        {
          "type": "tip",
          "text": "Açılış turunda indirdiğin kartların tek bir per olması gerekmez: 10'lardan ve aslardan oluşan üç takım 40'a ulaşmanın hızlı bir yoludur."
        }
      ]
    },
    {
      "heading": "Açtıktan sonra",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Masadaki herhangi bir pere** kart ekleyebilirsin; kendi perin de olur, rakibin perı da.",
            "Yeni perler indirebilirsin.",
            "Jokeri gerçek kartla değiştirebilirsin.",
            "Açmadan eli bitiremezsin."
          ]
        }
      ]
    },
    {
      "heading": "Atığı almak",
      "blocks": [
        {
          "type": "p",
          "text": "Atığın üstündeki kartı çekmek yerine **yalnızca hemen kullanabiliyorsan** alabilirsin: açmak için (kart açılışının bir parçası olmalı) ya da açtıktan sonra bir per yapmak, masadaki bir pere eklemek veya bir jokeri değiştirmek için. Kartı atmadan önce kullanmak zorundasın."
        }
      ]
    },
    {
      "heading": "Cezalar ve oyunun sonu",
      "blocks": [
        {
          "type": "p",
          "text": "Biri eli bitirdiğinde diğer tüm oyuncular ellerinde kalan kartları toplar: as 11, 10/J/Q/K 10, diğerleri üzerindeki sayı, **joker 25**. **Hiç açmamış** bir oyuncu sabit **100** puan yazar. Toplamlar elden ele birikir; **101 ya da daha fazlasına** ulaşan oyundan çıkar. Kalan son oyuncu kazanır. Kapalı deste biterse atıklar karıştırılarak yeniden oluşturulur."
        },
        {
          "type": "p",
          "text": "Denemeye hazır mısın? [Scala 40'ı Hops'a karşı oyna](/tr/oyunlar/scala-40/) ve **Bana öğret** düğmesine bas, ya da [Scala 40 nasıl oynanır](/tr/rehberler/scala-40-nasil-oynanir/) yazısını ve [strateji rehberini](/tr/rehberler/scala-40-nasil-kazanilir/) oku."
        }
      ]
    }
  ],
  "faq": [
    [
      "Scala 40'ta kaç kart vardır?",
      "108: iki standart deste ve dört joker. Her oyuncuya 13 kart dağıtılır."
    ],
    [
      "Scala 40'ta açılış puanı kaçtır?",
      "Tek turda en az 40 puan değerinde perlerle açmalısın. As 11 (A-2-3'te 1), resimli kartlar ve 10'lar 10 puandır."
    ],
    [
      "Rakibin perlerine kart eklenebilir mi?",
      "Evet, açtıktan sonra masadaki herhangi bir pere kart ekleyebilirsin."
    ],
    [
      "Bir perde kaç joker olabilir?",
      "Yalnızca bir tane. Joker, yerine geçtiği gerçek kartla değiştirilebilir."
    ],
    [
      "Scala 40 nasıl kazanılır?",
      "Elini bitirerek o eli 0 puanla kapatırsın; 101 ceza puanına ulaşan oyuncu oyundan çıkar ve ayakta kalan son oyuncu kazanır."
    ]
  ],
  "related": [
    "how-to-play-scala-40",
    "scala-40-strategy"
  ]
};

export default article;
