import type { TranslatedArticle } from "../types";

/** A wall with one open column: the classic chance to get the pearl above the bricks. */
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
    "İşe yarayan blok kırma taktikleri: raketin uçlarıyla nişan al, blokların üstüne geç, kombo kur, güçlendirmeleri iyi kullan ve son blokları hızla bitir.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Blok Kırma'da iyi olmak için **raketle nişan al**: orta topu dik yukarı, uçlar dik bir açıyla yana gönderir. Bunu **bir boşluk açıp topu blokların üstüne çıkarmak** için kullan; orada top birçok bloğu kendi kendine kırar. Gözünü güçlendirmelerde değil topta tut ve uçlardan yapılan dik vuruşları son birkaç blok için sakla.",
  sections: [
    {
      heading: "1. Şansla değil, raketle nişan al",
      blocks: [
        {
          type: "p",
          text: "Her blok kırma oyunu topu raketle yönlendirmene izin verir. GameLake'te incinin kütüğe düştüğü nokta yeni yönünü belirler: orta onu neredeyse dik yukarı gönderir, yarı yol hafif bir eğim verir, en uç ise en dik açıyı verir: dikeyden yaklaşık 62 derece.",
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
          alt: "Kütükten bir raket ve ondan yükselen beş ok: ortadan dik yukarı, yarı yoldan biraz yatık ve her iki uçtan çok yatık.",
          caption:
            "Kütüğün ortası inciyi dik yukarı gönderir; uçlar yanlara gönderir.",
        },
        {
          type: "p",
          text: "Yani topun sola gitmesini istiyorsan onu raketin **sol** tarafıyla, sağa gitmesini istiyorsan **sağ** tarafıyla yakala. Bir an erken hareket et ve topun istediğin yere düşmesine izin ver; son saniyede peşinden koşmak neredeyse her zaman ortadan bir vuruşla biter.",
        },
        {
          type: "tip",
          text: "Gözünde canlandırmak zor mu? **Öğret**'i aç, Hops hepsini senin için çizer: incinin nereye düşeceğini, onu yakalaman gereken yeri gösteren soluk bir kütüğü ve seçtiği bloğa gideceği çizgiyi. Yardımlı oyunlar alıştırmadır ve sıralamaya girmez.",
        },
      ],
    },
    {
      heading: "2. Tünel aç ve topu blokların üstüne çıkar",
      blocks: [
        {
          type: "p",
          text: "Bir blok kırma bölümünde olabilecek en iyi şey, topun duvarın **arkasına** geçmesidir. Orada tavanla blokların arkası arasında seker ve sana dönmeden blokları birbiri ardına kırar. En büyük komboları da böyle kurarsın.",
        },
        {
          type: "p",
          text: "Oraya ulaşmak için bir sütun seç (genelde nişan almanın kolay olduğu bir yan duvarın yanında) ve en üste kadar açılana dek onu vurmaya devam et. Sonra raketin ucundan dik bir vuruşla topu o tünelden yukarı gönder.",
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
          alt: "Sağ tarafa yakın tek bir açık sütunu olan beş sıra kabuk. Noktalı bir çizgi kütükten yukarı çıkıp sağ duvardan sekiyor, açık sütundan geçiyor ve sonra en üstte zikzak çiziyor; kırdığı birçok üst sıra kabuğu soluk görünüyor.",
          caption:
            "Oyunun kendi fiziğiyle çizildi: açık sütundan tek bir vuruş ve inci duvarın arkası boyunca kıra kıra ilerliyor (soluk kabuklar kırılmış olanlar).",
        },
      ],
    },
    {
      heading: "3. Büyük puanlar için kombo kur",
      blocks: [
        {
          type: "p",
          text: "Top raketine değmeden blok kırmaya devam ettikçe puanlar katlanır. GameLake'te her blok komboyu bir artırır: 4. ile 6. bloklar ×2, 7. ile 9. ×3 puan verir, 13. bloktan itibaren her blok ×5 puan getirir. Yukarıdaki gibi bir tünel vuruşu, aynı blokları tek tek kırmaktan çok daha değerlidir.",
        },
        {
          type: "ul",
          items: [
            "Fırsatın varsa **sağlam blokları** (taş ve buz) bir kombo sırasında kır: bir buz bloğu 40 puandır, ×5 ile 200 olur.",
            "**Üç inci** bir kombo makinesidir. Kombo yükselirken birkaç inci blok kırar ve kombo ancak biri kütüğe değince sıfırlanır.",
            "**Lazer kaplumbağa**'nın atışları da sayılır: kırdığı her blok komboya eklenir.",
          ],
        },
      ],
    },
    {
      heading: "4. Güçlendirmeleri kullan ama peşlerinden koşma",
      blocks: [
        {
          type: "p",
          text: "Can kaybetmek hiçbir güçlendirmenin kazandırdığıyla telafi edilemez, üstelik can kaybetmek sahip olduğun bütün güçlendirmeleri de kapatır. Kural basit: **önce top**. Düşen bir baloncuğun peşine yalnızca top yukarıdayken ve senden uzaklaşırken git.",
        },
        {
          type: "table",
          head: ["Güçlendirme", "En iyi kullanımı"],
          rows: [
            [
              "Uzun kütük",
              "Rahatla ve uçlardan dik vuruşlar dene; geniş kütük geç yakalamaları affeder.",
            ],
            [
              "Üç inci",
              "Fazladan incileri bir tünele ya da sağlam bloklara yönelt; üçünü birden kurtarmaya çalışma.",
            ],
            [
              "Yavaş inci",
              "Dikkatli, isabetli yakalamalar gereken son birkaç blok için birebir.",
            ],
            [
              "Yapışkan kütük",
              "Yakala, istediğin yere kaydır, sonra inciyi tam nişan aldığın yere göndermek için parmağını kaldır.",
            ],
            [
              "Lazer kaplumbağa",
              "Kütüğü bir taş ya da buz sütununun altına park et, atışlar onu delip geçsin.",
            ],
          ],
        },
        {
          type: "p",
          text: "Altın kabuklar her zaman bir güçlendirme düşürür, bu yüzden onları erken kır: güç ne kadar erken gelirse bölümün o kadar büyük kısmında işine yarar.",
        },
      ],
    },
    {
      heading: "5. Son blokları hızla bitir",
      blocks: [
        {
          type: "p",
          text: "Bir bölümün zamanının çoğu son iki üç blokta geçer. İki alışkanlık işe yarar:",
        },
        {
          type: "ol",
          items: [
            "**Bloğun nerede olduğuna bak, sonra ona nişan al.** Yan duvara yakın bir blok, raketin uzak ucundan yapılan ve yolda duvardan seken dik bir vuruşla en kolay vurulur.",
            "**Iskalamaya devam ediyorsan açıyı değiştir.** Top hep aynı yolda inip çıkıyorsa onu raketin başka bir yeriyle yakala. (Top bir süre hiçbir şey kırmadan aynı döngüde dönerse oyun da sonsuza kadar dönmesin diye onu biraz eğer.)",
          ],
        },
      ],
    },
    {
      heading: "6. Hızlandığında sakin kal",
      blocks: [
        {
          type: "p",
          text: "Top kırdığın her blokla biraz hızlanır; yani her bölüm başladığından daha hızlı biter, Zor ise daha hızlı ve daha kısa bir kütükle başlar. Top yukarıdayken raketini ortaya yakın tut; böylece topun ineceği yerden hiçbir zaman yarım ekrandan daha uzakta olmazsın. Telefonda başparmağın ekranın altındayken sürükle: kütük parmağının hareketini izler, böylece bütün elini yoldan uzak tutabilirsin.",
        },
      ],
    },
  ],
  faq: [
    [
      "Blok Kırma'da nasıl nişan alınır?",
      "Raketle. Topun rakete düştüğü yer açıyı belirler: orta neredeyse dik yukarı, uçlar yaklaşık 62 dereceye kadar yana gönderir. Sola göndermek için sol tarafla, sağa göndermek için sağ tarafla yakala.",
    ],
    [
      "Blok Kırma'da en iyi strateji nedir?",
      "Yan duvarın yanında bir sütun aç ve topu oradan yukarı gönder. Top blokların üstüne çıkınca birçoğunu kendi kendine kırar ve büyük bir kombo kurar, sen de sadece geri dönmesini beklersin.",
    ],
    [
      "Nasıl yüksek puan yapılır?",
      "Uzun kombolarla. Top rakete değmeden blok kırdıkça puanlar katlanır (GameLake'te ×5'e kadar); bu yüzden tünel vuruşları ve çoklu top, tekli vuruşlardan çok daha fazla puan getirir. Oyunu canın kalmışken bitirmek de bonus ekler.",
    ],
    [
      "Topun hep aynı yolda gidip gelmesini nasıl önlerim?",
      "Açısını değiştirmek için onu raketin başka bir yeriyle yakala. GameLake ayrıca topun asla yatay uçmasına izin vermez, bir süre hiçbir şey kırmadan dönerse onu biraz eğer.",
    ],
    [
      "Güçlendirmeleri her zaman yakalamalı mıyım?",
      "Hayır. Yalnızca top güvenle yukarıdayken. Bir güçlendirmeyi kaçırmanın bedeli yoktur, ama topu kaybetmek bir cana mal olur ve bütün güçlendirmelerini kapatır.",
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
