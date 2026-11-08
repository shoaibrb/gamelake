import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-air-hockey",
  slug: "air-hockey-kurallari",
  game: "airhockey",
  title: "Air Hockey Kuralları: Nasıl Oynanır, Nasıl Gol Atılır?",
  seoTitle: "Air Hockey Kuralları: Nasıl Oynanır? | GameLake",
  description:
    "Basitçe air hockey kuralları: masa, raketler ve disk, gollerin sayılması, servis, 7 saniye kuralı, fauller ve 7 sayılık bir oyunun nasıl kazanıldığı.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Air hockey'de (hava hokeyi) iki oyuncu bir masanın iki ucunda durur ve raketleriyle diski rakibin kalesine sokmaya çalışır. **Her gol bir sayıdır ve 7 sayıya ilk ulaşan oyunu kazanır.** Diske yalnızca kendi yarında vurabilirsin, golü yiyen oyuncu sıradaki servisi yapar ve diske elle dokunmak fauldür.",
  sections: [
    {
      heading: "Masa, raketler ve disk",
      blocks: [
        {
          type: "p",
          text: "Air hockey masası, kenarları bantlı ve küçücük deliklerle dolu pürüzsüz bir yüzeydir. Bir fan bu deliklerden yukarı hava üfler; böylece disk ince bir hava yastığının üstünde yüzer ve neredeyse hiç sürtünmeden kayar. Her iki uç bandın ortasında yarık biçiminde bir kale ve masayı her oyuncuya bir tane düşecek şekilde iki yarıya bölen bir **orta çizgi** vardır.",
        },
        {
          type: "p",
          text: "Her oyuncu bir **raket** tutar (striker, mallet ya da kaleci de denir) ve vurduğun yuvarlak, yassı parçaya **disk** (puck) denir. GameLake'in sürümünde masa ışıl ışıl neon bir arena, senin raketin parlak açık yeşil olan, Hops'unki pembe olan, disk de inci adı verilen inci beyazı bir parçadır, ama oyun aynı şekilde oynanır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [250, 690],
            hop: [250, 110],
            puck: [250, 560],
            zones: [[6, 404, 488, 390]],
            maxWidth: 300,
          },
          alt: "Dikey bir air hockey masası. Alt yarı açık yeşil gölgeli: burası senin yarın, açık yeşil raketin kalenin önünde. Hops'un pembe raketi üstteki kaleyi koruyor, inci de orta çizginin senin tarafında duruyor.",
          caption:
            "Gölgeli yarı senin: diske yalnızca orada vurabilirsin. Hops üstteki kaleyi savunuyor.",
        },
      ],
    },
    {
      heading: "Bir oyun nasıl oynanır?",
      blocks: [
        {
          type: "ol",
          items: [
            "**Başlangıç.** İlk servisi bir başlama vuruşu ya da yazı tura belirler. GameLake'te inci her zaman önce senin tarafında başlar.",
            "**Diski öbür kaleye at.** Raketinle düz ya da yan bantlardan sektirerek vur. Disk kaleye düştüğünde gol sayılır.",
            "**Kendi kaleni savun.** Şutların arasında raketini diskle kalen arasında tut.",
            "**Golden sonra golü yiyen servis yapar.** Disk onun tarafına gelir ve onu yeniden oyuna sokar.",
            "**7'ye ilk ulaşan kazanır.** Resmî kurallarda standart oyun yedi sayıdır ve GameLake'teki her maç da bu uzunluktadır.",
          ],
        },
        {
          type: "tip",
          text: "Hemen denemek ister misin? Kaplumbağa Hops'a karşı [ücretsiz Air Hockey oyna](/tr/oyunlar/air-hockey/). Kolay'da yavaştır ve çoğu zaman bir adım geç kalır, öğrenmek için iyi bir yer.",
        },
      ],
    },
    {
      heading: "Resmî air hockey kuralları, sade bir dille",
      blocks: [
        {
          type: "p",
          text: "ABD'deki turnuvalar, ABD Hava Masası Hokeyi Derneği'nin (USAA) kurallarına göre oynanır. Arkadaşça bir oyun için hepsine gerek yok, ama şunları bilmeye değer:",
        },
        {
          type: "table",
          head: ["Kural", "Anlamı"],
          rows: [
            [
              "7 sayılık oyun",
              "Yedi sayıya ilk ulaşan oyunu kazanır. Maçlar çoğu zaman birkaç oyun olarak oynanır.",
            ],
            [
              "Kendi yarında kal",
              "Raketin orta çizginin biraz üstüne uzanabilir, ama asla tamamen geçemez.",
            ],
            [
              "Yedi saniye kuralı",
              "Disk senin tarafına geçtiğinde onu orta çizginin öbür yanına göndermek için yedi saniyen var. Daha uzun tutmak fauldür (maçtaki ilki uyarıyla geçer).",
            ],
            [
              "Ne gol sayılır",
              "Disk kaleye düşmelidir. Kale ağzından geri seken disk sayılmaz.",
            ],
            [
              "Golden sonra servis",
              "Golü yiyen oyuncu sıradaki servis için diski alır.",
            ],
            [
              "Elle dokunmak yok",
              "Diske elinle, kolunla ya da vücudunla dokunmak fauldür.",
            ],
            [
              "Üstünden bastırmak yok",
              "Diski hapsetmek için raketi üstüne koymak fauldür.",
            ],
            [
              "Ceza",
              "Normal bir faulde disk rakibe geçer. Ağır fauller (örneğin bir golü elle durdurmak) rakibe kalene serbest bir şut hakkı verir.",
            ],
          ],
          caption: "Air hockey için USAA kurallarının ana noktaları.",
        },
        {
          type: "p",
          text: "GameLake, ekranda önemli olan kısımları korur: 7 sayılık oyun, kendi yarın, inci kale ağzına girince sayılan goller ve golü yiyene geçen servis. Diske dokunacak bir el ve şut saati yok, yani şutunu hazırlarken acele etmene gerek yok.",
        },
      ],
    },
    {
      heading: "Nerede durmalı: savunma çizgisi",
      blocks: [
        {
          type: "p",
          text: "Oyun kazandıran ilk alışkanlık nerede beklediğindir. **Kalenin ortasından** **diske** uzanan bir çizgi düşün ve kalenden biraz önde, bu çizginin üstünde dur. Böylece her düz şut raketinden geçmek zorunda kalır ve bant vuruşunu kesmek için de biraz kayman yeter.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [226, 686],
            hop: [104, 186],
            puck: [132, 252],
            guardLine: true,
            spots: [[226, 686]],
            maxWidth: 300,
          },
          alt: "Hops sol üstten inciye vurmak üzere. Kalenin ortasından inciye kesikli bir çizgi uzanıyor; açık yeşil raketin bu çizginin üstünde, kalenin biraz önünde, açık yeşil bir halkanın içinde duruyor.",
          caption:
            "Kalenin ortasından diske uzanan çizgide, biraz önde dur.",
        },
        {
          type: "p",
          text: "Fazla önde durursan bir bant vuruşunun arkana geçmesine yer bırakırsın; tam kale çizgisinde durursan tepki verecek zamanın kalmaz. Kaleden bir iki raket boyu önde durmak iyi bir başlangıçtır.",
        },
      ],
    },
    {
      heading: "Diske nasıl vurulur?",
      blocks: [
        {
          type: "p",
          text: "Raket vuruşu bir çarpışma gibi işler: disk raketin hızını alır. Diske hafifçe dokunmak onu sadece biraz iter; **içinden geçerek vurmak** onu uçurur. Bu hem gerçek masada hem de raketin hareketinin incinin hareketine dönüştüğü GameLake fiziğinde geçerlidir. Yeterince sert vurursan bu bir **güçlü şut** olur: inci kehribar rengi parlar, arkasında iz bırakır ve hızı km/sa olarak görünür.",
        },
        {
          type: "ul",
          items: [
            "**Diskin arkasına geç**, yani gitmesini istediğin yerin ters tarafına; sonra hedefe doğru diskin içinden geç.",
            "Düz bir şut için **raketin ortasıyla vur**. Sıyırarak vurursan disk açılı gider.",
            "**Kavis için vururken yana doğru kaydır.** GameLake'in oyununda bu süpürme hareketi inciye falso verir ve inci yolda kavis çizer; falso giderek azalır, banda çarpınca da neredeyse tamamen gider.",
            "**Diski orta çizginin ötesine kovalama.** Zaten oraya geçemezsin; vur, sonra savunma çizgine geri kay.",
            "**Diski asla kendi kalene doğru itme.** Disk raketinin arkasındaysa önce etrafından dolaş.",
          ],
        },
        {
          type: "tip",
          text: "Nerede duracağından ya da ne atacağından emin değil misin? Oyunda **Öğret**'i aç: Hops raketinin duracağı yeri işaretler, iyi bir şut için incinin yolunu çizer ve nedenini tek cümleyle söyler. Yardımlı maçlar antrenmandır ve kayıtlarına sayılmaz.",
        },
      ],
    },
    {
      heading: "İki oyuncu, online oyun ve Parti modu",
      blocks: [
        {
          type: "p",
          text: "GameLake'te aynı ekranda bir arkadaşınla da oynayabilirsin. **2 oyuncu**'yu seç: telefonda biriniz alttaki, diğeri üstteki raketi sürükler; bilgisayarda 1. oyuncu fareyi ya da W A S D'yi, 2. oyuncu ok tuşlarını kullanır. Kurallar aynıdır ve 7'ye ilk ulaşan kazanır.",
        },
        {
          type: "p",
          text: "Yanında olmayan biriyle oynamak için **Çevrimiçi**'yi seç. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; istersen bir arkadaşını özel bir masa bağlantısı ya da koduyla davet edebilirsin. Maç gerçek zamanlı ve bire birdir; kurallar aynı, yine 7'ye ilk ulaşan kazanır.",
        },
        {
          type: "p",
          text: "Daha çılgın bir şey istersen Hops'a karşı **Parti** modunu dene. Masada parlayan jetonlar belirir; inciyi birinden geçirince bir güç kazanırsın: **İki inci** (12 saniyeliğine ikinci bir inci), **Dev kale** (rakibin kalesi 10 saniye genişler) ya da **Kalkan** (kalenin önünde 10 saniye boyunca bir şutu durduran bir engel). Normal maçlarda güç yoktur.",
        },
        {
          type: "tip",
          text: "Telefonda mı oynuyorsun? Masayı büyütmek için tam ekrana geç. Maç kazanıldığında da maçı bitiren gol ağır çekimde yeniden oynatılır; geçmek için dokun.",
        },
      ],
    },
  ],
  faq: [
    [
      "Air hockey'de kazanmak için kaç sayı gerekir?",
      "Yedi. Resmî kurallarda yedi sayıya ilk ulaşan oyunu kazanır; GameLake maçları da 7'ye kadar sürer.",
    ],
    [
      "Air hockey'de 7 saniye kuralı nedir?",
      "Disk orta çizginin senin tarafına geçtiğinde onu geri göndermek için yedi saniyen vardır. Daha uzun tutmak fauldür ve disk rakibe geçer (maçtaki ilki yalnızca uyarıdır).",
    ],
    [
      "Air hockey'de golden sonra kim servis yapar?",
      "Golü yeni yiyen oyuncu. Sıradaki servis için disk onun tarafına gelir.",
    ],
    [
      "Air hockey'de orta çizgi geçilebilir mi?",
      "Raketin onun biraz üstüne uzanabilir ama orta çizgiyi asla tamamen geçemez. GameLake'in oyununda raketin kendi yarında kalır.",
    ],
    [
      "Diske elle dokunmak faul mü?",
      "Evet. Buna palming denir ve diske vücudunun herhangi bir yeriyle dokunmak fauldür. Raketi diskin üstüne koymak (topping) da fauldür.",
    ],
    [
      "Arkadaşımla online air hockey oynayabilir miyim?",
      "Evet. [GameLake'in Air Hockey oyununda](/tr/oyunlar/air-hockey/) Çevrimiçi'yi seç, sonra rakip arayan bir sonraki kişiyle oynamak için Hızlı eşleşme'ye bas ya da arkadaşını özel bir masa bağlantısıyla davet et. Maçlar gerçek zamanlıdır ve 7'ye kadar sürer.",
    ],
  ],
  related: [
    "air-hockey-tips",
    "air-hockey-history",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
