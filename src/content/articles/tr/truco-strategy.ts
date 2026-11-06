import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "truco-strategy",
  slug: "truco-taktikleri",
  game: "truco",
  title: "Truco Taktikleri: Envido, Truco ve Blöf",
  seoTitle: "Truco Taktikleri: Envido, Truco ve Blöf | GameLake",
  description: "Truco taktikleri: envido sayına göre ne zaman Envido demeli ve kabul etmeli, ne zaman Truco demeli, önce hangi kart oynanır ve nasıl blöf yapılır.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "İyi bir Truco taktiği sayılarla başlar: **27 ya da üstüyle Envido de, 28 ya da üstüyle kabul et** (daha azıyla No quiero yalnızca 1 puana mal olur). **En iyi kartlardan ikisi elindeyse Truco de** (kılıç ya da sopa ası, kılıç ya da altın 7'si veya 3'ler). İlk eli **orta bir kartla** aç, en iyisini ikinci ele sakla ve çağrıların inandırıcı kalsın diye arada bir blöf yap.",
  sections: [
    {
      heading: "Sayılarla Envido",
      blocks: [
        {
          type: "table",
          head: ["Envido sayın", "Söylemeli misin?", "Kabul etmeli misin?"],
          rows: [
            ["31–33", "Evet, Real envido'yu düşün", "Her zaman"],
            ["28–30", "Evet", "Evet"],
            ["26–27", "Bazen, mano isen", "Riskli"],
            ["25 ya da az", "Yalnızca blöf olarak", "No quiero"],
          ],
          caption: "Beraberlikte mano kazanır, bu yüzden mano bir puan aşağıdan oynayabilir.",
        },
        { type: "tip", text: "Kartlar gelir gelmez envido sayını hesapla. Envido'yu yalnızca ilk kartını oynamadan önce söyleyebilirsin." },
      ],
    },
    {
      heading: "Ne zaman Truco denir",
      blocks: [
        {
          type: "ul",
          items: [
            "**En iyi kartlardan ikisi** (kılıç ası, sopa ası, kılıç 7'si, altın 7'si ya da 3'ler): erkenden Truco de.",
            "**En iyi kartlardan biri ve kazanılmış bir el**: ilk elden sonra söyle.",
            "**2'den büyük hiçbir şey yok**: söyleme; zaten bir el almadıysan onların Truco'sunu reddet.",
          ],
        },
      ],
    },
    {
      heading: "Önce hangi kart",
      blocks: [{ type: "p", text: "İlk eli **orta bir kartla** aç (daha iyi bir kartın varsa bir 2 ya da 3). Kazanırsa ele bir el uzaklıktasın; kaybederse en iyi kartın ikinci el için hâlâ elinde. Kılıç asını ilk oynamak bir el kazandırır ama sonraki iki el için seni zayıf bırakır." }],
    },
    {
      heading: "Blöf",
      blocks: [
        { type: "p", text: "Truco bir blöf oyunudur. Yalnızca güçlü kartlarla çağrı yaparsan iyi bir oyuncu sadece reddeder. Zayıf bir elle **arada bir** Truco de, özellikle ilk eli aldıktan sonra, çünkü o zaman doğal görünür. Reddetmek rakibine yalnızca 1 puana mal olur; el az değerliyken blöf ucuzdur." },
        { type: "p", text: "[Truco](/tr/oyunlar/truco/)'da Zor seviyede Hops'a karşı pratik yap: o da biraz blöf yapar. Önerilen kart ya da çağrı ve nedeni için **Öğret**'e dokun." },
      ],
    },
  ],
  faq: [
    ["Hangi envido kabul etmek için yeterli?", "28 ya da üstü güvenli bir Quiero'dur; 25 ya da altıyla No quiero yalnızca bir puana mal olur."],
    ["Ne zaman Truco demeliyim?", "En iyi kartlardan ikisiyle ya da ilk eli aldıktan sonra elinde hâlâ güçlü bir kart varken."],
    ["En iyi kartımı önce mi oynamalıyım?", "Genelde hayır. Orta bir kartla aç, en iyisini ikinci ele sakla."],
    ["Truco'da blöf işe yarar mı?", "Evet, seyrek yaparsan. Blöf olabilecek bir çağrı, gerçek çağrılarının daha sık kabul edilmesini sağlar."],
  ],
  related: ["how-to-play-truco", "pinochle-bidding-strategy", "hearts-strategy"],
};

export default article;
