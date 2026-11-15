import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-rooftop-scramble",
  "slug": "rooftop-scramble-nasil-oynanir",
  "game": "rooftop",
  "title": "Rooftop Scramble nasıl oynanır: parkur oyunu kontrolleri ve hareketleri",
  "seoTitle": "Rooftop Scramble nasıl oynanır: kontroller | GameLake",
  "description": "Ücretsiz parkur oyunu Rooftop Scramble nasıl oynanır: şerit değiştir, zıpla, kay, köşelerde dön, boşlukları geç ve güçlendirmeleri kullan. Resimli.",
  "answer": "[Rooftop Scramble](/tr/oyunlar/rooftop-scramble/) oynamak için **şerit değiştirmek üzere sola ya da sağa, zıplamak için yukarı, kaymak için aşağı kaydır** (bilgisayarda ok tuşları ya da WASD). Her çatı bir köşede biter: **köşeye yaklaşırken dönüş yönüne kaydır**. Alçak bariyerlerin ve boşlukların üstünden zıpla, çubukların ve çamaşır iplerinin altından kay, kasaların yanından geç ve güvercin sürüsünün önünde kal. Hâlâ koşan son koşucu kazanır.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Temeller: üç şerit ve arkanda bir sürü",
      "blocks": [
        {
          "type": "p",
          "text": "[Rooftop Scramble](/tr/oyunlar/rooftop-scramble/) hem parkur oyunu hem sonsuz koşu oyunu: 8 koşucuya kadar aynı anda şehrin çatılarında yarışır ve bitiş çizgisi yoktur. Bir güvercin sürüsü yarışın sonundakileri kovalar ve tur ilerledikçe hızlanır; yakaladığı kişi elenir. Hâlâ koşan son koşucu (İkili'de son takım) kazanır."
        },
        {
          "type": "ul",
          "items": [
            "**Üç şerit.** Her çatıda sol, orta ve sağ şerit var. Çoğu engel bir ya da iki şeridi kapatır, yani her zaman bir geçit vardır.",
            "**Köşeler.** Her çatı sola ya da sağa dönen bir köşede biter. Orada dönmezsen duvara çarparsın.",
            "**Altınlar ve kutular.** Altınlarla Görünüm'de kapüşonlu, ayakkabı ve iz alırsın. Sarı kutu sana bir güçlendirme verir."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "low",
                "lane": -1,
                "d": 10
              },
              {
                "k": "block",
                "lane": 1,
                "d": 13
              },
              {
                "k": "high",
                "lane": 0,
                "d": 19
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 24
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 26
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 28
              },
              {
                "k": "box",
                "lane": 0,
                "d": 31
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 4,
                "tone": "you",
                "label": "Sen"
              }
            ],
            "path": [
              [
                0,
                6
              ],
              [
                0,
                36
              ]
            ],
            "tags": [
              {
                "lane": -1,
                "d": 6.5,
                "text": "Bariyerden zıpla"
              },
              {
                "lane": 1,
                "d": 9.5,
                "text": "Kasaların yanından geç"
              },
              {
                "lane": 0,
                "d": 22,
                "text": "Çubuğun altından kay"
              },
              {
                "lane": 0,
                "d": 35,
                "text": "Güçlendirme kutusu"
              }
            ]
          },
          "alt": "Üstten görülen üç şeritli bir çatı: sol şeritte çizgili bir bariyer, sağ şeritte kasalar, orta şeritte bir çubuk, sağda altınlar ve ortada bir güçlendirme kutusu. Koşucun aşağıda, orta şeritte.",
          "caption": "Öndeki çatıyı oku: çizgili bariyerin üstünden zıpla, kasaların yanından geç, sarı çubuğun altından kay."
        }
      ]
    },
    {
      "heading": "2. Kontroller: zıpla, kay ya da şerit değiştir",
      "blocks": [
        {
          "type": "p",
          "text": "Telefonda kaydırarak oynarsın: sola ve sağa şerit değiştirir, yukarı zıplar, aşağı kaydırır (havadaysan seni hızla indirir). Bilgisayarda hareket için ← → ya da A D, zıplamak için ↑, W ya da Boşluk, kaymak için ↓, S ya da Shift kullan. Her engel bu hareketlerden birini ister:"
        },
        {
          "type": "table",
          "head": [
            "Çatıda ne var",
            "Ne yapmalı"
          ],
          "rows": [
            [
              "Çizgili bariyer (alçak)",
              "Zıpla"
            ],
            [
              "Sarı çubuk, çamaşır ipi ya da dönen tabela",
              "Altından kay"
            ],
            [
              "Kasalar, klima üniteleri ya da varil yığını",
              "Şerit değiştir (normal zıplama yetmez; sadece Çift Zıplama aşar)"
            ],
            [
              "Yuvarlanan varil ya da dönen türbin kolu",
              "Zıpla ya da başka şeride geç"
            ],
            [
              "Çatılar arası boşluk",
              "Zıpla ya da tahtayı veya teleferiği kullan (aşağıda)"
            ],
            [
              "Çatı kapağı ya da buhar çıkışı",
              "Üstünden zıpla (buhar belli aralıklarla çıkar, arayı da bekleyebilirsin)"
            ],
            [
              "Cam çatı penceresi",
              "Üstünden kayarak hızlan; koşarsan kayıp düşersin"
            ]
          ]
        },
        {
          "type": "tip",
          "text": "Zıplamaya biraz erken mi bastın? Oyun basışı bir anlığına tutar ve yere iner inmez zıplatır; yani art arda bariyerlerde iki hızlı dokunuş işe yarar."
        }
      ]
    },
    {
      "heading": "3. Köşelerde dönmek",
      "blocks": [
        {
          "type": "p",
          "text": "Her çatı kare bir köşede biter ve sonraki çatı sola ya da sağa gider. Köşeye yaklaşırken dönüş yönüne kaydır (ya da bas). Dönüş sayıldığında ekrandaki ok yeşile döner ve ✓ işareti çıkar. Tam köşede kaydırırsan hemen dönersin; daha önce kaydırırsan dönüş köşeyi bekler. Köşeden girdiğin şeritten çıkarsın: sol solda, orta ortada, sağ sağda kalır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 30,
            "turn": "R",
            "window": 18,
            "runners": [
              {
                "lane": -1,
                "d": 5,
                "tone": "you",
                "label": "Sen"
              }
            ],
            "path": [
              [
                -1,
                7
              ],
              [
                -1,
                35.900000000000006
              ],
              [
                2.7,
                35.900000000000006
              ]
            ],
            "tags": [
              {
                "lane": 0,
                "d": 21,
                "text": "Burada sağa kaydır"
              },
              {
                "lane": 0,
                "d": 9,
                "text": "Hâlâ şerit değiştirebilirsin"
              }
            ]
          },
          "alt": "Sağa dönen bir köşeyle biten bir çatı. Köşeden önceki son 18 metre gölgeli. Koşucun sol şeritte; kesikli bir çizgi köşeye kadar çıkıp sağa dönüyor ve sonraki çatının sol şeridinde devam ediyor.",
          "caption": "Gölgeli bölgenin herhangi bir yerinde dönüş yönüne kaydır. Köşede şeridini korursun."
        },
        {
          "type": "ul",
          "items": [
            "**Yaklaşırken hâlâ şerit değiştirebilirsin.** Dönüş yönüne kaydırmak seni o tarafa bir şerit kaydırır ve dönüş olarak da sayılır. Dönüş tarafındaki şeritte sadece dönüş olarak sayılır.",
            "**Kaçırdın mı?** Köşenin sonundaki duvara çarpar, düşer ve doğru yöne bakarak kalkarsın; ama zaman kaybedersin ve sürü yaklaşır."
          ]
        }
      ]
    },
    {
      "heading": "4. Boşluklar, tahtalar, teleferikler ve borular",
      "blocks": [
        {
          "type": "p",
          "text": "Çatıları zıplaman gereken boşluklar ayırır. Bazı boşluklarda bir şeritte **tahta** vardır: zıplamadan üstünden koş. Geniş boşlukların iki dış şeridinde **teleferik** vardır: dış şeritlerden birine gir, hızla karşıya geç; ortada tel yoktur, düşersin. Karşıdaki çatı daha yüksekse duvara koş; yağmur borusuna tutunup tırmanırsın. Boşluğa düşersen hemen arkasından, daha yavaş geri çıkarsın."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "gap",
                "d": 13,
                "len": 5
              },
              {
                "k": "plank",
                "lane": 1,
                "d": 13,
                "len": 5
              },
              {
                "k": "gap",
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": -1,
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": 1,
                "d": 30,
                "len": 6
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "jump": true
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 5,
                "text": "Boşluktan zıpla"
              },
              {
                "lane": 1,
                "d": 20,
                "text": "Tahta: sadece koş"
              },
              {
                "lane": 0,
                "d": 37,
                "text": "Teleferik dış şeritlerde"
              }
            ]
          },
          "alt": "Bir çatıda iki boşluk. İlkinin sağ şeridinde bir tahta var ve koşucun ortadan zıplıyor. Daha geniş olan ikincinin sol ve sağ şeritlerinde teleferik var.",
          "caption": "Boşlukların üstünden zıpla ya da tahtayı kullan. Geniş olanlarda teleferik için bir dış şerit seç."
        }
      ]
    },
    {
      "heading": "5. Güçlendirmeler, itişler ve arkadaşlarla oynamak",
      "blocks": [
        {
          "type": "p",
          "text": "Bir güçlendirme almak için sarı kutunun içinden koş. Kullanmak için E'ye bas (ya da düğmesine dokun), başkasına vermek için R'ye bas."
        },
        {
          "type": "ul",
          "items": [
            "**Hız Takviyesi, Baloncuk Kalkanı, Çift Zıplama:** ani hız, senin yerine bir darbe alan kalkan ve başkalarının aşamadığını aşan havada ikinci zıplama.",
            "**Yapışkan Bomba, Buz Pisti:** arkandan geleni düşürmek için bırakılır.",
            "**Ekmek Torbası, Su Balonu:** öndeki birine atılır. Kırmızı halka nereye düşeceğini gösterir, hedef de şerit değiştirebilir.",
            "**İt (Q):** yanındaki ya da hemen önündeki koşucunun dengesini bozar. O da zamanında Q'ya basarsa karşılık verir ve düşen sen olursun."
          ]
        },
        {
          "type": "p",
          "text": "Arkadaşlarla yarışmak için **Arkadaşlarla oyna**'ya dokun ve daveti paylaş. Herkes bir yere dokunur (İkili'de yan yana yerler bir takımdır) ve kurucu yarışı başlatır; boş yerlerde Hops koşar. Hazır mısın? [Rooftop Scramble oyna](/tr/oyunlar/rooftop-scramble/) ya da kazanmaya başlamak için [parkur yarışı ipuçlarını](/tr/rehberler/parkur-yarisi-ipuclari/) oku."
        }
      ]
    }
  ],
  "faq": [
    [
      "Rooftop Scramble'da nasıl dönülür?",
      "Köşeye yaklaşırken dönüş yönüne kaydır (ya da ok tuşuna bas). Dönüş sayıldığında ok yeşile döner ve girdiğin şeritten çıkarsın."
    ],
    [
      "Kasaların ve varillerin üstünden nasıl geçilir?",
      "Üstlerinden zıplanmaz: normal zıplama yetmez. Şerit değiştir ya da ikinci zıplaması yeterince yükseğe çıkan Çift Zıplama güçlendirmesini kullan."
    ],
    [
      "Boşluğa düşersen ne olur?",
      "Boşluğun hemen arkasından geri çıkarsın ama zaman kaybedersin ve güvercin sürüsü yaklaşır. Baloncuk Kalkanı'n varsa seker, dışarı çıkarsın."
    ],
    [
      "Rooftop Scramble klavyeyle oynanır mı?",
      "Evet. Hareket ve dönüş için ← → ya da A D, zıplamak için ↑, W ya da Boşluk, kaymak için ↓, S ya da Shift, itmek için Q, güçlendirme kullanmak için E, vermek için R."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "dinosaur-game-high-score-tips",
    "how-to-drift"
  ]
};

export default article;
