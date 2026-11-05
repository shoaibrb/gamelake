import type { TranslatedArticle } from "../types";

/** The original layout: eight rows, two each of four colours (drawn here as GameLake shells). */
const classic = [
  "............",
  "............",
  "aaaaaaaaaaaa",
  "aaaaaaaaaaaa",
  "ffffffffffff",
  "ffffffffffff",
  "cccccccccccc",
  "cccccccccccc",
  "bbbbbbbbbbbb",
  "bbbbbbbbbbbb",
];

const article: TranslatedArticle = {
  source: "brick-breaker-history",
  slug: "blok-kirma-oyunu-tarihi",
  game: "brickbreaker",
  title: "Blok Kırma Oyununun Tarihi: Atari Salonundan Telefona",
  seoTitle: "Blok Kırma Oyunu Tarihi: İlkini Kim Yaptı? | GameLake",
  description:
    "Blok kırma oyunları nereden geldi: 1976'nın atari salonu oyunu, Steve Wozniak'ın prototipi, çoklu top, güçlendirmeler ve türe adını veren telefon oyunu.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "İlk blok kırma oyunu, **Mayıs 1976**'da çıkan ve **Nolan Bushnell ile Steve Bristow**'un tasarladığı bir atari salonu oyunuydu; ilk prototipini Steve Jobs'un yardımıyla **Steve Wozniak** yaptı. İki kişilik raket oyununu bir tuğla duvarına karşı tek kişilik bir oyuna çevirdi. Çoklu top 1978'de, güçlendirmeler 1980'lerde geldi; 1999'daki bir telefon sürümü de türe bugün çoğu kişinin kullandığı İngilizce adı verdi: brick breaker, yani blok kırma.",
  sections: [
    {
      heading: "1976'nın atari salonu oyunu",
      blocks: [
        {
          type: "p",
          text: "Atari, Breakout'u Mayıs 1976'da atari salonlarına sundu. Tasarımcıları Nolan Bushnell ve Steve Bristow, şirketi büyüten zıplayan toplu raket oyunlarının tek kişilik bir sürümünü istiyordu: ikinci bir oyuncu yerine bir duvara karşı oynarsın.",
        },
        {
          type: "p",
          text: "Duvar **sekiz sıra** tuğladan oluşuyordu: aşağıdan yukarıya ikişer sıra sarı, yeşil, turuncu ve kırmızı. Alt sıralardaki tuğlalar üsttekilerden daha az puan değerindeydi. Ekranın kendisi siyah beyazdı: renkler, monitörün üstüne yapıştırılmış renkli film şeritlerinden geliyordu.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: classic,
            ball: [70, 230],
            paddle: 150,
            maxWidth: 320,
          },
          alt: "Sekiz dolu tuğla sırasından oluşan bir saha: en üstte iki pembe sıra, sonra iki turuncu, iki yeşil ve en altta iki sarı sıra; altlarında bir inci ve bir kütük.",
          caption:
            "Sekiz sıralı orijinal düzen (dört rengin her birinden iki sıra), GameLake'in kabuklarıyla çizildi.",
        },
        {
          type: "p",
          text: "Oyun, blok kırma oyunlarının hâlâ kullandığı kuralları da getirdi. Top oynadıkça hızlanıyordu (belli sayıda vuruştan sonra ve üst sıralara ilk ulaştığında); top tavana kadar delip geçtiğinde de raket yarı boyuna küçülüyordu.",
        },
      ],
    },
    {
      heading: "İlk prototipi kim yaptı?",
      blocks: [
        {
          type: "p",
          text: "Hikâyenin en bilinen kısmı prototiptir. O sırada Hewlett-Packard'da çalışan Steve Wozniak, onu atari şirketinde çalışan arkadaşı Steve Jobs'un yardımıyla tasarladı. Anlaşma, tasarımın 50'nin altında tasarruf ettiği her çip için bir prim ödüyordu. Wozniak'ın tasarımı yaklaşık 44 çip kullanıyordu, şaşırtıcı derecede az; ama o kadar sıkışıktı ki fabrikada üretmek zordu ve üretim makinesi sonunda yaklaşık 100 çip kullandı.",
        },
        {
          type: "p",
          text: "Paranın nasıl paylaşıldığı ünlü bir dipnot oldu: Wozniak daha sonra 350 dolar aldığını ve kararlaştırılan ücretin 700 dolar olduğuna inandığını söyledi. Oyun salonlara çıkmadan birkaç hafta önce, Nisan 1976'da, iki Steve Apple'ı kurmuştu.",
        },
      ],
    },
    {
      heading: "Çoklu top, güçlendirmeler ve 1980'ler",
      blocks: [
        {
          type: "ul",
          items: [
            "**1978**: bir devam oyunu aynı anda birden fazla topla oynamayı ekledi; bu, bütün çoklu top güçlendirmelerinin atasıdır.",
            "**1978**: bir ev konsolu sürümü oyunu oturma odalarına taşıdı.",
            "**1986**: Taito'nun Arkanoid'i raketi bir uzay gemisine çevirdi ve oyunu değiştiren düşen kapsüller ekledi: daha uzun bir raket, daha yavaş bir top, yapışkan bir raket, fazladan toplar ve lazerler. Bu liste hâlâ blok kırma güçlendirmelerinin standart setidir.",
          ],
        },
        {
          type: "p",
          text: "Japonya'da bu türün tamamına basitçe \"blok kırma\" (*burokku kuzushi*) denir. 1980'lerin sonundan itibaren ev bilgisayarlarında ve konsollarda el yapımı bölümleri, birkaç vuruşta kırılan sağlam tuğlaları ve hiç kırılamayan tuğlaları olan yüzlerce sürümü çıktı.",
        },
      ],
    },
    {
      heading: "Telefonlar bu oyunu nasıl \"blok kırma\" yaptı",
      blocks: [
        {
          type: "p",
          text: "1999 civarında Brick Breaker adlı bir sürüm BlackBerry cihazlarında yüklü olarak geldi ve birçok kişi için oynadıkları ilk blok kırma oyunu oldu. O günden beri \"brick breaker\" (tuğla kırma) ve \"block breaker\" (blok kırma) bu tür oyunların gündelik adı oldu. Türkçede de en çok \"blok kırma\", \"tuğla kırma\" ya da \"blok kırıcı\" diye anılır.",
        },
        {
          type: "p",
          text: "Arama motorları da bu akıma katıldı: Mayıs 2013'te, orijinal oyunun 37. yıl dönümü için Google görsel arama sonuçlarını oynanabilir bir tuğla duvarına çevirdi.",
        },
      ],
    },
    {
      heading: "GameLake'in sürümü neyi korur, neyi ekler",
      blocks: [
        {
          type: "table",
          head: ["Fikir", "Nereden geliyor", "GameLake'te"],
          rows: [
            [
              "Topu yönlendiren raket",
              "1976",
              "Kütükteki nokta açıyı belirler, yaklaşık 62°'ye kadar",
            ],
            ["Hızlanan top", "1976", "Her blokla biraz daha hızlı"],
            [
              "Renkli tuğla sıraları",
              "1976",
              "Altı renkte kabuklar, bir de Klasik görünüm",
            ],
            ["Birden fazla top", "1978", "Üç inci güçlendirmesi"],
            [
              "Düşen güçlendirmeler",
              "1986",
              "Uzun kütük, Üç inci, Yavaş inci, Yapışkan kütük, Lazer kaplumbağa",
            ],
            [
              "Sağlam ve kırılmaz tuğlalar",
              "1980'ler",
              "Taşlar (2 vuruş), buz (3 vuruş), yosunlu kayalar",
            ],
          ],
        },
        {
          type: "p",
          text: "Bunların üstüne GameLake, atari salonlarının yapamadığı şeyler ekler: her gün yeni bir Günlük bölüm, ×5'e kadar kombolar, Hops'un topu nerede yakalayacağını gösterdiği bir Öğret modu ve aynı bölümlerde bir arkadaşa karşı çevrim içi yarışlar. Gölün 1970'lerin oyun makineleri gibi siyah ekranda renkli sıralara dönüştüğünü görmek için **Klasik görünüm**'ü aç ya da hemen [Blok Kırma oyna](/tr/oyunlar/blok-kirma-oyunu/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Blok kırma oyununu kim icat etti?",
      "İlki, Mayıs 1976'da çıkan ve Nolan Bushnell ile Steve Bristow'un tasarladığı bir atari salonu oyunuydu. İlk prototipi Steve Jobs'un yardımıyla Steve Wozniak yaptı.",
    ],
    [
      "Blok kırma oyunları ne zaman çıktı?",
      "Orijinal atari salonu oyunu Mayıs 1976'da çıktı. Çoklu toplu bir devam oyunu 1978'de geldi, güçlendirmeler 1986'da standart oldu ve Brick Breaker adlı bir telefon sürümü 1999 civarında çıktı.",
    ],
    [
      "Neden blok kırma deniyor?",
      "Çünkü zıplayan bir topla bir tuğla duvarını kırarsın. İngilizce \"brick breaker\" adı, bu adı taşıyan bir telefon oyunu birçok telefonda yüklü gelince türün yaygın adı oldu; \"block breaker\" da denir. Türkçede blok kırma ya da tuğla kırma diye bilinir.",
    ],
    [
      "Orijinal tuğla renkleri nelerdi?",
      "Sekiz sıra: aşağıdan yukarıya ikişer sıra sarı, yeşil, turuncu ve kırmızı. Ekran siyah beyazdı, renkler monitörün üstündeki renkli filmden geliyordu.",
    ],
    [
      "Blok kırma oyununu nerede ücretsiz oynayabilirim?",
      "Tam burada, GameLake'te: Blok Kırma telefonda, tablette ya da bilgisayarda tarayıcıda ücretsiz oynanır; indirme ve hesap gerekmez.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-tips",
    "snake-game-history",
    "minesweeper-rules-and-history",
  ],
};

export default article;
