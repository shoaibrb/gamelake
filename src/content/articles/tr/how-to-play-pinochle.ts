import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinochle",
  slug: "pinochle-nasil-oynanir",
  game: "pinochle",
  title: "Pinochle Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "Pinochle Nasıl Oynanır? Kurallar | GameLake",
  description: "Eşli Pinochle'ı adım adım öğren: 48 kartlık deste, ihale, koz seçimi, perler, el oynama kuralları, puanlı kartlar ve sayım.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pinochle (eşli, 4 oyuncu) oynamak için **48 kartlık desteyi** (her renkte ikişer 9, J, Q, K, 10, A) dağıt: herkese 12 kart. Oyuncular takımlarının kaç puan yapacağını **ihaleye** söyler; ihaleyi alan **kozu seçer**, herkes **perlerini** (puanlı kart dizilerini) açar, sonra 12 **el** oynanır ve alınan her **as, on ve papaz 10 puandır**. İhaleyi alan takım söylediği puana ulaşmalıdır, yoksa o puanı kaybeder. 1.500'e ilk ulaşan takım kazanır.",
  sections: [
    {
      heading: "Oyuncular, takımlar ve deste",
      blocks: [
        {
          type: "ul",
          items: [
            "İki takımda dört oyuncu; eşler karşılıklı oturur.",
            "48 kart: her renkte ikişer 9, J, Q, K, 10 ve A.",
            "Bir renk içinde büyükten küçüğe sıra: **A, 10, K, Q, J, 9**. Dikkat: 10, papazdan büyüktür.",
            "Aynı iki karttan önce oynanan eli alır.",
          ],
        },
        { type: "p", text: "[Pinochle'ı online oyna](/tr/oyunlar/pinochle/): eşin Shelly, rakiplerin Hops ve Pip." },
      ],
    },
    {
      heading: "1. İhale",
      blocks: [{ type: "p", text: "Dağıtanın solundan başlayarak oyuncular takımlarının kaç puan yapacağını (per artı eller) söyler. En düşük ihale genelde **250**'dir ve 10'ar 10'ar artar. Pas diyen ihaleden çıkar. Son kalan ihaleyi alır ve kozu seçer." }],
    },
    {
      heading: "2. Perler",
      blocks: [
        { type: "p", text: "Herkes perlerini açar: takımına puan getiren kart dizileri." },
        {
          type: "table",
          head: ["Per", "Kartlar", "Puan"],
          rows: [
            ["Seri", "Kozdan A, 10, K, Q, J", "150"],
            ["Koz evliliği", "Kozdan K, Q", "40"],
            ["Evlilik", "Başka bir renkten K, Q", "20"],
            ["Pinochle", "Q♠ ve J♦", "40"],
            ["Koz dokuzu", "Kozun 9'u", "10"],
            ["Dört as", "Her renkten bir as", "100"],
            ["Dört papaz", "Her renkten bir papaz", "80"],
            ["Dört kız", "Her renkten bir kız", "60"],
            ["Dört vale", "Her renkten bir vale", "40"],
          ],
          caption: "ABD'de yaygın değerler. Çift perler çok daha fazla değerlidir (çift seri 1.500).",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["Q♠", "J♦"] }] },
          alt: "Maça kızı ve karo vale yan yana.",
          caption: "Bir pinochle: Q♠ ile J♦, 40 puan.",
        },
      ],
    },
    {
      heading: "3. Elleri oynamak",
      blocks: [
        {
          type: "ol",
          items: [
            "İlk eli ihaleyi alan açar; her eli alan bir sonrakini açar.",
            "**Renge uymak** zorunludur ve elinden geliyorsa o ana kadarki en büyük kartı **geçen** bir kart oynamalısın.",
            "Renge uyamıyorsan **koz çakmak** zorundasın; oynanmış bir kozu geçebiliyorsan geçmelisin.",
            "Ancak ne renge uyabiliyor ne koz çakabiliyorsan istediğin kartı atabilirsin.",
          ],
        },
      ],
    },
    {
      heading: "4. Elin sayımı",
      blocks: [
        { type: "p", text: "Her takım aldığı **her as, on ve papaz için 10**, son el için de 10 puan yazar (toplam 250). Bir takım perlerini ancak en az bir el aldıysa korur. İhaleyi alan takımın per artı el puanı ihaleye ulaşırsa hepsini yazar; ulaşmazsa **ihaleyi kaybeder** (ihale kadar eksi yazar) ve o elde başka puan almaz. Diğer takım her zaman yaptığını yazar." },
        { type: "p", text: "Çözümlü örnekler için [Pinochle puan tablosu](/tr/rehberler/pinochle-puan-tablosu/) rehberine bak." },
      ],
    },
  ],
  faq: [
    ["Pinochle destesinde kaç kart var?", "48: dört rengin her birinde ikişer 9, J, Q, K, 10 ve A."],
    ["Pinochle'da 10 papazı geçer mi?", "Evet. Bir renk içinde sıra A, 10, K, Q, J, 9'dur."],
    ["En düşük ihale kaçtır?", "Eşli Pinochle'da genelde 250; herkes pas derse dağıtan ihaleyi 250'den almak zorundadır."],
    ["Oyunu kaç puan kazandırır?", "En yaygın hedef 1.500; GameLake'te 1.000'e kadar daha kısa bir oyun da var."],
  ],
  related: ["pinochle-scoring-and-meld", "pinochle-bidding-strategy", "how-to-play-spades"],
};

export default article;
