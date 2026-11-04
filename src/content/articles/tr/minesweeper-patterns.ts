import type { TranslatedArticle } from "../types";

/*
 * Diagrams copied verbatim from the English guide (brute-force checked there).
 */

const article: TranslatedArticle = {
  source: "minesweeper-patterns",
  slug: "mayin-tarlasi-desenleri",
  game: "minesweeper",
  title: "Mayın Tarlası Desenleri: 1-2-1, 1-2-2-1 ve Fazlası",
  seoTitle: "Mayın Tarlası Desenleri: 1-2-1, 1-2-2-1 | GameLake",
  description:
    "Çizimli Mayın Tarlası desen sayfası: 1-2, 1-2-1, 1-2-2-1, duvardan 1-1, gizli desenleri ortaya çıkarmak için bayrak çıkarma ve 1-2-2-2-1 tuzağı.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mayın Tarlası desenleri, düz bir kapalı kare çizgisi boyunca komşu sayıları okumanın kısa yollarıdır. **1-2-1**, iki 1'in yanında mayın ve 2'nin yanında güvenli bir kare demektir; **1-2-2-1** ise iki 2'nin yanında mayın ve 1'lerin yanında güvenli kareler demektir. Önce bayraklı mayınları sayıdan çıkar; pek çok zor sınır bunlardan birine dönüşür.",
  sections: [
    {
      heading: "Bu desen sayfası nasıl kullanılır",
      blocks: [
        {
          type: "p",
          text: "Desenler bir **sınır** boyunca okunur: yanında düz bir kapalı kare çizgisi olan düz bir sayı sırası. Aşağıdaki her çizimde halkalı sayılar sonucu kanıtlayan sayılardır; turuncu dikenli işaret mayın **olmak zorunda** olan kareyi, yeşil tik ise güvenli **olmak zorunda** olan kareyi gösterir. Altyazı aksini söylemiyorsa resim daha uzun bir sınırın kısa bir parçasıdır, yani tahta iki uçtan da devam eder.",
        },
        {
          type: "p",
          text: "Sayıları okumada, bayrak koymada ve akorda yeniysen [Mayın Tarlası nasıl kazanılır](/tr/rehberler/mayin-tarlasi-nasil-kazanilir/) ile başla. Bu sayfa, tahtanın yanında açık tutacağın başvuru kâğıdıdır.",
        },
        {
          type: "table",
          head: ["Desen", "Sana ne söyler"],
          rows: [
            [
              "1-2",
              "Yalnızca 2'nin değdiği kare mayın; yalnızca 1'in değdiği kare güvenli.",
            ],
            [
              "1-2-1",
              "İki 1'in yanında mayın, 2'nin yanındaki kare güvenli.",
            ],
            [
              "1-2-2-1",
              "İki 2'nin yanında mayın, 1'lerin yanındaki kareler güvenli.",
            ],
            [
              "Duvardan 1-1",
              "Tahtanın kenarından başlayarak üçüncü kare güvenli.",
            ],
            [
              "Önce bayraklar",
              "Bayraklı mayınları çıkar: bir bayrağın yanındaki 2-3-2, kılık değiştirmiş bir 1-2-1 olabilir.",
            ],
            [
              "1-2-2-2-1",
              "Yalnızca ortadaki kare kesin (mayın); gerisi başka sayılara ihtiyaç duyar.",
            ],
          ],
          caption:
            "Sınır düz olduğu sürece her desen yan çevrilmiş ya da ters dönmüş halde de işler.",
        },
      ],
    },
    {
      heading: "1-2: her desenin altındaki kural",
      blocks: [
        {
          type: "p",
          text: "Sınır boyunca yan yana bir 1 ile bir 2 al. Her biri üç kapalı kareye değer ve **ikisini paylaşırlar**. 1, paylaşılan karelerde en fazla bir mayına izin verir, bu yüzden 2 ikinci mayınını yalnızca kendisinin değdiği karede bulmak zorundadır. Aynı 1'in tek mayını paylaşılan ikilinin içinde bir yerdedir, yani yalnızca 1'in değdiği kare güvenlidir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S##M#", "1111211", "......."],
            focus: ["1,3", "1,4"],
          },
          alt: "1, 1, 1, 1, 2, 1, 1 sayılarının üstünde kapalı karelerden bir sınır. Halkalı 1 ve 2 iki kapalı kareyi paylaşıyor. 2'nin sağ üstündeki kare mayın, 1'in sol üstündeki kare güvenli olarak işaretli.",
          caption:
            "Halkalı 1-2'yi oku: 2'nin uzaktaki karesi mayın, 1'in uzaktaki karesi güvenli.",
        },
        {
          type: "p",
          text: "Bu sayfadaki diğer her desen, bu karşılaştırmanın her uçtan bir kez olmak üzere iki kez yapılmasıdır. Hiçbir listede olmayan bir şekille karşılaşınca da aynı şeyi yap: iki komşu sayı seç, yalnızca birinin değdiği kareleri bul ve her birinin kaç mayın tutması gerektiğini sor.",
        },
      ],
    },
    {
      heading: "1-2-1: mayınlar 1'lerin yanında",
      blocks: [
        {
          type: "p",
          text: "1-2 kuralını önce soldan, sonra sağdan oku. Her 1-2 ikilisi 2'nin uzak tarafına bir mayın koyar, böylece mayınlar iki 1'in yanına düşer. Artık 2'nin iki mayını da tamamdır, bu da hemen yanındaki kareyi güvenli yapar; her 1 de tamamlandığı için dıştaki kareler de güvenlidir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SMSMS#", "1112111", "......."],
            focus: ["1,2", "1,3", "1,4"],
          },
          alt: "1, 1, 1, 2, 1, 1, 1 sayılarının üstünde kapalı karelerden bir sınır. Halkalı 1-2-1'in çevresinde her 1'in yanındaki kareler mayın, 2'nin yanındaki ve desenin hemen dışındaki kareler güvenli.",
          caption:
            "1-2-1 çözüldü: üç sayıdan iki mayın, üç güvenli kare.",
        },
      ],
    },
    {
      heading: "1-2-2-1: mayınlar 2'lerin yanında",
      blocks: [
        {
          type: "p",
          text: "Bir 2 daha ekle, cevap tersine döner. Soldaki 1-2 ikilisi ikinci 2'nin yanına bir mayın koyar; sağdaki ikili de birinci 2'nin yanına. Yani **iki mayın da 2'lerin yanında durur** ve zaten tamamlanmış 1'ler yanlarındaki kareleri güvenli yapar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11122111", "........"],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "1, 1, 1, 2, 2, 1, 1, 1 sayılarının üstünde kapalı karelerden bir sınır. Halkalı 1-2-2-1'in çevresinde 2'lerin yanındaki iki kare mayın, her iki yandaki ikişer kare güvenli.",
          caption:
            "1-2-2-1 çözüldü: mayınlar 2'lerin yanında, çevrelerinde dört güvenli kare.",
        },
        {
          type: "tip",
          text: "İkisini kolayca hatırlamanın yolu: 1-2-1'de mayınlar **1'lerin**, 1-2-2-1'de **2'lerin** altındadır.",
        },
      ],
    },
    {
      heading: "Duvardan 1-1",
      blocks: [
        {
          type: "p",
          text: "Tahtanın kenarına dayanan bir sayı daha az kareye değer, bu da onu güçlü yapar. Uçtaki bir 1 yalnızca iki kapalı kareye değer. Yanındaki 1 aynı iki kareye artı bir kareye daha değer. Onun mayını zaten ilk ikisindedir, yani **sıradaki üçüncü kare güvenlidir**. Onu aç; yeni sayı genellikle bütün köşeyi çözer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S###", "111111", "......"],
            focus: ["1,0", "1,1"],
          },
          alt: "Tahtanın sol kenarı. Üstte, bir sıra 1'in üzerinde kapalı kareler uzanıyor. İlk iki 1 halkalı ve kenardan üçüncü kapalı kare güvenli olarak işaretli.",
          caption:
            "Bu resmin sol tarafı tahtanın kenarı: ona dayanan 1-1, üçüncü kareyi güvenli yapıyor.",
        },
        {
          type: "p",
          text: "Aynı şey yalnızca tahtanın kenarında değil, açılmış herhangi bir karenin yanında da olur: önemli olan, ilk sayının yalnızca iki kapalı kareye değmesidir.",
        },
      ],
    },
    {
      heading: "Önce bayraklar: kılık değiştirmiş desenler",
      blocks: [
        {
          type: "p",
          text: "Gerçek tahtalar desen sayfalarından daha karışıktır. Bir sınır boyunca uzanan sayılar çoğu zaman diğer tarafta zaten bulduğun bir mayına da değer. Desen aramadan önce **bayrakları çıkar**: bir bayrağa değen 3, kalan kareler için aslında bir 2'dir. Buna çoğu zaman **indirgeme** denir ve sürekli gizli desenler ortaya çıkarır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##SMSMS##", "111232111", "...1F1..."],
            focus: ["1,3", "1,4", "1,5"],
          },
          alt: "1, 1, 1, 2, 3, 2, 1, 1, 1 sayılarının üstünde kapalı karelerden bir sınır; 3'ün hemen altında bayraklı bir mayın var. Halkalı 2-3-2'nin her biri bayrağa değiyor; bayrak çıkarılınca 1-2-1 okunuyor, bu yüzden 2'lerin üstündeki kareler mayın, 3'ün üstündeki ve iki yandaki kareler güvenli.",
          caption:
            "Halkalı 2-3-2'nin her biri alttaki bayrağa değiyor. Onu çıkar, 1-2-1 okunur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11233111", "..1F1..."],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "1, 1, 2, 3, 3, 1, 1, 1 sayılarının üstünde bir sınır; ilk 3'ün altında bayraklı bir mayın var. Halkalı 2-3-3-1: ilk üçünün her biri bayrağa değiyor, yani 1-2-2-1 okunuyor ve mayınlar 3'lerin yanına düşüyor.",
          caption:
            "Burada bayrak 2'ye ve iki 3'e değiyor ama son 1'e değmiyor: 2-3-3-1, 1-2-2-1 olur.",
        },
        {
          type: "p",
          text: "Bayrağın gerçekte hangi sayılara değdiğine bak. İkinci resimde son 1 fazla uzakta, bu yüzden değerini korur; yalnızca ilk üç sayı bir azalır.",
        },
      ],
    },
    {
      heading: "1-2-2-2-1: yalnızca yarı çözülen desen",
      blocks: [
        {
          type: "p",
          text: "Her şekil tam bir cevap vermez. Düz bir sınır boyunca 1-2-2-2-1'in mayınlarını yerleştirmenin tam iki yolu vardır ve bunlar yalnızca üç karede anlaşır: **ortadaki 2'nin yanındaki kare her zaman mayındır** ve desenin iki ucunun ötesindeki kareler her zaman güvenlidir. Diğer dört kare ikişer eşleşir: ya ikinci ile beşinci ya da üçüncü ile altıncı mayındır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["S##M##S", "1122211", "......."],
            focus: ["1,1", "1,2", "1,3", "1,4", "1,5"],
          },
          alt: "1, 1, 2, 2, 2, 1, 1 sayılarının üstünde kapalı karelerden bir sınır. Halkalı 1-2-2-2-1'in çevresinde ortadaki 2'nin yanındaki kare mayın, desenin hemen dışındaki iki kare güvenli, aradaki dört kare ise henüz karar verilemediği için kapalı bırakılmış.",
          caption:
            "Yalnızca ortadaki mayın ve dıştaki iki güvenli kare kesin. Dört kapalı kare başka yerden yardım bekliyor.",
        },
        {
          type: "p",
          text: "O yüzden kesin olanı al (ortadaki mayına bayrak koy, iki güvenli kareyi aç) ve gerisine yeni sayılar karar versin. Ders bu tek şeklin ötesine geçer: bir desen ancak bir cevabı zorunlu kılıyorsa desendir. Bir şekil tanıdık geliyor ama ikisi de uyan iki farklı mayın düzeni çizebiliyorsan, başka yere bakmaya devam et.",
        },
      ],
    },
    {
      heading: "Desenleri çalış",
      blocks: [
        {
          type: "p",
          text: "GameLake'te her tahta ilk dokunuşundan itibaren mantıkla çözülebilecek şekilde oluşturulur; bu da onu bu şekilleri çalışmak için iyi bir yer yapar: takıldığında mutlaka bir çıkarım vardır. **Öğret**'e dokun; Hops okunacak sayıları ve onların karar verdiği kareleri halkayla işaretler, sonra nedenini, tıpkı bu sayfadaki çizimler gibi sade bir dille açıklar.",
        },
        {
          type: "ol",
          items: [
            "1-2-1 ve 1-2-2-1'i saymadan fark edene kadar **Kolay** (9×9, 10 mayın) oyna.",
            "**Orta**'ya (14×10, 21 mayın) geç ve her desen kontrolünden önce bayrakları çıkarmayı alışkanlık haline getir.",
            "**Zor**'da (18×12, 36 mayın) önce 1-2 ikililerini ara: en yaygın olanlar onlardır ve gerisinin kilidini açarlar.",
          ],
        },
        {
          type: "p",
          text: "Bütün kurallar ve oyunun nereden geldiği için [Mayın Tarlası kuralları ve tarihi](/tr/rehberler/mayin-tarlasi-kurallari-ve-tarihi/) rehberine bak.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mayın Tarlası'nda 1-2-1 ne demek?",
      "Düz bir kapalı kare çizgisi boyunca mayınlar iki 1'in yanındadır ve 2'nin yanındaki kare güvenlidir.",
    ],
    [
      "Mayın Tarlası'nda 1-2-2-1 ne demek?",
      "Düz bir kapalı kare çizgisi boyunca iki mayın 2'lerin yanındadır ve 1'lerin yanındaki kareler güvenlidir.",
    ],
    [
      "Mayın Tarlası'nda indirgeme nedir?",
      "Zaten bildiğin mayınları her sayıdan çıkarmak. Bir bayrağa değen 3, diğer kareleri için 2 gibi davranır; bu da çoğu zaman tanıdık bir deseni ortaya çıkarır.",
    ],
    [
      "Mayın Tarlası desenleri dikey de işler mi?",
      "Evet. Desenler düz bir sınır boyunca her yönde işler: satırlarda, sütunlarda ve tahtanın kenarında.",
    ],
    [
      "Her desen tamamen çözülür mü?",
      "Hayır. Örneğin 1-2-2-2-1 yalnızca ortadaki mayını ve uçlarının ötesindeki kareleri kanıtlar. Diğer kareler başka sayılardan bilgi gerektirir.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
    "nonogram-techniques",
  ],
};

export default article;
