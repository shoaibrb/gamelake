import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "freecell-strategy",
  slug: "freecell-taktikleri",
  game: "freecell",
  title: "FreeCell Taktikleri: (Neredeyse) Her El Nasıl Kazanılır?",
  seoTitle: "FreeCell Taktikleri: Neredeyse Her Eli Kazan | GameLake",
  description:
    "FreeCell'de neredeyse her el kazanılabilir. Önce planla, As'ları kurtar, boş hücreleri boş tut, boş sütun için savaş ve uzun serileri taşı. Çizimlerle.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "FreeCell'de neredeyse her el kazanılabilir: özgün Windows sürümündeki 32.000 elden yalnızca **11982 numara** imkânsızdır. Kazanmak için **hamle yapmadan önce planla**, önce **As'ları ve küçük kartları** çıkar, **boş hücreleri idareli** kullan ve bir **boş sütun** açmaya çalış; boş sütun, aynı anda taşıyabileceğin kart sayısını ikiye katladığı için her boş hücreden değerlidir.",
  sections: [
    {
      heading: "Her FreeCell oyunu kazanılabilir mi?",
      blocks: [
        {
          type: "p",
          text: "Neredeyse. FreeCell bununla ünlüdür: her kart açıkken ve dört boş hücreyle, numaralandırılmış 32.000 klasik Windows elinin **yalnızca biri** çözülemez: **11982 numaralı el**. Çok daha büyük el kümeleri üzerinde yapılan bilgisayar çalışmaları başka imkânsız eller de buldu, ama son derece nadirdirler.",
        },
        {
          type: "p",
          text: "Yani bir FreeCell oyununu kaybettiğinde bu neredeyse kesinlikle bir şanssızlık değil, bir planlama sorunudur; oyunu tatmin edici yapan da tam olarak budur. GameLake'teki her el ilk 600 klasik numaradan gelir ve hepsi kazanılabilir.",
        },
      ],
    },
    {
      heading: "Taktikler",
      blocks: [
        {
          type: "h3",
          text: "1. İlk hamlenden önce bütün eli oku",
        },
        {
          type: "p",
          text: "Hiçbir şey gizli değildir, bu yüzden ilk dakika en değerli olanıdır. Dört As'ı ve 2'leri bul, her birinin üstünde kaç kart olduğunu say ve boşaltabileceğin kısa bir sütun ara. Sonra bir karta dokunmadan önce ilk birkaç hamleyi planla.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { up: ["J♦", "K♦", "2♠", "4♣", "3♠", "6♦", "6♠"] },
              { up: ["2♦", "K♣", "K♠", "5♣", "10♦", "8♠", "9♣"] },
              { up: ["9♥", "9♠", "9♦", "10♠", "4♠", "8♦", "2♥"] },
              { up: ["J♣", "5♠", "Q♦", "Q♥", "10♥", "Q♠", "6♥"] },
              { up: ["5♦", "A♦", "J♠", "4♥", "8♥", "6♣"] },
              { up: ["7♥", "Q♣", "A♠", "A♣", "2♣", "3♦"] },
              { up: ["7♣", "K♥", "A♥", "4♦", "J♥", "8♣"] },
              { up: ["5♥", "3♥", "3♣", "7♠", "7♦", "10♣"] },
            ],
            warn: ["c4.1", "c5.2", "c5.3", "c6.2"],
            numbers: true,
          },
          alt: "Dört As'ı turuncu halkalı 1 numaralı FreeCell eli: 5. sütunda dört kartın altında karo As'ı, 6. sütunda iki kartın altında sinek As'ı ve hemen altında maça As'ı, 7. sütunda üç kartın altında kupa As'ı.",
          caption:
            "1 numaralı elin As'ları. Başlangıç yeri belli: 6. sütun, yalnızca iki kartın altında iki As.",
        },
        {
          type: "h3",
          text: "2. Önce As'ları ve küçük kartları kurtar",
        },
        {
          type: "p",
          text: "Oyun kaybettiren şey derine gömülmüş küçük kartlardır: A♦ evine gidene kadar hiçbir karo yukarı çıkamaz. Her erken hamleyi bir As'ı ya da 2'yi açığa çıkarmaya yönelt. 1 numaralı elde 6. sütundaki 3♦ ve 2♣'yi boş hücrelere koymak üç kartı birden evine gönderir (o açılış için [FreeCell nasıl oynanır](/tr/rehberler/freecell-nasil-oynanir/) rehberine bak).",
        },
        {
          type: "h3",
          text: "3. Boş hücrelere pahalı bir şey gibi davran",
        },
        {
          type: "p",
          text: "Boş hücreyi doldurmak kolay, boşaltmak zordur: içindeki kart tam doğru yeri bekler. Dolan her hücre taşıyabileceğin serileri de kısaltır. Bir hücreyi ancak seni açıkça bir küçük karta yaklaştırıyorsa kullan ve seni yalnızca tek kart taşımaya mahkûm eden **son** hücreyi doldururken çok dikkatli ol.",
        },
        {
          type: "h3",
          text: "4. Boş sütun için savaş",
        },
        {
          type: "p",
          text: "Boş bir sütun herhangi bir kartı ya da seriyi alır ve taşıyabileceğin serinin boyunu **ikiye katlar**. Dört boş hücreyle 5 kart taşıyabilirsin; bir boş sütun ekle, 10 olur. Bu yüzden kısa sütunları (5'ten 8'e sütunlar altı kartla başlar) erken temizlemeye değer ve bir sütun boşaldıktan sonra, büyük bir şeyin önünü açmıyorsa onu tek bir kartla doldurma.",
        },
        {
          type: "table",
          head: ["Elinde olan", "Taşıyabileceğin en uzun seri"],
          rows: [
            ["4 boş hücre, boş sütun yok", "5 kart"],
            ["2 boş hücre, 1 boş sütun", "6 kart"],
            ["4 boş hücre, 1 boş sütun", "10 kart"],
            ["0 boş hücre, 2 boş sütun", "4 kart"],
          ],
          caption: "(boş hücre + 1) × her boş sütun için 2.",
        },
        {
          type: "h3",
          text: "5. Bütün serileri tek seferde taşı",
        },
        {
          type: "p",
          text: "Bir seriyi boş hücreler üzerinden kart kart geçirmen gerekmez: yerin varsa tek seferde taşı ve adımları oyuna bırak. Bunu yapmadan önce, özellikle hücreler kısmen doluyken, sınırı kontrol et.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ card: "Q♣" }, {}, {}, {}],
            topLabels: [{ from: 0, to: 3, text: "Boş hücreler: 3 boş" }],
            columns: [
              { up: ["4♥", "10♥"] },
              { up: ["K♦", "9♠", "8♥", "7♣", "6♦"] },
            ],
            ring: ["c1.1-"],
            arrows: [["c1.1", "c0+"]],
            note: "4 kart, 3 boş hücre: (3 + 1) × 1 = 4. Olur.",
          },
          alt: "Bir boş hücrede sinek Kızı var, üçü boş. Maça 9'u, kupa 8'i, sinek 7'si ve karo 6'sından oluşan bir seri halkalı ve bir ok onu yandaki sütundaki kupa 10'unun üstüne taşıyor.",
          caption:
            "Üç boş hücreyle (ve başka yerde boş sütun yokken) tam dört kart taşıyabilirsin. Bir hücre daha dolu olsaydı bu hamle imkânsız olurdu.",
        },
        {
          type: "h3",
          text: "6. Boş sütunları uzun serilerle, tercihen Papaz'dan başlayarak doldur",
        },
        {
          type: "p",
          text: "Papaz başka bir kartın üstüne asla gidemez, bu yüzden bir sütunun en dibindeki Papaz tam yerindedir. Boş bir sütunu doldurduğunda Papaz'la başlayan uzun bir seri idealdir: bir daha hiç taşınması gerekmez.",
        },
        {
          type: "h3",
          text: "7. Küçük kartları gömme",
        },
        {
          type: "p",
          text: "Bir sütuna kart koymadan önce altında ne olduğuna bak. Bir 2'nin üstüne uzun bir seri kurmak, o bütün seriyi ileride yeniden taşıman gerektiği anlamına gelir. Yalnızca büyük kartlar tutan sütunların üstüne dizmeyi tercih et.",
        },
        {
          type: "h3",
          text: "8. Kartları evine göndermekte acele etme",
        },
        {
          type: "p",
          text: "Temel destesindeki kırmızı bir 6 artık siyah bir 5'i tutamaz. GameLake kartları ancak artık gerek kalmadığında otomatik olarak evine gönderir; diğerlerini yalnızca açıkça işe yarıyorsa elle gönder. Fazla hızlı davrandıysan bir temel destenin en üstteki kartını bir sütunun üstüne geri sürükleyebilirsin.",
        },
        {
          type: "h3",
          text: "9. Geri al ve Hops'a sor",
        },
        {
          type: "p",
          text: "Şans olmadığı için Geri al bir öğrenme aracıdır: bir plan tıkandığında onu seçtiğin yere geri dön ve diğer dalı dene. GameLake 60 hamleye kadar saklar. **Öğret**'te Hops iyi bir hamleyi yakar ve açıklar, örneğin hangi gömülü küçük kartı çıkardığını; ayrıca elin hâlâ kazanılabildiğini bir çözücüyle kontrol eder.",
        },
      ],
    },
    {
      heading: "Hızlı bir kontrol listesi",
      blocks: [
        {
          type: "ol",
          items: [
            "Gönderebildiğin her As'ı ya da 2'yi evine gönder.",
            "Mümkünse boş hücre kullanmadan bir As'ı ya da küçük bir kartı açığa çıkaran bir hamle yap.",
            "Kısa bir sütunu boşalt ya da boşalmasına tek kart kalacak hale getir.",
            "Boş hücreleri yalnızca açık bir kazanç için kullan ve elinden geldiğince en az birini boş tut.",
            "Boş bir sütunu uzun bir seriyle, tercihen Papaz'la başlayanla doldur.",
          ],
        },
        {
          type: "p",
          text: "Planlamayı çalışmak için Kolay'la başla, sonra Orta, Zor ve Günlük'e geç. FreeCell'in gizli kartlı akrabaları için [Solitaire nasıl kazanılır](/tr/rehberler/solitaire-nasil-kazanilir/) ve [Spider Solitaire taktikleri](/tr/rehberler/spider-solitaire-taktikleri/) rehberlerine bak.",
        },
      ],
    },
  ],
  faq: [
    [
      "Her FreeCell oyunu kazanılabilir mi?",
      "Neredeyse. 32.000 klasik Windows elinden yalnızca 11982 numara kazanılamaz. Daha büyük kümelerde de imkânsız eller var, ama son derece nadirdir. GameLake'teki her el kazanılabilir.",
    ],
    [
      "En zor FreeCell eli hangisi?",
      "Ünlü olanı 11982 numaradır, çünkü özgün 32.000 el içindeki tek imkânsız eldir. Kazanılabilir eller arasında zorluk, küçük kartların ne kadar derine gömüldüğüne bağlıdır; GameLake'te Zor seviye, bir çözücünün en zor bulduğu elleri seçer.",
    ],
    [
      "Boş sütun boş hücreden daha mı iyi?",
      "Evet. Boş hücre tek kart tutar; boş sütun ise herhangi bir seriyi tutar ve aynı anda taşıyabileceğin kart sayısını ikiye katlar.",
    ],
    [
      "FreeCell'de ilk ne yapmalı?",
      "Bütün ele bak. As'ları ve 2'leri bul, üstlerindeki kartları say ve boş hücreleri boş tutarak onları serbest bırakacak hamleleri planla.",
    ],
    [
      "FreeCell şans mı beceri mi?",
      "Neredeyse tamamen beceri. Her kart baştan görünür ve neredeyse her el kazanılabilir, yani sonuç planlamaya bağlıdır.",
    ],
  ],
  related: [
    "how-to-play-freecell",
    "spider-solitaire-strategy",
    "how-to-win-solitaire",
  ],
};

export default article;
