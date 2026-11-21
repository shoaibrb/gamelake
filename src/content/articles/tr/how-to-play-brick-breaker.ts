import type { TranslatedArticle } from "../types";

/** An example level from later on: colour bricks, steel, crystal, coin bricks, TNT, two baskets and a moving brick. */
const level = [
  "............",
  "SSIaaaaaaISS",
  "abbGbbbbGbba",
  "accCccccCcca",
  "dddddTTddddd",
  "#eeeeeeeeee#",
  "............",
  "...3.....3..",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "blok-kirma-oyunu-nasil-oynanir",
  game: "brickbreaker",
  title: "Blok Kırma Oyunu Nasıl Oynanır? Kurallar ve Güçler",
  seoTitle: "Blok Kırma Oyunu Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Blok Kırma nasıl oynanır: raketi kaydır, topu sektir, blokları kır. Kurallar, blok türleri, güçlendirmeler, kombolar, bölüm hedefleri, yıldızlar ve Günlük bölüm.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Blok Kırma'da ekranın altında bir raketi kaydırır ve bir topu yukarıdaki blok duvarına sektirirsin. Topun çarptığı her blok çatlar ya da kırılır; bölümü geçmek için bölümün hedefine ulaş (çoğu zaman: tahtayı temizle). Top aşağıdan düşerse bir can gider, yani bütün oyun **topu oyunda tutmak** ve **kalan bloklara nişan almaktır**.",
  sections: [
    {
      heading: "Blok Kırma oyununun amacı",
      blocks: [
        {
          type: "p",
          text: "Bir blok kırma bölümünde ekranın üstünde bir blok duvarı, altta bir raket ve ikisinin arasında bir top vardır. Top kendi kendine hareket eder; duvarlardan, tavandan, bloklardan ve raketinden seker. Senin asıl işin, top hiç aşağı düşmesin diye raketi oynatmaktır.",
        },
        {
          type: "p",
          text: "GameLake'te oyunun sakin bir **köşe kafe** görünümü var: fayanslı krem bir duvar, ahşap bir tezgâh, **krem renkli bir top**, raket olarak **ahşap bir tepsi** ve her rengin kendi küçük şekli olan **pastel bloklar**. Her bölümün bir hedefi vardır: **tahtayı temizle**, **kedi yavrularını kurtar**, **altınları topla**, **boss'u yen** ya da **bir puana ulaş**. Hedefe ulaşınca 1–3 yıldız kazanır ve sonraki bölümü açarsın.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Bir Blok Kırma tahtası: üst köşelerde çelik bloklar ve iki kristal blok, iki altın blokla birlikte renkli blok sıraları, içinde birer uyuyan kedi yavrusu olan iki sepet, ortada iki kırmızı TNT bloğu, bir sıranın iki ucunda kırılmayan iki koyu duvar ve daha aşağıda iki yanında oklar olan iki hareketli blok; bir de top ve raket.",
          caption:
            "İleriki bölümlerden bir örnek: çelik, kristal, altın bloklar, sepetler, TNT, duvarlar ve iki hareketli blok.",
        },
      ],
    },
    {
      heading: "Adım adım nasıl oynanır",
      blocks: [
        {
          type: "ol",
          items: [
            "**Raketi oynat.** Kaydırmak için herhangi bir yerde sürükle. Telefonda tahtanın altında başparmağını kaydırman için bir şerit de var; böylece parmağın topu hiç kapatmaz. Bilgisayarda fareyi oynat (raket onu doğrudan izler) ya da ok tuşlarını veya A ile D'yi kullan.",
            "**Topu at.** Top raketin üstünde durarak başlar. Yukarı göndermek için dokun, tıkla ya da Boşluk'a bas.",
            "**Sektirmeye devam et.** Top her indiğinde raketi altına getir. Topun rakete düştüğü yer nereye gideceğini belirler (aşağıya bak).",
            "**Hedefe ulaş.** Tahtayı temizle, kedi yavrularını kurtar, altınları topla, boss'u yen ya da puana ulaş: bölüm ne istiyorsa. Sonra sıradaki bölüm açılır.",
            "**Canların bitmesin.** Aşağıdan düşen her top bir cana mal olur. Her bölümde Kolay'da 5, Orta ve Zor'da 3 canın var. Durdurmak için P ya da Esc'ye bas; tam ekran tahtayı büyütür.",
          ],
        },
      ],
    },
    {
      heading: "Raket topu nasıl yönlendirir",
      blocks: [
        {
          type: "p",
          text: "Top raketten ayna gibi sekmez. Düştüğü nokta yeni yönünü belirler: **orta** onu neredeyse dik yukarı gönderir, bir **uca** yaklaştıkça da o yana daha çok eğilir. Bu oyunun en önemli kuralıdır, çünkü nişanı böyle alırsın.",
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
            "Topun rakete düştüğü yer açısını belirler: ortadan dik yukarı, uçlara doğru yana daha eğik.",
        },
        {
          type: "tip",
          text: "Acele etmeden nişan almak mı istiyorsun? Bir **Yapışkan raket** kapsülü yakala: top düşünce rakete yapışır, istediğin yere kayar ve atmak için dokunursun.",
        },
      ],
    },
    {
      heading: "Blok türleri",
      blocks: [
        {
          type: "table",
          head: ["Blok", "Kaç vuruşta kırılır", "Bilmen gereken"],
          rows: [
            ["Renkli blok", "1", "Sıradan blok."],
            ["Çelik blok", "2", "İlk vuruştan sonra çatlar."],
            ["Kristal blok", "3", "Kırılabilen blokların en serti."],
            ["Altın blok", "1", "Her zaman bir kapsül düşürür."],
            [
              "TNT",
              "1",
              "Çevresindeki blokları patlatır. Patlamaya yakalanan başka TNT de patlar, zincirleme.",
            ],
            [
              "Sepet",
              "2",
              "Kırınca küçük bir kedi yavrusu kurtulur. Bazı bölümler hepsini kurtarmanı ister.",
            ],
            ["Hareketli blok", "Değişir", "Sağa sola kayar, atışının zamanını iyi ayarla."],
            ["Duvar", "Hiç kırılmaz", "Etrafından nişan al."],
          ],
          caption:
            "Sert bloklar her vuruşta çatlak gösterir, böylece kırılmaya ne kadar kaldığını görürsün.",
        },
        {
          type: "p",
          text: "Duvarları kırman gerekmez. Yolunu kesmek için oradalar: top onlardan seker, bu yüzden boşlukları korur ve kullanman gereken açıları değiştirirler. Her 10. bölümde bir **boss** çıkar: çok vuruş isteyen, üstte kayan ve sana kötü kapsüller atan kocaman bir blok yaratık.",
        },
      ],
    },
    {
      heading: "Güçlendirmeler",
      blocks: [
        {
          type: "p",
          text: "Bazı bloklar kırılınca bir kapsül düşürür, altın blokların hepsi de düşürür. Gücünü almak için kapsülü raketle yakala; kaçırırsan aşağıdan düşer. Çoğu işine yarar ama ikisi kötüdür, onlardan kaç.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 80,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
              { kind: "fire", x: 36, y: 58 },
              { kind: "shield", x: 78, y: 58 },
              { kind: "magnet", x: 120, y: 58 },
              { kind: "shrink", x: 162, y: 58 },
              { kind: "fast", x: 204, y: 58 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "İki sıra halinde on güçlendirme kapsülünün hepsi, her birinin kendi rengi ve sembolü var; alt sıradaki son ikisi koyu kırmızı.",
          caption:
            "Soldan sağa, üst sıra: Geniş raket, Üç top, Yavaş top, Yapışkan raket ve Lazer; alt sıra: Ateş topu, Kalkan, Mıknatıs ve kaçman gereken iki kapsül, Küçültme ve Hızlı top.",
        },
        {
          type: "table",
          head: ["Kapsül", "Ne yapar"],
          rows: [
            ["Geniş raket", "Raketi genişletir."],
            ["Üç top", "Aynı anda üç top verir."],
            ["Yavaş top", "Topu yavaşlatır."],
            [
              "Yapışkan raket",
              "Top düşünce rakete yapışır; atmadan önce kayıp nişan alabilirsin.",
            ],
            ["Lazer", "Raket üstündeki bloklara lazer atar."],
            ["Ateş topu", "Top sekmek yerine blokların içinden geçer."],
            ["Kalkan", "Raketin altında bir topu kurtaran bir çizgi."],
            ["Mıknatıs", "Düşen kapsülleri rakete çeker."],
            ["Küçültme (kötü)", "Raketi küçültür. Ondan kaç."],
            ["Hızlı top (kötü)", "Topu hızlandırır. Ondan kaç."],
          ],
        },
      ],
    },
    {
      heading: "Puanlar ve kombolar",
      blocks: [
        {
          type: "p",
          text: "Her blok kırılınca puan getirir. Top rakete değmeden art arda birkaç blok kırarsan bir **kombo** kurarsın: 4. bloktan itibaren **×2**, 7.'den itibaren **×3**, ve **×5**'e kadar artmaya devam eder. Top rakete değdiği anda kombo baştan başlar.",
        },
        {
          type: "p",
          text: "Puanın, 1'den 3'e kadar **yıldızlarını** belirler. Uzun kombolar ve sonda kalan canlar puanı yükseltir; yani üç yıldızın yolu büyük kombolarla temiz bir bölümden geçer.",
        },
      ],
    },
    {
      heading: "Kolay, Orta, Zor, Günlük ve Yarış",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kolay, Orta ve Zor**: her birinde bitmeyen bölümler var. İlk 5 bölüm el yapımı; sonrasında yeni bölümler üretilir ve 25. bölüm herkes için aynıdır. İlerledikçe bölümler zorlaşır: daha çok sıra, daha sert bloklar ve biraz daha hızlı bir top.",
            "**Canlar**: Kolay'da her bölümde 5, Orta ve Zor'da 3.",
            "**Bölüm haritası**: daha çok yıldız için ulaştığın her bölümü yeniden oyna.",
            "**Günlük**: her gün herkes için aynı olan yeni bir bölüm.",
            "**Yarış**: bir arkadaşınla (ya da Hızlı eşleşme ile bir yabancıyla) aynı bölümlerde, aynı güçlendirmelerle oyna. Süre bitince en yüksek puan kazanır.",
          ],
        },
        {
          type: "tip",
          text: "Oyunda yeni misin? **Öğret**'e bas. Hops topun nereye ineceğini, onu yakalamak için raketi nereye koyman gerektiğini ve topun sonra hangi bloğa çarpacağını gösterir.",
        },
      ],
    },
  ],
  faq: [
    [
      "Blok Kırma oyununun amacı nedir?",
      "Topu raketinden sektirerek blokları kırmak ve topun aşağıdan düşmesine izin vermemek. Her bölümün bir hedefi vardır: tahtayı temizlemek, kedi yavrularını kurtarmak, altınları toplamak, boss'u yenmek ya da bir puana ulaşmak.",
    ],
    [
      "Telefonda raket nasıl kontrol edilir?",
      "Oyunun herhangi bir yerinde sürükle ya da başparmağını tahtanın altındaki şeritte kaydır. Böylece parmağın topu hiç kapatmaz. Atmak için dokun.",
    ],
    [
      "Duvarları kırmam gerekiyor mu?",
      "Hayır. Duvarlar kırılmaz ve sayılmaz. Etraflarından nişan al ya da aralarındaki boşluklardan topu diğer blokların üstüne çıkar.",
    ],
    [
      "Bir güçlendirmeyi kaçırırsam ne olur?",
      "Aşağıdan düşer ve kaybolur. Güçlendirmeler bir bonustur; peşinden koşup topu kaybetmektense birini kaçırmak genelde daha iyidir. Küçültme ile Hızlı top'u ise bilerek kaçırmak en iyisi.",
    ],
    [
      "Kaç bölüm var?",
      "Sonu yok. Kolay, Orta ve Zor el yapımı 5 bölümle başlar, sonra giderek zorlaşan yeni bölümler gelmeye devam eder. Her 10. bölüm bir boss bölümüdür ve her gün yeni bir Günlük bölüm vardır.",
    ],
    [
      "3 yıldızı nasıl alırım?",
      "Daha çok puan yaparak. Uzun kombolar ve sonda kalan canlar puanını yükseltir; topu blokların üstüne çıkar, iyi kapsülleri yakala ve topu düşürme. Bölüm haritasından istediğin bölümü yeniden oynayabilirsin.",
    ],
  ],
  related: [
    "brick-breaker-tips",
    "brick-breaker-history",
    "how-to-play-bubble-shooter",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
