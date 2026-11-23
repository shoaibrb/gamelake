import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-rules",
  slug: "farkle-kurallari",
  game: "farkle",
  title: "Farkle kuralları: Zar oyunu nasıl oynanır?",
  seoTitle: "Farkle kuralları: Adım adım nasıl oynanır? | GameLake",
  description:
    "Farkle kuralları basitçe: neler gerekir, bir tur nasıl geçer, hangi zarlar puan getirir, sıcak zarlar, Farkle nedir, 500 kuralı ve 10.000'de kazanmak.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Farkle, **altı zarla** oynanan, **iki ya da daha çok oyuncu** için bir zar oyunudur. Sıran gelince altı zarı atarsın, **puan getiren en az bir zarı ayırırsın** (1 100, 5 50 puan, üçlü ise yüz × 100 puan) ve sonra seçersin: daha çok puan için **kalan zarları atarsın** ya da elindekini **kasaya koyarsın**. Bir atışta puan getiren hiçbir şey yoksa bu bir **Farkle** olur: o turun bütün puanlarını kaybedersin. **10.000 puana** ilk ulaşan son turu başlatır ve en yüksek skor kazanır.",
  sections: [
    {
      heading: "Neler gerekir?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Altı normal zar** ve atmak için bir zar kabı ya da tepsi.",
            "**İki ya da daha çok oyuncu**: Farkle her sayıda oyuncuyla oynanır ama en eğlencelisi 2 ila 6 kişidir.",
            "Skoru tutmak için **kâğıt ve kalem** (ya da her şeyi senin yerine toplayan [GameLake'teki Farkle'ı](/tr/oyunlar/farkle/) oyna).",
          ],
        },
        {
          type: "p",
          text: "Farkle'ın başka pek çok adı var: **10.000, Zilch, Hot Dice, Dix mille, Zehntausend**. Aşağıdaki kurallar en yaygın modern sürümdür.",
        },
      ],
    },
    {
      heading: "Bir tur nasıl geçer?",
      blocks: [
        {
          type: "ol",
          items: [
            "**Altı zarın hepsini at.**",
            "**Puan getiren en az bir zarı** (ya da puan getiren bir kombinasyonu) **ayır.** Birden fazla zar ayırabilirsin ama ayırdığın her zar puan getirmeli ve puan getiren zarlar **aynı atıştan** gelmeli.",
            "**Karar ver: at ya da kasaya koy.** Daha çok puan için ayırmadığın zarları at ya da turun toplamını kasaya koyup zarları sıradakine ver.",
            "Cesaretin yettiği sürece **devam et**. Her atışta puan getiren en az bir zar daha ayır.",
            "Bir atışta **puan getiren hiç zar yoksa** Farkle yapmışsındır: turun biter ve o tur sana hiç puan getirmez.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "1. atış", dice: [1, 4, 5, 2, 6, 6], keep: [0, 2], pts: "+150" },
              { label: "2. atış", dice: [5, 5, 5, 2], keep: [0, 1, 2], pts: "+500" },
              { label: "Kasaya koy", dice: [], pts: "650" },
            ],
          },
          alt: "Zar sıraları. 1. atış: 1, 4, 5, 2, 6, 6; 1 ve 5 kehribar rengi halkayla işaretli, artı 150. Dört zarla 2. atış: 5, 5, 5, 2; üç 5 işaretli, artı 500. Sonra Kasaya koy: 650.",
          caption: "1'i ve 5'i ayır (150), dört zar at, üç tane 5 getir (500), sonra son bir zarı riske atmak yerine 650'yi kasaya koy.",
        },
      ],
    },
    {
      heading: "Hangi zarlar puan getirir?",
      blocks: [
        {
          type: "table",
          head: ["Zarlar", "Puan"],
          rows: [
            ["Her 1", "100"],
            ["Her 5", "50"],
            ["Üç tane 1", "1.000"],
            ["Üç tane 2 / 3 / 4 / 5 / 6", "200 / 300 / 400 / 500 / 600"],
            ["Dörtlü", "1.000"],
            ["Beşli", "2.000"],
            ["Altılı", "3.000"],
            ["Kent 1-2-3-4-5-6", "1.500"],
            ["Üç çift", "1.500"],
            ["Dörtlü + çift", "1.500"],
            ["İki üçlü", "2.500"],
          ],
          caption: "GameLake'in de kullandığı yaygın modern Farkle puanlaması.",
        },
        {
          type: "p",
          text: "2, 3, 4 ve 6 tek başına puan getirmez; yalnızca üçlüde ya da daha büyük kombinasyonlarda sayılır. Örnekli tam döküm [Farkle puan tablomuzda](/tr/rehberler/farkle-puan-hesaplama/).",
        },
      ],
    },
    {
      heading: "Farkle nedir?",
      blocks: [
        {
          type: "p",
          text: "**Farkle**, hiçbir zarın puan getirmediği atıştır: 1 yok, 5 yok, üçlü yok, altı zarlık kombinasyon da yok. Bu olunca turun hemen biter ve **o tur ayırdığın bütün puanlar gider**. Önceki turlarda kasaya koyduğun puanlar güvendedir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "1. atış", dice: [1, 1, 3, 4, 6, 2], keep: [0, 1], pts: "+200" },
              { label: "2. atış", dice: [5, 2, 3, 4], keep: [0], pts: "+50" },
              { label: "3. atış", dice: [2, 3, 6], dim: [0, 1, 2], pts: "Farkle!", farkle: true },
            ],
          },
          alt: "1. atış: 1, 1, 3, 4, 6, 2; iki 1 işaretli, artı 200. 2. atış: 5, 2, 3, 4; 5 işaretli, artı 50. 3. atış: 2, 3, 6; hepsi soluk, turuncu Farkle yazısıyla.",
          caption: "250 puan birikmiş, sonra puan getiren hiçbir şeyi olmayan üç zar: Farkle ve tur 0 puan.",
        },
      ],
    },
    {
      heading: "Sıcak zarlar",
      blocks: [
        {
          type: "p",
          text: "Bir turda **altı zarın hepsini** puan getiren zar olarak ayırmayı başarırsan **sıcak zarların** olur: altısını da topla ve topladığın puanları koruyarak yeniden at. Sınırı yok: Farkle yapmadığın sürece bunu tekrar tekrar yapabilirsin.",
        },
      ],
    },
    {
      heading: "Tabloya girmek (isteğe bağlı)",
      blocks: [
        {
          type: "p",
          text: "Pek çok masada bir ev kuralı oynanır: **kasaya koyduğun ilk puan en az 500 olmalı**. O zamana kadar turun 500'e ulaşana kadar atmaya devam etmen (ya da denerken Farkle yapman) gerekir. GameLake'te bu **Tabloya girmek için 500** adlı seçenektir ve varsayılan olarak kapalıdır.",
        },
      ],
    },
    {
      heading: "Kazanmak: 10.000 ve son tur",
      blocks: [
        {
          type: "p",
          text: "**10.000 ya da daha fazla puanı** ilk kasaya koyan hedefi belirler. Diğer oyuncuların her birinin onu geçmek için **son bir turu** olur. Ardından **en yüksek skor kazanır**. O son turda lideri kovalıyorsan onu geçmen gerektiğini unutma: hemen altında durmak kaybetmekle aynıdır.",
        },
      ],
    },
    {
      heading: "Yaygın kural farkları",
      blocks: [
        {
          type: "ul",
          items: [
            "**Üç çift** bazen 1.500 yerine 750 puan eder.",
            "**Dörtlü, beşli ya da altılı** bazen üçlünün iki, üç ya da dört katı eder.",
            "Bazı masalar **üç Farkle cezası** ekler: üst üste üç turda Farkle yapan 1.000 puan kaybeder.",
            "Bazı oyunlar daha kısadır ve **5.000** puana kadar oynanır.",
          ],
        },
        {
          type: "p",
          text: "Başlamadan önce hangi kuralları oynayacağınızda anlaşın. Sonra kuralları [Farkle taktikleri rehberimizle](/tr/rehberler/farkle-taktikleri/) uygulamaya dök ya da kaplumbağa Hops'a karşı [Farkle oyna](/tr/oyunlar/farkle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Farkle için kaç zar gerekir?",
      "Altı normal zar. Her turun başında altısını da atarsın, puan getiren zarları ayırdıkça daha azını atarsın.",
    ],
    [
      "Farkle yapınca ne olur?",
      "Turun biter ve o turda biriktirdiğin bütün puanları kaybedersin. Önceki turlarda kasaya koyduğun puanlar kalır.",
    ],
    [
      "Farkle'da puan getiren bütün zarları ayırmak zorunda mısın?",
      "Hayır. Her atışta puan getiren en az bir zarı ayırmalısın ama diğerlerini yeniden atabilirsin. Daha az zar ayırırsan bir sonraki atış için daha çok zarın olur.",
    ],
    [
      "Farklı atışlardaki zarlar birleştirilip üçlü yapılabilir mi?",
      "Hayır. Kombinasyonlar tek bir atıştan gelmeli. Bir atışta iki 4, sonrakinde bir 4 hiç puan getirmez.",
    ],
    [
      "Farkle'da kazanmak için kaç puan gerekir?",
      "Standart oyunda 10.000. Ona ilk ulaşan, diğer herkesin bir tur daha oynadığı son turu başlatır.",
    ],
    [
      "Farkle ile Zilch aynı oyun mu?",
      "Evet. Zilch, 10.000, Hot Dice ve Farkle aynı zar oyunu ailesinin adlarıdır; puanlamada küçük farklar vardır.",
    ],
  ],
  related: ["farkle-scoring", "farkle-strategy", "how-to-play-ludo", "how-to-keep-score-in-dominoes"],
};

export default article;
