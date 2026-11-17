import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hangman",
  slug: "adam-asmaca-nasil-oynanir",
  game: "hangman",
  title: "Adam Asmaca Nasıl Oynanır? (Daha Sık Kazanmak İçin)",
  seoTitle: "Adam Asmaca Nasıl Oynanır? Kurallar | GameLake",
  description: "Adam asmaca kuralları sade bir dille: kelime nasıl hazırlanır, doğru ve yanlış tahminler nasıl işler, kazandıran harf sırası ve taktikler.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Adam asmacada bir oyuncu **gizli bir kelime** seçer ve **her harf için bir çizgi** çizer. Diğer oyuncu **her seferinde bir harf** söyler: harf kelimede varsa geçtiği her yere yazılır, yoksa **adam çizimine bir parça eklenir**. Çizim bitmeden kelimeyi bulan kazanır. Türkçede **A, E ve İ** ile başla, sonra **N, R, L ve K** gibi sık ünsüzleri dene.",
  sections: [
    {
      heading: "Kurallar",
      blocks: [
        {
          type: "ol",
          items: [
            "Kelimeyi seçen bir kelime düşünür ve her harf için bir çizgi (_) çizer. **Kategoriyi** söylemek (bir hayvan, bir yiyecek) oyunu daha adil yapar.",
            "Tahmin eden bir harf söyler.",
            "Harf kelimede varsa geçtiği **her** yere yazılır.",
            "Yoksa çizimin bir sonraki parçası çizilir ve harf bir kenara yazılır, böylece kimse onu iki kez söylemez.",
            "Tahmin eden, istediği an kelimenin tamamını söyleyebilir. Yanlış kelime genelde bir hata sayılır.",
            "Tahmin eden kelimeyi tamamlarsa kazanır; çizim önce biterse kelimeyi seçen kazanır.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "AEİN", used: [1, 2], slots: "_A__AN", theme: "Hayvan" },
          alt: "A, E, İ ve N harf kartları; E ve İ hata olarak soluk. Altında bir hayvan için _A__AN deseni.",
          caption: "Hayvan, 6 harf, iki hata: _A__AN, KAPLAN ya da TAVŞAN olabilir. L'yi dene: varsa KAPLAN, yoksa TAVŞAN.",
        },
      ],
    },
    {
      heading: "Kaç hata hakkın var?",
      blocks: [{ type: "p", text: "Çizimin ne kadar ayrıntılı olduğuna bağlı. Klasik figür **6 hata** sürer (baş, gövde, iki kol, iki bacak); darağacını da çizersen (taban, direk, kiriş, ip) 10 olur. [GameLake Adam Asmaca](/tr/oyunlar/adam-asmaca/)'da **Kolay'da 10, Normal'de 7, Zor'da 5 hata** hakkın var." }],
    },
    {
      heading: "İlk denenecek en iyi harfler",
      blocks: [
        {
          type: "table",
          head: ["Sıra", "Harfler", "Neden"],
          rows: [
            ["1.", "A, E, İ", "Türkçenin en sık harfleri."],
            ["2.", "N, R, L, K", "En sık ünsüzler."],
            ["3.", "I, M, Y, U, T, S, D", "Sık ama ilk sıralarda değil."],
            ["Sonra", "B, O, Ü, Ş, Z, G, Ç", "Ortadakiler: deseni izleyerek seç."],
            ["En son", "H, Ğ, V, C, Ö, P, F, J", "Nadir harfler: yalnızca desen gösteriyorsa."],
          ],
        },
        { type: "p", text: "**I ile İ'ye dikkat.** Oyunda noktalı İ ve noktasız I ayrı harflerdir: İ'yi söylemek KIRMIZI'daki I'ları açmaz. A, E ve İ boşa gittiyse noktasız I'yı mutlaka dene: KIŞ, KILIÇ ve KIRMIZI gibi kelimelerin tek ünlüsü odur." },
      ],
    },
    {
      heading: "Adam asmacayı kazandıran taktikler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Harf değil, desen düşün.** _A__AN'ı görünce uyan kelimeleri say (KAPLAN, TAVŞAN) ve onları en iyi ayıran harfi seç.",
            "**Eklere bak.** -LER, -LAR, -CI, -Cİ, -LIK ve -LİK her yerde; L ya da C'de bir isabet bütün bir eki gösterebilir.",
            "**Büyük ünlü uyumunu kullan.** Türkçe kelimelerde ünlüler genelde ya hep kalın (A, I, O, U) ya hep incedir (E, İ, Ö, Ü): ilk ünlü A ise, sıradakiler muhtemelen A, I, O ya da U'dur.",
            "**Kategoriyi kullan.** \"Kuşlar\"da _U_U, büyük ihtimalle KUĞU'dur.",
            "**Eminsen kelimeyi söyle.** Erken söylemek bir sonraki tur için hata hakkı kazandırır.",
          ],
        },
        { type: "tip", text: "[GameLake Adam Asmaca](/tr/oyunlar/adam-asmaca/)'da takıldın mı? Öğret'e dokun, Hops desene hâlâ uyan en çok kelimede geçen harfi önersin: en iyi oyuncuların kullandığı taktiğin aynısı." },
      ],
    },
    {
      heading: "Denenecek çeşitlemeler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Deyimler:** kelime yerine bir deyim ya da atasözü tahmin edin; boşlukları gösterin. [Adam asmaca kelimeleri ve deyimlerine](/tr/rehberler/adam-asmaca-kelimeleri/) bak.",
            "**Zor mod:** nadir harfli kısa kelimeler. [Zor adam asmaca kelimelerini](/tr/rehberler/zor-adam-asmaca-kelimeleri/) dene.",
            "**Takımlar:** iki takım sırayla tahmin eder; her takımın kendi hata hakkı vardır.",
            "**Günün kelimesi:** GameLake'te her gün herkes için aynı olan ortak bir kelime var.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Adam asmaca nasıl oynanır?", "Bir oyuncu gizli bir kelime seçer ve her harf için bir çizgi çizer. Diğeri harf söyler: doğru harfler yerlerine yazılır, yanlışlar çizime bir parça ekler. Çizim bitmeden kelimeyi bulmak gerekir."],
    ["Adam asmacada kaç tahmin hakkı var?", "Genelde 6 yanlış: baş, gövde, iki kol ve iki bacak; darağacı da çiziliyorsa daha fazla. GameLake'te Kolay'da 10, Normal'de 7, Zor'da 5. Doğru tahminler hakkından düşmez."],
    ["Adam asmacada ilk hangi harf söylenmeli?", "Türkçede A ya da E: en sık harfler bunlar. Sonra İ'yi ve N, R, L, K ünsüzlerini dene."],
    ["Adam asmacada en zor kelime hangisi?", "A, E ve İ içermeyen, nadir harfli kısa kelimeler; BUZ, GÜÇ, ÖKÜZ ya da KIRMIZI gibi. Zor adam asmaca kelimeleri listemize bak."],
    ["Adam asmacada kelimenin tamamı tahmin edilebilir mi?", "Evet, istediğin an. Çoğu kişi yanlış kelimeyi bir hata sayar."],
    ["Arkadaşlarla online adam asmaca oynanır mı?", "Evet. GameLake Adam Asmaca'da tek cihazda oynamak için 2 oyuncuyu, 2 ile 6 kişiye bağlantı göndermek için Çevrimiçi ve Arkadaşınla oyna'yı seç."],
  ],
  related: ["hard-hangman-words", "good-hangman-words", "how-to-play-word-ladder"],
};

export default article;
