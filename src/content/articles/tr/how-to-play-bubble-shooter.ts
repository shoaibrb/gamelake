import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "balon-patlatma-nasil-oynanir",
  game: "bubbleshooter",
  title: "Balon Patlatma Nasıl Oynanır? Kurallar ve İpuçları",
  seoTitle: "Balon Patlatma Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Yeni başlayanlar için Balon Patlatma kuralları: nişan, üçlü eşleştirme, düşen balonlar ve cepler, hedefler, özel balonlar, güçlendiriciler, yıldızlar.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "Balon Patlatma'da ekranın altındaki fırlatıcıyla nişan alır ve renkli balonları yukarıdaki tahtaya atarsın. Balon değdiği yere yapışır ve **aynı renkten üç ya da daha fazla** balonla birleşince hepsi patlar. Tutunacak yeri kalmayan balonlar puan ceplerine **düşer** ve ekstra puan getirir. Her bölümde **sınırlı sayıda atışın** ve bir **hedefin** var: tahtayı temizle, mahsur kalan yavru kaplumbağaları kurtar, belli sayıda balon düşür ya da bir puana ulaş.",
  sections: [
    {
      heading: "Amaç",
      blocks: [
        {
          type: "p",
          text: "Ekranın üstünden bir balon kümesi sarkar ve her bölüm onunla ne yapacağını söyler. Fikir 1994 yapımı Puzzle Bobble atari oyununa dayanır ve o günden beri sayısız versiyonu çıktı. Bu rehber, sakin gece mavisi bir tahtada sonsuz bölümle oynanan [GameLake'in Balon Patlatma oyununun](/tr/oyunlar/balon-patlatma/) kurallarını anlatıyor. Hedef ve kalan atışların üstte görünür:",
        },
        {
          type: "ul",
          items: [
            "**Tahtayı temizle:** bütün balonları patlat ya da düşür.",
            "**Yavruları kurtar:** yavru kaplumbağalar balonlarda mahsur kalmış. Her birini, onu tutan şeyi keserek düşür.",
            "**Balon düşür:** belli sayıda balonu yerinden kopar.",
            "**Puan topla:** atışların bitmeden gösterilen puana ulaş.",
          ],
        },
        {
          type: "p",
          text: "Hedef ne olursa olsun bütün tahtayı temizlemek her zaman kazandırır. Önce atışların biterse ya da bir balon fırlatıcının yanındaki çizginin altına inerse bölümü kaybedersin. Kazandığında elinde kalan atışlar bonus getirir.",
        },
      ],
    },
    {
      heading: "Nişan alma ve atış",
      blocks: [
        {
          type: "ul",
          items: [
            "**Nişan almak** için fırlatıcının üstünde herhangi bir yere sürükle. Noktalı bir çizgi balonun nereden geçeceğini gösterir.",
            "**Atmak** için bırak. Dokunmatik ekranda en alttaki şeritte parmağını sağa sola kaydırıp orada da bırakabilirsin; böylece başparmağın nişan çizgisini hiç kapatmaz. Bilgisayarda ok tuşlarıyla nişan alıp boşluk tuşuyla at.",
            "Düz vuramadığın balonlara ulaşmak için atışları yan duvarlardan **sektir**. Nişan çizgisi sekmeyi gösterir.",
            "Balon başka bir balona ya da tavana değene kadar uçar, sonra en yakın boşluğa yapışır.",
          ],
        },
        {
          type: "p",
          text: "Tahta bal peteği gibi dizilir: 9 balonluk sıralar, yarım balon sağa kaymış 8 balonluk sıralarla sırayla gelir, yani her balon en fazla altı balona değebilir.",
        },
      ],
    },
    {
      heading: "Üçlü eşleştirme: balonlar nasıl patlar?",
      blocks: [
        {
          type: "p",
          text: "Balonun **aynı renkten** balonlara değerek yerleşince, yeni balon dahil bağlı bütün grubu say. Üç ya da daha fazlaysa grup patlar. İki yetmez: balon orada kalır, ama bu ileride bir üçlünün başlangıcı olarak işe yarayabilir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "Renkli balonlarla dolu bir tahta. Fırlatıcıda damla sembollü mavi bir balon var ve iki mavi balonun yanındaki boşluğa nişan alınmış. Yeni balon ve değdiği iki mavi balon açık yeşil halkayla işaretli.",
          caption:
            "Mavi balon iki mavinin yanına yerleşir. Bu üçlü bir grup yapar, yani üçü de patlar.",
        },
        {
          type: "p",
          text: "GameLake'te balonlar gece tahtasında yumuşakça parlar ve her rengin kendi sembolü vardır: gül pembesi kalp, bal rengi yıldız, açık yeşil yaprak, gök mavisi damla, leylak rengi ay ve şeftali rengi çiçek. Yani balonları renk kadar şekle göre de eşleştirebilirsin.",
        },
      ],
    },
    {
      heading: "Düşen balonlar ve puan cepleri",
      blocks: [
        {
          type: "p",
          text: "Bir patlamadan sonra, başka balonlar aracılığıyla tavana bağlı olmayan bütün balonlar tahtadan düşer. Renkleri önemli değildir. Düşen balonlar patlayanlardan daha değerlidir ve büyük bölümler bu sayede hızla temizlenir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "Yedi balonluk bir salkımın üstteki iki mavi balona asılı durduğu bir tahta. Atış açık yeşil halkalı üçlü bir mavi grup tamamlıyor; altta asılı yedi balon kesik turuncu çizgilerle işaretli.",
          caption:
            "Üç maviyi patlatmak (açık yeşil) alttaki yedi balonu serbest bırakır (kesik turuncu). Her biri puan getirir ve ekstra puan veren bir cebe düşer.",
        },
        {
          type: "p",
          text: "Düşen balonlar alttaki **beş puan cebine** iner; soldan sağa **100, 250, 500, 250 ve 100** puan değerindedir. Bir balon, biraz sekmeyle birlikte aşağı yukarı asılı olduğu yerin altına düşer; bu yüzden ortadan düşürülen salkımlar genelde en çok puanı getirir.",
        },
      ],
    },
    {
      heading: "Atışlar, tavan ve çizgi",
      blocks: [
        {
          type: "p",
          text: "Her bölümün sağ üstte gösterilen sabit bir **atış** sayısı vardır. Bir şey patlatanlar dahil her atış sayılır; bu yüzden en kolay yere değil, hedefe göre oyna.",
        },
        {
          type: "p",
          text: "İleriki bölümlerde **tavan iner**: birkaç atışta bir bütün tahta bir sıra aşağı kayar. Kolay'da bu 20. bölümde, Orta'da 8. bölümde başlar; Zor'da ise ilk bölümden itibaren olur. Bir balon çizginin altına inerse bölümü kaybedersin. O yüzden tahtanın ortalama yüksekliğine değil, **en alttaki** balonlarına dikkat et: ortadan sarkan tek bir dizi çizgiye ilk ulaşan olur.",
        },
      ],
    },
    {
      heading: "Değiştirme ve sıradaki balon",
      blocks: [
        {
          type: "p",
          text: "**Sıradaki** balonu her zaman fırlatıcının yanında görürsün. İkisini değiştirmek için fırlatıcıya dokun (ya da klavyede S'ye bas). Değiştirmek bedavadır ve atmadan önce istediğin kadar yapabilirsin.",
        },
        {
          type: "p",
          text: "Fırlatıcı yalnızca **tahtada hâlâ olan** renkleri yükler. Bir rengin son balonunu temizleyince o renk gelmez olur; yani renkler azaldıkça bölümün sonu kolaylaşır.",
        },
      ],
    },
    {
      heading: "Özel balonlar",
      blocks: [
        {
          type: "p",
          text: "Özel balonlar bölümlerde ilerledikçe birkaç birkaç gelir, her zorlukta aynı sırayla:",
        },
        {
          type: "table",
          head: ["Balon", "Ne yapar", "İlk görüldüğü yer"],
          rows: [
            ["Bomba", "Atışın ona değdiğinde ya da yanındaki bir balon patladığında çevresindeki iki halka balonu patlatır", "2. bölüm"],
            ["Gökkuşağı", "Her renk grubuna katılır, yani her renkte üçlüyü tamamlar", "4. bölüm"],
            ["Yıldız", "Ona hangi renkle vurursan tahtadaki o renkten bütün balonları patlatır", "6. bölüm"],
            ["Buz", "Donmuştur: yanında bir balon patlayıp onu çözene kadar hiçbir şeyle eşleşmez", "8. bölüm"],
            ["Zincirli", "Bağı kesilse bile yanında bir balon patlayana kadar tek başına tutunur", "14. bölüm"],
          ],
          caption: "Patron bölümlerinde ve Günlük'te genelde daha çok olur.",
        },
      ],
    },
    {
      heading: "Güçlendiriciler",
      blocks: [
        {
          type: "p",
          text: "Güçlendiriciler, balon yerine yüklediğin özel atışlardır. Tahtanın altındaki bir tepside durur: yüklemek için birine dokun ya da bilgisayarda 1 ile 4 arasına bas. Birkaç tane ile başlarsın ve fazlasını yalnızca oynayarak kazanırsın. Satın alınacak hiçbir şey yok.",
        },
        {
          type: "table",
          head: ["Güçlendirici", "Ne yapar"],
          rows: [
            ["Ateş topu", "Duvarlardan sekerek yolundaki bütün balonları yakıp geçer"],
            ["Bomba", "Düştüğü yerdeki balonları patlatır"],
            ["Gökkuşağı", "Dokunduğu bütün renk gruplarını patlatır"],
            ["Uzun nişan", "4 atış boyunca tam nişan çizgisini ve balonun düşeceği yeri gösterir"],
          ],
        },
        {
          type: "p",
          text: "Güçlendiricileri bir bölümü ilk kez **3 yıldızla** bitirince, **her 5. bölümü** bitirince ve **Günlük**'ü kazanınca alırsın.",
        },
      ],
    },
    {
      heading: "Sonsuz bölümler, zorluk ve Günlük",
      blocks: [
        {
          type: "p",
          text: "Son bölüm yok. Kolay, Orta ve Zor'un her biri 1, 2, 3 diye giden kendi bölüm yolculuğudur; ilerlemen ve yıldızların her biri için ayrı kaydedilir. Her bölüm bir şekilden (sıralar, kalp, elmas, kemer, sütunlar, zikzak, huni, halkalar ya da kanatlar) üretilir ve her oyuncu için aynıdır, yani arkadaşlarınla puan karşılaştırabilirsin. Zorluk adım adım artar: daha çok renk, daha çok sıra, daha çok özel balon ve sonra inen bir tavan. **Her 10. bölüm bir Patron bölümüdür**: bir renk fazla, bir sıra fazla, daha hızlı bir tavan ve kurtarılacak yavru kaplumbağalar.",
        },
        {
          type: "table",
          head: ["Mod", "Renkler", "Tavan", "Nişan çizgisi"],
          rows: [
            ["Kolay", "3, 5'e kadar çıkar", "20. bölüme kadar yerinde durur", "Tam, yapışacağı yere kadar"],
            ["Orta", "4, 6'ya kadar çıkar", "8. bölümden itibaren iner", "Daha kısa"],
            ["Zor", "5, 6'ya kadar çıkar", "1. bölümden itibaren iner", "Kısa"],
            ["Günlük", "Yolculuğun ortasından bir Orta bölüm", "Orta'daki gibi", "Daha kısa"],
          ],
          caption:
            "Günlük, her gün herkes için aynı olan özel bir bölümdür ve kendi sıralaması vardır.",
        },
      ],
    },
    {
      heading: "Puanlar, kombolar ve yıldızlar",
      blocks: [
        {
          type: "table",
          head: ["Ne olur", "Puan"],
          rows: [
            ["Patlayan her balon", "50"],
            ["Düşen her balon", "80, artı cebinin puanı (100 ile 500 arası)"],
            ["Kurtardığın her kaplumbağa", "500"],
            ["Kazandığında kalan her atış", "150"],
            ["Bütün tahtayı temizlemek", "1.000 bonus"],
          ],
          caption:
            "Buzu çözmek, zinciri kırmak ve Ateş topuyla balon yakmak da biraz puan getirir.",
        },
        {
          type: "p",
          text: "Art arda bir şey patlatan atışlar **kombo** yapar: ikincisi ×1,25, üçüncüsü ×1,5 sayılır ve bu iki kat puana kadar böyle gider. Hiçbir şey patlatmayan bir atış komboyu bitirir.",
        },
        {
          type: "p",
          text: "Her bölüm **bir ile üç yıldız** verir. Kazanmak ilkini getirir; üstteki yıldız çubuğu ikinci ve üçüncü yıldız için gereken puanları gösterir. Üç yıldızı büyük düşüşler, ortadaki cep, uzun kombolar ve sona saklanan atışlar getirir.",
        },
      ],
    },
    {
      heading: "Yeni başlayanlar için beş ipucu",
      blocks: [
        {
          type: "ol",
          items: [
            "**Önce hedefi oku.** Kaplumbağa bölümünde asıl önemli olan, kaplumbağaları tutan balonlardır.",
            "**Tutan yere nişan al.** Tepeye yakın üç balonu patlatmak bütün bir salkımı düşürebilir ve alttaki üç balonu patlatmaktan çok daha fazla puan getirir.",
            "**Duvarları kullan.** Sektirme atış balonunu engellerin arkasına ve çıkıntıların altına götürür.",
            "**Atmadan önce sıradaki balona bak.** Elindekinin iyi bir yeri yoksa değiştir.",
            "**Takıldın mı? Öğret'e dokun.** Fırlatıcının yanında oturan kaplumbağa Hops sana en iyi atışı gösterir ve nedenini anlatır.",
          ],
        },
        {
          type: "p",
          text: "Sektirme atışlar, özel balonlar, güçlendiriciler ve üç yıldız hakkında daha fazlası için [Balon Patlatma taktikleri](/tr/rehberler/balon-patlatma-taktikleri/) rehberimizi oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Balon Patlatma nasıl oynanır?",
      "Fırlatıcıyla nişan al ve balonları tahtaya at. Bir balon aynı renkten üç ya da daha fazlasıyla birleşince patlarlar ve asılı kalanlar puan ceplerine düşer. Atışların bitmeden ve hiçbir balon alttaki çizgiyi geçmeden bölümün hedefine ulaş.",
    ],
    [
      "Kaç balonu eşleştirmek gerekir?",
      "Az önce attığın balon dahil aynı renkten üç ya da daha fazlası. Aynı renkten iki balon tahtada kalır. Gökkuşağı balonu her renk sayılır.",
    ],
    [
      "Kaç bölüm var?",
      "Hiç bitmez. Kolay, Orta ve Zor'un her birinin şekillerden üretilen, herkes için aynı olan kendi sonsuz bölüm dizisi vardır ve her 10 bölümde bir Patron bölümü gelir.",
    ],
    [
      "Kaplumbağaları nasıl kurtarırım?",
      "Balonlarını düşür. Kaplumbağa balonları hiçbir renkle eşleşmez; her kaplumbağayı tavana bağlayan balonları patlat ya da kes, o da serbest kalıp düşer.",
    ],
    [
      "Güçlendiricileri nasıl kazanırım?",
      "Oynayarak: bir bölümü ilk kez 3 yıldızla bitir, her 5. bölümü bitir ya da Günlük'ü kazan. Güçlendiriciler satın alınamaz.",
    ],
    [
      "Balon Patlatma'da üç yıldız nasıl alınır?",
      "Yıldız çubuğundaki üçüncü işareti geç. Büyük salkımları ortadaki cebin üstünden düşür, komboları sürdür ve atış artırarak kazan; kalan her atış 150 puan getirir.",
    ],
    [
      "GameLake'te Balon Patlatma ücretsiz mi?",
      "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz; indirme, hesap ya da satın alma yok.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
