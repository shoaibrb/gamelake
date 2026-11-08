import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-scoring",
  slug: "burraco-puan-hesabi",
  game: "burraco",
  title: "Burraco Puan Hesabı: Kart Değerleri, Bonuslar ve Cezalar",
  seoTitle: "Burraco Puan Hesabı: Kart Değerleri, Bonuslar | GameLake",
  description:
    "Burraco'da puan nasıl hesaplanır: kart değerleri, +200 temiz ve +100 kirli burraco, bitirmek için +100, -100 pozzetto cezası ve el toplamı.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Burraco'da serilerindeki her kartın değerini ve bonusları toplar, elinde kalan kartları çıkarırsın.** Kartlar şu değerdedir: **As 15, 2 20, joker 30, 8'den papaza kadar 10, 3'ten 7'ye beş**. Temiz burraco **200**, kirli burraco **100**, eli bitirmek **100** ekler; pozzettonu hiç almadıysan **100 kaybedersin**. 2005'e (hızlı oyunda 1005) ilk ulaşan kazanır.",
  sections: [
    {
      heading: "Kart değerleri",
      blocks: [
        {
          type: "table",
          head: ["Kart", "Puan"],
          rows: [
            ["Joker", "30"],
            ["2", "20"],
            ["As", "15"],
            ["Papaz, Kız, Vale, 10, 9, 8", "10"],
            ["7, 6, 5, 4, 3", "5"],
          ],
          caption: "Aynı değerler serideyken senin lehine, elindeyken aleyhine sayılır.",
        },
      ],
    },
    {
      heading: "Bonuslar ve cezalar",
      blocks: [
        {
          type: "table",
          head: ["Durum", "Puan"],
          rows: [
            ["Temiz burraco (7+ kart, joker kart yok)", "+200"],
            ["Kirli burraco (joker kartlı 7+ kart)", "+100"],
            ["Eli bitirmek (eli kapatmak)", "+100"],
            ["Pozzettonu hiç almamak", "−100"],
            ["Elde kalan her kart", "− değeri kadar"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["4♥", "5♥", "6♥", "7♥", "8♥", "9♥", "10♥"],
              },
            ],
          },
          alt: "Kupa dörtten ona yedi kartlık ardışık seri.",
          caption: "Temiz bir burraco: kartlar 5+5+5+5+10+10+10 = 50, artı 200 = 250.",
        },
      ],
    },
    {
      heading: "Bir elin hesabı",
      blocks: [
        {
          type: "p",
          text: "Diyelim ki eli temiz bir burracoyla (yukarıdaki gibi 250), üç papazlık bir takımla (30) ve 8♠ 9♠ 10♠ seriyle (30) bitirdin. Pozzettonu da aldın ve elinde kart kalmadı.",
        },
        {
          type: "ul",
          items: [
            "Serilerdeki kartlar: 50 + 30 + 30 = **110**",
            "Temiz burraco bonusu: **+200**",
            "Eli bitirmek: **+100**",
            "Toplam: **410**",
          ],
        },
        {
          type: "p",
          text: "Rakibin kendi serilerini ve bonuslarını ekler, sonra elinde kalan her kartı çıkarır. Resimli kartlar ve jokerlerle dolu büyük bir el ona çok puana mal olabilir.",
        },
      ],
    },
    {
      heading: "Oyunu kazanmak",
      blocks: [
        {
          type: "p",
          text: "Puanlar elden ele devreder. Maç biri **2005**'e (hızlı oyunda **1005**'e) ulaşınca biter; yüksek puanlı kazanır. [Burraco](/tr/oyunlar/burraco/) oyununda oyna, daha hızlı puan yapmanın yolları için [Burraco nasıl kazanılır](/tr/rehberler/burraco-nasil-kazanilir/) rehberine bak.",
        },
      ],
    },
  ],
  faq: [
    [
      "Bir burraco kaç puan eder?",
      "Temiz burraco +200, kirli burraco +100; ayrıca içindeki kartların değeri de sayılır.",
    ],
    [
      "Burraco'da joker kaç puandır?",
      "30 puan, en değerli karttır. 2 yirmi, As on beş puandır.",
    ],
    [
      "Pozzettoyu hiç almazsam ne olur?",
      "Elin sonunda 100 puan kaybedersin.",
    ],
    [
      "Elimdeki kartlar aleyhime sayılır mı?",
      "Evet, kart değerleri kadar. Bu yüzden el bitmeden yüksek kartları açmalısın.",
    ],
    [
      "Kaç puana kadar oynanır?",
      "Tam oyunda 2005, hızlı oyunda 1005.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-strategy"],
};

export default article;
