import type { TranslatedArticle } from "../types";

/** One peak in the middle of a game: the 8♣ is already gone from the bottom row. */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "7s", "9s"]];

const article: TranslatedArticle = {
  source: "tripeaks-solitaire-strategy",
  slug: "tripeaks-solitaire-taktikleri",
  game: "tripeaks",
  title: "TriPeaks Solitaire Taktikleri: Daha Uzun Seriler İçin 7 İpucu",
  seoTitle: "TriPeaks Solitaire Taktikleri: 7 İpucu | GameLake",
  description:
    "TriPeaks'te daha çok kazan: önce kapalı kartları çevir, en uzun seriyi planla, üç tepeyi birlikte aç ve desteden kart çekmeden önce ileriye bak.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "TriPeaks'te en iyi taktik **önce kapalı kartları çevirmektir**: iki kart açık desteye uyuyorsa gizli bir kartı açığa çıkaranı oyna, çünkü her yeni kart devam etmenin yeni bir yoludur. Her hamleden önce **görebildiğin en uzun seriyi ara**, **üç tepeyi de** ilerlet ve **desteden kart çekmeden önce ileriye bak**; bir sonraki kart için köprü olacak kartları sakla. Puanlar da uzun serilerde ve destede artan kartlardadır.",
  sections: [
    {
      heading: "1. Önce kapalı kartları aç",
      blocks: [
        {
          type: "p",
          text: "TriPeaks'te yalnızca gördüğün kartlarla plan yapabilirsin ve 28 kartın 18'i kapalı başlar. **Bir kartı çeviren** hamle sana yeni bilgi ve devam etmek için yeni bir şans verir; hiçbir şeyi açmayan hamle ise yalnızca bir kart harcar. İki kart uyduğunda bir şeyi açığa çıkaran genellikle daha iyidir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PEAK,
            stock: 15,
            waste: "8d",
            labels: ["Deste", "Açık deste"],
            ring: ["7s"],
            warn: ["9s"],
          },
          alt: "Açık destede karo 8 olan bir TriPeaks tepesi. Alt sırada maça 7 açık yeşille, maça 9 turuncuyla çevrili. 7'nin üstündeki karo 6 soluk, hâlâ onun altında örtülü.",
          caption: "7♠ da 9♠ da 8♦ üstüne uyar. 7♠'yi oyna: üstündeki kartı açığa çıkarır (burada hemen ardından uyan 6♦). 9♠ henüz hiçbir şeyi açmaz.",
        },
        {
          type: "p",
          text: "Çizimde soluk kartlar örneği takip edebilmen için gösteriliyor; oyunda kapalıdırlar. 6♦, 7♠ gider gitmez çevrilir ve hemen onun üstüne uyar. 9♠'u oynasaydın seri orada biterdi.",
        },
      ],
    },
    {
      heading: "2. Görebildiğin en uzun seriyi bul",
      blocks: [
        {
          type: "p",
          text: "Serideki her kart bir öncekinden 10 puan fazla getirir; bu yüzden **10 kartlık tek seri 550 puan, 5 kartlık iki seri ise yalnızca 300 puan** eder. Oynamadan önce açık kartlar arasındaki bütün yolları izle: 7, 8, 9, 10, 8'de durmaktan iyidir ve bir seri, daha uzağa götürüyorsa (7, 8, 7, 6) yön değiştirebilir.",
        },
        {
          type: "tip",
          text: "Yol boyunca açacağın kartları da hesaba kat. Yeni açılmış bir kartın yanında biten seri çoğu zaman henüz bitmemiştir.",
        },
      ],
    },
    {
      heading: "3. Üç tepeyi birlikte ilerlet",
      blocks: [
        {
          type: "p",
          text: "Tepeleri tek tek temizlemek cazip gelir, ama boş bıraktığın bir tepe kapalı kartlarını sonuna kadar kilitli tutar ve tam ihtiyacın olan kartlar onlar olabilir. Hamlelerini **her** tepede kart açılacak şekilde dağıt. Dizilişte ne kadar çok açık kart olursa açık desteye gelen her yeni kart için o kadar çok seçeneğin olur.",
        },
      ],
    },
    {
      heading: "4. Köprü kartlarını sakla",
      blocks: [
        {
          type: "p",
          text: "Bazen bir kart şimdi uyar, ama desteden gelecek sonraki karta uyacak ya da sonra iki kart grubunu birleştirecek tek açık kart odur. Onu kısa bir serinin son kartı olarak oynamak israftır. Bir seri zaten bitmek üzereyse, bir sonraki kart çekişinden sonrası için hangi açık kartları elinde tutmak istediğini düşün.",
        },
        {
          type: "p",
          text: "**Öğret**'in bazen bir kartın uyduğunu ama onu şimdi oynamanın çıkmaza götürdüğünü söylemesi bundandır: önce kart çekmek onu sonraya saklar.",
        },
      ],
    },
    {
      heading: "5. Kart çekmeden önce ileriye bak",
      blocks: [
        {
          type: "p",
          text: "Kapalı deste yalnızca bir kez biter ve her çekiş serini bitirir. Desteye dokunmadan önce:",
        },
        {
          type: "ol",
          items: [
            "Üç tepedeki **bütün** serbest kartları kontrol et. En sağdaki bir kartı kaçırmak kolaydır.",
            "Neye ihtiyacın olduğunu düşün: hangi değerler, gördüğün kartlar arasında uzun bir seri başlatır?",
            "Her değerden dört kart olduğunu unutma. Üç vale zaten açık destedeyse, yalnız kalmış bir 10 ile bir kızı kurtarmak için sonuncusuna güvenme.",
            "Hiçbir şey işe yaramadığında kart çek. Kazandığında destede kalan her kart 25 puan eder, yani erken bitirmek kazandırır.",
          ],
        },
      ],
    },
    {
      heading: "6. Zor'da papazlara ve aslara dikkat et",
      blocks: [
        {
          type: "p",
          text: "Kolay'da, Orta'da ve Günlük'te papaz ile as komşudur; seriler kızdan papaza, asa ve 2'ye dönebilir. **Zor**'da komşu değildirler: asın üstüne yalnızca 2, papazın üstüne yalnızca kız gelir ve bu onları doğal çıkmazlar yapar. Çevrelerindeki kartları erken aç ve onları serinin ortasında değil sonunda oynamaya çalış.",
        },
      ],
    },
    {
      heading: "7. Geri al ve Öğret ile öğren",
      blocks: [
        {
          type: "p",
          text: "GameLake'teki her dağıtım bir çözücüyle kontrol edildi, yani her zaman kazanılabilir. Hamlen biterse **Geri al** ile son büyük seçime dön ve öbür kartı dene ya da **Bu dağıtımı tekrar oyna**'ya bas. **Öğret**, dağıtımı kazanılabilir tutan bir hamleyi gösterir ve kapalı kartları ele vermeden nedenini söyler. Onunla birkaç dağıtım oyna, aynı kalıpları kendin görmeye başlarsın.",
        },
        {
          type: "p",
          text: "Oyunda yeni misin? [TriPeaks Solitaire nasıl oynanır](/tr/rehberler/tripeaks-solitaire-nasil-oynanir/) rehberiyle başla. Aynı planlama [Golf Solitaire](/tr/rehberler/golf-solitaire-taktikleri/) ve [Piramit Solitaire](/tr/rehberler/piramit-solitaire-taktikleri/) oyunlarında da işe yarar; [Solitaire'i kazanma ipuçlarımız](/tr/rehberler/solitaire-nasil-kazanilir/) ise klasik oyunu anlatır. Sonra [TriPeaks Solitaire oyna](/tr/oyunlar/tripeaks-solitaire/).",
        },
      ],
    },
  ],
  faq: [
    [
      "TriPeaks için en iyi taktik nedir?",
      "Önce kapalı kartları aç, oynamadan önce en uzun seriyi ara, üç tepeyi birlikte ilerlet ve desteden kart çekmeden önce bütün açık kartları kontrol et.",
    ],
    [
      "İki kart uyuyorsa hangisini oynamalıyım?",
      "Genellikle kapalı bir kartı çevireni. İkisi de çevirmiyorsa, görebildiğin en uzun seriyi başlatanı oyna ve öbürünü sonrası için köprü olarak sakla.",
    ],
    [
      "TriPeaks'te yüksek skor nasıl yapılır?",
      "Uzun seriler yap: serideki her kart bir öncekinden 10 fazla getirir, yani 10 kartlık bir seri 550 eder. Bonuslar için zirveleri temizle, destede kart artırarak kazan (her biri 25) ve daha zor bir seviyede hızlı bitir.",
    ],
    [
      "Desteden erken kart çekmek mantıklı mı?",
      "Yalnızca işe yarar hiçbir şey uymadığında. Her çekiş serini bitirir ve ihtiyaç duymadığın her deste kartı kazandığında puan getirir.",
    ],
    [
      "TriPeaks şans mı, beceri mi?",
      "İkisi de. Kapalı kartlar ve destenin sırası şanstır, ama hangi kartı oynadığın ve ne zaman kart çektiğin beceridir. GameLake'teki her dağıtım doğru hamlelerle kazanılabilir.",
    ],
  ],
  related: ["how-to-play-tripeaks-solitaire", "golf-solitaire-strategy", "pyramid-solitaire-strategy", "how-to-win-solitaire"],
};

export default article;
