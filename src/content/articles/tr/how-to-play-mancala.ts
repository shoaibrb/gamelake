import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mancala",
  slug: "mangala-nasil-oynanir",
  game: "mancala",
  title: "Mangala Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "Mangala Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Mangala kuralları beş dakikada: kurulum, taş dağıtma, ekstra hamle, taş alma ve oyunun sonu. Tahta çizimleri ve alıştırma için ücretsiz bir oyunla.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Mangala'da sıran gelince kendi tarafındaki altı kuyudan birinin bütün taşlarını al ve saat yönünün tersine, sonraki kuyulara **birer birer** bırak. Kendi hazinene de taş bırakırsın, rakibininkine asla. Son taş **hazinene düşerse bir daha oynarsın**; **kendi tarafındaki boş bir kuyuya** düşerse o taşı ve karşıdaki kuyunun taşlarını alırsın. Bir tarafın taşları bitince oyun biter, hazinesinde en çok taş olan kazanır. Bunlar GameLake'in de kullandığı Kalah kurallarıdır; geleneksel Türk Mangala'sının farkları aşağıda.",
  sections: [
    {
      heading: "Mangala tahtası nasıl kurulur?",
      blocks: [
        {
          type: "p",
          text: "Mangala, Afrika'da, Orta Doğu'da ve Asya'da yüzyıllardır oynanan \"dağıtma\" oyunları ailesinden biridir; dünyada bu aileye genel olarak Mancala denir. ABD'de ve Avrupa'da en çok öğrenilen sürüm **Kalah**'tır: iki sıra hâlinde **altışar kuyu**, iki uçta birer büyük **hazine** ve toplam **48 taş**. Kalah, 20. yüzyılın ortasında William Julius Champion Jr. setleri üretip satmaya başlayınca ABD'de yaygınlaştı.",
        },
        {
          type: "ul",
          items: [
            "Tahtayı uzun kenarı size bakacak şekilde aranıza koyun ve karşılıklı oturun.",
            "Sana en yakın altı kuyu senindir. Hazinen, **sağ** ucundaki büyük kuyudur.",
            "On iki kuyunun her birine **dörder taş** koy. İki hazine de boş başlar.",
            "Kimin başlayacağına karar verin. (GameLake'te Hops'a karşı ilk hamle her zaman senindir.)",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
          },
          alt: "Başlangıçta bir Mangala tahtası: her birinde 4 taş olan altışar kuyudan iki sıra ve iki uçta boş birer hazine. Senin kuyuların alt sırada, hazinen sağda; Hops'un hazinesi solda.",
          caption:
            "Başlangıç: her kuyuda 4 taş, iki hazine de boş. Sen alt sırayı oynarsın, taşlarını sağdaki hazinende biriktirirsin.",
        },
      ],
    },
    {
      heading: "Hamle nasıl yapılır: taşları dağıtmak",
      blocks: [
        {
          type: "p",
          text: "Sıran gelince **kendi tarafında, içinde taş olan bir kuyu** seç ve oradaki bütün taşları al. Sonra onları **dağıt**: sonraki her kuyuya bir taş bırakarak kendi sıran boyunca sağa, hazinene, ardından rakibinin sırası boyunca sağdan sola ilerle. Yani tahtanın etrafında saat yönünün tersine dönersin.",
        },
        {
          type: "ol",
          items: [
            "Kuyularından birindeki bütün taşları al. Rakibinin tarafındaki bir kuyuyu seçemez, taş da atlayamazsın.",
            "Hemen sonraki kuyudan başlayarak her kuyuya sırayla bir taş bırak.",
            "Önünden geçerken **kendi hazinene** de bir taş bırak.",
            "**Rakibinin hazinesini atla.** Taşların tahtayı tam bir tur dolaşmaya yetiyorsa kendi sırana dönüp devam edersin.",
          ],
        },
        {
          type: "tip",
          text: "Sayma hilesi: hazinene kaç adım uzaktaysa o kadar taşı olan bir kuyu tam hazinende biter. Hazinenin yanındaki kuyu için 1 taş, ondan öncekine 2, en uzaktakine 6 taş gerekir.",
        },
      ],
    },
    {
      heading: "1. kural: son taş hazineye düşerse bir daha oyna",
      blocks: [
        {
          type: "p",
          text: "Dağıttığın **son** taş kendi hazinene düşerse hemen **bir hamle daha** yaparsın. Bunun sınırı yoktur: sonraki hamle de hazinende biterse yine oynarsın, sonra yine. Bu bedava hamleleri zincirlemek oyunun en önemli becerisidir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "Başlangıç tahtası, senin üçüncü kuyun işaretli. Dört taşı sonraki üç kuyuya ve hazinene düştükçe 1'den 4'e numaralanıyor; son taş oraya düştüğü için hazine açık yeşil halkalı.",
          caption:
            "Klasik ilk hamle: üçüncü kuyuda 4 taş var ve hazinene 4 adım uzakta. Son taş hazineye düşer (4) ve bir daha oynarsın.",
        },
      ],
    },
    {
      heading: "2. kural: son taş boş kuyuna düşerse karşıdakileri al",
      blocks: [
        {
          type: "p",
          text: "Son taş **kendi tarafındaki boş bir kuyuya** düşerse ve tam **karşısındaki** kuyuda taş varsa **taş alırsın**: karşıdaki kuyunun bütün taşlarını ve kendi son taşını hazinene koyarsın. Sonra sıran biter.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Birinci kuyunda 2 taş var, üçüncü kuyun boş ve karşısındaki Hops kuyusunda 5 taş duruyor. Birinci kuyuyu dağıtınca taşlar ikinci ve üçüncü kuyuya düşüyor; turuncu oklar karşıdaki 5 taşı ve senin son taşını hazinene taşıyor.",
          caption:
            "Birinci kuyunda 2 taş var, yani son taş boş üçüncü kuyuna düşer. Hops'un karşıdaki 5 taşı ve senin 1 taşın hazinene gider: 6 taş.",
        },
        {
          type: "p",
          text: "Üç durumda taş **alınmaz**: son taş **rakibinin** tarafındaki boş bir kuyuya düşerse, kendi boş kuyuna düşer ama karşıdaki kuyu **da boşsa** ve kendi tarafında zaten taş olan bir kuyuya düşerse. Hepsinde taş düştüğü yerde kalır ve sıra rakibe geçer.",
        },
        {
          type: "p",
          text: "Tahtayı baştan sona dolaşan bir kuyu da taş alabilir. **13 taşlı** bir kuyuyla tahtada tam bir tur atarsın (12 kuyu ve kendi hazinen; rakibin hazinesi atlanır) ve son taş, az önce boşalttığın kuyuya geri düşer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [13, 2, 3, 1, 0, 4, 6, 3, 2, 1, 4, 2, 3, 4],
            sow: 0,
          },
          alt: "Birinci kuyunda 13 taş var. Bırakılan taşlar sonraki kuyudan başlayıp tahtanın etrafında 13'e kadar numaralanıyor; 13. taş birinci kuyuya geri düşüyor. Hops'un hazinesi atlanıyor. Turuncu oklar karşıdaki kuyunun alınışını gösteriyor.",
          caption:
            "13 taş tahtada tam tur atar ve 13. taş boşalttığın kuyuya düşer. Karşıdaki 4 taşı ve kendi taşını alırsın: hazinene 5 taş.",
        },
      ],
    },
    {
      heading: "Oyun nasıl biter, kim kazanır?",
      blocks: [
        {
          type: "p",
          text: "**Bir taraftaki altı kuyunun hepsi boşalınca** oyun hemen biter. Öbür oyuncu kendi tarafında kalan bütün taşları kendi hazinesine koyar. Sonra hazineler sayılır: **daha çok taşı** olan kazanır. Toplam 48 taş olduğu için oyun 24-24 berabere bitebilir; hazinesinde **25** taş olan oyuncu ise kazanmayı çoktan garantilemiştir.",
        },
        {
          type: "table",
          head: ["Durum", "Ne olur?"],
          rows: [
            ["Son taş hazinene düşer", "Bir hamle daha yaparsın"],
            [
              "Son taş kendi boş kuyuna düşer, karşıdaki kuyuda taş var",
              "İkisini de hazinene alırsın; sıran biter",
            ],
            ["Son taş başka bir yere düşer", "Sıra rakibine geçer"],
            ["Dağıtırken rakibin hazinesine gelirsin", "Onu atlarsın"],
            [
              "Bir sıra tamamen boşalır",
              "Oyun biter; öbür sırada kalan taşlar sahibine gider",
            ],
            ["Hazinende 24'ten fazla taş var", "Artık kaybedemezsin"],
          ],
          caption: "Kalah'ın bütün kuralları tek bir kartta.",
        },
      ],
    },
    {
      heading: "Sık karıştırılan kurallar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Rakibin hazinesine taş konur mu?** Hayır. Dağıtırken yalnızca kendi hazinene taş bırakırsın.",
            "**Rakibin boş kuyusundan taş alınır mı?** Hayır. Yalnızca kendi tarafındaki boş kuyular taş aldırır.",
            "**Tam tur atınca başladığın kuyuya da taş düşer mi?** Evet: 13 ya da daha fazla taşla dağıtmaya devam eder, ona da bir taş bırakırsın.",
            "**Oyun sonunda kalan taşlar kimin olur?** Kalah'ta herkes kendi tarafındaki taşları alır. Bazı ev kurallarında, geleneksel Türk Mangala'sında da, bu taşları sırasını ilk boşaltan oyuncu alır; GameLake standart Kalah kuralını uygular.",
            "**Oware ya da geleneksel Mangala ile aynı mı?** Akrabalar, ama kuralları farklı. Oware'de (Awalé) tahtada hazine yoktur ve 2 ya da 3 taşa ulaşan kuyular alınır. Türkiye'de oynanan geleneksel Mangala'da ise dağıtmaya taşları aldığın kuyudan başlarsın ve rakibin bir kuyusundaki taş sayısını çift yapınca o taşları da alırsın. Bu sayfadaki kurallar Kalah'ın kurallarıdır.",
          ],
        },
      ],
    },
    {
      heading: "Hops'a karşı alıştırma yap",
      blocks: [
        {
          type: "p",
          text: "Öğrenmenin en hızlı yolu birkaç oyun oynamak. [GameLake'teki Mangala](/tr/oyunlar/mangala/) oyununda kaplumbağa Hops'a karşı Kolay, Orta ya da Zor seviyede oynayabilir, 2 oyuncu modunda telefonu bir arkadaşına uzatabilir ya da online biriyle karşılaşabilirsin. Taşlar tek tek düştüğü için her hamleyi takip edebilirsin, her kuyunun üstünde de taş sayısı yazar. **Öğret**'e basınca Hops iyi bir kuyuyu parlatır ve nedenini söyler: ekstra hamle mi, taş alma mı, yoksa korunması gereken bir yığın mı.",
        },
        {
          type: "p",
          text: "Kurallar oturunca güçlü oyuncuların hangi hamleleri aradığını görmek için [Mangala taktikleri](/tr/rehberler/mangala-taktikleri/) rehberini oku, sonra Günlük bulmacayı dene: Hops'un kusursuz oyununu yenmen gereken bir oyun sonu pozisyonu.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mangala'da her kuyuya kaç taş konur?",
      "12 küçük kuyunun her birine dört taş, toplam 48 taş. İki hazine boş başlar. Bazı setlerde daha kısa ya da daha uzun bir oyun için kuyu başına 3 ya da 6 taşla oynanır, ama standart olan 4'tür.",
    ],
    [
      "Mangala'da taşlar hangi yöne dağıtılır?",
      "Saat yönünün tersine: seçtiğin kuyudan kendi sıran boyunca sağa, sağ uçtaki hazinene, sonra rakibinin sırası boyunca sağdan sola.",
    ],
    [
      "Son taş hazineye düşerse tekrar oynanır mı?",
      "Evet. Son taşın kendi hazinene düşerse bir hamle daha yaparsın. Bunu üst üste becerebildiğin kadar tekrarlayabilirsin.",
    ],
    [
      "Son taş boş kuyuya düşerse ne olur?",
      "Kuyu senin ve karşısındaki kuyuda taş varsa, o taşları kendi son taşınla birlikte hazinene alırsın. Değilse bir şey olmaz ve sıran biter.",
    ],
    [
      "Mangala ne zaman biter?",
      "Bir taraftaki altı kuyunun hepsi boşalınca. Her oyuncu kendi tarafında kalan taşları hazinesine ekler ve hazinesi büyük olan kazanır.",
    ],
    [
      "Mangala'da ilk kim başlar, bunun önemi var mı?",
      "Genelde yazı tura atılır ya da sırayla başlanır. İlk başlamak avantajlıdır: standart 6 kuyulu, 4 taşlı oyunun (Kalah) bilgisayar analizi, kusursuz oynayan ilk oyuncunun kazanmayı garantileyebildiğini gösteriyor.",
    ],
  ],
  related: [
    "mancala-strategy",
    "how-to-play-checkers",
    "how-to-play-reversi",
    "how-to-play-dominoes",
  ],
};

export default article;
