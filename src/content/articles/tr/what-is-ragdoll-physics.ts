import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-ragdoll-physics",
  "slug": "ragdoll-fizigi-nedir",
  "game": "stickragdoll",
  "title": "Ragdoll fiziği: nedir ve oyunlar nasıl kullanır",
  "seoTitle": "Ragdoll fiziği nedir, nasıl çalışır | GameLake",
  "description": "Ragdoll fiziği karakterlerin bez bebek gibi düşüp yuvarlanmasını sağlar. Ne olduğu, nasıl çalıştığı (çubuklarla bağlı noktalar) ve tarihi.",
  "answer": "**Ragdoll fiziği**, karakterleri elle yapılmış animasyon yerine fizik simülasyonuyla hareket ettirmektir: vücut **çubuklarla (kemikler) bağlı noktalardan (eklemler)** oluşur ve vurulunca bez bebek gibi düşer, katlanır ve yuvarlanır. Pek çok oyunda düşüşler ve nakavtlar için kullanılır; stickman dövüş oyunu [Ragdoll Ruckus](/tr/oyunlar/stickman-dovus-oyunu/) da bunlardan biri.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Ragdoll fiziği nedir",
      "blocks": [
        {
          "type": "p",
          "text": "Normalde bir karakter önceden hazırlanmış animasyonlarla hareket eder. Ragdoll fiziğinde ise bilgisayar vücudu yerçekimi ve çarpışmalarla eklemli bir bebek gibi simüle eder, bu yüzden her düşüş farklıdır: kollar sallanır, bacaklar katlanır ve vücut nasıl vurulduğuna göre yerde kayar. Nakavt olan karakterleri göstermek için başladı; bugün sendelemelerde, fırlatmalarda ve tamamen lastik gibi vücutlara dayanan oyunlarda kullanılıyor."
        }
      ]
    },
    {
      "heading": "2. Nasıl çalışır: noktalar ve çubuklar",
      "blocks": [
        {
          "type": "p",
          "text": "Basit bir ragdoll, sabit uzunlukta çubuklarla bağlı noktalardan oluşan bir iskelettir. Oyunun her adımında:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Kuro",
                "b": null,
                "steps": [
                  {
                    "s": 0.2
                  }
                ],
                "skeleton": true,
                "tag": "1",
                "label": "İskelet"
              },
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  },
                  {
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3,
                    "ghost": true
                  },
                  {
                    "s": 0.15,
                    "ghost": true
                  },
                  {
                    "s": 0.15
                  }
                ],
                "tag": "2",
                "label": "Fırlatmada ragdoll"
              }
            ]
          },
          "alt": "Ragdoll Ruckus'tan iki resim. 1: Kuro'nun üstüne açık yeşille iskeleti çizilmiş: 10 çubukla bağlı 11 eklem (baş, boyun, kalça, dirsekler, eller, dizler, ayaklar). 2: Juno Ronin'i fırlatıyor, soluk izler gevşek vücudunun havada yuvarlandığını gösteriyor.",
          "caption": "Ragdoll Ruckus dövüşçüleri 11 nokta ve 10 çubuktur; fırlatılınca ya da nakavt olunca tam ragdoll olurlar."
        },
        {
          "type": "ol",
          "items": [
            "**Her noktayı oynat.** Her nokta hızını korur ve yerçekimi onu aşağı çeker (buna Verlet entegrasyonu denir).",
            "**Çubukları düzelt.** Fazla açılan ya da yaklaşan noktalar birkaç kez doğru uzaklığa geri itilir, böylece vücut dağılmaz.",
            "**Dünyaya çarptır.** Zemine ya da duvara giren noktalar biraz sürtünmeyle dışarı itilir.",
            "**Çiz.** Karakterin şekli noktaların etrafına çizilir."
          ]
        }
      ]
    },
    {
      "heading": "3. Kısa bir tarih",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Yıl",
            "Dönüm noktası"
          ],
          "rows": [
            [
              "1998",
              "Jurassic Park: Trespasser genellikle ragdoll fiziği olan ilk oyun olarak anılır"
            ],
            [
              "2000",
              "Hitman: Codename 47 Verlet entegrasyonlu noktalar ve çubuklar kullanır"
            ],
            [
              "2001",
              "Thomas Jakobsen tekniği “Advanced Character Physics” konuşmasında anlatır"
            ],
            [
              "2000'ler",
              "Fizik motorları ragdoll'u aksiyon oyunlarında nakavtlar için standart yapar"
            ],
            [
              "2008",
              "Animasyon ve fizik karışır: karakterler düşerken kendini korumaya çalışır (“aktif ragdoll”)"
            ],
            [
              "Bugün",
              "Stickman dövüşlerinden parti oyunlarına, tamamen komik ragdoll'lara dayanan oyunlar var"
            ]
          ]
        }
      ]
    },
    {
      "heading": "4. Ragdoll Ruckus'ta ragdoll'lar",
      "blocks": [
        {
          "type": "p",
          "text": "[Ragdoll Ruckus](/tr/oyunlar/stickman-dovus-oyunu/) iki tür hareketi karıştırır:"
        },
        {
          "type": "ul",
          "items": [
            "**Dövüş hareketleri pozludur.** Her yumruk ya da tekmede eller ve ayaklar yerleştirilir, dizler ve dirsekler kendiliğinden hesaplanır; böylece saldırılar hızlı ve okunaklıdır.",
            "**Darbeler fiziktir.** Geri savrulmalar, duvar sekmeleri ve fırlatmalar noktaları iter; iki düşüş asla aynı olmaz.",
            "**Nakavt ve fırlatmalar tam ragdoll'dur.** 11 nokta ve 10 çubuk saniyede 120 kez, her adımda beş geçişle, vücut durana kadar simüle edilir."
          ]
        }
      ]
    },
    {
      "heading": "5. Ragdoll'lar neden bu kadar komik",
      "blocks": [
        {
          "type": "p",
          "text": "Ragdoll'lar tahmin edilemez: aynı vuruş bir vücudu takla attırabilir ya da ikiye katlayabilir. Bu sürpriz ve abartılı geri savrulma, stickman ragdoll oyunlarını bu kadar sevilir kılıyor. Kendin dene: [Ragdoll Ruckus](/tr/oyunlar/stickman-dovus-oyunu/) oyununda birini duvara fırlat."
        }
      ]
    }
  ],
  "faq": [
    [
      "Oyunlarda ragdoll ne demek?",
      "Ragdoll, vücudu animasyon yerine fizik simülasyonuyla hareket eden bir karakterdir; düşünce ya da nakavt olunca gevşer ve bez bebek gibi yuvarlanır."
    ],
    [
      "Ragdoll fiziği olan ilk oyun hangisi?",
      "Ragdoll'lar 1990'ların sonunda geldi: 1998'de çıkan bir dinozor macerası genellikle ilk olarak anılır, 2000'de çıkan bir gizlilik oyunu da nokta ve çubuk yöntemini yaygınlaştırdı. İkisi de tarih tablosunda."
    ],
    [
      "Aktif ragdoll nedir?",
      "Fizikle hareket etmeye devam eden ama dengesini korumak ya da düşerken kollarını uzatmak gibi kendi başına da hareket etmeye çalışan bir ragdoll."
    ],
    [
      "Ragdoll Ruckus ücretsiz mi?",
      "Evet. Telefonda, tablette ya da bilgisayarda tarayıcında ücretsiz oyna; indirme ve hesap gerekmez."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-a-parry",
    "what-is-drifting"
  ]
};

export default article;
