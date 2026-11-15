import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "endless-runner-games",
  "slug": "sonsuz-kosu-oyunlari",
  "game": "rooftop",
  "title": "Sonsuz koşu oyunları: nedir ve ücretsiz nerede oynanır",
  "seoTitle": "Sonsuz koşu oyunları: nedir, nerede oynanır | GameLake",
  "description": "Sonsuz koşu (endless runner) oyunu nedir, tür nereden geldi, çeşitleri neler ve tarayıcıda tek başına ya da arkadaşlarla ücretsiz oynanacak oyunlar.",
  "answer": "**Sonsuz koşu** (endless runner) oyununda karakterin kendi kendine ileri koşar ve hiçbir bitiş çizgisine varmaz: sen sadece önüne çıkandan kaçmak için yön değiştirir, zıplar ve kayarsın; koşu çarpana ya da yakalanana kadar sürer. GameLake'te iki tanesini tarayıcıda ücretsiz oynayabilirsin: 8 oyuncuya kadar üç şeritli bir parkur yarışı olan [Rooftop Scramble](/tr/oyunlar/rooftop-scramble/) ve tek tuşla zıplayıp eğildiğin [Dinozor Oyunu](/tr/oyunlar/dinozor-oyunu/).",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Sonsuz koşu oyunu nedir?",
      "blocks": [
        {
          "type": "p",
          "text": "Sonsuz koşu oyununda koşmayı oyun senin yerine yapar. Yol gelmeye devam eder, genellikle giderek hızlanır; senin işin tepki vermektir: şerit değiştirmek, zıplamak, eğilmek ya da her engelin altından kaymak. Son bölüm ya da bitiş çizgisi yoktur. Koşu çarptığında, düştüğünde ya da yakalandığında biter; puanın ne kadar uzağa gittiğindir. Bu yüzden bu oyunlar çabuk öğrenilir, tek başparmakla oynanır ve bırakmak çok zordur. [Rooftop Scramble](/tr/oyunlar/rooftop-scramble/)'da fark şu: başka insanlarla yarışırsın ve hâlâ koşan son kişi kazanır."
        },
        {
          "type": "ul",
          "items": [
            "**Otomatik koşu:** ilerlemek için hiçbir şeye basmazsın; sadece tepki verirsin.",
            "**Bitiş yok:** yol, çarpana ya da yakalanana kadar devam eder.",
            "**Kısa koşular:** bir koşu saniyeler ya da dakikalar sürer, bu yüzden hep bir tane daha oynamak istersin.",
            "**Hızlanma:** çoğu oyun ne kadar dayanırsan o kadar hızlanır."
          ]
        }
      ]
    },
    {
      "heading": "2. İki ana tür",
      "blocks": [
        {
          "type": "p",
          "text": "Sonsuz koşu oyunlarının iki ana biçimi vardır. **Yandan kayan** oyunlar seni yandan gösterir ve sadece doğru anda zıplamanı ya da eğilmeni ister. **Şeritli** oyunlar seni arkadan, üç şeritli bir yolda gösterir: şerit değiştirmek için sola ve sağa, zıplamak için yukarı, kaymak için aşağı kaydırırsın; yol da köşelerde döner. Yandan kayanlar zamanlamayı, şeritliler yolu okumayı sınar."
        },
        {
          "type": "diagrams",
          "items": [
            {
              "diagram": {
                "kind": "rooftop",
                "len": 30,
                "things": [
                  {
                    "k": "low",
                    "lane": -1,
                    "d": 12
                  },
                  {
                    "k": "high",
                    "lane": 0,
                    "d": 18
                  },
                  {
                    "k": "block",
                    "lane": 1,
                    "d": 14
                  }
                ],
                "runners": [
                  {
                    "lane": 0,
                    "d": 4,
                    "tone": "you"
                  }
                ],
                "path": [
                  [
                    0,
                    6
                  ],
                  [
                    0,
                    26
                  ]
                ],
                "maxWidth": 300
              },
              "alt": "Üstten görülen şeritli bir koşu oyunu: çizgili bir bariyer, bir çubuk ve kasalar olan üç şerit; koşucu orta şeritte.",
              "caption": "Şeritli koşu (Rooftop Scramble): şeridini seç, sonra zıpla ya da kay."
            },
            {
              "diagram": {
                "kind": "dinorun",
                "window": [
                  20,
                  330
                ],
                "obstacles": [
                  {
                    "kind": "reed",
                    "x": 120,
                    "n": 2,
                    "ring": "lime"
                  }
                ],
                "jumps": [
                  {
                    "x": 40,
                    "v": 5.6
                  }
                ],
                "ghosts": [
                  {
                    "x": 40,
                    "h": 0,
                    "pose": "run"
                  },
                  {
                    "x": 90,
                    "h": 67
                  },
                  {
                    "x": 186,
                    "h": 62
                  }
                ],
                "dino": {
                  "x": 135,
                  "h": 87,
                  "pose": "air"
                }
              },
              "alt": "Yandan kayan bir koşu oyunu: dinozorun iki sazın üstünden zıplama yayı, yay boyunca soluk kopyalarıyla.",
              "caption": "Yandan kayan (Dinozor Oyunu): bir zıplamayı ya da eğilmeyi tam zamanında yap."
            }
          ]
        }
      ]
    },
    {
      "heading": "3. Türün kısa tarihi",
      "blocks": [
        {
          "type": "p",
          "text": "Ekranın kendi kendine kaydığı koşu oyunları 80'lerin atari salonlarına dayanır, ama modern sonsuz koşu 2009'da şekillendi: tarayıcı oyunu Canabalt, tek tuşla yalnız bir koşucuyu çöken bir şehrin çatılarında zıplattı. Telefonlar türü dev hâline getirdi: Temple Run (2011) kamerayı koşucunun arkasına koydu, kaydırmaları ve köşeleri ekledi; Subway Surfers (2012) ise üç şeritli yolu standart yaptı. Tarayıcı oyunları yandan kayan türü de yaşattı; internet kesilince çıkan dinozor muhtemelen en çok oynanan koşu oyunudur."
        },
        {
          "type": "ul",
          "items": [
            "**Rooftop Scramble** çatılara geri döner: üç şerit, köşe dönüşleri ve bir güvercin sürüsünün önünde aynı anda koşan 8 koşucuya kadar. [Burada oyna](/tr/oyunlar/rooftop-scramble/).",
            "**Dinozor Oyunu** tek tuşlu klasik yandan kayan oyundur: engellerin üstünden zıpla, uçanlara karşı eğil ve en iyi mesafeni geç. [Burada oyna](/tr/oyunlar/dinozor-oyunu/)."
          ]
        }
      ]
    },
    {
      "heading": "4. Her sonsuz koşu oyununda işe yarayan ipuçları",
      "blocks": [
        {
          "type": "p",
          "text": "Aynı alışkanlıklar her oyunda daha uzun dayanmanı sağlar:"
        },
        {
          "type": "ul",
          "items": [
            "**Koşucuna değil, ileriye bak.** Bu engeli geçerken bir sonrakine ne yapacağına karar ver.",
            "**Erken hareket et.** Şerit değiştirmek ya da zıplamak için biraz erken davranmak, biraz geç kalmaktan neredeyse her zaman daha güvenlidir.",
            "**Her altının peşinden koşma.** Tehlikeli bir şeritteki altın, koşuya değmez.",
            "**Mümkünse ortada kal.** Orta şeritten iki yana da kaçabilirsin.",
            "**Güçlendirmeleri zor anlara sakla.** Bir kalkan, ilk kolay engelde değil, sonraki zor bölümde daha değerlidir."
          ]
        },
        {
          "type": "tip",
          "text": "Rooftop Scramble'da önde olman gerekmez: sürü sadece sonuncuyu alır, yani tek bir koşucunun önünde kalmak seni yarışta tutar."
        }
      ]
    },
    {
      "heading": "5. Ücretsiz oynanacak başka sonsuz oyunlar",
      "blocks": [
        {
          "type": "p",
          "text": "Hata yapana kadar süren oyunları seviyorsan, her elmanın seni uzattığı [Yılan Oyunu](/tr/oyunlar/yilan-oyunu/)'nu ya da [Blok Kırma](/tr/oyunlar/blok-kirma-oyunu/) ve [Balon Patlatma](/tr/oyunlar/balon-patlatma/) oyunlarının sonsuz üretilen bölümlerini dene. Hepsi telefonda ya da bilgisayarda, indirme olmadan tarayıcıda ücretsiz oynanır."
        }
      ]
    }
  ],
  "faq": [
    [
      "Sonsuz koşu oyunu nedir?",
      "Karakterinin kendi kendine ileri koştuğu ve yolun hiç bitmediği bir oyun. Engellerden kaçmak için yön değiştirir, zıplar ya da kayarsın; koşu çarpana ya da yakalanana kadar sürer."
    ],
    [
      "İlk sonsuz koşu oyunu hangisiydi?",
      "Kayan ekranlı koşu oyunları 80'lerin atari salonlarına dayanır, ama modern sonsuz koşuyu başlatan oyun olarak genellikle Canabalt (2009) gösterilir."
    ],
    [
      "Sonsuz koşu oyunları tarayıcıda oynanır mı?",
      "Evet. GameLake'te Rooftop Scramble ve Dinozor Oyunu'nu telefonda ya da bilgisayarda, indirme ve hesap olmadan tarayıcıda ücretsiz oynayabilirsin."
    ],
    [
      "Çok oyunculu sonsuz koşu oyunu var mı?",
      "Evet. Rooftop Scramble, çevrimiçi 8 kişiye kadar bir sonsuz koşu yarışıdır: herkes aynı anda koşar ve güvercin sürüsünün önünde kalan son kişi kazanır."
    ]
  ],
  "related": [
    "how-to-play-rooftop-scramble",
    "dinosaur-game-high-score-tips",
    "how-to-play-dinosaur-game"
  ]
};

export default article;
