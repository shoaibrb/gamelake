import type { TranslatedArticle } from "../types";

/** Tek bir sütunu açık bir duvar: topu blokların üstüne çıkarmak için klasik fırsat. */
const gap = [
  "............",
  "aaaaaaaaa.aa",
  "bbbbbbbbb.bb",
  "ccccccccc.cc",
  "ddddddddd.dd",
  "eeeeeeeee.ee",
];

const article: TranslatedArticle = {
  source: "brick-breaker-tips",
  slug: "blok-kirma-oyunu-taktikleri",
  game: "brickbreaker",
  title: "Blok Kırma Taktikleri: Nişan Al, Bölümleri Hızlı Bitir",
  seoTitle: "Blok Kırma Oyunu Taktikleri: Nişan ve Kombo | GameLake",
  description:
    "İşe yarayan blok kırma taktikleri: raketin uçlarıyla nişan al, blokların üstüne geç, kombo kur, TNT'yi ve güçlendirmeleri iyi kullan, boss'ları yen.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Blok Kırma'da iyi olmak için **raketle nişan al**: orta topu dik yukarı, uçlar ise sert bir açıyla yana gönderir. Bunu kullanarak **bir boşluk aç ve topu blokların üstüne çıkar**; orada top birçok bloğu kendi kendine kırar ve büyük bir kombo kurar. Gözünü kapsüllerde değil topta tut, kötü kapsüllerden kaç ve uçlardan yapılan dik atışları son bloklara sakla.",
  sections: [
    {
      heading: "1. Şansla değil, raketle nişan al",
      blocks: [
        {
          type: "p",
          text: "Her blok kırma oyunu topu raketle yönlendirmene izin verir. GameLake'te topun ahşap tepsiye düştüğü nokta yeni yönünü belirler: orta onu neredeyse dik yukarı gönderir, yarı yol hafif bir eğim verir, en uç ise en dik açıyı verir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "Üzerinden beş ok çıkan raket: ortadan dik yukarı, yarı yoldan biraz eğik ve iki uçtan çok eğik.",
          caption:
            "Raketin ortası topu dik yukarı, uçları yana gönderir.",
        },
        {
          type: "p",
          text: "Yani topun sola gitmesini istiyorsan onu raketin **sol** kısmıyla, sağa gitmesini istiyorsan **sağ** kısmıyla karşıla. Son saniyede kovalamak yerine biraz erken kıpırda ve topun istediğin yere düşmesine izin ver; son saniye kovalamaları neredeyse hep ortadan bir vuruşla biter. Telefonda bütün sahayı görmek için başparmağını tahtanın altındaki şeritte kaydır.",
        },
        {
          type: "tip",
          text: "Gözünde canlandırmak zor mu? **Öğret**'i aç, Hops senin için göstersin: topun nereye ineceğini, raketi nereye koyacağını ve topun hangi bloğa çarpacağını.",
        },
      ],
    },
    {
      heading: "2. Tünel aç ve topu blokların üstüne çıkar",
      blocks: [
        {
          type: "p",
          text: "Bir bölümde olabilecek en iyi şey, topun duvarın **arkasına** geçmesidir. Orada tavan ile blokların arkası arasında seker ve sana geri dönmeden blokları birbiri ardına kırar. En büyük kombolar da böyle kurulur.",
        },
        {
          type: "p",
          text: "Oraya ulaşmak için bir sütun seç (nişan almanın kolay olduğu bir yan duvarın yakınında olsun) ve sonuna kadar açılana dek vur. Sonra raketin ucundan dik bir atışla topu o tünelden yukarı gönder. Bölümde duvarlar varsa aralarındaki boşluklara bak: onlar hazır tünellerdir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: gap,
            paddle: 200,
            shot: { u: 0.4, seconds: 4 },
            maxWidth: 340,
          },
          alt: "Sağ tarafa yakın tek bir açık sütunu olan beş blok sırası. Noktalı bir çizgi raketten çıkıp sağ duvardan seker, açık sütundan geçer ve üstte zikzak çizer; kırdığı üst sıra bloklar soluk görünür.",
          caption:
            "Açık sütundan tek bir atış ve top duvarın arkasını kıra kıra ilerler (soluk bloklar kırılmış olanlardır).",
        },
      ],
    },
    {
      heading: "3. Büyük puanlar için kombo kur",
      blocks: [
        {
          type: "p",
          text: "Top rakete değmeden blok kırmaya devam ettikçe puanlar katlanır: 4. bloktan itibaren ×2, 7.'den itibaren ×3, ve çarpan ×5'e kadar artmaya devam eder. Yukarıdaki gibi bir tünel atışı, aynı blokları tek tek kırmaktan çok daha değerlidir; daha çok puan da daha çok yıldız demektir.",
        },
        {
          type: "ul",
          items: [
            "**TNT** kombo için bir hediyedir: tek patlama çevresindeki blokları kırar, yakında başka TNT varsa bütün zincir patlar. TNT'yi sert çelik ya da kristal blokların yanındayken vur.",
            "**Üç top** bir kombo makinesidir. Kombo yükselirken birkaç top birden blok kırar; kombo ancak bir top rakete değince sıfırlanır.",
            "**Ateş topu** blokların içinden geçer, bu yüzden kalın bir duvara atılan bir ateş topu tek seferde koca bir sırayı kırabilir.",
          ],
        },
      ],
    },
    {
      heading: "4. Güçlendirmeleri kullan ama peşlerinden koşma",
      blocks: [
        {
          type: "p",
          text: "Bir can kaybetmek, herhangi bir güçlendirmenin kazandırdığından fazlasına mal olur. Kural basit: **önce top**. Düşen bir kapsülün peşine ancak top yukarıdayken ve senden uzaklaşırken git. İki kötü kapsülü de öğren, **Küçültme** ve **Hızlı top**: onları düşmeye bırak.",
        },
        {
          type: "table",
          head: ["Güçlendirme", "En iyi kullanım"],
          rows: [
            [
              "Geniş raket",
              "Rahatla ve uçlardan dik atışlar dene; geniş raket geç kalan karşılamaları affeder.",
            ],
            [
              "Üç top",
              "Fazladan topları bir tünele ya da sert bloklara yönelt; üçünü birden kurtarmaya çalışma.",
            ],
            [
              "Yavaş top",
              "Dikkatli ve hassas karşılamalar gereken son bloklar için birebir.",
            ],
            [
              "Yapışkan raket",
              "Yakala, istediğin yere kay, sonra dokunarak topu tam nişan aldığın yere gönder.",
            ],
            [
              "Lazer",
              "Raketi bir çelik ya da kristal sütunun altına park et, lazerler onu yavaş yavaş eritsin.",
            ],
            [
              "Ateş topu",
              "Duvarın en kalın yerine ya da doğrudan boss'a gönder.",
            ],
            [
              "Kalkan",
              "Bir top için güvenlik ağı: riskli bir dik atış denemenin tam zamanı.",
            ],
            [
              "Mıknatıs",
              "Kapsüller sana gelir, gözün topta kalır. Dikkat: kötüleri de çeker.",
            ],
          ],
        },
        {
          type: "p",
          text: "Altın bloklar her zaman bir güçlendirme düşürür, o yüzden onları erken kır: güç ne kadar erken gelirse bölümün o kadar büyük kısmında işine yarar. \"Altınları topla\" bölümlerinde ise hedefin ta kendisidirler.",
        },
      ],
    },
    {
      heading: "5. Son blokları hızla bitir",
      blocks: [
        {
          type: "p",
          text: "Bir bölümün zamanının çoğu son iki üç bloğa gider. İki alışkanlık işe yarar:",
        },
        {
          type: "ol",
          items: [
            "**Bloğun nerede olduğuna bak, sonra ona nişan al.** Yan duvarın yanındaki bir bloğu vurmanın en kolay yolu, raketin öbür ucundan dik bir atışla yolda duvardan sektirmektir. Hareketli bloklar sağa sola kayar: oldukları yere değil, gidecekleri yere at.",
            "**Iskalamaya devam ediyorsan açıyı değiştir.** Top hep aynı yoldan inip çıkıyorsa onu raketin başka bir yeriyle karşıla.",
          ],
        },
        {
          type: "p",
          text: "Bölümün hedefine de bak. \"Kedi yavrularını kurtar\" bölümünde yalnızca sepetleri (her biri 2 vuruş) kırman yeter, \"bir puana ulaş\" bölümünde ise puan tamamlanınca son bloğu dert etmene gerek kalmaz.",
        },
      ],
    },
    {
      heading: "6. Hızlandığında sakin kal",
      blocks: [
        {
          type: "p",
          text: "İleri bölümlerde daha çok sıra, daha sert bloklar ve biraz daha hızlı bir top var; Hızlı top kapsülü onu daha da hızlandırır. Top yukarıdayken raketi ortaya yakın tut, böylece topun ineceği yerden hiçbir zaman yarım ekrandan fazla uzakta olmazsın. Tam ekran tahtayı büyütür, bu da telefonda çok işe yarar.",
        },
        {
          type: "p",
          text: "Her 10. bölümde bir **boss** var: çok vuruş isteyen, üstte kayan ve kötü kapsüller atan kocaman bir blok yaratık. Attıklarından kaç, topu hayatta tut ve onu yavaş yavaş yıprat; Ateş topu ya da Lazer savaşı çok kısaltır.",
        },
      ],
    },
  ],
  faq: [
    [
      "Blok Kırma'da nasıl nişan alınır?",
      "Raketle. Topun rakete düştüğü yer açıyı belirler: orta neredeyse dik yukarı, uçlar sert bir açıyla yana gönderir. Sola göndermek için sol kısımla, sağa göndermek için sağ kısımla karşıla.",
    ],
    [
      "Blok Kırma'da en iyi strateji nedir?",
      "Yan duvarın yakınında bir sütun açıp topu oradan yukarı göndermek. Top blokların üstüne çıkınca birçoğunu kendi kendine kırar ve büyük bir kombo kurar; sen de sadece geri dönmesini beklersin.",
    ],
    [
      "Yüksek puan nasıl yapılır?",
      "Uzun kombolarla. Top rakete değmeden blok kırdıkça puanlar ×5'e kadar katlanır; tünel atışları, TNT zincirleri ve üç top tek tek vuruşlardan çok daha fazla puan getirir. Sonda kalan canlar da puanı yükseltir.",
    ],
    [
      "Boss bölümü nasıl geçilir?",
      "Önce topu hayatta tut, boss topun yoluna her girdiğinde ona vur. Attığı kötü kapsüllerden kaç; bir Ateş topu ya da Lazer düşerse yakala, işini çok daha çabuk bitirirler.",
    ],
    [
      "Güçlendirmeleri her zaman yakalamalı mıyım?",
      "Hayır. Yalnızca top güvenle yukarıdayken; Küçültme ve Hızlı top'u ise asla. İyi bir güçlendirmeyi kaçırmanın bedeli yoktur, ama topu kaybetmek bir cana mal olur.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-history",
    "bubble-shooter-tips",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
