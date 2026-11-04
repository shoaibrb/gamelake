import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ping-pong-tips",
  slug: "masa-tenisi-taktikleri",
  game: "pingpong",
  title: "Masa Tenisi Taktikleri: Daha Çok Sayı Nasıl Kazanılır?",
  seoTitle: "Masa Tenisi Taktikleri: Açı, Falso, Hops | GameLake",
  description:
    "Sayı kazandıran masa tenisi taktikleri: raketin kenarıyla vur, yan kenarları kullan, falso ver, rakibinden uzağa nişan al ve ortaya geri dön.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Masa tenisinde daha çok sayı kazanmanın en hızlı yolu **topu ortadan geri göndermeyi bırakmaktır**. Topu açılı göndermek için raketinin kenarıyla karşıla, rakibinin kapatmadığı tarafa nişan al ve her vuruştan sonra ortaya geri kay. Vururken raketini oynatarak **falso** ver ve rakibin vurur vurmaz hareket etmeye başla.",
  sections: [
    {
      heading: "1. Ortayla değil, kenarlarla vur",
      blocks: [
        {
          type: "p",
          text: "[GameLake'in masa tenisi oyununda](/tr/oyunlar/masa-tenisi-oyunu/) top raketinden, rakete değdiği yerin belirlediği bir açıyla çıkar. Orta onu dümdüz geri gönderir; bu da dünyanın en kolay karşılanan topudur. Kenara doğru gittikçe açı dikleşir; en uçta düz çizgiden yaklaşık 54 dereceye kadar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 150,
            hop: 150,
            shot: { u: 0.9 },
            maxWidth: 320,
          },
          alt: "Yukarıdan bir masa tenisi masası. Noktalı bir çizgi alttaki açık yeşil raketin sağ kenarından çıkıyor, fileyi dik bir açıyla geçiyor, sağ kenardan sekiyor (açık yeşil nokta) ve karşı tarafa, turuncu raketin epey soluna varıyor.",
          caption:
            "Oyunun fiziğiyle çizildi: raketinin sağ kenarından çıkan top kenardan seker ve ortadan çok uzağa varır.",
        },
        {
          type: "p",
          text: "Bunu kullanmak için topa erken git ve onun biraz yanında dur; böylece top raketin senin seçtiğin yerine değer. Topu son anda kovalamak neredeyse her zaman ortadan bir vuruş getirir.",
        },
      ],
    },
    {
      heading: "2. Rakibinden uzağa nişan al",
      blocks: [
        {
          type: "p",
          text: "Vurmadan önce öbür rakete bak. Soldaysa topu sağa gönder, sağdaysa sola. Rakibin o zaman masanın bütün genişliğini katetmek zorunda kalır ve ralli hızlandıkça bunu yapmak için daha az zamanı olur.",
        },
        {
          type: "p",
          text: "Hops'un Zor'da yaptığı da tam olarak budur: top senin raketinden uzağa uçsun diye onu bilerek ortadan uzakta karşılar. Hangi yöne eğildiğine bak, geleceğini görürsün.",
        },
      ],
    },
    {
      heading: "3. Kenarları oku",
      blocks: [
        {
          type: "p",
          text: "Dik giden top yan kenardan geldiği açıyla seker, tıpkı aynadan yansıyan ışık gibi. Yeni başlayanlar topun gittiği yere koşar ve top kenardan sekip giderken oraya varır. Bunun yerine sekişi gözünde canlandır ve topun **geri döneceği** yere git.",
        },
        {
          type: "tip",
          text: "**Öğret**'i aç; Hops topun bütün yolunu, geleceği yerde parlayan bir noktayı ve raketinin olması gereken yerde bir hayalet raketi senin için çizer. Birkaç ralliden sonra sekişleri kendin görmeye başlarsın. Yardımlı oyunlar antrenmandır, galibiyet sayılmaz.",
        },
      ],
    },
    {
      heading: "4. Topa kavis çizdirmek için falso ver",
      blocks: [
        {
          type: "p",
          text: "Gerçek masa tenisinde topa vururken onu sıyırmak dönmesini sağlar; dönüş de topun havada kaymasına ve masadan farklı sekmesine yol açar. Oyunda vuruş anında raketini yana oynatmak topa yan falso verir: top karşıya giderken kavis çizer ve kaydırma ne kadar hızlıysa kavis o kadar büyük olur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 120,
            hop: 150,
            shot: { u: 0, swipe: 320 },
            maxWidth: 320,
          },
          alt: "Noktalı bir çizgi açık yeşil raketin ortasından çıkıyor ve masayı geçerken giderek sağa kıvrılıyor; turuncu raketin sağına varıyor.",
          caption:
            "Ortadan, sağa hızlı bir kaydırmayla vuruş: top düz başlar ve giderken uzaklaşarak kıvrılır.",
        },
        {
          type: "ul",
          items: [
            "Falso en iyi, düz gibi görünen bir vuruşla işe yarar: rakibin topun gittiği yere geçer, top da ondan uzağa kıvrılır.",
            "Kenara çarpan top falsosunun çoğunu kaybeder ve biraz geri kıvrılır.",
            "Sana gelen top falsoluysa onun düz çizgisinde durma: kavisin götürdüğü yerde karşıla.",
          ],
        },
      ],
    },
    {
      heading: "5. Ortaya geri dön",
      blocks: [
        {
          type: "p",
          text: "Her vuruştan sonra raketini kendi ucunun ortasına doğru geri kaydır. Ortadan iki tarafa gönderilen topa da yetişebilirsin; köşeden ise iyi tek bir açı seni yener. Hops bunu her seviyede yapar, bu yüzden basit bir düz vuruşla onu yakalamak bu kadar zordur.",
        },
      ],
    },
    {
      heading: "6. Ralli hızlandıkça erken hareket et",
      blocks: [
        {
          type: "p",
          text: "Rallideki her vuruş topu biraz hızlandırır, bu yüzden sayıların çoğu uzun rallilerde kazanılıp kaybedilir. Topun nereye gittiğini görmeyi beklemek yerine rakibin topa dokunduğu anda hareket etmeye başla. Telefonda kısa sürüklemeler yeter: raket parmağından biraz daha hızlı hareket eder, yani bütün ekranı süpürmeden masayı kapatabilirsin.",
        },
        {
          type: "table",
          head: ["Seviye", "Hops nasıl oynar"],
          rows: [
            [
              "Kolay",
              "Tepkisi yavaş ve topu sık sık yanlış hesaplar: açıları öğrenmek için iyi bir yer.",
            ],
            [
              "Orta",
              "Dengeli bir maç: biraz nişan alır, arada bir falso verir.",
            ],
            ["Zor", "Hızlı tepki verir, senden uzağa nişan alır ve falso için kaydırır."],
          ],
        },
      ],
    },
    {
      heading: "7. Amaçlı servis at",
      blocks: [
        {
          type: "p",
          text: "Servisinde rakibinin raketinden uzak bir yere hizalan ve servis atarken hareket et: servis, raketinin hareketinin bir kısmını falso olarak alır. Gerçek bir maçta fileye yakın seken kısa, alçak bir servise hücum etmek sert ve yüksek bir servise göre daha zordur. Her iki durumda da servisi ralliyi başlatmanın bir yolu olarak değil, rallinin ilk vuruşu olarak düşün.",
        },
        {
          type: "p",
          text: "Retro bir meydan okuma mı istiyorsun? Kare raketleri ve büyük piksel rakamlarıyla siyah beyaz bir oyun salonu ekranı için **Klasik görünüm**'ü aç; fizik aynı kalır. Hazır olunca da açılarını online'a taşı ve bir arkadaşınla gerçek zamanlı oyna. Kurallar ve puanlama için [masa tenisi kuralları](/tr/rehberler/masa-tenisi-kurallari/) yazısına bak.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 200,
            hop: 230,
            shot: { u: -0.7 },
            classic: true,
            maxWidth: 300,
          },
          alt: "Aynı masa siyah beyaz: beyaz dikdörtgen raketler, kesikli bir file ve alttaki raketin sol kenarından çıkıp sol duvardan seken noktalı bir çizgi.",
          caption: "Klasik görünüm: aynı oyun, retro oyun salonu ekranı.",
        },
      ],
    },
  ],
  faq: [
    [
      "Masa tenisinde nasıl hızla gelişilir?",
      "Açı yaratmak için raketin kenarlarıyla vur, rakibinden uzağa nişan al ve her vuruştan sonra ortaya dön. Kolay ya da Orta'daki Hops gibi istikrarlı bir rakibe karşı çalışmak bu alışkanlıkları çabucak kazandırır.",
    ],
    [
      "Masa tenisi topuna nasıl falso verilir?",
      "Gerçek masa tenisinde topa düz vurmak yerine raketle onu sıyırırsın. GameLake oyununda vuruş anında raketini yana oynatırsın; kaydırma ne kadar hızlıysa top o kadar kavis çizer.",
    ],
    [
      "Zor'da Hops nasıl yenilir?",
      "Topa erken git, raketinin kenarıyla onu Hops'un raketinden uzak tarafa gönder ve ilk tahmini yanlış çıksın diye kenar sekişleriyle falsoyu kullan. Uzun ralliler hızlanır, o yüzden o vurur vurmaz hareket etmeye başla.",
    ],
    [
      "Top neden sürekli hızlanıyor?",
      "Rallideki her vuruş, en yüksek hıza kadar biraz hız ekler, bu yüzden uzun ralliler zorlaşır. Hız her yeni serviste sıfırlanır.",
    ],
    [
      "Yardımlı oyunlar sayılır mı?",
      "Hayır. Öğret açıkken Hops sana nereye gideceğini gösterir ve oyun biraz yavaşlar, bu yüzden bu oyunlar antrenmandır; galibiyetlerine ve sıralamaya yazılmaz.",
    ],
  ],
  related: [
    "how-to-play-ping-pong",
    "ping-pong-vs-table-tennis",
    "brick-breaker-tips",
    "asteroid-game-tips",
  ],
};

export default article;
