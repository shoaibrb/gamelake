import type { TranslatedArticle } from "../types";

/** A Golf hole in progress, column by column from the top card to the bottom (playable) one. */
const MID = [
  ["Q♣", "3♦", "9♠"],
  ["K♦", "5♣", "6♠", "7♦"],
  ["2♣", "J♥", "6♣"],
  ["A♦", "10♠", "4♥", "5♦"],
  ["8♣", "3♠", "4♣"],
  ["J♠", "10♦"],
  ["K♥", "2♦", "Q♥", "3♣"],
];

const article: TranslatedArticle = {
  source: "golf-solitaire-strategy",
  slug: "golf-solitaire-taktikleri",
  game: "golf",
  title: "Golf Solitaire Taktikleri: Daha Çok Delik Temizlemek İçin 7 İpucu",
  seoTitle: "Golf Solitaire Taktikleri: 7 İpucu | GameLake",
  description:
    "Golf Solitaire'de daha çok delik kazan: en uzun seriyi planla, uzun sütunlara yüklen, kalan değerleri say, köprü kartları sakla, desteyi iyi kullan.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Golf Solitaire'in sırrı, **ilk kartı oynamadan önce bütün seriyi planlamaktır**. İki kart açık desteye uyuyorsa ikisini de birkaç kart ileriye kadar takip et ve daha uzağa gideni seç. Önce **en uzun sütunlara** yüklen, **her değerden kaç kart kaldığını say** ve **köprü kartlarını** sonraya sakla. Kapalı desteden yalnızca hiçbir hamle işe yaramadığında kart çek, çünkü kullanmadığın her deste kartı skorundan bir vuruş düşer.",
  sections: [
    {
      heading: "1. Her seçeneği serinin sonuna kadar takip et",
      blocks: [
        {
          type: "p",
          text: "Golf'te her şey seçimlerde belirlenir. Çoğu zaman iki üç alt kart açık desteye uyar ve her biri farklı bir yol açar, çünkü üst kartı değiştirir ve kendi sütununda yeni bir kartı açığa çıkarır. Dokunmadan önce her yolu kafanda bitene kadar izle. En uzun seriyi başlatan kart genellikle doğru olandır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 9 }, { card: "8♥" }, null, null, null, null, null],
            topLabels: [
              { from: 0, to: 0, text: "Deste" },
              { from: 1, to: 1, text: "Açık deste" },
            ],
            columns: MID.map((up) => ({ up })),
            ring: ["c1"],
            warn: ["c0"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "Açık destede kupa 8 olan, yarısı oynanmış bir Golf deliği. 1. sütunun altındaki maça 9 turuncuyla çevrili; 2. sütunun altındaki karo 7 açık yeşille çevrili ve ondan açık desteye bir ok gidiyor.",
          caption: "9♠ da 7♦ de 8♥ üstüne uyar. 9♠ önce 10♦, sonra J♠ ile devam eder ve durur. 7♦ ise dokuz kartlık bir seri başlatır.",
        },
        {
          type: "p",
          text: "7♦ ile başlayan seri şöyle (Orta kuralları): **7♦, 6♠, 5♣, 6♣, 5♦, 4♥, 3♣, 4♣, 3♠**. İner, yeniden çıkar, tekrar iner ve beş sütundan kart alır. 9♠, 10♦, J♠ zinciri kaybolmaz: desteden sonra gelecek bir 8 ya da 10'u bekler.",
        },
        {
          type: "tip",
          text: "Bir serinin her an yön değiştirebileceğini unutma. Bir 6'nın üstüne 5 koyduktan sonra başka bir 6 gelebilir; yani 5'ler ve 6'lardan oluşan bir sütun zikzak yaparak eriyebilir.",
        },
      ],
    },
    {
      heading: "2. Önce uzun sütunlara yüklen",
      blocks: [
        {
          type: "p",
          text: "Beş kartlık bir sütun, ulaşamadığın dört kart saklar; bir ya da iki kartlık sütun ise neredeyse bitmiştir. İki hamle eşit derecede iyiyse kartı **daha uzun sütundan** al: henüz kullanamadığın bir kartı açar ve kısa sütunları deliğin sonunda kolayca bitirmek için bırakır. Sona kadar uzun kalan sütunlar, masada kart kalmasının en yaygın nedenidir.",
        },
      ],
    },
    {
      heading: "3. Kalan değerleri say",
      blocks: [
        {
          type: "p",
          text: "Her değerden tam **dört kart** vardır. Oynarken açık desteye göz at: üç tane 8 gitmişse, bir sütunun altındaki 9'un 10'lar dışında konabileceği tek bir 8 kalmıştır. Komşuları tükenen kartlar masada mahsur kalanlardır, o yüzden fırsat varken onları temizle.",
        },
        {
          type: "ul",
          items: [
            "**Boşluklara** dikkat et: dört 6'nın hepsi gittiğinde bir 5 yalnızca bir 4'ün, bir 7 de yalnızca bir 8'in üstüne gidebilir; yani küçük ve büyük kartlar artık aynı seride buluşamaz.",
            "Kendi komşusunun örttüğü bir kart kolaydır: bir 7'nin hemen altında 8 olan bir sütunda 8'i oynayınca 7 de hemen arkasından gelir.",
            "Orta ve Zor'da yerleştirmesi en zor kartlar papazlar ve aslardır: as yalnızca bir 2'nin, papaz yalnızca bir kızın üstüne gidebilir.",
          ],
        },
      ],
    },
    {
      heading: "4. Köprü kartlarını sakla",
      blocks: [
        {
          type: "p",
          text: "Bazı kartlar **köprüdür**: masanın iki bölümünü birleştirmenin tek yoludur. Tek serbest 9, bir taraftaki 8'leri öbür taraftaki 10'lara bağlayan kartsa, onu kısa bir seride erkenden oynamak masayı ikiye bölebilir. Bazen en iyi hamle, **bir kart uysa bile desteden kart çekmek** ve köprüyü uzun bir seriyi başlatacağı ana saklamaktır.",
        },
        {
          type: "p",
          text: "Yeni başlayanların görmekte en çok zorlandığı hamle budur; **Öğret** de bir kartın uyduğunu ama onu şimdi oynamanın seni sonra tıkayacağını söylediğinde tam olarak bunu gösterir.",
        },
      ],
    },
    {
      heading: "5. Ne zaman kart çekmeli?",
      blocks: [
        {
          type: "p",
          text: "Kapalı deste yeni başlangıç noktalarının tek kaynağıdır ve yalnızca bir kez biter. Onu dikkatli kullan:",
        },
        {
          type: "ol",
          items: [
            "Kart çekmeden önce **bütün** alt kartları açık desteyle karşılaştır. 1. sütuna bakarken 7. sütundaki bir kartı kaçırmak kolaydır.",
            "**Hiçbir şey uymadığında** ya da tek hamle bir köprü kartı harcayacaksa kart çek.",
            "Deste azalınca paniğe kapılma: temizlenmiş bir masa, destede tek kart kalsa bile iyi skor yapar.",
            "Sütunlar boşaldıktan sonra kullanmadığın her deste kartı **eksi bir** sayılır. Destede 6 kart artarken temizlenen bir delik −6 yapar, bu da çoğu zaman parın epey altıdır.",
          ],
        },
      ],
    },
    {
      heading: "6. Papazlara göre plan yap",
      blocks: [
        {
          type: "p",
          text: "Papazlarla ne yapacağın seviyeye bağlıdır. **Kolay**'da papaz ile as komşudur, yani papaz zincirin sıradan bir halkasıdır (Q–K–A–2). **Orta**'da ve **Günlük**'te papazın üstüne yalnızca kız gelir, bu yüzden papazlar yolun neredeyse sonundadır. **Zor**'da ise papazın üstüne hiçbir şey gelmez: bir papaz oynamak seriyi o anda bitirir.",
        },
        {
          type: "tip",
          text: "Zor'da papazı **serinin son kartı** olarak oyna; zaten kart çekmek üzereyken. Serinin ortasında oynarsan serinin geri kalanını çöpe atarsın.",
        },
      ],
    },
    {
      heading: "7. Öğret ve Geri al ile öğren",
      blocks: [
        {
          type: "p",
          text: "GameLake'teki her dağıtım bir çözücüyle kontrol edildi, yani 35 kartın hepsi her zaman temizlenebilir. Emin değilsen **Öğret**'e bas: Hops masayı hâlâ temizleyen hamleyi vurgular ve tek satırda açıklar. Bir delik hamlesiz kalırsa **Geri al** ile son büyük seçime dön ve öbür kartı dene. Böyle birkaç delikten sonra serileri kendin görmeye başlarsın.",
        },
        {
          type: "p",
          text: "Oyunda yeni misin? [Golf Solitaire nasıl oynanır](/tr/rehberler/golf-solitaire-nasil-oynanir/) rehberiyle başla. Daha fazla bir büyük bir küçük oyunu için [TriPeaks taktiklerini](/tr/rehberler/tripeaks-solitaire-taktikleri/) dene ya da [Piramit Solitaire taktikleri](/tr/rehberler/piramit-solitaire-taktikleri/) ve [Spider Solitaire taktikleri](/tr/rehberler/spider-solitaire-taktikleri/) ile başka türlü plan yapmayı öğren. Sonra [Golf Solitaire oyna](/tr/oyunlar/golf-solitaire/) ve parın ne kadar altına inebildiğini gör.",
        },
      ],
    },
  ],
  faq: [
    [
      "Golf Solitaire için en iyi taktik nedir?",
      "Her seriyi başlamadan önce planla: iki kart uyuyorsa ikisini de birkaç kart ileriye kadar takip et ve daha uzağa gideni seç. Önce uzun sütunları temizle, hangi değerlerin tükendiğini izle ve köprü kartlarını uzun seriler için sakla.",
    ],
    [
      "Golf Solitaire'de ne zaman kart çekmeli?",
      "Alttaki kartlardan hiçbiri uymadığında ya da uyan tek kart sonra lazım olacak bir köprüyse. Sütunlar temizlendiğinde kullanmadığın her deste kartı eksi bir sayılır.",
    ],
    [
      "Bir kart uyarken kart çekmek hiç doğru olur mu?",
      "Evet. O kartı şimdi oynamak yalnızca kısa bir seri başlatıp sonradan daha uzun bir seriyi kesiyorsa, önce kart çekmek onu kurtarır. Öğret bu anları gösterir.",
    ],
    [
      "Golf Solitaire'de iyi skor nedir?",
      "Deliğin parı (3, 4 ya da 5) ya da altındaki her skor. 35 kartın hepsini temizlemek 0 ya da daha az yapar, yani temizlenmiş her masa parı geçer.",
    ],
    [
      "Golf Solitaire şans mı, beceri mi?",
      "İkisi de. Kapalı destenin sırası şanstır, ama birkaç kart uyduğunda hangisini seçtiğin beceridir ve çoğu deliği bu belirler. GameLake'te her dağıtım temizlenebilir, yani iyi planla her delik kazanılabilir.",
    ],
  ],
  related: ["how-to-play-golf-solitaire", "tripeaks-solitaire-strategy", "pyramid-solitaire-strategy", "spider-solitaire-strategy"],
};

export default article;
