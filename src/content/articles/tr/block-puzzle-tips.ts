import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "block-puzzle-tips",
  slug: "blok-oyunu-taktikleri",
  game: "blockpuzzle",
  title: "Blok Oyunu Taktikleri: Yüksek Puan Nasıl Yapılır?",
  seoTitle: "Blok Oyunu Taktikleri: Yüksek Puan Yap | GameLake",
  description:
    "Blok Oyunu'nda daha çok puan topla: ortayı boş tut, üç parçayı da planla, büyük parçaları önce koy, tekli boşluk bırakma, kombo ve seri yap.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Blok Oyunu'nda (block puzzle) yüksek puan yapmak için büyük parçalar her zaman sığsın diye **tahtanın ortasını boş tut**, **birini yerleştirmeden önce üç parçaya da bak** ve genellikle en büyüğünü önce oyna, ayrıca dört yanı kapalı **tekli boşluklar asla bırakma**. Puanlar temizlemelerden gelir; bu yüzden **kombolar** (tek parçayla birkaç çizgi) hazırla ve **seri** çarpanı biriktirmek için hamle hamle temizlemeye devam et.",
  sections: [
    {
      heading: "Blok Oyunu'nda puan nasıl hesaplanır",
      blocks: [
        {
          type: "p",
          text: "Tahta, dokuz 3×3'lük kareye bölünmüş 9×9'luk bir alandır. Her seferinde üç parça alır ve onları tahtaya sürüklersin; parçalar döndürülemez. Bütün bir **satırı**, bütün bir **sütunu** ya da bütün bir **3×3 kareyi** doldurursan o bloklar temizlenir. Üç parçanın hepsi yerleşince üç yenisi gelir. Tepsinde kalan parçalardan **hiçbiri** hiçbir yere sığmadığında oyun biter.",
        },
        {
          type: "p",
          text: "GameLake'te yerleştirdiğin her blok 1 puan eder, ama asıl puan çizgi temizlemekten gelir ve aynı anda birkaç çizgi temizlediğinde hızla artar:",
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
          caption:
            "Satırlar, sütunlar ve 3×3 karelerin hepsi çizgi sayılır. Seri bu puanları katlar.",
        },
        {
          type: "p",
          text: "Art arda hamlelerde temizlersen bir **seri** kurarsın: arka arkaya ikinci temizleyen hamle ×1,5, üçüncüsü ×2 ve böyle ×4'e kadar puan getirir. Seriyi kaybetmeden arada hiçbir şey temizlemeyen en fazla iki parça yerleştirebilirsin; üçüncüsü seriyi bitirir.",
        },
      ],
    },
    {
      heading: "1. Ortayı boş tut",
      blocks: [
        {
          type: "p",
          text: "Sorun en büyük parçalardır. 5'li çubuğun düz bir çizgide beş boş kareye, büyük köşenin, artının ve uzun T'nin ise 3×3'lük bir alana ihtiyacı vardır. Bunların her zaman sığdığı tek yer tahtanın ortasıdır; bir kez karışınca toparlaması en zor yer de orasıdır. Kenarlardan ve köşelerden içeri doğru inşa et ve ortadaki kareyi en son dolduracağın yer olarak gör.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "112223344",
              "1.......4",
              "5.......4",
              "5..ooo...",
              "5..ooo..6",
              "...ooo..6",
              "2.......6",
              "2........",
              "22.113355",
            ],
            tray: [["#####"], ["#..", "#..", "###"], ["##", "##"]],
          },
          alt: "Kenarlar boyunca bloklar olan ve ortadaki 3×3 karesi boş bırakılmış bir Blok Oyunu tahtası. Altındaki tepside 5'li bir çubuk, büyük L biçimli bir köşe ve 2×2'lik bir kare var ve üçü de sığar.",
          caption:
            "Sağlıklı bir tahta: bloklar kenarlara yaslanmış, orta (renkli) boş ve 5'li çubuk ile büyük köşe bile rahatça sığıyor.",
        },
      ],
    },
    {
      heading: "2. Önce üç parçaya da bak",
      blocks: [
        {
          type: "p",
          text: "Herhangi bir şey yerleştirmeden önce bütün tepsiye bak ve sor: **bu üç parçanın her biri nereye gidecek?** Sıra önemlidir. Dikkatsizce bırakılmış küçük bir parça, büyük bir parça için kalan tek yeri kapabilir; sonra sığmayan bir parçayla kalırsın ve oyun biter.",
        },
        {
          type: "ul",
          items: [
            "**En büyük ya da en garip parçayı önce yerleştir,** hâlâ yeri varken.",
            "**Küçük parçalar dolgu malzemendir.** Onları büyüklerin kullanamadığı boşluklara sakla.",
            "**Bir yerleştirme çizgi temizliyorsa** açtığı alanı hesaba kat: bazen büyük parçaya yer açan şey, bir satırı temizlemek için önce küçük bir parçayı oynamaktır.",
          ],
        },
      ],
    },
    {
      heading: "3. Tekli boşluklar bırakma",
      blocks: [
        {
          type: "p",
          text: "Dört yanında blok olan boş bir kare, yalnızca tekli 1 bloklu parçayla (ya da içinden geçen bir çizgiyi temizleyerek) doldurulabilir. Bunlardan iki üç tane etrafa dağılmışsa, bulundukları her satırı ve sütunu tamamlamak neredeyse imkânsız hale gelir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "1.2.33..4",
              "11h2.3.44",
              "..5.6.3..",
              ".55.66h6.",
              "...2..1..",
              ".44.2...5",
              "44h12.3.5",
              "..1..6...",
              "1...66.22",
            ],
          },
          alt: "Her yere dağılmış parçalar ve dört yanı kapalı, turuncuyla çevrili üç tekli boş kare olan dağınık bir Blok Oyunu tahtası.",
          caption:
            "Başı dertte bir tahta: bloklar ortaya dağılmış ve yalnızca tek bir bloğun doldurabileceği üç kapalı boşluk (çevrili) var.",
        },
        {
          type: "p",
          text: "Parçaları tahtanın kenarına ya da başka bloklara, düz tarafları birbirine değecek şekilde sıkıca oturt. Kenarları düz, derli toplu bir tahta her şekle yer bırakır; dağınık bir tahta neredeyse hiçbirine.",
        },
      ],
    },
    {
      heading: "4. Kombo hazırla",
      blocks: [
        {
          type: "p",
          text: "Çizgileri tek tek temizlemek seni hayatta tutar ama yavaş puan getirir. Bunun yerine, **aynı yerde** eksik kareleri olan iki çizgi kur; kesişen bir satır ve bir sütun ya da bir satır ve bir 3×3 kare, sonra ikisini tek bir parçayla bitir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "22..c....",
              "2...c..3.",
              "....c..33",
              "5...c....",
              "55..c..1.",
              "5...c..1.",
              "4...c.611",
              "44..p.66.",
              "cccppcccc",
            ],
          },
          alt: "Üç bloklu küçük bir köşe parçasının (açık yeşil) hem en alt satırın hem de orta sütunun son boşluklarını doldurduğu bir Blok Oyunu tahtası. O satırdaki ve sütundaki bloklar temizlenmek üzere oldukları için işaretli.",
          caption:
            "Küçük bir köşe parçası (açık yeşil) en alt satırı ve orta sütunu aynı anda tamamlıyor: iki çizgi, 20 yerine 50 puan.",
        },
        {
          type: "p",
          text: "3×3 kareleri unutma. Çoğu zaman tamamlanması en hızlı çizgiler onlardır ve bir kareyi bir satırla birlikte bitiren parça ucuz bir kombodur.",
        },
      ],
    },
    {
      heading: "5. Serini canlı tut",
      blocks: [
        {
          type: "p",
          text: "Seri, temizlemeyen iki yerleştirmeye dayandığı için en iyi ritim şudur: temizle, yerleştir, yerleştir, temizle. Her zaman tamamlanmasına tek parça kalmış en az bir çizgin olsun; serinin temizlemeye ihtiyacı olduğunda hazırda bir tane bulunur. Tahtaya yayılmış yarım kalmış birkaç çizgi, 5'li çubuk gerektiren kusursuz tek bir çizgiden iyidir.",
        },
      ],
    },
    {
      heading: "6. Tahta dolmadan temizle",
      blocks: [
        {
          type: "p",
          text: "Tahta yarıdan fazla dolduğunda kombo kurmayı bırak ve ne temizleyebiliyorsan onu temizlemeye başla. Bitirmeden yerin tükenirse kombonun hiçbir değeri kalmaz. Bu noktada tahtanın ortasındaki çizgileri temizlemek özellikle değerlidir, çünkü büyük parçaların ihtiyaç duyduğu alanı yeniden açar.",
        },
      ],
    },
    {
      heading: "Kolay, Orta, Zor ve Günlük",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kolay** çoğunlukla küçük parçalar verir, hepsi sığan tepsiler vermeye çalışır ve bir hamleyi geri almana izin verir. Hedef: 1.000 puan.",
            "**Orta** daha büyük parçalar verir ve her yeni tepside en az bir parçanın sığmasını sağlar. Hedef: 1.500 puan.",
            "**Zor** daha çok garip şekil verir ama her tepside en az bir parçanın sığmasını yine de sağlar. Hedef: 1.200 puan.",
            "**Günlük** herkese aynı parçaları aynı sırayla verir, böylece puanlar adilce karşılaştırılır. Hedef: 1.200 puan.",
          ],
        },
        {
          type: "p",
          text: "Oyunun galibiyet sayılması için hedefe ulaş, daha çok yıldız için onu ikiye ya da üçe katla. İyi bir hamle göremiyorsan **Öğret**'e dokun: Hops bir yeri işaretler ve neden iyi olduğunu açıklar; örneğin bir çizgiyi temizlediğini, birini neredeyse tamamladığını ya da hâlâ yer varken büyük bir parçayı oynadığını. Böyle bulmacaları seviyor musun? [Balon Patlatma taktiklerini](/tr/rehberler/balon-patlatma-taktikleri/) ya da aynı 9×9'luk, 3×3 kutulu tabloyu kullanan [yeni başlayanlar için Sudoku](/tr/rehberler/sudoku-nasil-oynanir/) rehberini dene.",
        },
      ],
    },
  ],
  faq: [
    [
      "Blok Oyunu'nda yüksek puan nasıl yapılır?",
      "Kombo için tek parçayla birkaç çizgi temizle ve seri çarpanı için hamle hamle temizlemeye devam et. Uzun süre devam edebilmek için ortayı boş tut ve tekli boşluklardan kaçın.",
    ],
    [
      "Blok Oyunu ne zaman biter?",
      "Tepsindeki parçaların hiçbiri tahtada hiçbir yere sığmadığında. Uzun oyunların anahtarı büyük parçalara yer bırakmaktır.",
    ],
    [
      "Blok Oyunu'nda parçalar döndürülebilir mi?",
      "Hayır. Parçalar şeklini korur, bu yüzden her birini yerleştirmeden önce nereye sığacağını planlamalısın.",
    ],
    [
      "Blok Oyunu'nda çizgi ne sayılır?",
      "Dolu bir satır, dolu bir sütun ya da dolu bir 3×3 kare. Üçü de aynı şekilde temizlenir ve tek parçayla birkaçını temizlemek bir kombodur.",
    ],
    [
      "Seri nasıl işler?",
      "Arka arkaya gelen her temizleyen hamle çarpanı artırır: ikincisi için ×1,5, üçüncüsü için ×2, ×4'e kadar. Arada temizlemeyen en fazla iki yerleştirme seriyi sürdürür.",
    ],
    [
      "En büyük parçayı önce mi yerleştirmeliyim?",
      "Genellikle evet. Büyük parçalar en çok yere ihtiyaç duyar, bu yüzden hâlâ sığarken onları yerleştir ve küçükleri boşlukları doldurmaya sakla.",
    ],
  ],
  related: [
    "how-to-play-block-puzzle",
    "bubble-shooter-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
