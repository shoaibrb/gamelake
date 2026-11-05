import type { TranslatedArticle } from "../types";

const DEAL = [
  ["Qh"],
  ["3s", "8c"],
  ["Kd", "6h", "Jc"],
  ["2d", "10c", "5h", "Ah"],
  ["7s", "4h", "Qs", "9d", "3c"],
  ["Jd", "6c", "9s", "8h", "2c", "10d"],
  ["Kc", "5d", "4s", "7d", "Ad", "Js", "6s"],
];

const article: TranslatedArticle = {
  source: "pyramid-solitaire-strategy",
  slug: "piramit-solitaire-taktikleri",
  game: "pyramid",
  title: "Piramit Solitaire Taktikleri: Daha Çok Kazanmak için 8 İpucu",
  seoTitle: "Piramit Solitaire Taktikleri: 8 İpucu | GameLake",
  description:
    "Piramit Solitaire'de daha çok kazan: piramit içinde çift yap, alt sıraları temizle, çiftleri iyi seç, tıkanmaları erken gör ve turları idareli kullan.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Piramit Solitaire'i kazanmanın anahtarı **desteyi kullanmadan önce piramitteki kartları birbiriyle eşlemektir**; çünkü açık destedeki kartlar bir sonraki turda geri gelir, piramitteki kartlar ise ancak eşlendiklerinde gider. **Önce alt sıraları** temizle, çünkü alttaki her kart üstteki iki kartı örter. Bir çifti kaldırmadan önce **neyi açacağına** bak ve **tıkanmalara** dikkat et: örneğin onu kaldırabilecek tek 9'un üstündeki bir 4.",
  sections: [
    {
      heading: "1. Önce piramitteki kartları eşle",
      blocks: [
        {
          type: "p",
          text: "Destedeki her kart (turun kaldıkça) bir sonraki turda yeniden gelir, ama piramitteki bir kart ancak eşlendiğinde gider. Bu yüzden piramitte üstü açık bir kart **piramitteki başka bir kartla** eşlenebiliyorsa, bu genellikle mümkün olan en iyi hamledir. Desteyi piramitte eşi olmayan kartlar için sakla.",
        },
      ],
    },
    {
      heading: "2. Aşağıdan yukarı çalış",
      blocks: [
        {
          type: "p",
          text: "Piramitteki her kart, bir alt sıradaki iki kart tarafından örtülür. En alt sırayı temizlemek daha çok yeni kart açar; tepeye yakın bir kartı kaldırmak ise hiçbir şey açmaz. İki eşit çift arasında seçim yapabiliyorsan daha aşağıdakini kaldır.",
        },
      ],
    },
    {
      heading: "3. Bir çiftin neyi açacağına bak",
      blocks: [
        {
          type: "p",
          text: "Bir çifti kaldırmadan önce hangi kartları serbest bırakacağına bak. En iyi çiftler, elindeki kartlar için **yeni çiftler açar**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            stock: 20,
            waste: "Qc",
            labels: ["Deste", "Açık deste"],
            ring: ["7d", "6s", "Ad", "Qc", "8h", "5d"],
            pairs: [
              ["7d", "6s"],
              ["Ad", "Qc"],
            ],
          },
          alt: "Açık destesinde sinek kız olan bir piramit dağıtımı. En alt sıradaki karo 7 ve maça 6 yeşil kesikli bir çizgiyle bağlı; karo as ile açık destedeki sinek kız da öyle. Yukarıdaki kupa 8 ve en alt sıradaki karo 5'in çevresinde yeşil bir halka var.",
          caption: "7 + 6 ve as + kızı kaldır: birlikte, zaten açık olan 5 ile çift olan kupa 8'i açarlar.",
        },
        {
          type: "tip",
          text: "Hiçbir şey açmayan bir çift, daha iyisi yoksa olur; ama hemen oynayabileceğin bir kartı açan çift iki hamle değerindedir.",
        },
      ],
    },
    {
      heading: "4. Tıkanmaları erken gör",
      blocks: [
        {
          type: "p",
          text: "En sık kaybetme şekli: bir kartın, çift olacağı kartın üstünde olması. Bir 9'u örten 4, o 9'la asla eşlenemez, çünkü 9 ancak 4 gidince açılır. Her birinin **farklı** bir eşe ihtiyacı var, yani diğer 4'leri ve 9'ları onlara saklamalısın.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: DEAL, warn: ["4s", "9s"], note: "Maça 4, maça 9'u örtüyor" },
          alt: "En alt sıradaki maça 4 ve hemen üstündeki maça 9 turuncu halkayla işaretlenmiş piramit dağıtımı.",
          caption: "Maça 4, maça 9'u örtüyor. 4 için başka bir 9, 9 için başka bir 4 sakla.",
        },
        {
          type: "p",
          text: "Papazlarda bu olmaz: tek başına giderler ve hiçbir şeyi tıkamazlar, yani piramitteki papazlar asla sorun değildir. Ama bir ası örten kız, bir 2'yi örten vale ve benzerleri ilk bakışta dikkat ister.",
        },
      ],
    },
    {
      heading: "5. Kalan çiftleri say",
      blocks: [
        {
          type: "p",
          text: "Her sayıdan dört kart var. Üç 9 gitmiş ve piramitte iki 4 kalmışsa, o 4'lerden biri hiç gitmeyecek ve oyun kazanılamaz. Çiftlerin kabaca sayımını tutmak (özellikle destede harcaması kolay olan 6–7, 5–8 ve 4–9) açık destedeki bir çifti ne zaman **kullanmaman** gerektiğini söyler.",
        },
      ],
    },
    {
      heading: "6. Az tur kaldığında açık destedeki kartları kullan",
      blocks: [
        {
          type: "p",
          text: "Sınırsız turda (GameLake'in Kolay seviyesi) acele yok: piramit sonra ihtiyaç duyabilecekse açık destedeki bir kartı geç. **Orta ve Zor**'da her tur önemlidir, bu yüzden uyan bir açık deste kartı genellikle kullanılmalı; özellikle de bir daha gelmeyeceği son turda.",
        },
      ],
    },
    {
      heading: "7. Piramidin ihtiyaç duyduğu kartı harcama",
      blocks: [
        {
          type: "p",
          text: "Açık destedeki bir kartı açık deste ya da desteden başka bir kartla eşlemek onu kaldırır, ama piramidin ihtiyaç duyabileceği bir eşi de götürür. Piramitte hâlâ çok 6 ve 7 varsa, desteden bir 6 ile 7'yi birlikte kaldırmadan önce iki kez düşün.",
        },
      ],
    },
    {
      heading: "8. Takılınca geri al ve yeniden bak",
      blocks: [
        {
          type: "p",
          text: "Kaybedilen oyunların çoğu, birkaç hamle erken kaldırılmış bir çiftten gelir. GameLake'te hamleleri geri alabilirsin ve **Öğret**, çözücüden dağıtımı kazanılabilir tutan bir hamle ister: Hops onu işaretler ve nedenini söyler. Kazanan bir yol kalmadıysa birkaç hamle geri almanı önerir.",
        },
        {
          type: "p",
          text: "Oyuna yeni misin? Önce [Piramit Solitaire nasıl oynanır](/tr/rehberler/piramit-solitaire-nasil-oynanir/) rehberini oku, sonra [bir dağıtım dene](/tr/oyunlar/piramit-solitaire/). Hepsi kazanılabilir.",
        },
      ],
    },
  ],
  faq: [
    [
      "Piramit Solitaire için en iyi taktik nedir?",
      "Desteyi kullanmadan önce piramitteki kartları birbiriyle eşlemek, önce alt sıraları temizlemek ve her çifti kaldırmadan önce neyi açacağına bakmak.",
    ],
    [
      "Piramit Solitaire'i neden kazanamıyorum?",
      "Çoğu zaman bir kart tek eşinin üstünde olduğu için ya da eşler destede harcandığı için. Ayrıca rastgele dağıtımların çoğu kazanılamaz; GameLake sadece kazanılabilir oyunlar dağıtır.",
    ],
    [
      "Piramit Solitaire oyunlarının yüzde kaçı kazanılabilir?",
      "Rastgele dağıtım ve sınırlı turla sadece azınlığı. Desteyi daha çok çevirmeye izin vermek şansı çok artırır.",
    ],
    [
      "Papazları hemen kaldırmalı mıyım?",
      "Evet. Papaz tek başına gider ve hiç eşe ihtiyaç duymaz; üstü açılır açılmaz kaldırmak hiçbir şeye mal olmaz.",
    ],
  ],
  related: ["how-to-play-pyramid-solitaire", "how-to-win-solitaire", "freecell-strategy", "spider-solitaire-strategy"],
};

export default article;
