import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "solitaire-nasil-oynanir",
  game: "solitaire",
  title: "Solitaire Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "Solitaire Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Klasik Solitaire'in (Klondike) kurallarını öğren ve gerçek bir ilk oyunu hamle hamle izle: temel desteler, azalan dizme, deste ve boş sütunlar.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Solitaire'de 52 kartın hepsini, her tür için bir tane olmak üzere **dört temel desteye**, **As'tan Papaz'a** doğru taşımaya çalışırsın. Yedi sütunda **renkleri değişerek azalan** sırayla dizersin (siyah 7'nin üstüne kırmızı 6), açığa çıkardığın her kapalı kartı çevirirsin ve boş bir sütunu yalnızca bir **Papaz**'la doldurursun. Hamlen bittiğinde desteden kart açarsın.",
  sections: [
    {
      heading: "Ne yapmaya çalışıyorsun",
      blocks: [
        {
          type: "p",
          text: "Çoğu kişinin Solitaire dediği kart oyunu **Klondike**'tır. Tek başına, standart bir 52'lik desteyle oynanır. Her kart dört temel desteye ayrıldığında kazanırsın: bütün maçalar As'tan Papaz'a bir destede, bütün kupalar bir diğerinde ve böyle devam.",
        },
        {
          type: "p",
          text: "Başta 28 kart yedi sütuna (**masaya**) dağıtılır, her sütunun yalnızca en üstteki kartı açıktır; diğer 24 kart **destede** kapalı bekler. Gerçek kartlarla dağıtıyorsan [Solitaire nasıl dizilir](/tr/rehberler/solitaire-nasil-dizilir/) dağıtımı adım adım gösteriyor. Bu rehber sonrasını anlatıyor: kurallar ve hamle hamle oynanmış bir ilk oyun.",
        },
      ],
    },
    {
      heading: "Solitaire kuralları",
      blocks: [
        {
          type: "table",
          head: ["Nerede", "Ne yapabilirsin"],
          rows: [
            [
              "Temel desteler",
              "Her desteye bir As'la başla, sonra **aynı türden** 2, 3, 4… ekleyerek Papaz'a kadar çık.",
            ],
            [
              "Masa sütunları",
              "Bir kartı, **bir büyük** ve **zıt renkteki** açık bir kartın üstüne koy: kırmızı 10'un üstüne siyah 9.",
            ],
            [
              "Diziler",
              "Açık kartlardan oluşan bir diziyi, en üstteki kartı gittiği yere uyduğu sürece birlikte taşı.",
            ],
            [
              "Kapalı kartlar",
              "Bir sütundaki son açık kart gidince altındaki kartı aç.",
            ],
            [
              "Boş sütunlar",
              "Oraya yalnızca bir Papaz ya da Papaz'la başlayan bir dizi gidebilir.",
            ],
            [
              "Deste ve açık kartlar",
              "Desteden kartları açık kartlar yığınına çevir. Yalnızca en üstteki açık kart oynanabilir.",
            ],
          ],
          caption: "Bütün oyunu kapsayan altı kural.",
        },
        {
          type: "p",
          text: "İki ayrıntı yeni başlayanları yakalar. Birincisi, sütunlarda **renk sırayla değişir, tür önemli değildir**: kupa 8'i de karo 8'i de sinek 9'unun üstüne gidebilir. İkincisi, sıra sabittir: Papaz'ın üstüne Kız, Kız'ın üstüne Vale gelir ve sütunlarda bir As'ın üstüne hiçbir şey gelmez. As'ların yeri temel destelerdir.",
        },
        {
          type: "p",
          text: "Deste bitince açık kartlar yığınını ters çevir, yeniden deste olur. Klasik oyunda ve GameLake'te desteden istediğin kadar geçebilirsin. Vegas puanlaması gibi bazı puanlama sistemleri geçiş sayısını sınırlar.",
        },
      ],
    },
    {
      heading: "İlk oyunun, hamle hamle",
      blocks: [
        {
          type: "p",
          text: "İşte desteden kartları birer birer açan GameLake Kolay seviyesinden gerçek bir dağıtım. Aşağıdaki her hamle oyunun kendi kurallarıyla kontrol edildi; bir desteyle takip edebilir ya da sadece okuyabilirsin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Deste" },
              { from: 1, to: 1, text: "Açık kartlar" },
              { from: 3, to: 6, text: "Temel desteler" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "Yeni bir Solitaire dağıtımı. 1'den 7'ye sütunlarda K♠, 7♠, A♠, J♥, J♣, Q♦ ve A♣ açık. Oklar maça As'ını ve sinek As'ını temel destelere, karo Kızını maça Papazının üstüne gönderiyor.",
          caption:
            "Açılış pozisyonu. İki As da hemen evine gider, kırmızı Kız da siyah Papaz'ın üstüne oturur.",
        },
        {
          type: "ol",
          items: [
            "**A♠ temel desteye.** As'lar her zaman hemen yukarı gider. 3. sütunda bir 5♥ açılır.",
            "**A♣ temel desteye.** 7. sütunda bir 8♦ açılır.",
            "**Q♦, K♠'nin üstüne.** Siyah Papaz'ın üstüne kırmızı Kız. 6. sütunda bir K♣ açılır.",
            "**J♣, Q♦'nin üstüne.** Kırmızı Kız'ın üstüne siyah Vale; 1. sütundaki dizi büyüyor. 5. sütunda bir 6♦ açılır.",
            "**7♠, 8♦'nin üstüne.** 2. sütun tek kapalı kartını kaybeder ve bir 6♠ gösterir.",
            "**6♦, 7♠'nin üstüne.** 7. sütundaki dizi 8♦ 7♠ 6♦ olur ve 5. sütunda bir 6♣ açılır.",
            "**5♥, 6♠'nin üstüne.** 3. sütun son gizli kartını, bir J♠'yi açar.",
          ],
        },
        {
          type: "p",
          text: "Yedi hamle, yedi gizli kart açıldı ve desteye hiç dokunulmadı. Edinmen gereken alışkanlık bu: **önce sütunlara bak** ve ancak sunacakları bir şey kalmadığında kart çek.",
        },
        {
          type: "p",
          text: "Artık masada işe yarar bir şey kalmadı (Q♦ ve J♣, K♣'nin üstüne geçebilir ama bu yalnızca onların yerini değiştirir), yani sıra destede. İlk kart 7♥; gidecek yeri yok: siyah bir 8'e ihtiyacı var ve hiçbiri görünmüyor. Sonraki 5♠, 6♦'nin üstüne gider. Sonra As'ını bekleyen 2♥ ve 5♥'nin üstüne giden 4♠ gelir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Deste" },
              { from: 1, to: 1, text: "Açık kartlar" },
              { from: 3, to: 6, text: "Temel desteler" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "Birkaç hamle sonra aynı oyun. Maça ve sinek As'ları temel destelerde, kupa 2'si açık kartlarda; 1. sütunda K♠ Q♦ J♣, 2. sütunda 6♠ 5♥ 4♠ var ve 7. sütunda 8♦ 7♠ 6♦ 5♠ dizisinin altında beş kapalı kart duruyor.",
          caption:
            "Dokuz hamle ve dört kart çekme sonrası. 2♥ As'ını bekliyor; 7. sütun hâlâ beş kart saklıyor, yani sırada orayı kazmak var.",
        },
        {
          type: "p",
          text: "Buradan oyun aynı şekilde sürer: desteden kart açmaya devam et, uyanı oyna ve her gizli kart açıldığında bütün masaya yeniden bak. Bu dağıtım, GameLake'teki her dağıtım gibi kazanılabilir.",
        },
      ],
    },
    {
      heading: "Oyun nasıl biter",
      blocks: [
        {
          type: "ul",
          items: [
            "52 kartın hepsi temel destelere gittiğinde **kazanırsın**. Her kart açık ve deste boş olduğunda gerisi formalitedir: GameLake'te bir **Bitir** düğmesi çıkar ve her kartı senin yerine evine gönderir.",
            "Tek bir kart bile oynayamadan bütün desteden geçtiğinde **takılmışsındır**. Gerçek kartlarla o oyun biter; GameLake'te hamleleri geri alıp başka bir yol deneyebilirsin.",
          ],
        },
        {
          type: "tip",
          text: "Bir kartı temel desteye erken mi gönderdin? GameLake'te onu bir sütunun üstüne geri sürükleyebilirsin; yeni başlayanların çoğu bunu bilmez. Çoğu zaman takılmış bir oyunu açan hamle budur.",
        },
      ],
    },
    {
      heading: "Gerçek kartlarla tek başına Solitaire",
      blocks: [
        {
          type: "p",
          text: "Kurallar kâğıt bir desteyle de tamamen aynıdır. Birkaç şey işi kolaylaştırır:",
        },
        {
          type: "ul",
          items: [
            "Her açık kartı okuyabilmek için **sütunları aşağı doğru üst üste bindir**. Kapalı kartlar neredeyse üst üste durabilir.",
            "**Desteyi elinde tut** ve kartları birer birer (zor sürüm için üçer üçer) açık kartlar yığınına çevir.",
            "Başlamadan **kendinle ev kurallarında anlaş**: 1 kart mı 3 kart mı çekeceksin ve desteden kaç kez geçeceksin. İkisi de olur; sadece yarı yolda değiştirme.",
            "**Geri alma yok.** Gerçek kartlarla her hamle kesindir; bir kartı temel desteye göndermek gibi geri alınamayan hamlelerden önce dur ve düşün.",
          ],
        },
        {
          type: "p",
          text: "Karıştırılmış her dağıtım, kusursuz oynasan bile kazanılamaz; yani gerçek kartlarla kaybedilen bir oyun her zaman senin suçun değildir. GameLake'te çevrimiçi her dağıtım önce bir çözücüyle kontrol edilir.",
        },
      ],
    },
    {
      heading: "Kaçınılması gereken acemi hataları",
      blocks: [
        {
          type: "ul",
          items: [
            "**Sütunlara bakmadan kart çekmek.** Önce masa hamleleri, sonra deste.",
            "**Aynı renkte dizmek.** Kırmızı bir 5, ne kadar cazip olsa da kırmızı bir 6'nın üstüne gidemez.",
            "**Dolduracak Papaz yokken sütun boşaltmak.** O alanı yalnızca bir Papaz kullanabilir.",
            "**Sağdaki sütunları unutmak.** En çok kartı onlar saklar; 7. sütunda altıya kadar.",
          ],
        },
        {
          type: "p",
          text: "Daha fazlasına hazır mısın? [Solitaire nasıl kazanılır](/tr/rehberler/solitaire-nasil-kazanilir/), doğru Papaz'ı seçmekten kartları temel destelerden ne zaman geri tutacağına kadar on strateji içeriyor. Daha zor bir kart oyunu mu istersin? [Spider Solitaire](/tr/rehberler/spider-solitaire-nasil-oynanir/) ya da [FreeCell](/tr/rehberler/freecell-nasil-oynanir/) dene.",
        },
      ],
    },
  ],
  faq: [
    [
      "Solitaire adım adım nasıl oynanır?",
      "Yedi sütun dağıt (1'den 7'ye kart, üstteki kart açık) ve 24 kartı deste olarak tut. As'ları temel destelere gönder, sütunları renkleri değişerek azalan sırayla diz, serbest kaldıkça gizli kartları aç ve hamlen bitince desteden kart çek. Kazanmak için her türü As'tan Papaz'a diz.",
    ],
    [
      "Solitaire'de boş sütuna herhangi bir kart konabilir mi?",
      "Hayır. Klasik Klondike'ta boş bir sütuna yalnızca bir Papaz ya da Papaz'la başlayan bir dizi konabilir.",
    ],
    [
      "Sütunları dizerken tür önemli mi?",
      "Yalnızca renk önemlidir. Renkleri değişerek azalan sırayla dizersin, yani kupa 8'i de karo 8'i de siyah bir 9'un üstüne gidebilir. Tür yalnızca temel destelerde önemlidir.",
    ],
    [
      "Solitaire'de desteden kaç kez geçilebilir?",
      "Klasik Solitaire'de ve GameLake'te istediğin kadar. Vegas gibi bazı puanlama sistemleri bir ya da üç geçişle sınırlar.",
    ],
    [
      "Temel destelerden kart geri alınabilir mi?",
      "GameLake dahil pek çok sürüm izin verir: bir temel destenin en üstteki kartını uyduğu bir sütuna geri sürükle. Bazı katı ev kuralları gerçek kartlarla buna izin vermez.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
