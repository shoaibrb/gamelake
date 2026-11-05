import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dominoes",
  slug: "domino-nasil-oynanir",
  game: "dominoes",
  title: "Domino Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "Domino Nasıl Oynanır? Kurallar ve İpuçları | GameLake",
  description:
    "Domino nasıl oynanır: kişi başı 7 taş, uçları eşleştirme, çiftler, pazardan taş çekme, eldeki puanları sayma ve 100'e kadar oynama, artı ipuçları.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Domino oynamak için çift altılı setin 28 taşını kapalı olarak karıştır ve (2 kişiyle) **kişi başı 7 taş** al. En yüksek çifti olan başlar, sonra oyuncular sırayla sayısı dizinin **açık uçlarından birine uyan** bir taş koyar. Oynayamazsan pazardan taş çekersin (bloklu oyunda pas geçersin). Elini ilk bitiren, **diğer ellerde kalan puanları** alır ve **100 puana** ilk ulaşan kazanır.",
  sections: [
    {
      heading: "Neye ihtiyacın var: çift altılı set",
      blocks: [
        {
          type: "p",
          text: "Klasik set **çift altılıdır**: her biri iki yarıya bölünmüş, yarılarında 0 ile 6 arasında nokta bulunan 28 dikdörtgen taş. Bu noktalara **puan** denir. Her sayı ikilisi tam bir kez bulunur, 0-0'dan (boş çift) 6-6'ya kadar. Taşların yedisi **çifttir**, yani iki yarısında da aynı sayı vardır. Bütün taşları toplarsan set 168 puan eder.",
        },
        {
          type: "p",
          text: "Sık sık duyacağın birkaç kelime:",
        },
        {
          type: "ul",
          items: [
            "**Pazar**: henüz kimsenin almadığı, kapalı duran taş yığını.",
            "**Dizi**: masadaki taş zinciri.",
            "**Açık uçlar**: dizinin iki ucundaki sayılar. Taş oynayabileceğin tek yerler bunlardır.",
            "**Domino!**: son taşını oynarken söylediğin söz.",
          ],
        },
      ],
    },
    {
      heading: "Hazırlık: her oyuncu kaç taş alır",
      blocks: [
        {
          type: "p",
          text: "28 taşın hepsini kapalı çevir ve iyice karıştır. Sonra her oyuncu taşlarını alır ve noktaları yalnızca kendisi görecek şekilde yan yatırarak diker. Geriye kalanlar pazar olur.",
        },
        {
          type: "table",
          head: ["Oyuncu", "Kişi başı taş", "Pazarda kalan"],
          rows: [
            ["2", "7", "14"],
            ["3", "5 (genellikle)", "13"],
            ["4", "5 (genellikle)", "8"],
          ],
          caption:
            "İki oyuncuda kişi başı yedi taş standarttır. Üç ya da dört kişide kural kitapları farklıdır, bazıları 6 ya da 7 dağıtır; başlamadan önce anlaşın.",
        },
        {
          type: "p",
          text: "Dört oyuncu, eşler karşılıklı oturacak şekilde ikişerli iki takım olarak da oynayabilir. Aşağıdaki her şey aynı şekilde işler.",
        },
      ],
    },
    {
      heading: "Kim başlar",
      blocks: [
        {
          type: "p",
          text: "Oyuna **en yüksek çifti** olan oyuncu başlar ve onu açık olarak masanın ortasına koyar: biri 6-6'ya sahipse o, yoksa 5-5, sonra 4-4 ve böyle devam eder. Ardından sıra masada sola doğru ilerler.",
        },
        {
          type: "p",
          text: "İki oyuncuda 14 taş pazarda kaldığı için bazen kimsede hiç çift olmaz. Ev kuralları bunu farklı şekillerde çözer: kimi yeniden karıştırır, kimi en ağır taşın başlamasına izin verir, kimi de kimin başlayacağına karar vermek için herkese birer taş çektirir. GameLake'te en ağır taş başlar.",
        },
      ],
    },
    {
      heading: "Nasıl oynanır: uçları eşleştirmek",
      blocks: [
        {
          type: "p",
          text: "Sıran geldiğinde, iki açık uçtan birine uyan bir sayısı olan **tek bir taş** oyna. Taşı, eşleşen yarılar birbirine değecek şekilde uca ekle. Taşın diğer yarısı yeni açık uç olur.",
        },
        {
          type: "p",
          text: "**Çiftler enine oynanır**, yani dizi boyunca değil, diziye dik olarak konur. Çift, o uçtaki sayıyı değiştirmez: 2-2'yi bir 2'nin üstüne oynarsan uç yine 2 olur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 6],
              [6, 6],
              [6, 2],
              [2, 2],
              [2, 5],
            ],
            ends: true,
            hand: [
              [5, 1],
              [4, 0],
              [3, 1],
            ],
            fits: [0, 1],
            handLabel: "Taşların",
          },
          alt: "Bir domino dizisi: 4-6, enine konmuş 6-6 çifti, 6-2, enine konmuş 2-2 çifti, sonra 2-5. Açık yeşil daireler açık uçları gösteriyor: solda 4, sağda 5. Altta üç taşlık bir el: 5-1 ve 4-0 açık yeşil halkayla işaretli, 3-1 değil.",
          caption:
            "Oyun 6-6 ile açıldı ve birbirine değen bütün yarılar eşleşiyor. Açık uçlar 4 ve 5, yani 5-1 sağa, 4-0 sola uyar. 3-1 henüz oynanamaz.",
        },
      ],
    },
    {
      heading: "Oynayamadığında: çekmeli mi bloklu mu",
      blocks: [
        {
          type: "p",
          text: "Er ya da geç iki uca da uyan bir taşın olmayacak. Sonrasında ne olacağı hangi oyunu oynadığına bağlı.",
        },
        {
          type: "ul",
          items: [
            "**Çekmeli oyun**: oynayabileceğin bir taş gelene kadar pazardan tek tek taş çek, sonra onu oyna. Pazar boşsa pas geçersin. (Bazı kural kitapları pazardaki son iki taşı hiç çektirmez.)",
            "**Bloklu oyun**: hiç taş çekilmez. Pazar bütün el boyunca kapalı kalır ve oynayamazsan sadece pas geçersin.",
          ],
        },
        {
          type: "p",
          text: "Çekmeli oyun yeni başlayanlar için daha rahattır, çünkü nadiren uzun süre takılırsın. Bloklu oyun daha sıkıdır: her pas rakibine bedava bir sıra verir, bu yüzden onun sayılarını kesmek çok daha önemlidir.",
        },
      ],
    },
    {
      heading: "Puanlama ve kazanma",
      blocks: [
        {
          type: "p",
          text: "Bir el iki şekilde biter:",
        },
        {
          type: "ol",
          items: [
            "**Biri elini bitirir.** Son taşını ilk oynayan eli kazanır ve diğer oyuncuların elinde kalan puanların toplamını alır.",
            "**Oyun kilitlenir.** Kimse oynayamaz (çekmeli oyunda pazar da işe yaramaz). Herkes elindeki puanları sayar ve **en düşük toplam kazanır**. En düşük toplamlar eşitse o elde kimse puan almaz.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 5],
              [3, 1],
              [2, 0],
            ],
            handLabel: "Hops'un eli: 11 + 4 + 2 = 17 puan",
          },
          alt: "Bir elde kalan üç domino taşı: 6-5, 3-1 ve 2-0, toplam 17 puan.",
          caption:
            "Elini ilk sen bitirdin ve Hops'un elinde bu üç taş kaldı, yani 17 puan alıyorsun. Bunun çoğu, Hops'un bir türlü elinden çıkaramadığı 6-5'ten geliyor.",
        },
        {
          type: "p",
          text: "El oynamaya devam edin ve puanları toplayın. İki oyuncuda olağan hedef **100 puandır**. Kural kitapları ayrıntılarda farklılaşır: bazıları kilitlenen eli kazanana kaybedenin bütün elini değil, iki el arasındaki farkı verir; üç ya da dört kişilik oyunlar da çoğu zaman 61'e kadar oynanır.",
        },
      ],
    },
    {
      heading: "GameLake'te 2 kişilik domino nasıl oynanır",
      blocks: [
        {
          type: "p",
          text: "[GameLake'in dominosu](/tr/oyunlar/domino/) iki kişiliktir: sen ve kaplumbağa Hops. İkiniz de çift altılı setten 7'şer taş alırsınız, kalan 14 taş pazarı oluşturur. En yüksek çift başlar, ikinizde de çift yoksa en ağır taş.",
        },
        {
          type: "ul",
          items: [
            "**Çekmeli ya da Bloklu.** Varsayılan olarak çekmeli kurallar açıktır. Pas geçtiğin ama taş çekmediğin Bloklu oyuna geçmek için Kurallar düğmesine dokun.",
            "**Kolay, Orta ya da Zor.** Kolay 50 puana kadar oynanır; Orta ve Zor 100 puana kadar. Zor'daki Hops hangi sayılara oynayamadığını hatırlar.",
            "**Taş oynamak.** Uyan taşlar elinde yukarı kalkar. Birine dokun ya da bir uca sürükle; iki uca da uyuyorsa istediğin uca dokun.",
            "**Puanlama.** Elini önce bitirirsen Hops'un elindeki puanları alırsın. Kilitlenen elde hafif olan el kazanır ve diğer elin puanlarını alır; eşitlikte kimse puan almaz.",
            "**Öğret.** Takıldın mı? Öğret'e bas, Hops iyi bir taşı işaretler ve nedenini açıklar; örneğin ağır bir taştan kurtulduğunu ya da onun eşleştiremeyeceği bir sayı bıraktığını söyler.",
          ],
        },
      ],
    },
    {
      heading: "Yeni başlayanlar için strateji ipuçları",
      blocks: [
        {
          type: "h3",
          text: "1. Ağır taşları erken elden çıkar",
        },
        {
          type: "p",
          text: "Rakibin elini önce bitirirse elindeki her puan onun hanesine yazılır. 6-6, 6-5 ve 5-5 gibi taşlarla yakalanmak pahalıya patlar; diğer her şey eşitse fırsatın varken onları oyna.",
        },
        {
          type: "h3",
          text: "2. Çiftlerini bekletme",
        },
        {
          type: "p",
          text: "Normal bir taş iki farklı sayıya uyabilir, ama çift yalnızca birine uyar. Bu yüzden elde takılıp kalmaya en yatkın taşlar çiftlerdir. Fırsat çıkınca oyna.",
        },
        {
          type: "h3",
          text: "3. Elinde farklı sayılar tut",
        },
        {
          type: "p",
          text: "Elinde ne kadar farklı sayı varsa, rakibinin bıraktığı uca uyma ihtimalin o kadar yüksek olur. Seçebileceğin iki taş varsa sadece masaya ne koyduğunu değil, her birinin elinde ne bıraktığını da düşün.",
        },
        {
          type: "h3",
          text: "4. Uçları kendi sayılarına çevir",
        },
        {
          type: "p",
          text: "Üzerinde 3 olan üç ya da dört taşın varsa açık uç olarak bir 3 bırakmaya çalış. Ona cevap vermeye devam edebilirsin, rakibinde de 3 olma ihtimali daha düşüktür.",
        },
        {
          type: "h3",
          text: "5. Rakibin ne zaman çektiğine ya da pas geçtiğine dikkat et",
        },
        {
          type: "tip",
          text: "Rakibin taş çektiğinde ya da pas geçtiğinde, o anda **iki uca da uyan bir taşı yoktu**. O sayıları yeniden açık bırakmaya çalış ki bir kez daha çeksin ya da pas geçsin.",
        },
      ],
    },
    {
      heading: "Diğer domino oyunları",
      blocks: [
        {
          type: "p",
          text: "Yukarıdaki çekmeli ve bloklu oyunlar klasik başlangıç noktasıdır, ama aynı taşlarla başka pek çok oyun oynanır. **Meksika Treni** daha büyük setler kullanır ve her oyuncuya kendi taş trenini verir; **Beşler** (Muggins diye de bilinir) ise oyun sırasında uçların toplamı beşin katı olduğunda puan kazandırır. Uçları eşleştirmeye ve puan saymaya alıştıktan sonra bunları öğrenmek kolaydır.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dominoda her oyuncu kaç taş alır?",
      "İki oyuncuda herkes çift altılı setten 7 taş alır, kalan 14 taş pazarı oluşturur. Üç ya da dört oyuncuda çoğu kural 5'er taş dağıtır, ama bazıları 6 ya da 7 dağıtır; başlamadan önce anlaşın.",
    ],
    [
      "Dominoda kim başlar?",
      "En yüksek çifti olan oyuncu, 6-6'dan başlayarak, onu ilk olarak masaya koyar. Kimsede çift yoksa ev kuralları farklıdır; GameLake'te en ağır taş başlar.",
    ],
    [
      "Domino oynayamazsan ne yaparsın?",
      "Çekmeli oyunda bir taş uyana kadar pazardan çekersin ve yalnızca pazar boşsa pas geçersin. Bloklu oyunda sadece pas geçersin.",
    ],
    [
      "Dominoda puan nasıl hesaplanır?",
      "Elini ilk bitiren oyuncu, diğer oyuncuların elinde kalan puanları (noktaları) alır. Oyun kilitlenirse en hafif el o eli kazanır. Hedefe, genellikle 100'e, ilk ulaşan oyuncu oyunu kazanır.",
    ],
    [
      "Dominoda çiftler nasıl oynanır?",
      "Çiftler diziye enine konur. O uçtaki sayıyı değiştirmezler, yani 4-4'ten sonra açık uç yine 4 olur.",
    ],
    [
      "Domino 2 kişiyle oynanır mı?",
      "Evet. İki kişilik oyun klasik dominodur: kişi başı 7 taş, pazarda 14 taş, 100'e ilk ulaşan kazanır. GameLake'te kaplumbağa Hops'a karşı bire bir ücretsiz oynayabilirsin.",
    ],
  ],
  related: ["how-to-play-ludo", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
