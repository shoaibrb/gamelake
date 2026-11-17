import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "seesaw-game-tips",
  "slug": "tahterevalli-oyunu-ipuclari",
  "game": "seesaw",
  "title": "Tahterevalli oyunu ipuçları: daha yükseğe fırlatma ve 3 yıldız",
  "seoTitle": "Tahterevalli oyunu ipuçları: 3 yıldız | GameLake",
  "description": "Tahterevalli oyunu nasıl kazanılır: nerede durmalı, ne zaman çakılmalı, partnerini nasıl daha yükseğe fırlatırsın ve 3 yıldız nasıl alınır.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "[Tahterevalli](/tr/oyunlar/tahterevalli/) oyununda partnerin, **senin inişin ne kadar hızlıysa** ve **o ne kadar uçta duruyorsa** o kadar yükseğe uçar. Yani fırlatılacak olan alçak tarafın en ucuna yakın durur, atlayan da yüksek tarafta uca yakın iner ve tahtaya daha sert vurmak için çakılır (havada aşağı basar). Ortadan uzakta bir çakılma, partnerini eksenin yanındaki küçük bir zıplamanın neredeyse iki katı yükseğe gönderir. Sonra rol değiştirin: fırlatılan şimdi fırlatır.",
  "sections": [
    {
      "heading": "Tahterevalli nasıl fırlatır",
      "blocks": [
        {
          "type": "p",
          "text": "Her tahta bir eksen üzerinde döner. Biriniz yüksek uca indiğinde tahta öbür ucuna kadar döner ve yükselen uçta duran havaya fırlar. Yüksekliği iki şey belirler: inişin hızı ve fırlayacak olanın eksene uzaklığı."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "seesaw",
            "panels": [
              {
                "tilt": -1,
                "label": "1",
                "riders": [
                  {
                    "p": 0,
                    "side": "l",
                    "at": 0.85
                  },
                  {
                    "p": 1,
                    "side": "r",
                    "at": 0.85,
                    "air": 0.7
                  }
                ],
                "slam": true
              },
              {
                "tilt": 1,
                "label": "2",
                "riders": [
                  {
                    "p": 1,
                    "side": "r",
                    "at": 0.85
                  },
                  {
                    "p": 0,
                    "side": "l",
                    "at": 0.85,
                    "air": 0.1
                  }
                ],
                "arc": {
                  "side": "l",
                  "h": 1,
                  "to": 0.3
                },
                "fish": [
                  {
                    "x": 0.47,
                    "y": 0.11
                  }
                ]
              }
            ]
          },
          "alt": "Gece bir buz kütlesinin üstünde tahta bir tahterevalliyi gösteren iki resim. İlkinde pembe atkılı penguen soldaki alçak uçta duruyor, mavi atkılı penguen ise sağ ucun çok üstünde ve aşağıyı gösteren altın bir ok var. İkincisinde tahta dönmüş: mavi penguen sağ uçta duruyor, pembe penguen kesikli altın bir yay boyunca bir balığa doğru uçuyor.",
          "caption": "Uçta dur, partnerin yukarıdan çakılsın: tahta döner ve sen balığa uçarsın."
        },
        {
          "type": "table",
          "head": [
            "Ne yaparsın",
            "Ne olur"
          ],
          "rows": [
            [
              "Fırlatılacak olan tam uçta durur",
              "En yüksek fırlatma. Ortaya yakınsa ancak küçük bir zıplama."
            ],
            [
              "Atlayan yüksek uçta uzağa iner",
              "Tahta tamamen ve hızla döner."
            ],
            [
              "Atlayan çakılır (havada aşağı)",
              "Çok daha hızlı bir iniş, yani çok daha yüksek bir fırlatma."
            ],
            [
              "Üstünde kimse olmayan tahta",
              "Yavaşça yeniden düzleşir."
            ],
            [
              "Bir uçta bir sandık",
              "O tarafı aşağı bastırır: karşı ağırlık olarak kullan."
            ]
          ]
        }
      ]
    },
    {
      "heading": "Bölüm geçiren yedi ipucu",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Zıplamadan önce konuşun.** Kimin fırlatacağını, kimin uçacağını söyleyin. Hataların çoğu ikinizin aynı anda zıplaması.",
            "**Çakılmadan önce tırman.** Yüksek bir çıkıntıdan ya da bir fırlatmadan sonra yapılan çakılma, küçük bir zıplamadan yapılandan daha sert vurur. Tahtanın yakınındaki en yüksek noktayı kullan.",
            "**Ayaklarınla nişan al.** Durduğun yerden, tahtanın eğimiyle dümdüz yukarı uçarsın. Soldaki bir ödüle ulaşmak için daha solda dur.",
            "**Havada yön ver.** Uçarken hâlâ sağa sola gidebilirsin, yani fırlatmanın aşağı yukarı doğru olması yeter.",
            "**Yukarı çıkarken topla.** Ödüller dokunduğun anda sayılır; iki balığın içinden geçen bir fırlatma, iki ayrı fırlatmadan iyidir.",
            "**Nereye düşeceğine dikkat et.** Denize, dikenlere ya da sıcak bir ocağa düşmek seni başlangıç noktasına götürür ve zaman kaybettirir. Yukarı çıkmadan önce nereye ineceğini planla.",
            "**Rol değiştirin.** İki taraflı bölümlerde bir noktada ikinizin de yukarı çıkması gerekir. Bir fırlatmadan sonra uçan, atlayan olur."
          ]
        },
        {
          "type": "tip",
          "text": "Yeniden başlamak anında (R tuşu), o yüzden önce cesur rotayı deneyin. Yıldızlar süreye göre verilir ve en hızlı rota genelde en büyük çakılmanın olduğu rotadır."
        }
      ]
    },
    {
      "heading": "Üç dünya",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Buz Kütleleri**: yüzen buzların arasında denizin üstünde tahtalar. Kısa boşluklar, kaygan buz ve her hata bir şapırtı. İlk 12 bölüm fırlatmayı ve çakılmayı öğretir.",
            "**Bahar Çayırı**: bir ucu çimene dayanan, kayaların üstünde tahtalar, zıplatan mantarlar, dikenler ve hareket eden platformlar. Fırlatmalar uzar ve onları peş peşe bağlarsın.",
            "**Mutfak Tezgâhı**: kavanozların ve tencerelerin üstünde tahtalar, karşı ağırlık sandıkları ve yanıp sönen ocaklar. En zor dünya: zamanlama her şey."
          ]
        },
        {
          "type": "p",
          "text": "Seviye listesinde her dünya için penguenleri, tavşancıkları ya da tuz ve biberi seç: karakterler yalnızca görünüşü değiştirir, zıplamayı asla. İki kişilik daha fazla oyun için [sevgiliyle oynanacak online oyunlar](/tr/rehberler/sevgiliyle-oynanacak-online-oyunlar/) ve [denge oyunları](/tr/rehberler/denge-oyunlari/)."
        }
      ]
    },
    {
      "heading": "3 yıldız nasıl alınır",
      "blocks": [
        {
          "type": "p",
          "text": "Her bölümün bir hedef süresi var. Ona yakın bitirirseniz üç yıldız, biraz daha yavaş iki yıldız, bitirmek de bir yıldız getirir. Saniye kazanmak için: ilk zıplamadan önce tüm rotayı planlayın, bekleyen partner tahtanın ucunda hazır dursun ve iki küçük zıplamanın işini tek büyük bir çakılma görsün."
        }
      ]
    }
  ],
  "faq": [
    [
      "Tahterevalli oyununda nasıl daha yükseğe fırlatılır?",
      "Alçak tarafın tam ucunda dur ve partnerin yüksek tarafta uca yakın bir **çakılmayla** (havadayken aşağı bas) insin. Eksenden uzakta hızlı bir iniş en yüksek fırlatmayı verir."
    ],
    [
      "Tahterevalli'de nasıl çakılınır?",
      "Havadayken aşağı bas: klavyenin solunda S, sağında aşağı ok, telefonda da aşağı tuşu. Çok daha hızlı dümdüz düşersin."
    ],
    [
      "Tahterevalli tek başına oynanabilir mi?",
      "Hayır, iki kişilik bir oyun: tek klavyede (WASD ve ok tuşları) ya da online, herkes kendi cihazında."
    ],
    [
      "Tahterevalli'de kaç bölüm var?",
      "36; 12'şer bölümlük üç dünyada: Buz Kütleleri, Bahar Çayırı ve Mutfak Tezgâhı."
    ],
    [
      "3 yıldız nasıl alınır?",
      "Bölümün hedef süresinden hızlı bitir. Önce rotayı planla ve birkaç küçük zıplama yerine tek büyük bir çakılma kullan."
    ]
  ],
  "related": [
    "balance-games",
    "online-games-for-couples"
  ]
};

export default article;
