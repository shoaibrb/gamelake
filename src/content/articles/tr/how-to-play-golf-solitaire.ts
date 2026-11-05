import type { CardsDiagram, TranslatedArticle } from "../types";

/** A Golf deal, column by column from the top card to the bottom (playable) one. */
const DEAL = [
  ["K♠", "4♦", "9♣", "2♥", "7♣"],
  ["3♣", "J♥", "6♠", "Q♦", "5♥"],
  ["8♦", "A♠", "10♣", "4♥", "9♦"],
  ["6♦", "Q♣", "2♠", "J♣", "8♠"],
  ["A♥", "7♦", "K♣", "3♥", "10♠"],
  ["5♣", "9♠", "4♣", "7♥", "J♦"],
  ["10♥", "2♣", "8♣", "A♦", "6♥"],
];

const piles: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [{ backs: 16 }, { card: "6♣" }, null, null, null, null, null],
  topLabels: [
    { from: 0, to: 0, text: "Deste" },
    { from: 1, to: 1, text: "Açık deste" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-golf-solitaire",
  slug: "golf-solitaire-nasil-oynanir",
  game: "golf",
  title: "Golf Solitaire Nasıl Oynanır? Kurallar, Puanlama ve Par",
  seoTitle: "Golf Solitaire Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Golf Solitaire kuralları: beşer kartlık yedi sütun, bir büyük ya da bir küçük kart, kapalı deste, papaz ve as, par ve dokuz delikli tur.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Golf Solitaire'de **35 kart beşer kartlık yedi sütun halinde açık dağıtılır** ve hepsini tek bir açık desteye atarak temizlersin. Herhangi bir sütunun en alttaki kartı, açık destenin üstündeki karttan **bir büyük ya da bir küçükse** oraya gider; kart türü önemli değildir: 7, 6'nın ya da 8'in üstüne gider. Hiçbir şey uymazsa kapalı desteden yeni bir kart açarsın. Gerçek golfteki gibi **düşük skor daha iyidir**: her delik masada bıraktığın kartları sayar.",
  sections: [
    {
      heading: "Diziliş",
      blocks: [
        {
          type: "p",
          text: "Golf, 52 kartlık tek bir desteyle oynanır. **Beşer kartlık yedi sütun** dağıt; kartların hepsi açık olsun ve hepsi okunabilecek şekilde üst üste binsin: toplam 35 kart. Kalan **17 kart** kapalı destedir. İlk kartını açıp **açık desteyi** başlat; kapalı destede 16 kart kalır.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", ...piles, columns: DEAL.map((up) => ({ up })), numbers: true },
          alt: "Bir Golf Solitaire dağıtımı: beşer açık karttan oluşan yedi sütun. Üstlerinde kapalı deste ve en üstünde sinek 6 olan açık deste.",
          caption: "Yeni bir dağıtım: beşer kartlık yedi sütun, kapalı deste ve açık desteyi başlatan 6♣.",
        },
        {
          type: "p",
          text: "GameLake'te kapalı deste ve açık deste sütunların altındadır; kapalı destenin üstündeki küçük rozet kaç kart kaldığını gösterir.",
        },
      ],
    },
    {
      heading: "Tek kural: bir büyük ya da bir küçük",
      blocks: [
        {
          type: "p",
          text: "Yalnızca **her sütunun en alttaki kartı** (üstüne hiçbir kart binmeyen) oynanabilir. Açık destenin üstündeki karttan **tam bir değer büyük ya da küçükse** oraya gider. Kart türü ve renk önemli değildir. Sonra o kart yeni üst kart olur ve sıradaki kartın ona uyması gerekir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...piles,
            columns: DEAL.map((up) => ({ up })),
            ring: ["c0", "c1"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "Aynı dağıtım. 1. sütunun altındaki sinek 7 ile 2. sütunun altındaki kupa 5 açık yeşille çevrili; bir ok kupa 5'i açık destedeki sinek 6'nın üstüne taşıyor.",
          caption: "6♣'nın üstüne 7♣'yi ya da 5♥'i oynayabilirsin. Oynadığın her kart üstündeki kartı açığa çıkarır.",
        },
        {
          type: "p",
          text: "Yani istediğin gibi inip çıkabilirsin: 6, 5, 6, 7, 8, 7… Oynadığın her kart masada bir kart eksik demektir; desteye dokunmadan art arda yapılan hamlelere **seri** denir. Serbest bir karta dokunarak oyna ya da onu açık desteye sürükle. **Kolay**'da uyan kartlar parlar.",
        },
      ],
    },
    {
      heading: "Her seviyede papaz ve as",
      blocks: [
        {
          type: "p",
          text: "Golf kurallarının masadan masaya en çok değiştiği yer destenin iki ucudur. GameLake her seviyede farklı bir papaz kuralı kullanır; en rahatından geleneksel kuralların en katısına kadar:",
        },
        {
          type: "table",
          head: ["Seviye", "Papazın üstüne", "Asın üstüne", "Kural"],
          rows: [
            ["Kolay", "Kız ya da as", "2 ya da papaz", "Papaz ile as komşudur (Q–K–A–2)"],
            ["Orta", "Kız", "2", "Sıra başa dönmez"],
            ["Zor", "Hiçbir şey", "2", "Açık destede papaz seriyi bitirir"],
          ],
          caption: "Günün deliği Orta kurallarıyla oynanır. Papaz her zaman kızın üstüne gidebilir.",
        },
        {
          type: "tip",
          text: "Zor'da açık destede papaz varsa sıradaki hamlen kart çekmek olur. Papazları zaten başka hiçbir şey uymadığında oyna.",
        },
      ],
    },
    {
      heading: "Kapalı deste",
      blocks: [
        {
          type: "p",
          text: "Alttaki kartlardan hiçbiri uymuyorsa kapalı desteye dokun: en üstteki kart açılıp açık desteye geçer ve üstüne oynayacağın kart olur. Kapalı deste **yalnızca bir kez** biter, yeniden dağıtım yoktur. Bir kart uysa bile kart çekebilirsin; bazen en akıllıca hamle budur (bkz. [taktik rehberi](/tr/rehberler/golf-solitaire-taktikleri/)).",
        },
        {
          type: "p",
          text: "Delik, sütunlar boşalınca ya da kapalı deste bitip alttaki kartlardan hiçbiri açık desteye uymayınca biter.",
        },
      ],
    },
    {
      heading: "Bir deliğin puanı",
      blocks: [
        {
          type: "p",
          text: "Golf, golf gibi puanlanır: **ne kadar az, o kadar iyi**. Bir delik, **sütunlarda kalan her kart için bir puan** sayar. 35 kartın hepsini temizlersen **kullanmadığın her deste kartı eksi bir** sayılır.",
        },
        {
          type: "table",
          head: ["Delik nasıl bitti", "Skor"],
          rows: [
            ["Sütunlarda 4 kart kaldı", "4"],
            ["Sütunlarda 1 kart kaldı", "1"],
            ["Sütunlar destenin son kartıyla temizlendi", "0"],
            ["Sütunlar destede 5 kart artarken temizlendi", "−5"],
          ],
          caption: "Olabilecek en iyi delik −16'dır: desteden tek kart çekmeden bütün kartları temizlemek.",
        },
        {
          type: "p",
          text: "Her deliğin ayrıca **3, 4 ya da 5 parı** vardır: dengeli oynayan birinin o dağıtımda yaklaşık yaptığı skor. Parın bir altında bitirirsen oyun buna **Birdie**, iki altında **Eagle** der; bir üstü **Bogey**, iki üstü **Çift bogey**'dir.",
        },
      ],
    },
    {
      heading: "Dokuz delikli bir tur",
      blocks: [
        {
          type: "p",
          text: "Bir tur **dokuz deliktir** ve her delik ayrı bir dağıtımdır. Masanın üstündeki çubuk **Delik**'i (1/9, 2/9…), **Par**'ı ve şu ana kadarki parla farkını gösterir (E, parla eşit demektir). Masanın altındaki **Skor kartı** delik delik dolar; parın altındaki delikler daireyle, üstündekiler kareyle işaretlenir ve en sonda **Toplam** yer alır. Her delikten sonra **Sonraki delik**'e bas.",
        },
        {
          type: "ul",
          items: [
            "Turu kazanmak için **par ya da altında** bitir. Parın üstünde bitirsen de tur tamamlanmış sayılır.",
            "**Geri al**, bir delik sırasında hamleleri geri alır. Bir delik hamlesiz kalırsa yine geri alıp başka bir yol deneyebilirsin; temizlediğin bir delik ise kayda geçmiştir.",
            "**Yeni tur** dokuz yeni delik dağıtır.",
          ],
        },
      ],
    },
    {
      heading: "Seviyeler, günün deliği ve Öğret",
      blocks: [
        {
          type: "table",
          head: ["Mod", "Papaz kuralı", "Dağıtımlar"],
          rows: [
            ["Kolay", "Papaz ile as komşu", "En rahat dağıtımlar; uyan kartlar parlar"],
            ["Orta", "Papazın üstüne kız gelebilir", "Çözücünün temizleyebildiği bütün dağıtımlar"],
            ["Zor", "Papazın üstüne kart yok", "Daha zor dağıtımlar, par 4 ya da 5"],
            ["Günlük", "Orta gibi", "Tek delik, her gün herkes için aynı"],
          ],
        },
        {
          type: "p",
          text: "Rastgele Golf dağıtımlarının birçoğu hiç temizlenemez. GameLake'teki her dağıtım, seviyesinin kurallarıyla **bir çözücü tarafından kontrol edildi**, yani 35 kartın hepsi her zaman gidebilir. **Günün deliği** ancak bütün kartları temizlediğinde tamamlanmış sayılır; hamlen biterse deliği yeniden dene ya da birkaç hamle geri al.",
        },
        {
          type: "p",
          text: "Takıldın mı? **Öğret**'e bas. Hops çözücüye masayı temizlenebilir tutan hamleyi sorar, onu vurgular ve nedenini tek satırda söyler; örneğin daha uzun seriyi başlattığını ya da işe yarar bir kartı açığa çıkardığını. Her şeyi temizlemek artık mümkün değilse en az kart bırakan hamleyi gösterir.",
        },
      ],
    },
    {
      heading: "Adım adım ilk delik",
      blocks: [
        {
          type: "ol",
          items: [
            "Açık destenin üstündeki karta bak ve ondan bir büyük ya da bir küçük olan bütün alt kartları bul.",
            "Dokunmadan önce her seçeneği birkaç kart ileriye kadar takip et: hangisi seriyi daha uzun sürdürüyor?",
            "Hiçbir şey uymayana kadar seriyi oyna.",
            "Kapalı desteden bir kart aç ve yeniden bak.",
            "Sütunlar boşalana ya da kapalı deste bitene kadar devam et, sonra **Sonraki delik**'e bas.",
          ],
        },
        {
          type: "p",
          text: "Daha fazlasını mı istiyorsun? [Golf Solitaire taktikleri](/tr/rehberler/golf-solitaire-taktikleri/) uzun serileri nasıl planlayacağını ve ne zaman kart çekeceğini anlatıyor. Bu tür oyunları seviyorsan [TriPeaks Solitaire](/tr/rehberler/tripeaks-solitaire-nasil-oynanir/) aynı bir büyük bir küçük kuralını üç tepede kullanır, [Piramit Solitaire](/tr/rehberler/piramit-solitaire-nasil-oynanir/) ise toplamı 13 eden kartları eşleştirir. Ya da hemen [Golf Solitaire oyna](/tr/oyunlar/golf-solitaire/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Golf Solitaire nasıl oynanır?",
      "Beşer açık kartlık yedi sütun dağıt ve kapalı desteden bir kartı açık desteye çevir. Herhangi bir sütunun en alttaki kartını, açık destenin üstündeki karttan bir büyük ya da bir küçükse, türü ne olursa olsun açık desteye at. Hiçbir şey uymazsa yeni bir kart aç. En iyi skor için sütunları temizle.",
    ],
    [
      "Golf Solitaire'de puan nasıl hesaplanır?",
      "Az olan iyidir. Bir delik, sütunlarda kalan her kart için bir puan sayar. Hepsini temizlersen kullanmadığın her deste kartı eksi bir sayılır. GameLake'te bir tur dokuz deliktir ve her deliğin parı 3, 4 ya da 5'tir.",
    ],
    [
      "Golf Solitaire'de papaz asın üstüne konabilir mi?",
      "Yalnızca Kolay'da; orada papaz ile as komşudur. Orta'da (ve Günlük'te) sıra başa dönmez ama papazın üstüne kız gelebilir. Zor'da papazın üstüne hiçbir şey gelmez.",
    ],
    [
      "Golf Solitaire'de kart türü önemli mi?",
      "Hayır. Yalnızca değer sayılır: her 8, her 7'nin ya da 9'un üstüne gider.",
    ],
    [
      "Kapalı deste birden fazla kez dolaşılabilir mi?",
      "Hayır. Golf'te her deste kartı yalnızca bir kez açılır. Kapalı deste boşalıp alttaki kartlardan hiçbiri uymayınca delik biter.",
    ],
    [
      "Her Golf Solitaire oyunu kazanılabilir mi?",
      "Her rastgele dağıtım değil, özellikle papaz için katı kurallarla. GameLake'teki her dağıtım seviyesinin kurallarıyla bir çözücü tarafından kontrol edildi, yani bütün kartlar her zaman temizlenebilir.",
    ],
  ],
  related: ["golf-solitaire-strategy", "how-to-play-tripeaks-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-solitaire"],
};

export default article;
