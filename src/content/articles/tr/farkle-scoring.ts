import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-scoring",
  slug: "farkle-puan-hesaplama",
  game: "farkle",
  title: "Farkle puan tablosu: Her atış kaç puan?",
  seoTitle: "Farkle puan tablosu: Her atış kaç puan? | GameLake",
  description:
    "Farkle puan tablosu: 1 ve 5, üçlü, dörtlü, beşli, altılı, kent, üç çift ve iki üçlü; çözümlü örnekler ve yaygın kural farklarıyla.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Farkle'da **her 1 100 puan**, **her 5 50 puan** eder. **Üçlü** yüz × 100 puan eder (üç tane 4 = 400), yalnızca **üç tane 1, 1.000 puan** eder. Dörtlü, beşli ve altılı **1.000, 2.000 ve 3.000** puan eder. **Kent (1–6)**, **üç çift** ya da **dörtlü + çift** her biri **1.500**, **iki üçlü** ise **2.500** puan eder. 2, 3, 4 ve 6 tek başına puan getirmez.",
  sections: [
    {
      heading: "Tam Farkle puan tablosu",
      blocks: [
        {
          type: "table",
          head: ["Kombinasyon", "Örnek", "Puan"],
          rows: [
            ["Tek 1", "1", "100"],
            ["Tek 5", "5", "50"],
            ["Üç tane 1", "1 1 1", "1.000"],
            ["Üç tane 2", "2 2 2", "200"],
            ["Üç tane 3", "3 3 3", "300"],
            ["Üç tane 4", "4 4 4", "400"],
            ["Üç tane 5", "5 5 5", "500"],
            ["Üç tane 6", "6 6 6", "600"],
            ["Dörtlü", "4 4 4 4", "1.000"],
            ["Beşli", "6 6 6 6 6", "2.000"],
            ["Altılı", "2 2 2 2 2 2", "3.000"],
            ["Kent", "1 2 3 4 5 6", "1.500"],
            ["Üç çift", "2 2 4 4 6 6", "1.500"],
            ["Dörtlü + çift", "3 3 3 3 5 5", "1.500"],
            ["İki üçlü", "2 2 2 5 5 5", "2.500"],
          ],
          caption: "GameLake'in kullandığı modern Farkle puanlaması. Kombinasyonlar tek bir atıştan gelmeli.",
        },
      ],
    },
    {
      heading: "Tek zarlar: 1'ler ve 5'ler",
      blocks: [
        {
          type: "p",
          text: "Tek başına puan getiren zarlar yalnızca 1'ler ve 5'lerdir. Bu yüzden çok önemlidirler: Farkle olmayan neredeyse her atışta bir 1 ya da bir 5 vardır. 1, 5, 5, 3, 4, 6 atışı üçünü de ayırırsan **200** eder (100 + 50 + 50), ama hepsini ayırmak zorunda değilsin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Hepsi", dice: [1, 5, 5, 3, 4, 6], keep: [0, 1, 2], pts: "200" },
              { label: "Sadece 1", dice: [1, 5, 5, 3, 4, 6], keep: [0], pts: "100" },
            ],
          },
          alt: "Aynı atışın iki sırası: 1, 5, 5, 3, 4, 6. İlk sırada 1 ve iki 5 işaretli, 200 puan. İkincide yalnızca 1 işaretli, 100 puan.",
          caption: "Hepsini 200'e ayırıp üç zar at ya da yalnızca 1'i 100'e ayırıp beş zar at.",
        },
      ],
    },
    {
      heading: "Üçlü ve fazlası",
      blocks: [
        {
          type: "p",
          text: "Üçlü yüz × 100 puan eder; yani üç tane 6 600, üç tane 2 200 puandır. Üç tane 1 kuralı bozar ve **1.000** eder. Yaygın modern kurallarda dörtlü, beşli ve altılı, yüz kaç olursa olsun sabit **1.000, 2.000 ve 3.000** puan eder.",
        },
        {
          type: "p",
          text: "Aynı atışta bir kombinasyon ve tek zarlar birlikte sayılabilir: 4, 4, 4, 1, 5, 2 = 400 + 100 + 50 = **550** eder ve atmak için bir zar (2) kalır.",
        },
      ],
    },
    {
      heading: "Altı zarlık kombinasyonlar",
      blocks: [
        {
          type: "p",
          text: "Dört kombinasyon için altı zarın hepsinin tek atışta gelmesi gerekir ve hepsi çok değerlidir:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Kent", dice: [1, 2, 3, 4, 5, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "Üç çift", dice: [2, 2, 4, 4, 6, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "4 + çift", dice: [3, 3, 3, 3, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "İki üçlü", dice: [2, 2, 2, 5, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "2.500" },
            ],
          },
          alt: "Hepsi işaretli altı zardan dört sıra: 1'den 6'ya kent 1.500, üç çift 2-2-4-4-6-6 1.500, dört tane 3 ve iki tane 5 1.500, iki üçlü 2-2-2-5-5-5 2.500.",
          caption: "Altı zarlık kombinasyonlar. Altı zarın hepsi puan getirdiği için her biri sıcak zar da sayılır: altısını yeniden at.",
        },
      ],
    },
    {
      heading: "Çözümlü örnekler",
      blocks: [
        {
          type: "table",
          head: ["Atış", "En iyi puan", "Nasıl"],
          rows: [
            ["1 1 1 5 2 3", "1.050", "Üç tane 1 (1.000) + bir 5 (50)"],
            ["5 5 5 5 2 6", "1.000", "Dörtlü"],
            ["2 3 4 6 6 2", "0", "Farkle: hiçbir şey puan getirmiyor"],
            ["1 1 5 5 3 3", "1.500", "Üç çift (1'ler ve 5'ler için 300'den iyi)"],
            ["6 6 6 1 1 1", "2.500", "İki üçlü (600 + 1.000'den iyi)"],
            ["2 2 2 2 1", "1.100", "Dörtlü (1.000) + bir 1 (100)"],
          ],
          caption: "Her zaman önce en büyük kombinasyonu ara.",
        },
        {
          type: "tip",
          text: "GameLake'te bir üçlünün tek zarına dokunursan bütün kombinasyon senin için seçilir; tur toplamının yanındaki ? de tam puan listesini açar.",
        },
      ],
    },
    {
      heading: "Sık yapılan puanlama hataları",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kombinasyonlar atışlar arasında birikmez.** Şimdi iki 4, sonraki atışta bir 4 üçlü değildir.",
            "**Ayırdığın her zar puan getirmeli.** Daha az zar atmak için bir 3'ü ayıramazsın.",
            "**Farkle turu siler**, kasadaki toplamını değil.",
            "**Sıcak zarlarda puanlar kalır.** Altı zarın hepsi puan getirince elindekinin üstüne yeniden altı zar atarsın.",
          ],
        },
      ],
    },
    {
      heading: "Puanlama farkları",
      blocks: [
        {
          type: "p",
          text: "Farkle puanlaması aileden aileye biraz değişir. Yaygın farklar: üç çiftin 750 etmesi, dörtlünün üçlünün iki katı etmesi (dört tane 4 = 800), beşli ve altılının yeniden ikiye katlanması ve üst üste üç Farkle için 1.000 puan ceza. Hangisini seçerseniz seçin, ilk atıştan önce anlaşın.",
        },
        {
          type: "p",
          text: "Artık neyin puan getirdiğini bildiğine göre [ne zaman atıp ne zaman kasaya koyacağını](/tr/rehberler/farkle-taktikleri/) oku, [Farkle kurallarına](/tr/rehberler/farkle-kurallari/) göz at ya da puanların senin yerine hesaplandığı [Farkle'ı oyna](/tr/oyunlar/farkle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Farkle'da üçlü kaç puan eder?",
      "Yüz × 100: üç tane 2 200, üç tane 6 600 puan eder. Üç tane 1 istisnadır ve 1.000 puan eder.",
    ],
    [
      "Farkle'da kent kaç puan eder?",
      "Tek atışta 1-2-3-4-5-6 için 1.500 puan. Yaygın kurallarda beş zarlık kent puan getirmez.",
    ],
    [
      "Farkle'da üç çift kaç puan eder?",
      "Yaygın modern kurallarda 1.500; bazı aileler ise 750 sayar.",
    ],
    [
      "Farkle'da 2, 3, 4 ve 6 puan getirir mi?",
      "Tek başına getirmez. Yalnızca üçlünün ya da daha büyük bir kombinasyonun parçası olarak ya da altı zarlık bir kombinasyonda puan getirir.",
    ],
    [
      "Farkle'da tek atışta alınabilecek en yüksek puan nedir?",
      "3.000 ile altılı, ardından 2.500 ile iki üçlü. Sıcak zarlarla atmaya devam edip tek turda daha da fazlasını toplayabilirsin.",
    ],
  ],
  related: ["farkle-rules", "farkle-strategy", "how-to-keep-score-in-dominoes"],
};

export default article;
