import type { TranslatedArticle } from "../types";

/** UZAT across, USTA and TOKA down, TÜRK_ waiting for its Ü. */
const grid = ["UZAT#", "S##O#", "TÜRK.", "A##A#"];

const article: TranslatedArticle = {
  source: "crossword-tips",
  slug: "bulmaca-ipuclari",
  game: "crossword",
  title: "Bulmaca İpuçları: Daha Hızlı Çöz, Takıldığın Yerden Kurtul",
  seoTitle: "Bulmaca Çözme İpuçları | GameLake",
  description: "Pratik bulmaca ipuçları: nereden başlanır, takılınca ne yapılır, çoğul ve zaman ekleri, boşluk doldurma ipuçları ve her gün mini bulmaca alışkanlığı.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "En iyi bulmaca ipuçları şunlardır: **önce boşluk doldurma ipuçlarıyla başla**, **emin olduğun ekleri yaz** (ipucu çoğulsa -LER ya da -LAR, geçmiş zamansa -DI), **her cevaptan onu kesen kelimelere doğru ilerle** ve tek bir ipucuna bakıp durmak yerine **takılınca hemen başka bir ipucuna geç**. **Her gün bir mini bulmaca** gelişmenin en hızlı yoludur: günde birkaç dakika, bulmacaların kelime dağarcığını öğretir.",
  sections: [
    {
      heading: "Nereden başlamalı",
      blocks: [
        {
          type: "ol",
          items: [
            "**Önce boşluk doldurma ipuçları.** \"Ayağını yorganına göre ___\" (UZAT) genelde tablodaki en kolay ipucudur.",
            "**Sonra kısa cevaplar.** Üç ve dört harfli kelimelerin az seçeneği vardır ve uzun kelimeler için harf verir.",
            "**Takılmadan önce bütün ipuçlarını bir kez oku.** Alt köşedeki bir şey çok kolay olabilir.",
            "**Elindekinden genişle.** Her yeni cevap, onu kesen kelimelere harf verir.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: grid, blocks: true, active: ["2,0", "2,1", "2,2", "2,3", "2,4"], cursor: "2,4" },
          alt: "Küçük bir bulmaca. Üst sırada soldan sağa UZAT yazılı, USTA ve TOKA yukarıdan aşağı iniyor, üçüncü sıra soldan sağa TÜRK okunuyor ve sondaki boş kare imleçle vurgulanmış.",
          caption: "UZAT ile başla; USTA ve TOKA hemen gelir. Şimdi TÜRK_ için tek bir harf kaldı.",
        },
      ],
    },
    {
      heading: "İpucundaki işaretler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Çoğul ipucu, çoğul cevap:** \"Ağaçlar\" -LER ya da -LAR ile biter (ÇAMLAR, MEŞELER).",
            "**Zaman uyar:** ipucu geçmiş zamandaysa (\"Koştu\"), cevap da öyledir (KAÇTI, KAÇ değil).",
            "**Kısaltmalar:** ipucunda \"kısaca\" ya da bir kısaltma varsa (\"Doktor, kısaca\") cevap da kısaltmadır (DR).",
            "**Soru işareti:** kelime oyunu var demektir. \"Dişi var ama ısırmaz?\" TARAK olabilir.",
            "**Yabancı diller:** \"Fransızca\" ya da \"İngilizce\" geçiyorsa cevap da o dildedir (\"Fransızca dost\" = AMI).",
          ],
        },
      ],
    },
    {
      heading: "Takıldığında ne yapmalı",
      blocks: [
        {
          type: "ol",
          items: [
            "**Bırak, sonra dön.** Zihnin üzerinde çalışmaya devam eder; takılan ipuçlarının çoğu ikinci bakışta çözülür.",
            "**Başka bir anlam dene.** \"Yüz\" bir sayı, insan yüzü ya da suda yüzmek olabilir.",
            "**İpucunu yüksek sesle oku.** Kelime oyunlarını ve çift anlamları duymana yardım eder.",
            "**Emin olduğun bir harfi yaz** (çoğu zaman son harf) ve onu kesen bir kelimenin oturup oturmadığına bak.",
            "**Göster'den önce Kontrol et'i kullan.** Yanlış bir harfi bulmak, bütün cevabın verilmesinden iyidir.",
          ],
        },
      ],
    },
    {
      heading: "Mini bulmaca ipuçları",
      blocks: [
        {
          type: "ul",
          items: [
            "**Her kare kesişir:** her harf hem bir yatay hem bir dikey kelimeye aittir, yani bir cevap hep bir diğerine yardım eder.",
            "**Hız durmamaktan gelir.** Tereddüt ettiğin an sıradaki ipucuna geç.",
            "Oldukça eminsen **bütün sırayı yaz**: onu kesen kelimeler doğrulayacaktır.",
            "**Ekleri düşün.** Türkçede cevaplar sık sık -LER, -LIK, -CI gibi eklerle biter; sondaki harfleri tahmin etmek kolaylaşır.",
          ],
        },
      ],
    },
    {
      heading: "Bulmacada nasıl gelişilir",
      blocks: [
        { type: "p", text: "Her gün küçük bir bulmaca çöz. Bulmacalar aynı kullanışlı kelimeleri tekrar tekrar kullanır (ATA, ANA, OBA, ALA, ARI) ve günlük alışkanlık bunları çabuk öğretir. Bilemediğin ipuçlarının cevaplarını oku: gelecek hafta hemen aklına gelirler. [Adım adım bulmaca rehberimiz](/tr/rehberler/bulmaca-nasil-cozulur/) her bulmacacının öğrendiği kısa kelimeleri toplar." },
        { type: "tip", text: "[GameLake Günlük Bulmaca](/tr/oyunlar/bulmaca/) her gün herkes için aynı olan yeni bir bulmaca sunar. Kontrol et yanlış harfleri işaretler, Göster bir harf doldurur (bulmaca başına üç), daha az gösterme ve daha kısa süre daha çok yıldız kazandırır." },
      ],
    },
  ],
  faq: [
    ["Bulmacada nasıl gelişilir?", "Her gün küçük bir bulmaca çöz, boşluk doldurma ipuçlarıyla başla, sık tekrar eden kısa kelimeleri öğren (ATA, ANA ve OBA gibi) ve bilemediğin ipuçlarının cevaplarını oku."],
    ["Bulmacada ilk ne yapılmalı?", "İpuçlarını okuyup boşluk doldurmaları ve kısa cevapları yazmak. Sonra bu harflerden, onları kesen kelimelere doğru ilerlemek."],
    ["Bulmaca ipucundaki soru işareti ne demek?", "Kelime oyunu: ipucu düz anlamıyla alınmamalı. Çift anlamları ve deyimleri düşün."],
    ["Bulmaca cevaplarına bakmak hile mi?", "Bulmaca senin. Bakmak yeni kelimeler öğretir ama eğlencenin çoğunu korumak için önce yalnızca yanlış harfleri işaretleyen Kontrol et'i dene."],
    ["Mini bulmaca ne kadar sürer?", "Yeni başlayanlar genelde 3–5 dakikada bitirir; düzenli çözenler 5 × 5'lik bir mini bulmacayı yaklaşık bir dakikada bitirir."],
  ],
  related: ["how-to-do-a-crossword-puzzle", "hard-hangman-words", "word-ladder-tips"],
};

export default article;
