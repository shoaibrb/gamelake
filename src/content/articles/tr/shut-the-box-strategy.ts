import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "shut-the-box-strategy",
  slug: "kutuyu-kapat-taktikleri",
  game: "shutthebox",
  title: "Kutuyu Kapat Taktikleri: Hangi Kapakları Kapatmalı?",
  seoTitle: "Kutuyu Kapat Taktikleri ve Olasılıklar | GameLake",
  description: "Gerçek olasılıklarla Kutuyu Kapat taktikleri: neden en büyük kapağı kapatmalısın, ne zaman tek zar atmalısın ve kutu ne sıklıkla kapanır.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Kutuyu Kapat'ta en iyi taktik basit: **tek başına kapatabildiğin en büyük kapağı kapat** (9 attın, 9'u kapat, 5 + 4'ü değil) ve açık kapakların toplamı 6 ya da daha az olunca **tek zara geç**. Büyük kapakları sonradan kapatmak en zorudur; küçük kapakları açık tutmak da her atışı kullanmanın daha çok yolunu verir. Kusursuz oyunla kutuyu **oyunların yaklaşık %9,8'inde** kapatırsın.",
  sections: [
    {
      heading: "Önce büyük kapakları kapat",
      blocks: [
        { type: "p", text: "Bir 9'u kapatabilen atış azdır (9'un kendisi ya da onu içeren bir toplam) ve 7, 8, 9 gidince her şey kolaylaşır. Bu yüzden zarın açık bir kapakla tam tutuyorsa, onu küçük kapaklara bölmek yerine **o tek kapağı kapat**." },
        {
          type: "table",
          head: ["Attığın", "En iyi hamle", "Sonra kutuyu kapatma şansı", "İkinci en iyi"],
          rows: [
            ["9", "9'u kapat", "%14,5", "1 + 8: %6,5"],
            ["8", "8'i kapat", "%11,9", "3 + 5: %5,8"],
            ["7", "7'yi kapat", "%9,8", "2 + 5: %4,8"],
            ["6", "6'yı kapat", "%9,0", "1 + 5: %4,3"],
            ["10", "1 + 9", "%8,7", "2 + 8: %7,4"],
            ["12", "3 + 9", "%10,7", "4 + 8: %9,7"],
          ],
          caption: "İlk atış, dolu kutu, sonrasında kusursuz oyun (tam olarak hesaplandı).",
        },
        { type: "tip", text: "Bir 6'yı 1 + 2 + 3'e bölmek en iyi küçük kapaklarını harcar: şansın %9,0'dan %1,5'e düşer." },
      ],
    },
    {
      heading: "Zar 10 ya da daha fazlaysa",
      blocks: [{ type: "p", text: "Tek bir kapak tutmaz; bu yüzden **9'u (ya da elindeki en büyük kapağı) ve kalanı tamamlayan küçük kapağı** kullan: 10 = 9 + 1, 11 = 9 + 2, 12 = 9 + 3. Büyük bir kapağı kapatmak, bir 1 ya da 2'yi tutmaktan yine daha değerlidir." }],
    },
    {
      heading: "Tek zar mı, iki zar mı?",
      blocks: [
        { type: "p", text: "7, 8 ve 9 kapandığında tek zar atabilirsin. İki zarla 1 hiç gelmez, 2 de 36'da yalnızca bir kez gelir; yani **küçük kapaklar kaldığında tek zar daha iyidir**." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "İki zar", dice: [1, 2], pts: "bitirme %6" }, { label: "Tek zar", dice: [1], pts: "bitirme %22" }] },
          alt: "1 ve 2 numaralı kapaklar açık kaldı. İki zarla kutu %6, tek zarla %22 olasılıkla kapanır.",
          caption: "Yalnızca 1 ve 2 açıkken tek zar neredeyse dört kat daha iyidir.",
        },
        {
          type: "table",
          head: ["Hâlâ açık kapaklar", "İki zar", "Tek zar"],
          rows: [
            ["1, 2", "%6", "%22"],
            ["1, 2, 3", "%19", "%33"],
            ["1, 5", "%16", "%22"],
            ["1, 2, 4", "%24", "%19"],
            ["3, 4", "%19", "%6"],
          ],
          caption: "Oradan kutuyu kapatma şansı, kusursuz oyun. Kapakların toplamı 7 ya da daha fazla değilse tek zar daha iyidir.",
        },
        { type: "p", text: "Pratik kural: **açık kapakların toplamı 6 ya da daha azsa tek zar**, 7 ya da daha fazlaysa iki zar." },
      ],
    },
    {
      heading: "Kutu ne sıklıkla kapanır?",
      blocks: [
        { type: "p", text: "Her atışta kusursuz seçimle yaklaşık **10 oyunda 1** (%9,8). Çoğu oyun birkaç küçük kapak açık kalarak biter; asıl mücadele puanını düşük tutmaktır: yalnızca 1 ve 2 açık kalarak bitirmek (3 puan) neredeyse herkesi yener." },
        { type: "p", text: "[Kutuyu Kapat](/tr/oyunlar/kutuyu-kapat/)'ta Hops'a karşı pratik yap: **Öğret**'e dokun, zarın için en iyi kapakları gösterip nedenini anlatsın." },
      ],
    },
  ],
  faq: [
    ["Kutuyu Kapat'ta en iyi ilk hamle nedir?", "Zarına tam eşit olan kapağı kapat. 10, 11 ya da 12 için 9'u ve farkı tamamlayan küçük kapağı kapat."],
    ["Tek zar mı atmalıyım, iki mi?", "Açık kapakların toplamı 6 ya da daha azsa tek zar, 7 ya da daha fazlaysa iki zar."],
    ["Kutuyu kapatma olasılığı nedir?", "Kusursuz oyun ve tek zar kuralıyla yaklaşık %9,8. Tek zar seçeneği yoksa daha düşüktür."],
    ["Kutuyu Kapat tamamen şans mı?", "Zarlar şanstır, ama seçimlerin şansını çok değiştirir: atışları hep küçük kapaklara bölmek, kutuyu kapatma olasılığını yarıdan fazla düşürebilir."],
  ],
  related: ["how-to-play-shut-the-box", "farkle-strategy", "farkle-scoring"],
};

export default article;
