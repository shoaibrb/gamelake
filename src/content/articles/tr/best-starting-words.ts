import type { TranslatedArticle } from "../types";

/*
 * Written for the Turkish word list, not translated: every number below was recomputed on
 * src/games/wordguess/words/tr.answers.json (489 answers) and tr.valid.json (9,507 guesses)
 * with the game's own scoring rule (engine.ts `score`).
 */

const article: TranslatedArticle = {
  source: "best-starting-words",
  slug: "en-iyi-baslangic-kelimeleri",
  game: "wordguess",
  title: "5 Harfli Kelime Oyunları İçin En İyi Başlangıç Kelimeleri",
  seoTitle: "Kelime Tahmin: En İyi Başlangıç Kelimeleri | GameLake",
  description:
    "Kelime Tahmin'in Türkçe 489 cevabının hepsinde test edilmiş en iyi ilk tahminler: harf sıklığı, ikinci kelimeler, tekrarlanan harfler ve renklerin anlamı.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En iyi başlangıç kelimeleri beş farklı ve yaygın harf kullanır. Kelime Tahmin'in 489 kelimelik Türkçe cevap listesinde en yaygın harfler A, E, K, R, İ, N, T ve L'dir; bunlardan kurulan **MERAK**, **EKRAN**, **KALEM** ve **KADER** gibi ilk tahminler ortalama yalnızca 15 ila 19 olası cevap bırakır. İlk tahminde harf tekrarlama, sonra beş yeni harf dene: örneğin MERAK'tan sonra PİLOT.",
  sections: [
    {
      heading: "Renkler ne anlama gelir",
      blocks: [
        {
          type: "p",
          text: "Her tahminden sonra her kare, o harf hakkında bilgi vermek için renk değiştirir. GameLake'in Kelime Tahmin oyununda:",
        },
        {
          type: "ul",
          items: [
            "**Yeşil**: doğru harf, doğru yerde.",
            "**Küçük noktalı sarı**: harf kelimede var, ama başka bir yerde.",
            "**Gri**: harf kelimede yok (ya da yazdığın kadar çok yok).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "wordguess", cafe: true, answer: "TAMAM", guesses: ["MERAK"] },
          alt: "MERAK tahmini. M sarı, E gri, R gri, A yeşil, K gri.",
          caption:
            "Cevap TAMAM. A doğru yerde (yeşil), M kelimede ama başka yerde (sarı), E, R ve K kelimede yok.",
        },
        {
          type: "p",
          text: "Wordle gibi popüler günlük kelime oyunlarına alışkınsan renkler aynı şekilde çalışır: yeşil doğru yer, sarı ise kelimede var ama başka yerde demektir. Sarı karelerdeki nokta sayesinde hiçbir zaman yalnızca renge güvenmek zorunda kalmazsın.",
        },
      ],
    },
    {
      heading: "En yaygın harfler hangileri?",
      blocks: [
        {
          type: "p",
          text: "İlk tahmin büyük ölçüde harf denemekle ilgilidir; bu yüzden Kelime Tahmin'in Türkçe listesindeki **489 cevabın** kaçının her harfi en az bir kez içerdiğini saydık. Türkçede ünlüler öne çıkar, ama K ve R de neredeyse onlar kadar yaygındır:",
        },
        {
          type: "table",
          head: ["Harf", "İçeren cevap", "Oran"],
          rows: [
            ["A", "247", "%50,5"],
            ["E", "185", "%37,8"],
            ["K", "160", "%32,7"],
            ["R", "149", "%30,5"],
            ["İ", "136", "%27,8"],
            ["N", "124", "%25,4"],
            ["T", "111", "%22,7"],
            ["L", "110", "%22,5"],
            ["M", "107", "%21,9"],
            ["S", "88", "%18,0"],
          ],
          caption: "Kelime Tahmin cevaplarındaki en yaygın on harf.",
        },
        {
          type: "p",
          text: "Öbür uçta **J** yalnızca 3 cevapta (%0,6), **Ğ** 15, **C** 20 ve **Ö** 25 cevapta geçer, yani erken tahminlerde boşa giden yerlerdir. Klavyede Q, W ve X yoktur, çünkü Türkçe kelimeler onları kullanmaz. Konum da önemlidir: cevapların %11,7'si **K** ile, %9,6'sı **B** ile, %9,2'si **S** ile başlar; en sık son harfler ise **K** (%12,7), **N** (%12,3) ve **R**'dir (%9,8). İkinci harf cevapların %30'undan fazlasında A'dır.",
        },
      ],
    },
    {
      heading: "En iyi başlangıç kelimeleri, test edildi",
      blocks: [
        {
          type: "p",
          text: "Yaygın harfler iyi bir ölçüdür, ama asıl test bir kelimenin listeyi ne kadar daralttığıdır. Her başlangıç kelimesini 489 cevabın her birine karşı, tam olarak oyunun yaptığı gibi renklendirdik ve o renklere hâlâ kaç cevabın uyduğunu saydık. Ortalama, ilk tahminden sonra genellikle kaç kelimenin kalacağıdır.",
        },
        {
          type: "table",
          head: ["İlk tahmin", "Ortalama kalan cevap", "En kötü durum"],
          rows: [
            ["**MERAK**", "14,9", "40"],
            ["**EKRAN**", "16,5", "39"],
            ["**KALEM**", "18,6", "55"],
            ["**KADER**", "18,6", "49"],
            ["KİBAR", "19,2", "56"],
            ["NAKİT", "19,9", "51"],
            ["MESAİ", "23,5", "63"],
            ["KİTAP", "27,9", "77"],
            ["ARABA", "72,2", "138"],
          ],
          caption:
            "Düşük olan daha iyi. GameLake'in Türkçe Kelime Tahmin listesindeki 489 cevabın hepsi üzerinde hesaplandı.",
        },
        {
          type: "p",
          text: "Tablonun üst kısmındaki her kelime harika bir seçimdir. 9.507 izin verilen tahminin tamamında MERAK'tan daha iyisini yapan yalnızca birkaç kelime var, en iyisi KENAR (12,9); ama hiçbiri cevap listesinde değil, yani MERAK ve EKRAN neredeyse aynı bilgiyi verir, üstüne küçük bir ilk tahminde bilme şansı da ekler.",
        },
        {
          type: "tip",
          text: "**Neden ünlüsü bol bir kelime değil?** Türkçe cevapların %96'sında tam olarak iki ünlü vardır, bu yüzden üç ünlülü MESAİ gibi bir kelime bir yeri boşa harcar ve tekrarlanan harfli ARABA ise yalnızca üç harf dener. Ünlüleri MERAK ile hızla bulursun; listeyi asıl bölen K, R, M ve N gibi ünsüzlerdir.",
        },
      ],
    },
    {
      heading: "İyi bir ikinci kelime",
      blocks: [
        {
          type: "p",
          text: "İlk tahminin çoğunlukla gri döndüyse ikincisini o harfleri yeniden kullanmaya harcama. **Beş yeni yaygın harf** içeren ikinci bir kelime, iki tahminde on harf dener ve doğru ikili ortalamada yalnızca iki üç cevap bırakır:",
        },
        {
          type: "table",
          head: ["İlk iki tahmin", "Ortalama kalan cevap"],
          rows: [
            ["KALEM, sonra RUTİN", "2,2"],
            ["MERAK, sonra PİLOT", "2,5"],
            ["EKRAN, sonra MOBİL", "2,6"],
          ],
        },
        {
          type: "p",
          text: "İlk tahminin zaten iki üç kareyi yaktıysa genellikle o ipuçlarına uyan bir kelime tahmin etmek daha iyidir. Ama yalnızca bir avuç cevap kaldığında, onların paylaşmadığı harfleri deneyen bir kelime, kendisi cevap olamasa bile daha hızlı olabilir:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess", cafe: true,
            answer: "LİMAN",
            guesses: ["MERAK", "PİLOT", "LİMAN"],
            blank: 3,
          },
          alt: "Üç tahmin. MERAK: M sarı ve A yeşil, gerisi gri. PİLOT: İ yeşil, L sarı, gerisi gri. LİMAN: beş karenin hepsi yeşil.",
          caption:
            "MERAK dördüncü yerde A'yı ve başka bir yerde bir M'yi bulur; geriye yedi cevap kalır: ZAMAN, TAMAM, YAŞAM, ANLAM, İLHAM, UZMAN ve LİMAN. PİLOT'un ikinci yerdeki İ'si ve sarı L'si LİMAN dışındakilerin hepsini eler.",
        },
      ],
    },
    {
      heading: "Harfler tekrarlanabilir mi?",
      blocks: [
        {
          type: "p",
          text: "Evet, Türkçede hem de çok sık. Ünlü uyumu yüzünden **489 cevabın 200'ünde (%40,9)** en az bir harf iki kez geçer; ZAMAN, BÜYÜK, KÜÇÜK ve ŞİMDİ gibi. En sık tekrarlanan harfler A (63 cevap), E (44) ve İ'dir (23); ARABA, AŞAMA ve İKİLİ'de bir harf üç kez geçer. Bu yüzden tekrarlanan harf kötü bir ilk tahmindir (daha az harf dener), ama sonra, ipuçların ZAMAN gibi bir kelimeye uyduğunda üzerinde düşünmeye değer.",
        },
        {
          type: "p",
          text: "Tekrarlanan harfler birer birer renklendirilir. Önce doğru yerdeki harfler sayılır ve her fazladan kopya, ancak cevapta eşleşecek bir kopya daha kalmışsa yanar:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "KALEM",
                guesses: ["ARABA"],
              },
              alt: "KALEM cevabına karşı ARABA tahmini: ilk A sarı, R, ikinci A, B ve son A gri.",
              caption:
                "Cevap KALEM: içinde tek bir A var, bu yüzden üç A'dan yalnızca biri yanar.",
            },
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "ZAMAN",
                guesses: ["KADAR"],
              },
              alt: "ZAMAN cevabına karşı KADAR tahmini: K gri, iki A da yeşil, D ve R gri.",
              caption: "Cevap ZAMAN: içinde iki A var, bu yüzden ikisi de yanar.",
            },
          ],
        },
      ],
    },
    {
      heading: "Her oyun için basit bir plan",
      blocks: [
        {
          type: "ol",
          items: [
            "MERAK, EKRAN, KALEM ya da KADER gibi güçlü bir kelimeyle aç ve desenlerini öğrenmek için ona bağlı kal.",
            "Bir renk aldıysan ya da hiç almadıysan sonra beş yeni harf oyna (PİLOT, MOBİL, RUTİN ya da benzeri).",
            "İki üç ipucun olunca yalnızca hepsine uyan kelimeleri tahmin et.",
            "Konumu düşün: K, B ve S başı sever; K, N ve R sonu sever; ikinci yerde en sık A gelir.",
            "Birkaç kelime arasında mı kaldın? Diğerlerini eleyecek bir harfi de deneyen birini seç.",
            "Tekrarları unutma. Hiçbir şey uymuyorsa bir ünlüyü, özellikle A ya da E'yi iki kez kullanan bir kelime dene.",
          ],
        },
      ],
    },
    {
      heading: "GameLake'te Günlük, Zor mod ve Öğret",
      blocks: [
        {
          type: "p",
          text: "**Günlük** kelime aynı dilde oynayan herkes için aynıdır ve yerel saatinle gece yarısı değişir. Bütün cevap listesini sabit, karıştırılmış bir sırayla dolaşır; yani 489 kelimenin hepsi kullanılana kadar bir kelime geri gelmez. **Kolay**, **Orta** ve **Zor**, istediğin kadar tekrar oynayabileceğin alıştırma oyunlarıdır: Kolay kelimelerin en yaygın üçte birinden (163 kelime) seçer ve bir harfi göstermene izin verir, Zor ise her yeşil harfi yerinde tutmanı ve her sarı harfi yeniden kullanmanı ister. Zor modda beş yeni harfli ikinci bir tahmine yalnızca ilk tahminin tamamen gri döndüyse izin verilir.",
        },
        {
          type: "p",
          text: "Kolay ve Orta'da **Öğret** o ana kadar bildiklerini söyler ve en işe yarar yeni harfleri denerken her ipucuna uyan bir kelime önerir. Hiç ipucu yokken önerisi EKRAN'dır; bu da yukarıdaki tablonun tepesindekilerden biridir.",
        },
      ],
    },
  ],
  faq: [
    [
      "5 harfli kelime oyunu için en iyi başlangıç kelimesi nedir?",
      "Beş farklı ve yaygın harfli bir kelime. GameLake'in Türkçe Kelime Tahmin cevaplarında test edildiğinde MERAK, EKRAN, KALEM ve KADER en iyi sonucu verir; 489 olası cevaptan ortalama yaklaşık 15 ila 19'unu bırakırlar.",
    ],
    [
      "Cevapta aynı harf iki kez olabilir mi?",
      "Evet, Türkçede çok sık: cevapların yaklaşık %41'inde ZAMAN ya da BÜYÜK gibi tekrarlanan bir harf var. Bir harf, cevapta kaç kez geçiyorsa en fazla o kadar yanar.",
    ],
    [
      "Kelime Tahmin'de renkler ne anlama gelir?",
      "Yeşil doğru harf, doğru yer demektir. Küçük noktalı sarı, harfin kelimede ama başka bir yerde olduğu anlamına gelir. Gri, kelimede olmadığı demektir.",
    ],
    [
      "Ünlüsü bol bir kelime iyi bir başlangıç mı?",
      "Türkçede pek değil. Cevapların neredeyse hepsinde tam iki ünlü vardır, bu yüzden MESAİ gibi üç ünlülü bir kelime ortalama yaklaşık 23,5 cevap bırakır; MERAK ise yaklaşık 15.",
    ],
    [
      "Her gün aynı başlangıç kelimesini mi kullanmalıyım?",
      "İyi bir alışkanlıktır. Kelimenin her renk deseninin genellikle ne anlama geldiğini öğrenirsin, bu da ikinci tahminini daha hızlı ve daha iyi yapar.",
    ],
    [
      "Günlük kelime tekrar eder mi?",
      "Uzun süre etmez. Günlük, herhangi bir kelime geri gelmeden önce 489 cevabın hepsini sabit, karıştırılmış bir sırayla, günde bir tane olmak üzere dolaşır.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
  ],
};

export default article;
