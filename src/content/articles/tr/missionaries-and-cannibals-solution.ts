import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "missionaries-and-cannibals-solution",
  slug: "misyonerler-ve-yamyamlar-cozumu",
  game: "rivercrossing",
  title: "Misyonerler ve Yamyamlar Çözümü: 11 Geçiş, Adım Adım",
  seoTitle: "Misyonerler ve Yamyamlar Çözümü (11 Adım) | GameLake",
  description:
    "Misyonerler ve Yamyamlar bulmacasının 11 geçişlik çözümü, resimlerle adım adım. Ayrıca tilki, tavuk ve mısır bulmacası ile büyük tekne versiyonları.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Klasik bulmacada **üç misyoner ve üç yamyam**, **iki kişilik bir tekneyle** nehrin karşısına geçmek zorundadır. Bir kıyıda en az bir misyoner varsa yamyamlar **misyonerlerden fazla olmamalıdır**. En kısa çözüm **11 geçiştir**: önce iki yamyamı karşıya geçir, birini geri getir, yine iki yamyamı geçir, birini geri getir; sonra iki misyoneri geçir, her türden birini geri getir ve böyle devam et. Her geçişin resmiyle birlikte tam liste aşağıda.",
  sections: [
    {
      heading: "Bulmaca ve tek kuralı",
      blocks: [
        {
          type: "p",
          text: "Üç misyoner ve üç yamyam bir nehrin kıyısında bekliyor. Tek bir tekne var ve içine **en fazla iki kişi** biner. Küreği birinin çekmesi gerektiği için tekne asla boş geçemez. Amaç, altı kişiyi de karşı kıyıya ulaştırmak.",
        },
        {
          type: "p",
          text: "Kural şu: **bir kıyıda yamyamlar misyonerlerden fazlaysa oradaki misyonerler yenir**. Misyoneri olmayan bir kıyı her zaman güvenlidir, yüzmekte olan tekne de öyle. Bulmacayı zorlaştıran tek şey bu kuraldır, çünkü tehlikeli anlar tekne ayrıldıktan sonra *kıyılarda* yaşanır.",
        },
        {
          type: "p",
          text: "Aşağıdaki resimlerde aynı bulmaca daha sevimli haliyle, yani [Nehri Geç](/tr/oyunlar/nehri-gec/) oyununda oynadığın şekliyle geçiyor: **tavuklar misyonerlerin, tilkiler yamyamların yerinde**. Tavuk bulunan bir kıyıda tilkiler tavuklardan fazla olamaz.",
        },
      ],
    },
    {
      heading: "Çözüm, geçiş geçiş",
      blocks: [
        {
          type: "p",
          text: "Her satır, tekne yüzerken iki kıyıda kimlerin olduğunu, teknede kimin bulunduğunu ve hangi yöne gittiğini gösterir. Toplam 11 geçiş var. İlk altısı burada:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Başlangıç kıyısı",
            safe: "Karşı kıyı",
            rows: [
              { l: [3, 1, 0], r: [0, 0, 0], load: [0, 2, 0], dir: "r" },
              { l: [3, 1, 0], r: [0, 1, 0], load: [0, 1, 0], dir: "l" },
              { l: [3, 0, 0], r: [0, 1, 0], load: [0, 2, 0], dir: "r" },
              { l: [3, 0, 0], r: [0, 2, 0], load: [0, 1, 0], dir: "l" },
              { l: [1, 1, 0], r: [0, 2, 0], load: [2, 0, 0], dir: "r", ring: "lime" },
              { l: [1, 1, 0], r: [1, 1, 0], load: [1, 1, 0], dir: "l", ring: "lime" },
            ],
          },
          alt: "Her biri bir geçişi gösteren altı satır. 1. satır: başlangıç kıyısında üç tavuk ve bir tilki, teknede sağa yüzen iki tilki. 2. satır: karşı kıyıdaki bir tilki kendini geri getirir, teknede sola giden bir tilki. 3. satır: iki tilki yine sağa yüzer. 4. satır: bir tilki sola geri yüzer. 5. satır: iki tavuk sağa yüzer, yeşil halkayla işaretli. 6. satır: bir tavuk ve bir tilki birlikte sola geri yüzer, yeşil halkayla işaretli.",
          caption: "1. ile 6. geçişler: önce tilkiler gider, ardından tavuklar gelir, sonra bir tavuk ile bir tilki birlikte geri döner.",
        },
        {
          type: "p",
          text: "Ve son beş geçiş. 11. geçişten sonra herkes karşı kıyıdadır:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Başlangıç kıyısı",
            safe: "Karşı kıyı",
            rows: [
              { l: [0, 2, 0], r: [1, 1, 0], load: [2, 0, 0], dir: "r" },
              { l: [0, 2, 0], r: [3, 0, 0], load: [0, 1, 0], dir: "l" },
              { l: [0, 1, 0], r: [3, 0, 0], load: [0, 2, 0], dir: "r" },
              { l: [0, 1, 0], r: [3, 1, 0], load: [0, 1, 0], dir: "l" },
              { l: [0, 0, 0], r: [3, 1, 0], load: [0, 2, 0], dir: "r" },
              { l: [0, 0, 0], r: [3, 3, 0], load: [0, 0, 0], ring: "lime" },
            ],
          },
          alt: "Altı satır. 1. satır: iki tavuk sağa yüzer. 2. satır: bir tilki sola geri yüzer. 3. satır: iki tilki sağa yüzer. 4. satır: bir tilki sola geri yüzer. 5. satır: son iki tilki sağa yüzer. 6. satır: üç tavuğun üçü ve üç tilkinin üçü de karşı kıyıda, yeşil halkayla işaretli.",
          caption: "7. ile 11. geçişler ve bitmiş bulmaca.",
        },
        {
          type: "p",
          text: "Aynı çözüm liste olarak (M = misyoner, Y = yamyam):",
        },
        {
          type: "ol",
          items: [
            "İki **Y** karşı kıyıya geçer.",
            "Bir **Y** geri kürek çeker.",
            "İki **Y** yine geçer. Üç yamyam da artık karşı kıyıdadır.",
            "Bir **Y** geri kürek çeker.",
            "İki **M** geçer. Karşı kıyıda artık iki misyoner ve iki yamyam, başlangıç kıyısında da her türden bir tane vardır.",
            "Bir **M** ve bir **Y** birlikte geri kürek çeker.",
            "İki **M** geçer. Üç misyoner de artık karşı kıyıdadır, başlangıç kıyısında iki yamyam kalır.",
            "Bir **Y** geri kürek çeker.",
            "İki **Y** geçer.",
            "Bir **Y** geri kürek çeker.",
            "Son iki **Y** geçer. Herkes karşıdadır.",
          ],
        },
        {
          type: "tip",
          text: "11, **mümkün olan en az** geçiş sayısıdır. 11 geçişlik dört farklı çözüm var (ikisi bir misyoner ile bir yamyamı birlikte göndererek başlar), ama hiçbiri daha kısa değil; Nehri Geç'teki yıldızların da geçişlerini bu hedefe göre sayar.",
        },
      ],
    },
    {
      heading: "Nasıl düşünmeli?",
      blocks: [
        {
          type: "p",
          text: "Bu bulmacadaki yanlış hamlelerin neredeyse hepsi yalnızca tekneye bakmaktan çıkar. **Her geçişten sonra iki kıyıyı da** kontrol et: hem teknenin az önce ayrıldığı kıyıyı hem de yeni vardığı kıyıyı.",
        },
        {
          type: "ul",
          items: [
            "**Önce yamyamları taşımak güvenlidir**, çünkü misyoneri olmayan bir kıyıda istediğin kadar yamyam durabilir. Çözümün üç yamyam geçişiyle başlamasının nedeni bu.",
            "**Ortadaki takas bulmacanın kalbidir.** 6. geçiş bir misyoneri ve bir yamyamı birlikte geri getirir; böylece hiçbir kıyıda yamyamlar öne geçmez.",
            "**Birini geri kürek çektirmek hata değildir.** Her çözümde geriye giden geçişler vardır. Geri geçiş ilerlemek için değil, iki kıyıyı da güvende tutmak için yapılır.",
            "**Takıldığında geri al.** Her kıyıdaki hayvanları say. Tavuk olan bir kıyıda tilkiler öndeyse bir geçiş geri git ve öbür ikiliyi dene.",
          ],
        },
      ],
    },
    {
      heading: "Bulmacanın diğer versiyonları",
      blocks: [
        {
          type: "h3",
          text: "Tilki, tavuk ve mısır",
        },
        {
          type: "p",
          text: "Aynı yapıda daha eski bir bulmaca: bir çiftçi, kendisini ve **tek** bir yolcuyu taşıyan bir tekneyle **bir tilkiyi, bir tavuğu ve bir çuval mısırı** nehrin karşısına geçirmelidir. Yalnız bırakılırsa tilki tavuğu, tavuk da mısırı yer. Çözüm **7 geçiş** sürer: tavuk karşıya, tek başına geri, mısır karşıya, **tavuk geri**, tilki karşıya, tek başına geri, tavuk karşıya.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Başlangıç kıyısı",
            safe: "Karşı kıyı",
            rows: [
              { l: [0, 1, 1], r: [0, 0, 0], load: [1, 0, 0], dir: "r" },
              { l: [0, 1, 1], r: [1, 0, 0], load: [0, 0, 0], dir: "l" },
              { l: [0, 1, 0], r: [1, 0, 0], load: [0, 0, 1], dir: "r" },
              { l: [0, 1, 0], r: [0, 0, 1], load: [1, 0, 0], dir: "l", ring: "lime" },
              { l: [1, 0, 0], r: [0, 0, 1], load: [0, 1, 0], dir: "r" },
              { l: [1, 0, 0], r: [0, 1, 1], load: [0, 0, 0], dir: "l" },
              { l: [0, 0, 0], r: [0, 1, 1], load: [1, 0, 0], dir: "r" },
              { l: [0, 0, 0], r: [1, 1, 1], load: [0, 0, 0] },
            ],
          },
          alt: "Sekiz satır. Önce tavuk geçer, çiftçi tek başına geri kürek çeker, mısır geçer, tavuk geri getirilir (yeşil halkayla işaretli), tilki geçer, çiftçi tek başına geri kürek çeker ve en son tavuk geçer. Son satırda tilki, tavuk ve mısır karşı kıyıdadır.",
          caption: "Tilki, tavuk ve mısır: 4. geçişte tavuğu geri getirmek işin püf noktası.",
        },
        {
          type: "h3",
          text: "Büyük gruplara büyük tekneler gerekir",
        },
        {
          type: "p",
          text: "**İki çift** ve iki kişilik tekneyle bulmaca yalnızca 5 geçiş sürer. **Üç çiftte** 11 geçiş gerekir. İki kişilik tekneyle **dört ya da daha fazla çiftte** **hiç çözüm yoktur**: zor seviyelerde daha büyük bir tekne verilmesinin nedeni bu. Dört çift için üç kişilik tekne (9 geçiş), beş çift için yine üç kişilik tekne (11), altı çift için dört kişilik tekne (9) gerekir.",
        },
        {
          type: "table",
          head: ["Çift", "Tekne kaç kişilik", "En az geçiş"],
          rows: [
            ["2", "2", "5"],
            ["3", "2", "11"],
            ["4", "2", "Çözüm yok"],
            ["4", "3", "9"],
            ["5", "3", "11"],
            ["6", "4", "9"],
          ],
          caption: "Klasik kurala göre en az geçiş sayısı (misyoneri olan bir kıyıda yamyamlar misyonerlerden fazla olamaz).",
        },
      ],
    },
    {
      heading: "Kendin dene",
      blocks: [
        {
          type: "p",
          text: "[Nehri Geç](/tr/oyunlar/nehri-gec/) çiftçi ile tilkiden altı çifte uzanan yedi seviye, herkes için aynı olan bir Günlük nehir ve takıldığında sıradaki geçişi söyleyen bir **Öğret** düğmesi sunar. Üç yıldız, yukarıdaki en az geçiş sayısını yakalamak demektir.",
        },
      ],
    },
  ],
  faq: [
    [
      "Misyonerler ve Yamyamlar bulmacasının çözümü nedir?",
      "On bir geçiş: iki yamyam karşıya, biri geri, iki yamyam karşıya, biri geri, iki misyoner karşıya, bir misyoner ile bir yamyam geri, iki misyoner karşıya, bir yamyam geri, iki yamyam karşıya, biri geri, iki yamyam karşıya. Her geçiş yukarıda resimlerle gösteriliyor.",
    ],
    [
      "En az kaç geçiş gerekir?",
      "Üç misyoner, üç yamyam ve iki kişilik bir tekne için on bir. Bundan kısa çözüm yoktur.",
    ],
    [
      "Yamyamlar neden misyonerlerden fazla olamaz?",
      "Bulmacanın kuralı bu: en az bir misyoner bulunan kıyıda yamyamlar misyonerlerden fazla olursa misyonerler yenir. Misyoneri olmayan kıyı her zaman güvenlidir.",
    ],
    [
      "Tekne boş geçebilir mi?",
      "Klasik bulmacada hayır. Küreği birinin çekmesi gerekir, yani her geçişte bir ya da iki kişi bulunur. Çiftçi versiyonunda çiftçi kürek çeker ve tek başına da geçebilir.",
    ],
    [
      "Dört misyoner ve dört yamyamla çözüm var mı?",
      "İki kişilik tekneyle yok. Dört çiftte tekne üç kişilik olmalı ve o zaman en kısa çözüm 9 geçiştir.",
    ],
    [
      "Tilki, tavuk ve mısır bulmacası kaç geçiş sürer?",
      "Yedi: tavuğu karşıya geçir, tek başına dön, mısırı geçir, tavuğu geri getir, tilkiyi geçir, tek başına dön ve tavuğu yeniden geçir.",
    ],
    [
      "Online ve ücretsiz oynayabilir miyim?",
      "Evet. GameLake'teki Nehri Geç tarayıcında ücretsizdir; yedi seviye, Günlük nehir ve Öğret düğmesi var. İndirme ve üyelik gerekmez.",
    ],
  ],
  related: ["how-to-play-water-sort-puzzle", "how-to-solve-nonograms", "how-to-win-minesweeper"],
};

export default article;
