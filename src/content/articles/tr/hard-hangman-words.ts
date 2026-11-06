import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "hard-hangman-words",
  slug: "zor-adam-asmaca-kelimeleri",
  game: "hangman",
  title: "Zor Adam Asmaca Kelimeleri (ve Neden İşe Yararlar)",
  seoTitle: "Zor Adam Asmaca Kelimeleri | GameLake",
  description: "Adam asmacada tahmini en zor kelimeler: nadir harfli kısa kelimeler, A, E ve İ içermeyenler, I/İ tuzağı ve insanları neden şaşırttıkları.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "En zor adam asmaca kelimeleri **kısa, nadir harfli ve alışılmış ünlülerden uzak** kelimelerdir: **BUZ, GÜÇ, ÖKÜZ, JUDO ve KIRMIZI** gibi. Uzun kelimeler daha kolaydır, çünkü her doğru tahmin birçok boşluğu doldurur. **J, F, Ğ, Ö, Ç, Ü ya da V** içeren, **A, E ve İ barındırmayan** (Türkçede neredeyse herkesin ilk söylediği üç harf) ya da **tek ünlüsü noktasız I olan** kelimeler seç; tahmin edenin hakları çabucak tükenir.",
  sections: [
    {
      heading: "Bazı kelimeler neden bu kadar zor",
      blocks: [
        { type: "p", text: "Türkçede neredeyse herkes sık harflerle başlar: A, E, İ, sonra N, R, L, K. Zor bir kelime bu tahminlere hiçbir şey vermez. Bir kelimeyi zorlaştıran üç şey vardır:" },
        {
          type: "ul",
          items: [
            "**Kısadır.** 3–4 harfli bir kelimede az boşluk vardır: her hata pahalıya patlar ve desen az ipucu verir.",
            "**Nadir harf kullanır.** J, F, Ğ, Ö, Ç, Ü ve V geç söylenir; o zamana kadar hatalar birikmiştir.",
            "**A, E ya da İ içermez.** BUZ, ÖKÜZ ve KIRMIZI ilk söylenen üç harften de kaçar.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "AEİNRL", used: [0, 1, 2, 3, 4, 5], slots: "___", theme: "Gizli kelime: BUZ" },
          alt: "Altı soluk harf kartı, A E İ N R L, hepsi yanlış; altında üç boş kutu.",
          caption: "BUZ'u tahmin ederken en çok söylenen altı harfin hepsi boşa gider. Zor seviyede oyun çoktan bitmiştir.",
        },
      ],
    },
    {
      heading: "Nadir harfli kısa kelimeler",
      blocks: [
        { type: "p", text: "En zorları bunlardır. Hiçbiri tuhaf değildir: herkes bilir, ama ilk söylenen harflerden kaçarlar." },
        {
          type: "table",
          head: ["3–4 harf", "5 harf", "6 harf ve üstü"],
          rows: [
            ["GÜÇ", "JETON", "ZÜRAFA"],
            ["ÖKÜZ", "KÖFTE", "ŞİMŞEK"],
            ["JUDO", "ŞOFÖR", "YENGEÇ"],
            ["FLÜT", "GÜVEÇ", "SÜTLAÇ"],
            ["SÖRF", "HAVUÇ", "GÖMLEK"],
            ["ÇÖP", "ÇÜRÜK", "JAGUAR"],
            ["ÜTÜ", "CEVİZ", "FİNCAN"],
            ["FOK", "GÜNEŞ", "BÖĞÜRTLEN"],
          ],
        },
      ],
    },
    {
      heading: "A, E ve İ olmayan kelimeler",
      blocks: [
        {
          type: "table",
          head: ["Kısa", "Daha uzun"],
          rows: [
            ["BUZ", "ÇOCUK"],
            ["TUZ", "YOĞURT"],
            ["MUZ", "ŞOFÖR"],
            ["GÖZ", "HOROZ"],
            ["KUŞ", "BULUT"],
            ["SÜT", "TURUNÇ"],
            ["ÜZÜM", "KÖPÜK"],
            ["ÖKÜZ", "SÜRÜCÜ"],
          ],
          caption: "İlk üç tahmin de boşa gider. Ancak O, U, Ö ya da Ü'yü erken deneyen şansını korur.",
        },
      ],
    },
    {
      heading: "Tuzaklar: I ve İ, Ğ ve yabancı kelimeler",
      blocks: [
        { type: "p", text: "Türkçenin kendine özgü harfleri, herkesin beklediği desenleri bozar:" },
        {
          type: "ul",
          items: [
            "**Tek ünlüsü noktasız I olanlar:** KIŞ, KIZ, KILIÇ, SIRT, KIRMIZI. İ'yi söylemek bunları açmaz.",
            "**Ğ'li kelimeler:** KUĞU, ÖĞÜT, YOĞURT, BÖĞÜRTLEN. Ğ hiçbir kelimeye başlamaz, bu yüzden hep en sona kalır.",
            "**J ve F'li yabancı kökenliler:** JUDO, JETON, JÜRİ, JÖLE, FLÜT, ŞOFÖR.",
          ],
        },
        { type: "tip", text: "Arkadaşlarla mı oynuyorsun? Herkesin bildiği bir kelime seç. Çok nadir bir kelime kazandırır ama eğlenceli değildir. BUZ, GÜÇ ve ÖKÜZ adildir ve yine de acımasızdır." },
      ],
    },
    {
      heading: "Zor bir kelime nasıl tahmin edilir",
      blocks: [
        {
          type: "ol",
          items: [
            "Kelime **kısaysa ve A ile E boşa gittiyse**, hemen **U'yu ve Ü'yü** dene.",
            "İlk bulduğun ünlü kalınsa (A, I, O, U), **büyük ünlü uyumu** yüzünden diğerleri de büyük ihtimalle kalındır; inceyse (E, İ, Ö, Ü) ince.",
            "Varsa **kategoriyi** kullan: hayvan olduğunu öğrenince ÖKÜZ, HOROZ ve FOK hemen akla gelir.",
          ],
        },
        { type: "p", text: "Daha fazla ipucu için [adam asmaca nasıl oynanır ve kazanılır](/tr/rehberler/adam-asmaca-nasil-oynanir/) rehberine bak. Çocuklar ya da bir parti için daha kolay kelimeler mi istiyorsun? [Adam asmaca kelimeleri ve deyimlerine](/tr/rehberler/adam-asmaca-kelimeleri/) göz at." },
        { type: "tip", text: "[GameLake Adam Asmaca](/tr/oyunlar/adam-asmaca/)'da 2 oyuncu modunda biri diğerine gizli bir kelime yazar; çevrimiçi masalara 2 ile 6 arkadaş katılabilir. Bunlardan birini onlarla dene." },
      ],
    },
  ],
  faq: [
    ["Adam asmacada en zor kelime hangisi?", "Türkçede genelde A, E ve İ içermeyen, nadir harfli kısa kelimeler: BUZ, GÜÇ, ÖKÜZ ya da KIRMIZI. Neredeyse herkesin ilk söylediği harflerden kaçarlar."],
    ["Uzun kelimeler adam asmacada zor mu?", "Genelde hayır. Çok boşlukları olduğundan neredeyse her doğru tahmin birkaç harf açar ve kelimenin şekli çabuk ortaya çıkar. Nadir harfli kısa kelimeler daha zordur."],
    ["Arkadaşlarla oynamak için hangi zor kelimeler iyi?", "Herkesin bildiği, nadir harfli kısa kelimeler: BUZ, GÜÇ, ÖKÜZ, JUDO, FLÜT, ŞOFÖR, KIRMIZI ve YOĞURT. Herkes bilir ama alışılmış tahminlerden kaçarlar."],
    ["A ve E yoksa hangi harfi denemeliyim?", "Önce U ve Ü, sonra noktasız I. BUZ, SÜT, ÜZÜM ya da KIŞ gibi kelimelerde ne A, ne E, ne de İ vardır."],
    ["Adam asmaca için zor 5 harfli kelime hangisi?", "JETON, KÖFTE, ŞOFÖR, GÜVEÇ, HAVUÇ ve ÇÜRÜK zor 5 harfli seçeneklerdir."],
  ],
  related: ["good-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
