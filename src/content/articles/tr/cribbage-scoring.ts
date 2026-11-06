import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "cribbage-scoring",
  slug: "cribbage-puan-sayimi",
  game: "cribbage",
  title: "Cribbage Puan Sayımı: Bir El Nasıl Sayılır (Tabloyla)",
  seoTitle: "Cribbage Puan Tablosu ve Sayım | GameLake",
  description: "Bir cribbage eli nasıl sayılır: on beşler, çiftler, seriler, renk ve nobs, tam puan tablosu, kart açma puanları ve adım adım örnekler.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Bir cribbage elini saymak için **dört kartını ve açık kartı** al ve topla: **15 eden her kombinasyon için 2**, **her çift için 2**, üç ya da daha uzun **her seride kart başına 1**, **dört kartlık renk için 4** (açık kart da uyarsa 5) ve **açık kartın rengindeki vale için 1** (His Nobs). Bu sırayla ve yüksek sesle say: \"on beş iki, on beş dört, bir çift altı.\"",
  sections: [
    {
      heading: "Cribbage puan tablosu",
      blocks: [
        {
          type: "table",
          head: ["Kombinasyon", "Puan", "Ne zaman"],
          rows: [
            ["On beş (toplamı 15 olan kartlar)", "her biri 2", "Kart açma ve sayım"],
            ["Çift", "2", "Kart açma ve sayım"],
            ["Üçlü", "6", "Kart açma ve sayım"],
            ["Dörtlü", "12", "Kart açma ve sayım"],
            ["3, 4 ya da 5 kartlık seri", "kart başına 1", "Kart açma ve sayım"],
            ["Renk: elde aynı renkten 4 kart", "4 (açık kartla 5)", "Sayım (yalnızca el)"],
            ["Crib'de renk (5 kartın hepsi)", "5", "Sayım (crib)"],
            ["His Nobs: açık kartın rengindeki vale", "1", "Sayım"],
            ["His Heels: açık kart vale", "dağıtana 2", "Kesme"],
            ["Tam 31", "2", "Kart açma"],
            ["Go ya da son kart", "1", "Kart açma"],
          ],
          caption: "Kart değerleri: as = 1, 2'den 10'a kendi değeri, J, Q ve K = 10.",
        },
      ],
    },
    {
      heading: "Bir el adım adım nasıl sayılır",
      blocks: [
        { type: "p", text: "Hep aynı sırayı izlersen saymak kolaydır. Beş karta bak (senin dört kartın ve açık kart) ve bu listeyi takip et:" },
        {
          type: "ol",
          items: [
            "**On beşler.** Toplamı 15 olan her farklı kart grubunu bul: iki, üç, dört ya da beş kart. Her grup 2 puandır.",
            "**Çiftler.** Aynı değerdeki her kart çifti 2 puandır. Üçlüde üç çift vardır (6), dörtlüde altı çift (12).",
            "**Seriler.** Seri, sıralı üç ya da daha fazla karttır; renk önemli değildir. Kart başına 1 puan. Bir kart iki kez varsa seri iki kez sayılır: 4-5-5-6 iki üçlü seridir.",
            "**Renk.** Eldeki dört kart aynı renkse: 4. Açık kart da o renkse: 5.",
            "**Nobs.** Elinde açık kartla aynı renkte bir vale: 1.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♥"] }, { up: ["5♣"] }, { up: ["6♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c4"], note: "Dört kartlık el + açık kart (işaretli)" },
          alt: "Bir cribbage eli: kupa 4, sinek 5, karo 6 ve maça vale; açık kart işaretli maça 5.",
          caption: "Örnek: 4♥ 5♣ 6♦ J♠ ve açık kart 5♠, toplam 17.",
        },
        { type: "p", text: "Örneği sayalım: **on beşler** 4+5+6 iki kez (her 5'le bir kez) ve 5+J iki kez: dört on beş, **8**. 5'lerden **çift**: **2** (şimdilik 10). **Seriler** 4-5-6 iki kez, her 5'le bir: **6** (16). **Nobs**: J♠ açık kart 5♠ ile aynı renk: **1**. Toplam **17**. Yüksek sesle: \"on beş iki, dört, altı, sekiz, bir çift on, çift seri on altı ve nobs on yedi.\"" },
      ],
    },
    {
      heading: "Seriler için kısayollar",
      blocks: [
        {
          type: "table",
          head: ["Kartlar", "Adı", "Seri ve çift puanı"],
          rows: [
            ["4-5-5-6", "Üçlü çift seri", "8 (iki 3'lü seri + bir çift)"],
            ["4-5-5-6-7", "Dörtlü çift seri", "10 (iki 4'lü seri + bir çift)"],
            ["4-5-5-5-6", "Üç katlı seri", "15 (üç 3'lü seri + üçlü)"],
            ["4-4-5-5-6", "Çift çift seri", "16 (dört 3'lü seri + iki çift)"],
          ],
          caption: "On beşler ve nobs bunlara ayrıca eklenir.",
        },
      ],
    },
    {
      heading: "Crib'i saymak",
      blocks: [{ type: "p", text: "Crib tıpkı bir el gibi sayılır; dağıtan, kendi elinden sonra sayar. Tek fark: **crib'de renk için beş kartın da** (crib'deki dört kart ve açık kart) aynı renkte olması gerekir. Crib'de aynı renkten dört kart hiç puan getirmez." }],
    },
    {
      heading: "Alınamayan puanlar",
      blocks: [
        { type: "p", text: "Hiçbir el **19, 25, 26 ya da 27** puan edemez. Oyuncuların hiç puan yapmayan ele \"on dokuzluk el\" demesi bu yüzdendir. Mümkün olan en iyi el 29'dur; [en iyi cribbage eline](/tr/rehberler/cribbage-en-iyi-el-ve-taktikler/) bak." },
        { type: "tip", text: "[GameLake cribbage oyununda](/tr/oyunlar/cribbage/) her sayım yüksek sesle yapılır ve puan getiren her grup sırayla parlar; kendi sayımını onunla karşılaştırabilirsin." },
      ],
    },
  ],
  faq: [
    ["Cribbage'da on beşler nasıl sayılır?", "J, Q ve K'yi 10 sayarak toplamı 15 olan her farklı kart kombinasyonunu (iki ya da daha fazla kart) bul. Her kombinasyon 2 puandır. Aynı kart birden çok on beşin parçası olabilir."],
    ["Cribbage'da seri kaç puan?", "Kart başına 1 puan: üçlü seri 3, dörtlü 4, beşli 5. Tekrar eden bir kart çift seri yapar ve iki kez sayılır."],
    ["Crib'de renk sayılır mı?", "Yalnızca beş kartın hepsi, yani crib'deki dört kart ve açık kart aynı renkse. O zaman 5 puandır."],
    ["His Nobs kaç puan?", "1 puan: elinde ya da crib'de açık kartla aynı renkteki vale."],
    ["Ortalama bir cribbage eli kaç puan?", "Crib hariç ortalama 5'ten biraz az. Ellerin çoğu 2 ile 10 arası eder; 8 iyi bir el, 12 ve üstü çok iyi bir eldir."],
    ["Cribbage'da 19 puan yapılabilir mi?", "Hayır. 19, 25, 26 ve 27 imkânsızdır; bu yüzden \"19\" hiç puan etmeyen el için kullanılır."],
  ],
  related: ["how-to-play-cribbage", "best-cribbage-hand-and-strategy"],
};

export default article;
