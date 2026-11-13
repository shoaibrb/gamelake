import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ping-pong-tips",
  slug: "masa-tenisi-taktikleri",
  game: "tabletennis",
  title: "Masa Tenisi Taktikleri: Daha Çok Sayı Nasıl Kazanılır?",
  seoTitle: "Masa Tenisi Taktikleri: Açı, Falso, Hops | GameLake",
  description:
    "Sayı kazandıran masa tenisi taktikleri: raketin güvenli ortası, bitirici kenar, topspin ve backspin, smaç göstergesi ve Tur rakiplerini yenmenin yolları.",
  published: "2026-11-01",
  updated: "2026-11-13",
  answer:
    "Masa tenisinde daha çok sayı kazanmanın en hızlı yolu **önce topu masada tutmak, bitirici vuruşu sonra aramaktır**. Güvenli dönüşler için raketin ortasını, topu açığa göndermek istediğinde kenarını kullan; rakibinin kapatmadığı tarafa nişan al ve her vuruştan sonra ortaya dön. **Topspin ile backspin'i** karıştır, smacı da iyi yerleştiğin bir topa sakla.",
  sections: [
    {
      heading: "1. Ortayla oyna, kenarı bilerek kullan",
      blocks: [
        {
          type: "p",
          text: "[GameLake'in masa tenisi oyununda](/tr/oyunlar/masa-tenisi-3d/) topun raketine nerede değdiği önemlidir. Orta, masaya rahatça düşen güvenli bir dönüştür. Kenar topu açığa gönderir; sayılar böyle kazanılır ama toplar da böyle masanın dışına gider. Zorlandığında ya da baskı altındayken ortayı, iyi yerleştiğinde kenarı kullan.",
        },
        {
          type: "p",
          text: "Kural öğrenmeden hızlı ralliler mi istiyorsun? Arcade oyunumuz [Ping Pong](/tr/oyunlar/masa-tenisi-oyunu/) ile oyna: raketini kaydır, kenarıyla topa açı ver ve Hops'a, aynı cihazda bir arkadaşına ya da online birine karşı oyna.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            you: { x: 10 },
            rival: -45,
            shots: [{ u: 0.75, color: "lime" }],
            maxWidth: 360,
          },
          alt: "Oyunun 3D görünümü: raketin ortanın biraz sağında, rakibin raketi en solda. Açık yeşil noktalı bir atış raketinin sağ tarafından çıkıyor ve rakipten uzakta, karşı yarının sağ ucunda derine düşüyor; sektiği yerde bir halka var.",
          caption:
            "Oyunun fiziğiyle çizildi: raketinin sağ tarafından çıkan top açığa ve derine gider, solda duran rakipten uzağa.",
        },
        {
          type: "p",
          text: "Kenarı bilerek kullanmak için topa erken git ve biraz yanında dur; böylece top raketinin seçtiğin yerine değer. Topu son anda kovalarsan raketin o an orada olan kısmıyla vurursun.",
        },
      ],
    },
    {
      heading: "2. Rakibinden uzağa nişan al",
      blocks: [
        {
          type: "p",
          text: "Vurmadan önce öbür rakete bak. Soldaysa topu sağa gönder, sağdaysa sola. Böylece rakibin masanın bütün genişliğini koşmak zorunda kalır ve ralli hızlandıkça bunun için daha az zamanı olur.",
        },
        {
          type: "p",
          text: "Tur'da bunu en çok sınayan baykuş Hoot'tur: her şeyi geri çevirir, o yüzden sabırlı ol ve bir boşluk açılana kadar topu bir yandan öbürüne gönder.",
        },
      ],
    },
    {
      heading: "3. Sekmeyi oku",
      blocks: [
        {
          type: "p",
          text: "Topun yüksekliği vardır ve vurmadan önce senin tarafında seker; o yüzden topun şu anki yerini kovalama, nereye sekeceğine ve raketine nereden yükseleceğine bak. Senin tarafında iki sekme sayıyı kaybettirir, beklemek yerine erken hareket et. Topu arkada beklemek zorunda da değilsin: öne çık ve topu sekmeden hemen sonra erken karşıla, rakibine daha az zaman kalsın. Topspin hızlı ve derin gelir, backspin kısa kalır.",
        },
        {
          type: "tip",
          text: "**Öğret**'i aç; Hops topun nerede sekeceğini ve raketini koyman gereken parlayan halkayı gösterir. Birkaç ralliden sonra sekmeyi kendin okumaya başlarsın.",
        },
      ],
    },
    {
      heading: "4. Falso kullan: topspin, backspin ve yan falso",
      blocks: [
        {
          type: "p",
          text: "Gerçek masa tenisinde topu sıyırmak onu döndürür ve dönüş topun uçuşunu ve sekmesini değiştirir. Oyunda falso vuruş hareketinden gelir: vururken raketi topa doğru ileri it (yukarı kaydır, ↑'yi basılı tut ya da fareyi yukarı götür), **topspin** olur: top daha hızlı, alçak ve derin gider. Vururken geri çek (↓), **backspin** olur: daha yavaş, daha yüksek bir kavisle gider ve daha kısa düşer. Vururken raketi yana oynatmak **yan falso** verir ve top kavis çizer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            view: "side",
            shots: [
              { u: 0, top: 1, color: "pink", label: "Topspin" },
              { u: 0, top: 0, color: "cyan", label: "Düz" },
              { u: 0, top: -1, color: "lime", label: "Backspin" },
            ],
            maxWidth: 440,
          },
          alt: "Yandan görülen masa, ortada file. Soldaki raketinden üç atış çıkıyor: topspin (pembe) en alçaktan uçup en derine düşüyor, düz vuruş (camgöbeği) ortada kalıyor, backspin (açık yeşil) en yüksek kavisi çizip en kısaya, filenin hemen gerisine düşüyor.",
          caption:
            "Oyunun fiziğiyle çizildi: topspin alçak geçip derine düşer; backspin daha yükseğe çıkar ve kısa kalır.",
        },
        {
          type: "ul",
          items: [
            "Karıştır: derin bir topspin'in ardından kısa bir backspin, rakibini yanlara olduğu kadar ileri geri de koşturur.",
            "Yan falso, düz görünen bir vuruşta en iyi işler: rakibin topun gittiği yere gider, top ondan uzağa kıvrılır.",
            "Her vuruşu falsolu atan yengeç Pinch'e karşı topun düz çizgisinde bekleme: nereye kıvrıldığına bak ve onu orada karşıla.",
          ],
        },
      ],
    },
    {
      heading: "5. Ortaya geri dön",
      blocks: [
        {
          type: "p",
          text: "Her vuruştan sonra raketini kendi tarafının ortasına geri kaydır. Ortadan iki yana giden topa da yetişirsin; köşedeyken tek bir açık top seni yener. Telefonda başparmağını masanın altındaki şeritte kaydır, böylece parmağın hiç topu kapatmaz.",
        },
      ],
    },
    {
      heading: "6. Rakibini tanı",
      blocks: [
        {
          type: "p",
          text: "Her Tur rakibinin bir tarzı vardır ve yükseldikçe rakipler güçlenir. Tarzı fark edersen ne yapacağını bilirsin:",
        },
        {
          type: "table",
          head: ["Rakip", "Tarz", "Ne yapmalı"],
          rows: [
            ["Penguen Pip", "Her şeyden biraz", "Isın: güvenli dönüşleri ve falsoyu çalış."],
            ["Yengeç Pinch", "Her vuruşu falsolu", "Topun düz çizgisine değil, nereye kıvrıldığına bak."],
            ["Baykuş Hoot", "Her şeyi geri çevirir", "Sabırlı ol ve açılara oyna."],
            ["Kurbağa Zap", "Yüksek toplara smaç", "Vuruşlarını alçak tut."],
            ["Tilki Dash (ilerleyen maçlarda)", "Kısa stop toplar", "Fileye yakın düşen toplara hazır ol."],
            ["DJ Octo (her 5. maç)", "Patron, 3 setin en iyisi", "Temponu ayarla: kaybedilen bir set, kaybedilen maç değildir."],
          ],
        },
      ],
    },
    {
      heading: "7. Göstergeyi doldur, sonra smaç at",
      blocks: [
        {
          type: "p",
          text: "Bir rallideki her dönüşün güç göstergeni doldurur. Dolunca **SMAÇ**'a dokun (ya da S'ye bas), sıradaki vuruşun geri çevrilmesi çok zor, hızlı ve derin bir smaç olur. Boşa harcama: ralliyi sürdür, iyi yerleştiğin bir topu seç ve rakibinden uzağa gönder.",
        },
        {
          type: "p",
          text: "Her Tur galibiyeti 1 ila 3 yıldız getirir: rakibin set başına ortalama 3 ya da daha az sayı alırsa 3, 6 ya da daha az alırsa 2. Tur haritasında ulaştığın her maçı yeniden oynayıp yıldızları toplayabilirsin. Kurallar ve puanlama için [masa tenisi nasıl oynanır](/tr/rehberler/masa-tenisi-kurallari/) yazımıza bak.",
        },
        {
          type: "p",
          text: "Daha hızlı bir şey mi istiyorsun? [Ping Pong](/tr/oyunlar/masa-tenisi-oyunu/) arcade sürümü: sayılacak sekme yok, yukarıdan görünen hızlı ralliler var. Hops'a karşı kolay, orta ya da zor seviyede ya da bir arkadaşınla oyna.",
        },
      ],
    },
  ],
  faq: [
    [
      "Masa tenisinde nasıl hızlı gelişilir?",
      "Topu raketin ortasıyla masada tut, rakibinden uzağa nişan al, her vuruştan sonra ortaya dön ve topspin ile backspin'i karıştırmaya başla. Kolay ya da Orta seviyede Hops'a karşı çalışmak bu alışkanlıkları çabucak kazandırır.",
    ],
    [
      "Masa tenisi topuna nasıl falso verilir?",
      "Gerçek masa tenisinde topa düz vurmak yerine raketle sıyırırsın. GameLake'teki oyunda falso vuruş hareketinden gelir: topspin için raketi topa doğru ileri itersin, backspin için geri çekersin; yan falso için raketi yana oynatırsın, top kavis çizer.",
    ],
    [
      "Tur'da nasıl 3 yıldız alınır?",
      "Rakibin set başına ortalama 3 ya da daha az sayı alırken kazan. Onu 6 ya da daha az sayıda tutarsan 2 yıldız alırsın, her galibiyet en az 1 yıldız getirir. Ulaştığın her maçı Tur haritasından yeniden oynayabilirsin.",
    ],
    [
      "Smaç göstergesi nedir?",
      "Bir rallideki dönüşlerinle dolan bir güç göstergesi. Dolunca SMAÇ'a dokun (ya da S'ye bas), sıradaki vuruşun geri çevrilmesi çok zor, hızlı ve derin bir smaç olur.",
    ],
    [
      "Yardımlı oyunlar sayılır mı?",
      "Hayır. Öğret açıkken Hops topun nerede sekeceğini ve raketini nereye koyacağını gösterir; bu yüzden o oyunlar alıştırmadır ve sıralamaya girmez.",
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
