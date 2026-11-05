import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spades",
  slug: "spades-nasil-oynanir",
  game: "spades",
  title: "Spades Nasıl Oynanır? Kurallar, Söz ve Puanlama",
  seoTitle: "Spades Nasıl Oynanır? Yeni Başlayanlara Kurallar | GameLake",
  description:
    "Spades kuralları: eşler, dağıtım, el sözü, aynı türü atma, maçanın açılması, Nil, fazla eller ve bir takımın 500 puana nasıl ulaştığı.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Spades, karşılıklı oturan **iki eşli takımla dört kişi** oynanan bir el alma oyunudur. Her oyuncu 13 elden kaçını alacağını söyler ve **maça her zaman kozdur**. Sözlerinin toplamı kadar el alan takım **söz verilen her el için 10 puan**, fazladan aldığı her el için 1 puan yazar; eksik kalırsa söz verilen her el için 10 puan kaybeder. **500 puana** ilk ulaşan takım kazanır.",
  sections: [
    {
      heading: "Oyuncular, kartlar ve amaç",
      blocks: [
        {
          type: "p",
          text: "Spades, 52 kartlık standart desteyle ve dört oyuncuyla oynanır. Eşin **karşında** oturan oyuncudur; yanlardaki iki kişiye karşı oynarsınız. As en büyük karttır: her tür 2'den (en küçük) 10'a, sonra vale, kız, papaz ve asa gider.",
        },
        {
          type: "p",
          text: "Amaç, takımının kaç el alacağını doğru tahmin edip o elleri almaktır. Az söz vermek puan kaçırtır ve ceza biriktirir; fazla söz vermek puan kaybettirir. Bütün bu kuralları, kaplumbağa Hops'un Pip ve Shelly'ye karşı eşin olduğu [GameLake'te Spades](/tr/oyunlar/spades/) oyununda deneyebilirsin.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", tags: ["", "", "eş", ""] },
          alt: "Yukarıdan görülen yeşil bir oyun masası. Sen aşağıda, Pip solda, eşin olarak işaretli Hops yukarıda ve Shelly sağda.",
          caption: "Eşler karşılıklı oturur: sen ve Hops, Pip ve Shelly'ye karşı.",
        },
      ],
    },
    {
      heading: "Dağıtım",
      blocks: [
        {
          type: "p",
          text: "Desteyi karıştır ve 52 kartı saat yönünde birer birer dağıt; herkesin 13 kartı olsun. Her elden sonra dağıtma sırası sola geçer. Söz vermeyi düşünmeden önce elini türlere göre diz: ellerini saymak çok daha kolay olur.",
        },
      ],
    },
    {
      heading: "Söz: kaç el alacaksın?",
      blocks: [
        {
          type: "p",
          text: "Dağıtanın solundaki oyuncudan başlayarak saat yönünde herkes **1'den 13'e kadar bir sayı** söyler: almayı beklediği el sayısı. Tek bir söz turu vardır ve sonradan değiştirilemez. Senin sözünle eşinin sözü takımın **toplam sözü** olarak **toplanır**.",
        },
        {
          type: "ul",
          items: [
            "**Kesin elleri say:** aslar, yanında en az bir kart daha olan papazlar ve büyük maçalar.",
            "**Çok maçan varsa ekle:** beşinci ya da altıncı maça, elin sonunda genellikle bir el alır.",
            "**Kısa türler için ekle:** hiç karon yoksa, ilk karo açılışını küçük bir maçayla kesebilirsin.",
            "**Aşağı yuvarla.** Sözü tutturamamak, fazladan bir el almaktan çok daha pahalıya patlar.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["As", "Ks", "8s", "4s", "2s", "Ah", "Qh", "6h", "Kd", "9d", "3d", "7c", "5c"],
            ring: ["As", "Ks", "Ah", "Kd"],
            tags: ["söz 4", "söz 3", "söz 3", "söz 2"],
          },
          alt: "Aşağıda 13 kartın: maça as, papaz, 8, 4 ve 2; kupa as, kız ve 6; karo papaz, 9 ve 3; sinek 7 ve 5. Maça as ve papaz, kupa as ve karo papazın çevresinde yeşil bir halka var. Sözler: sen 4, Pip 3, Hops 3, Shelly 2.",
          caption: "Muhtemel dört el: iki büyük maça, kupa as ve korunmuş karo papaz. Hops'un 3'üyle takım sözünüz 7.",
        },
        {
          type: "p",
          text: "Bir eli nasıl sayacağın ve ne zaman Nil diyeceğin hakkında çok daha fazlası [Spades taktikleri rehberimizde](/tr/rehberler/spades-taktikleri/).",
        },
      ],
    },
    {
      heading: "Elleri oynamak",
      blocks: [
        {
          type: "p",
          text: "Dağıtanın solundaki oyuncu ilk ele maça dışında herhangi bir kartla başlar. Oyun saat yönünde döner ve herkes bir kart atar. Masada dört kart olunca eli alan bir sonraki ele başlar. Bir dağıtımda 13 el vardır.",
        },
        {
          type: "ul",
          items: [
            "**Yerdeki türü at.** Elinde açılan türden kart varsa onu atmak zorundasın.",
            "**O tür yok mu? İstediğini at.** Başka türden bir kart atabilir ya da maçayla kesebilirsin.",
            "**Maça kazanır.** Eli en büyük maça alır. Hiç maça atılmadıysa açılan türün en büyük kartı alır.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            trick: ["Kh", "Ah", "3s", "9h"],
            lead: 3,
            winner: 2,
            ring: ["3s"],
          },
          alt: "Yeşil masada bir el. Sağdaki Shelly kupa 9 ile açtı; sen kupa papaz attın; soldaki Pip kupa as attı; yukarıdaki Hops'ta kupa yoktu ve yeşil halkalı maça 3'ü attı. Bir ok Hops'u gösteriyor.",
          caption: "Shelly kupa açar. Pip'in ası en büyük kupa, ama Hops'ta kupa yok ve maça 3'le keser: el takımınızın.",
        },
      ],
    },
    {
      heading: "Maçanın açılması",
      blocks: [
        {
          type: "p",
          text: "Maça açılana kadar, yani biri başka bir türü takip edemediği için maça atana kadar **maçayla ele başlanamaz**. Bundan sonra herkes maçayla başlayabilir. Tek istisna, elinde sadece maça kalmasıdır: o zaman istediğin an maçayla başlayabilirsin.",
        },
        {
          type: "tip",
          text: "Maçalar açılır açılmaz maçayla başlamak, maçası çok olan takım için genellikle iyi bir fikirdir: rakiplerin kozlarını toplar ve uzun türlerin el almaya başlar.",
        },
      ],
    },
    {
      heading: "Bir dağıtımın puanı",
      blocks: [
        {
          type: "p",
          text: "13 el oynandığında her takım iki oyuncusunun aldığı elleri sayar ve toplam sözüyle karşılaştırır.",
        },
        {
          type: "table",
          head: ["Ne oldu?", "Puan"],
          rows: [
            ["Söz tutuldu", "Söz verilen her el için +10"],
            ["Fazladan alınan her el", "+1"],
            ["Biriken her 10 fazla el", "−100 (ve 10 fazla el silinir)"],
            ["Söz tutmadı", "Söz verilen her el için −10"],
            ["Nil tutuldu (hiç el yok)", "+100"],
            ["Nil tutmadı", "−100"],
            ["Kör Nil tuttu / tutmadı", "+200 / −200"],
          ],
          caption: "GameLake'in de kullandığı standart Spades puanlaması.",
        },
        {
          type: "p",
          text: "Örnek: sen 4, Hops 3 der, toplam sözünüz 7. İkiniz 9 el alırsınız: 70 puan artı 2 fazla el, **72**. Sadece 6 el alsaydınız **70** kaybederdiniz. Fazla eller ve Nil adım adım anlatılan ayrı bir rehberde: [Spades puan hesaplama](/tr/rehberler/spades-puan-hesaplama/).",
        },
      ],
    },
    {
      heading: "Nil ve Kör Nil",
      blocks: [
        {
          type: "p",
          text: "Bir oyuncu sayı yerine **Nil** diyebilir: hiç el almayacağına söz verir. Eşinin sözü takımın bütün sözü olur ve Nil ayrıca puanlanır: Nil diyen hiç el almazsa +100, tek el bile alırsa −100. Aldığı eller eşinin sözüne sayılmaz; fazla el sayılır.",
        },
        {
          type: "p",
          text: "**Kör Nil**, kartlarına bakmadan söylenen Nil'dir. İki yönde de 200 puan değerindedir ve GameLake'te açıp kapatabileceğin bir seçenektir; sadece takımın 100 puan veya daha fazla gerideyken izin verilir: geri dönüş hamlesi.",
        },
      ],
    },
    {
      heading: "Oyunu kazanmak",
      blocks: [
        {
          type: "p",
          text: "Dağıtımlar devam eder ve puanlar toplanır. **500 puana** ilk ulaşan takım kazanır. İki takım aynı dağıtımda 500'ü geçerse yüksek puan kazanır; eşitlikte bir dağıtım daha oynanır. **−200'e** düşen takım hemen kaybeder. Daha kısa bir oyun için GameLake 250 puana oynamana izin verir.",
        },
      ],
    },
    {
      heading: "GameLake'te Spades oynamak",
      blocks: [
        {
          type: "ul",
          items: [
            "Hops'un takımına karşı **Kolay, Orta veya Zor** seviyede oyna ya da herkese aynı eli veren **günün dağıtımını** dene.",
            "**Çevrimiçi:** bir arkadaşına bağlantı gönder ve iki ikiye oynayın ya da ikiniz de Hops'un arkadaşlarını eş alın.",
            "**Öğret** düğmesiyle Hops sana bir söz ya da atılacak kartı önerir ve nedenini tek satırda söyler.",
            "Atamayacağın kartlar soluk görünür, böylece yerdeki türü atma kuralını yanlışlıkla bozmazsın.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Spades kaç kişiyle oynanır?",
      "Dört kişiyle, karşılıklı oturan iki eşli takım halinde. İki ve üç kişilik çeşitleri de var, ama standart olan eşli oyundur.",
    ],
    [
      "Spades'te ilk kim başlar?",
      "Dağıtanın solundaki oyuncu. Maça dışında herhangi bir türle başlayabilir; maçayla, maça açılana kadar başlanamaz.",
    ],
    [
      "Spades'te yerdeki türü atmak zorunlu mu?",
      "Evet. Açılan türden kartın varsa onu atmalısın. Ancak o tür yoksa maçayla kesebilir ya da başka bir kart atabilirsin.",
    ],
    [
      "Maçanın açılması ne demek?",
      "Biri başka bir türü takip edemediği için ilk kez maça attığında maça açılmış olur. Bundan sonra maçayla ele başlanabilir.",
    ],
    [
      "Spades'i kazanmak için kaç puan gerekir?",
      "Standart oyunda 500. İlk ulaşan takım kazanır; −200'e düşen takım kaybeder.",
    ],
    [
      "Spades'te sözünü tutamazsan ne olur?",
      "Takımın söz verilen her el için 10 puan kaybeder. 6 söz verip 5 el alan bir takım −60 yazar.",
    ],
  ],
  related: ["spades-scoring", "spades-strategy", "how-to-play-hearts", "hearts-strategy"],
};

export default article;
