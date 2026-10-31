import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-do-a-jigsaw-puzzle-faster",
  slug: "yapboz-nasil-daha-hizli-yapilir",
  game: "jigsaw",
  title: "Yapboz Nasıl Daha Hızlı Yapılır? 10 İpucu",
  seoTitle: "Yapboz (Puzzle) Nasıl Hızlı Yapılır? 10 İpucu | GameLake",
  description:
    "Yapbozu daha hızlı bitir: önce köşeler ve kenarlar, renge göre ayırma, kolay bölgeler, parça şekillerini okuma ve küçük grupları birleştirme. 10 ipucu.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bir yapbozu (puzzle) daha hızlı yapmak için **önce köşeleri ve kenarları bul** ve çerçeveyi kur, sonra **kalanları renge göre ayır**. Ardından resmin en belirgin kısımlarını, **yerleşmiş parçalardan dışa doğru** ilerleyerek doldur; gökyüzü gibi düz alanları, denenecek parça azaldığında sona bırak. Renkler birbirine benzediğinde **şekle göre ayır**: her parçanın çıkıntılarını ve girintilerini say.",
  sections: [
    {
      heading: "Yapboz nedir?",
      blocks: [
        {
          type: "p",
          text: "Yapboz, birçok küçük parçaya kesilmiş ve senin yeniden bir araya getirdiğin bir resimdir. Parçaların çoğu komşularına yuvarlak **çıkıntılar** (dışarı taşan kısımlar) ve **girintiler** (onların oturduğu boşluklar) ile kilitlenir. İlk yapbozlar genellikle, 1760 civarında coğrafya öğretmek için haritaları tahtaya yapıştırıp ülke sınırları boyunca kesen Londralı haritacı John Spilsbury'ye atfedilir. İngilizce adı (jigsaw) daha sonra, ahşap yapbozları kesmek için kullanılan testerelerden geldi.",
        },
        {
          type: "p",
          text: "Her parça üç türden biridir ve hangisi olduğunu bilmek neredeyse her stratejinin ilk adımıdır:",
        },
        {
          type: "diagram",
          diagram: { kind: "jigsaw", layout: "kinds" },
          alt: "Yan yana üç yapboz parçası. İki düz kenarlı bir köşe parçası, bir düz kenarlı bir kenar parçası ve dört tarafında çıkıntı ve girinti olan bir orta parça. Düz kenarlar açık yeşille işaretli.",
          caption:
            "Köşe parçalarının iki, kenar parçalarının bir düz kenarı vardır; orta parçaların hiç yoktur.",
        },
      ],
    },
    {
      heading: "1. Köşelerle ve kenarlarla başla",
      blocks: [
        {
          type: "p",
          text: "Düz kenarlı parçaları fark etmek en kolayıdır ve yalnızca tek bir yere gidebilirler: çerçeveye. Önce dört köşeyi bul, sonra kenar parçalarını onların çevresine yerleştir. Biten bir çerçeve sana yapbozun tam boyutunu söyler ve diğer her parçaya tutunacak bir yer verir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "jigsaw",
            layout: "board",
            cols: 6,
            rows: 4,
            placed: "frame",
            highlight: [7, 10],
          },
          alt: "Bütün çerçevesi bitmiş 6'ya 4'lük bir yapboz; üstte gökyüzü, yanlarda su, altta çimen. Ortası hâlâ boş ve çerçevenin yanındaki iç boşluklardan ikisi açık yeşille çevrili.",
          caption:
            "Önce çerçeve. Sonraki en kolay parçalar, çerçevenin iç köşelerine oturanlardır (çevrili), çünkü yerleşmiş iki parçaya değerler.",
        },
        {
          type: "tip",
          text: "GameLake'te **Kenarlar**'a dokunursan tepside yalnızca düz kenarlı parçalar görünür; böylece bütün yığını karıştırmadan çerçeveyi kurabilirsin.",
        },
      ],
    },
    {
      heading: "2. Kalanları renge göre ayır",
      blocks: [
        {
          type: "p",
          text: "Ortaya başlamadan önce boştaki parçaları kabaca renk gruplarına ayır: gökyüzü, su, çimen, parlak kısımlar. Ayırmak yavaş gelir, ama her parça aradığında 60 parça yerine 10 parçanın içinde arama yaparsın. Büyük bir gerçek yapbozda tepsiler ya da kutu kapakları kullan. GameLake'te boştaki bir parça bıraktığın yerde kalır, böylece her renk grubunu tahtanın çevresinde kendi köşesine park edebilirsin.",
        },
      ],
    },
    {
      heading: "3. Resme bakmaya devam et",
      blocks: [
        {
          type: "p",
          text: "Örnek resim her renk grubunun nereye ait olduğunu söyler: gökyüzü üstte, su ve çimen alta yakın, parlak bir nesne bir kenarda. Yeni bir gruba her başladığında ona bir göz at. GameLake'in **Silik resim** seçeneği, bitmiş resmin soluk bir kopyasını tahtanın üstünde gösterir. Kolay'da açıktır, Orta ve Günlük'te açabilirsin, Zor'da ise yoktur.",
        },
      ],
    },
    {
      heading: "4. Sonra belirgin kısımları yap",
      blocks: [
        {
          type: "p",
          text: "Yüzler, yazılar, güçlü dış hatlar ve parlak, alışılmadık renkler kolay yerleşir, çünkü ait olabilecekleri tek bir yer vardır. GameLake'in sahnelerinde bu genellikle bir hayvanın yüzü, parlak bir çiçek ya da bir tekne olur. Önce bu ayrıntı adacıklarını bitir; yapboz daha küçük ve daha kolay bölgelere ayrılır.",
        },
      ],
    },
    {
      heading: "5. Yerleşmiş olanlardan dışa doğru ilerle",
      blocks: [
        {
          type: "p",
          text: "Çevresinde zaten iki ya da üç komşusu olan bir boşluğu doldurmak, açık alandaki bir boşluğu doldurmaktan çok daha kolaydır, çünkü parçanın birkaç tarafta renk olarak uyması ve aynı anda birkaç çıkıntıya oturması gerekir. Ortada yeni yamalar başlatmak yerine çerçeveden içe, bitmiş bölgelerden dışa doğru çalış.",
        },
      ],
    },
    {
      heading: "6. Sadece renkleri değil, şekilleri de oku",
      blocks: [
        {
          type: "p",
          text: "Bütün bir bölge tek renk olduğunda geriye kalan tek ipucu şekildir. Her parçanın dört tarafına bak: kaç çıkıntı, kaç girinti ve hangi sırayla. Solunda ve sağında girinti olan bir boşluk, bu iki tarafında da çıkıntı olan bir parçaya ihtiyaç duyar. Gökyüzü parçalarını \"karşılıklı iki çıkıntı\" ya da \"üç çıkıntı, bir girinti\" gibi gruplara ayırmak, her aramayı bir avuç adaya indirir.",
        },
        {
          type: "p",
          text: "GameLake'teki parçaları döndürmen gerekmez: hepsi doğru yönde gelir, yani gördüğün çıkıntı düzeni boşluğa uyması gereken düzenin ta kendisidir.",
        },
      ],
    },
    {
      heading: "7. Küçük grupları tahtanın dışında birleştir",
      blocks: [
        {
          type: "p",
          text: "Boştaki iki parça belli ki birbirine aitse (diyelim her biri bir nilüferin yarısı), nereye gittiklerini henüz bilmesen de onları hemen birleştir. Üç dört parçalık bir grubu yerleştirmek, onun herhangi bir parçasını tek başına yerleştirmekten çok daha kolaydır. GameLake'te boştaki bir parçayı eşinin yanına bırak, birbirine oturup tek parça gibi hareket ederler; sonra bütün grubu yerine bırak.",
        },
      ],
    },
    {
      heading: "8. En zor bölgeyi sona bırak",
      blocks: [
        {
          type: "p",
          text: "Büyük düz alanlar başta yavaştır, çünkü her parça aynı görünür ve onlarca parça vardır. Onları sona bırak: o zamana kadar yalnızca birkaç parça kalır, her boşluğun çevresinde komşular olur ve son parçalar neredeyse kendiliğinden yerleşir.",
        },
      ],
    },
    {
      heading: "9. Aramayı her seferinde tek yönden yap",
      blocks: [
        {
          type: "p",
          text: "Rastgele parça kapmak zaman kaybettirir. Bir boşluk seç ve doğru renk ile şekil için parçaları sırayla tara ya da bir parça seç ve onun boşluğu için tahtayı tara. Yarı yolda ikisi arasında geçiş yapma. Bir parça bir dakika içinde yerini bulamadıysa onu kenara koy ve devam et.",
        },
      ],
    },
    {
      heading: "10. Yavaş yavaş büyü ve ara ver",
      blocks: [
        {
          type: "p",
          text: "Hız pratikle gelir. Küçük bir yapbozla başla ve yukarıdaki alışkanlıklar doğal gelmeye başlayınca bir üst seviyeye geç. Dinlenmiş gözler de yardım eder: takıldıysan bir dakika başka yere bak; aradığın parça döndüğünde çoğu zaman gözüne çarpar.",
        },
        {
          type: "table",
          head: ["GameLake modu", "Parça", "Yardım"],
          rows: [
            ["Kolay", "12", "Silik resim açık, Kenarlar, Öğret"],
            ["Günlük", "30", "Silik resim (isteğe bağlı), Kenarlar, Öğret"],
            ["Orta", "35", "Silik resim (isteğe bağlı), Kenarlar, Öğret"],
            ["Zor", "63", "Kenarlar, Öğret (silik resim yok)"],
          ],
          caption:
            "GameLake'teki her yapboz resmi geniş, 4:3 oranlı bir sahnedir.",
        },
        {
          type: "p",
          text: "İyi bir süre için **Öğret**'i kullanmadan hızlıca bitir: üç yıldız için ikisi de gerekir. Takılırsan Öğret bir parçayı işaretler ve nereye gittiğini ve nedenini, bu rehberle aynı sırayı izleyerek söyler: köşeler, sonra kenarlar, sonra renkler.",
        },
      ],
    },
  ],
  faq: [
    [
      "Yapboz nedir?",
      "Birbirine kilitlenen birçok parçaya kesilmiş ve yeniden birleştirdiğin bir resim. Parçalar, komşularındaki uygun girintilere oturan yuvarlak çıkıntılarla bağlanır.",
    ],
    [
      "Yapboz yapmanın en hızlı yolu nedir?",
      "Köşe ve kenar parçalarından çerçeveyi kur, kalanları renge göre ayır, resmin belirgin kısımlarını tamamla, sonra düz alanları en sona bırakıp o parçaları şekle göre ayır.",
    ],
    [
      "Yapboza her zaman kenarlardan mı başlamalı?",
      "Dikdörtgen yapbozların çoğunda evet. Kenar parçalarını bulmak kolaydır, yalnızca çerçeveye gidebilirler ve biten çerçeve diğer parçalara bağlanacak bir yer verir.",
    ],
    [
      "Yapboz parçaları nasıl ayrılır?",
      "Önce türe göre (köşeler, kenarlar, orta parçalar), sonra renge ya da dokuya göre. Tek ve düz renkli alanlar için şekle göre ayır: çıkıntıların ve girintilerin sayısı ve yeri.",
    ],
    [
      "Yapbozu kim icat etti?",
      "İlk yapbozları 1760 civarında yaptığı genellikle kabul edilen kişi Londralı oymacı ve haritacı John Spilsbury'dir: coğrafya öğretmek için tahtaya yapıştırılıp sınırlar boyunca kesilmiş haritalar.",
    ],
    [
      "Online ücretsiz yapboz yapabilir miyim?",
      "Evet. GameLake'in yapbozları telefonda, tablette ya da bilgisayarda tarayıcından ücretsizdir; 12'den 63 parçaya kadar ve her gün yeni bir Günlük yapbozla.",
    ],
  ],
  related: [
    "how-to-do-a-jigsaw-puzzle",
    "sudoku-when-stuck",
    "block-puzzle-tips",
  ],
};

export default article;
