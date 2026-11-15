import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "ragdoll-fight-tips",
  "slug": "ragdoll-dovus-ipuclari",
  "game": "stickragdoll",
  "title": "Ragdoll dövüş ipuçları: stickman dövüşleri nasıl kazanılır",
  "seoTitle": "Ragdoll dövüş ipuçları: stickman dövüşü | GameLake",
  "description": "Ragdoll dövüşleri nasıl kazanılır: blokla ve savuştur, sürekli bloklayanı tut, yumrukları fırlatmaya bağla, silahları kullan, Özel'i sakla.",
  "answer": "Bir ragdoll dövüşünü kazanmak için **önce blokla, sonra karşılık ver**: blok için geri bas, vuruş geldiği an geriye dokunup savuştur ve cezalandır. **Sürekli bloklayanı tut**, yumrukları fırlatmaya bağlayıp havada vurmaya devam et ve **Özel hareketini bir açık için sakla**. [Ragdoll Ruckus](/tr/oyunlar/stickman-dovus-oyunu/) oyununda 2 raunt alan dövüşü kazanır.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Ragdoll dövüşü nasıl kazanılır",
      "blocks": [
        {
          "type": "p",
          "text": "[Ragdoll Ruckus](/tr/oyunlar/stickman-dovus-oyunu/) oyununda her dövüş 3 rauntluk: rakibi nakavt ederek ya da 60 saniye bittiğinde daha çok canla raundu alırsın. Üç gösterge önemli:"
        },
        {
          "type": "ul",
          "items": [
            "**Can.** Her temiz vuruş biraz götürür; bloklanan vuruşlar neredeyse hiç.",
            "**Chi.** Vurdukça ve yedikçe dolar. Parlayınca Özel hareket hazır (Samon'un atıştırması iki bar ister).",
            "**Rauntlar.** İki raunt dövüşü kazandırır; sonlara doğru çok öndeysen avantajını koru: blokla ve süreyi bekle."
          ]
        }
      ]
    },
    {
      "heading": "2. Kombolar: yumruk, fırlatma, havada vuruş",
      "blocks": [
        {
          "type": "p",
          "text": "Arka arkaya Yumruk: kısa, kısa, düz ve aperkat; aperkat rakibi havaya kaldırır. Tekme her seriyi duvardan sektiren dönen bir tekmeyle bitirir. Fırlat rakibi yukarı yollar, peşinden zıplayıp havada vurmaya devam edersin."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "street",
            "cols": 3,
            "panels": [
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.25,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Yumruk ×4"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Fırlat"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  },
                  {
                    "a": [
                      "up"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.12
                  }
                ],
                "words": true,
                "tag": "3",
                "label": "Peşinden zıpla"
              }
            ]
          },
          "alt": "Oyundan üç resim. 1: Script arka arkaya dört yumruk atıyor, soluk izler her adımı gösteriyor, Trickster geri sendeliyor. 2: Script'in fırlatması Trickster'ı havaya uçuruyor. 3: Script havada bir daha vurmak için peşinden zıplıyor.",
          "caption": "Temel bir kombo: yumruk, yumruk, yumruk, fırlat, sonra peşinden zıplayıp vurmaya devam et."
        },
        {
          "type": "ul",
          "items": [
            "**Kısa yumrukla başla.** En hızlı vuruş bu; Yumruk'a bastıkça seri kendiliğinden sürer.",
            "**Duvar yakınında Tekme'yle bitir.** Dönen tekme rakibi duvardan sektirip sana geri yollar.",
            "**Rakip yakın ve sersemken fırlat.** Havada bloklayamaz, her vuruş girer."
          ]
        }
      ]
    },
    {
      "heading": "3. Blok, savuşturma ve alçak blok",
      "blocks": [
        {
          "type": "p",
          "text": "Blok için geri bas (rakipten uzağa). Vuruş geldiği an geriye dokunursan onu **savuşturursun** (parry): rakip sersemler ve açık kalır. Alçak tekmeleri bloklamak için eğil ve geri bas; ayaktayken onları durduramazsın."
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
          "type": "tip",
          "text": "Çoğu seri gelişi belli olan büyük ve yavaş bir vuruşla biter. İlk vuruşları blokla, sonuncuyu savuştur ve rakip sersemken karşılık ver."
        }
      ]
    },
    {
      "heading": "4. Çok bloklayanı tut",
      "blocks": [
        {
          "type": "p",
          "text": "Tutuş bloğu deler. Yaklaş ve Tut'a bas: boyun kilidi yapar, diz atar ve baktığın yöne fırlatırsın. Yakalanırsan kurtulmak için hızlıca Tut'a bas. Ama tutuş yavaş başlar; saldıran birine karşı deneme."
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
      "heading": "5. Silahları kullan",
      "blocks": [
        {
          "type": "p",
          "text": "Silahlar açıksa arada bir sahneye silah düşer. Üstüne gel ve almak için Tut'a, savurmak için Yumruk ya da Tekme'ye, fırlatmak için yine Tut'a bas. Her biri birkaç vuruşta kırılır; bitmek üzereyken fırlat."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Ronin",
                "b": "Script",
                "gap": 130,
                "weapon": "bat",
                "steps": [
                  {
                    "a": [
                      "kick"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  }
                ],
                "words": true,
                "label": "Sopa"
              },
              {
                "a": "Script",
                "b": "Volt",
                "gap": 130,
                "weapon": "pan",
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Tava"
              }
            ]
          },
          "alt": "Kanlı Ay Kapısı sahnesinde oyundan iki resim. Ronin beyzbol sopasıyla Script'e vuruyor; Script Volt'a tavayla vuruyor ve BONK! yazısı çıkıyor.",
          "caption": "Silahlar yumruktan sert vurur ama yıpranır."
        },
        {
          "type": "table",
          "head": [
            "Silah",
            "Ne işe yarar"
          ],
          "rows": [
            [
              "Beyzbol sopası",
              "Tekme'yle savurunca rakibi duvardan sektiren bir home run"
            ],
            [
              "Tava",
              "Rakibin başını döndürür; metal tava vuruşları savuşturabilir de"
            ],
            [
              "Nunçaku",
              "Çok hızlı, küçük vuruşlar"
            ],
            [
              "Lastik tavuk",
              "Neredeyse acıtmaz ama rakibi uçurur"
            ],
            [
              "Katlanır sandalye",
              "Tek büyük vuruş, sonra kırılır"
            ],
            [
              "Muz",
              "Savurunca kabuğu rakibin önüne bırakırsın, kayar (Samon yer)"
            ],
            [
              "Trafik konisi",
              "Bonk, bazen kafasına geçer (Arka Sokak)"
            ],
            [
              "Şemsiye",
              "Açınca atılanları durdurur ve süzülerek inersin (Arka Sokak)"
            ],
            [
              "Tırmık",
              "Uzun menzil; yerdekine basan darbeyi yer (Çay Evi)"
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Dövüşçünün Özel hareketini öğren",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Dövüşçü",
            "Özel",
            "Nasıl kullanılır"
          ],
          "rows": [
            [
              "Script",
              "Lag Patlaması",
              "Donar, ışınlanır, kesik geç gelir: yakındayken kullan"
            ],
            [
              "Trickster",
              "Şapka Numarası",
              "Şapka rakibi küçültür, küçülen saldıramaz"
            ],
            [
              "Syla",
              "İç Huzur",
              "Syla'yı iyileştirir, diğerini oturtur"
            ],
            [
              "Samon",
              "Atıştırma Molası",
              "Yerken iyileşir; yerken ona vurana çift hasarlı göbek darbesi"
            ],
            [
              "Kuro",
              "Kaybolma Numarası",
              "Uzun ve saçma bir sihir kombosu"
            ],
            [
              "Volt",
              "Gök Gürültüsü Çağrısı",
              "Durduğun yere üç yıldırım düşer: hareket et"
            ],
            [
              "Ronin",
              "Gök Gürültüsü Avucu",
              "Tek büyük avuç darbesi"
            ],
            [
              "Juno",
              "Yükselen Diş",
              "Hızlı, yükselen bir aperkat"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Koç ipuçları** açıkken çalış: dövüşteki ipucu ne zaman blok, çelme, tutuş ya da Özel yapacağını söyler. Sonra [Ragdoll Ruckus oyna](/tr/oyunlar/stickman-dovus-oyunu/): Kolay, Orta ya da Zor'da veya bir arkadaşınla çevrimiçi."
        }
      ]
    }
  ],
  "faq": [
    [
      "Ragdoll dövüş oyunlarında nasıl kazanılır?",
      "Önce blokla, rakip ıskaladığında ya da durduğunda karşılık ver. Bloklayanı tut, yumrukları fırlatmaya bağla ve Özel'i net bir açık için sakla. Ragdoll Ruckus'ta 2 raunt alan kazanır."
    ],
    [
      "Ragdoll Ruckus'ta kombo nasıl yapılır?",
      "Aperkatla biten dört vuruşluk seri için Yumruk'a art arda bas, rakibi duvardan sektirmek için seriyi Tekme'yle bitir ya da Fırlat'ı kullanıp peşinden zıplayarak havada vur."
    ],
    [
      "Trickster'ın şapkası çarpınca neden saldıramıyorum?",
      "Şapka Numarası seni birkaç saniye küçültür ve küçülen dövüşçü saldıramayacak kadar korkar. Normal boyuna dönene kadar kaç ve blokla."
    ],
    [
      "Savuşturma nasıl yapılır?",
      "Vuruş geldiği an geriye (rakipten uzağa) dokun. Geri basılı tutmak bloklar; tam zamanında dokunuş savuşturur ve rakibi sersemletir."
    ],
    [
      "Ragdoll dövüşlerini arkadaşımla oynayabilir miyim?",
      "Evet. Ragdoll Ruckus'ta Çevrimiçi'yi, sonra Arkadaşınla oyna'yı seçip bağlantıyı gönder ya da arayan biriyle dövüşmek için Hızlı eşleşme'yi seç."
    ]
  ],
  "related": [
    "what-is-a-parry",
    "what-is-ragdoll-physics",
    "air-hockey-tips"
  ]
};

export default article;
