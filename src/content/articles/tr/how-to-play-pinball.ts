import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "pinball-nasil-oynanir",
  game: "pinball",
  title: "Pinball Nasıl Oynanır? Kurallar, Kontroller ve Puanlar",
  seoTitle: "Pinball Nasıl Oynanır? Kurallar ve Puanlar | GameLake",
  description: "Pinball nasıl oynanır: topu fırlatıcıyla at, paletlerle oyunda tut, tampon, şerit ve hedeflerden puan topla, çoklu topu kazan. Ücretsiz ve online.",
  published: "2026-11-01",
  updated: "2026-11-06",
  answer: "Pinball oynamak için **topu fırlatıcıyla at**, sonra alttaki **iki paletle** oyunda tut. Topun dokunduğu her şey (tamponlar, hedefler, şeritler, rampalar ya da delikler) puan getirir. Top paletlerin arasından düşerse **kaybolur**; genelde **üç topun** olur ve sonuncusu düşünce oyun biter. Amaç en yüksek puanı yapmaktır.",
  sections: [
    {
      heading: "Pinball nedir?",
      blocks: [
        {
          type: "p",
          text: "Pinball, eğimli bir masada çelik bir topla oynanır. Yerçekimi topu sana doğru çeker; onu yukarı geri göndermenin tek yolu **palet** denen iki düz koldur. Masanın her yerinde vurulacak şeyler vardır, her biri puan getirir ve çoğu masada daha büyük ödüllerin kilidini açan hedefler bulunur (şu şeritleri yak, şu hedefleri devir, şu rampaya çık gibi).",
        },
        {
          type: "p",
          text: "Bitiş çizgisi yoktur. Her oyun düşüşe karşı bir yarıştır: topu ne kadar uzun canlı tutar ve ne kadar iyi nişan alırsan puanın o kadar yüksek olur. Bu yüzden bir oyun 30 saniye, sonraki on dakika sürebilir.",
        },
      ],
    },
    {
      heading: "Pinball masasının parçaları",
      blocks: [
        {
          type: "p",
          text: "Her masa farklıdır ama çoğunda aynı temel parçalar vardır. İşte GameLake'in Gece Yarısı Gölü masasında:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "bay",
              "ramps",
              "whirlpool",
              "moon",
              "drops",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "GameLake'in Gece Yarısı Gölü pinball masası yukarıdan. Üstte, bir ayın altında L, A, K ve E harfli dört şerit. Altlarında fener şeklinde üç tampon. Solda Sazlık Koyu: üç küçük tamponlu bir havuz ve ona kıvrılan bir rampa. Ortada, üç düşen hedefin arkasında yuvarlak Girdap. Sağda, bir deniz fenerine çıkan bir rampa ve M, O, O ve N harfli dört hedef. Alta yakın, iki limon yeşili paletin üstünde iki üçgen sapan; paletlerin arasında çıkış.",
          caption: "Masanın ana parçaları. Fırlatıcılı atış şeridi sağ taraftan yukarı çıkar.",
        },
        {
          type: "ul",
          items: [
            "**Fırlatıcı ve atış şeridi:** her yeni topu fırlatan sağdaki yay.",
            "**Paletler:** kontrolün. Her biri düğmesine bastığında kalkar.",
            "**Tamponlar:** top dokununca onu iten yuvarlak direkler. Burada ortada üç parlayan fener, sol üstte bir tane daha ve Sazlık Koyu'nda üç küçük tampon var.",
            "**Sapanlar:** paletlerin üstündeki üçgenler. Lastik kenarları topu masanın öbür yanına fırlatır.",
            "**Şeritler:** topun içinden yuvarlandığı dar kanallar. Burada üstteki dört L-A-K-E şeridi.",
            "**Rampalar:** topun yeterince hızla çıkması gereken yükseltilmiş yollar. Biri Sazlık Koyu'na kıvrılır; diğeri deniz fenerine çıkar ve topu sağ palete geri bırakır.",
            "**Hedefler:** vurulacak şeyler. Sabit hedefler (M, O, O ve N) yerinde durur; düşen hedefler (ortadaki üç tane) vurulunca devrilir.",
            "**Kilit deliği:** topu tutan bir delik. Bu masada Girdap'tır ve yalnızca üç düşen hedef de devrikken açılır.",
            "**Yörünge ve döner kanat:** masanın üstünü dolanan uzun döngü. Döngünün sol tarafındaki döner kanat top geçerken döner ve her turda puan verir.",
            "**İç şeritler, dış şeritler ve çıkış:** alttaki kanallar. İç şeritler topu bir palete geri yollar; sağdaki dış şerit ve paletlerin arasındaki boşluk topu kaybettirir.",
          ],
        },
      ],
    },
    {
      heading: "Topu fırlatmak",
      blocks: [
        {
          type: "p",
          text: "Her top atış şeridindeki fırlatıcının üstünde başlar. Fırlatıcıyı geri çek ve bırak: ne kadar çok çekersen top şeritten o kadar sert çıkar ve masanın üstünü dolanır.",
        },
        {
          type: "table",
          head: [
            "Cihaz",
            "GameLake'te nasıl fırlatılır",
          ],
          rows: [
            [
              "Telefon ya da tablet",
              "Masanın herhangi bir yerinde aşağı sürükle ve bırak (ya da orta güçte atış için atış şeridine dokun).",
            ],
            [
              "Bilgisayar",
              "Boşluk (ya da ↓) tuşunu basılı tut ve bırak. Ne kadar uzun tutarsan o kadar çok çekersin.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Pek çok masa kusursuz bir atışı **ustalık atışıyla** ödüllendirir. GameLake'te top beklerken üstteki dört şeritten biri yanıp söner. Topu tam o şeritten düşürecek güçte fırlat, **5.000 puan** kazan.",
        },
      ],
    },
    {
      heading: "Paletleri kullanmak",
      blocks: [
        {
          type: "p",
          text: "Sol düğme sol paleti, sağ düğme sağ paleti çalıştırır. Palet yalnızca düğmesini basılı tuttuğun sürece yukarıda kalır: hızlı bir dokunuş hızlı bir vuruş yapar, basılı tutmak paleti havada tutar.",
        },
        {
          type: "table",
          head: [
            "Cihaz",
            "Sol palet",
            "Sağ palet",
          ],
          rows: [
            [
              "Telefon ya da tablet",
              "Masanın sol yarısına dokun",
              "Sağ yarısına dokun",
            ],
            [
              "Bilgisayar",
              "← ya da Z",
              "→ ya da M",
            ],
          ],
        },
        {
          type: "p",
          text: "Ne yapacağını bilemiyor musun? **Öğret**'e bas, Hops sıradaki atışı ve ona vuracağın paletteki noktayı işaretlesin (yardımlı oyunlar rekora sayılmaz). Baştan bilmen gereken iki şey var. Birincisi, kalkık bir palet topu **yakalar**: topun havada tuttuğun paletin üstüne yuvarlanmasına izin ver, paletin dibinde durur ve sen de acele etmeden düşünürsün. İkincisi, topun paletteki **yeri** nereye gideceğini belirler; [pinball taktikleri rehberi](/tr/rehberler/pinball-taktikleri/) bunu şemalarla anlatıyor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: [
              "up",
              "down",
            ],
            balls: [
              { x: 163, y: 878 },
            ],
            labels: [
              "inlanes",
              "outlanes",
              "slings",
            ],
          },
          alt: "Pinball masasının alt kısmı. Sol palet kalkık ve top, paletin üstündeki iç şeritle birleştiği yerde duruyor. Etiketler sol iç şeridi, sağda atış şeridinin yanındaki dış şeridi ve sapanları gösteriyor.",
          caption: "Sol paleti yukarıda tutmak topu, paletin iç şeritle birleştiği yerde yakalar.",
        },
      ],
    },
    {
      heading: "Puanlama nasıl işler",
      blocks: [
        {
          type: "p",
          text: "Topun vurduğu her şey puan getirir ama büyük puanlar hedefleri tamamlamaktan gelir. GameLake masasında her şeyin değeri, çarpandan önce:",
        },
        {
          type: "table",
          head: [
            "Neye vurursun",
            "Puan",
          ],
          rows: [
            [
              "Sapan",
              "30",
            ],
            [
              "Döner kanat",
              "Her turda 50",
            ],
            [
              "Fener tamponu",
              "100 (Sazlık Koyu tamponu 150, sol üst tampon 250)",
            ],
            [
              "Düşen hedef",
              "400 (üçü birden: +2.000 ve Girdap açılır)",
            ],
            [
              "M, O, O ya da N hedefi",
              "Yandığında 500 (dördü birden: +2.500 ve geri tepme yanar)",
            ],
            [
              "Üstteki L-A-K-E şeridi",
              "Yandığında 500 (dördü birden: +1.500 ve çarpan artar)",
            ],
            [
              "Tepedeki döngü",
              "1.000 (çoklu topta 3.000)",
            ],
            [
              "Sazlık Koyu rampası",
              "1.500 (çoklu topta 3.000)",
            ],
            [
              "Fener rampası",
              "2.000 (çoklu topta 4.000)",
            ],
            [
              "Girdap",
              "Kilit başına 1.500, çoklu topu başlatınca 5.000, jackpot 7.500",
            ],
            [
              "Ustalık atışı",
              "5.000",
            ],
            [
              "Kombo (4 saniye içinde büyük atışlar)",
              "500 × kombo sayısı",
            ],
          ],
          caption: "Her puan o anki çarpanla çarpılır (×1'den ×5'e).",
        },
        {
          type: "p",
          text: "**Çarpan** masadaki en önemli sayıdır. Üstteki dört şeridi her yaktığında bir artar, en fazla **×5**'e çıkar ve jackpotlar dahil her şeyi çarpar. Top düşünce ×1'e döner, bu yüzden her topta erkenden yükselt. Her palet vuruşu yanan şeritleri de kaydırır; böylece düşen bir topun altına sönük bir şerit getirebilirsin.",
        },
        {
          type: "p",
          text: "Bir top düştüğünde ayrıca bir **top sonu bonusu** alırsın: o topla geçtiğin her şerit, vurduğun her hedef ve yaptığın her atış için biraz puan, çarpanla birlikte.",
        },
      ],
    },
    {
      heading: "Görevler",
      blocks: [
        {
          type: "p",
          text: "Masanın üstündeki çubuk her zaman o anki **görevini** gösterir. Bitir, büyük bir bonus al; sonraki görev başlar. Sıraları şöyle:",
        },
        {
          type: "table",
          head: [
            "Görev",
            "Ne yapmalı",
            "Bonus",
          ],
          rows: [
            [
              "1",
              "Dört L-A-K-E şeridini de yak",
              "5.000",
            ],
            [
              "2",
              "Sazlık Koyu tamponlarından 25 kez sek",
              "7.500",
            ],
            [
              "3",
              "Girdap'a 3 top kilitle",
              "10.000",
            ],
            [
              "4",
              "Fener rampasına 5 kez çık",
              "15.000",
            ],
            [
              "5",
              "Sağdaki hedeflerle M-O-O-N'u tamamla",
              "20.000",
            ],
            [
              "6",
              "Gece Yarısı Gölü: 40 saniyede 3 büyük atış (rampalar, döngü ya da Girdap), her biri 10.000",
              "50.000",
            ],
          ],
          caption: "Görev bonusları da çarpılır. Altıncıdan sonra görevler baştan başlar ve iki kat, sonra üç kat öder, böyle devam eder.",
        },
        {
          type: "p",
          text: "Görevler toptan topa devam eder; yani bir top düşünce ilerlemeni kaybetmezsin. Top düşünce yalnızca üstteki şeritler sıfırlanır.",
        },
      ],
    },
    {
      heading: "Top kaybı, top kurtarma ve geri tepme",
      blocks: [
        {
          type: "p",
          text: "Top, paletlerin arasından (ortadan) ya da sağdaki **dış şeritten**, yani sağ sapanla atış şeridi arasındaki dış kanaldan düşerse kaybolur. İçteki kanallar, **iç şeritler** güvenlidir: topu bir palete geri yuvarlar. Sol tarafta hiç dış şerit yoktur: Sazlık Koyu sol iç şeride boşalır.",
        },
        {
          type: "ul",
          items: [
            "**Top kurtarma:** her atıştan sonraki ilk saniyelerde kaybedilen top hemen oyuna geri konur. Açıkken paletlerin arasındaki ışık yanıp söner (Kolay'da 15 saniye, Orta'da 8, Zor'da 4).",
            "**Geri tepme:** sağ dış şeridin dibindeki ok yanarken oraya düşen top yukarı geri fırlatılır. Yakmak için M-O-O-N'u tamamla. Kolay'da yanık başlar ve kendiliğinden yeniden yanar.",
          ],
        },
      ],
    },
    {
      heading: "Çoklu top ve jackpotlar",
      blocks: [
        {
          type: "p",
          text: "Çoklu top, masada aynı anda birden fazla top olması demektir ve en büyük puanlar buradadır. **Girdap**'ı açmak için **üç düşen hedefi** devir, sonra topu içine sokup kilitle. Her kilitten sonra hedefler yeniden kalkar. Üçüncü topu kilitleyince iki top daha fırlar ve yerleşmen için 12 saniye top kurtarma verilir.",
        },
        {
          type: "p",
          text: "Çoklu top **jackpot** yanık olarak başlar: 7.500 puan (çarpanla birlikte) için topu Girdap'a sok. Bir jackpottan sonra onu yeniden yakmak için bir rampaya çık ya da döngüyü yap. Çoklu top sürerken rampalar ve döngü de iki kat öder. Tek top kalınca biter.",
        },
      ],
    },
    {
      heading: "Modlar, Günün masası ve çevrim içi yarış",
      blocks: [
        {
          type: "table",
          head: [
            "Mod",
            "Top",
            "Top kurtarma",
            "Farkı",
          ],
          rows: [
            [
              "Kolay",
              "5",
              "15 sn",
              "Daha yumuşak eğim, geri tepme hep açık",
            ],
            [
              "Orta",
              "3",
              "8 sn",
              "Standart masa",
            ],
            [
              "Zor",
              "3",
              "4 sn",
              "Daha dik ve hızlı masa",
            ],
            [
              "Günlük",
              "3",
              "8 sn",
              "Orta; o gün herkes için aynı masa şansı",
            ],
            [
              "Yarış (çevrim içi)",
              "3",
              "8 sn",
              "Aynı masada başka bir oyuncuya karşı 3 dakika; en yüksek puan kazanır",
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Yeni başlayanlar pinball nasıl oynar?",
      "Topu fırlatıcıyla at, sonra topun indiği taraftaki paleti bas. Her seferinde iki paleti birden kaldırma; yalnızca topun gittiği paleti kullan. Düşünmek için zamana ihtiyacın olduğunda topu yakalamak için bir paleti yukarıda tut.",
    ],
    [
      "Pinball'un amacı nedir?",
      "Son topun düşmeden önce olabildiğince çok puan toplamak. Bitirilecek bir bölüm yok: sonuç puandır, yani kendi rekorunu ya da başkasınınkini kırmak için oynarsın.",
    ],
    [
      "Pinball'da kaç top hakkın olur?",
      "Çoğu oyunda üç top verilir. GameLake'te Orta ve Zor'da üç, Kolay'da beş topun var. Top kurtarma ve geri tepme kaybettiğin bir topu geri verebilir.",
    ],
    [
      "Pinball'da top kaybı nedir?",
      "Topun masanın altından, paletlerin arasından ya da yandaki bir dış şeritten düşmesidir; o top biter.",
    ],
    [
      "Pinball'da çoklu top nedir?",
      "Aynı anda iki ya da daha fazla topun oyunda olduğu bir moddur ve jackpotları genelde normal atışlardan çok daha değerlidir. GameLake'te Girdap'a üç top kilitleyerek başlatırsın; Girdap üç düşen hedef de devrikken açılır.",
    ],
    [
      "Pinball'u telefonda oynayabilir miyim?",
      "Evet. GameLake'in pinball'u telefon için yapıldı: paletler için masanın sol ya da sağ yarısına dokun, fırlatmak için aşağı sürükle. Tarayıcıda ücretsiz, indirme yok.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
