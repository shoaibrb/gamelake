import type { TranslatedArticle, WaterSortDiagram } from "../types";

/*
 * Walkthrough level copied from the English guide (checked there with the game engine).
 * Colours: 0 red heart, 1 yellow star, 2 blue drop.
 */
const steps: { jars: number[][]; pour?: [number, number]; good?: number[] }[] =
  [
    { jars: [[0, 2, 2, 1], [0, 1, 0, 0], [2, 1, 1, 2], [], []], pour: [0, 3] },
    { jars: [[0, 2, 2], [0, 1, 0, 0], [2, 1, 1, 2], [1], []], pour: [2, 0] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2, 1, 1], [1], []], pour: [2, 3] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2], [1, 1, 1], []], pour: [0, 2] },
    { jars: [[0], [0, 1, 0, 0], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 0] },
    { jars: [[0, 0, 0], [0, 1], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 3] },
    { jars: [[0, 0, 0], [0], [2, 2, 2, 2], [1, 1, 1, 1], []], pour: [1, 0] },
    {
      jars: [[0, 0, 0, 0], [], [2, 2, 2, 2], [1, 1, 1, 1], []],
      good: [0, 2, 3],
    },
  ];
const step = (i: number): WaterSortDiagram => ({
  kind: "watersort",
  ...steps[i],
});

const article: TranslatedArticle = {
  source: "how-to-play-water-sort-puzzle",
  slug: "su-siralama-nasil-oynanir",
  game: "watersort",
  title: "Su Sıralama Nasıl Oynanır? Kurallar ve İlk Bölümler",
  seoTitle: "Su Sıralama Oyunu Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Su Sıralama'yı beş dakikada öğren: dökme kuralları, ne kadar suyun geçtiği ve oyunun kendi çözücüsüyle kontrol edilmiş küçük bir bölümün adım adım çözümü.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Su Sıralama'da (Water Sort) **her kavanozda tek bir renk** kalana kadar renkli suyu kavanozlar arasında dökersin. Bir kavanoza, sonra dökmek için başka birine dokun: su **yalnızca aynı rengin üstüne ya da boş bir kavanoza** gider ve her kavanoz 4 katman alır. Üstteki eşleşen katmanların hepsi, sığdığı kadar, birlikte dökülür.",
  sections: [
    {
      heading: "Kurallar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Amaç:** suyu, her kavanoz tek renkle dolu (ya da boş) olacak şekilde sırala. Biten kavanoza nilüfer tıpa takılır.",
            "**Dökmek:** döküleceği kavanoza, sonra dökeceğin kavanoza dokun.",
            "**Eşleşme:** su yalnızca **aynı rengin** üstüne ya da **boş bir kavanoza** düşer. Dolu bir kavanoz hiçbir şey almaz.",
            "**Kapasite:** her kavanoz **4 katman** alır.",
            "**Sıra:** yalnızca üstteki renk hareket edebilir. Alttaki katmanlar, üstlerindeki her şey gidene kadar bekler.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[3, 1], [2, 3, 0], [0, 0, 0, 0], []],
            good: [3],
            bad: [1, 2],
          },
          alt: "Dört kavanoz. İlkinde yeşil ve üstünde sarı var. İkincisinde mavi, yeşil ve üstte kırmızı var. Üçüncüsü kırmızıyla dolu. Dördüncüsü boş ve açık yeşil halkalı; ikinci ve üçüncü turuncu halkalı.",
          caption:
            "Sarı nereye gidebilir? Boş kavanoza (açık yeşil). Kırmızının üstüne ya da dolu kavanoza değil (turuncu).",
        },
        {
          type: "p",
          text: "Her rengin her katmanında kendi sembolü vardır (kırmızı için kalp, sarı için yıldız, mavi için damla ve böyle devam), yani renkleri ayırt etmek zorsa şekle göre oynayabilirsin.",
        },
      ],
    },
    {
      heading: "Ne kadar su geçer",
      blocks: [
        {
          type: "p",
          text: "Bir dökme, yer olduğu sürece **üstteki rengin bir arada duran bütün katmanlarını** taşır. Döktüğün kavanozda bundan az yer varsa yalnızca sığan kadarı geçer, gerisi geride kalır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[2, 1, 1, 1], [0, 0, 1], []],
            pour: [0, 1],
          },
          alt: "İlk kavanozda mavi ve üstünde üç sarı katman var. İkincisinde iki kırmızı ve bir sarı var, bir yer boş. Bir ok ilk kavanozdan ikinciye dökmeyi gösteriyor.",
          caption:
            "Üstte üç sarı var ama tek bir yer: bir sarı dökülür, ikisi geride kalır.",
        },
        {
          type: "p",
          text: "Böyle kısmi bir dökme kurala uygundur, ama sarıyı iki kavanoza böler; bu da genellikle sana sonradan dökmeye mal olur. Dokunmadan önce boş yeri saymaya değer.",
        },
      ],
    },
    {
      heading: "Adım adım: üç renkli bir ısınma",
      blocks: [
        {
          type: "p",
          text: "İşte kırmızı, sarı ve mavi ile iki boş kavanozlu küçük bir bölümün dökme dökme çözümü. Kavanozları soldan 1'den 5'e numaralandır. Gerçek bir GameLake bölümünden küçüktür, ama içindeki her fikir aynen geçerlidir. Oyunun çözücüsüyle kontrol ettik: 7 dökmeden azıyla sıralamanın yolu yok.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: step(0),
              alt: "Başlangıç. 1. kavanoz: kırmızı, mavi, mavi, üstte sarı. 2. kavanoz: kırmızı, sarı, kırmızı, kırmızı. 3. kavanoz: mavi, sarı, sarı, mavi. 4. ve 5. kavanozlar boş. 1. kavanozdan 4. kavanoza bir ok.",
              caption:
                "1. Henüz hiçbir şey eşleşmiyor, o yüzden 1. kavanozun sarısını boş bir kavanoza park et. Bu iki maviyi açığa çıkarır.",
            },
            {
              diagram: step(1),
              alt: "1. kavanozun üstünde artık mavi var, 4. kavanozda bir sarı var. 3. kavanozdan 1. kavanoza bir ok.",
              caption:
                "2. 3. kavanozun üstteki mavisini 1. kavanozdaki mavilerin üstüne dök. Bu 3. kavanozun sarılarını açığa çıkarır.",
            },
            {
              diagram: step(2),
              alt: "3. kavanozun üstünde artık iki sarı var. 3. kavanozdan 4. kavanoza bir ok.",
              caption:
                "3. İki sarı birlikte 4. kavanozdaki sarının üstüne dökülür.",
            },
            {
              diagram: step(3),
              alt: "3. kavanozda tek bir mavi var, 1. kavanozda bir kırmızının üstünde üç mavi var. 1. kavanozdan 3. kavanoza bir ok.",
              caption:
                "4. Üç mavinin hepsi 3. kavanozun mavisinin üstüne dökülür. Mavi kavanoz bitti.",
            },
            {
              diagram: step(4),
              alt: "1. kavanozda bir kırmızı var, 3. kavanoz maviyle dolu ve tıpalı. 2. kavanozdan 1. kavanoza bir ok.",
              caption: "5. 2. kavanozun üstteki iki kırmızısı 1. kavanozda kalan kırmızıya katılır.",
            },
            {
              diagram: step(5),
              alt: "2. kavanozun üstünde artık sarı var. 2. kavanozdan 4. kavanoza bir ok.",
              caption: "6. Sarı 4. kavanozu tamamlar.",
            },
            {
              diagram: step(6),
              alt: "2. kavanozda bir kırmızı var. 2. kavanozdan 1. kavanoza bir ok.",
              caption: "7. Son kırmızı 1. kavanozu tamamlar.",
            },
            {
              diagram: step(7),
              alt: "Sıralandı: 1. kavanoz kırmızıyla, 3. kavanoz maviyle, 4. kavanoz sarıyla dolu ve her biri tıpalı; 2. ve 5. kavanozlar boş.",
              caption:
                "7 dökmede sıralandı ve ikinci boş kavanoza hiç gerek kalmadı.",
            },
          ],
        },
        {
          type: "p",
          text: "İşi üç alışkanlık gördü: boş kavanoza yapılan tek dökme **işe yarar bir şeyi açığa çıkaran** dökmeydi (maviler), diğer her dökme **eşleşen bir rengin üstüne** yapıldı ve her kavanoz **mümkün olan ilk anda bitirildi**. 5. kavanozu baştan sona boş tutmak, her zaman bir çıkış yolu olması demekti.",
        },
      ],
    },
    {
      heading: "Yeni başlayanların dört hatası",
      blocks: [
        {
          type: "ol",
          items: [
            "**İki boş kavanozu da erken doldurmak.** Hiç boş kavanoz kalmayınca gömülü bir renk yalnızca eşleşen bir üst rengin üstüne gidebilir ve çoğu zaman öyle bir renk yoktur. Bir kavanozu olabildiğince uzun süre boş tutmaya çalış.",
            "**Altına bakmadan dökmek.** Her dökmeden önce neyi açığa çıkardığına bak. O rengin gidecek yeri yoksa dökme sorunu yalnızca başka bir kavanoza taşıyabilir.",
            "**Bir rengi bölmek.** Kısmi dökmeler de aynı rengi iki farklı kavanoza dökmek de onu dağıtır. Sonradan yeniden toplamak dökmeye, dökmeler de yıldıza mal olur.",
            "**Geri al ile keşif yapmak.** Geri alma hakları sınırlıdır, o yüzden bir şeyler denemek yerine bir iki dökme ilerisini düşün. Bir bölüm ters gittiyse **Baştan başla** onu başa döndürür ve geri alma haklarını yeniler.",
          ],
        },
      ],
    },
    {
      heading: "GameLake'teki ilk bölümlerin",
      blocks: [
        {
          type: "p",
          text: "Her bölüm rastgele dağıtılır, sonra bir çözücüyle kontrol edilir; yani onu sıralamanın her zaman bir yolu vardır. Her biri **iki boş kavanozla** başlar ve ilerledikçe renk sayısı artar:",
        },
        {
          type: "table",
          head: ["Mod", "Renk", "Bölüm başına geri alma", "+ Kavanoz"],
          rows: [
            ["Kolay", "4 (1–3. bölümler), sonra 5", "5", "Bölüm başına bir kez"],
            ["Orta", "7 (1–5. bölümler), sonra 8", "3", "Bölüm başına bir kez"],
            ["Zor", "10, 12'ye kadar artar", "1", "Hayır"],
            ["Günlük", "9", "2", "Hayır"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Par**, Hops'un en iyi yolundaki dökme sayısıdır. Üç yıldız için onu yakala; birkaç dökme fazlası hâlâ iki yıldız kazandırır.",
            "**Geri al** bir dökmeyi geri alır, **+ Kavanoz** fazladan bir boş kavanoz ekler, **Baştan başla** ise bölümü ve geri alma haklarını geri verir.",
            "**Öğret** bulunduğun yerden kazandıran bir yol bulur ve sıradaki dökmeyi açıklar; örneğin: \"Alttaki mavi suyu kurtarmak için boş kavanozu kullan: sarı suyu oraya dök.\" Kazandıran yol kalmadıysa bunu söyler.",
            "**Günlük** her oyuncu için aynı bulmacadır, böylece dökme sayılarını arkadaşlarınla karşılaştırabilirsin.",
          ],
        },
        {
          type: "p",
          text: "Daha fazlasına hazır mısın? [Su Sıralama taktikleri](/tr/rehberler/su-siralama-taktikleri/), boş kavanozlarını nasıl koruyacağını, birkaç dökme ilerisini nasıl planlayacağını ve sıkışık bir durumdan nasıl çıkacağını anlatıyor.",
        },
      ],
    },
  ],
  faq: [
    [
      "Su Sıralama nasıl oynanır?",
      "Dökmek için bir kavanoza, sonra başka birine dokun. Su yalnızca aynı rengin üstüne ya da boş bir kavanoza gider ve her kavanoz 4 katman alır. Kazanmak için her rengi kendi kavanozuna topla.",
    ],
    [
      "Su farklı bir rengin üstüne dökülebilir mi?",
      "Hayır. Dökmeye yalnızca üstteki aynı rengin üstüne ya da boş bir kavanoza izin verilir.",
    ],
    [
      "Kavanozda yeterli yer yoksa ne olur?",
      "Yalnızca sığan kadar katman dökülür; kalanı ilk kavanozda kalır.",
    ],
    [
      "Kaç boş kavanoz verilir?",
      "Her GameLake bölümü iki boş kavanozla başlar. Kolay ve Orta'da + Kavanoz ile bölüm başına bir tane daha ekleyebilirsin.",
    ],
    [
      "Her bölüm çözülebilir mi?",
      "Evet. Her bölüm sen oynamadan önce bir çözücüyle kontrol edilir ve par, çözücünün en iyi yolundan gelir.",
    ],
  ],
  related: [
    "water-sort-puzzle-tips",
    "how-to-play-block-puzzle",
    "how-to-solve-nonograms",
  ],
};

export default article;
