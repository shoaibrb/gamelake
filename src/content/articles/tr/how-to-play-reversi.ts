import type { TranslatedArticle } from "../types";

const before = [
  "........",
  "........",
  "..GGG...",
  "...PP...",
  "..PPPG..",
  "...GP...",
  "....P...",
  "........",
];

const after = [
  "........",
  "........",
  "..GGG...",
  "...GP...",
  "..PPGG..",
  "...GGG..",
  "....P...",
  "........",
];

const pass = [
  "..PPP...",
  ".G.P....",
  "..GG....",
  "...GG...",
  "...GG...",
  "....G...",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-play-reversi",
  slug: "reversi-nasil-oynanir",
  game: "reversi",
  title: "Reversi Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "Reversi Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Kolaylaştırılmış Reversi kuralları: başlangıçtaki dört taş, sıkıştırma ve çevirme, pas geçme, oyunun bitişi ve kazananın sayılması; net çizimlerle.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Reversi, **ortada dört taşla**, her renkten ikişer taşla başlayan 8×8'lik bir tahtada oynanır. Oyuncular sırayla, yeni taşla kendi taşlarından biri arasında rakibin taşlarından **düz bir sırayı sıkıştıracak** şekilde birer taş koyar; sıkışan her taş onların rengine döner. Hiçbir şey sıkıştıramıyorsan pas geçersin. İki oyuncu da oynayamadığında **taşı çok olan** kazanır.",
  sections: [
    {
      heading: "Tahta ve başlangıç",
      blocks: [
        {
          type: "p",
          text: "8×8'lik bir tahtaya (64 kare) ve her yüzü farklı renkte 64 taşa ihtiyacın var. Sütunlar a'dan h'ye harflerle, sıralar 1'den 8'e sayılarla adlandırılır; böylece her karenin d3 gibi bir adı olur.",
        },
        {
          type: "p",
          text: "Oyun, ortadaki dört kareye çapraz dizilmiş dört taşla başlar: her oyuncunun iki taşı yalnızca köşeden değer. Koyu renk ilk oynar. [GameLake'in Reversi'sinde](/tr/oyunlar/reversi/) sen yeşil nilüfer yapraklarıyla oynar ve ilk başlarsın; kaplumbağa Hops pembe lotus çiçekleriyle oynar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "Reversi'nin başlangıç pozisyonu: d4 ve e5'te pembe taşlar, e4 ve d5'te yeşil taşlar. Noktalar yeşilin dört geçerli ilk hamlesini gösteriyor: d3, c4, f5 ve e6.",
          caption:
            "Başlangıç pozisyonu. Yeşilin dört olası ilk hamlesi noktalarla işaretli ve her biri bir pembe taşı çeviriyor.",
        },
      ],
    },
    {
      heading: "Bir hamle nasıl işler",
      blocks: [
        {
          type: "p",
          text: "Sıran gelince boş bir kareye bir taş koy. Hamle ancak rakibinin taşlarından en az birini **sıkıştırıyorsa** geçerlidir:",
        },
        {
          type: "ul",
          items: [
            "Yeni taştan sekiz yöne bak: sol, sağ, yukarı, aşağı ve dört çapraz.",
            "Rakibin bir ya da daha fazla taşı, yeni taşınla başka bir taşın arasında kesintisiz bir sıra halinde duruyorsa o sıra sıkışmıştır.",
            "Boşluk olmaz: ortadaki boş bir kare sırayı bozar.",
          ],
        },
        {
          type: "p",
          text: "Sıkışan her taş, **aynı anda her yönde** senin rengine döner. Yalnızca bazılarını çevirmeyi seçemezsin.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "reversi",
                rows: before,
                dots: ["b4", "f4", "b5", "b6", "d7", "e8", "f8"],
                good: ["f6"],
              },
              alt: "Sıranın yeşilde olduğu bir oyun ortası Reversi pozisyonu. Noktalar yeşilin geçerli hamlelerini gösteriyor; f6 açık yeşil halkalı.",
              caption:
                "Sıra yeşilde. Noktalar bütün geçerli hamleler; f6'yı (halkalı) oynayacağız.",
            },
            {
              diagram: {
                kind: "reversi",
                rows: after,
                flips: ["d4", "e5", "e6"],
              },
              alt: "Yeşil f6'yı oynadıktan sonra aynı pozisyon. Az önce yeşile dönen üç taş çerçeveli: çaprazdaki d4 ve e5 ile yeni taşın yanındaki e6.",
              caption:
                "f6 iki sırayı sıkıştırıyor: c3'e kadar çaprazdaki e5 ve d4 ile d6'ya kadar sıradaki e6. Üçü de dönüyor.",
            },
          ],
        },
        {
          type: "p",
          text: "Çevirmeler zincirleme olmaz. Yalnızca az önce koyduğun taştan uzanan sıralar sayılır; dönen bir taş, artık kendi sırasını kuşatıyor olsa bile başka bir şeyi sıkıştırmaz.",
        },
      ],
    },
    {
      heading: "Oynayamadığında: pas geçmek",
      blocks: [
        {
          type: "p",
          text: "Hiçbir boş kare bir taşı sıkıştırmana izin vermiyorsa **pas geçersin** ve rakibin yeniden oynar. Pas bir seçim değildir: geçerli bir hamlen varsa oynamak zorundasın. GameLake'te noktalar geçerli hamlelerini gösterir; hiç yoksa oyun senin yerine pas geçer.",
        },
        {
          type: "diagram",
          diagram: { kind: "reversi", rows: pass, dots: ["a3", "b4", "d6"] },
          alt: "Sekiz yeşil ve dört pembe taşın olduğu bir Reversi pozisyonu. Noktalar pembenin geçerli hamleleri olan a3, b4 ve d6 karelerini gösteriyor.",
          caption:
            "Yeşilin iki kat taşı var ama hiç geçerli hamlesi yok, çünkü hiçbir boş kare bir pembe taşı sıkıştırmıyor. Yeşil pas geçer, pembe noktalı karelerden birine oynar.",
        },
        {
          type: "p",
          text: "Bu pozisyon başlı başına iyi bir ders: daha çok taşın olması kazandığın anlamına gelmez. Önemli olan **hamlelerinin** olmasıdır. [Reversi nasıl kazanılır](/tr/rehberler/reversi-nasil-kazanilir/) rehberimiz bu fikir üzerine kurulu.",
        },
      ],
    },
    {
      heading: "Oyun nasıl biter ve kim kazanır",
      blocks: [
        {
          type: "p",
          text: "Oyun **iki oyuncu da oynayamadığında** biter. Genellikle bunun nedeni 64 karenin hepsinin dolmasıdır, ama daha önce de olabilir; örneğin bir oyuncunun hiç taşı kalmadığında (silinip süpürülme).",
        },
        {
          type: "p",
          text: "Her rengin taşlarını say. Çok olan kazanır, 32–32 beraberliktir. Turnuva oyunlarında sonda kalan boş kareler kazananın sayısına eklenir. GameLake yalnızca tahtadaki taşları sayar.",
        },
      ],
    },
    {
      heading: "Özetle kurallar",
      blocks: [
        {
          type: "table",
          head: ["Kural", "Anlamı"],
          rows: [
            [
              "Başlangıç",
              "Ortada çapraz dizilmiş dört taş. Koyu renk (GameLake'te yeşil) ilk oynar.",
            ],
            [
              "Geçerli hamle",
              "Rakibin taşlarından en az bir düz sırayı sıkıştırmalı.",
            ],
            [
              "Çevirme",
              "Her yönde sıkışan her taş döner. Seçme yok, zincirleme yok.",
            ],
            [
              "Pas",
              "Yalnızca geçerli hamlen yoksa. O zaman rakibin yeniden oynar.",
            ],
            ["Bitiş", "İki oyuncu da oynayamadığında; genellikle tahta dolunca."],
            ["Kazanan", "En çok taş. Eşit sayılar beraberliktir."],
          ],
        },
      ],
    },
    {
      heading: "Dünden bugüne Reversi",
      blocks: [
        {
          type: "p",
          text: "Reversi, iki adamın, Lewis Waterman ve John W. Mollett'in 1880'lerde her biri onu kendisinin icat ettiğini iddia ettiği Viktorya dönemi İngiltere'sine dayanır. İlk sürümlerde tahta boş başlar ve oyuncular ilk taşlarını ortadaki dört kareye kendileri koyardı. Bugün kullanılan sabit çapraz başlangıç, 1970'lerde Japonya'da Othello markasıyla çıkan sürümden gelir. GameLake'teki kurallar standart modern kurallardır.",
        },
      ],
    },
    {
      heading: "GameLake'te Reversi oynamak",
      blocks: [
        {
          type: "ul",
          items: [
            "Nilüfer yaprağını koymak için **bir noktaya dokun**. Noktalar her zaman bütün geçerli hamleleri gösterir.",
            "**Kolay, Orta ya da Zor.** Kolay bolca hata yapar ve sık sık köşe verir, Orta iki hamle ileriyi görür, Zor ise beş hamle ileriyi görür ve son on kareyi kusursuz oynar.",
            "**2 oyuncu.** Bir arkadaşınla oynamak için sıralar arasında cihazı uzat.",
            "**Öğret.** İpucu için bas: Hops iyi bir hamleyi işaretler ve nedenini sade bir dille açıklar.",
          ],
        },
      ],
    },
    {
      heading: "İlk oyunların için üç ipucu",
      blocks: [
        {
          type: "ol",
          items: [
            "**Köşeleri al.** Köşedeki bir taş asla geri çevrilemez.",
            "**Boş bir köşenin yanındaki karelerden**, özellikle çapraz olandan **uzak dur**. Çoğu zaman köşeyi rakibine verirler.",
            "**Çevirebildiğin kadar çok taş çevirme.** Başlardaki büyük çevirmeler genellikle rakibine daha çok hamle verir. Bunun yerine onun seçeneklerini az tut.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Reversi nasıl oynanır?",
      "Ortada dört taşla başla. Sırayla, rakibinin taşlarından düz bir sırayı kendi taşlarından birine karşı sıkıştıran bir taş koyun; sıkışan taşlar senin rengine döner. İki oyuncu da oynayamadığında taşı çok olan kazanır.",
    ],
    [
      "Reversi'de ilk kim başlar?",
      "Koyu renk, geleneksel olarak siyah. GameLake'te yeşil nilüfer yaprakları ilk oynar.",
    ],
    [
      "Reversi'de pas geçilebilir mi?",
      "Yalnızca geçerli hamlen yoksa. Herhangi bir hamle bir taşı sıkıştırıyorsa oynamak zorundasın.",
    ],
    [
      "Sıkıştırdığın her taşı çevirmek zorunda mısın?",
      "Evet. Her yönde sıkışan her taş döner. Seçemezsin.",
    ],
    [
      "İki oyuncu da oynayamazsa ne olur?",
      "Boş kareler kalsa bile oyun biter. Taşları say; çok olan kazanır.",
    ],
    [
      "Reversi her zaman ortada dört taşla mı başladı?",
      "Hayır. İlk sürümlerde tahta boş başlar ve oyuncular ilk taşlarını ortadaki dört kareye kendileri koyardı. Sabit çapraz başlangıç sonradan geldi ve bugün GameLake dahil standarttır.",
    ],
  ],
  related: [
    "how-to-win-at-reversi",
    "how-to-play-four-in-a-row",
    "tic-tac-toe-strategy",
  ],
};

export default article;
