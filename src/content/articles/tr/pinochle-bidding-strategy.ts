import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-bidding-strategy",
  slug: "pinochle-ihale-taktikleri",
  game: "pinochle",
  title: "Pinochle İhale Taktikleri: Ne Kadar Söylemeli?",
  seoTitle: "Pinochle İhale Taktikleri | GameLake",
  description: "Eşli Pinochle için ihale taktikleri: perlerini say, koz uzunluğunu değerlendir, eşinin ihalelerini oku ve batmaktan kaçın.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pinochle'da iyi bir ihale **perlerin + eşinden yaklaşık 20–40 + beklediğin puanlı kartlardır** (ortalama bir elde 100–130 civarı, uzun koz ve aslarla daha fazla). İhaleyi almak için yalnızca **5 ya da daha fazla kartlık bir koz rengin** varsa yüksel; kısa renklerle pas de, perlerin zaten puan getirir. Batmak ihalenin tamamına mal olur, bu yüzden **umduğunu değil, yapacağını söyle**.",
  sections: [
    {
      heading: "İhaleden önce say",
      blocks: [
        {
          type: "ol",
          items: [
            "Koz yapacağın rengi seç: en uzun renk, mümkünse A ve 10'uyla.",
            "O renk kozken perlerini topla.",
            "Eşinin perleri için 20–40 ekle.",
            "Beklediğin puanlı kartları ekle: normalde 100–130, 6 koz ve iki asla 150 ve üstü.",
          ],
        },
      ],
    },
    {
      heading: "En önemlisi koz uzunluğu",
      blocks: [
        {
          type: "table",
          head: ["Eldeki koz", "Anlamı", "İhale?"],
          rows: [
            ["4 ya da az", "Üstüne koz çakılır", "Per çok büyük değilse pas"],
            ["5", "Oynanabilir bir kontrat", "Perler fena değilse söyle"],
            ["6+", "Eli sen yönetirsin", "Güvenle söyle"],
          ],
        },
        { type: "tip", text: "Aslar el alır ve puan getirir. Koz renginde iki as, fazladan bir evlilikten daha değerlidir." },
      ],
    },
    {
      heading: "Eşini oku",
      blocks: [{ type: "p", text: "Eşinin ilk ihalesi bir şey anlatır. Bir sıçrama (örneğin 250'den doğrudan 300'e) genelde güçlü per ya da uzun bir renk demektir; en düşük ihale ise yalnızca ihaleyi açık tutma işareti olabilir. Eşin güçlü söylüyorsa ve sende destek varsa (aslar, onun renginde bir evlilik), ihaleyi canlı tut." }],
    },
    {
      heading: "Batmaktan kaçın",
      blocks: [
        {
          type: "ul",
          items: [
            "Bedelini unutma: 350'de batmak, skoru 350 artı pas deseydin yapacağın kadar değiştirir.",
            "Durum yakınsa **pas de**: takımın bir el alırsa perlerin yine sayılır.",
            "Oyunun sonunda daha cesur söyle, ama yalnızca batmak oyunu kaybettiremeyecekse.",
          ],
        },
        { type: "p", text: "[Pinochle](/tr/oyunlar/pinochle/)'da dene: Kolay ve Orta seviyede **Öğret** bir ihale önerir ve saydığı perleri gösterir." },
      ],
    },
  ],
  faq: [
    ["Pinochle'da iyi bir açılış ihalesi nedir?", "Ortalama per ve beş kozla en düşükten (250) aç ve ihalenin sana daha fazlasını anlatmasına izin ver."],
    ["Kaç puanlı kart beklemeliyim?", "Ortalama bir elde 100–130 civarı; uzun koz ve birkaç asla daha fazla."],
    ["Perim az ama rengim uzunsa söylemeli miyim?", "Çoğu zaman evet: aslarla birlikte 6 ya da daha fazla koz, 250 puanın çoğunu tek başına alabilir."],
    ["İhaleyi alıp tutturamazsam ne olur?", "Takımın batar ve ihale kadar puan skorundan düşülür."],
  ],
  related: ["how-to-play-pinochle", "pinochle-scoring-and-meld", "spades-strategy"],
};

export default article;
