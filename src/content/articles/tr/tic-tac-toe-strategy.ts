import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "tic-tac-toe-strategy",
  slug: "xox-taktikleri",
  game: "tictactoe",
  title: "XOX Taktikleri: Bütün Açılışlar Tek Tek",
  seoTitle: "XOX Taktikleri: Bütün Açılışlar Tek Tek | GameLake",
  description:
    "Köşe, orta ya da kenar: XOX'ta her ilk hamle, beraberliği koruyan ve kaybettiren cevaplar, ayrıca çatal nasıl kurulur ve nasıl engellenir.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "XOX'ta üç tür ilk hamle vardır: **köşe**, **orta** ya da **kenar**. Kusursuz oyunda üçü de beraberliktir, ama kaç cevabın kaybettirdiği bakımından farklıdırlar. Köşeye karşı 8 cevaptan 7'si kaybettirir ve yalnızca orta tutunur. Ortaya karşı 4 kenar cevabı kaybettirir. Kenara karşı 8 cevaptan 4'ü kaybettirir. Her galibiyet bir **çataldan** gelir ve her güvenli savunma bir çatalı oluşmadan durdurur.",
  sections: [
    {
      heading: "Bir bakışta üç açılış",
      blocks: [
        {
          type: "p",
          text: "Simetri sayesinde yalnızca üç farklı ilk hamle vardır: dört köşe döndürülmüş aynı hamledir, dört kenar da öyle. Her birine verilen her cevabı, kaplumbağa Hops'un Zor'da kullandığı türden tam bir arama olan minimax programıyla kontrol ettik ve cevapları beraberliği koruyanlar ve doğru oyuna karşı kaybettirenler olarak ayırdık.",
        },
        {
          type: "table",
          head: [
            "X'in açılışı…",
            "Beraberliği koruyan O cevapları",
            "Kaybettiren O cevapları",
          ],
          rows: [
            ["**Köşe**", "Orta (8'de 1)", "Diğer 7'sinin hepsi"],
            ["**Orta**", "Herhangi bir köşe (8'de 4)", "Herhangi bir kenar (4)"],
            [
              "**Kenar**",
              "Orta, X'in yanındaki iki köşe ya da karşı kenar (8'de 4)",
              "X'in yanındaki iki kenar ya da iki uzak köşe (4)",
            ],
          ],
          caption:
            "Her pozisyon üzerinde bilgisayar aramasıyla kontrol edildi. X her zaman ilk oynar.",
        },
        {
          type: "p",
          text: "Yani pratikteki en iyi açılış köşedir: orta kadar güvenlidir ve rakibine en dar yolu bırakır. İkinci oynuyorsan tablo, üç satırlık bütün savunma planındır. Bu rehber açılışları sırayla anlatıyor. Kısa sürümü için [XOX nasıl kazanılır](/tr/rehberler/xox-nasil-kazanilir/) rehberine bak.",
        },
      ],
    },
    {
      heading: "Köşe açılışı: yanlış cevaplar nasıl kaybettirir",
      blocks: [
        {
          type: "p",
          text: "Köşeye verilen her kaybettiren cevap aynı şekilde çöker: X bir tehdit yaratır, O kapatmak zorunda kalır ve X'in bir sonraki hamlesi aynı anda iki çizgiyi tehdit eder. Çoğu rehberde göremeyeceğin iki örnek:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "O2", "O4", "", "", "X3", "", "X5"],
                highlight: [4, 7],
              },
              alt: "X1 sol üstte, O2 sağ üstte, X3 sol altta, O4 sol ortada, X5 sağ altta. Orta ve alt orta kareler X'in kazandıran iki karesi olarak halkalı.",
              caption:
                "O aynı taraftaki **diğer köşeyi** alıyor. X3 sol sütunu tehdit ediyor, O4 kapatıyor ve X5 alt sıra ile çaprazda çatal kuruyor.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "X5", "", "X3", "O2", "", "", "O4"],
                highlight: [1, 6],
              },
              alt: "X1 sol üstte, O2 sağ ortada, X3 ortada, O4 sağ altta, X5 sağ üstte. Üst orta ve sol alt kareler X'in kazandıran iki karesi olarak halkalı.",
              caption:
                "O **uzak bir kenarı** alıyor. Ortadaki X3 çaprazı tehdit ediyor, O4 kapatıyor ve X5 üst sıra ile diğer çaprazda çatal kuruyor.",
            },
          ],
        },
        {
          type: "p",
          text: "Diğer kaybettiren cevaplar da aynı şekilde işler. Karşı köşeye karşı X üçüncü bir köşe alır, aradaki kenarda kapatmayı zorunlu kılar ve son köşeyle çatal kurar. X'in yanındaki kenara karşı X ortayı alır, uzak köşede kapatmayı zorunlu kılar ve kenar boyunca çatal kurar.",
        },
        {
          type: "tip",
          text: "O olarak köşe açılışı basittir: **her seferinde ortayı al**. Sonra X karşı köşeyi alırsa kenarla cevap ver, asla köşeyle değil.",
        },
      ],
    },
    {
      heading: "Orta açılışı: köşe cevabı ve ayna görüntüsü bir tuzak",
      blocks: [
        {
          type: "p",
          text: "X ortadan başlarsa O bir köşeyle cevap vermek zorundadır ve bu beraberliği korur. X'in en zorlayıcı devamı **karşı köşedir**. Şimdi tavsiye tersine döner: bu pozisyonda O **başka bir köşe** almak zorundadır. Herhangi bir kenar kaybettirir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "O4", "X5", "", "X1", "", "", "", "X3"],
            highlight: [5, 6],
          },
          alt: "X1 ortada, O2 sol üstte, X3 sağ altta, O4 üst ortada, X5 sağ üstte. Sağ orta ve sol alt kareler X'in kazandıran iki karesi olarak halkalı.",
          caption:
            "Kenardaki O4 üst sırayı tehdit ediyor, ama X5 aynı hamlede onu kapatıyor ve sağ sütun ile çaprazda çatal kuruyor.",
        },
        {
          type: "p",
          text: "Bunu, O'nun iki X köşesi arasında ortada oturduğu ve kenar oynamak zorunda olduğu köşe açılışıyla karşılaştır. Pozisyonlar birbirine benziyor, ama doğru cevabı ortanın kimde olduğu belirliyor. Test ikisinde de aynı: hamlenden sonra X, seni kapatan **ve** iki tehdit yaratan bir hamle yapabilir mi? Evetse başka bir kare seç.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "", "", "", "X1", "", "", "", "X3"],
            highlight: [2, 6],
            warn: [1, 3, 5, 7],
          },
          alt: "X1 ortada, O2 sol üstte, X3 sağ altta. İki boş köşe güvenli olarak yeşil, dört kenar kaybettiren olarak turuncu halkalı.",
          caption:
            "Orta, köşe, karşı köşeden sonra sıra O'da. Boş köşelerden biri (yeşil) tutunur. Her kenar (turuncu) kaybettirir.",
        },
      ],
    },
    {
      heading: "Kenar açılışı: nadir ve tehlike de burada",
      blocks: [
        {
          type: "p",
          text: "Kenardan açan neredeyse yoktur, bu yüzden cevabı bilen de neredeyse yoktur. O'nun cevaplarının yarısı güvenlidir: orta, X'in işaretine değen iki köşeden biri ya da tam karşıdaki kenar. Diğer yarısı kaybettirir ve en doğal gelen ikisi, X'in hemen yanındaki kenarlar, bunların arasındadır.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["", "X1", "", "", "", "", "", "", ""],
                highlight: [0, 2, 4, 7],
                warn: [3, 5, 6, 8],
              },
              alt: "Üst orta kenarda X1. Üst köşelerde, ortada ve alt orta kenarda yeşil halkalar; sol orta ve sağ orta kenarlarda ve iki alt köşede turuncu halkalar.",
              caption:
                "Üst kenar açılışına karşı yeşil cevaplar beraberliği korur, turuncular kaybettirir.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X3", "X1", "O4", "O2", "X5", "", "", "", ""],
                highlight: [7, 8],
              },
              alt: "X1 üst ortada, O2 sol ortada, X3 sol üstte, O4 sağ üstte, X5 ortada. Alt orta ve sağ alt kareler X'in kazandıran iki karesi olarak halkalı.",
              caption:
                "X'in yanındaki kenarda O2 kaybettirir: X3 üst sırayı tehdit eder, O4 kapatır ve X5 orta sütun ile çaprazda çatal kurar.",
            },
          ],
        },
        {
          type: "p",
          text: "Aynı üç hamle (köşe, zorunlu kapatma, orta) iki uzak köşeden birine verilen cevabı da yener. X olarak bunu hatırlamaya değer: kenar açılışı, yalnızca köşe ve orta kurallarını bilen birine karşı iyi bir sürpriz silahıdır.",
        },
      ],
    },
    {
      heading: "Çatallar: her oyun böyle kazanılır",
      blocks: [
        {
          type: "p",
          text: "Çatal, sana her biri bir işarete daha ihtiyaç duyan iki çizgi bırakan tek bir hamledir. Rakibin birini kapatabilir, sen de diğerini bitirirsin. Dikkatli iki oyuncu arasındaki bir oyunda çatal, herhangi birinin kazanabileceği tek yoldur.",
        },
        {
          type: "p",
          text: "Çatallar çok sayıda çizginin üstündeki karelerden çıkar. Orta 8 çizginin 4'ünde, her köşe 3'ünde, her kenar ise yalnızca 2'sinde durur; neredeyse her çatalın ortayı ya da iki köşeyi kullanmasının nedeni budur. Çizimlere geri bak: kazandıran her X5, X'in iki çizgisinin kesiştiği yerde duruyor.",
        },
        {
          type: "p",
          text: "Diğer malzeme **zorlayıcı hamledir**. Bir çatalı kurmak için iki serbest hamle gerekir ve arada rakibinin bir sırası vardır. Tehdit bunu çözer: onun cevabını onun yerine seçer ve işaretini senin planını bozmayan bir kareye koydurur.",
        },
      ],
    },
    {
      heading: "Bir çatalı olmadan önce nasıl durdurursun",
      blocks: [
        {
          type: "p",
          text: "İkili bir çizgiyi kapatmayı hatırlamak kolaydır. Bir çatalı bir hamle önceden fark etmek asıl savunma becerisidir. Rakibin bir sonraki hamlesinde çatal kurabilecekse iki çıkış yolun var:",
        },
        {
          type: "ol",
          items: [
            "Tek bir çatal karesi varsa **onu kendin al**.",
            "Onu, kendisi için çatal karesi **olmayan** bir kareye kapatmaya zorlayan **kendi tehdidini yarat**.",
          ],
        },
        {
          type: "p",
          text: "İkincisinin bir püf noktası var. Köşe, orta, karşı köşe pozisyonunda O'nun köşe alması bir tehdit yaratır, ama X'in zorunlu kapatması son köşeye, yani tam da çatal karesine düşer. X aynı hamlede hem kapatır hem çatal kurar. Bunun yerine kenar tehdidi X'i bir kenara zorlar; orada hiçbir işe yaramaz.",
        },
      ],
    },
    {
      heading: "Asla kaybetmeyen bir kontrol listesi",
      blocks: [
        {
          type: "p",
          text: "Her hamleden önce bu listeyi gözden geçir ve uyan ilk maddeyi uygula. Onu rakibin olası her hamle dizisine karşı, hem ilk hem ikinci oynayarak test ettik ve hiç oyun kaybetmedi.",
        },
        {
          type: "ol",
          items: [
            "**Kazan**: kendi üçlü çizgini tamamla.",
            "**Kapat**: onun ikili çizgisini durdur.",
            "**Çatal kur**: aynı anda iki tehdit yarat.",
            "**Onun çatalını durdur**: çatal karesini al ya da kapatma karesi onun için çatal karesi olmayan bir tehdit yarat.",
            "Boşsa **orta**.",
            "Onun köşelerinden birinin **karşısındaki köşe**.",
            "**Herhangi bir boş köşe.**",
            "**Herhangi bir boş kenar.**",
          ],
        },
      ],
    },
    {
      heading: "Açılışları Hops'a karşı çalış",
      blocks: [
        {
          type: "p",
          text: "[GameLake'in XOX'unda](/tr/oyunlar/xox/) sen beyaz tebeşir X'le, Hops sarı tebeşir O ile oynar ve her oyundan sonra ilk hamle el değiştirir; böylece her açılışın iki tarafını da çalışırsın. **Kolay**'da Hops çoğu zaman rastgele bir hamle yapar, **Orta**'da hamlelerin yaklaşık dörtte biri rastgeledir; bu rehberdeki tuzakların işe yaradığı seviyeler bunlardır. **Zor** her pozisyonu arar, yani orada berabere kalmak kusursuz savunduğun anlamına gelir. Kenar açılışını bir arkadaşında denemek için **2 oyuncu**'yu da seçebilirsin.",
        },
      ],
    },
  ],
  faq: [
    [
      "XOX'ta en iyi açılış hamlesi nedir?",
      "Köşe. Her açılış gibi kusursuz oyunda berabere biter, ama 8 cevaptan 7'si kaybettirdiği için rakibine yanılmak için en çok fırsatı verir.",
    ],
    [
      "Rakibin önce köşe alırsa ne yapmalısın?",
      "Ortayı al. Kaybettirmeyen tek cevap odur. Sonra karşı köşeyi alırsa köşe değil, kenar oyna.",
    ],
    [
      "Rakibin ortadan başlarsa ne yapmalısın?",
      "Bir köşe al; herhangi bir kenar kaybettirir. Sonra seninkinin karşısındaki köşeyi alırsa kalan iki köşeden birini al.",
    ],
    [
      "İlk oyuncu kenardan başlarsa ne olur?",
      "Ortayı, onun işaretine değen bir köşeyi ya da tam karşıdaki kenarı al. Onun işaretinin yanındaki iki kenar ve iki uzak köşenin hepsi kaybettirir.",
    ],
    [
      "Kaç farklı XOX oyunu vardır?",
      "Her hamle sırasını sayarsan ve biri kazandığında durursan 255.168 farklı oyun. Döndürmeler ve yansımalar bunu çok azaltır ve kusursuz oyunda üç açılışın her biri beraberliktir.",
    ],
    [
      "İkinci oyuncu XOX'u kazanabilir mi?",
      "Ancak ilk oyuncu hata yaparsa. İlk oyuncu her zaman en azından beraberliği zorlayabilir, ikinci oyuncu da öyle.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-play-four-in-a-row",
    "how-to-win-connect-4",
  ],
};

export default article;
