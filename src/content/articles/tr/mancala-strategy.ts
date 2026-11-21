import type { TranslatedArticle } from "../types";

/** Your pits each one step further from the store need one more stone for an extra turn. */
const distances = { 0: "6", 1: "5", 2: "4", 3: "3", 4: "2", 5: "1" };

const article: TranslatedArticle = {
  source: "mancala-strategy",
  slug: "mangala-taktikleri",
  game: "mancala",
  title: "Mangala Taktikleri: Kazanmak İçin 8 İpucu",
  seoTitle: "Mangala Taktikleri: Kazanmak İçin 8 İpucu | GameLake",
  description:
    "Kazandıran Mangala taktikleri: ekstra hamleleri zincirle, hazineye en yakın kuyuyu önce oyna, taş alma kur, yığınlarını koru, 25'e kadar say.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Mangala'da kazanmak için taşları tam hazinende biten kuyuları oynayarak **ekstra hamleleri zincirle** ve işe **hazinene en yakın** kuyudan başla. Boş kuyularınla **taş alma** fırsatları hazırla, rakibinin boş kuyularının karşısında asla büyük bir yığın bırakma. Sayıyı da takip et: oyunda 48 taş var, yani **hazinende 25 taş kazandırır**.",
  sections: [
    {
      heading: "1. Her kuyunun hazineye uzaklığını say",
      blocks: [
        {
          type: "p",
          text: "Mangala'da her şey basit bir saymayla başlar. Kuyuların, sağdan sayınca hazinene 1 ila 6 adım uzaklıktadır: hazinenin yanındaki kuyu 1 adım, en uzaktaki 6 adım. **Taş sayısı uzaklığına eşit olan kuyu tam hazinende biter**, bu da bedava bir ekstra hamle demektir. Her hamleden önce altı kuyunu bu eşleşmeler için tara. (Bu sayım, GameLake'in de kullandığı Kalah kurallarına göredir: dağıtmaya taşları aldığın kuyudan değil, bir sonrakinden başlarsın.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            labels: distances,
            good: [2, 4, 5],
          },
          alt: "Kuyularının altında hazineye kaç adım olduğu yazan bir tahta: soldan sağa 6, 5, 4, 3, 2, 1. Taş sayıları tuttuğu için üç kuyu açık yeşil halkalı: üçüncü kuyu (4 taş), beşinci (2) ve altıncı (1).",
          caption:
            "Açık yeşil sayılar hazinene kalan adımlar. Üç kuyu sayısıyla birebir eşleşiyor (halkalı), yani her biri bir ekstra hamle.",
        },
        {
          type: "p",
          text: "Uzaklığından **fazla** taşı olan kuyular rakibinin tarafına taşar ve ona taş vermiş olursun. **Az** taşı olan kuyular kendi tarafında durur, bu da bir taş alma fırsatı hazırlayabilir. İkisi de kötü değil, ama bedava hamleler tam eşleşmelerde.",
        },
      ],
    },
    {
      heading: "2. Ekstra hamleleri sağdan başlayarak zincirle",
      blocks: [
        {
          type: "p",
          text: "Birden çok kuyu hazırsa **sıra** önemlidir. Dağıttığın her kuyu, sağındaki her kuyuya bir taş bırakır ve onların sayısını değiştirir. Bu yüzden önce **hazinene en yakın** hazır kuyuyu oyna: diğerlerinin hiçbirine dokunmaz. Sonra bir sonrakini oyna, böyle devam et.",
        },
        {
          type: "p",
          text: "Yukarıdaki tahtada sağdan sola oynarsan **üst üste beş hamle** yaparsın: 1 taşlı kuyu, sonra 2 taşlı kuyu (ilk kuyuya tam 1 taş geri koyar), yine 1 taşlı kuyu, sonra 4 taşlı kuyu (son kuyuya 1 taş bırakır) ve son kuyu bir kez daha. Daha normal bir hamleye başlamadan hazinene 5 taş girmiş olur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            sow: 2,
            bad: [4, 5],
          },
          alt: "Aynı tahta, bu kez önce üçüncü kuyu dağıtılmış. 4 taşı sonraki üç kuyuya ve hazineye düşüyor; beşinci kuyuda artık 3, altıncıda 2 taş var ve ikisi de artık ekstra hamle değil (turuncu halkalı).",
          caption:
            "Önce 4 taşlı kuyuyu oynarsan yine bir ekstra hamle alırsın, ama sağındaki iki hazır kuyuya birer taş ekleyip ikisini de bozarsın.",
        },
      ],
    },
    {
      heading: "3. Üçüncü kuyuyla aç, sonra altıncıyı oyna",
      blocks: [
        {
          type: "p",
          text: "Başlangıçta her kuyuda 4 taş var ve hazinene 4 adım uzaktaki tek kuyu **soldan üçüncü kuyun**. Onu oynayınca son taş hazinene düşer; hazinende 1 taşla bir daha oynarsın. Güçlü bir devam hamlesi, artık 5 taşı olan **altıncı kuyu** (hazinenin yanındaki): hazinene bir taş daha koyar, dört taşı da kendi kuyularından uzağa, rakibinin tarafına gönderir. Zor seviyedeki Hops'un hesapları da bu klasik açılışı doğruluyor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "Başlangıç pozisyonunda üçüncü kuyun dağıtılmış: dört taşı dördüncü, beşinci ve altıncı kuyulara, sonuncusu hazinene düşüyor; ekstra hamle olduğu için hazine açık yeşil halkalı.",
          caption: "En bilinen ilk hamle: 4 taş, 4 adım, ekstra hamle.",
        },
      ],
    },
    {
      heading: "4. Boş kuyularınla taş alma fırsatı hazırla",
      blocks: [
        {
          type: "p",
          text: "Son taşın **kendi tarafındaki boş bir kuyuya** düşerse ve karşıdaki kuyuda taş varsa onları alırsın. En iyi alışlar önceden planlanır: **büyük bir yığının** karşısında boş bir kuyu ve onun solunda, oraya tam ulaşacak kadar taşı olan bir kuyu.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Birinci kuyunda 2 taş var, üçüncü kuyun boş ve karşısında Hops'un 5 taşlı kuyusu duruyor. Birinci kuyuyu dağıtınca son taş boş üçüncü kuyuya düşüyor; turuncu oklar karşıdaki 5 taşı ve senin taşını hazinene taşıyor.",
          caption:
            "2 taş, 2 adım, 5 taşın karşısındaki boş kuyuya: 6 taşlık bir alış.",
        },
        {
          type: "ul",
          items: [
            "Bir kuyuyu dağıtarak bilerek boşalt, sonraki hamlende başka bir kuyuyu ona nişan al.",
            "**13 taşlı** bir kuyu tahtada tam tur atar ve artık boş olan kendisine düşer: karşısında ne birikmişse uzaktan alırsın.",
            "Taş almak sıranı bitirir. Bu yüzden ekstra hamlelerini **önce** yap, taş almayı son hamleye bırak.",
          ],
        },
      ],
    },
    {
      heading: "5. Büyük yığınlarını koru",
      blocks: [
        {
          type: "p",
          text: "Rakibin de aynı fırsatları kolluyor. Sıranı bitirmeden önce **onun tarafındaki her boş kuyuya** bak: karşısında senin büyük bir yığının var mı, rakibinin kuyularından biri oraya ulaşabiliyor mu? Öyleyse iki çaren var.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 2, 0, 9, 3, 1, 8, 2, 1, 0, 3, 2, 2, 14],
            sow: 7,
            side: 1,
            bad: [3],
          },
          alt: "Üst sıranın en sağındaki Hops kuyusunda 2 taş var. Onu dağıtınca son taş, senin 9 taşlı kuyunun karşısındaki boş Hops kuyusuna düşüyor; turuncu oklar senin 9 taşını ve onun 1 taşını soldaki Hops hazinesine taşıyor.",
          caption:
            "Tehlike: Hops'un 2 taşlı kuyusu, tam senin 9 taşının karşısındaki boş kuyusunda biter. Böyle bırakırsan 10 taş alır.",
        },
        {
          type: "ol",
          items: [
            "**Yığını kaldır.** 9 taşı dağıtırsan taşlar kendi sıran boyunca ve Hops'un tarafına yayılır; biri de onun boş kuyusunu doldurur.",
            "**Düşeceği yeri kapat.** Onun ihtiyaç duyduğu boş kuyuya bir taş bırak (ya da dağıtacağı kuyuya bırak ki fazla gelip ileri gitsin). Boş olmayan bir kuyu taş aldırmaz.",
          ],
        },
        {
          type: "tip",
          text: "GameLake'te **Öğret**'e bastığında yığınlarından biri tehlikedeyse Hops oynaman gereken kuyuyu parlatır ve hamlenin yığını güvene mi aldığını, yoksa düşeceği yeri mi kapattığını söyler.",
        },
      ],
    },
    {
      heading: "6. Rakibinin ekstra hamlelerini izle",
      blocks: [
        {
          type: "p",
          text: "Sayma hilesi rakibin için de geçerli. Onun kuyuları **kendi** hazinesine 1 ila 6 adım uzaktadır ve onun sağından (senin solundan) sayılır. Ekstra hamleye hazır birkaç kuyusu varsa senin bir taşın eşleşmeyi bozabilir: onun tarafına uzanan bir kuyuyu dağıtınca geçtiğin her kuyuya 1 taş eklenir, böylece hazır bir 2, işe yaramaz bir 3'e dönüşür.",
        },
      ],
    },
    {
      heading: "7. Oyun sonunda taş biriktir ve 25'e kadar say",
      blocks: [
        {
          type: "p",
          text: "Bir sıra boşalınca oyun durur ve her tarafta kalan taşlar sahibine gider. Bu yüzden oyunun sonlarına doğru **kendi tarafındaki taşlar neredeyse hazinendekiler kadar değerlidir**; rakibinin tarafına dağıttığın taşlarsa onun olabilir. Yaygın bir plan, hazinenden uzaktaki sol kuyularından birinde bir yığın büyütmek ve öbür sırayı besleyen hamlelerden kaçınmaktır.",
        },
        {
          type: "p",
          text: "Toplamı aklında tut. Oyunda 48 taş var, yani **hazinende 25 taş kesin galibiyettir**: oraya ulaşınca risk alma, sadece rakibinin taş almasını engelle. Gerideysen bir taş alma fırsatı ya da uzun bir ekstra hamle zinciri ara; yavaş hamlelerle arayı kapatamazsın.",
        },
      ],
    },
    {
      heading: "8. Her kuyu için bir hamle ileriyi düşün",
      blocks: [
        {
          type: "p",
          text: "Karar vermeden önce oynamak istediğin kuyu için üç soru sor: **Son taş nereye düşecek?** (hazine, boş bir kuyu ya da zararsız bir yer). **Rakibime ne veriyor?** (onun tarafına taş, hazır bir kuyu, bir taş alma fırsatı). **Sonraki hamlede bana ne bırakıyor?** (yeni bir hazır kuyu, nişan alınacak yeni bir boş kuyu). Güçlü oyun büyük ölçüde bunu her hamlede altı kuyunun hepsi için yapmaktır.",
        },
        {
          type: "p",
          text: "Başta bu kadar saymak yorucu gelebilir; bu yüzden [GameLake'teki Mangala](/tr/oyunlar/mangala/) her kuyunun üstünde taş sayısını, dağıtırken de elinde kalan taşları altın renkli bir sayıyla gösterir. Saymayı alıştırmak için Kolay seviyede Hops'a karşı oyna, emin olmadığında **Öğret**'e bas, sonra Zor'a geç: orada Hops yaklaşık on bir hamle ileriyi görür. Temelleri öğrenince Günlük bulmaca her gün kazanman gereken yeni bir oyun sonu getirir.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mangala'da en iyi ilk hamle hangisi?",
      "Soldan üçüncü kuyunu oyna. 4 taşı var ve hazinene 4 adım uzakta; son taş hazineye düşer ve bir daha oynarsın. Yaygın devam hamlesi, hazinenin yanındaki kuyudur.",
    ],
    [
      "Mangala'da her zaman kazanmanın bir hilesi var mı?",
      "Her oyunu kazandıran bir hile yok, ama ilk başlamak işe yarar: bilgisayar analizi, standart 6 kuyulu, 4 taşlı Mangala'da (Kalah) kusursuz oynayan ilk oyuncunun kazanmayı garantileyebildiğini gösteriyor. Pratikte ekstra hamleleri zincirlemek ve taş kaptırmamak, sıradan oyunculara karşı çoğu oyunu kazandırır.",
    ],
    [
      "Mangala'da taş biriktirmek mantıklı mı?",
      "Oyunun sonlarına doğru evet. Bir sıra boşaldığında kendi tarafında kalan taşlar hazinene gider, yani büyük bir yığın çok şey kazandırabilir. Yalnız onu rakibinin boş kuyularından uzak tut, yoksa ona hediye edersin.",
    ],
    [
      "Mangala'da kazanmak için kaç taş gerekir?",
      "25. Toplam 48 taş olduğu için hazinende 25 ya da daha fazla taş varsa rakibin sana yetişemez.",
    ],
    [
      "Rakibin taş almasını nasıl engellerim?",
      "Nişan aldığı yığını kaldır ya da son taşının düşeceği boş kuyuya bir taş bırak. Boş kuyuya bir taş girdiği anda tehlike kalkar.",
    ],
  ],
  related: [
    "how-to-play-mancala",
    "how-to-win-at-reversi",
    "how-to-win-checkers",
    "dominoes-strategy",
  ],
};

export default article;
