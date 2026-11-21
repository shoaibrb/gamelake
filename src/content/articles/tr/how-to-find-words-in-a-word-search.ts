import type { TranslatedArticle } from "../types";

/**
 * A real Hard puzzle from GameLake's Turkish generator (theme: Göl hayatı), made with
 * generate("tr", "hard", mulberry32(1), 0) from src/games/wordsearch/engine.ts.
 */
const grid = [
  "OKUNDUZCĞMMK",
  "SAZLIKAZLMIE",
  "ZÇEGNEYAKAYB",
  "KLKAREFÜLİNK",
  "TLYKILABTBRU",
  "KAPLUMBAĞAĞR",
  "EKLTKPĞAALBB",
  "AAEEŞYKCRIAA",
  "ÇUDNIASAEKGĞ",
  "ÇRKYMNRYYÇLA",
  "ÖMÇNAÜTENIAS",
  "MİÇMKİNHALDM",
];

const article: TranslatedArticle = {
  source: "how-to-find-words-in-a-word-search",
  slug: "kelime-avi-nasil-oynanir",
  game: "wordsearch",
  title: "Kelime Avı Nasıl Oynanır? Kelimeleri Hızlı Bulmanın Yolları",
  seoTitle: "Kelime Avı Nasıl Oynanır? Hızlı Bulma Yolları | GameLake",
  description:
    "İşe yarayan kelime avı ipuçları: en nadir harfi ara, harf çiftlerini tara, satır satır süpür, önce uzun kelimeleri bul ve sekiz yöne de bak.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Kelime avında kelimeleri hızlı bulmak için tabloyu her kelime için harf harf okuma. Kelimenin **en nadir harfini** (F, J, Ğ, Ç ya da Ö gibi) ya da **dikkat çeken bir harf çiftini** seç, tabloyu onun için tara, sonra bulduğun her eşleşmenin çevresindeki **sekiz yöne** bak. Uzun kelimeleri önce yap ve buldukça her kelimeyi listeden çiz.",
  sections: [
    {
      heading: "Önce kelimelerin hangi yönlere gidebildiğini bil",
      blocks: [
        {
          type: "p",
          text: "Saklı bir kelime her zaman birbirine değen harflerden oluşan düz bir çizgidir, ama çizgi sekiz yöne bakabilir: yatay, dikey, iki çapraz ve bunların dördü de ters. Bir bulmacanın bunlardan kaçını kullandığı ne kadar zor olduğunu belirler, o yüzden başlamadan bak.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: ["OKUND", "SAZLI", "ZÇEGN", "KLKAR", "TLYKI"],
            compass: "2,2",
          },
          alt: "Ortadaki harften dışarı doğru sekiz ok çıkan 5'e 5'lik bir harf bloğu: yukarı, aşağı, sola, sağa ve dört çapraz.",
          caption: "Herhangi bir harften bir kelime sekiz yöne kadar gidebilir.",
        },
        {
          type: "table",
          head: ["GameLake seviyesi", "Tablo", "Kelime", "Yönler"],
          rows: [
            ["Kolay", "8×8", "6", "Yatay ve dikey"],
            [
              "Orta (ve Günlük)",
              "10×10",
              "8",
              "Yatay, dikey ve sağ aşağı ile sağ yukarı çapraz",
            ],
            ["Zor", "12×12", "11", "Ters yönler dahil sekizi de"],
          ],
        },
      ],
    },
    {
      heading: "1. teknik: En nadir harfle başla",
      blocks: [
        {
          type: "p",
          text: "İlk harf A, E, İ ya da K gibi yaygın bir harfse onu taramak yavaştır, çünkü her yerde çıkar. Bunun yerine **kelimedeki en az yaygın harfe** bak. Türkçede J, F, C, Ğ, Ö, Ç ve V çok daha seyrek geçer, yani bakılacak yalnızca birkaç yer olur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            focus: ["3,6"],
            found: [["3,10", "3,4"]],
          },
          alt: "12'ye 12'lik bir kelime avı. Bütün tabloda tek bir F var, altın sarısı halkalı; NİLÜFER kelimesi onun üzerinden sağdan sola, ters yönde işaretli.",
          caption:
            "NİLÜFER'i mi arıyorsun? Bu tabloda tek bir F var, yani NİLÜFER ondan geçmek zorunda. Sağdan sola, ters yönde uzanıyor.",
        },
        {
          type: "p",
          text: "Nadir harfi bulduktan sonra sekiz komşusunda kelimede ondan sonra (ya da önce) gelen harfe bak, sonra o çizgiyi izle. Yan yana eşleşen iki harf sana yönü söyler; gerisi yalnızca kontroldür.",
        },
      ],
    },
    {
      heading: "2. teknik: Harf çiftlerini tara",
      blocks: [
        {
          type: "p",
          text: "Bir kelimede nadir harf yoksa bunun yerine bir çift ara. Alışılmadık çiftler tablodan fırlar: YENGEÇ'teki NG, BALIKÇIL'daki KÇ, KAMIŞ'taki IŞ. SAAT ya da BATTANİYE'deki gibi **çift harfler** de öyle. Gözün iki harfi birlikte, 144 harfin içinden tek bir harfi seçmekten çok daha hızlı seçer.",
        },
        {
          type: "tip",
          text: "Tuzaklara dikkat et. Dolgu harfleri rastgeledir, yani bir çift tesadüfen de çıkabilir (bu tablonun sol kenarında başıboş bir ÇÇ var). Seçmeden önce her zaman kelimenin tamamını kontrol et.",
        },
      ],
    },
    {
      heading: "3. teknik: Tabloyu sırayla süpür",
      blocks: [
        {
          type: "p",
          text: "Rastgele göz gezdirmek aynı yerlere tekrar tekrar bakmana neden olur. Bunun yerine süpür: gözlerini (ya da bir parmağını) her sıra boyunca soldan sağa, yukarıdan aşağı gezdir ve yalnızca tek bir hedef harf ya da çift ara. Sonra dikey kelimeleri yakalamak için sütunları yukarıdan aşağı süpür. Daha yavaş gelir, ama hiçbir yeri kaçırmazsın.",
        },
        {
          type: "p",
          text: "Deneyimli oyuncular için daha hızlı bir sürüm: süpürürken **bütün kelime listesini** aklında tut ve listedeki herhangi bir kelimenin nadir harfini gördüğün her an dur.",
        },
      ],
    },
    {
      heading: "4. teknik: Önce uzun kelimeleri bul",
      blocks: [
        {
          type: "p",
          text: "Uzun bir kelimenin sığabileceği yer çok daha azdır ve genellikle en az bir dikkat çekici harfi vardır. Onu erken bulmak sonra da işe yarar: kullandığı harfler çoğu zaman onu kesen kısa kelimelerle paylaşılır ve uzun kelimeler çevrildikten sonra tablo daha az kalabalık görünür. Üç dört harfli kelimeleri sona bırak.",
        },
      ],
    },
    {
      heading: "5. teknik: Ters kelimeleri tersten oku",
      blocks: [
        {
          type: "p",
          text: "Zor'da kelimeler sağdan sola ve aşağıdan yukarı gidebilir. Beynin soldan sağa okumaya alışkındır, bu yüzden ters bir kelimeyi atlamak kolaydır. İki numara yardımcı olur:",
        },
        {
          type: "ul",
          items: [
            "Kelimeyi kafanda tersten heceleyip (YENGEÇ, ÇEGNEY olur) sıralarda onu ara.",
            "Başlangıç noktası olarak **son** harfi kullan: bir kelime alışılmadık bir harfle bitiyorsa onu ara ve oradan geriye doğru oku.",
          ],
        },
      ],
    },
    {
      heading: "6. teknik: Buldukça çiz",
      blocks: [
        {
          type: "p",
          text: "Bulduğun her kelimeyi hem tabloda hem listede işaretle, böylece onu asla iki kez aramazsın. GameLake'te bulunan kelimeler fosforlu kalemle çevrilir ve listeden otomatik olarak çizilir. Çemberler hangi harflerin zaten kullanıldığını da gösterir; bu da son kelimelerin saklandığı boşlukları fark etmene yardım eder.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            found: [
              ["5,0", "5,9"],
              ["4,9", "11,9"],
              ["3,10", "3,4"],
              ["3,11", "9,11"],
              ["0,1", "0,6"],
              ["2,6", "2,1"],
              ["1,0", "1,5"],
              ["11,4", "7,4"],
              ["11,10", "7,10"],
              ["4,7", "4,3"],
              ["10,0", "6,4"],
            ],
          },
          alt: "Aynı 12'ye 12'lik tablo; 11 kelimenin hepsi farklı renklerle işaretli: KAPLUMBAĞA, BALIKÇIL, NİLÜFER, KURBAĞA, KUNDUZ, YENGEÇ, SAZLIK, KAMIŞ, DALGA, BALIK ve ÖRDEK; yatay, dikey, çapraz ve ters yönde.",
          caption:
            "Çözüldü: KAPLUMBAĞA, BALIKÇIL, NİLÜFER, KURBAĞA, KUNDUZ, YENGEÇ, SAZLIK, KAMIŞ, DALGA, BALIK ve ÖRDEK. Beşi ters yönde gidiyor.",
        },
      ],
    },
    {
      heading: "Takıldığında",
      blocks: [
        {
          type: "ul",
          items: [
            "**Teknik değiştir.** İlk harf işe yaramıyorsa en nadir harfe ya da bir çifte geç.",
            "**Görmezden geldiğin yönlere bak**; genellikle ters yönler ve çaprazlar.",
            "**Bir an başka yere bak.** Taze bir bakış, gözünün önünden geçip gittiğin bir kelimeyi çoğu zaman bulur.",
            "**İpucu kullan.** GameLake her bulmacada üç ipucu verir; her biri henüz bulmadığın bir kelimenin ilk harfini gösterir.",
          ],
        },
        {
          type: "p",
          text: "Yıldızlar için hız önemlidir. **İpucu kullanmadan** par süresi içinde (Kolay'da 1,5 dakika, Orta'da 3, Zor'da 5) bitirirsen üç yıldız, par süresinin iki katı içinde bitirirsen iki yıldız kazanırsın.",
        },
      ],
    },
  ],
  faq: [
    [
      "Kelime avını çözmenin en hızlı yolu nedir?",
      "Her kelimenin ilk harfi yerine en nadir harfini ya da dikkat çeken bir harf çiftini ara, her eşleşmenin çevresindeki sekiz yöne bak ve önce uzun kelimeleri bul.",
    ],
    [
      "Kelime avında kelimeler hangi yönlere gider?",
      "Yatay, dikey ve çapraz; zor bulmacalarda bunların hepsi ters yönde de: toplam sekiz. GameLake'te Kolay yatay ve dikeyi kullanır, Orta iki çapraz ekler, Zor sekizini de kullanır.",
    ],
    [
      "Bir kelimenin ilk harfini mi aramalıyım?",
      "Yalnızca alışılmadık bir harfse. A, E, İ ya da K gibi yaygın harfler tablonun her yerinde çıkar, bu yüzden nadir bir harfi ya da bir harf çiftini bulmak daha hızlıdır.",
    ],
    [
      "Kelime avında kelimeler birbirine binebilir mi?",
      "Evet. İki kelime kesiştikleri yerde bir harfi paylaşabilir, yani zaten çevrilmiş bir harf hâlâ başka bir kelimeye ait olabilir.",
    ],
    [
      "GameLake'in kelime avında ipuçları nasıl işler?",
      "Her bulmacada üç ipucun var. Her biri henüz bulmadığın bir kelimenin ilk harfini halkayla işaretler. Üç yıldız için ipucu kullanmadan bitirmen gerekir.",
    ],
  ],
  related: [
    "word-search-for-kids",
    "how-to-do-a-crossword-puzzle",
    "best-starting-words",
  ],
};

export default article;
