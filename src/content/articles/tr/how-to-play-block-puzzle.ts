import type { TranslatedArticle } from "../types";

/*
 * Diagrams copied verbatim from the English guide (checked there with the game engine).
 */

const article: TranslatedArticle = {
  source: "how-to-play-block-puzzle",
  slug: "blok-oyunu-nasil-oynanir",
  game: "blockpuzzle",
  title: "Blok Oyunu Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "Blok Oyunu Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Yeni başlayanlar için Blok Oyunu kuralları: parça yerleştirme, satır, sütun ve 3×3 kare temizleme, puanlama, seriler ve oyunun bitişi.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Blok Oyunu'nda parçaları 9×9'luk bir tahtaya sürüklersin. Bütün bir **satırı**, **sütunu** ya da **3×3 kareyi** doldurursan temizlenir ve yer açılır. Her seferinde üç parça alırsın, parçalar döndürülemez ve **tepsindeki parçaların hiçbiri** hiçbir yere sığmadığında oyun biter. Aynı anda birkaç çizgi temizlemek ya da hamle hamle temizlemeye devam etmek en çok puanı getirir.",
  sections: [
    {
      heading: "Tahta ve parçalar",
      blocks: [
        {
          type: "p",
          text: "Tahta, kalın çizgilerle dokuz 3×3'lük kareye bölünmüş 9×9'luk bir tablodur; tıpkı bir Sudoku tablosu gibi. Altında **üç parçalık** bir tepsi durur. Her parça 1 ila 5 bloktan oluşan sabit bir şekildir: tekli bloklar, kısa ve uzun çubuklar, küçük ve büyük köşeler, kareler, T, L, P, S ve artı şekilleri, bir U ve hatta yalnızca köşelerinden değen iki blok.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
            ],
            tray: [["###"], ["##", "##"], ["#..", "#..", "###"]],
          },
          alt: "Dokuz 3'e 3'lük kareye bölünmüş boş bir 9'a 9'luk Blok Oyunu tahtası. Altındaki tepside üç parça var: üç bloklu bir çubuk, 2'ye 2'lik bir kare ve büyük L biçimli bir köşe.",
          caption: "Yeni bir oyun: boş bir tahta ve tepside üç parça.",
        },
        {
          type: "p",
          text: "Parçalar **döndürülemez ya da çevrilemez**. Yatık bir çubuk yatık kalır, bu yüzden aynı şekli farklı yönlerde ayrı parçalar olarak görürsün. İşin zorluğunun büyük kısmı bu: her parçaya tam geldiği haliyle yer bulman gerekir.",
        },
      ],
    },
    {
      heading: "Bir parça nasıl yerleştirilir",
      blocks: [
        {
          type: "ol",
          items: [
            "Tepsiden bir parçayı tahtaya **sürükle**. Bir gölge nereye ineceğini gösterir.",
            "Gölgenin sığdığı yerde **bırak**. Altındaki karelerden biri doluysa parça tepsiye geri kayar.",
            "Üç parçanın **hepsini** istediğin sırayla **yerleştir**, üç yenisi gelir.",
          ],
        },
        {
          type: "p",
          text: "Bir parçayı almak için ona dokunup sonra gitmesi gereken yerde tahtaya da dokunabilirsin. Bilgisayarda bir parça seçmek için 1, 2 ya da 3'e bas, ok tuşlarıyla taşı ve bırakmak için Enter'a bas.",
        },
      ],
    },
    {
      heading: "Çizgi temizlemek",
      blocks: [
        {
          type: "p",
          text: "Bir **çizgi**, dolu bir satır, dolu bir sütun ya da dolu bir 3×3 karedir. Bir parça birini tamamladığı anda içindeki her blok kaybolur. Sonrasında parçalar aşağı düşmez: tahtanın geri kalanı olduğu yerde kalır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              "...2.....",
              ".........",
              ".........",
              "....3....",
              "...33....",
              "1.......2",
              "ccccccppp",
            ],
          },
          alt: "Çoğu boş bir tahta. Üç bloklu bir çubuk (açık yeşil) en alt satırın son üç karesini doldurdu ve bütün alt satır temizlenmek üzere olduğu için işaretli.",
          caption:
            "Üç bloklu bir çubuk (açık yeşil) en alt satırı bitirir ve satır temizlenir: bloklar için 3, çizgi için 20 puan.",
        },
        {
          type: "p",
          text: "Satırlar, sütunlar ve 3×3 kareler birlikte temizlenebilir. Tek bir parçayla birden fazlasını tamamlarsan bir **kombo** yapmış olursun; bu, aynı çizgileri tek tek temizlemekten çok daha değerlidir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".......4.",
              ".......44",
              ".........",
              "....5....",
              "...555...",
              "ccc......",
              "ccp..4...",
              "ccpcccccc",
            ],
          },
          alt: "İki bloklu dik bir çubuğun (açık yeşil) hem en alt satırın hem de sol alttaki 3'e 3'lük karenin son boşluklarını doldurduğu bir tahta. İkisi birlikte temizlendikleri için işaretli.",
          caption:
            "Küçük bir çubuk en alt satırı ve sol alttaki kareyi tamamlıyor: iki çizgi, 50 puan artı bloklar için 2.",
        },
      ],
    },
    {
      heading: "Puanlama ve seriler",
      blocks: [
        {
          type: "p",
          text: "Yerleştirdiğin her blok 1 puan eder. Çizgi temizlemek çok daha fazlasını, birlikte temizlendiklerinde ise daha da fazlasını getirir:",
        },
        {
          type: "table",
          head: ["Tek parçayla temizlenen çizgi", "Puan"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
        },
        {
          type: "p",
          text: "Art arda birkaç hamlede temizlersen bir **seri** kurarsın. İkinci temizleyen hamlen ×1,5, üçüncüsü ×2 getirir ve her seferinde yarım artarak ×4'e kadar çıkar. Seri biraz affedicidir: temizlemeler arasında **hiçbir şey temizlemeyen en fazla iki parça** yerleştirebilirsin, ama temizlemeyen üçüncü parça onu bitirir.",
        },
      ],
    },
    {
      heading: "Oyun ne zaman biter",
      blocks: [
        {
          type: "p",
          text: "Süre ya da hamle sınırı yoktur. Oyun ancak **tepsinde kalan parçaların hiçbiri** tahtada **hiçbir yere sığmadığında** biter. Sığan tek bir parça bile devam etmeni sağlar; yani bekleyen tek bloklu bir parça varsa tek bir boş kare seni kurtarabilir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "234.51.46",
              ".44646..5",
              "1.164..26",
              "16.6..6..",
              "...11..35",
              ".4434.4..",
              "..55..54.",
              "3..2.6.41",
              "66.231..4",
            ],
            tray: [["#####"], ["##", "##"], [".#.", "###", ".#."]],
          },
          alt: "Her yere dağılmış bloklar ve aralarında yalnızca küçük boşluklar olan karmakarışık bir tahta. Tepside beş bloklu bir çubuk, 2'ye 2'lik bir kare ve bir artı şekli var ve hiçbiri hiçbir boşluğa sığmıyor.",
          caption:
            "Oyun bitti: bolca boş kare var, ama düz beşli bir dizi, açık bir 2×2 ya da artı için yer yok.",
        },
        {
          type: "p",
          text: "Dağınık blokların tehlikeli olmasının nedeni budur. Bu tahta yarıdan biraz fazla dolu, yine de hiçbir şey sığmıyor. Kolay'da geri alma hakkın duruyorsa oyun durur ve bitmeden önce son hamleni geri almana izin verir.",
        },
      ],
    },
    {
      heading: "İlk oyunun: basit bir plan",
      blocks: [
        {
          type: "ol",
          items: [
            "**Hamle yapmadan önce üç parçaya da bak.** Yalnızca ilkinin değil, her birinin nereye gideceğini sor.",
            "**Bir köşeden ya da kenar boyunca başla.** Duvara yaslanan parçalar, açık ortayı sonraki büyük şekillere bırakır.",
            "**Büyük parçaları önce oyna,** hâlâ yerleri varken; küçükleri boşlukları doldurmak için sakla.",
            "**Yakında bitirebileceğin çizgileri hedefle.** Bir iki boşluğu kalmış bir satır ya da 3×3 kare, gerçekleşmeyi bekleyen bir temizlemedir.",
            "**Dört yanı kapalı tekli boşluklardan kaçın.** Dört yanında blok olan bir kareyi yalnızca tek bloklu bir parça doldurabilir.",
          ],
        },
        {
          type: "p",
          text: "Blokları kenarlar boyunca bir arada tutmak ve ortayı boş bırakmak, her iyi stratejinin kalbidir. Kombolara, serilere ve yüksek puanlara hazır olduğunda [Blok Oyunu taktiklerini](/tr/rehberler/blok-oyunu-taktikleri/) oku.",
        },
      ],
    },
    {
      heading: "GameLake'in modları",
      blocks: [
        {
          type: "table",
          head: ["Mod", "Parçalar", "Yardım", "Hedef"],
          rows: [
            [
              "Kolay",
              "Çoğunlukla küçük; oyun hepsi sığan tepsiler vermeye çalışır",
              "Bir geri alma",
              "1.000",
            ],
            [
              "Orta",
              "Daha büyük; oyun en az birinin sığmasına çalışır",
              "Yok",
              "1.500",
            ],
            ["Zor", "Daha çok garip şekil, en az biri sığar", "Yok", "1.200"],
            ["Günlük", "Herkese aynı parçalar", "Yok", "1.200"],
          ],
          caption:
            "Kazanmak için hedefe ulaş; iki yıldız için ikiye, üç yıldız için üçe katla. Öğret her modda çalışır.",
        },
        {
          type: "p",
          text: "Block Blast ya da başka blok yerleştirme oyunları oynadıysan fikir tanıdık gelecek: şekilleri yerleştir, çizgileri doldur, yer aç. GameLake'in sürümü, 3×3 karelerin de çizgi sayıldığı 9×9'luk bir tahta kullanır. Nereye gideceğinden emin olmadığında **Öğret**'e dokun: Hops bir yeri işaretler ve neden iyi olduğunu açıklar; bir çizgiyi temizlediğini, birini temizlenmeye yaklaştırdığını ya da hâlâ yer varken büyük bir parçayı yerleştirdiğini.",
        },
      ],
    },
  ],
  faq: [
    [
      "Blok Oyunu nasıl oynanır?",
      "Tepsindeki üç parçayı 9×9'luk tahtaya sürükle. Bir satırı, sütunu ya da 3×3 kareyi temizlemek için doldur. Parçalarından hiçbiri sığmadığında oyun biter.",
    ],
    [
      "Blok Oyunu'nda parçalar döndürülebilir mi?",
      "Hayır. Parçalar geldikleri şekli ve yönü korur, bu yüzden onlara oldukları gibi sığan bir yer bulmalısın.",
    ],
    [
      "Bir çizgi temizlenince bloklar aşağı düşer mi?",
      "Hayır. Yalnızca temizlenen çizgi kaybolur; diğer her blok olduğu yerde kalır.",
    ],
    [
      "Blok Oyunu'nda puanlama nasıl işler?",
      "Yerleştirilen blok başına 1 puan, bir çizgi için 20, aynı anda iki çizgi için 50, üç için 90, dört için 140 puan; hepsi seri bonusunla çarpılır.",
    ],
    [
      "Blok Oyunu ne zaman biter?",
      "Tepsinde kalan parçaların hiçbiri tahtada hiçbir yere sığmadığında. Süre yoktur.",
    ],
    [
      "Çizgi ne sayılır?",
      "Dolu bir satır, dolu bir sütun ya da dolu bir 3×3 kare. Üçü de aynı şekilde temizlenir.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
