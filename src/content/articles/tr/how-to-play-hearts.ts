import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hearts",
  slug: "hearts-nasil-oynanir",
  game: "hearts",
  title: "Hearts Nasıl Oynanır? Kurallar, Kart Geçme ve Puanlar",
  seoTitle: "Hearts Nasıl Oynanır? Kurallar ve Puanlar | GameLake",
  description:
    "Hearts oynamayı öğren: dağıtım, üç kart geçmek, yerdeki türü atmak, kupanın açılması, maça kızı, ayı vurmak ve puan hesabı.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Hearts, **olabildiğince az puan** almaya çalıştığın dört kişilik bir el alma oyunudur. Aldığın her kupa 1 puan, **maça kızı 13 puan** eder. Herkes üç kart geçer, sinek 2'si ilk açılır ve elinde varsa yerdeki türü atmak zorundasın. Biri **100 puana** ulaştığında en düşük puanlı oyuncu kazanır.",
  sections: [
    {
      heading: "Gerekenler ve oyunun amacı",
      blocks: [
        {
          type: "p",
          text: "Hearts, 52 kartlık standart bir desteyle ve her biri kendi için oynayan dört oyuncuyla oynanır. As en büyük karttır: kartlar 2'den (en küçük) 10'a, sonra vale, kız, papaz ve asa gider. Koz yoktur: eli her zaman açılan türün en büyük kartı alır.",
        },
        {
          type: "p",
          text: "Çoğu iskambil oyununun aksine el almak istemezsin. Ceza kartları taşıyan ellerden kaçarsın: 13 kupa ve maça kızı. Puan kötüdür, en düşük toplam kazanır. Bütün bu kuralları, kaplumbağa Hops ve göletteki arkadaşları Pip ile Shelly'ye karşı oynadığın [GameLake'te Hearts](/tr/oyunlar/hearts/) oyununda deneyebilirsin.",
        },
      ],
    },
    {
      heading: "Dağıtım",
      blocks: [
        {
          type: "p",
          text: "Karıştır ve bütün desteyi birer birer dağıt; herkesin 13 kartı olsun. Elini al ve türlere göre diz; elin geri kalanı çok daha kolay olur. Çevrimiçi oyunda kartlar kendiliğinden dizilir: soldan sağa sinek, karo, maça ve kupa, küçükten büyüğe.",
        },
      ],
    },
    {
      heading: "Üç kart geçmek",
      blocks: [
        {
          type: "p",
          text: "Herhangi bir kart oynanmadan önce herkes başka bir oyuncuya **geçmek için üç kart** seçer. Önce herkes seçer, sonra hep birlikte geçilir; yani ne vereceğine karar verirken alacağın kartları kullanamazsın. Yön her elde değişir:",
        },
        {
          type: "ol",
          items: [
            "1. el: **solundaki** oyuncuya geçersin.",
            "2. el: **sağındaki** oyuncuya geçersin.",
            "3. el: **karşındaki** oyuncuya geçersin.",
            "4. el: **kart geçilmez**. Sonra döngü yeniden başlar.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            hand: ["2c", "5c", "9c", "3d", "8d", "Kd", "4s", "Js", "Qs", "As", "3h", "10h", "Ah"],
            ring: ["Qs", "As", "Ah"],
            pass: "left",
          },
          alt: "Yuvarlak yeşil bir masanın altında 13 kartın. Maça kız, maça as ve kupa asın çevresinde yeşil bir halka var; elinden soldaki Hops'a bir ok gidiyor.",
          caption: "Sola geçiş: saklanacak sadece iki küçük maçası olan maça kızı, onu yakalayabilecek maça as ve kupa as.",
        },
        {
          type: "p",
          text: "Oyuncuların çoğu en tehlikeli kartlarını geçer: maça kızı, maça as ve papaz ve büyük kupalar. Kısa bir türün bütün kartlarını geçmek de iyi bir fikirdir, çünkü elinde olmayan bir tür sonradan kötü kartlarını atmanı sağlar. Bununla ilgili çok daha fazlası [Hearts taktikleri](/tr/rehberler/hearts-taktikleri/) rehberimizde.",
        },
      ],
    },
    {
      heading: "Elleri oynamak",
      blocks: [
        {
          type: "p",
          text: "**Sinek 2'si** kimdeyse ilk eli onunla açar. Oyun sola (saat yönünde) döner ve herkes bir kart atar. Masada dört kart olunca el tamamlanır ve eli alan bir sonrakini açar. Bir dağıtımda 13 el vardır.",
        },
        {
          type: "ul",
          items: [
            "**Yerdeki türü at.** Açılan türden kartın varsa onu atmalısın. Hangisini atacağını seçebilirsin.",
            "**Atamıyor musun? İstediğini at.** Açılan türden kartın yoksa herhangi bir kart atabilirsin. Maça kızı ve kupalar başkalarının eline işte böyle gider.",
            "**Açılan türün en büyük kartı alır.** Başka türlerin kartları ne kadar büyük olursa olsun eli asla almaz.",
            "**İlk elde puan yok.** İlk sinek elinde, başka kartın yoksa dışında kupa ya da maça kızı atamazsın.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", trick: ["Jd", "3h", "9d", "Qd"], lead: 2, winner: 3, ring: ["Qd"], warn: ["3h"] },
          alt: "Yeşil masada bir el. Yukarıdaki Pip karo 9 ile açtı; sağdaki Shelly karo kız attı (yeşil halka); sen karo vale attın; soldaki Hops'ta karo yoktu ve kupa 3 attı (turuncu halka). Bir ok Shelly'yi gösteriyor.",
          caption: "Pip karo açar. Hops'ta karo kalmamış, kupa atar. Shelly'nin kızı en büyük karo, eli ve puanı o alır.",
        },
      ],
    },
    {
      heading: "Kupanın açılması",
      blocks: [
        {
          type: "p",
          text: "Kupa açılana kadar, yani türü takip edemeyen biri daha önceki bir elde kupa atana kadar (yukarıdaki Hops'un kupa 3'ü gibi) **kupayla ele başlayamazsın**. Bundan sonra herkes kupayla başlayabilir. Tek istisna: elinde sadece kupa kaldıysa yine de kupayla başlayabilirsin.",
        },
        {
          type: "p",
          text: "GameLake sürümünde, çoğu Amerikan kuralında olduğu gibi, maça kızı kupayı açmaz; sadece bir kupa açar. Oyun kupayla erken başlamana zaten izin vermez ve denersen Hops nedenini söyler.",
        },
      ],
    },
    {
      heading: "Her dağıtımın puanı",
      blocks: [
        {
          type: "p",
          text: "13 el oynandığında herkes aldığı ellerdeki ceza kartlarını sayar. Diğer kartların değeri yoktur.",
        },
        {
          type: "table",
          head: ["Kart", "Puan"],
          rows: [
            ["Her kupa (2♥'den A♥'ye)", "1 puan, toplam 13"],
            ["Maça kızı (Q♠)", "13 puan"],
            ["Başka her kart", "0"],
            ["Her dağıtımda toplam", "26 puan"],
          ],
          caption: "Her dağıtımda paylaşılacak hep 26 puan vardır.",
        },
        {
          type: "h3",
          text: "Ayı vurmak",
        },
        {
          type: "p",
          text: "Bir oyuncu **26 puanın hepsini**, yani bütün kupaları ve kızı alırsa **ayı vurmuş** olur: o dağıtımda 0 yazar, diğer üç oyuncunun her biri 26 yazar. Çok riskli bir hamledir, çünkü 26 puanın 25'ini almak felakettir. [Hearts'ta ayı vurmak](/tr/rehberler/hearts-ayi-vurmak/) rehberimiz ne zaman deneyeceğini ve nasıl durduracağını anlatıyor.",
        },
      ],
    },
    {
      heading: "Oyun nasıl kazanılır?",
      blocks: [
        {
          type: "p",
          text: "Her dağıtımın puanını toplama ekle. Oyun, birinin **100 puana** ulaştığı ya da geçtiği dağıtımın sonunda biter. Toplamı **en düşük** olan kazanır. İki oyuncu en düşük puanda eşitse GameLake eşitliği bozmak için bir dağıtım daha oynar.",
        },
        {
          type: "tip",
          text: "Bir oyun genellikle altı ile on dağıtım sürer. Skora göz kulak ol: biri 100'e yaklaştığında öndeki genellikle oyunun bitmesini ister, diğerlerinin ise öndekine puan yüklemesi gerekebilir.",
        },
      ],
    },
    {
      heading: "Bir bakışta Hearts kuralları",
      blocks: [
        {
          type: "table",
          head: ["Kural", "Nasıl işler"],
          rows: [
            ["Oyuncular ve kartlar", "4 oyuncu, herkese 13 kart, as en büyük, koz yok"],
            ["Kart geçme", "3 kart: sol, sağ, karşı, sonra geçiş yok"],
            ["İlk açılış", "Sinek 2'si"],
            ["Yerdeki türü atmak", "Elinde varsa zorunlu; yoksa istediğin kartı at"],
            ["İlk el", "Kupa da maça kızı da yok (başka kartın yoksa dışında)"],
            ["Kupayla başlamak", "Sadece bir kupa atıldıktan sonra"],
            ["Puanlar", "Kupa başına 1, maça kızı 13"],
            ["Ayı vurmak", "26'nın hepsini al: sen 0, diğerleri 26 yazar"],
            ["Oyunun sonu", "Biri 100'e ulaşır; en düşük puan kazanır"],
          ],
        },
      ],
    },
    {
      heading: "GameLake'te Hearts oynamak",
      blocks: [
        {
          type: "p",
          text: "Hops, Pip ve Shelly'nin ne kadar iyi oynamasını istediğine göre **Kolay**, **Orta** veya **Zor** seç. Kolay'da sık sık dikkatleri dağılır; Zor'da oynanan her kartı sayar, maça kızını çıkartır, senin ayını keser ve bazen kendileri ayı vurmaya çalışırlar.",
        },
        {
          type: "ul",
          items: [
            "**Öğret**: Hops geçeceği üç kartı ya da atacağı kartı işaretler ve nedenini kısa bir cümleyle anlatır. Yardımlı oyunlar alıştırmadır ve galibiyet sayılmaz.",
            "**Günlük**: herkes her gün aynı dağıtımı ve aynı geçişleri alır. Bir dağıtım oyna ve Hops'un senin yerinde oynayınca aldığı puanları, yani pari geçmeye çalış.",
            "**Çevrimiçi**: bir arkadaşınla ya da en fazla dört kişilik bir masada oyna. Boş yerleri Hops ve arkadaşları doldurur, masa her kartı denetler; kimse hile yapamaz.",
            "**Klasik görünüm**: yeşil çuha, beyaz kartlar ve gri bir puan penceresi, eski bilgisayarlarla gelen Hearts gibi.",
          ],
        },
        {
          type: "p",
          text: "Telefonda 13 kartın, hepsi okunacak ve dokunulacak kadar büyük kalsın diye üst üste binen iki sıraya dizilir. Atamayacağın kartlar soluk görünür, böylece seçeneklerini hep görürsün.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hearts'ta kaç kart geçilir?",
      "Üç. İlk dağıtımda sola, ikincide sağa, üçüncüde karşıya geçersin, dördüncüde kartların sende kalır; sonra tekrarlanır.",
    ],
    [
      "Hearts'ta ilk kim başlar?",
      "Sinek 2'si kimdeyse. Her dağıtımın ilk elini o kartla açmak zorundadır.",
    ],
    [
      "İlk elde kupa atılabilir mi?",
      "Hayır. İlk elde kupa ve maça kızı atılamaz; ancak oyuncuda hiç sinek yoksa ve sadece ceza kartları varsa atılabilir.",
    ],
    [
      "Hearts'ta maça kızı kaç puan?",
      "13 puan, on üç kupanın toplamı kadar. Her dağıtımda 26 puan vardır.",
    ],
    [
      "Hearts'ta çok puan mı iyi, az puan mı?",
      "Az. Puanlar cezadır; biri 100'e ulaştığında en az puanı olan kazanır.",
    ],
    [
      "Bütün kupaları alırsan ne olur?",
      "13 kupanın hepsini ve maça kızını alırsan ayı vurursun: o dağıtımda 0 yazarsın, diğerlerinin her biri 26 yazar.",
    ],
  ],
  related: ["hearts-strategy", "shooting-the-moon-hearts", "how-to-play-solitaire", "how-to-play-freecell"],
};

export default article;
