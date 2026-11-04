import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-do-a-jigsaw-puzzle",
  slug: "yapboz-nasil-yapilir",
  game: "jigsaw",
  title: "Yapboz Nasıl Yapılır? Yeni Başlayanlar İçin Rehber",
  seoTitle: "Yapboz (Puzzle) Nasıl Yapılır? Rehber | GameLake",
  description:
    "Yapbozda yeni misin? Yapboz nedir, kaç parçayla başlanır, nasıl hazırlanır ve ayrılır ve her yapbozu bitirten adım adım sıra.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bir yapboz (puzzle) yapmak için her parçayı resimli yüzü yukarı gelecek şekilde çevir, **köşeleri ve düz kenarlı parçaları bulup çerçeveyi kur**, sonra **kalanları renk gruplarına ayır** ve en belirgin kısımlardan başlayarak resmi bölge bölge doldur. Yeni başlayanlar küçük bir yapbozla, iyi aydınlatılmış düz bir yüzeyle ve kutudaki (ya da ekrandaki) resmi yakınlarında tutarak en iyi sonucu alır.",
  sections: [
    {
      heading: "Yapboz nedir?",
      blocks: [
        {
          type: "p",
          text: "Yapboz, birbirine kilitlenen küçük parçalara kesilmiş ve senin yeniden birleştirdiğin bir resimdir. Parçaların çoğu komşularına yuvarlak **çıkıntılar** (dışarı taşan kısımlar) ve **girintiler** (onların oturduğu boşluklar) ile bağlanır. Her parçanın tam bir yeri vardır, yani resim yeniden bütün olduğunda yapboz biter.",
        },
        {
          type: "diagram",
          diagram: { kind: "jigsaw", layout: "kinds" },
          alt: "Yan yana üç yapboz parçası: iki düz kenarlı bir köşe parçası, bir düz kenarlı bir kenar parçası ve dört tarafında çıkıntı ve girinti olan bir orta parça. Düz kenarlar açık yeşille işaretli.",
          caption:
            "Üç parça türü. Düz kenarlar, bir parçanın nereye ait olduğunun ilk ipucudur.",
        },
        {
          type: "p",
          text: "İngilizce adı (jigsaw), bir zamanlar ahşap yapbozları kesmek için kullanılan ince testerelerden gelir; 1760 civarında Londra'da yapılan ilk yapbozlar, coğrafya öğretmek için kesilmiş haritalardı. Bugün çoğu basılı kartondur ve giderek artan bir kısmı da GameLake'in ücretsiz online yapbozları gibi ekranlarda oynanır.",
        },
      ],
    },
    {
      heading: "İlk yapbozunu seçmek",
      blocks: [
        {
          type: "p",
          text: "En önemlisi parça sayısıdır, ama bir yapbozu zorlaştıran tek şey o değildir. Bol farklı renk ve nesneli net bir resim, büyük düz gökyüzü, deniz ya da kar alanları olan bir resimden çok daha kolaydır, çünkü düz alanlar sana şekillerden başka ipucu bırakmaz.",
        },
        {
          type: "ul",
          items: [
            "**Küçük başla.** Kâğıt yapbozda birkaç yüz parça rahat bir ilk projedir; online'da bir düzineden birkaç düzineye kadar parça iyi bir ilk oturumdur.",
            "Ayrı nesneleri olan **kalabalık, renkli bir resim seç**: hayvanlar, binalar, tekneler, çiçekler.",
            "Birkaç yapboz bitirene kadar **büyük düz alanlardan, renk geçişlerinden ve tekrarlanan desenlerden kaçın**.",
            "**Yavaş yavaş büyü.** Bir yapboz kolay gelmeye başlayınca bir sonrakinde parça sayısını kabaca ikiye katla.",
          ],
        },
        {
          type: "p",
          text: "GameLake'in modları da aynı merdiveni izler. Her resim, parçalardan oluşan bir tabloya kesilmiş geniş, resimli bir sahnedir:",
        },
        {
          type: "table",
          head: ["Mod", "Tablo", "Parça", "Kenar parçası", "Silik resim"],
          rows: [
            ["Kolay", "4 × 3", "12", "10", "Açık"],
            ["Günlük", "6 × 5", "30", "18", "İsteğe bağlı"],
            ["Orta", "7 × 5", "35", "20", "İsteğe bağlı"],
            ["Zor", "9 × 7", "63", "28", "Yok"],
          ],
          caption:
            "Kenar parçaları dört köşe artı kenarlardır. Küçük bir tahtada parçaların çoğu kenar parçasıdır; büyük bir tahtada ise çoğu orta parçadır.",
        },
      ],
    },
    {
      heading: "Alanını hazırla",
      blocks: [
        {
          type: "p",
          text: "Masada yapılan bir yapboz için biraz hazırlık sonradan çok arama zahmetinden kurtarır:",
        },
        {
          type: "ul",
          items: [
            "Etrafında ayrılmış yığınlara yer olan, **bitmiş yapbozdan büyük düz bir yüzey**.",
            "**İyi ve eşit bir ışık.** Gölgeler ve parlamalar benzer renkleri aynı gösterir.",
            "Parçaları kımıldatmadan görebileceğin yerde **kutu kapağı ya da bir resim**.",
            "Renk gruplarını ayrı tutmak için **birkaç tepsi, tabak ya da kapak**.",
            "Yapboz bitmeden taşınması gerekecekse altına koyacağın bir tahta ya da rulo bir mat, onu dağıtmadan kaldırmanı sağlar.",
          ],
        },
        {
          type: "p",
          text: "Telefonda ya da bilgisayarda hazırlık senin yerine yapılmıştır. GameLake'te tahta ekranına sığar, boştaki parçalar kaydırarak gezebileceğin bir tepside bekler ve resim, tahtanın üstünde soluk bir kopyasını gösteren **Silik resim** ile bir dokunuş uzaktadır.",
        },
      ],
    },
    {
      heading: "Adım adım: bir yapboz nasıl birleştirilir",
      blocks: [
        {
          type: "ol",
          items: [
            "**Her parçanın yüzünü yukarı çevir.** Göremediğini ayıramazsın. Ekranda parçalar zaten yüzü yukarı ve doğru yönde gelir.",
            "**Köşeleri bul.** İki düz kenarları vardır ve yalnızca dört tanedirler.",
            "**Kenar parçalarını topla** (bir düz kenar) ve onları çerçeve halinde birleştir. Çerçeve sana resmin boyutunu söyler ve diğer her parçaya tutunacak bir yer verir.",
            "**Orta parçaları renge göre** kabaca gruplara **ayır**: gökyüzü, su, çimen, parlak ayrıntılar.",
            "Resmi harita olarak kullanarak **önce belirgin kısımları doldur**: yüzler, yazılar, güçlü dış hatlar ve parlak renkler.",
            "**Yerleşmiş olanlardan dışa doğru ilerle.** İki ya da üç yanında komşusu olan bir boşluğu doldurmak boş bir alanı doldurmaktan çok daha kolaydır.",
            "**Düz alanları sona bırak** ve o parçaları şekle göre ayır: her taraftaki çıkıntıları ve girintileri say.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "jigsaw",
            layout: "board",
            cols: 7,
            rows: 5,
            placed: "frame",
            highlight: [8, 12],
          },
          alt: "20 kenar parçasından oluşan bütün çerçevesi yerinde olan 7'ye 5'lik bir yapboz tahtası; üstte gökyüzü, yanlarda su, altta çimen. 15 orta yer boş ve üstteki iki iç köşe açık yeşille çevrili.",
          caption:
            "Çerçevesi bitmiş Orta boyutta bir tahta. İç köşelerdeki çevrili boşluklar yerleşmiş iki parçaya değiyor, bu yüzden sıradaki en kolay parçalar onlar.",
        },
        {
          type: "tip",
          text: "Belli ki birbirine ait olan boştaki iki parçayı, nereye gittiklerini bilmeden önce birleştirebilirsin. GameLake'te birini eşinin yanına bırak, birbirine oturup tek parça gibi hareket ederler.",
        },
      ],
    },
    {
      heading: "Takıldığında",
      blocks: [
        {
          type: "ul",
          items: [
            "**Yöntem değiştir.** Bir boşluğa uyan parçayı arıyordun, şimdi bir parça al ve onun boşluğunu ara.",
            "**Sadece renge değil, şekle de bak.** İki yanında girinti olan bir boşluk, o iki tarafında da çıkıntı olan bir parçaya ihtiyaç duyar.",
            "**Kısa bir ara ver.** Dinlenmiş gözlerle dönmek çoğu zaman yeter.",
            "**Resmi kullan.** GameLake'te Silik resim'i aç (Kolay'da hep açıktır), yalnızca düz kenarlı parçaları görmek için **Kenarlar**'a dokun ya da Hops'un bir parçayı işaretleyip nereye gittiğini göstermesi için **Öğret**'e dokun.",
          ],
        },
        {
          type: "p",
          text: "Temeller kolay gelmeye başlayınca sıradaki adım hızdır. [Yapboz nasıl daha hızlı yapılır](/tr/rehberler/yapboz-nasil-daha-hizli-yapilir/) bunun için on ipucu veriyor; GameLake'te Öğret'i kullanmadan hızlı bir bitiş üç yıldız kazandırır: Kolay'da parça başına yaklaşık 6 saniye, Orta ve Günlük'te 7, Zor'da 8.",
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
      "Yapboz yapmanın ilk adımı nedir?",
      "Bütün parçaların yüzünü yukarı çevir, sonra dört köşeyi ve düz kenarlı parçaları bulup çerçeveyi kur.",
    ],
    [
      "Yeni başlayan biri kaç parçayla başlamalı?",
      "Bir iki oturumda bitirebileceğin bir yapbozla: kâğıtta birkaç yüz parça, online'da 12 ila 35 parça. Renkli, kalabalık bir resim her boyutu kolaylaştırır.",
    ],
    [
      "Yapboza İngilizcede neden jigsaw denir?",
      "Ahşap yapbozları kesmek için kullanılan ince testerelerden dolayı. 1760 civarındaki en eski yapbozlar, tahtaya yapıştırılıp sınırlar boyunca kesilmiş haritalardı.",
    ],
    [
      "GameLake yapbozlarında parçaları döndürmek gerekir mi?",
      "Hayır. Her parça zaten doğru yöndedir, yani yalnızca nereye gittiğini bulman gerekir.",
    ],
  ],
  related: [
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
