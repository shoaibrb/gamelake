import type { TranslatedArticle } from "../types";

/**
 * Both grids are real Turkish puzzles from GameLake's crossword generator
 * (generate("tr", "easy", mulberry32(seed)) in src/games/crossword/engine.ts, seeds 2 and 1),
 * with clues from src/games/crossword/clues.ts.
 */
const mini = ["##L#D#", "#ÇİÇEK", "A#M#V#", "D#O#E#", "AYNA##"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "bulmaca-nasil-cozulur",
  game: "crossword",
  title: "Bulmaca Nasıl Çözülür? Yeni Başlayanlar İçin Rehber",
  seoTitle: "Bulmaca Nasıl Çözülür? Yeni Başlayanlar İçin | GameLake",
  description:
    "Bulmaca nasıl çözülür: numaralı tablo nasıl işler, soldan sağa ve yukarıdan aşağı, başlıca soru türleri, klasik kısa cevaplar ve adım adım bir yöntem.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bir bulmacayı çözmek için bir soruyu oku, cevabının karelerini say ve numaralı kareden başlayarak her kareye bir harf olacak şekilde **soldan sağa** ya da **yukarıdan aşağı** yaz. En emin olduğun sorularla, özellikle **kısa kelimelerle** başla, sonra onların verdiği harfleri, onları kesen soruları çözmek için kullan.",
  sections: [
    {
      heading: "Bir bulmaca tablosu nasıl işler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Beyaz karelerin** her biri bir harf tutar. **Siyah kareler** (ya da boşluklar) kelimeleri ayırır.",
            "**Numaralar** her cevabın ilk karesini gösterir. Soru listesi **Soldan sağa** ve **Yukarıdan aşağı** diye ikiye ayrılır ve her soru, ilk karesinin numarasıyla başlar.",
            "**Soldan sağa** cevaplar soldan sağa, **yukarıdan aşağı** cevaplar yukarıdan aşağı okunur. Asla ters ya da çapraz gitmezler.",
            "**Karelerin çoğu iki cevaba aittir**, biri yatay, biri dikey. Çözmenin özü budur: bulduğun her cevap, onu kesen cevaplara harf verir.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[^#]/g, ".")),
              },
              alt: "Boş, serbest biçimli küçük bir bulmaca tablosu. Kareler en üst sırada 1 ve 2, ikinci sırada 3, üçüncü sıranın başında 4 ve en alt sıranın başında 5 olarak numaralanmış.",
              caption:
                "Boş tablo: bir numara her cevabın nerede başladığını gösterir.",
            },
            {
              diagram: { kind: "crossword", rows: mini },
              alt: "Aynı tablo çözülmüş. Soldan sağa: ÇİÇEK, AYNA. Yukarıdan aşağı: LİMON, DEVE, ADA.",
              caption:
                "Çözüldü. 5 numaralı kare hem AYNA'yı başlatıyor hem de ADA'nın son harfi.",
            },
          ],
        },
        {
          type: "table",
          head: ["Soldan sağa", "Yukarıdan aşağı"],
          rows: [
            ["**3** Tomurcuktan açar (5)", "**1** Ekşi sarı meyve (5)"],
            ["**5** Yansımanı gösterir (4)", "**2** Hörgüçlü çöl hayvanı (4)"],
            ["", "**4** Etrafı suyla çevrili kara (3)"],
          ],
          caption:
            "Yukarıdaki küçük bulmacanın soruları, GameLake'in kendi Türkçe soru listesinden. Parantez içindeki sayı cevabın uzunluğu.",
        },
        {
          type: "p",
          text: "Numaraların nasıl işlediğine bak. Numaralar yalnızca okuma sırasıyla, soldan sağa ve yukarıdan aşağı verilir. 3 numaralı kare yalnızca yatay bir cevabı, 4 numaralı kare yalnızca dikey bir cevabı başlatır. Bir kare hem yatay hem dikey bir cevabı başlatsaydı ikisi için tek bir numara alırdı.",
        },
      ],
    },
    {
      heading: "Adım adım bir yöntem",
      blocks: [
        {
          type: "ol",
          items: [
            "**Bütün soruları bir kez durmadan oku.** Hemen bildiğin her cevabı yaz.",
            "**Kısa ve klasik sorularla başla.** \"Bir nota\" ya da \"Yemin\" gibi sorular en kolay giriş kapısıdır.",
            "**Kareleri say.** Uzunluk, yanlış tahminlerin çoğunu eler. \"Çizgili büyük kedi\" sorusunun altı harfli cevabı ASLAN değil, KAPLAN'dır.",
            "**Elindeki harflerden ilerle.** İlk cevaplarını kesen sorulara geç. İki üç harfi dolu bir kelime çok daha kolaydır.",
            "**Tahminleri hafifçe yaz** (kâğıtta kurşun kalemle). Kesen kelimeler uymuyorsa birini yeniden düşün.",
            "**En zor soruları sona bırak** ve onlara geri dön. Taze bir bakış ve birkaç kesen harf daha, çoğu zaman cevabı apaçık yapar.",
          ],
        },
      ],
    },
    {
      heading: "Başlıca bulmaca soru türleri",
      blocks: [
        {
          type: "table",
          head: ["Soru türü", "Örnek", "Cevap"],
          rows: [
            ["Düz tanım", "Vak vak diye öten kuş", "ÖRDEK"],
            ["Boşluk doldurma", "\"Damlaya damlaya ___ olur\"", "GÖL"],
            ["Kısaltma", "Doktor, kısaca", "DR"],
            ["Çoğul", "Gökyüzündeki beyaz pamuklar", "BULUTLAR"],
            ["Eski ya da eş anlamlı kelime", "Ateş (eski dilde)", "NAR"],
            ["Kelime oyunu (? ile)", "Dişleri var ama ısıramaz?", "TARAK"],
            ["Yabancı kelime", "Fransızca dost", "AMİ"],
          ],
        },
        {
          type: "p",
          text: "Altın kural: **cevap sorunun yapısına uyar**. Çoğul bir sorunun cevabı çoğuldur, fiil gibi sorulan bir sorunun cevabı da fiildir. Soruyu bir cümlede cevapla değiştirebiliyorsan büyük olasılıkla doğru bulmuşsundur.",
        },
      ],
    },
    {
      heading: "Sorunun içinde saklı işaretler",
      blocks: [
        {
          type: "ul",
          items: [
            "**\"kısaca\", \"kısaltması\"** cevabın da kısaltılmış olduğu anlamına gelir: \"Türkiye Cumhuriyeti'nin kısaltması\" TC'dir.",
            "Sondaki **soru işareti** bir kelime oyununa ya da şakacı bir anlama karşı uyarır. Onu kelimesi kelimesine okuma.",
            "Bir sorunun etrafındaki **tırnak işaretleri** cevabın insanların söylediği bir şey olduğunu gösterir: \"Görüşürüz!\" HOŞÇAKAL olabilir.",
            "**\"Fransızca\", \"İngilizce\"** ve benzerleri o dildeki bir kelimeyi ister.",
            "**\"örneğin\" ya da \"bir ...\"** sorunun bir örnek, cevabın da grup olduğunu gösterir: \"Serçe, örneğin\" KUŞ'tur. Tersine \"Bir nota\" ise grubun bir üyesini ister.",
          ],
        },
      ],
    },
    {
      heading: "Her bulmacacının öğrendiği kısa cevaplar",
      blocks: [
        {
          type: "p",
          text: "Ünlüsü bol kısa kelimeler bulmaca hazırlayanların işine yarar, bu yüzden tekrar tekrar karşına çıkarlar. Özellikle çengel bulmacalarda bunları öğren, pek çok tablonun köşeleri yerine oturur:",
        },
        {
          type: "table",
          head: ["Soru", "Cevap"],
          rows: [
            ["Bir nota", "DO, RE, Mİ, FA, SOL, LA ya da Sİ"],
            ["Yemin", "AND"],
            ["Beyaz", "AK"],
            ["Ateş (eski dilde)", "NAR"],
            ["Avuç içi", "AYA"],
            ["Kuzu sesi", "MEE"],
            ["Erkek, yiğit", "ER"],
            ["Kalayın simgesi", "SN"],
          ],
        },
      ],
    },
    {
      heading: "GameLake'in günlük bulmacasını çözmek",
      blocks: [
        {
          type: "p",
          text: "GameLake'in bulmacası her zaman dolu bir 9×9 ızgaradır, bulmaca severlerin bildiği türden: her beyaz kare hem soldan sağa hem yukarıdan aşağı bir kelimeye aittir, sorular ise doğrudan tanımlar ve boşluk doldurmalardır, şifreli oyunlar yoktur. Şöyle oynanır:",
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: ["DAMA#ALAY", "İNAT#....", "KALAB....", "##AM.#...", "###AHİ###", "...#ALA##", "....EAMAN", "....#VİDA", "TANE#ERİL"], active: ["3,2", "3,3", "3,4"], cursor: "3,4", wrong: ["6,4"] },
          alt: "Siyah kareli, kısmen doldurulmuş 9×9 bir bulmaca ızgarası. Soldan sağa bir kelime sarıyla işaretli, sıradaki boş kare pembe; başka bir kelimedeki bir harf kırmızı ve köşesinde kırmızı bir işaret var.",
          caption: "Sarı kareler içinde olduğun kelime, pembe kare ise sıradaki harfin gideceği yer. Kontrol et bir harfi yanlış işaretledi: harf kırmızıya döner ve köşesine bir işaret gelir.",
        },
        {
          type: "ul",
          items: [
            "**Bir kareye dokun ve yaz.** Soldan sağa ile yukarıdan aşağı arasında geçmek için aynı kareye yeniden dokun. Bulunduğun soru ızgaranın üstünde, bilgisayarda ise yanında görünür.",
            "**Sorular arasında geç**: sorunun yanındaki oklarla ya da klavyede Tab ve Enter ile.",
            "**Kontrol et** cevabı vermeden yanlış harfleri kırmızıyla işaretler. Göster'den önce onu kullan.",
            "**Göster** bulunduğun kareyi doldurur, **Kurşun kalem** ise emin olmadığın harfleri gri yazar.",
            "**Seviyeler:** Kolay, Orta ve Zor aynı dolu 9×9 ızgarayı kullanır; zor seviyelerde yalnızca kelimeler daha nadir, sorular daha kurnazdır. **Günlük** bulmaca herkes için aynı olan ve gece yarısı değişen bir Orta ızgaradır.",
            "**Yıldızlar:** hiç göstermeden hedef sürenin içinde çözersen üç (Kolay'da 5:00, Orta'da 8:00, Zor'da 12:00); en fazla iki gösterme ile hedef sürenin iki katı içinde çözersen iki.",
            "**Bir arkadaşla:** Arkadaşınla oyna sana bir oda kodu verir. Düello'da aynı ızgarada yarışırsınız; Birlikte'de tek bir ızgarayı yan yana doldurursunuz.",
          ],
        },
        {
          type: "p",
          text: "Sorular GameLake'in on iki dilinin her biri için ayrı yazılır, yani Türkçe bulmaca bir çeviri değil, kendi bulmacasıdır. Türkçe klavyede Ç, Ğ, İ, Ö, Ş ve Ü için ayrı tuşlar vardır; şapkasız ya da noktasız yazılan bir harf yanlış sayılır.",
        },
      ],
    },
    {
      heading: "Bulmaca nereden geldi",
      blocks: [
        {
          type: "p",
          text: "İlk bulmaca genellikle, elmas biçimli \"Word-Cross\" bulmacası **21 Aralık 1913**'te New York World gazetesinde yayımlanan **Arthur Wynne**'e atfedilir. Bulmacalar 1920'lerde gazeteler aracılığıyla hızla yayıldı ve o zamandan beri milyonlarca insanın günlük alışkanlığı oldu.",
        },
        {
          type: "p",
          text: "Genel olarak kelime bulmacalarını seviyor musun? Sırada [kelime avı ipuçlarımızı](/tr/rehberler/kelime-avi-nasil-oynanir/) dene.",
        },
      ],
    },
  ],
  faq: [
    [
      "Bulmaca nasıl okunur?",
      "Her sorunun tablodaki numaralı bir kareye karşılık gelen bir numarası vardır. Soldan sağa cevaplar o kareden soldan sağa, yukarıdan aşağı cevaplar yukarıdan aşağı uzanır.",
    ],
    [
      "Yeni başlayan biri bulmacaya nereden başlamalı?",
      "Emin olduğun kısa cevaplardan ve \"Bir nota\" gibi klasik sorulardan. Onların harfleri sonra onları kesen sorulara yardım eder.",
    ],
    [
      "Bir sorunun sonundaki soru işareti ne anlama gelir?",
      "Sorunun şakacı olduğunu: bir kelime oyunu ya da beklenmedik bir anlam. Onu kelimesi kelimesine alma.",
    ],
    [
      "Bulmaca sorusunda \"kısaca\" ne demek?",
      "Cevabın bir kısaltma olduğu anlamına gelir; doktor için DR gibi. \"Kısaltması\" da aynı anlama gelir.",
    ],
    [
      "GameLake'te ücretsiz günlük bulmaca var mı?",
      "Evet. Günlük bulmaca ücretsizdir, gece yarısı değişir ve her oyuncu için aynıdır. Ayrıca istediğin kadar Kolay, Orta ve Zor ızgara da çözebilirsin.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
