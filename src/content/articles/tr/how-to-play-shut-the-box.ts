import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-shut-the-box",
  slug: "kutuyu-kapat-nasil-oynanir",
  game: "shutthebox",
  title: "Kutuyu Kapat (Shut the Box) Nasıl Oynanır? Kurallar",
  seoTitle: "Kutuyu Kapat Nasıl Oynanır? Kurallar | GameLake",
  description: "Kutuyu Kapat (Shut the Box) kuralları: iki zar at, toplamı tutan kapakları kapat, ne zaman tek zar atılır, puan nasıl sayılır ve kim kazanır.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Kutuyu Kapat (Shut the Box) oynamak için **iki zar at ve toplamı zara eşit olan açık kapakları kapat**: 8 atarsan 8'i, ya da 6 ile 2'yi, ya da 5, 2 ve 1'i kapatabilirsin. Açık kapaklarla zarı tutturamayana kadar atmaya devam et; puanın **açık kalan kapakların toplamıdır** ve en düşük puan kazanır. **Bütün kapakları kapatırsan hemen kazanırsın.** 7, 8 ve 9 kapandıktan sonra tek zar atabilirsin.",
  sections: [
    {
      heading: "Neler gerekir",
      blocks: [
        { type: "p", text: "Üzerinde 1'den 9'a numaralı dokuz kapak olan bir kutu ve iki zar. [Kutuyu Kapat'ı online oyna](/tr/oyunlar/kutuyu-kapat/); kutu, zarlar ve puan senin yerine tutulur." },
        {
          type: "ul",
          items: [
            "İstediğin kadar oyuncu sırayla birer tur oynar.",
            "Bütün kapaklar açık (dik) başlar.",
            "Her oyuncu takılana kadar oynar, sonra açık kapaklar sayılır.",
          ],
        },
      ],
    },
    {
      heading: "Adım adım bir tur",
      blocks: [
        {
          type: "ol",
          items: [
            "İki zarı at ve topla.",
            "**Toplamı bu sayıya eşit olan açık kapakları** kapat. Bir, iki, üç ya da dört kapak: toplam tam tuttuğu sürece fark etmez.",
            "Yeniden at ve tekrarla.",
            "**Hiçbir açık kapak kombinasyonu** zarı tutmuyorsa turun biter.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Atış", dice: [5, 3], pts: "= 8" }] },
          alt: "5 ve 3 gösteren iki zar, toplam 8.",
          caption: "Bir 8: 8'i, ya da 7 + 1, 6 + 2, 5 + 3 ya da 5 + 2 + 1'i kapatabilirsin.",
        },
        {
          type: "table",
          head: ["Zarın", "Kapatma yolları (dolu kutu)"],
          rows: [
            ["4", "4 · 3 + 1"],
            ["7", "7 · 6 + 1 · 5 + 2 · 4 + 3 · 4 + 2 + 1"],
            ["8", "8 · 7 + 1 · 6 + 2 · 5 + 3 · 5 + 2 + 1 · 4 + 3 + 1"],
            ["12", "9 + 3 · 8 + 4 · 7 + 5 · 9 + 2 + 1 …"],
          ],
          caption: "Hangi kombinasyonu kapatacağını sen seçersin. Seçim önemlidir: taktik rehberine bak.",
        },
      ],
    },
    {
      heading: "Tek zar atmak",
      blocks: [{ type: "p", text: "**7, 8 ve 9 kapandığında** kutunun geri kalanı 21 ya da daha azdır ve **iki zar yerine tek zar** atabilirsin. Geriye yalnızca küçük kapaklar kaldığında tek zar genelde daha iyidir, çünkü iki zarla 1 hiç gelmez, 2 ya da 3 de nadiren gelir." }],
    },
    {
      heading: "Puan ve kazanma",
      blocks: [
        { type: "p", text: "Turun bitince açık kalan kapakları topla: bu senin puanın. 1, 2 ve 4 açık kaldıysa puanın 7'dir. Herkes oynadıktan sonra **en düşük puan kazanır**." },
        { type: "p", text: "**Bütün kapakları** kapatırsan **kutuyu kapatmış** olursun: 0 puanla turu hemen kazanırsın." },
        { type: "tip", text: "Bazı oyuncular açık kapakları bir sayı gibi okur (1, 2 ve 4 açık = 124). GameLake, en yaygın yol olan toplamayı kullanır." },
      ],
    },
    {
      heading: "Kısa kurallar",
      blocks: [
        {
          type: "table",
          head: ["Kural", "GameLake"],
          rows: [
            ["Kapaklar", "1'den 9'a"],
            ["Zarlar", "İki; 7, 8 ve 9 kapanınca tek zar"],
            ["Atış başına kapak", "Toplamı zara tam eşit olan istediğin açık kapaklar"],
            ["Turun sonu", "Hiçbir açık kapak kombinasyonu zarı tutmuyor"],
            ["Puan", "Açık kapakların toplamı, en düşük kazanır"],
            ["Kutuyu kapatmak", "Bütün kapaklar kapalı: anında galibiyet"],
          ],
        },
      ],
    },
  ],
  faq: [
    ["Kutuyu kapatırsan ne olur?", "0 puanla hemen kazanırsın. İyi oynarsan bu yaklaşık 10 oyunda bir olur."],
    ["Bir atışta ikiden fazla kapak kapatılabilir mi?", "Evet. Toplamı zara tam eşit olduğu sürece istediğin kadar açık kapak olur: 10, 4 + 3 + 2 + 1 olabilir."],
    ["Ne zaman tek zar atılır?", "7, 8 ve 9'un hepsi kapandığında. İstersen yine iki zar seçebilirsin."],
    ["Kutuyu Kapat'ı kaç kişi oynayabilir?", "Sırayla istediğin kadar kişi. GameLake'te tek başına, Hops'a karşı, aynı cihazda arkadaşlarınla ya da online dört kişiye kadar oynayabilirsin."],
  ],
  related: ["shut-the-box-strategy", "farkle-rules", "farkle-strategy"],
};

export default article;
