import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "pinball-nasil-oynanir",
  game: "pinball",
  title: "Pinball Nasıl Oynanır? Kurallar, Kontroller ve Puanlar",
  seoTitle: "Pinball Nasıl Oynanır? Kurallar ve Puanlar | GameLake",
  description: "Pinball nasıl oynanır: topu fırlatıcıyla at, paletlerle oyunda tut, tampon, şerit ve hedeflerden puan topla, çoklu topu kazan. Ücretsiz ve online.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Pinball oynamak için **topu fırlatıcıyla at**, sonra alttaki **iki paletle** oyunda tut. Topun dokunduğu her şey (tamponlar, hedefler, şeritler, yörüngeler ya da delikler) puan getirir. Top paletlerin arasından düşerse **kaybolur**; genelde **üç topun** olur ve sonuncusu düşünce oyun biter. Amaç en yüksek puanı yapmaktır.",
  sections: [
    {
      heading: "Pinball nedir?",
      blocks: [
        {
          type: "p",
          text: "Pinball, eğimli bir masada çelik bir topla oynanır. Yerçekimi topu sana doğru çeker; onu yukarı geri göndermenin tek yolu **palet** denen iki düz koldur. Masanın her yerinde vurulacak şeyler vardır, her biri puan getirir ve çoğu masada daha büyük ödüllerin kilidini açan hedefler bulunur (şu şeritleri yak, şu hedefleri devir, şu atışı yap gibi).",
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
          text: "Her masa farklıdır ama çoğunda aynı temel parçalar vardır. İşte GameLake'in Gece Yarısı Göğü masasında:",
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
              "whirlpool",
              "light",
              "orbits",
              "scoops",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "GameLake'in Gece Yarısı Göğü pinball masası yukarıdan. Üstte S, T, A ve R harfli dört şerit, altlarında gezegen şeklinde üç tampon. Solda Kuyruklu Yıldız Koyu: içinde üç küçük tampon olan, duvarlarla çevrili bir oda; geniş ağzı sağ palete bakıyor. Masanın iki yanından birer şerit yukarı çıkıp tepeyi dolanıyor: solda içinde döner kanat olan sol yörünge, sağda teleskop şeridi; ikisinin de dibinde bir fırlatma deliği var. Ortanın sağında yuvarlak Girdap deliği ve yanındaki duvarda M, O, O ve N harfli dört hedef. Ortada üç düşen hedeften oluşan bir sıra. Alta yakın çarpan ışıkları, iki fildişi paletin üstünde iki sapan, her iki yanda birer iç ve dış şerit; paletlerin arasında çıkış.",
          caption: "Masanın ana parçaları. Fırlatıcılı atış şeridi sağ taraftan yukarı çıkar.",
        },
        {
          type: "ul",
          items: [
            "**Fırlatıcı ve atış şeridi:** her yeni topu fırlatan sağdaki yay.",
            "**Paletler:** kontrolün. Her biri düğmesine bastığında kalkar.",
            "**Tamponlar:** top dokununca onu iten yuvarlak direkler. Burada üstteki şeritlerin altında üç parlayan gezegen ve Kuyruklu Yıldız Koyu'nun içinde üç küçük tampon var.",
            "**Sapanlar:** paletlerin üstündeki üçgenler. Lastik kenarları topu masanın öbür yanına fırlatır.",
            "**Şeritler:** topun içinden yuvarlandığı dar kanallar. Burada üstteki dört S-T-A-R şeridi.",
            "**Yörüngeler:** masanın kenarlarından yukarı çıkıp tepeyi dolanan şeritler. Sol yörüngede bir döner kanat var; sağdaki teleskop şerididir. Her birinin dibinde bir **fırlatma deliği** bulunur: kesikli plakasının üstüne yuvarlanan top deliğe düşer ve şeritten dümdüz yukarı fırlatılır. Bir yörüngeden çıkan top öbüründen geri iner ve o şeridin deliğinin üstünden geçer.",
            "**Kuyruklu Yıldız Koyu:** solda, içinde üç küçük tampon olan duvarlı bir cep. Geniş ağzı sağ palete bakar ve içine yapılan atış çok puan getirir.",
            "**Hedefler:** vurulacak şeyler. Sabit hedefler (sağdaki M, O, O ve N) yerinde durur; düşen hedefler (ortadaki üç tane) vurulunca devrilir.",
            "**Kilit deliği:** topu tutan bir delik. Bu masada ortanın sağındaki Girdap'tır. Topu her seferinde yakalar, bir an tutar ve sol palete geri fırlatır; üç düşen hedef de devrikken ise topu kilitler.",
            "**Döner kanat:** sol yörüngenin önündeki kanat. Top geçerken döner ve her turda puan verir.",
            "**İç şeritler, dış şeritler ve çıkış:** alttaki kanallar. İç şeritler topu bir palete geri yollar; iki yandaki dış şeritler ve paletlerin arasındaki boşluk topu kaybettirir.",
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
              { x: 155, y: 898 },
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
              "Gezegen tamponu",
              "100, 50 ya da 25 (her gezegen kendi puanını verir)",
            ],
            [
              "Kuyruklu Yıldız Koyu tamponu",
              "50",
            ],
            [
              "Düşen hedef",
              "400 (üçü birden: +2.000 ve Girdap kilidi yanar)",
            ],
            [
              "M, O, O ya da N hedefi",
              "Yandığında 500 (dördü birden: +2.500 ve iki geri tepme de yanar)",
            ],
            [
              "Üstteki S-T-A-R şeridi",
              "Yandığında 500 (dördü birden: +1.500 ve çarpan artar)",
            ],
            [
              "Sol yörünge",
              "1.000 (çoklu topta 3.000)",
            ],
            [
              "Kuyruklu Yıldız Koyu'na atış",
              "1.500 (çoklu topta 3.000)",
            ],
            [
              "Teleskop şeridi",
              "2.000 (çoklu topta 4.000)",
            ],
            [
              "Girdap",
              "1.000; kilit yanıkken kilit başına 1.500, çoklu topu başlatınca 5.000; jackpot 7.500",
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
              "Dört S-T-A-R şeridini de yak",
              "5.000",
            ],
            [
              "2",
              "Kuyruklu Yıldız Koyu tamponlarından 25 kez sek",
              "7.500",
            ],
            [
              "3",
              "Girdap'a 3 top kilitle",
              "10.000",
            ],
            [
              "4",
              "Teleskop şeridine 5 kez at",
              "15.000",
            ],
            [
              "5",
              "Sağdaki hedeflerle M-O-O-N'u tamamla",
              "20.000",
            ],
            [
              "6",
              "Gece Yarısı Göğü: 40 saniyede 3 büyük atış (yörüngeler, Kuyruklu Yıldız Koyu ya da Girdap), her biri 10.000",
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
          text: "Top, paletlerin arasından (ortadan) ya da bir **dış şeritten**, yani her iki yandaki dış kanaldan düşerse kaybolur: solda kabin duvarının yanında, sağda atış şeridinin yanında. İçteki kanallar, **iç şeritler** güvenlidir: topu bir palete geri yuvarlar. Bir yörüngeden geri inen top bir kılavuz boyunca dış şeride değil, iç şeride yuvarlanır.",
        },
        {
          type: "ul",
          items: [
            "**Top kurtarma:** her atıştan sonraki ilk saniyelerde kaybedilen top hemen oyuna geri konur. Açıkken paletlerin arasındaki ışık yanıp söner (Kolay'da 15 saniye, Orta'da 8, Zor'da 4).",
            "**Geri tepme:** her dış şeritte bir tane var. Dış şeridin dibindeki ışık yanarken oraya düşen top yukarı geri fırlatılır. İkisini de yakmak için M-O-O-N'u tamamla. Kolay'da yanık başlarlar ve kendiliğinden yeniden yanarlar.",
          ],
        },
      ],
    },
    {
      heading: "Çoklu top ve jackpotlar",
      blocks: [
        {
          type: "p",
          text: "Çoklu top, masada aynı anda birden fazla top olması demektir ve en büyük puanlar buradadır. **Girdap**'taki kilidi yakmak için **üç düşen hedefi** devir, sonra topu içine sokup kilitle. Her kilitten sonra hedefler yeniden kalkar. Üçüncü topu kilitleyince iki top daha fırlar ve yerleşmen için 12 saniye top kurtarma verilir.",
        },
        {
          type: "p",
          text: "Çoklu top **jackpot** yanık olarak başlar: 7.500 puan (çarpanla birlikte) için topu Girdap'a sok. Bir jackpottan sonra onu yeniden yakmak için bir yörünge ya da Kuyruklu Yıldız Koyu'na bir atış yap. Çoklu top sürerken bu atışlar daha fazla da öder. Tek top kalınca biter.",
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
      "Aynı anda iki ya da daha fazla topun oyunda olduğu bir moddur ve jackpotları genelde normal atışlardan çok daha değerlidir. GameLake'te Girdap'a üç top kilitleyerek başlatırsın; Girdap üç düşen hedef de devrikken topu kilitler.",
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
