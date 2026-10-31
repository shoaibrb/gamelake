import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-solitaire",
  slug: "solitaire-nasil-kazanilir",
  game: "solitaire",
  title: "Solitaire Nasıl Kazanılır? İşe Yarayan 10 Strateji",
  seoTitle: "Solitaire Nasıl Kazanılır? 10 Strateji | GameLake",
  description:
    "Önce kapalı kartları aç, boş sütunları Papazlara sakla, kartları temel destelere göndermekte acele etme. Daha çok kazandıran 10 Klondike stratejisi.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Solitaire'de daha çok kazanmak için, özellikle en uzun sütunlarda, **kapalı kartları açmaya** odaklan. Desteden çekmek yerine masadaki hamleleri tercih et, bir sütunu yalnızca onu dolduracak bir **Papaz** hazırdayken boşalt ve başka kartları tutmak için hâlâ ihtiyacın olan kartları temel destelere göndermekte acele etme.",
  sections: [
    {
      heading: "Bazı oyunlar neden daha başlamadan kaybedilir",
      blocks: [
        {
          type: "p",
          text: "Klondike Solitaire'in her dağıtımı kazanılamaz. Bazen ihtiyacın olan kartlar, kusursuz oynasan bile hiçbir hamle dizisinin çözemeyeceği şekilde birbirinin altına gömülüdür. Bu yüzden kendini her oyuna göre değil, kazanılabilir oyunlardan kaçını bitirdiğine göre değerlendir.",
        },
        {
          type: "p",
          text: "GameLake'te bu sorun yok: her dağıtım sen görmeden önce bir bilgisayar çözücüsüyle kontrol edilir, yani kazanmanın her zaman bir yolu vardır. Takıldıysan sorun kartlarda değil, stratejide.",
        },
        {
          type: "p",
          text: "Dizilişte yeni misin? Kuralları da anlatan [Solitaire nasıl dizilir](/tr/rehberler/solitaire-nasil-dizilir/) rehberiyle başla.",
        },
      ],
    },
    {
      heading: "10 strateji",
      blocks: [
        {
          type: "h3",
          text: "1. Önce kapalı kartları aç",
        },
        {
          type: "p",
          text: "Solitaire'i zorlaştıran, masadaki 21 kapalı karttır. Birini açan her hamle sana yeni bilgi ve yeni seçenekler verir. İki hamle arasında seçim yapman gerekiyorsa gizli bir kartı açanı seç.",
        },
        {
          type: "h3",
          text: "2. En büyük sütunlar üzerinde çalış",
        },
        {
          type: "p",
          text: "En sağdaki sütunlar altıya kadar gizli kartla başlar. Onları erkenden açmak, soldaki kısa sütunları temizlemekten daha önemlidir, çünkü ihtiyacın olan kartların sıkışmış olma ihtimali en yüksek olan yer bu derin yığınlardır.",
        },
        {
          type: "h3",
          text: "3. Desteden önce masadan oyna",
        },
        {
          type: "p",
          text: "Desteden bir kart açmadan önce sütunlardaki bütün faydalı hamleleri yap. Deste nasılsa orada olacak; masayı yeniden düzenleme fırsatı ise ihtiyacın olan yere açık kartlardan birini oynadığında kaybolabilir.",
        },
        {
          type: "h3",
          text: "4. Dolduracak bir Papaz olmadan sütun boşaltma",
        },
        {
          type: "p",
          text: "Boş bir sütuna yalnızca Papaz konabilir. Hazırda Papaz yokken açılan boşluk boşa gider. Bunu tersinden planla: bir Papaz çıktığında ona bir sütun boşalt.",
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "kingSpace" },
          alt: "Solda boş bir masa sütunu, sağda üstünde sinek Kızı olan bir kupa Papazı. Bir ok, Papaz'ın ve dizisinin boş sütuna taşındığını gösteriyor.",
          caption:
            "Boş bir sütun yalnızca bir Papaz'ı ya da Papaz'la başlayan bir diziyi kabul eder.",
        },
        {
          type: "h3",
          text: "5. Doğru Papaz'ı seç",
        },
        {
          type: "p",
          text: "Boş bir sütun için seçebileceğin birden fazla Papaz varsa, bekleyen kartlara bak. Taşınmaya hazır kırmızı bir Kız varsa siyah bir Papaz ona yuva olur; ihtiyacın olan kartlar siyah Kızlarsa kırmızı bir Papaz seç.",
        },
        {
          type: "h3",
          text: "6. Kartları temel destelere göndermekte acele etme",
        },
        {
          type: "p",
          text: "As'lar ve 2'ler hemen yukarı gitmeli. Daha yükseklerde bir kartı temel desteye göndermeden önce düşün: masadaki kırmızı bir 5, gizli bir kartın önünü kapatan siyah bir 4'ü park edebileceğin tek yer olabilir. Güvenli bir kural: zıt renkteki bir küçük iki kartın ikisi de zaten temel destelerdeyse kartı yukarı gönder, çünkü o zaman üstüne hiçbir şey konması gerekmeyecek.",
        },
        {
          type: "h3",
          text: "7. Renkleri esnek tutan diziler kur",
        },
        {
          type: "p",
          text: "Bir kartı uyan iki karttan birine koyabiliyorsan (örneğin siyah bir 9'u kupa 10'una ya da karo 10'una), taşınması bir şeyin önünü açanı seç; genellikle gizli kartların üstünde duran 10'u.",
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "build" },
          alt: "İki kapalı kart ve maça Papazı, kupa Kızı, sinek Valesi ve karo 10'undan oluşan bir dizi içeren bir sütun. Yanındaki maça 9'u karo 10'unun üstüne taşınıyor.",
          caption:
            "Renkleri değişerek azalan sırayla dizmek: siyah 9 kırmızı 10'un üstüne gider.",
        },
        {
          type: "h3",
          text: "8. İşe yaradığında dizinin bir kısmını taşı",
        },
        {
          type: "p",
          text: "Bütün bir diziyi taşımak zorunda değilsin. Diziyi bölmek, örneğin uzun bir diziden yalnızca 9 ve 8'i başka bir 10'a taşımak, altlarındaki kartı bir temel deste ya da başka bir sütun için serbest bırakabilir.",
        },
        {
          type: "h3",
          text: "9. 3 kart çekmede destenin sırasını düşün",
        },
        {
          type: "p",
          text: "3 kart çekmede açık kartlardan bir kart oynamak, bir sonraki turda hangi kartların çıkacağını kaydırır. İhtiyacın olan bir kart üçlü bir grubun ortasında sıkışmışsa, şimdi bir açık kart oynamak sırayı değiştirir ve bir sonraki turda onu en üste getirebilir.",
        },
        {
          type: "h3",
          text: "10. Geri al ve Öğret'i öğrenmek için kullan",
        },
        {
          type: "p",
          text: "GameLake'te Geri al ve Öğret her zaman kullanılabilir. Öğrenmek için kullanırsan hile sayılmazlar: bir yol dene, bir yere varmazsa geri dön ve karşılaştır. Kısa sürede önemli hamleleri yardımsız fark etmeye başlarsın.",
        },
      ],
    },
    {
      heading: "Hamle kontrol listesi",
      blocks: [
        {
          type: "p",
          text: "Ne yapacağından emin değilsen bu listeden aşağı in ve uyan ilk şeyi oyna:",
        },
        {
          type: "ol",
          items: [
            "Her As'ı ya da 2'yi temel destelere gönder.",
            "Kapalı bir kartı açan bir masa hamlesi yap (önce en büyük sütun).",
            "Bir şeyin önünü açıyorsa boş bir sütuna Papaz taşı.",
            "Bir sonraki turda yukarıdakilerden birini hazırlayan bir masa hamlesi yap.",
            "İşe yarıyorsa bir açık kartı masaya ya da temel destelere oyna.",
            "Ancak ondan sonra desteden sıradaki kartı aç.",
          ],
        },
      ],
    },
    {
      heading: "Sık yapılan hatalar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Düşünmeden kart çekmek.** Masaya bakmadan desteden kart açmak, kazandıran bir hamleyi kaçırmanın en yaygın yoludur.",
            "**Boşuna sütun boşaltmak.** Dolduracak Papaz olmayan boş bir sütun işe yaramaz.",
            "**Her şeyi temel destelere göndermek.** Temel destelerdeki kartlar artık dizi kurmana yardım edemez.",
            "**Sağdaki sütunları görmezden gelmek.** Gizli kartların çoğu oradadır.",
          ],
        },
        {
          type: "p",
          text: "Bu fikirleri çalışmak için Kolay'la (1 kart çek) başla, sonra Orta ve Zor'u (3 kart çek) ya da o gün herkes için aynı olan ve kendi liderlik tablosu bulunan Günlük dağıtımı dene.",
        },
      ],
    },
  ],
  faq: [
    [
      "Her Solitaire oyunu kazanılabilir mi?",
      "Hayır. Bazı rastgele Klondike dağıtımları kusursuz oyunla bile kazanılamaz. GameLake'te her dağıtım önce bir çözücüyle kontrol edilir, yani sana verilen her oyun kazanılabilir.",
    ],
    [
      "Solitaire şans mı beceri mi?",
      "İkisi de. Bir oyunun kazanılabilir olup olmadığına dağıtım karar verir, ama iyi kararlar kazanılabilir oyunların rastgele oynamaktan çok daha fazlasını kazandırır.",
    ],
    [
      "Kartları her zaman temel desteye göndermeli misin?",
      "As'ları ve 2'leri evet. Daha yüksek kartları ise yalnızca masada zıt renkteki daha küçük bir kartı tutmak için onlara ihtiyacın olmayacaksa.",
    ],
    [
      "1 kart çekmek mi 3 kart çekmek mi daha kolay?",
      "1 kart çekmek. Her turda destedeki her kartı görürsün. 3 kart çekme, bazılarını oynamadıkça yalnızca her üç karttan birini gösterir.",
    ],
    [
      "En önemli Solitaire ipucu nedir?",
      "Fırsat buldukça, en büyük sütunlardan başlayarak kapalı kartları aç. Oyunların çoğunu tıkayan gizli kartlardır.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-set-up-solitaire",
    "how-to-win-minesweeper",
    "sudoku-when-stuck",
  ],
};

export default article;
