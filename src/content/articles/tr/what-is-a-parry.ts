import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-parry",
  "slug": "parry-nedir",
  "game": "stickragdoll",
  "title": "Parry nedir? Dövüş oyunlarında blok ve savuşturma",
  "seoTitle": "Parry nedir? Blok ve savuşturma farkı | GameLake",
  "description": "Parry, vuruşu tam zamanında karşılayıp saldıranı açıkta bırakan savunmadır. Nasıl çalışır, blok ile farkı, alçak blok ve tutuşun neden bloğu yendiği.",
  "answer": "**Parry** (savuşturma) tam zamanında yapılan bir savunmadır: vuruşu blok gibi sadece karşılamak yerine tam anında karşılarsın, saldırı savrulur ve **saldıran açıkta kalır**. [Ragdoll Ruckus](/tr/oyunlar/stickman-dovus-oyunu/) oyununda **vuruş geldiği an geriye dokunarak** savuşturursun; geri basılı tutmak normal bloktur.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Blok ve parry",
      "blocks": [
        {
          "type": "p",
          "text": "İkisi de hasarı durdurur. Fark zamanlamada ve sonrasında:"
        },
        {
          "type": "table",
          "head": [
            "",
            "Blok",
            "Parry"
          ],
          "rows": [
            [
              "Nasıl",
              "Vuruştan önce geri bas",
              "Vuruş geldiği an geriye dokun"
            ],
            [
              "Zamanlama",
              "Kolay: öncesinde her an",
              "Zor: kısa bir aralık"
            ],
            [
              "Hasar",
              "Neredeyse hiç",
              "Hiç"
            ],
            [
              "Sonrası",
              "İkiniz de yeniden hazırsınız",
              "Saldıran sersemler: karşılık ver"
            ],
            [
              "Risk",
              "Tutuş bloğu deler",
              "Zamanlamayı kaçırırsan vuruşu yersin"
            ]
          ]
        }
      ]
    },
    {
      "heading": "2. Ragdoll Ruckus'ta blok ve parry",
      "blocks": [
        {
          "type": "p",
          "text": "Savunma her dövüşçü için aynıdır. İşte Syla, Volt'a karşı:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "dusk",
            "cols": 3,
            "panels": [
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.06
                  }
                ],
                "words": true,
                "label": "Geri: blok"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "punch"
                    ],
                    "s": 0.04
                  },
                  {
                    "a": [
                      "back"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.06
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Vuruşta dokun: parry"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down",
                      "kick"
                    ],
                    "s": 0.12
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.1
                  }
                ],
                "words": true,
                "label": "Eğil + geri"
              }
            ]
          },
          "alt": "Oyundan üç resim. Syla ayakta Volt'un yumruğunu blokluyor; sonra vuruş geldiği an geriye dokunuyor ve Volt sendelerken SAVUŞTURMA! yazısı çıkıyor; sonra eğilip alçak tekmesini blokluyor.",
          "caption": "Blok, savuşturma ve alçak blok, oyunun kendi hareketleriyle."
        },
        {
          "type": "ol",
          "items": [
            "**Blok:** vuruş gelmeden geri bas, rakipten uzağa. Telefonda çubuğu geriye it.",
            "**Parry:** bırak ve vuruş geldiği an geriye dokun. Hareketin sonuna değil başına bak.",
            "**Alçak blok:** eğil ve geri bas. Ayaktaki blok alçak tekmeleri ve çelmeleri durdurmaz.",
            "**Cezalandır:** parry'den sonra rakip bir an sersemler; hemen bir yumruk serisi ya da fırlatmayla karşılık ver."
          ]
        }
      ]
    },
    {
      "heading": "3. Tutuş neden bloğu yener",
      "blocks": [
        {
          "type": "p",
          "text": "Tutuş bloğu da parry'yi de deler, yani sürekli bloklamak bir tuzaktır. Tutulursan kurtulmak için hızlıca Tut'a bas. Rakip sürekli blokluyorsa sen onu tut."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "garden",
            "cols": 2,
            "panels": [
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
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Tut"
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
                    "s": 0.35,
                    "ghost": true
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Fırlatma"
              }
            ]
          },
          "alt": "Oyundan iki resim. Juno bloklayan Ronin'i tutup boyun kilidine alıyor; sonra fırlatıyor ve Ronin takla atarak uçuyor.",
          "caption": "Tutuş bloğu yener: boyun kilidi, sonra fırlatma."
        }
      ]
    },
    {
      "heading": "4. Parry ipuçları",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Son vuruşu öğren.** Seriler yavaş ve büyük bir vuruşla biter (aperkat, dönen tekme). Baştaki hızlı vuruşları blokla, onu savuştur.",
            "**Tahminle oynama.** Erken dokunuş kısa bir bloktur, geç kalırsan vuruşu yersin.",
            "**Metal de savuşturur.** Elinde tava varken tam zamanında savurursan ÇANG! diye vuruşu savuşturursun.",
            "**Atılan şeyler.** Açık bir şemsiye sana atılan her şeyi durdurur."
          ]
        },
        {
          "type": "tip",
          "text": "[Ragdoll Ruckus](/tr/oyunlar/stickman-dovus-oyunu/) oyununda **Koç ipuçları**'nı aç; dövüşteki ipucu ne zaman blok, ne zaman çelme ya da tutuş yapacağını söyler."
        }
      ]
    }
  ],
  "faq": [
    [
      "Dövüş oyunlarında parry ne demek?",
      "Parry, saldırıyı savuran ve saldıranı kısa bir an karşı saldırıya açık bırakan, tam zamanında yapılan bir savunmadır. Bloktan risklidir ama iyi zamanlamayı ödüllendirir."
    ],
    [
      "Blok ile parry arasındaki fark nedir?",
      "Blok vuruştan önce tutulur ve hasarın çoğunu durdurur; parry vuruş anında yapılır, hepsini durdurur ve saldıranı sersemletir."
    ],
    [
      "Her şey savuşturulabilir mi?",
      "Ragdoll Ruckus'ta yumrukları, tekmeleri ve silah vuruşlarını savuşturabilirsin ama tutuşları değil. Alçak saldırılar eğilerek bloklanır ya da savuşturulur."
    ],
    [
      "Parry ile karşı saldırı aynı şey mi?",
      "Tam değil. Parry saldırıyı savurur; karşı saldırı ise rakip açıktayken ardından attığın vuruştur."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-ragdoll-physics",
    "ping-pong-tips"
  ]
};

export default article;
