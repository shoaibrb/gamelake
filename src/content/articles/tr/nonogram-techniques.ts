import type { TranslatedArticle } from "../types";

/*
 * Line diagrams copied verbatim from the English guide (checked there with solveLine).
 */

const article: TranslatedArticle = {
  source: "nonogram-techniques",
  slug: "nonogram-teknikleri",
  game: "nonograms",
  title: "Nonogram Teknikleri: Çakışmadan Kenar Mantığına",
  seoTitle: "Nonogram Teknikleri: Çakışmadan Kenar Mantığına | GameLake",
  description:
    "Temellerin ötesinde nonogram teknikleri: kenardan ve çarpıdan yapıştırma, karenin hangi bloğa ait olduğu, cıva, birleştirme, ayırma ve çelişkiler.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Çakışma tükendikten sonra sıradaki nonogram tekniklerinin hepsi zaten işaretlediğin karelerden başlar. Boyalı bir kareyi duvara ya da yanındaki çarpıya **yapıştır**, her boyalı karenin **hangi bloğa** ait olduğunu bul, aynı blok olmak zorunda olan iki boyalı kareyi **birleştir**, olamayacak ikisini **ayır** ve emin olmadığında bir kareyi dene ve bir **çelişki** ara.",
  sections: [
    {
      heading: "Başlamadan önce",
      blocks: [
        {
          type: "p",
          text: "Bu rehber, [Nonogram nasıl çözülür](/tr/rehberler/nonogram-nasil-cozulur/) rehberinin bıraktığı yerden devam ediyor. O rehber tam dolan çizgileri, çakışmayı, hiçbir bloğun ulaşamadığı kareleri çarpılamayı ve biten çizgileri anlatıyor. Burada zaten birkaç karesi işaretlenmiş çizgilere bakıyoruz; orta ve zor bir bulmacanın çoğu orada çözülür.",
        },
        {
          type: "p",
          text: "Çizimlerde krem kareler önceden boyanmış, gri çarpılar önceden çarpılanmış karelerdir; **açık yeşil kareler ve turuncu çarpılar yeni çıkarımlardır**. Kareler soldan, 1'den başlayarak sayılır. Her resim GameLake'in kendi Öğret'inin kullandığı çizgi çözücüyle kontrol edildi; yani açık yeşil ve turuncu kareler ipucunun kanıtladığının tam kendisidir, ne eksik ne fazla.",
        },
      ],
    },
    {
      heading: "Yapıştırma: duvara yakın boyalı bir kare",
      blocks: [
        {
          type: "p",
          text: "Tablonun kenarına, önüne ilk blok ve bir boşluk sığmayacak kadar yakın boyalı bir kare **ilk bloğa** ait olmak zorundadır. O blok kenardan daha solda başlayamaz, bu yüzden oradan en az tam uzunluğu kadar uzanmak zorundadır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#++......"],
            rowClues: ["4 2"],
          },
          alt: "İpucu 4 2 olan 10 karelik bir satır. 2. kare boyalıydı; 3. ve 4. kareler yeni boyandı.",
          caption:
            "2. kare boyalı, yani 4, 1. ya da 2. karede başlar. Her iki durumda da 2'den 4'e kadarki kareleri kaplar.",
        },
        {
          type: "p",
          text: "Çarpı da tam bir duvar gibi işler. Sıradaki satırda 1. ve 2. kareler bir çarpının önünde duruyor: 3 için fazla kısa, 2 de önce gelemez, yani boşturlar. O zaman boyalı 5. kare 3'ün parçası olmak zorundadır; 3, 4. ya da 5. karede başlar ve her zaman 6. kareyi kaplar. 3 en geç 7. karede bittiği için 2 de 8. ya da 9. karede başlamak zorundadır, yani her zaman 9. kareyi kaplar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**x.#+..+."],
            rowClues: ["3 2"],
          },
          alt: "İpucu 3 2 olan 10 karelik bir satır. 3. kare çarpılı, 5. kare boyalı. 1. ve 2. kareler yeni çarpılandı, 6. ve 9. kareler yeni boyandı.",
          caption:
            "Tek bir çarpı ve tek bir boyalı kare bu satırın dört karesini çözüyor.",
        },
      ],
    },
    {
      heading: "Bu kare hangi bloğun?",
      blocks: [
        {
          type: "p",
          text: "Birden fazla blok varken her boyalı kare için asıl soru, **hangi ipucu sayısına ait olduğudur**. Her bloğu sırayla dene ve diğerlerine yer bırakmayanları ele. Sahibini bildiğinde yapıştırma ve çakışma gerisini halleder.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["...x..++#."],
            rowClues: ["1 1 4"],
          },
          alt: "İpucu 1 1 4 olan 10 karelik bir satır. 4. kare çarpılı, 9. kare boyalı. 7. ve 8. kareler yeni boyandı.",
          caption:
            "9. kare bir 1 olamaz: o zaman 4'e ondan sonra yer kalmaz. Yani 4'ün parçasıdır ve 4 7., 8. ve 9. kareleri kaplamak zorundadır.",
        },
        {
          type: "p",
          text: "Böyle uzak uçtan çalışmayı unutmak kolaydır. İpuçları soldan sağa okunur, ama **son** blok da ilk bloğun sol duvara sıkışması kadar sağ duvara sıkışmıştır.",
        },
      ],
    },
    {
      heading: "Cıva: blok duvardan uzaklaşır",
      blocks: [
        {
          type: "p",
          text: "Bazen boyalı bir kare, **kenardaki** karenin boş olduğunu kanıtlar. Boyalı bir kare duvardan tam olarak ilk bloğun uzunluğu kadar uzaktaysa, o blok önüne sığamaz; bu yüzden onun içinden geçmek zorundadır ve o zaman 1. kareye geri uzanamaz. Ad, cıvanın bardağın kenarlarından geri çekilmesinden gelir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*..#......"],
            rowClues: ["3 2"],
          },
          alt: "İpucu 3 2 olan 10 karelik bir satır. 4. kare boyalı ve 1. kare yeni çarpılandı.",
          caption:
            "3, 4. kareden önce bir boşlukla 1'den 3'e karelere sığamaz, bu yüzden 4. kareyi kaplar. 2., 3. ya da 4. karede başladığı için asla 1. kareye ulaşmaz.",
        },
        {
          type: "tip",
          text: "Boyalı kare dizisi daha da sert iter. Aynı satırda 3. ve 4. karelerin boyalı olması da 1. kareyi eler, çünkü 3 ikisini de kaplamak zorundadır.",
        },
      ],
    },
    {
      heading: "Birleştirme: iki kare, tek blok",
      blocks: [
        {
          type: "p",
          text: "İki boyalı kare **aynı bloğa** ait olmak zorundaysa aralarındaki her kare de boyalıdır. En basit durum tek ipuçlu bir çizgidir, ama aradaki kareler bir bloğun sonunu ve bir sonrakinin başını gizleyemediği her durumda işler.",
        },
        {
          type: "diagram",
          diagram: { kind: "nonogram", rows: ["**.#++#.**"], rowClues: ["5"] },
          alt: "İpucu 5 olan 10 karelik bir satır. 4. ve 7. kareler boyalı. 5. ve 6. kareler yeni boyandı; 1., 2., 9. ve 10. kareler yeni çarpılandı.",
          caption:
            "4. ve 7. karelerin ikisi de 5'in parçası, yani 5. ve 6. kareler onlara katılır. Sonra 5'in yalnızca bir kare payı kalır, bu da iki ucu da eler.",
        },
      ],
    },
    {
      heading: "Ayırma: iki kare, iki blok",
      blocks: [
        {
          type: "p",
          text: "Ters kontrol: iki boyalı grubu birleştirmek **herhangi bir ipucundan uzun** bir blok yapacaksa aralarındaki kare boş olmak zorundadır. Bu ayırma genellikle hangi bloğun hangisi olduğunu söyler ve gerisi gelir.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: ["...##*#..."],
                rowClues: ["3 3"],
              },
              alt: "İpucu 3 3 olan 10 karelik bir satır. 4., 5. ve 7. kareler boyalı. 6. kare yeni çarpılandı.",
              caption:
                "6. kareyi boyamak 4'lük bir blok yapardı; 3 için fazla uzun. Çarpıla.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["**+##x#++*"],
                rowClues: ["3 3"],
              },
              alt: "Ayırmadan sonra aynı satır. İlk 3, 3'ten 5'e kareler, ikinci 3 de 7'den 9'a kareler olmak zorunda; bu yüzden 3., 8. ve 9. kareler yeni boyandı, 1., 2. ve 10. kareler yeni çarpılandı.",
              caption:
                "Artık ilk 3 yalnızca 3'ten 5'e, ikinci 3 de 7'den 9'a karelerde olabilir.",
            },
          ],
        },
      ],
    },
    {
      heading: "Basit çelişkiler: ya şöyle olsaydı?",
      blocks: [
        {
          type: "p",
          text: "Yukarıdakilerin hiçbiri işe yaramadığında tek bir olasılığı dene. Bir karenin boyalı olduğunu (ya da boyalı bir karenin belirli bir bloğa ait olduğunu) varsay ve çizgiyi sonuna kadar izle. Bu imkânsız bir şeye, yani yeri olmayan bir bloğa ya da hiçbir bloğun kaplayamadığı boyalı bir kareye götürüyorsa tersi doğru olmak zorundadır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.*#*****"],
            rowClues: ["2 1"],
          },
          alt: "İpucu 2 1 olan 10 karelik bir satır. 2. ve 5. kareler boyalı. 4. kare ve 6'dan 10'a kareler yeni çarpılandı.",
          caption:
            "Ya 5. kare 2'nin parçası olsaydı? O zaman hiçbir şey 2. kareyi kaplayamazdı. Yani 5. kare 1'dir; komşuları ve ondan sonraki her şey boştur.",
        },
        {
          type: "p",
          text: "Tek bir çizginin içinde bu güvenli ve hızlıdır. Bulmaca kitapları bütün tablo boyunca da çelişki kullanır: bir kareyi boya, sonuçlarını kestiği satırlar ve sütunlar boyunca izle ve bir şeyin bozulup bozulmadığına bak. İşe yarar, ama yavaştır ve kurşun kalem olmadan yanılmak kolaydır; iyi bir bulmaca da ona nadiren ihtiyaç duyar. **GameLake'teki hiçbir nonogram buna ihtiyaç duymaz**: her bulmaca yalnızca tek bir çizgiyle çalışan bir çözücüyle kontrol edilir, yani tahtada her zaman tek çizgilik bir çıkarım vardır.",
        },
      ],
    },
    {
      heading: "Zor bulmacalar için bir rutin",
      blocks: [
        {
          type: "ol",
          items: [
            "En büyük ipuçlarındaki çakışmaları boya; önce satırlar, sonra sütunlar.",
            "Bir kareyi her boyadığında ya da çarpıladığında, ondan geçen **diğer** çizgiye bak. Yeni bilgi oraya gider.",
            "İşaretli kareleri olan her çizgide her boyalı karenin hangi bloğa ait olduğunu sor. Sonra onu en yakın duvara ya da çarpıya yapıştır.",
            "Boyalı kare çiftlerine bak: tek blok olmak zorundaysalar birleştir, olamazlarsa ayır.",
            "Biten blokların iki yanını ve bütün ipuçları çizilmiş çizgileri çarpıla.",
            "Hâlâ takıldın mı? En az açık karesi olan çizgiyi seç ve bir \"ya şöyle olsaydı\" dene.",
          ],
        },
        {
          type: "p",
          text: "Bir dürtüye ihtiyaç duyduğunda GameLake'te **Öğret**'e dokun. Hops çizgiyi adlandırır, kareleri işaretler ve adımı bu sayfadaki fikirlerle açıklar: her zaman bazı kareleri kaplayan bir blok, yalnızca tek bir yere gidebilen bir blok, hiçbir bloğun ulaşamadığı kareler, yanına çarpı gereken tamamlanmış bir blok ya da daha zor durumlarda, karelerin ipucunun sığabileceği her şekilde boyalı (ya da boş) olduğu.",
        },
      ],
    },
  ],
  faq: [
    [
      "Nonogramda yapıştırma tekniği nedir?",
      "Tablonun kenarına ya da çarpılı bir kareye yakın boyalı bir kare en yakın bloğa ait olmak zorundadır ve o blok o kenarın ötesinde başlayamaz. Yani blok duvara yapışır ve kesin karelerini boyayabilirsin.",
    ],
    [
      "Nonogramda cıva nedir?",
      "Boyalı bir karenin kenardaki karenin boş olduğunu kanıtladığı özel bir durum: ilk blok boyalı kareden geçmek zorundadır, bu yüzden duvara geri uzanamaz.",
    ],
    [
      "Nonogramda birleştirme ve ayırma nedir?",
      "Birleştirme, aynı blok olmak zorunda olan iki boyalı kare arasındaki boşluğu doldurur. Ayırma ise onları birleştirmek ipucundan uzun bir blok yapacaksa aradaki kareyi çarpılar.",
    ],
    [
      "Nonogramda hiç tahmin etmek gerekir mi?",
      "İyi yapılmış bir bulmacada hayır. Bir kareyi deneyip çelişki bulmak tahmin değil mantıktır. GameLake'teki her nonogram buna gerek kalmadan tek çizgiyle çözülebilir.",
    ],
    [
      "Zor bir nonogramda takılınca ne yapmalıyım?",
      "Son işaretlerini kesen çizgilere dön, her boyalı karenin hangi bloğa ait olduğunu sor ve birleştirilecek ya da ayrılacak boşluklar ara.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "minesweeper-patterns",
    "sudoku-when-stuck",
  ],
};

export default article;
