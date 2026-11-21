import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-examples",
  slug: "kelime-merdiveni-ornekleri",
  game: "wordladder",
  title: "Kelime merdiveni örnekleri: 14 cevaplı bulmaca",
  seoTitle: "Kelime Merdiveni Örnekleri: 14 Cevaplı Bulmaca | GameLake",
  description:
    "Üç seviyede 14 cevaplı kelime merdiveni: çocuklar için 3 harfli, ayrıca 4 ve 5 harfli merdivenler. Yazdırılabilir, tüm cevaplar kontrol edilmiş.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "İşte üç seviyede **14 cevaplı kelime merdiveni**: çocuklar ve yeni başlayanlar için 3 harfli merdivenler, 4 harfli merdivenler ve daha zor 5 harfli merdivenler. Her birinde başlangıç kelimesinden hedefe gitmek için her seferinde bir harf değiştir ve her adımda gerçek bir kelime kur. Gösterilen adım sayısı mümkün olan en azdır ve **cevaplar sayfanın sonunda**.",
  sections: [
    {
      heading: "Bu bulmacalar nasıl çözülür",
      blocks: [
        {
          type: "p",
          text: "Her bulmaca sana bir **başlangıç kelimesi**, bir **hedef kelime** ve en kısa cevabın adım sayısını verir. Her adımda tam olarak bir harf değiştir, diğer harfleri yerinde bırak ve yazdığın her kelimenin gerçek olduğundan emin ol. Ç, Ğ, I, İ, Ö, Ş ve Ü ayrı harf sayılır. İşte aşağıdaki bulmacalardan biri olmayan çözülmüş bir örnek:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["KUM", "KUŞ", "TUŞ", "TAŞ"],
            focus: ["1,2", "2,0", "3,1"],
            found: [["0,0", "0,2"], ["3,0", "3,2"]],
          },
          alt: "Yukarıdan aşağıya okunan 3 harfli bir merdiven: KUM, KUŞ, TUŞ, TAŞ. KUM ve TAŞ vurgulanmış, her satırda değişen harf altın rengi bir halkayla gösterilmiş.",
          caption: "KUM'dan TAŞ'a üç adımda: önce M'yi, sonra K'yi, sonra U'yu değiştir.",
        },
        {
          type: "tip",
          text: "Başlamadan önce iki kelimeyi harf harf karşılaştır. Üç harf farklıysa en az üç adım gerekir. Bulmaca daha fazlasını istiyorsa, bir harfin iki kez değişmesi gerekecek demektir.",
        },
      ],
    },
    {
      heading: "1. seviye: 3 harfli merdivenler (çocuklar için ideal)",
      blocks: [
        {
          type: "p",
          text: "Kısa ve günlük kelimeler, bu merdivenleri çocuklar ve yeni başlayanlar için iyi bir başlangıç yapar. Her yeni kelimeyi sesli söyle: gerçek olup olmadığını duymak işe yarar.",
        },
        {
          type: "table",
          head: ["No.", "Başlangıç", "Hedef", "Adım"],
          rows: [
            ["1", "KIŞ", "YAZ", "3"],
            ["2", "ÇAY", "SÜT", "3"],
            ["3", "GÖZ", "KAŞ", "3"],
            ["4", "TUZ", "YAĞ", "4"],
            ["5", "MAL", "GÖR", "4"],
          ],
          caption: "1. seviye: her adımda bir harf değiştir. Cevaplar sonda.",
        },
      ],
    },
    {
      heading: "2. seviye: 4 harfli merdivenler",
      blocks: [
        {
          type: "p",
          text: "Dört harfle seçebileceğin kelime çoğalır, ama kaybolmanın yolları da çoğalır. Ünlü değişimine dikkat et: bulması en uzun süren adım genelde odur.",
        },
        {
          type: "table",
          head: ["No.", "Başlangıç", "Hedef", "Adım"],
          rows: [
            ["6", "KUZU", "KURT", "2"],
            ["7", "SARI", "MAVİ", "4"],
            ["8", "OLAN", "AĞIR", "4"],
            ["9", "İLAÇ", "OTUR", "5"],
            ["10", "KURU", "SAYI", "5"],
          ],
          caption: "2. seviye: dört harfli kelimeler. Bazıları, bir harfin iki kez değiştiği bir sapma ister.",
        },
      ],
    },
    {
      heading: "3. seviye: 5 harfli merdivenler",
      blocks: [
        {
          type: "p",
          text: "Beş harfli kelimelerin komşusu çok daha azdır; bu yüzden bu merdivenler daha uzundur ve birkaç adım ilerisini planlaman gerekir. Hedeften geriye doğru çalışmak burada çok işe yarar.",
        },
        {
          type: "table",
          head: ["No.", "Başlangıç", "Hedef", "Adım"],
          rows: [
            ["11", "YATAK", "MESAJ", "5"],
            ["12", "TAKİP", "DAHİL", "5"],
            ["13", "BİBER", "TÖREN", "5"],
            ["14", "GÖRÜŞ", "LİDER", "6"],
          ],
          caption: "3. seviye: beş harfli kelimeler. Sonuncusu seviyenin en uzunu.",
        },
      ],
    },
    {
      heading: "Yazdırılabilir çalışma kâğıdı olarak kullanmak",
      blocks: [
        {
          type: "ul",
          items: [
            "Bu sayfayı yazdır ya da her başlangıç ve hedef kelimeyi, aralarına her adım için boş bir satır bırakarak kâğıda geçir.",
            "Dağıtmadan önce sayfayı katla ya da alt kısmı kapat: cevapların hepsi son bölümde.",
            "Küçük çocuklarla 1. seviyede kal ve kelimeleri resimli bir sözlükten kontrol etmelerine izin ver.",
            "Sınıfta merdivenler, yazım ve ünlü seslerini çalışmanın sessiz bir yoludur. Bir turu süreyle oynamayı ya da çiftlerin aynı merdivende yarışmasını dene.",
            "Kurallara uyan ve aynı adım sayısını kullanan her cevap, bizimki kadar doğrudur.",
          ],
        },
      ],
    },
    {
      heading: "Cevaplar",
      blocks: [
        {
          type: "p",
          text: "Aşağıdaki her cevap, GameLake'in kelime listeleriyle kontrol edilmiş en kısa merdivendir. Bazı bulmacaların aynı uzunlukta birden fazla cevabı var; seninki farklı olup yine de doğru olabilir.",
        },
        {
          type: "h3",
          text: "1. seviye cevapları",
        },
        {
          type: "table",
          head: ["No.", "Cevap"],
          rows: [
            ["1", "KIŞ → KIZ → KAZ → YAZ"],
            ["2", "ÇAY → SAY → SAT → SÜT"],
            ["3", "GÖZ → GAZ → KAZ → KAŞ"],
            ["4", "TUZ → TUT → TAT → YAT → YAĞ"],
            ["5", "MAL → KAL → KAR → KÖR → GÖR"],
          ],
        },
        {
          type: "h3",
          text: "2. seviye cevapları",
        },
        {
          type: "table",
          head: ["No.", "Cevap"],
          rows: [
            ["6", "KUZU → KURU → KURT"],
            ["7", "SARI → SALI → MALI → MALİ → MAVİ"],
            ["8", "OLAN → ALAN → ALIN → ALIR → AĞIR"],
            ["9", "İLAÇ → İLAN → OLAN → OLUN → OLUR → OTUR"],
            ["10", "KURU → KURT → KART → KARI → SARI → SAYI"],
          ],
        },
        {
          type: "h3",
          text: "3. seviye cevapları",
        },
        {
          type: "table",
          head: ["No.", "Cevap"],
          rows: [
            ["11", "YATAK → YASAK → YASAL → MASAL → MASAJ → MESAJ"],
            ["12", "TAKİP → RAKİP → RAHİP → SAHİP → SAHİL → DAHİL"],
            ["13", "BİBER → BİRER → GİRER → GİREN → GÖREN → TÖREN"],
            ["14", "GÖRÜŞ → GÖRÜN → GÖREN → GİREN → GİDEN → GİDER → LİDER"],
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["KIŞ", "KIZ", "KAZ", "YAZ"],
                focus: ["1,2", "2,1", "3,0"],
                found: [["0,0", "0,2"], ["3,0", "3,2"]],
              },
              alt: "1. cevap merdiven olarak: KIŞ, KIZ, KAZ, YAZ; her satırda değişen harf halkalı.",
              caption: "1. cevap: her harf bir kez değişir.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["OLAN", "ALAN", "ALIN", "ALIR", "AĞIR"],
                focus: ["1,0", "2,2", "3,3", "4,1"],
                found: [["0,0", "0,3"], ["4,0", "4,3"]],
              },
              alt: "8. cevap merdiven olarak: OLAN, ALAN, ALIN, ALIR, AĞIR; her satırda değişen harf halkalı.",
              caption: "8. cevap: dört harfin her biri bir kez değişir.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["TAKİP", "RAKİP", "RAHİP", "SAHİP", "SAHİL", "DAHİL"],
                focus: ["1,0", "2,2", "3,0", "4,4", "5,0"],
                found: [["0,0", "0,4"], ["5,0", "5,4"]],
              },
              alt: "12. cevap merdiven olarak: TAKİP, RAKİP, RAHİP, SAHİP, SAHİL, DAHİL; her satırda değişen harf halkalı. İlk harf üç kez halkalı.",
              caption: "12. cevap: ilk harf sırayla T, R, S ve D olur.",
            },
          ],
        },
      ],
    },
    {
      heading: "Kendi kelime merdivenini yap",
      blocks: [
        {
          type: "ol",
          items: [
            "Aynı uzunlukta, birbirine yakışan iki kelime seç: zıtlar (KIŞ, YAZ), ikililer (ÇAY, SÜT) ya da bir tema (KUZU, KURT).",
            "Her adımı bir öncekinin altına yazarak ikisini bağlamaya çalış.",
            "Bir merdiven bulunca daha kısasını ara. Bulabildiğin en kısası senin par'ındır.",
            "Bir arkadaşınla değiş tokuş et ve kimin daha az adımda çıktığına bakın.",
          ],
        },
        {
          type: "p",
          text: "Her kelime çifti birbirine bağlanamaz, bazıları da şaşırtıcı derecede uzun sapmalar ister. Bitmeyen ve her zaman çözülebilen merdivenler için [GameLake'te Kelime Merdiveni](/tr/oyunlar/kelime-merdiveni/) oyna: Kolay, Orta ve Zor seviyeleri ve her gün yeni bir Günlük merdiveni var. Oyunda yeni misin? [Kelime merdiveni nasıl oynanır](/tr/rehberler/kelime-merdiveni-nasil-oynanir/) ile başla, sonra [kelime merdiveni ipuçlarına](/tr/rehberler/kelime-merdiveni-ipuclari/) göz at. Bu tür bulmacaları seviyorsan sırada [karışık harflerden kelime bulma](/tr/rehberler/karisik-harflerden-kelime-bulma/) var.",
        },
      ],
    },
  ],
  faq: [
    [
      "Kelime merdivenine bir örnek nedir?",
      "KIŞ'tan YAZ'a: KIŞ, KIZ, KAZ, YAZ. Her adım bir harf değiştirir ve gerçek bir kelime kurar; merdiven hedef kelimede biter.",
    ],
    [
      "Bir kelime merdiveninin birden fazla cevabı olabilir mi?",
      "Evet. Birçok bulmacanın aynı uzunlukta birkaç cevabı vardır. Kurallara uyan ve aynı adım sayısını kullanan her merdiven doğrudur.",
    ],
    [
      "Çocuklar için hangi kelime merdivenleri uygundur?",
      "Tanıdık kelimelerle 3 harfli merdivenler, örneğin KIŞ'tan YAZ'a ya da ÇAY'dan SÜT'e. Bu sayfadaki 1. seviye merdivenleri, çocukların zaten bildiği kelimelerle üç ya da dört adımda çözülür.",
    ],
    [
      "Bir kelime merdiveni cevabı nasıl kontrol edilir?",
      "Her kelimenin gerçek olduğuna, her birinin üstündekinden tam olarak bir harfle ayrıldığına ve harflerin yerinde kaldığına bak.",
    ],
    [
      "Kelime merdivenini çevrim içi nerede oynayabilirim?",
      "GameLake'in Kelime Merdiveni tarayıcında ücretsiz; üç seviyesi, bir Günlük merdiveni ve arkadaşlarla yarışları var.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-tips", "how-to-unscramble-words", "word-search-for-kids"],
};

export default article;
