import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-okey",
  slug: "okey-nasil-oynanir",
  game: "okey",
  title: "Okey Nasıl Oynanır? Kurallar, Okey Taşı ve Puanlar",
  seoTitle: "Okey Nasıl Oynanır? Kurallar ve Puanlar | GameLake",
  description:
    "Yeni başlayanlar için okey kuralları: 106 taş, gösterge ve okey, dağıtım, taş çekip atma, seri, per, çift, eli bitirme ve puan hesabı, örneklerle.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Okey, **dört kişiyle** ve **106 taşla** oynanan bir Türk taş oyunudur: dört renkte 1'den 13'e kadar sayılar, her birinden iki tane, bir de iki sahte okey. Herkese 14 taş dağıtılır (başlayana 15). Sıran gelince ortadan ya da solundaki oyuncunun attığı **taşı alır**, sonra **bir taş atarsın**. **14 taşını seri ve perlere** ya da **7 çifte** ilk dizen oyuncu eli kazanır. Açık duran göstergenin bir üstü olan **okey**, her taşın yerine geçer.",
  sections: [
    {
      heading: "Taşlar",
      blocks: [
        {
          type: "p",
          text: "Bir okey takımında **106 taş** vardır: **dört renkte** (kırmızı, sarı, mavi ve siyah) **1'den 13'e** kadar sayılar, **her birinden iki tane**, toplam 104 taş, artı **iki sahte okey**. Her oyuncunun önünde bir ıstaka durur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Kırmızı", tiles: ["r1", "r2", "r3", "r4", "r5", "r6", "r7"] },
              { label: "Sarı", tiles: ["y1", "y2", "y3", "y4", "y5", "y6", "y7"] },
              { label: "Mavi", tiles: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"] },
              { label: "Siyah", tiles: ["k1", "k2", "k3", "k4", "k5", "k6", "k7"] },
              { label: "Sahte okey", tiles: ["J", "J"] },
            ],
          },
          alt: "Dört renkte 1'den 7'ye okey taşları: noktalı kırmızı, üçgenli sarı, kareli mavi ve karolu siyah; altlarında yeşil yıldızlı iki sahte okey.",
          caption: "Dört renk, 1'den 13'e (burada 1'den 7'ye), her taştan iki tane ve iki sahte okey.",
        },
      ],
    },
    {
      heading: "Gösterge ve okey",
      blocks: [
        {
          type: "p",
          text: "Dağıtımdan sonra bir taş açılır: **gösterge**. Göstergenin **aynı renkteki bir üstü** o elin **okeyidir** ve iki kopyası da **joker** olur: ihtiyacın olan her taşın yerine geçer. 13'ten sonra 1 gelir; gösterge siyah 13 ise okey siyah 1'dir.",
        },
        {
          type: "diagram",
          diagram: { kind: "okey", indicator: "y7", okey: "y8", rows: [{ tiles: ["b4", "b5", "y8", "b7"], sets: [[0, 3]] }], wild: ["0,2"] },
          alt: "Gösterge sarı 7, oktan sonra altın çerçeveli okey sarı 8. Altta mavi 4, mavi 5, mavi 6'nın yerine geçen sarı 8 ve mavi 7'den oluşan, yeşil çizgiyle gösterilmiş bir seri.",
          caption: "Gösterge sarı 7, yani okey sarı 8. Burada eksik mavi 6'nın yerine geçiyor.",
        },
        {
          type: "p",
          text: "İki **sahte okey** joker değildir: her biri **okeyin kendi rengini ve sayısını** alır. Okey sarı 8 ise sahte okey düz bir sarı 8'dir.",
        },
      ],
    },
    {
      heading: "Dağıtım",
      blocks: [
        {
          type: "p",
          text: "Bütün taşlar kapalı karıştırılıp destelere dizilir. Başlayan oyuncuya **15 taş**, diğerlerine **14 taş** verilir. Kalan taşlar ortada durur. Başlayan oyuncu oyuna bir taş **atarak** başlar, böylece onda da 14 taş kalır.",
        },
      ],
    },
    {
      heading: "Bir el: bir taş al, bir taş at",
      blocks: [
        {
          type: "ol",
          items: [
            "**Bir taş al**: ya ortadaki destenin üstündeki taşı ya da **solundaki** oyuncunun az önce attığı taşı.",
            "**Istakanı diz.** Taşlarını oyun boyunca setlere ayır.",
            "**Bir taş at**: açık olarak sağ tarafına at. Sıradaki oyuncu onu alabilir.",
          ],
        },
        {
          type: "p",
          text: "Türkiye'deki alışkanlık gibi oyun **sağa doğru** döner (saat yönünün tersine). Sıranı her zaman 14 taşla bitirirsin.",
        },
      ],
    },
    {
      heading: "Seri, per ve çift",
      blocks: [
        {
          type: "ul",
          items: [
            "**Seri:** **aynı renkte sıralı** en az 3 taş, örneğin kırmızı 4-5-6. 1, 13'ten sonra gelebilir (12-13-1) ama başa dönülmez (13-1-2 olmaz).",
            "**Per:** **aynı sayının farklı renklerdeki** 3 ya da 4 taşı, örneğin kırmızı 9, mavi 9, siyah 9. Aynı renkten iki taş aynı perde olamaz.",
            "**Çift:** seri ve per yerine **yedi çiftle** de bitirebilirsin: birbirinin aynısı yedi taş ikilisi.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Seri", tiles: ["r4", "r5", "r6", "r7"], sets: [[0, 3]] },
              { label: "Seri (13-1)", tiles: ["b12", "b13", "b1"], sets: [[0, 2]] },
              { label: "Per", tiles: ["r9", "b9", "k9"], sets: [[0, 2]] },
              { label: "Per değil", tiles: ["y3", "y3", "k3"] },
            ],
            warn: ["3,0", "3,1"],
          },
          alt: "Dört sıra. Kırmızı 4, 5, 6, 7'den bir seri. Mavi 12, 13, 1'den bir seri. Kırmızı, mavi ve siyah 9'lardan bir per. Ve sarı 3, sarı 3, siyah 3; iki sarı 3 turuncu çerçeveli.",
          caption: "Seri aynı renkte sıralı taşlardır; per aynı sayının farklı renkleridir. İki sarı 3 aynı perde olamaz.",
        },
      ],
    },
    {
      heading: "Eli bitirmek",
      blocks: [
        {
          type: "p",
          text: "Taş aldıktan sonra **14 taşının hepsi setlere oturuyorsa** (ya da yedi çifte), 15. taşını ortadaki destenin üstüne kapat ve ıstakanı aç: **eli bitirdin** ve kazandın.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            indicator: "k10",
            okey: "k11",
            rows: [
              { tiles: ["r3", "r4", "r5", "", "y7", "b7", "k7", "r7"], sets: [[0, 2], [4, 7]] },
              { tiles: ["b10", "k11", "b12", "b13", "", "k1", "k2", "k3"], sets: [[0, 3], [5, 7]], note: "✓" },
            ],
            wild: ["1,1"],
          },
          alt: "Gösterge siyah 10, okey siyah 11 olan bitmiş bir ıstaka. Üst sıra: kırmızı 3-4-5 ve dört renkte dört 7. Alt sıra: mavi 10, mavi 11'in yerine geçen siyah 11 okey, mavi 12, mavi 13, sonra siyah 1-2-3. Her setin altı çizili.",
          caption: "On dört taş dört sette, okey de mavi serideki boşluğu dolduruyor. Bitirme zamanı.",
        },
        {
          type: "p",
          text: "Kimse bitiremeden ortadaki taşlar biterse el berabere biter ve kimse puan kaybetmez.",
        },
      ],
    },
    {
      heading: "Puan hesabı",
      blocks: [
        {
          type: "p",
          text: "Okey kahveden kahveye farklı şekillerde hesaplanır. GameLake'te de kullanılan yaygın puanlı oyun şöyledir:",
        },
        {
          type: "table",
          head: ["Ne oldu", "Diğer her oyuncu kaybeder"],
          rows: [
            ["Normal bitiş", "2 puan"],
            ["Okey atarak bitirmek", "4 puan"],
            ["Çiftten bitirmek", "4 puan"],
            ["Çiftten bitirip okey atmak", "8 puan"],
            ["İlk sırada göstergenin eşini göstermek", "1 puan"],
          ],
          caption: "Herkes 20 puanla başlar (kısa oyunda 10).",
        },
        {
          type: "p",
          text: "Biri **0'a** inince oyun biter ve **en yüksek puanlı** oyuncu kazanır.",
        },
      ],
    },
    {
      heading: "Gösterge göstermek",
      blocks: [
        {
          type: "p",
          text: "Gösterge taşının **eşi elindeyse** onu **ilk sırana** gösterebilirsin; diğer her oyuncu 1 puan kaybeder. İlk sıran geçtikten sonra artık gösteremezsin.",
        },
      ],
    },
    {
      heading: "Online okey oyna",
      blocks: [
        {
          type: "p",
          text: "[GameLake'te okey](/tr/oyunlar/okey/) seni Hops kaplumbağa ve göletteki arkadaşları Pip ile Shelly'yle aynı masaya oturtur; üç zorluk seviyesi var. Istakanı dizmek için **Seri diz**, **Per diz** ya da **Çift diz** düğmelerine dokun, taşları sürükleyerek yerini değiştir ve **Öğret**'e basınca Hops alacağın ya da atacağın taşı göstersin. Online olarak üç arkadaşını da davet edebilirsin. Daha çok el kazanmak için [okey taktikleri](/tr/rehberler/okey-taktikleri/) rehberimize göz at.",
        },
      ],
    },
  ],
  faq: [
    [
      "Okeyde kaç taş var?",
      "106: dört renkte 1'den 13'e kadar sayılar, her birinden iki tane (104), artı iki sahte okey.",
    ],
    [
      "Okey taşı nasıl bulunur?",
      "Açık duran göstergeye bak. Okey, aynı renkteki bir üst taştır; 13'ten sonra 1 gelir. Okeyin iki kopyası da jokerdir.",
    ],
    [
      "Sahte okey ne işe yarar?",
      "Yıldızlı ya da yonca desenli bu taş, okeyin kendi rengini ve sayısını alır. Joker değildir.",
    ],
    [
      "13 ile 1 aynı seride olur mu?",
      "Evet, 12-13-1 bir seridir. Ama başa dönülmez: 13-1-2 geçerli değildir.",
    ],
    [
      "Okeyde bitirmek için kaç taş gerekir?",
      "Seri ve perlere (ya da yedi çifte) dizilmiş on dört taş, bir de bitirmek için ortaya kapattığın on beşinci taş.",
    ],
    [
      "Okey ile 101 okey aynı mı?",
      "Hayır. 101 okeyde setlerin toplamı 101 puanı bulunca onları masaya açarsın. Klasik okey ise bütün ıstakayı tamamlayarak kazanılır.",
    ],
  ],
  related: ["okey-strategy", "how-to-play-dominoes", "how-to-play-mahjong-solitaire"],
};

export default article;
