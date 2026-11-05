import type { TranslatedArticle } from "../types";

/** One of the three peaks: its top card, then 2, 3 and 4 cards (the last row is part of the bottom row of ten). */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "8c", "7s", "3d"]];
const AFTER = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "", "3d"]];

const article: TranslatedArticle = {
  source: "how-to-play-tripeaks-solitaire",
  slug: "tripeaks-solitaire-nasil-oynanir",
  game: "tripeaks",
  title: "TriPeaks Solitaire Nasıl Oynanır? Kurallar ve Puanlama",
  seoTitle: "TriPeaks Solitaire Nasıl Oynanır? Kurallar | GameLake",
  description:
    "TriPeaks Solitaire kuralları: üç tepe, kapalı kartlar, bir büyük ya da bir küçük kart, papaz ve as, kapalı deste ve serilerin nasıl puan getirdiği.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "TriPeaks Solitaire'de **28 kart iç içe geçmiş üç tepe oluşturur** ve hepsini tek bir açık desteye atarak temizlersin. Üstünde kart olmayan her açık kart, açık destenin üstündeki karttan **bir büyük ya da bir küçükse**, türü ne olursa olsun oraya gidebilir. Kartlar üstleri açılır açılmaz çevrilir; hiçbir şey uymazsa kapalı desteden kart açarsın. **Kazanmak için üç tepeyi de temizle**; en çok puanı uzun seriler getirir.",
  sections: [
    {
      heading: "Diziliş",
      blocks: [
        {
          type: "p",
          text: "TriPeaks, 52 kartlık tek bir desteyle oynanır. **28 kartlık diziliş** dört sıradan oluşur: **üç zirve kartı**, sonra **6** kart, sonra **9** kart (hepsi kapalı) ve en sonda açık duran **10 kartlık alt sıra**. Her kartın yarısını altındaki iki kart örter; diziliş yan yana duran ve alt sırayı paylaşan üç dağa benzer.",
        },
        {
          type: "p",
          text: "Kalan **24 kart** kapalı destedir. İlk kartı açılarak **açık deste** başlatılır ve çekilecek 23 kart kalır.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", labels: ["Deste", "Açık deste"] },
          alt: "Bir TriPeaks dizilişinin tek tepesi: en üstte bir papaz, sonra iki, üç ve dört kart; örtülü kartlar soluk. Altında kapalı deste ve açık destede sinek 9.",
          caption: "Üç tepeden biri. Yalnızca alt sıra açık başlar; soluk kartlar oyunda, üstleri açılana kadar kapalı durur.",
        },
      ],
    },
    {
      heading: "Açık desteye kart oynamak",
      blocks: [
        {
          type: "p",
          text: "Bir kart **açık ve serbestse**, yani üstünde hiçbir kart yoksa oynanabilir. Açık destenin üstündeki karttan **tam bir değer büyük ya da küçükse** oraya gider: 8, 7'nin ya da 9'un üstüne gider. Kart türü ve renk önemli değildir. Karta dokun ya da onu açık desteye sürükle; **Kolay**'da uyan kartlar parlar.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", ring: ["8c", "9c"], maxWidth: 300 },
              alt: "Açık destede sinek 9 olan tepe. Alt sıradaki sinek 8 ile sinek 9 açık yeşille çevrili.",
              caption: "8♣, 9♣ üstüne uyar.",
            },
            {
              diagram: { kind: "pyramid", rows: AFTER, stock: 23, waste: "7s", ring: ["6d", "7s"], maxWidth: 300 },
              alt: "Sinek 8 ve maça 7 oynandıktan sonra aynı tepe. Alt sıradaki iki yer boş; üstlerindeki karo 6 serbest kaldı ve açık yeşille çevrili, artık açık destede olan maça 7 de öyle.",
              caption: "Sonra 7♠, 8♣ üstüne. 6♦ serbest kalır, açılır ve o da uyar.",
            },
          ],
        },
        {
          type: "p",
          text: "Kapalı bir kart, **üstündeki iki kart gider gitmez çevrilir**. O zamana kadar onu göremezsin; yani her yeni kart, serini sürdürebilecek bir sürprizdir.",
        },
      ],
    },
    {
      heading: "Papaz ve as",
      blocks: [
        {
          type: "table",
          head: ["Seviye", "Papaz ile as", "Örnek"],
          rows: [
            ["Kolay", "Komşu (Q–K–A–2)", "Papaz, asın ya da kızın üstüne gider"],
            ["Orta ve Günlük", "Komşu (Q–K–A–2)", "As, papazın ya da 2'nin üstüne gider"],
            ["Zor", "Komşu değil", "Papaz yalnızca kızın, as yalnızca 2'nin üstüne gider"],
          ],
          caption: "Çoğu TriPeaks oyununda değerler başa döner. Zor bu kural olmadan oynanır.",
        },
      ],
    },
    {
      heading: "Kapalı deste",
      blocks: [
        {
          type: "p",
          text: "Hiçbir şey uymuyorsa kapalı desteye dokun: en üstteki kart açılıp açık desteye geçer ve üstüne oynayacağın kart olur. Destenin üstündeki rozet kaç kart kaldığını gösterir. Kapalı deste **yalnızca bir kez** biter. Kart çekmek o anki serini de bitirir, o yüzden önce mantıklı olan her şeyi oyna.",
        },
      ],
    },
    {
      heading: "Puanlama nasıl işler?",
      blocks: [
        {
          type: "p",
          text: "Tepelerden oynadığın her kart **serini** uzatır. Serinin ilk kartı **10**, ikincisi **20**, üçüncüsü **30** puan getirir ve böyle devam eder; yani uzun seriler kısa serilerden çok daha değerlidir. Desteden kart çekmek yeni bir seri başlatır. Masanın üstündeki **Seri** sayacı o anki serinin uzunluğunu gösterir.",
        },
        {
          type: "table",
          head: ["Seri uzunluğu", "Serinin puanı"],
          rows: [
            ["1 kart", "10"],
            ["3 kart", "60"],
            ["5 kart", "150"],
            ["10 kart", "550"],
          ],
          caption: "10 kartlık tek seri 550 puan getirir; 5 kartlık iki seri ise yalnızca 300.",
        },
        {
          type: "ul",
          items: [
            "**Zirveler**: her biri +150, oyunu kazandıran son zirve **+500**.",
            "**Artan deste kartları**: kazandığında destede kalan her kart için +25.",
            "**Hız**: Kolay'da 4, Orta'da ve Günlük'te 6, Zor'da 8 dakika içinde kazanırsan süre bonusu.",
            "**Seviye**: toplam Orta'da ve Günlük'te iki, Zor'da üç katına çıkar.",
          ],
        },
        {
          type: "p",
          text: "Yıldızlar desteye bağlıdır: 3 ya da daha fazla kart artırarak kazanırsan iki, 8 ya da daha fazlasıyla üç yıldız alırsın. Bitiş kartı **En iyi seri**'ni de gösterir.",
        },
      ],
    },
    {
      heading: "Kazanmak, kaybetmek ve Geri al",
      blocks: [
        {
          type: "p",
          text: "**Üç tepe de temizlendiğinde**, yani 28 kartın hepsi gittiğinde kazanırsın. Kapalı deste boşsa ve serbest kartlardan hiçbiri uymuyorsa hamlen kalmamıştır. Her rastgele TriPeaks dağıtımı temizlenemez, ama GameLake'teki her dağıtım seviyesinin kurallarıyla **bir çözücü tarafından kontrol edildi**, yani her zaman kazanılabilir. **Geri al** hamleleri (puanı ve seriyi de) geri alır; **Bu dağıtımı tekrar oyna** aynı dağıtımı baştan başlatır.",
        },
      ],
    },
    {
      heading: "Seviyeler, Günlük ve Öğret",
      blocks: [
        {
          type: "table",
          head: ["Mod", "Papaz ile as", "Dağıtımlar"],
          rows: [
            ["Kolay", "Komşu", "En rahat dağıtımlar; uyan kartlar parlar"],
            ["Orta", "Komşu", "Daha zor dağıtımlar"],
            ["Zor", "Komşu değil", "Sıradan bir oyuncunun nadiren temizlediği dağıtımlar"],
            ["Günlük", "Komşu", "Tek dağıtım, her gün herkes için aynı"],
          ],
        },
        {
          type: "p",
          text: "Takıldın mı? **Öğret**'e bas. Hops çözücüye dağıtımı kazanılabilir tutan bir hamleyi sorar, onu vurgular ve nedenini tek satırda söyler; örneğin kapalı bir kartı çevirdiğini ya da uzun bir seri başlattığını. Kapalı bir kartı asla ele vermez. Tepeler artık temizlenemiyorsa birkaç hamle geri almanı söyler.",
        },
      ],
    },
    {
      heading: "Adım adım ilk oyun",
      blocks: [
        {
          type: "ol",
          items: [
            "Açık destenin üstündeki karta bak ve ondan bir büyük ya da bir küçük olan bütün açık kartları bul.",
            "Kapalı bir kartı **çeviren** kartlara öncelik ver.",
            "Seriyi olabildiğince uzun sürdür; her kart bir öncekinden fazla puan getirir.",
            "Hiçbir şey uymazsa desteden bir kart çek ve yeni bir seri başlat.",
            "Üç zirve kartı da gidene kadar devam et.",
          ],
        },
        {
          type: "p",
          text: "Taktikler için [TriPeaks Solitaire taktikleri](/tr/rehberler/tripeaks-solitaire-taktikleri/) rehberini oku. [Golf Solitaire](/tr/rehberler/golf-solitaire-nasil-oynanir/) aynı bir büyük bir küçük kuralını dokuz delikli bir turda kullanır; [Spider Solitaire](/tr/rehberler/spider-solitaire-nasil-oynanir/) ve [Piramit Solitaire](/tr/rehberler/piramit-solitaire-nasil-oynanir/) de iyi sonraki adımlardır. Ya da hemen [TriPeaks Solitaire oyna](/tr/oyunlar/tripeaks-solitaire/).",
        },
      ],
    },
  ],
  faq: [
    [
      "TriPeaks Solitaire nasıl oynanır?",
      "Üstünde kart olmayan her açık kartı, açık destenin üstündeki karttan bir büyük ya da bir küçükse, türü ne olursa olsun açık desteye at. Kartlar üstleri açılınca çevrilir. Hiçbir şey uymazsa desteden kart çek. Kazanmak için üç tepeyi de temizle.",
    ],
    [
      "TriPeaks'in her sırasında kaç kart var?",
      "Üç zirve kartı, sonra 6, sonra 9 ve 10 kartlık bir alt sıra: toplam 28 kart. Yalnızca alt sıra açık başlar. Kalan 24 kart kapalı destedir.",
    ],
    [
      "TriPeaks'te papaz asın üstüne gider mi?",
      "Kolay'da, Orta'da ve Günlük'te evet: papaz ile as komşudur, yani papaz asın ya da kızın üstüne gider. Zor'da değerler başa dönmez.",
    ],
    [
      "TriPeaks'te puanlama nasıl işler?",
      "Serideki her kart bir öncekinden 10 fazla getirir (10, 20, 30…) ve desteden kart çekmek yeni bir seri başlatır. Zirveler 150 (sonuncusu 500), artan her deste kartı 25 puan ekler; hızlı kazanmak da süre bonusu verir.",
    ],
    [
      "TriPeaks'i kim icat etti?",
      "TriPeaks'i 1989'da Robert Hogue yarattı. Daha eski olan Golf Solitaire'in yakın akrabasıdır; yedi sütun yerine üç tepede oynanır.",
    ],
  ],
  related: ["tripeaks-solitaire-strategy", "how-to-play-golf-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-spider-solitaire"],
};

export default article;
