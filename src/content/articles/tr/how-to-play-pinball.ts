import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "pinball-nasil-oynanir",
  game: "pinball",
  title: "Pinball Nasıl Oynanır? Kurallar, Kontroller ve Puanlar",
  seoTitle: "Pinball Nasıl Oynanır? Kurallar ve Puanlar | GameLake",
  description:
    "Pinball nasıl oynanır: topu fırlatıcıyla at, paletlerle oyunda tut, tampon, şerit ve hedeflerden puan topla, çoklu topu kazan. Ücretsiz ve online.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Pinball oynamak için **topu fırlatıcıyla at**, sonra alttaki **iki paletle** oyunda tut. Topun dokunduğu her şey (tamponlar, hedefler, şeritler, rampalar ya da delikler) puan getirir. Top paletlerin yanından düşerse **kaçar**; genelde **üç topun** olur ve sonuncusu da kaçınca oyun biter. Amaç en yüksek puanı yapmaktır.",
  sections: [
    {
      heading: "Pinball nedir?",
      blocks: [
        {
          type: "p",
          text: "Pinball, eğimli bir masada çelik bir topla oynanır. Yerçekimi topu sana doğru aşağı çeker ve onu yukarı geri göndermenin tek yolu **palet** denen bir çift düz koldur. Masanın her yerinde vurulacak, her biri puan getiren şeyler vardır; çoğu masada daha büyük ödüllerin kilidini açan hedefler de bulunur (şu şeritleri yak, şu hedefleri devir gibi).",
        },
        {
          type: "p",
          text: "Bitiş çizgisi yoktur. Her oyun, topun kaçmasına karşı bir yarıştır: topu ne kadar uzun süre oyunda tutar ve ne kadar iyi nişan alırsan puanın o kadar yükselir. Bu yüzden bir oyun 30 saniye, bir sonraki on dakika sürebilir.",
        },
      ],
    },
    {
      heading: "Pinball masasının parçaları",
      blocks: [
        {
          type: "p",
          text: "Her masa farklıdır ama çoğunun temel parçaları aynıdır. İşte GameLake'in göl masasında:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "hop",
              "drops",
              "saucer",
              "orbits",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "Yukarıdan görülen GameLake pinball masası. En üstte dört direk arasında üç şerit. Altında üç pembe lotus tamponu. Sol duvarda H, O ve P harfli üç pembe hedef. Ortada dört nilüfer hedefinden oluşan bir sıra. Sağda yuvarlak bir kütük deliği. Sol ve sağ duvarlar boyunca iki yan kanal. Alta yakın, iki açık yeşil paletin üstünde iki üçgen sapan; paletlerin arasında çıkış.",
          caption:
            "Masanın ana parçaları. Fırlatıcının olduğu atış şeridi sağ taraf boyunca uzanır.",
        },
        {
          type: "ul",
          items: [
            "**Fırlatıcı ve atış şeridi:** her yeni topu fırlatan, sağdaki yay.",
            "**Paletler:** senin kontrollerin. Her biri, düğmesine bastığında yukarı kalkar.",
            "**Tamponlar:** top dokununca onu uzağa iten yuvarlak direkler. GameLake'te bunlar lotus çiçekleridir.",
            "**Sapanlar:** paletlerin üstündeki üçgenler. Lastik kenarları topu masanın karşısına fırlatır.",
            "**Şeritler:** topun içinden yuvarlandığı dar kanallar. Burada en üstteki üç nilüfer şeridi.",
            "**Hedefler:** vurulacak şeyler. Sabit hedefler (H, O ve P) yerinde kalır; devrilen hedefler (nilüferler) vurulunca yatar.",
            "**Delik:** topu bir an yakalayıp geri fırlatan bir çukur. Bu masada Hops'un içi boş kütüğü.",
            "**Yörüngeler:** masanın üstünü dolaşan, sol ya da sağ taraftan girilen uzun halkalar.",
            "**İç şeritler, dış şeritler ve çıkış:** alttaki kanallar. İç şeritler topu bir palete geri verir; dış şeritler ve paletlerin arasındaki boşluk topu kaybettirir.",
          ],
        },
      ],
    },
    {
      heading: "Topu fırlatmak",
      blocks: [
        {
          type: "p",
          text: "Her top atış şeridindeki fırlatıcının üstünde başlar. Fırlatıcıyı geri çek ve bırak: ne kadar çok çekersen top şeritten o kadar sert yukarı çıkar ve masanın üstünü dolaşır.",
        },
        {
          type: "table",
          head: ["Cihaz", "GameLake'te nasıl fırlatılır"],
          rows: [
            [
              "Telefon ya da tablet",
              "Masanın herhangi bir yerinde aşağı sürükle ve bırak (ya da orta güçte bir atış için atış şeridine dokun).",
            ],
            [
              "Bilgisayar",
              "Boşluk'u (ya da ↓) basılı tut ve bırak. Ne kadar uzun tutarsan o kadar çok çekilir.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Birçok masa kusursuz bir fırlatışı **ustalık atışıyla** ödüllendirir. GameLake'te top beklerken üstteki üç şeritten biri turuncu yanıp söner. Topu tam o şeritten düşürecek kadar çekip fırlatırsan **3.000 puan** kazanırsın.",
        },
      ],
    },
    {
      heading: "Paletleri kullanmak",
      blocks: [
        {
          type: "p",
          text: "Sol düğme sol paleti, sağ düğme sağ paleti çalıştırır. Palet yalnızca düğmesini basılı tuttuğun sürece yukarıda kalır; kısa bir dokunuş hızlı bir vuruş yapar, basılı tutmak paleti kalkık tutar.",
        },
        {
          type: "table",
          head: ["Cihaz", "Sol palet", "Sağ palet"],
          rows: [
            [
              "Telefon ya da tablet",
              "Masanın sol yarısına dokun",
              "Sağ yarısına dokun",
            ],
            ["Bilgisayar", "← ya da Z", "→ ya da M"],
          ],
        },
        {
          type: "p",
          text: "Ne yapacağını bilemiyor musun? **Öğret**'e bas; Hops sıradaki atışı ve paletin onu vuracağın noktasını işaretler (yardımlı oyunlar rekora sayılmaz). Baştan bilmen gereken iki şey var. Birincisi, kalkık bir palet topu **yakalar**: topun yukarıda tuttuğun bir palete yuvarlanmasına izin verirsen paletin dibinde durur ve acele etmene gerek kalmaz. İkincisi, topun paletin **neresinde** olduğu nereye gideceğini belirler; [pinball taktikleri rehberi](/tr/rehberler/pinball-taktikleri/) bunu çizimlerle anlatıyor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 116, y: 609 }],
            labels: ["inlanes", "outlanes", "slings"],
          },
          alt: "Pinball masasının alt kısmı. Sol palet kalkık ve top, paletin üstündeki iç şeritle birleştiği yerde duruyor. Etiketler sol iç şeridi, duvar dibindeki sol dış şeridi ve sapanları gösteriyor.",
          caption:
            "Sol paleti yukarıda tutmak topu paletle iç şeridin birleştiği yerde yakalar.",
        },
      ],
    },
    {
      heading: "Puanlar nasıl hesaplanır",
      blocks: [
        {
          type: "p",
          text: "Puan, topun çarptığı her şeyden gelir, ama büyük puanlar hedefleri tamamlamaktan gelir. GameLake'in masasında her şeyin çarpandan önceki değeri:",
        },
        {
          type: "table",
          head: ["Neye vurdun", "Puan"],
          rows: [
            ["Sapan", "30"],
            ["Lotus tamponu", "100"],
            ["Devrilen nilüfer hedefi", "400 (dördü birden: +2.000)"],
            [
              "H, O ya da P hedefi",
              "Yanınca 500 (üçü birden: +1.500 ve çoklu top hazır olur)",
            ],
            [
              "Üstteki nilüfer şeridi",
              "Yanınca 500 (üçü birden: +1.000 ve çarpan artar)",
            ],
            ["Yörünge (sol ya da sağ halka)", "1.000 (çoklu topta 3.000)"],
            [
              "Hops'un kütüğü",
              "750 (çoklu topu başlatınca 2.500, çoklu top sırasında jackpot için 5.000)",
            ],
            ["Ustalık atışı", "3.000"],
            ["Kombo (4 saniye içinde iki büyük atış)", "500 × kombo sayısı"],
          ],
          caption:
            "Her puan o anki çarpanla (×1 ile ×5 arası) çarpılır.",
        },
        {
          type: "p",
          text: "**Çarpan**, masadaki en önemli sayıdır. Üstteki üç şeridin hepsini her yaktığında bir artar, en fazla **×5**'e kadar, ve jackpotlar dahil her şeyi çarpar. Top kaçınca ×1'e döner, bu yüzden her topta onu erkenden yükselt. Palet vuruşları yanan şeritleri de kaydırır; böylece sönük şeridi düşen topun altına getirebilirsin.",
        },
        {
          type: "p",
          text: "Bir top kaçınca bir de **top sonu bonusu** alırsın: o topla geçtiğin her şerit, vurduğun her hedef ve yaptığın her atış için biraz puan, çarpanla çarpılmış olarak.",
        },
      ],
    },
    {
      heading: "Topu kaçırmak, top kurtarma ve geri tepmeler",
      blocks: [
        {
          type: "p",
          text: "Top, paletlerin arasından (ortadan) ya da her yan duvarın dibindeki dış kanal olan **dış şeritten** düşerse kaybolur. Hemen yanındaki iç kanal, yani **iç şerit**, güvenlidir: topu bir palete geri yuvarlar.",
        },
        {
          type: "ul",
          items: [
            "**Top kurtarma:** her fırlatıştan sonraki ilk birkaç saniye, kaybolan top hemen oyuna geri konur. Bu süre boyunca paletlerin arasındaki nilüfer yanıp söner (Kolay'da 15 saniye, Orta'da 8, Zor'da 4).",
            "**Geri tepmeler:** bir dış şeridin dibindeki ok yanarken içine düşen top yukarı geri fırlatılır. İkisini birden yakmak için dört nilüferin hepsini devir. Kolay'da her zaman yanıktırlar ve kendiliğinden yeniden yanarlar.",
          ],
        },
      ],
    },
    {
      heading: "Çoklu top ve jackpotlar",
      blocks: [
        {
          type: "p",
          text: "Çoklu top, masada aynı anda birden fazla top olması demektir ve en büyük puanlar buradadır. Onu yakmak için soldaki **H, O ve P** hedeflerine vur, sonra topu sağdaki **Hops'un kütüğüne** sok. Hops topu bir an tutar, iki top daha fırlar ve yerleşmen için 12 saniyelik top kurtarma alırsın.",
        },
        {
          type: "p",
          text: "Oyunda en az iki top varken kütük 5.000 puanlık bir **jackpot** verir (çarpanınla çarpılır). Bir jackpottan sonra onu yeniden yakmak için bir yörüngeye at. Tek topun kalınca çoklu top biter.",
        },
      ],
    },
    {
      heading: "Modlar, Günün masası ve çevrim içi yarış",
      blocks: [
        {
          type: "table",
          head: ["Mod", "Top", "Top kurtarma", "Farkı ne"],
          rows: [
            ["Kolay", "5", "15 sn", "Daha hafif eğim, geri tepmeler hep açık"],
            ["Orta", "3", "8 sn", "Standart masa"],
            ["Zor", "3", "4 sn", "Daha dik, daha hızlı masa"],
            [
              "Günün masası",
              "3",
              "8 sn",
              "Orta; o gün herkes için aynı masa şansıyla",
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
      "Topu fırlatıcıyla at, sonra topun indiği taraftaki palete bas. Her seferinde iki paleti birden kaldırma; yalnızca topun gittiği paleti kullan. Düşünmek için bir ana ihtiyacın olduğunda topu yakalamak için paleti yukarıda tut.",
    ],
    [
      "Pinball'un amacı nedir?",
      "Son topun kaçmadan önce olabildiğince çok puan toplamak. Bitirilecek bir bölüm yoktur: sonuç puanındır, yani kendi rekorunu ya da başkasınınkini geçmek için oynarsın.",
    ],
    [
      "Pinball'da kaç top olur?",
      "Çoğu oyun üç top verir. GameLake'te Orta ve Zor'da üç, Kolay'da beş topun olur. Top kurtarma ve geri tepmeler kaybolan bir topu geri verebilir.",
    ],
    [
      "Pinball'da topun kaçması ne demek?",
      "Topun masanın altından, ya paletlerin arasından ya da yandaki bir dış şeritten düşmesidir; o top biter.",
    ],
    [
      "Pinball'da çoklu top nedir?",
      "Çoklu top, aynı anda iki ya da daha fazla topun oyunda olduğu bir moddur; genelde normal atışlardan çok daha değerli jackpotlar içerir. GameLake'te onu H-O-P hedefleriyle yakar, Hops'un kütüğünde başlatırsın.",
    ],
    [
      "Pinball'u telefonumda oynayabilir miyim?",
      "Evet. GameLake'in pinball'u telefon için yapıldı: palet için masanın sol ya da sağ yarısına dokun, fırlatmak için aşağı sürükle. Tarayıcıda ücretsizdir, indirme gerekmez.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
