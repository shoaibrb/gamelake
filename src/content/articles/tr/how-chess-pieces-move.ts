import type { TranslatedArticle } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: TranslatedArticle = {
  source: "how-chess-pieces-move",
  slug: "satranc-taslari-nasil-hareket-eder",
  game: "chess",
  title: "Satranç Taşları Nasıl Hareket Eder? Yeni Başlayanlar İçin",
  seoTitle: "Satranç Taşları Nasıl Hareket Eder? | GameLake",
  description:
    "Şah, vezir, kale, fil, at ve piyon nasıl gider ve nasıl taş alır; her taş için bir çizim, ayrıca satrançta kaç taş olduğu ve taşların değerleri.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Her satranç taşının kendine özgü bir hareketi vardır. **Kale** düz çizgilerde, **fil** çapraz, **vezir** her düz ya da çapraz çizgide, **şah** ise her yöne bir kare gider. **At**, diğer taşların üzerinden L şeklinde atlar; **piyon** bir kare ileri gider (ilk hamlesinde iki), ama çapraz alır.",
  sections: [
    {
      heading: "Her taş için geçerli temel kurallar",
      blocks: [
        {
          type: "ul",
          items: [
            "Her sırada bir taş oynatırsın. İlk beyaz başlar.",
            "At dışında hiçbir taş başka taşların üzerinden atlayamaz. Yolda bir taş varsa çizgi orada biter.",
            "Bir rakip taşın durduğu kareye giderek onu **alırsın**; alınan taş tahtadan çıkarılır. Kendi taşının üstüne asla gidemezsin.",
            "Piyon dışındaki bütün taşlar, gittikleri gibi alırlar.",
            "Kendi şahını şah altında bırakan bir hamle asla yapamazsın.",
          ],
        },
        {
          type: "p",
          text: "Her oyuncu **16 taşla** başlar (toplam 32): 1 şah, 1 vezir, 2 kale, 2 fil, 2 at ve 8 piyon. Tahtayı henüz dizmediysen [satranç taşları nasıl dizilir](/tr/rehberler/satranc-taslari-nasil-dizilir/) rehberine bak.",
        },
        {
          type: "p",
          text: "Çizimlerde yeşil noktalar, taşın bulunduğu kareden nereye gidebileceğini gösterir.",
        },
      ],
    },
    {
      heading: "Kale",
      blocks: [
        {
          type: "p",
          text: "Kale düz bir çizgide istediği kadar kare gider: ileri, geri, sola ya da sağa. Çapraz gidemez. Kaleler, önünde piyon olmayan açık dikey hatlarda en güçlüdür ve aynı yatay ya da dikey hatta birlikte çalışan iki kale çok güçlü bir ikilidir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "d4'teki bir kale d hattının ve dördüncü yatayın bütün karelerine gidebilir: 14 kare.",
          caption: "d4'teki bir kale, yatay ve dikey hattı boyunca 14 kareye ulaşır.",
        },
      ],
    },
    {
      heading: "Fil",
      blocks: [
        {
          type: "p",
          text: "Fil çapraz olarak istediği kadar kare gider. Yalnızca çapraz gittiği için bir fil bütün oyun boyunca aynı renkte kalır: her tarafın bir beyaz kareli, bir siyah kareli fili vardır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "d4'teki bir fil, d4'ten geçen iki çapraz boyunca, a1'den h8'e ve a7'den g1'e gidebilir: 13 kare.",
          caption:
            "d4'teki bir fil iki çaprazı da kontrol eder: 13 kare, hepsi kendisininki gibi koyu renkli.",
        },
      ],
    },
    {
      heading: "Vezir",
      blocks: [
        {
          type: "p",
          text: "Vezir, kale ile filin birleşimidir: düz bir çizgide ya da çapraz boyunca istediği kadar kare gider. Bu da onu tahtadaki en güçlü taş yapar. Yeni başlayanlar veziri çoğu zaman erken çıkarır, ama vezir kolayca kovalanır; bu yüzden önce atlarını ve fillerini geliştirmek genellikle daha kârlıdır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "d4'teki bir vezir d hattı, dördüncü yatay ve iki çapraz boyunca gidebilir: 27 kare.",
          caption: "Merkezdeki bir vezir 27 kareyi kontrol eder.",
        },
      ],
    },
    {
      heading: "Şah",
      blocks: [
        {
          type: "p",
          text: "Şah her yöne bir kare gider. En önemli taştır: şahın şah altındaysa ve kaçamıyorsa bu **şah mattır** ve oyun biter. Şah, rakip bir taşın saldırdığı kareye asla gidemez, bu yüzden iki şah hiçbir zaman yan yana duramaz.",
        },
        {
          type: "p",
          text: "Şah oyun boyunca bir kez de **rok** yapabilir: bir kaleye doğru iki kare gider, kale de onun üzerinden atlar. Koşullar [rok, geçerken alma ve pat](/tr/rehberler/rok-gecerken-alma-ve-pat/) rehberinde anlatılıyor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "e4'teki bir şah çevresindeki sekiz kareden herhangi birine gidebilir: d3, d4, d5, e3, e5, f3, f4 ve f5.",
          caption:
            "Şah her yöne bir kare gider: tahtanın ortasından sekiz kare.",
        },
      ],
    },
    {
      heading: "At",
      blocks: [
        {
          type: "p",
          text: "At **L şeklinde** gider: düz bir çizgide iki kare, sonra yana bir kare (ya da bir, sonra iki). Diğer taşların **üzerinden atlayabilen** tek taştır, yani arada ne olduğu önemli değildir; önemli olan yalnızca ineceği karede kendi taşının olmamasıdır.",
        },
        {
          type: "p",
          text: "İşe yarar bir kalıp: at her zaman başladığı karenin tersi renkte bir kareye iner. Atlar, sekiz kareye ulaştıkları tahtanın ortasında en güçlüdür; köşede yalnızca iki kareye ulaşırlar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "d4'teki bir at, c3, d3, e3, c5, d5 ve e5'teki piyonlarla çevrili olsa da b3, b5, c2, c6, e2, e6, f3 ve f5'e atlayabiliyor.",
          caption:
            "Atın çevresindeki taşlar onu durdurmaz: d4'ten sekiz kareden herhangi birine atlar.",
        },
      ],
    },
    {
      heading: "Piyon",
      blocks: [
        {
          type: "p",
          text: "Piyon en basit taştır, ama en çok özel kurala sahip olan da odur:",
        },
        {
          type: "ul",
          items: [
            "**Düz ileri bir kare** gider, asla geri ya da yana gitmez.",
            "**Yalnızca ilk hamlesinde** bunun yerine iki kare ileri gidebilir.",
            "**Çapraz alır**: sola ya da sağa doğru bir kare ileri. Düz ileri alamaz, bu yüzden hemen önünde bir taş duran piyon sıkışıp kalır.",
            "Piyon tahtanın karşı ucuna ulaştığında **terfi eder**: onu kendi renginden bir vezir, kale, fil ya da atla değiştirirsin (neredeyse her zaman vezirle). İlk vezirin hâlâ tahtada olsa bile terfi edebilirsin.",
            "Bir de özel bir alma şekli var, **geçerken alma**; bunu [rok, geçerken alma ve pat rehberimizde](/tr/rehberler/rok-gecerken-alma-ve-pat/) anlattık.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "e2'deki beyaz piyon e3'e ya da e4'e gidebilir. c4'teki beyaz piyonun önünü c5'teki siyah piyon kesiyor, ama d5'teki siyah piyonu çapraz alabilir.",
          caption:
            "e2 piyonu bir ya da iki kare gidebilir. c4 piyonunun önü kapalı, ama d5'te taş alabilir.",
        },
      ],
    },
    {
      heading: "Her taşın değeri",
      blocks: [
        {
          type: "p",
          text: "Oyuncular takasları değerlendirmek için kabaca bir puan ölçeği kullanır. Bu bir kural değil, bir ölçüdür (iyi yerleşmiş bir at, gömülü kalmış bir kaleden değerli olabilir), ama bir kaleyi yanlışlıkla bir file vermeni engeller.",
        },
        {
          type: "table",
          head: ["Taş", "Hareketi", "Olağan değeri"],
          rows: [
            [
              "Piyon",
              "1 ileri (ilk hamlesinde 2), çapraz alır",
              "1",
            ],
            ["At", "L şeklinde, taşların üzerinden atlar", "3"],
            ["Fil", "Çapraz, istediği kadar", "3"],
            ["Kale", "Düz çizgide, istediği kadar", "5"],
            ["Vezir", "Düz ya da çapraz, istediği kadar", "9"],
            [
              "Şah",
              "Her yöne bir kare",
              "Takas edilemez: kaybetmek oyunu kaybetmektir",
            ],
          ],
        },
      ],
    },
    {
      heading: "Şah, şah mat ve nasıl kazanılır",
      blocks: [
        {
          type: "p",
          text: "Bir taş rakip şaha saldırdığında şah **şah altındadır** ve oyuncu bir sonraki hamlesinde şahı kaçırarak, saldırının önünü keserek ya da saldıran taşı alarak şahtan kurtulmak zorundadır. Kurtuluş yoksa bu **şah mattır** ve saldıran kazanır. Şahlar aslında hiçbir zaman alınmaz.",
        },
        {
          type: "p",
          text: "Denemeye hazır mısın? GameLake'te bir taşa dokunduğunda geçerli hamleleri yanar; bu, hamleleri gerçekten öğrenmenin hızlı bir yoludur. Hızlı bir şah matı iş başında görmek için [4 hamlede mat](/tr/rehberler/4-hamlede-mat-coban-mati/) rehberini oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Satrançta kaç taş vardır?",
      "Toplam 32. Her oyuncunun 16 taşı vardır: 8 piyon, 2 kale, 2 at, 2 fil, 1 vezir ve 1 şah.",
    ],
    [
      "En güçlü satranç taşı hangisi?",
      "Vezir, çünkü düz bir çizgide ya da çapraz istediği kadar gidebilir. En önemli taş ise şahtır, çünkü onu kaybetmek oyunu kaybetmektir.",
    ],
    [
      "At taşların üzerinden atlayabilir mi?",
      "Evet. At, iki renkten de taşların üzerinden atlayabilen tek taştır.",
    ],
    [
      "Piyon geri gidebilir mi?",
      "Hayır. Piyonlar yalnızca ileri gider. Çapraz ileri alırlar ve son sıraya ulaştıklarında başka bir taşa terfi ederler.",
    ],
    [
      "Şah taş alabilir mi?",
      "Evet, şah yanındaki herhangi bir karedeki rakip taşı alabilir, yeter ki o taş korunmuyor olsun, çünkü şah hiçbir zaman şah altına giremez.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
