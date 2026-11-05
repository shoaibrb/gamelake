import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-strategy",
  slug: "spades-taktikleri",
  game: "spades",
  title: "Spades Taktikleri: Doğru Söz Verip Daha Çok Kazanmak",
  seoTitle: "Spades Taktikleri: Doğru Söz ve Kazanma Yolları | GameLake",
  description:
    "İşe yarayan Spades taktikleri: elleri sayıp söz vermek, ne zaman Nil demek, eşinin Nil'ini korumak, fazla elden kaçmak ve rakibi batırmak.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Spades'te iyi söz vermek için **kesin ellerini say**: aslar, yanında en az bir kart olan papazlar ve büyük maçalar; çok maçan ya da kesebileceğin bir türün varsa bir el kadar ekle. **Fazla değil biraz az söz ver**: tutturamamak el başına 10 puana mal olur, fazladan bir el ise sadece bir fazla el. Oynarken **önce sözünü tamamla, sonra el almayı bırak**, ve rakip takım yüksek söz verdiğinde eşinle birlikte onu batırmaya çalış.",
  sections: [
    {
      heading: "Söz vermeden önce elleri saymak",
      blocks: [
        {
          type: "p",
          text: "İyi bir Spades dürüst bir sayımla başlar. Elini tür tür gez ve neredeyse kesin el alacak her kart için bir el say:",
        },
        {
          type: "table",
          head: ["Kartlar", "El", "Neden"],
          rows: [
            ["As (maça dışı)", "1", "Biri kesmezse türün ilk turunu alır"],
            ["Yanında 1+ kartla papaz", "½ – 1", "As çıkmışsa ya da önce oynanırsa alır"],
            ["Tek papaz", "0 – ½", "As onu kolayca yakalar"],
            ["Yanında 2+ kartla kız", "½", "Sadece as ve papaz çıktıktan sonra"],
            ["Maça as / papaz", "Her biri 1", "Maça kesilemez"],
            ["4. maçadan itibaren her maça", "yaklaşık bir el", "Uzun maçalar, başkalarında kalmayınca sonda alır"],
            ["Hiç kartın olmayan tür", "yaklaşık bir el", "O tür açıldığında elinde fazladan maça varsa"],
          ],
          caption: "Kaba bir sayım. Yarımları topla ve aşağı yuvarla.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["Ks", "Js", "9s", "7s", "5s", "3s", "Ad", "Kd", "4d", "Qh", "8h", "6h", "2h"],
            ring: ["Ks", "Ad", "Kd"],
            warn: ["Qh"],
          },
          alt: "Elin: maça papaz, vale, 9, 7, 5 ve 3; karo as, papaz ve 4; kupa kız, 8, 6 ve 2; hiç sinek yok. Maça papaz ile karo as ve papazın çevresinde yeşil, kupa kızın çevresinde turuncu bir halka var.",
          caption: "Karo as ve papaz (2), maça papaz (1), takip edecek sineği olmayan altı maça (1 ya da 2 daha). 4 demek güvenli; kupa kız büyük ihtimalle el almaz.",
        },
        {
          type: "tip",
          text: "Aynı maçaları iki kez sayma. Sinekte kesmeyi bir el sayıyorsan o maça bir yerden gelmeli: altı maça hem kesmeyi karşılar hem uzunluktan el alır; iki maça almaz.",
        },
      ],
    },
    {
      heading: "Eşinle birlikte söz vermek",
      blocks: [
        {
          type: "p",
          text: "Senin sözünle eşinin sözü toplanır, o yüzden konuşmadan önce dinle. Eşin 5 dediyse ve elin sınırdaysa küçük sayı güvenlidir: takımın sadece ikinizin arasında yetecek eli almalı. Rakip takım yüksek söz verdiyse paylaşılacak el azalır ve şüpheli ellerinin (kızlar, korumasız papazlar) alma şansı düşer.",
        },
        {
          type: "ul",
          items: [
            "Dört söz genellikle 10 ile 12 arasında toplanır. 13 veya üstü ederse biri batacak: sıkı oyna.",
            "9 veya altı ederse çok el artar ve **fazla eller gelir**. Ellerden kaçmaya hazırlan.",
            "En son söz vermek avantajdır: herkesin sayısını bilir ve kendi sözünü ayarlayabilirsin.",
          ],
        },
      ],
    },
    {
      heading: "Ne zaman Nil demeli?",
      blocks: [
        {
          type: "p",
          text: "Bir Nil (+100 veya −100), 10 ellik bir söz kadar değerlidir; doğru kartlarla harika bir sözdür. Şunlara bak:",
        },
        {
          type: "ul",
          items: [
            "**Hiç as ve papaz yok**, ve onu koruyacak küçük maçalar olmadan maça kız yok.",
            "**Az maça**, hepsi de küçük (2, 3, 4). Büyük maçalar sonunda el alır.",
            "**Uzun türlerde küçük kartlar.** 2-4-7-9 gibi bir tür, neredeyse herkesin altından geçmeni sağlar.",
            "**Seni koruyabilecek bir eş**: eşin yüksek söz verdiyse korktuğun elleri o alabilir.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["3s", "2s", "9d", "6d", "4d", "2d", "Jc", "8c", "5c", "3c", "7h", "5h", "2h"],
            ring: ["3s", "2s", "2d", "3c", "2h"],
            warn: ["Jc"],
          },
          alt: "Bir Nil eli: maça 3 ve 2; karo 9, 6, 4 ve 2; sinek vale, 8, 5 ve 3; kupa 7, 5 ve 2. Küçük kartların çevresinde yeşil, sinek valenin çevresinde turuncu bir halka var.",
          caption: "İyi bir Nil: en küçük iki maça ve her yerde küçük kartlar. Tek endişe sinek vale: türü ilk takip edemediğinde onu at.",
        },
        {
          type: "p",
          text: "Nil nasıl oynanır: türü ilk takip edemediğinde **en büyük kartlarından erkenden kurtul**. Elin sonunda herkesin kartı bitince ortada kalan bir vale kaybetmesi çok zor bir karttır.",
        },
      ],
    },
    {
      heading: "Eşinin Nil'ini korumak",
      blocks: [
        {
          type: "p",
          text: "Eşin Nil dediğinde görevin değişir: artık kendi sözünü tamamlarken onu da korursun. **Eşinin almak zorunda kalabileceği ellerde büyük at.** Bir tür açıldığında eşin senden sonra oynuyorsa papazını ya da asını koy ki onun kartı altından geçebilsin.",
        },
        {
          type: "p",
          text: "Eşinin kısa türlerinden aç ki tehlikeli büyük kartlarını atabilsin; elinde olmayan bir tür varsa elleri almak için erken kes. Rakip takım, eşinin altından geçemeyeceği küçük kartlarla açarak **Nil'i bozmaya** çalışacak.",
        },
      ],
    },
    {
      heading: "Fazla elden kaçmak",
      blocks: [
        {
          type: "p",
          text: "Her 10 fazla el 100 puana, yani koca bir dağıtımın emeğine mal olur. Söz garantilenince **el almayı bırak**: her türün en küçüğünü at ve türü takip edemediğinde büyük kartlarından kurtul. Oynarken elleri say: takımın 7'sini almış ve üç el kalmışsa, fazladan her el bir fazla eldir.",
        },
        {
          type: "tip",
          text: "Başa baş bir oyunda fazla eller silah olabilir. Rakip takım 7 ya da 8 fazla eldeyse, zararsız elleri almalarına izin vermek onları 10'a taşıyıp 100 puan kaybettirebilir.",
        },
      ],
    },
    {
      heading: "Rakip takımı batırmak",
      blocks: [
        {
          type: "p",
          text: "Rakip takım yüksek söz verdiğinde onu batırmak (söz verilen el başına −10) kendi sözünden daha değerli olabilir. Bunun mümkün olduğunu gösteren işaretler: sözleri 7 veya üstü ve senin elinde uzun türlerini durduracak kartlar var.",
        },
        {
          type: "ul",
          items: [
            "**Büyük maçalarını sakla**; onları çekmek yerine rakibin kazanan kartlarını kes.",
            "**Kısa oldukları türden** sadece koz harcamalarını istediğinde aç.",
            "**Eli yetecek en ucuz kartla al**, böylece eşin büyük kartlarını sonraya saklar.",
            "Sen de batacaksan, en azından onların da battığından emin ol.",
          ],
        },
      ],
    },
    {
      heading: "El kazandıran alışkanlıklar",
      blocks: [
        {
          type: "ul",
          items: [
            "**İkinci küçük, üçüncü büyük.** İkinci oynuyorsan büyük kartını sakla; üçüncü oynuyorsan açanı yenmek ya da daha büyük bir kart çıkartmak için büyük at.",
            "**Eşinin kazanan kartının üstüne çıkma.** Hops'un ası zaten alıyorsa küçük at ve papazını sakla.",
            "**Gücünden aç**: aslarını erkenden al, biri o türden kalmayıp onları kesmeden.",
            "**Maçaları say.** 13 tane var. Çıkanları saydığında son maçanın en büyük olduğunu bilirsin.",
          ],
        },
        {
          type: "p",
          text: "Bunların hepsini [GameLake'te Spades](/tr/oyunlar/spades/) oynayarak Hops'a karşı dene: **Öğret**'e dokun, sana bir söz ya da kart önersin ve nedenini anlatsın. Kurallar veya puanlama için [Spades nasıl oynanır](/tr/rehberler/spades-nasil-oynanir/) ve [Spades puan hesaplama](/tr/rehberler/spades-puan-hesaplama/) rehberlerine bak.",
        },
      ],
    },
  ],
  faq: [
    [
      "Spades'te kaç söz vereceğimi nasıl bilirim?",
      "Neredeyse kesin el alacak kartları say: aslar, korunmuş papazlar, büyük maçalar; çok maçan ya da kesebileceğin bir türün varsa bir el kadar ekle. Sonra aşağı yuvarla.",
    ],
    [
      "Spades'te fazla mı az mı söz vermek daha iyi?",
      "Biraz az. Batmak söz verilen el başına 10 puana mal olur; fazladan bir el sadece bir fazla el demektir.",
    ],
    [
      "Spades'te ne zaman Nil denir?",
      "As ve papaz yoksa, en fazla iki üç küçük maçan ve uzun türlerinde küçük kartlar varsa. Seni koruyabilecek güçlü bir eş işi daha güvenli yapar.",
    ],
    [
      "Spades'te fazla elden nasıl kaçılır?",
      "Sözü isabetli vererek ve söz tamamlanınca en küçük kartları atıp büyükleri bırakarak; kalan elleri rakip takım alsın.",
    ],
    [
      "Spades'te maçayla açmak iyi mi?",
      "Maçalar açıldıktan sonra, maçaların çoğu takımındaysa iyidir: rakibin kozlarını toplar ve kendi türlerin el almaya başlar.",
    ],
  ],
  related: ["how-to-play-spades", "spades-scoring", "hearts-strategy", "shooting-the-moon-hearts"],
};

export default article;
