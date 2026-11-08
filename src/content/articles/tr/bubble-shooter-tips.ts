import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "balon-patlatma-taktikleri",
  game: "bubbleshooter",
  title: "Balon Patlatma Taktikleri: Her Bölüm Nasıl Geçilir?",
  seoTitle: "Balon Patlatma Taktikleri: Her Bölümü Geç | GameLake",
  description:
    "Balon Patlatma'da daha az atışla bölüm geç: salkımları düşür, duvardan sektir, kaplumbağaları kurtar, özel balon ve güçlendiricileri kullan, 3 yıldız al.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "Bir Balon Patlatma bölümünü geçmek için **büyük salkımları tutan balonlara nişan al**: onları patlatınca altta asılı her şey bir anda düşer ve çok daha fazla puan getirir. Düz ulaşamadığın boşluklara varmak için **atışları duvardan sektir**, elindeki renk uymuyorsa balonu **değiştir** ve **bölümün hedefine göre oyna**, çünkü her bölümde atış sayın sınırlıdır.",
  sections: [
    {
      heading: "Bir bölüm nasıl işler?",
      blocks: [
        {
          type: "p",
          text: "Alttaki fırlatıcıyla nişan alır ve her seferinde bir balon atarsın. Balon başka bir balona ya da tavana değdiği yere yapışır. **Aynı renkten üç ya da daha fazla** balonluk bir grupla birleşirse bütün grup patlar ve artık tavana bağlı olmayan balonlar alttaki puan ceplerine düşer. Her bölümün bir hedefi (tahtayı temizle, mahsur kalan yavru kaplumbağaları kurtar, belli sayıda balon düşür ya da bir puana ulaş) ve sağ üstte gösterilen sabit bir atış sayısı vardır. Atışların biterse ya da bir balon alttaki çizgiyi geçerse bölümü yeniden denersin.",
        },
        {
          type: "p",
          text: "GameLake'te her rengin kendi sembolü de var (kalp, yıldız, yaprak, damla, ay ve çiçek), yani renk kadar şekle göre de eşleştirebilirsin.",
        },
      ],
    },
    {
      heading: "1. Sadece patlatma, salkımları düşür",
      blocks: [
        {
          type: "p",
          text: "Üç balonu patlatmak üç balon götürür. Bütün bir salkımın **asılı durduğu** üç balonu patlatmak on beş balon götürebilir. Her atıştan önce, tepeye yakın olup altındaki her şeyin bağlı olduğu tek renkli küçük grupları ara. Aşağıdaki daha büyük aynı renk grubu daha kolay vurulsa bile en iyi hedeflerin bunlardır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "aab..dd..",
              "ab...bff",
              "cc...eecc",
              "d....ab.",
              "......a..",
            ],
            shooter: "d",
            next: "e",
            target: "0,4",
            pop: ["0,4", "0,5", "0,6"],
            fall: [
              "1,5",
              "1,6",
              "1,7",
              "2,5",
              "2,6",
              "2,7",
              "2,8",
              "3,5",
              "3,6",
              "4,6",
            ],
          },
          alt: "Bir Balon Patlatma tahtası. Mavi bir balon, tavandaki iki mavi balonun yanına dümdüz yukarı atılıyor. Sağda, bu iki maviye başka renklerden on balonluk bir salkım asılı.",
          caption:
            "Maviyi tavandaki iki mavinin yanına dümdüz yukarı at. Üçü patlar (açık yeşil) ve onlara asılı on balonun hepsi düşer (turuncu).",
        },
        {
          type: "p",
          text: "Üstelik daha değerli. GameLake'te patlayan her balon 50 puan getirirken düşen her balon 80 puan **artı** düştüğü cebin puanını (100 ile 500 arası) getirir. Yukarıdaki atış patlamalar için en az 150, düşen on balon için en az 1.800 puan eder; başka bir yerde üç gevşek balonu patlatmak 150 ederdi.",
        },
      ],
    },
    {
      heading: "2. Duvardan sektirme atışlar",
      blocks: [
        {
          type: "p",
          text: "Yan duvarlar en iyi dostundur. Duvardan seken bir balon açılı gelir, bu yüzden başka balonların arkasına ya da bir çıkıntının altına saklanmış boşluklara ulaşabilir. Nişan çizgisi sekmeyi gösterir: Kolay'da balonun yapışacağı yere kadar uzanır, Orta ve Zor'da ise daha kısadır ve gerisini sen tahmin edersin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "bbcceeddf",
              "bcceedfd",
              "baaedeff.",
              "..dfeb..",
              "..edfe...",
              "..ce.d..",
            ],
            shooter: "a",
            next: "c",
            target: "3,1",
            bounce: "left",
            pop: ["2,1", "2,2", "3,1"],
          },
          alt: "Pembe bir balon sol duvardan sekip sol taraftaki iki pembe balonun altındaki küçük boşluğa uçuyor. O boşluğa düz bir atış, ortada asılı balonlara çarpardı.",
          caption:
            "İki pembenin altındaki boşluk ortadaki balonların arkasında saklı. Sol duvardan seken pembe içeri girer ve üçü patlar.",
        },
        {
          type: "tip",
          text: "Hedefin duvara ne kadar yakınsa sekme duvarın o kadar yukarısından olmalı. Daha içerideki bir hedef için daha aşağıdan sektir. Telefonda, nişan çizgisini kapatmadan açıyı ayarlamak için başparmağını alttaki şeritte kaydır.",
        },
      ],
    },
    {
      heading: "3. Değiştirmeyi kullan, iki balon sonrasını planla",
      blocks: [
        {
          type: "p",
          text: "Sıradaki balonu her zaman fırlatıcının yanında görürsün. Önce onu atmak için fırlatıcıya dokun (ya da S'ye bas). Atmadan önce ikisine de bak: elindeki rengin iyi bir yeri yok ama sıradakinin varsa değiştir. İkisi de uyuyorsa diğerini hazırlayanı oyna; örneğin şimdi bir mavi yerleştir ki sıradaki mavi bir grubu patlatsın.",
        },
      ],
    },
    {
      heading: "4. Hedefe göre oyna",
      blocks: [
        {
          type: "ul",
          items: [
            "**Yavruları kurtar:** kaplumbağa balonu hiçbir renkle eşleşmez, yani yalnızca düşünce kurtulur. Onu tavana bağlayan balonları bul ve onları kes. Kaplumbağalar genelde yukarıda durur, bu yüzden en üst sıraya bir sektirme atışı çoğu zaman en hızlı yoldur.",
            "**Balon düşür:** patlayanlar değil, yalnızca düşenler sayılır. Kolay patlatmaları bırak ve büyük salkımları tutan bağlara git.",
            "**Puan topla:** salkımları ortadaki cebin üstünden düşür ve komboyu sürdür. Puana ulaştığında kalan her atış 150 puan daha getirir.",
            "**Tahtayı temizle:** renkleri bitir. Bir rengin son balonu gidince o renk fırlatıcıya gelmez olur.",
          ],
        },
      ],
    },
    {
      heading: "5. Özel balonları kendi lehine kullan",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bomba:** atışın ona değdiğinde ya da yanındaki bir balon patladığında patlar ve çevresindeki iki halkayı temizler. Onu bir salkımı da serbest bırakacağı yerde patlat, düşüşü de kap.",
            "**Gökkuşağı:** her renge katılır, yani fırlatıcıda ne varsa onun için bedava bir üçlüdür. Başka yeri olmayan bir renk için sakla.",
            "**Yıldız:** ona tahtada en çok olan renkle vur, o renkten bütün balonlar aynı anda patlar.",
            "**Buz:** donmuş balon yanında bir şey patlayana kadar eşleşmez. Önce çöz ya da şimdilik onu duvar say.",
            "**Zincirli:** bağını kessen bile tutunur. Altındaki büyük bir düşüşe güvenmeden önce yanında bir şey patlatıp zinciri kır.",
          ],
        },
      ],
    },
    {
      heading: "6. Güçlendiricileri zor bölümlere sakla",
      blocks: [
        {
          type: "p",
          text: "Güçlendiriciler satın alınmaz, kazanılır: bir bölümü ilk kez 3 yıldızla bitirince, her 5. bölümde ve Günlük'te. O yüzden onları işe yarayacakları yerde harca. Bir Patron bölümünün en kalın yerinden yukarı atılan bir **Ateş topu** bütün bir şeridi yakar ve duvarlardan seker. Kalabalığın ortasına düşen bir **Bomba** karışık renklerden bir halkayı temizler. Birkaç renk grubunun arasına konan bir **Gökkuşağı** hepsini patlatır. **Uzun nişan** 4 atış boyunca tam nişan çizgisini ve balonun düşeceği yeri gösterir; Orta ya da Zor'daki zorlu sektirme atış serileri için biçilmiş kaftandır.",
        },
        {
          type: "tip",
          text: "Bilgisayarda 1 ile 4 arası tuşlar güçlendiricileri yükler, böylece gözünü tahtadan ayırmak zorunda kalmazsın.",
        },
      ],
    },
    {
      heading: "7. Tavanın önünde ol",
      blocks: [
        {
          type: "p",
          text: "İleriki bölümlerde bütün tahta birkaç atışta bir sıra aşağı iner ve bir şey patlatanlar dahil **her atış sayılır**:",
        },
        {
          type: "table",
          head: ["Mod", "Renkler", "Tavan iner", "Nişan çizgisi"],
          rows: [
            ["Kolay", "3, 5'e kadar çıkar", "20. bölümden itibaren, başta her 14 atışta", "Tam uzunluk"],
            ["Orta", "4, 6'ya kadar çıkar", "8. bölümden itibaren, başta her 11 atışta", "Daha kısa"],
            ["Zor", "5, 6'ya kadar çıkar", "1. bölümden itibaren, başta her 9 atışta", "Kısa"],
          ],
          caption:
            "Bölümler ilerledikçe tavan biraz hızlanır, Patron bölümlerinde daha da hızlıdır.",
        },
        {
          type: "p",
          text: "Ortalamaya değil, **en alttaki** balonlarına dikkat et. Ortadan sarkan uzun bir dizi, tahtanın geri kalanından çok önce çizgiye ulaşır. Tavan inmek üzereyken, en iyi puan atışın olmasa bile bir atışı en aşağıda sarkanı temizlemeye harca.",
        },
      ],
    },
    {
      heading: "8. Daha çok yıldız: kombolar, cepler ve artan atışlar",
      blocks: [
        {
          type: "p",
          text: "Kazanmak bir yıldız verir; üstteki yıldız çubuğu ikinci ve üçüncü yıldızın puanlarını gösterir. Seni üç şey yukarı taşır. **Kombolar:** bir şey patlatan her ardışık atış puanını katlar (×1,25, ×1,5 ve iki kata kadar), yani boşa atıştan kaçın. **Cepler:** ortadan düşürülen salkımlar 500'lük cebe iner. **Artan atışlar:** kazandığında kalan her atış 150 getirir, bütün tahtayı temizlemek de 1.000 ekler.",
        },
      ],
    },
    {
      heading: "Sık yapılan hatalar",
      blocks: [
        {
          type: "ul",
          items: [
            "Salkımı tutan grup yerine **en kolay grubu patlatmak**.",
            "**Hedefi unutmak,** örneğin kaplumbağa bölümünde alttaki balonları patlatmak.",
            "**Her seferinde ortadan dümdüz atmak;** bu balonları ortada yığar ve çizgiye en hızlı onlar ulaşır.",
            "Elindekini atmadan önce **sıradaki balona bakmayı unutmak**.",
            "Yanında bir şey patlatmadan **buz ya da zincirli balona güvenmek**.",
          ],
        },
        {
          type: "p",
          text: "Sektirme atışları çalışmak için nişan çizgisinin balonun tam yapışacağı yeri gösterdiği Kolay'dan başla. Sonra çizginin kısaldığı ve sekmeyi kendin tahmin etmen gereken Orta ve Zor'a geç. Takılırsan **Öğret**'e dokun, Hops en iyi atışı göstersin. Bu tür bulmacaları seviyorsan sırada [Blok Oyunu taktikleri](/tr/rehberler/blok-oyunu-taktikleri/) var.",
        },
      ],
    },
  ],
  faq: [
    [
      "Balon Patlatma nasıl kazanılır?",
      "Atışların bitmeden ve hiçbir balon alttaki çizgiyi geçmeden bölümün hedefine ulaş. Büyük grupları tutan balonlara nişan al ki bütün salkımlar bir anda düşsün.",
    ],
    [
      "En iyi Balon Patlatma taktiği nedir?",
      "Salkımları asılı oldukları balonları patlatarak düşür, saklı boşluklara ulaşmak için duvardan sektir, elindeki renk uymuyorsa değiştir ve her zaman bölümün hedefine göre oyna.",
    ],
    [
      "Balon Patlatma'da atış nasıl sektirilir?",
      "Balonlar yerine yan duvara nişan al. Balon aynı açıyla seker ve böylece başka balonların arkasındaki boşluklara ulaşır. GameLake'in noktalı nişan çizgisi sekmeyi gösterir.",
    ],
    [
      "Düşen balonlar daha çok puan getirir mi?",
      "Evet. GameLake'te patlayan bir balon 50 puan getirirken düşen bir balon 80 puan artı düştüğü cebin puanını getirir: kenarlarda 100, ortada 500.",
    ],
    [
      "Kaplumbağaları nasıl kurtarırım?",
      "Onları tutan şeyi kes. Kaplumbağa balonu hiçbir renkle eşleşmez; onu tavana bağlayan balonları patlat, serbest kalıp düşsün.",
    ],
    [
      "Güçlendiriciyi ne zaman kullanmalıyım?",
      "Onsuz geçemeyeceğin bölümlerde, örneğin Patron bölümlerinde. Güçlendiriciler yalnızca oynayarak kazanılır, bu yüzden onları bir Ateş topunun ya da Bombanın tek seferde çok şey temizleyeceği yerlere sakla.",
    ],
    [
      "Renkleri ayırt etmeden Balon Patlatma oynanır mı?",
      "Evet. Her rengin kendi sembolü var, yani renk körleri balonları şekle göre eşleştirebilir.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
