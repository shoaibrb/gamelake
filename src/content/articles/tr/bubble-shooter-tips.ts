import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "balon-patlatma-taktikleri",
  game: "bubbleshooter",
  title: "Balon Patlatma Taktikleri: Her Bölüm Nasıl Geçilir?",
  seoTitle: "Balon Patlatma Taktikleri: Her Bölümü Geç | GameLake",
  description:
    "Balon Patlatma bölümlerini daha az atışla temizle: sarkan grupları düşür, duvardan sektir, balon değiştir ve inen tavanın bir adım önünde kal.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bir Balon Patlatma (Bubble Shooter) bölümünü temizlemek için **büyük grupları tutan balonları hedefle**: onları patlattığında altında asılı olan her şey bir anda düşer ve iki kat puan getirir. Düz atışla vuramadığın boşluklara ulaşmak için **duvardan sektir**, mevcut renk uymuyorsa sıradaki balonla **değiştir** ve ortadaki balonların aşağı sarkmasına izin verme, çünkü **tavan birkaç atışta bir sıra iner**.",
  sections: [
    {
      heading: "Bir bölüm nasıl işler",
      blocks: [
        {
          type: "p",
          text: "Alttaki fırlatıcıyla nişan alır ve her seferinde bir balon atarsın. Balon, başka bir balona ya da tavana değdiği yere yapışır. **Aynı renkten üç ya da daha fazla** balondan oluşan bir gruba katılırsa bütün grup patlar. Ardından artık tavana bağlı olmayan balonlar da düşer. Kazanmak için bütün balonları patlat; bir balon alttaki kesikli çizginin altına inerse oyun biter.",
        },
        {
          type: "p",
          text: "GameLake'te her rengin kendi sembolü de vardır (kalp, yıldız, yaprak, damla, ay ve çiçek), yani renge olduğu kadar şekle göre de eşleştirebilirsin.",
        },
      ],
    },
    {
      heading: "1. Sadece patlatma, grupları düşür",
      blocks: [
        {
          type: "p",
          text: "Üç balonu patlatmak üç balon götürür. Bütün bir salkımın **asılı olduğu** üç balonu patlatmak on beş balon götürebilir. Her atıştan önce, tepeye yakın, altındaki her şeyin ona bağlı olduğu tek renkli küçük gruplara bak. Aşağıda aynı renkten daha büyük bir grubu vurmak daha kolay olsa bile en iyi hedeflerin bunlardır.",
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
          alt: "Bir Balon Patlatma alanı. Mavi bir balon, tavandaki iki mavi balonun yanına dümdüz yukarı atılıyor. Sağda, bu iki maviden başka renklerde on balonluk bir salkım sarkıyor.",
          caption:
            "Maviyi tavandaki iki mavinin yanına dümdüz yukarı at. Üçü patlar (açık yeşil) ve onlara asılı on balonun hepsi (turuncu) düşer.",
        },
        {
          type: "p",
          text: "Üstelik daha çok puan getirir. GameLake'te patlayan her balon 10, düşen her balon 20 puan eder ve tek atışta altı ya da daha fazla balon düşürmek her biri için 10 puan bonus ekler. Yukarıdaki atış, zorluk çarpanından önce 330 puan eder; başka bir yerde üç dağınık balonu patlatmak ise 30 puan.",
        },
      ],
    },
    {
      heading: "2. Duvardan sektir",
      blocks: [
        {
          type: "p",
          text: "Yan duvarlar en iyi dostundur. Duvardan seken bir balon açılı gelir, böylece başka balonların arkasına ya da bir çıkıntının altına gizlenmiş boşluklara ulaşabilir. GameLake'in nişan çizgisi sekmeyi gösterir: hizala, noktalı çizginin nerede bittiğine bak ve at.",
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
          alt: "Pembe bir balon sol duvardan sekip sol taraftaki iki pembe balonun altındaki küçük bir boşluğa uçuyor. O boşluğa düz bir atış, ortada asılı balonlara çarpardı.",
          caption:
            "İki pembenin altındaki boşluk ortadaki balonların arkasında gizli. Sol duvardan seken pembe içeri süzülür ve üçü patlar.",
        },
        {
          type: "tip",
          text: "Hedefin duvara ne kadar yakınsa sekmenin duvarda o kadar yukarıda olması gerekir. Daha içerideki bir hedef için daha aşağıdan sektir.",
        },
      ],
    },
    {
      heading: "3. Değiştir'i kullan ve iki balon ilerisini planla",
      blocks: [
        {
          type: "p",
          text: "Sıradaki balonu her zaman fırlatıcının yanında görebilirsin. Önce onu atmak için fırlatıcıya dokun (ya da Değiştir'e bas). Atmadan önce ikisine de bak: mevcut rengin gidecek iyi bir yeri yoksa ama sıradakinin varsa değiştir. İkisi de uyuyorsa diğerini hazırlayanı oyna; örneğin şimdi bir mavi yerleştir ki sıradaki mavi bir grubu patlatsın.",
        },
      ],
    },
    {
      heading: "4. Uymayan balonları zarar vermeyecekleri yere park et",
      blocks: [
        {
          type: "p",
          text: "Bazen iki balon da uymaz. Onu alanın ortasına atma; orada sonraki atışları engelleyen ve daha aşağı sarkan başıboş bir renk ekler. Onu, ileride patlayacak bir ikili oluşturacağı aynı renkten balonların yanına ya da ana yolların dışında, kenarlara yasla.",
        },
      ],
    },
    {
      heading: "5. Tavanın bir adım önünde kal",
      blocks: [
        {
          type: "p",
          text: "Birkaç atışta bir bütün alan bir sıra aşağı iner. Fırlatıcının altındaki noktalar, bir sonraki inişe kadar kalan atışları geri sayar. GameLake'te bir şey patlatanlar dahil **her atış sayılır**, yani iniş eninde sonunda mutlaka gelir:",
        },
        {
          type: "table",
          head: [
            "Mod",
            "Renk",
            "Tavan iner",
            "Nişan çizgisi",
            "Puan",
          ],
          rows: [
            ["Kolay", "4", "10 atışta bir", "Tam uzunluk", "×1"],
            ["Orta", "5", "7 atışta bir", "Daha kısa", "×2"],
            ["Zor", "6", "6 atışta bir", "Kısa", "×3"],
            ["Günlük", "5", "7 atışta bir", "Daha kısa", "×2"],
          ],
          caption:
            "Modlar nasıl farklılaşıyor. Daha az renk, aynı renkten daha büyük gruplar demek.",
        },
        {
          type: "p",
          text: "Ortalamaya değil, **en alttaki** balonlarına dikkat et. Ortadan aşağı sarkan uzun bir zincir, alanın geri kalanından çok önce çizgiye ulaşır. Geri sayım azaldığında, en iyi puan atışın olmasa bile en aşağı sarkanı düşürmek için bir atış harca.",
        },
      ],
    },
    {
      heading: "6. Renkleri bitir",
      blocks: [
        {
          type: "p",
          text: "Fırlatıcı yalnızca tahtada hâlâ bulunan renkleri yükler. Bir rengin son balonunu temizlediğinde o renk artık gelmez, böylece her atışın bir şeyle eşleşme ihtimali artar. Bölümün sonlarına doğru yalnızca birkaç balonu kalan renklerin peşine düş: onları temizlemek bölümün geri kalanını kolaylaştırır.",
        },
      ],
    },
    {
      heading: "7. Daha az atış, daha çok yıldız",
      blocks: [
        {
          type: "p",
          text: "Tahtayı temizlediğinde 500 puanlık bir bonus (modun çarpanıyla) ve üç yıldıza kadar alırsın. Yıldızlar, başladığın balon sayısına göre kaç atış kullandığına bağlıdır; yani üçüncü yıldızı kazandıran büyük grup düşürmeleridir. Alana yalnızca balon ekleyen atışlar sana iki kez mal olur: bir kez yıldızda, bir kez de tavan süresinde.",
        },
      ],
    },
    {
      heading: "Sık yapılan hatalar",
      blocks: [
        {
          type: "ul",
          items: [
            "Bir salkımı tutan grup yerine **en kolay grubu patlatmak**.",
            "**Her seferinde dümdüz ortadan atmak;** bu, balonları ortada yığar ve onları en hızlı şekilde çizgiye indirir.",
            "Mevcut balonu atmadan önce **sıradaki balona bakmayı unutmak**.",
            "**Geri sayımı görmezden gelip** tavan inişinin aşağı sarkan bir zinciri çizginin ötesine itmesine izin vermek.",
          ],
        },
        {
          type: "p",
          text: "Sektirme atışlarını çalışmak için, nişan çizgisinin balonun tam olarak nereye yapışacağını gösterdiği Kolay ile başla. Sonra çizginin kısaldığı ve sekmeyi kendin tahmin etmen gereken Orta ve Zor'a geç. Bu tür bulmacaları seviyorsan sırada [Blok Oyunu taktikleri](/tr/rehberler/blok-oyunu-taktikleri/) var.",
        },
      ],
    },
  ],
  faq: [
    [
      "Balon Patlatma oyunu nasıl kazanılır?",
      "Hiçbir balon alttaki çizgiyi geçmeden tahtadaki bütün balonları patlat. Büyük grupları tutan balonları hedefle ki bütün salkımlar bir anda düşsün.",
    ],
    [
      "En iyi Balon Patlatma stratejisi nedir?",
      "Asılı oldukları balonları patlatarak salkımları düşür, gizli boşluklara ulaşmak için duvardan sektir, mevcut renk uymuyorsa değiştir ve en alttaki balonları çizgiden uzak tut.",
    ],
    [
      "Balon Patlatma'da duvardan nasıl sektirilir?",
      "Balonlar yerine yan duvara nişan al. Balon aynı açıyla seker, bu da başka balonların arkasındaki boşluklara ulaşmasını sağlar. GameLake'in noktalı nişan çizgisi sekmeyi gösterir.",
    ],
    [
      "Düşen balonlar daha çok puan getirir mi?",
      "Evet. GameLake'te düşen bir balon 20 puan eder, patlayan bir balonun iki katı; tek atışta altı ya da daha fazla balon düşürmek balon başına 10 puan bonus ekler.",
    ],
    [
      "Tavan ne zaman iner?",
      "Kolay'da 10 atışta, Orta ve Günlük'te 7 atışta, Zor'da 6 atışta bir. Fırlatıcının altındaki noktalar kaç atış kaldığını gösterir.",
    ],
    [
      "Balon Patlatma renklere bakmadan oynanabilir mi?",
      "Evet. Her rengin kendi sembolü var, bu yüzden renk körü oyuncular balonları şekline göre eşleştirebilir.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
