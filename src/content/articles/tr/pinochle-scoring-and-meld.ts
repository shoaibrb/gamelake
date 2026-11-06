import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-scoring-and-meld",
  slug: "pinochle-puan-tablosu",
  game: "pinochle",
  title: "Pinochle Puanlama ve Per Tablosu",
  seoTitle: "Pinochle Puanlama ve Per Tablosu | GameLake",
  description: "Pinochle puanlaması: çift perlerle tam per tablosu, puanlı kartların sayımı, ihaleyi alan takımın ne zaman battığı ve çözümlü bir el örneği.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pinochle'da her el **per + eller** olarak puanlanır. Perler, koz seçildikten sonra elindeki kartlarla sayılır (kozdan A-10-K-Q-J serisi **150**, bir pinochle **40**, dört as **100**). Eller puanlı kartlardan gelir: aldığın **her as, on ve papaz 10**, **son el için de 10**, toplam 250. İhaleyi alan takım söylediğini yapmalıdır, yoksa **ihale kadar puan kaybeder**.",
  sections: [
    {
      heading: "Per tablosu",
      blocks: [
        {
          type: "table",
          head: ["Sınıf", "Per", "Tek", "Çift"],
          rows: [
            ["Koz", "Seri (kozdan A 10 K Q J)", "150", "1.500"],
            ["Koz", "Koz evliliği (kozdan K Q)", "40", "80"],
            ["Koz", "Koz dokuzu (kozun 9'u)", "her biri 10", "20"],
            ["Dörtlüler", "Dört as", "100", "1.000"],
            ["Dörtlüler", "Dört papaz", "80", "800"],
            ["Dörtlüler", "Dört kız", "60", "600"],
            ["Dörtlüler", "Dört vale", "40", "400"],
            ["Pinochle", "Q♠ + J♦", "40", "300"],
            ["Evlilik", "Koz olmayan bir renkten K Q", "20", "40"],
          ],
          caption: "ABD'de yaygın değerler. Bir kart farklı sınıflarda puan alabilir, ama aynı sınıfta iki kez sayılmaz.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["A♥", "10♥", "K♥", "Q♥", "J♥"] }] },
          alt: "Kupa ası, onu, papazı, kızı ve valesi.",
          caption: "Kupa kozken kupa serisi: 150. Seri içindeki papaz ve kız ayrıca koz evliliği sayılmaz.",
        },
      ],
    },
    {
      heading: "Puanlı kartlar",
      blocks: [{ type: "p", text: "Eller oynandıktan sonra takımının aldığı **her as, on ve papaz için 10 puan** say. 24 puanlı kart (240) artı **son el için 10** vardır; yani iki takım her elde 250 puanı paylaşır." }],
    },
    {
      heading: "İhaleyi tutturmak ya da batmak",
      blocks: [
        {
          type: "table",
          head: ["Durum", "İhaleyi alan takım", "Diğer takım"],
          rows: [
            ["Per + eller ≥ ihale", "Per + elleri yazar", "Kendi per + ellerini yazar"],
            ["Per + eller < ihale", "Batar (−ihale)", "Kendi per + ellerini yazar"],
            ["Bir takım hiç el almadı", "Perlerini de kaybeder", "—"],
          ],
        },
      ],
    },
    {
      heading: "Çözümlü bir örnek",
      blocks: [
        { type: "p", text: "Takımın kupa kozla **300** ihale aldı. Sen bir seri (150), eşin bir pinochle (40) açıyor: **190 per**. Ellerde 13 puanlı kart ve son eli alıyorsunuz: **140**. Toplam 330 ≥ 300, yani 330 yazarsınız. Ellerden yalnızca 100 alsaydınız (toplam 290), batardınız ve **−300** yazardınız." },
        { type: "tip", text: "İhaleden önce perlerini topla ve eşinin 20–40 daha getireceğini varsay. Denk takımlar arasında puanlı kartlar genelde 125–125 civarında paylaşılır." },
      ],
    },
  ],
  faq: [
    ["Pinochle'da seri kaç puan?", "150 puan: kozdan as, on, papaz, kız ve vale. İki seri (çift seri) 1.500'dür."],
    ["Bir pinochle kaç puan?", "Maça kızı ile karo vale 40; çift pinochle 300."],
    ["Batmak ne demek?", "İhaleyi alan takım söylediği puana ulaşamadı; ihale kadar puan kaybeder ve o elde başka puan yazmaz."],
    ["Kaç puanlı kart var?", "Her biri 10 puanlık yirmi dört as, on ve papaz, artı son el için 10: her elde 250."],
  ],
  related: ["how-to-play-pinochle", "pinochle-bidding-strategy", "spades-scoring"],
};

export default article;
