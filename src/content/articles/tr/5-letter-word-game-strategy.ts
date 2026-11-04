import type { TranslatedArticle } from "../types";

/*
 * Written for the Turkish word list, not translated: every number below was recomputed on
 * tr.answers.json (489 answers) and tr.valid.json (9,507 guesses) with the game's scoring rule.
 * Solver: opens with MERAK, then always picks the guess that leaves the fewest answers on average.
 */

const article: TranslatedArticle = {
  source: "5-letter-word-game-strategy",
  slug: "5-harfli-kelime-oyunu-taktikleri",
  game: "wordguess",
  title: "5 Harfli Kelime Oyunu Taktikleri: 3 Tahminde Bul",
  seoTitle: "5 Harfli Kelime Oyunu Taktikleri: 3 Tahminde Bul | GameLake",
  description:
    "5 harfli kelime oyunlarını 3 tahminde çöz: ipucuna uymak mı bölmek mi, kelime aileleri, tekrarlanan harfler ve Zor mod; 489 Türkçe kelimede test edildi.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "5 harfli bir kelime oyununu 3 tahminde çözmek için ikinci tahmininde yalnızca ipuçlarına uymaya değil, **kalan kelimeleri bölmeye** bak. Birkaç cevap tek bir harfle ayrışıyorsa (VERGİ, DERGİ ve SERGİ gibi), o harfleri birlikte deneyen bir kelimeye bir tahmin harca. Tekrarlanan harfleri de dikkatle oku: bir kez yanıp bir kez koyu kalan harf kelimede tam bir kez vardır. GameLake'in Türkçe Kelime Tahmin listesindeki 489 cevabın hepsinde test edildiğinde bu yaklaşım oyunların **%88'ini 3 tahminde** çözüyor ve hiçbir zaman 4'ten fazlasına ihtiyaç duymuyor.",
  sections: [
    {
      heading: "Oyunu neden 2. ila 4. tahminler belirler",
      blocks: [
        {
          type: "p",
          text: "MERAK ya da EKRAN gibi güçlü bir ilk kelime ortalama 15 ila 17 olası cevap bırakır ([en iyi başlangıç kelimeleri](/tr/rehberler/en-iyi-baslangic-kelimeleri/) rehberimizde testin tamamı var). Ondan sonraki her şey, kalan kelimeleri olabildiğince hızlı teke indirmekle ilgilidir. Bu fikirler Wordle'da ve aynı renk ipuçlarını kullanan her oyunda işe yarar; sayılar GameLake'in Türkçe Kelime Tahmin listesinden geliyor.",
        },
        {
          type: "p",
          text: "Ara tahminlerin ne kadar önemli olduğunu görmek için basit bir bilgisayar çözücüsüne 489 cevabın her birini, her zaman MERAK ile açarak ve sonra ne tahmin edebileceğine dair üç farklı kuralla oynattık:",
        },
        {
          type: "table",
          head: [
            "MERAK'tan sonra çözücü şunu tahmin edebilir…",
            "3 ya da daha az tahminde",
            "En kötü oyun",
          ],
          rows: [
            ["**İzin verilen her kelime** (9.507 tane)", "%88", "4 tahmin"],
            ["**Zor modda** izin verilen her kelime", "%85", "4 tahmin"],
            [
              "**Yalnızca cevap olabilecek kelimeler**",
              "%78",
              "5 tahmin",
            ],
          ],
          caption:
            "Çözücü her seferinde ortalamada en az cevap bırakan tahmini seçti. GameLake'in Türkçe cevap listesi üzerinde hesaplandı.",
        },
        {
          type: "p",
          text: "Fark tamamen zor durumlarda. Çözücü cevap olamayacak bir kelimeyi tahmin etmekte serbest olduğunda birkaç harfi birden deneyebilir ve hiç takılmaz. Yalnızca olası cevapları tahmin edebildiğinde bazen onları tek tek denemek zorunda kalır. Türkçe listede en zor cevaplar ŞAFAK, ÇANTA, ŞAPKA ve ÇİZGİ gibi Ş, Ç ve Ü içeren kelimelerdir; bu harfler ilk tahminlerde nadiren denenir.",
        },
      ],
    },
    {
      heading: "Uymak mı bölmek mi? 2. tahmini seçmek",
      blocks: [
        {
          type: "p",
          text: "İlk tahmininden sonra kabaca kaç kelimenin hâlâ uyduğunu say. Sonra seç:",
        },
        {
          type: "ul",
          items: [
            "**Bir iki kelime uyuyorsa**: birini tahmin et. Şimdi kazanabilirsin, bir sonraki turda da cevabı kesinlikle bilirsin.",
            "**Bir avuç kelime uyuyor ve birkaç yerde ayrışıyorlarsa**: ipuçlarına uyan bir kelime genellikle onları iyi de böler. Birini tahmin et.",
            "**Çok kelime uyuyorsa ya da yalnızca tek bir yerde ayrışıyorlarsa**: kendisi cevap olamasa bile, onların **paylaşmadığı** harfleri deneyen bir kelime tahmin et.",
          ],
        },
        {
          type: "p",
          text: "İyi bir bölücü kelime bilinen harfleri olabildiğince az yeniden kullanır ve adayları birbirinden ayıracak harfleri doldurur. Bazen ipuçlarına uyan bir kelime de aynı işi kusursuz görür; bu oyundaki gibi:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "TAMAM",
            guesses: ["MERAK", "ZAMAN", "TAMAM"],
            blank: 3,
          },
          alt: "TAMAM cevabına karşı üç tahmin. MERAK: M turkuaz, A turuncu, E, R ve K koyu. ZAMAN: Z ve N koyu, A, M ve ikinci A turuncu. TAMAM: hepsi turuncu.",
          caption:
            "MERAK yedi kelime bırakır: ZAMAN, TAMAM, YAŞAM, ANLAM, İLHAM, UZMAN ve LİMAN. ZAMAN ipuçlarına uyar ve yedisinin her birine farklı bir renk deseni verir; burada geriye yalnızca TAMAM kalır.",
        },
      ],
    },
    {
      heading: "Kelime ailelerine dikkat et",
      blocks: [
        {
          type: "p",
          text: "Kaybetmenin klasik yolu, 2. ya da 3. tahminde dört harfi bulup beşinci harfte tahminlerin tükenmesidir. Bu, **kelime aileleriyle** olur: aynı yerlerde dört harfi paylaşan cevaplar. İngilizcenin aksine Türkçe listede aileler küçüktür (hiçbiri üçten büyük değil), ama sayıca çoktur: 83 tane de ikili aile var. En büyükleri:",
        },
        {
          type: "table",
          head: ["Desen", "Cevaplar", "Kaç tane"],
          rows: [
            ["_ERGİ", "VERGİ, DERGİ, SERGİ", "3"],
            ["YA_IN", "YAKIN, YARIN, YAYIN", "3"],
            ["YARI_", "YARIN, YARIM, YARIŞ", "3"],
            ["KONU_", "KONUK, KONUT, KONUM", "3"],
            ["KA_IT", "KAYIT, KAĞIT, KANIT", "3"],
            ["Bİ_İM", "BİLİM, BİRİM, BİÇİM", "3"],
            ["B_LGE", "BÖLGE, BELGE, BİLGE", "3"],
          ],
          caption:
            "GameLake'in 489 Türkçe cevabı içinde tek bir yerde ayrışan üçlü aileler.",
        },
        {
          type: "p",
          text: "Kural: **kalan tahminlerinden çok kelime uyuyorsa onları tek tek tahmin etmeyi bırak.** Eksik harflerin olabildiğince çoğunu içeren bir kelime bul. SEVDİ, _ERGİ ailesini tek seferde ayırır; Ğ'yi denemenin zor olduğu KA_IT ailesinde ise Y ve N'yi birlikte deneyen bir kelime, geriye KAĞIT'ı bırakır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "SERGİ",
            guesses: ["MERAK", "SİVİL", "SERGİ"],
            blank: 3,
          },
          alt: "SERGİ cevabına karşı üç tahmin. MERAK: E ve R turuncu, gerisi koyu. SİVİL: S turuncu, ilk İ turkuaz, V, ikinci İ ve L koyu. SERGİ: hepsi turuncu.",
          caption:
            "MERAK sekiz kelime bırakır: YEREL, DERİN, YERLİ, VERGİ, PERDE, DERGİ, SERGİ ve SERİN. Onları sırayla denemek 6. tahmine kadar sürebilir. SİVİL cevap olamaz, ama S, V, İ ve L'yi birlikte dener ve sekiz kelimenin her birini ayırır.",
        },
      ],
    },
    {
      heading: "Tekrarlanan harfleri okumak",
      blocks: [
        {
          type: "p",
          text: "Ünlü uyumu yüzünden Türkçe cevapların yaklaşık %41'i bir harfi tekrarlar ve tekrarlar her şeyden çok kafa karıştırır. Bir harfin her kopyası ayrı renklendirildiği için iki kural her durumu kapsar:",
        },
        {
          type: "ul",
          items: [
            "**Her kopya yanıyorsa** (turuncu ya da turkuaz): kelimede **en az** o kadar var. Yukarıdaki TAMAM oyununda ZAMAN'ın iki A'sı da yandı, yani en az iki A var.",
            "**Bir kopya yanıp bir diğeri koyu kalıyorsa**: kelimede **tam olarak** o kadar var. KALEM cevabına karşı ARABA tahmininde tek bir A turkuaz olur, diğer ikisi koyu kalır; yani KALEM'de tam bir A vardır.",
          ],
        },
        {
          type: "p",
          text: "En sık hangi harfler tekrarlanır? GameLake'in cevaplarında **A** 63 kelimede iki kez geçer, ardından E (44), İ (23), K (18) ve Ü (12) gelir. Türkçede tekrarlar neredeyse hep ünlülerdir ve yan yana çok nadir dururlar: iki kopyanın bitişik olduğu yalnızca dört cevap var (BELLİ, CİDDİ, CADDE ve PİZZA). Üç cevap bir harfi üç kez kullanır: ARABA, AŞAMA ve İKİLİ.",
        },
        {
          type: "tip",
          text: "İpuçların anlamsızlaşmaya başlayınca bir tekrardan şüphelen: üç dört harf yerleştirdin, alfabenin geri kalanı çoğunlukla koyu ve hiçbir kelime uymuyor gibi. Elindeki bir ünlüyü, özellikle A ya da E'yi, ikinci heceye de koymayı dene.",
        },
      ],
    },
    {
      heading: "Zor mod: bir tahmin ilerisini planla",
      blocks: [
        {
          type: "p",
          text: "GameLake'in **Zor** modunda her turuncu harf yerinde kalmak, her turkuaz harf yeniden kullanılmak zorundadır. Koyu harfler yasak değildir, ama onları kullanmak yer israfıdır. Bu, birkaç harfi bulduğun anda bölücü tahmini elinden alır. Türkçe listede aileler küçük olduğu için etkisi İngilizcedekinden azdır: çözücünün 3 tahminde bitirdiği oyunlar %88'den %85'e düşüyor, en kötü oyun yine 4 tahmin.",
        },
        {
          type: "ul",
          items: [
            "**2. tahmini yeni harflerle doldur.** 1. tahminin bulduklarını yeniden kullanmak zorundasın, ama diğer her yeri yeni ve yaygın harflerle doldur. Sonraki her tahminde daha az boş yer olur.",
            "**Boş yerleri kullan.** Yalnızca üç yer sabitse diğer ikisini, zaten elediğin harflerle değil, kalan kelimeleri birbirinden ayıracak harflerle doldur.",
            "**Turkuaz harfleri taşı.** Zor mod yalnızca turkuaz bir harfin kullanıldığını kontrol eder. Onu her seferinde yeni bir yere koy, yoksa onun hakkında yeni bir şey öğrenmezsin.",
            "**Nadir harfleri erken dene.** Türkçede en zor cevaplar Ş, Ç ve Ü içerenlerdir. İlk iki tahminindeki boş yerlerden birini bunlara ayırmak, sonradan tek tek tahmin etme ihtimalini azaltır.",
          ],
        },
      ],
    },
    {
      heading: "3 tahminlik bir oyun planı",
      blocks: [
        {
          type: "ol",
          items: [
            "MERAK, EKRAN ya da KALEM gibi beş yaygın harfli güçlü bir kelimeyle aç.",
            "Kalanları say. Çok kelime uyuyorsa beş yeni harf ya da bölücü bir kelime tahmin et. Az kelime uyuyorsa uyanlardan birini tahmin et.",
            "3. tahminden önce bir aile ara. Kalan tahminlerinden çok kelime uyuyorsa farklarını deneyen bir kelime oyna.",
            "Tekrarları kontrol et: bir yanan kopya artı bir koyu kopya, tam bir tane demektir.",
            "Kolay'da gündelik kelimelere yönel: cevap her zaman listenin en yaygın üçte birinden gelir. Orta, Zor ve Günlük'te 489 cevabın herhangi biri çıkabilir.",
          ],
        },
      ],
    },
    {
      heading: "Düşünceni Öğret ile kontrol et",
      blocks: [
        {
          type: "p",
          text: "[Kelime Tahmin](/tr/oyunlar/kelime-tahmin/) oyununda Kolay ya da Orta'da **Öğret**'e bas; Hops bildiklerini özetler, sonra en işe yarar yeni harfleri denerken her ipucuna uyan bir kelime önerir (ya da yalnızca tek bir kelime uyduğunda söyler). Her zaman olası bir cevap önerir, yani \"uyma\" seçimidir. Uyan ve tek bir yerde ayrışan başka kelimeler düşünebiliyorsan, bunun yerine bölücü bir kelimeyi düşünme işaretidir. Kolay ayrıca bir harfi göstermene izin verir. **Günlük** kelime herkes için aynıdır ve yerel saatinle gece yarısı değişir.",
        },
      ],
    },
  ],
  faq: [
    [
      "5 harfli bir kelime bulmacası 3 tahminde nasıl çözülür?",
      "Beş yaygın harfle aç, sonra 2. tahmini kalan kelimeleri bölmek için kullan. Birkaç cevap dört harfi paylaşıyorsa onları tek tek denemek yerine beşinci harfleri birlikte deneyen bir kelime tahmin et.",
    ],
    [
      "İkinci tahminim yeni harfler mi kullanmalı, ipuçlarına mı uymalı?",
      "Hâlâ çok kelime uyuyorsa beş yeni harf ya da bölücü bir kelime genellikle daha çok şey söyler. Yalnızca birkaçı uyuyor ve birkaç yerde ayrışıyorlarsa uyanlardan birini tahmin et.",
    ],
    [
      "Bir harfin bir kopyası renkli, diğeri koyu olursa ne demek?",
      "Kelimede yanan kopya sayısı kadar o harf vardır. Bir A turkuaz, diğeri koyuysa kelimede tam bir A vardır.",
    ],
    [
      "Türkçede tahmin edilmesi en zor 5 harfli kelimeler hangileri?",
      "Ş, Ç ve Ü gibi nadir harfler içerenler (ŞAFAK, ÇANTA, ŞAPKA, ÇİZGİ) ve VERGİ, DERGİ, SERGİ gibi tek harfle ayrışan aileler; dört harfi bulmak hâlâ birkaç seçenek bırakır.",
    ],
    [
      "Zor mod daha mı zor?",
      "Evet, ama Türkçe listede çok az. Turuncu harfleri yerinde tutup turkuaz harfleri yeniden kullanmak zorundasın. Test çözücümüz 3 tahminde bitirdiği oyunları %88'den %85'e düşürdü, en kötü oyunu ise yine 4 tahmindi.",
    ],
    [
      "Kaç cevapta tekrarlanan harf var?",
      "GameLake'in Türkçe listesinde 489 cevabın 200'ünde (yaklaşık %41) bir harf tekrarlanır. En sık tekrarlanan A'dır.",
    ],
  ],
  related: [
    "best-starting-words",
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
  ],
};

export default article;
