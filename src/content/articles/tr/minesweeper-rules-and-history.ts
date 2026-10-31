import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "minesweeper-rules-and-history",
  slug: "mayin-tarlasi-kurallari-ve-tarihi",
  game: "minesweeper",
  title: "Mayın Tarlası Kuralları ve Tarihi: Kim İcat Etti?",
  seoTitle: "Mayın Tarlası Kuralları ve Tarihi | GameLake",
  description:
    "Sade Türkçeyle Mayın Tarlası kuralları, klasik tahta boyutları ve gerçek tarih: Mined-Out, Mines ve Microsoft'un 1990 sürümü.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mayın Tarlası'nda gizli mayınlardan kaçarak bir tablodaki kareleri açarsın. Açılan her kare kendisine kaç mayının değdiğini gösterir ve mayın olmayan her kareyi açtığında kazanırsın. En bilinen sürüm olan **Microsoft Mayın Tarlası** (Minesweeper), **Curt Johnson ve Robert Donner** tarafından yazıldı ve ilk kez **1990'da** Microsoft Entertainment Pack içinde yayımlandı, ardından 1992'de Windows 3.1'e eklendi.",
  sections: [
    {
      heading: "Mayın Tarlası kuralları",
      blocks: [
        {
          type: "ol",
          items: [
            "**Tahta**, kapalı karelerden oluşan bir tablodur. Bazılarının altına belirli sayıda mayın gizlenmiştir.",
            "Bir kareye tıklayarak ya da dokunarak **kareyi aç**. Mayınsa oyun biter.",
            "**Sayıyı oku.** Güvenli bir kare, çevresindeki sekiz karede (üst, alt, sol, sağ ve dört çapraz) kaç mayın olduğunu gösterir.",
            "**Boş karelerin** çevresinde mayın yoktur, bu yüzden oyun bütün komşularını kendiliğinden açar; tek bir tıklamanın koca bir alanı temizleyebilmesinin nedeni budur.",
            "Mayın sakladığını düşündüğün karelere **bayrak koy** (genellikle sağ tık; telefonlarda basılı tutma ya da bayrak modu). Bayraklı kareler yanlışlıkla açılamaz.",
            "Mayın olmayan her kareyi açarak **kazan**. Mayınlara bayrak koymak zorunda değilsin.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#F##", "1221", "....", "...."],
            focus: ["1,1"],
          },
          alt: "Küçük bir Mayın Tarlası tahtası. En üst sıra kapalı, ikinci karede bir bayrak var. Altında 1, 2, 2, 1 sayıları, sonra açık boş kareler. Halkalı 2, üstündeki kapalı kareler arasında iki mayına değiyor.",
          caption:
            "Sayılar çevredeki sekiz karedeki mayınları sayar. Halkalı 2, bayraklı mayına ve bir mayına daha değiyor.",
        },
        {
          type: "p",
          text: "Çoğu sürümde ayrıca bir **mayın sayacı** (mayınlar eksi konan bayraklar) ve bir **süre sayacı** vardır. Pek çoğu ilk tıklamanı güvenli yapar, bazıları da **akor** yapmana izin verir: mayınlarına bayrak konmuş bir sayıya tıklamak, kalan komşularını açar.",
        },
      ],
    },
    {
      heading: "Tahta boyutları ve zorluk seviyeleri",
      blocks: [
        {
          type: "p",
          text: "Klasik Windows seviyeleri, çoğu sürümün kopyaladığı standart haline geldi:",
        },
        {
          type: "table",
          head: ["Seviye", "Tahta", "Mayın"],
          rows: [
            ["Başlangıç", "8×8 ya da 9×9", "10"],
            ["Orta düzey", "16×16", "40"],
            ["Uzman", "30×16", "99"],
          ],
        },
        {
          type: "p",
          text: "GameLake'in seviyeleri telefon ekranlarına göre boyutlandırıldı: **Kolay** 9×9 ve 10 balon balığı (gölün mayın karşılığı), **Orta** 14×10 ve 21, **Zor** ise 18×12 ve 36. Ayrıca her oyuncu için aynı tahta olan bir Günlük göl de var.",
        },
      ],
    },
    {
      heading: "Mayın Tarlası'nı kim icat etti?",
      blocks: [
        {
          type: "p",
          text: "Tek bir mucidi yok. Gizli mayınlardan kaçarak bir tabloyu açma fikri, ünlü sürümden önce birkaç oyunda görüldü:",
        },
        {
          type: "ul",
          items: [
            "Ian Andrew'un ZX Spectrum ev bilgisayarı için yazdığı ve Quicksilva'nın yayımladığı **Mined-Out** (1983), oyuncuları bir mayın tarlasından geçirirken yanlarında kaç mayın olduğunu gösteriyor, ama nerede olduklarını göstermiyordu.",
            "Tom Anderson'ın Unix iş istasyonları için yazdığı **Mines** (1987), mayın temizlemeye dayanan bir başka erken oyundur.",
          ],
        },
        {
          type: "p",
          text: "Oyunu dünyaca ünlü yapan sürüm **Microsoft Mayın Tarlası**'dır. O dönem ikisi de Microsoft çalışanı olan **Curt Johnson** ve **Robert Donner** tarafından yapıldı. Johnson oyunu ilk olarak IBM'in OS/2 sistemi için yazdı, Donner da Windows'a taşıdı. Johnson tasarımın başka bir oyundan alındığını söylemiştir (ama kendisine göre Mined-Out'tan değil) ve bunun hangi oyun olduğu hiçbir zaman netleşmemiştir; bu yüzden tek bir \"mucit\" adı veren kaynaklara temkinli yaklaş.",
        },
      ],
    },
    {
      heading: "Mayın Tarlası ne zaman yapıldı?",
      blocks: [
        {
          type: "table",
          head: ["Yıl", "Ne oldu"],
          rows: [
            ["1983", "Mined-Out, ZX Spectrum için yayımlanır."],
            ["1987", "Unix için mayın temizleme oyunu Mines çıkar."],
            [
              "1990",
              "Microsoft Mayın Tarlası ilk kez, Windows için Microsoft Entertainment Pack içinde yayımlanır.",
            ],
            [
              "1992",
              "Mayın Tarlası, Reversi'nin yerini alarak Windows 3.1'in standart kurulumuna eklenir.",
            ],
            [
              "2000",
              "Bir matematik makalesi, bir Mayın Tarlası konumunun tutarlı olup olmadığına karar vermenin bilgisayar biliminin zor problemlerinden biri olan NP-tam bir problem olduğunu gösterir.",
            ],
            [
              "2007",
              "Windows Vista'nın yeni tasarımı, mayınların yerine çiçeklerin olduğu bir \"Çiçek Bahçesi\" teması ekler.",
            ],
            [
              "2012",
              "Windows 8 artık Mayın Tarlası'nı içermez; Microsoft onu bunun yerine mağazasında ücretsiz bir uygulama olarak yayımlar.",
            ],
          ],
        },
        {
          type: "p",
          text: "Mayın Tarlası, yirmi yıl boyunca Windows'la ücretsiz geldiği için bu kadar yaygınlaştı. Sık söylenen bir başka faydası da var: Solitaire insanları fareyle sürüklemeye alıştırdığı gibi, Mayın Tarlası da yeni bilgisayar kullanıcılarının hassas sol ve sağ tıklamalara alışmasını sağladı.",
        },
      ],
    },
    {
      heading: "Neden hâlâ oynamaya değer",
      blocks: [
        {
          type: "p",
          text: "Mayınların altında Mayın Tarlası bir mantık bulmacasıdır; bir şans oyunundan çok Sudokuya yakındır. Sayıları birlikte okumayı öğrendiğinde 1-2-1 gibi desenler göze batmaya başlar ve tek bir riskli tıklama yapmadan bütün tahtaları temizleyebilirsin. [Mayın Tarlası nasıl kazanılır](/tr/rehberler/mayin-tarlasi-nasil-kazanilir/) rehberimiz bu desenleri çizimlerle anlatıyor.",
        },
        {
          type: "p",
          text: "GameLake'in Mayın Tarlası dokunmatik ekranlar için yapıldı ve her tahta yalnızca mantıkla çözülebilir, yani asla tahmin etmen gerekmez. Takılırsan **Öğret** hangi sayıları okuman gerektiğini gösterir ve bir sonraki hamleyi açıklar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mayın Tarlası'nın kuralları nelerdir?",
      "Mayın olmayan her kareyi aç. Açılan her kare, çaprazlar dahil kendisine kaç mayının değdiğini gösterir. Bu sayılarla mayınların nerede olduğunu bul, onlara bayrak koy ve onları açmaktan kaçın.",
    ],
    [
      "Mayın Tarlası'nı kim icat etti?",
      "Tek bir kişi değil. Daha önceki mayın avı oyunları arasında Mined-Out (1983) ve Mines (1987) var. Ünlü sürüm olan Microsoft Mayın Tarlası'nı Curt Johnson ve Robert Donner yaptı.",
    ],
    [
      "Mayın Tarlası ne zaman yapıldı?",
      "Microsoft Mayın Tarlası ilk kez 1990'da Microsoft Entertainment Pack içinde yayımlandı ve 1992'de Windows 3.1'in parçası oldu. Benzer oyunlar 1983'ten beri vardı.",
    ],
    [
      "Mayın Tarlası'ndaki sayılar ne anlama gelir?",
      "O sayının çevresindeki sekiz karede kaç mayın olduğunu. Boş kare sıfır demektir.",
    ],
    [
      "Mayın Tarlası hâlâ Windows'ta var mı?",
      "2012'de Windows 8 ile birlikte Windows'a dahil edilmesi bırakıldı. Microsoft mağazasında ücretsiz bir Mayın Tarlası uygulaması sunuyor; ayrıca herhangi bir tarayıcıda, örneğin GameLake'te oynayabilirsin.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-play-sudoku",
    "how-to-set-up-solitaire",
  ],
};

export default article;
