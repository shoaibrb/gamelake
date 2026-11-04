import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "water-sort-puzzle-tips",
  slug: "su-siralama-taktikleri",
  game: "watersort",
  title: "Su Sıralama Taktikleri: Her Bölüm Nasıl Çözülür?",
  seoTitle: "Su Sıralama Taktikleri: Her Bölümü Çöz | GameLake",
  description:
    "Su Sıralama bölümleri nasıl çözülür: boş kavanozunu koru, her dökmenin neyi açtığına bak, kavanozları erken bitir, takılınca Geri al, + Kavanoz ve Öğret.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bir Su Sıralama (Water Sort) bulmacasını çözmek için **boş bir kavanozu** olabildiğince uzun süre serbest tut ve her dökmeden önce **hangi rengi açığa çıkardığına** ve o rengin sonra nereye gidebileceğine bak. Bir dökme kavanozu dolduruyorsa onu bitir, bir rengi birkaç kavanoza bölme ve geri almayı geç değil erken yap. GameLake'te her bölüm önce bir çözücüyle kontrol edilir, yani her zaman bir çıkış yolu vardır.",
  sections: [
    {
      heading: "30 saniyede kurallar",
      blocks: [
        {
          type: "ul",
          items: [
            "Bir kavanozu almak için ona dokun, sonra içine dökmek için başka bir kavanoza dokun.",
            "Su yalnızca **aynı rengin** üstüne ya da **boş bir kavanoza** dökülür.",
            "Her kavanoz **4 katman** alır. Üstteki rengin bütün katmanları, sığdığı kadar, birlikte dökülür; kalanlar geride kalır.",
            "Tek renkle dolan kavanoza nilüfer tıpa takılır ve o kavanoz biter. Kazanmak için her rengi kendi kavanozuna topla.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[0, 2, 1, 1], [3, 1], []],
            pour: [0, 1],
          },
          alt: "Üç kavanoz. İlkinde kırmızı, mavi ve üstte iki sarı katman var. İkincisinde yeşil ve üstünde bir sarı var. Üçüncüsü boş. Bir ok, ilk kavanozdan ikinciye dökmeyi gösteriyor.",
          caption:
            "İki sarı katman birlikte sarının üstüne dökülür ve ikinci kavanozu doldurur. Sarıyı yeşilin üstüne dökmeye izin verilmezdi.",
        },
        {
          type: "p",
          text: "Hedef kavanozda üstteki rengin yalnızca bir kısmına yer varsa, yalnızca o kadarı geçer. Tek boş yeri olan bir kavanoza dökülen üç sarıdan biri geçer, ikisi geride kalır; bu da nadiren istediğin şeydir.",
        },
      ],
    },
    {
      heading: "1. ipucu: Boş kavanozunu koru",
      blocks: [
        {
          type: "p",
          text: "GameLake'teki her bölüm **iki boş kavanozla** başlar ve bunlar tahtadaki en değerli şeydir. Boş kavanoz, gidecek başka yeri olmayan bir rengi koyabileceğin tek yerdir; gömülü katmanları böyle çıkarırsın.",
        },
        {
          type: "p",
          text: "Boş bir kavanozu orada öylece duracak bir renkle doldurmamaya çalış. Boş kavanozun iyi bir kullanımı, onu kısa süre sonra yeniden boşaltmana izin veren bir dökme ya da bitirebileceğin bir kavanozu başlatan bir dökmedir: sonraki birkaç dökmede iki üç başka kavanozdan aynı rengin geleceği bir kavanoz.",
        },
      ],
    },
    {
      heading: "2. ipucu: Her dökmenin neyi açığa çıkardığına bak",
      blocks: [
        {
          type: "p",
          text: "Her dökme alttaki katmanı ortaya çıkarır. Dökmeden önce sor: bu renk gidince altındaki renk nereye gidecek? Cevap \"hiçbir yere\" ise dökme sorunu yalnızca yer değiştirebilir. Alttaki renk doğrudan aynı rengin üstüne gidebiliyorsa dökme genellikle iyidir.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0, 4], [3, 0], []],
                pour: [0, 2],
              },
              alt: "İlk kavanozda mavi, kırmızı, kırmızı ve üstte mor var. İkincisinde yeşil ve kırmızı var. Üçüncüsü boş. Bir ok, morun boş kavanoza döküldüğünü gösteriyor.",
              caption: "Moru boş kavanoza park et...",
            },
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0], [3, 0], [4]],
                pour: [0, 1],
              },
              alt: "Artık ilk kavanozun üstünde iki kırmızı katman var ve bir ok onların ikinci kavanozdaki kırmızının üstüne döküldüğünü gösteriyor.",
              caption:
                "...ve sakladığı iki kırmızı öbür kırmızıya katılabilir.",
            },
          ],
        },
        {
          type: "p",
          text: "**Öğret** böyle bir dökmeyi tam olarak şöyle açıklar: \"Alttaki kırmızı suyu kurtarmak için boş kavanozu kullan: mor suyu oraya dök.\"",
        },
      ],
    },
    {
      heading: "3. ipucu: Fırsat bulunca kavanozları bitir",
      blocks: [
        {
          type: "p",
          text: "Bir kavanozu tamamlayan dökme neredeyse her zaman yapmaya değer. Biten bir kavanoz bir daha yolunu kesmez, asla yeniden tıkanamaz ve düşünmen gereken bir renk eksilir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [
              [1, 1, 1],
              [2, 0, 1],
              [0, 0, 2],
            ],
            pour: [1, 0],
            good: [0],
          },
          alt: "İlk kavanozda üç sarı katman var. İkincisinde mavi, kırmızı ve üstte bir sarı var. Bir ok, sarının ilk kavanoza döküldüğünü gösteriyor; ilk kavanoz sarıyla doluyor.",
          caption:
            "Tek dökme sarı kavanozu tamamlıyor ve kavanoza nilüfer tıpası takılıyor.",
        },
      ],
    },
    {
      heading: "4. ipucu: Her rengi bir arada tut",
      blocks: [
        {
          type: "p",
          text: "Bir rengi yarısı dolu iki kavanoza yaymak sana sonradan fazladan dökmeye mal olur, çünkü onu yeniden toplaman gerekir; üstelik başka renkler için ihtiyacın olan alanı da kullanır. İki kavanozun da üstünde aynı renk varsa **küçük yığını büyüğünün üstüne** dök ki büyük yığın o rengin yuvası olsun.",
        },
        {
          type: "p",
          text: "Bir kavanozun en **dibindeki** renk, o kavanozun son rengi için doğal bir adaydır: üstündeki her şey gidince o rengin diğer katmanları doğrudan içine dökülebilir.",
        },
      ],
    },
    {
      heading: "5. ipucu: İki üç dökme ilerisini düşün",
      blocks: [
        {
          type: "ol",
          items: [
            "Bir kavanozu tamamlayan dökmeleri ara. Önce onları yap.",
            "Aynı rengin üstüne yapılan ve gidecek yeri olan bir rengi de açığa çıkaran dökmeleri ara.",
            "Ancak ondan sonra boş bir kavanozu kullan ve altındaki en işe yarar katmanı serbest bırakan dökmeyi seç.",
            "Her seçenek seni boş kavanozsuz ve eşleşen üst renksiz bırakıyorsa dur ve köşeye sıkışmadan önce geri al.",
          ],
        },
        {
          type: "tip",
          text: "Daha az dökme daha çok yıldız getirir. Üç yıldız için Hops'un en iyi yolunu (bölümün **par**'ını) yakala; par'ı en fazla yaklaşık dörtte biri artı bir dökme kadar aşmak hâlâ iki yıldız kazandırır.",
        },
      ],
    },
    {
      heading: "Takıldığında: Geri al, + Kavanoz, Baştan başla ya da Öğret",
      blocks: [
        {
          type: "table",
          head: ["Mod", "Renk", "Bölüm başına geri alma", "+ Kavanoz"],
          rows: [
            ["Kolay", "4–5", "5", "Evet, bölüm başına bir kez"],
            ["Orta", "7–8", "3", "Evet, bölüm başına bir kez"],
            ["Zor", "10–12", "1", "Hayır"],
            ["Günlük", "9", "2", "Hayır"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Geri al** son dökmeni geri alır. Her bölümde yalnızca birkaç hakkın var, bu yüzden onları keşif için değil, bir hatadan geri dönmek için kullan.",
            "**+ Kavanoz**, Kolay ve Orta'da fazladan bir boş kavanoz ekler. Kalabalık bir tahtada çok işe yarar, bu yüzden gerçekten ihtiyaç duyana kadar sakla.",
            "**Baştan başla** bölümü başa döndürür ve geri alma haklarını geri verir.",
            "**Öğret** bulunduğun yerden kazandıran bir yol bulur ve sıradaki dökmeyi sade bir dille açıklar. Kazandıran yol kalmadıysa bunu söyler, böylece geri alman ya da baştan başlaman gerektiğini bilirsin.",
          ],
        },
      ],
    },
    {
      heading: "Her Su Sıralama bölümü çözülebilir mi?",
      blocks: [
        {
          type: "p",
          text: "GameLake'te evet. Her bölüm rastgele dağıtılır, sonra sen daha görmeden bir çözücü onu sıralamanın bir yolunu arar. Çözücünün sıralayamadığı bölümler ve fazla kolay olanlar atılır. Çözücünün en iyi yolundaki dökme sayısı bölümün par'ı olur. Yani takıldıysan bölüm bozuk değildir: daha önceki bir dökme seni kazandıran yoldan çıkarmıştır ve Geri al, Baştan başla ya da Öğret seni yeniden o yola sokar.",
        },
        {
          type: "p",
          text: "Renk körü oyuncular şekle göre sıralayabilir: her rengin her katmanında kalp, yıldız, damla, yaprak ya da ay gibi kendi sembolü vardır.",
        },
      ],
    },
  ],
  faq: [
    [
      "Her Su Sıralama bölümü çözülebilir mi?",
      "GameLake'te evet. Her bölüm sen oynamadan önce bir çözücüyle kontrol edilir, yani en baştan her zaman kazandıran bir yol vardır.",
    ],
    [
      "Her kavanoz kaç katman alır?",
      "Dört. Tek renkten dört katmanı olan kavanoz biter ve ona nilüfer tıpa takılır.",
    ],
    [
      "Su Sıralama'da farklı bir rengin üstüne dökülebilir mi?",
      "Hayır. Su yalnızca aynı rengin üstüne ya da boş bir kavanoza dökülür.",
    ],
    [
      "Su Sıralama'da takılınca ne yapmalıyım?",
      "Birkaç dökmeyi geri al, Kolay ya da Orta'da fazladan kavanozu ekle ya da baştan başla. Öğret hâlâ kazandıran bir dökmeyi gösterir ya da kazandıran yol kalmadığını söyler.",
    ],
    [
      "Üç yıldız nasıl alınır?",
      "Bölümü Hops'un en iyi yolu (par) kadar ya da daha az dökmeyle çöz. Par'ın birkaç dökme üstü hâlâ iki yıldız kazandırır.",
    ],
  ],
  related: [
    "how-to-play-water-sort-puzzle",
    "block-puzzle-tips",
    "how-to-solve-nonograms",
  ],
};

export default article;
