import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "balon-patlatma-nasil-oynanir",
  game: "bubbleshooter",
  title: "Balon Patlatma Nasıl Oynanır? Kurallar ve İpuçları",
  seoTitle: "Balon Patlatma Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Yeni başlayanlar için Balon Patlatma kuralları: nişan ve sektirme, üçlü eşleştirme, düşen balonlar, inen tavan, puanlama, yıldızlar ve seviyeler.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Balon Patlatma'da (Bubble Shooter) ekranın altındaki fırlatıcıyla nişan alır ve renkli balonları yukarıdaki alana atarsın. Balon değdiği yere yapışır ve **aynı renkten üç ya da daha fazla** balona katıldığında patlarlar. Onları tutan hiçbir şey kalmadan asılı kalan balonlar bonus puan için düşer. Birkaç atışta bir **tavan bir sıra iner**: bir balon alttaki çizgiyi geçmeden her balonu temizle.",
  sections: [
    {
      heading: "Amaç",
      blocks: [
        {
          type: "p",
          text: "Ekranın tepesinden bir balon alanı sarkar. Görevin hepsini temizlemektir. Son balon patladığında ya da düştüğünde kazanırsın; fırlatıcının yakınındaki kesikli çizginin altına bir balon inerse kaybedersin. Fikir 1994 yapımı atari oyunu Puzzle Bobble'a dayanır ve ardından sayısız sürümü çıktı. Bu rehber, klasik formüle sadık kalan [GameLake'in Balon Patlatma oyununun](/tr/oyunlar/balon-patlatma/) kurallarını anlatıyor.",
        },
      ],
    },
    {
      heading: "Nişan almak ve atmak",
      blocks: [
        {
          type: "ul",
          items: [
            "Fırlatıcının üstünde herhangi bir yerde sürükleyerek (ya da basılı tutarak) **nişan al**. Noktalı bir çizgi balonun nereye gideceğini gösterir.",
            "Bırakarak **at**. Bilgisayarda ok tuşlarıyla nişan alıp boşluk tuşuyla da atabilirsin.",
            "Düz atışla vuramadığın balonlara ulaşmak için atışları yan duvarlardan **sektir**. Nişan çizgisi ilk sekmeyi gösterir.",
            "Balon başka bir balona ya da tavana değene kadar uçar, sonra en yakın boşluğa yapışır.",
          ],
        },
        {
          type: "p",
          text: "Alan bal peteği gibi dizilidir: 9 balonluk sıralar, yarım balon sağa kaymış 8 balonluk sıralarla sırayla gelir, böylece her balon en fazla altı başka balona değebilir.",
        },
      ],
    },
    {
      heading: "Üçlü eşleştirme: balonlar nasıl patlar",
      blocks: [
        {
          type: "p",
          text: "Balonun **aynı renkten** başkalarına değerek indiğinde yeni balon dahil bağlı bütün grubu say. Üç ya da daha fazlaysa grup patlar. İki yetmez: balon orada kalır; bu da ileride bir üçlünün başlangıcı olarak yine işe yarayabilir.",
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
          alt: "Renkli balonlardan bir alan. Fırlatıcıda iki mavi balonun yanındaki bir boşluğa nişan alınmış mavi damlalı bir balon var. Yeni balon ve değdiği iki mavi balon açık yeşil halkalı.",
          caption:
            "Mavi balon iki mavinin yanına iniyor. Bu üçlü bir grup yapıyor, yani üçü de patlıyor.",
        },
        {
          type: "p",
          text: "GameLake'te her rengin kendi sembolü de vardır: pembe kalp, sarı yıldız, yeşil yaprak, mavi damla, mor ay ve turuncu çiçek; yani renge olduğu kadar şekle göre de eşleştirebilirsin.",
        },
      ],
    },
    {
      heading: "Düşen balonlar",
      blocks: [
        {
          type: "p",
          text: "Bir patlamadan sonra, başka balonlardan oluşan bir zincirle artık tavana bağlı olmayan balonlar alandan düşer. Renkleri önemli değildir. Düşen balonlar iki kat puan getirir ve büyük bölümler onlarla hızlıca temizlenir.",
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
          alt: "Yedi balonluk bir salkımın tepedeki iki mavi balondan sarktığı bir alan. Atış, açık yeşil halkalı üçlü bir mavi grubu tamamlıyor ve aşağıda sarkan yedi balon kesikli turuncu çizgilerle çevrili.",
          caption:
            "Üç maviyi (açık yeşil) patlatmak alttaki yedi balonu (kesikli turuncu) serbest bırakır. GameLake'te bu atış zorluk çarpanından önce 240 puan eder.",
        },
      ],
    },
    {
      heading: "Tavan ve çizgi",
      blocks: [
        {
          type: "p",
          text: "Her atış bir sonraki **tavan inişine** doğru geri sayar: sayı bittiğinde bütün alan bir sıra aşağı iner. Fırlatıcının altındaki noktalar kaç atış kaldığını gösterir ve bir şey patlatanlar dahil **her** atış sayılır.",
        },
        {
          type: "p",
          text: "Bir balon kesikli çizginin altına inerse oyun biter. Bu yüzden alanın ortalama yüksekliğine değil, **en alttaki** balonlarına dikkat et: ortadan sarkan tek bir zincir çizgiye ilk ulaşır.",
        },
      ],
    },
    {
      heading: "Değiştirme ve sıradaki balon",
      blocks: [
        {
          type: "p",
          text: "Fırlatıcının yanında **sıradaki** balonu her zaman görebilirsin. Yer değiştirmek için fırlatıcıya dokun (ya da Değiştir'e ya da klavyede S'ye bas). Değiştirmek bedavadır ve atmadan önce istediğin kadar yapabilirsin.",
        },
        {
          type: "p",
          text: "Fırlatıcı yalnızca **hâlâ alanda bulunan** renkleri yükler. Bir rengin son balonunu temizlediğinde o renk artık gelmez, yani renkler kayboldukça bölümün sonu kolaylaşır.",
        },
      ],
    },
    {
      heading: "Zorluk seviyeleri ve Günlük",
      blocks: [
        {
          type: "table",
          head: [
            "Seviye",
            "Renk",
            "Başlangıç sırası",
            "Tavan iner",
            "Nişan çizgisi",
            "Puan ×",
          ],
          rows: [
            ["Kolay", "4", "6", "10 atışta bir", "Tam, yapışacağı yere kadar", "1"],
            ["Orta", "5", "7", "7 atışta bir", "Orta uzunlukta", "2"],
            ["Zor", "6", "8", "6 atışta bir", "Kısa", "3"],
            ["Günlük", "5", "7", "7 atışta bir", "Orta uzunlukta", "2"],
          ],
          caption:
            "Günlük bölüm her oyuncu için aynıdır, gece yarısı değişir ve kendi sıralaması vardır.",
        },
        {
          type: "p",
          text: "Kolay ayrıca aynı renkten daha büyük kümelerle başlar, yani hazır eşleşmeler daha çoktur. Zor'da renkler daha karışıktır ve kısa nişan çizgisi, uzun ve sektirmeli atışları kendin tahmin etmen gerektiği anlamına gelir.",
        },
      ],
    },
    {
      heading: "Puanlama ve yıldızlar",
      blocks: [
        {
          type: "table",
          head: ["Ne olur", "Puan"],
          rows: [
            ["Patlayan her balon", "10"],
            ["Düşen her balon", "20"],
            ["Tek atışta altı ya da daha fazlası düşerse", "her biri için +10"],
            ["Alanı temizlemek", "500 bonus"],
          ],
          caption:
            "Her şey sonra seviyenin çarpanıyla çarpılır: Kolay'da ×1, Orta ve Günlük'te ×2, Zor'da ×3.",
        },
        {
          type: "p",
          text: "Alanı temizlediğinde, başladığın balon sayısına göre kaç atış kullandığına bağlı olarak **bir ila üç yıldız** da kazanırsın. Üç yıldız için başlangıç balonlarının %30'undan, iki yıldız için %50'sinden fazla atış kullanma. 51 başlangıç balonlu Kolay'da bu, üç yıldız için 15 ya da daha az atış demektir.",
        },
      ],
    },
    {
      heading: "Yeni başlayanlar için beş ipucu",
      blocks: [
        {
          type: "ol",
          items: [
            "**Bir şeyleri tutan balonları hedefle.** Tepeye yakın üç balonu patlatmak bütün bir salkımı düşürebilir; bu, alttan üç balon patlatmaktan çok daha fazla puan getirir.",
            "**Duvarları kullan.** Sektirme atışı balonunu engellerin arkasına ve çıkıntıların altına sokar.",
            "**Atmadan önce sıradaki balona bak.** Mevcut balonun gidecek iyi bir yeri yoksa değiştir.",
            "**Uymayan renkleri** aynı renkten balonların yanına ya da kenarlara **park et**; sonraki atışları engelleyecekleri ortaya asla.",
            "**Geri sayıma dikkat et.** Tavan inmeden hemen önce en aşağı sarkanla ilgilen.",
          ],
        },
        {
          type: "p",
          text: "Sektirme atışları, iki balon ilerisini planlamak ve üç yıldız kazanmak hakkında daha fazlası için [Balon Patlatma taktikleri](/tr/rehberler/balon-patlatma-taktikleri/) rehberimizi oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Balon Patlatma nasıl oynanır?",
      "Fırlatıcıyla nişan al ve balonları alana at. Bir balon aynı renkten üç ya da daha fazlasına katıldığında patlarlar ve asılı kalan balonlar düşer. Hiçbir balon alttaki çizgiyi geçmeden bütün alanı temizle.",
    ],
    [
      "Kaç balon eşleştirmek gerekir?",
      "Az önce attığın balon dahil aynı renkten üç ya da daha fazla. Aynı renkten iki balon alanda kalır.",
    ],
    [
      "Balonlar neden patlamadan düşer?",
      "Balonların başka balonlar üzerinden tavana bağlı olması gerekir. Bir grubu tutanları patlattığında altındaki her şey, rengi ne olursa olsun düşer.",
    ],
    [
      "Tavan ne zaman iner?",
      "Belirli sayıda atıştan sonra: Kolay'da 10, Orta ve Günlük'te 7, Zor'da 6 atışta bir. Fırlatıcının altındaki noktalar geri sayar.",
    ],
    [
      "Balon Patlatma'da üç yıldız nasıl alınır?",
      "Alanı, başladığın balonların %30'undan fazla atış kullanmadan temizle. Bunun yolu büyük düşürmelerdir.",
    ],
    [
      "Balon Patlatma GameLake'te ücretsiz mi?",
      "Evet. Telefonda, tablette ya da bilgisayarda tarayıcında ücretsizdir; indirme ve hesap gerekmez.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
