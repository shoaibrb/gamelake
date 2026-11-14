import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "mini-golf-taktikleri",
  game: "minigolf",
  title: "Mini Golf Taktikleri: Daha İyi Oyna ve Kazan",
  seoTitle: "Mini Golf Taktikleri: Daha İyi Oyna ve Kazan | GameLake",
  description:
    "Skorunu düşüren mini golf taktikleri: hızını kontrol et, kenarlardan sektir, yokuşları oku, yel değirmenleri ve hareketli engellerde zamanlamayı tuttur, eşyaları iyi kullan, çukurların yanında güvenli oyna.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "Mini golfte gelişmek için her şeyden önce **hızını** kontrol et: yavaşça gelen top deliğe düşer, hızlı olan kenara takılıp geçer. Sektirme vuruşları için **kenarları** kullan (top kenardan aşağı yukarı geldiği açıyla çıkar), vurmadan önce **yokuşları** oku, yel değirmenleri ve hareketli engellerde **zamanlamayı** tuttur ve çukurlardan ve açık kenarlardan uzak durarak **güvenli** oyna. İki vuruş her zaman bir cezadan iyidir.",
  sections: [
    {
      heading: "1. Önce hız, sonra nişan",
      blocks: [
        {
          type: "p",
          text: "Vuruşların çoğu yönden değil hızdan kaybedilir. Delik sadece yavaş gelen topu yakalar ve top ne kadar yavaşsa deliğin o kadar çoğunu kullanabilir: biraz şaşmış yumuşak bir vuruş yine de deliğe kıvrılabilir, tam ortadan giden hızlı bir vuruş ise deliğin ağzına çarpıp yoluna devam edebilir.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
              alt: "Çit Parkı'nın 2. deliği, Yel Değirmeni Kapısı, yukarıdan: ortasında bir çit ve çitte bir yel değirmeni kapısı olan çizgili bir çimen, başlangıç altta, kırmızı bayraklı delik üstte. Limon yeşili noktalı bir çizgi başlangıçtan dümdüz kapıdan geçip deliğe giriyor.",
              caption: "Yavaşça gelen top deliğe düşer.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 90, power: 95, tone: "bad" }] },
              alt: "Aynı delik. Turuncu noktalı bir çizgi kapıdan dümdüz yukarı çıkıyor, deliğin üstünden geçiyor ve hemen arkasında, topu gösteren turuncu bir halkada duruyor.",
              caption: "Aynı çizgide biraz daha sert: deliğin ağzına çarpar ve geçip gider.",
            },
          ],
        },
        {
          type: "p",
          text: "Iskalarsa topun deliği birkaç top boyu geçip durmasını hedefle. Böylece ıska bile kolay bir dokunuş bırakır. Buna **yaklaştırma** denir ve iyi oyuncular üç vuruştan böyle kaçınır. Ok yalnızca yönü ve gücü gösterir (yeşil, sarı, kırmızı), topun nerede duracağını göstermez, o yüzden çekiş hissine erkenden alış.",
        },
      ],
    },
    {
      heading: "2. Kenarlıktan sektir",
      blocks: [
        {
          type: "p",
          text: "Delik bir virajın arkasında ya da bir şeyin gerisindeyse aradan sıkıştırmaya çalışma. Kenarlığı ayna gibi kullan: top aşağı yukarı girdiği açıyla çıkar. Topu deliğe gönderen noktayı kenarlıkta seç, oraya nişan al ve dönüşü kenarlığa bırak.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "garden", hole: 4, shots: [{ angle: 7.375, power: 64.9 }] },
          alt: "Çit Parkı'nın 4. deliği, Çim Biçme Yolu, yukarıdan: her birinin ortasında bir boşluk olan iki çitle kesilen bir çimen ve aşağı yukarı giden çim biçme makineleri. Limon yeşili noktalı bir çizgi soldaki başlangıçtan çıkıyor, çimenin alt ve üst kenarlarından zikzak çizerek sekiyor, makinelerin yanından geçiyor ve sağdaki delikte bitiyor.",
          caption:
            "4. delik, Çim Biçme Yolu: makinelerin arasından dümdüz geçmek yerine bu vuruş çimenin kenarlarından zikzak çizerek sekip deliğe düşüyor.",
        },
        {
          type: "tip",
          text: "Her çarpma topun biraz hızını alır, bu yüzden sektirme vuruşu aynı uzunluktaki düz bir vuruştan biraz daha fazla güç ister. Tamponlar farklıdır: topu ekstra hızla geri iterler, o yüzden onları kullanmak istemiyorsan yakınlarına vurma.",
        },
      ],
    },
    {
      heading: "3. Vurmadan önce eğimi oku",
      blocks: [
        {
          type: "p",
          text: "Tepeler top üstlerindeyken onu sürekli aşağı çeker ve top yokuşta asla durmaz: yolun yarısında durursa geri yuvarlanır. Yokuş yukarı vurmak sandığından fazla güç ister, yokuş aşağı çok daha az. Tepe çıkarken hız alır, inerken geri verir; gücü sadece ilk tırmanışa göre değil, tüm yola göre ayarla. Buzlu Zirve tepelerle dolu.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 5, shots: [{ angle: 5, power: 100 }, { angle: 5, power: 90, tone: "bad" }] },
          alt: "Buzlu Zirve'nin 5. deliği, İglu Tepesi, yukarıdan: tamponlu, karlı alçak bir alan, deliğin etrafında kapısı başlangıca bakan iglu halkası olan bir düzlüğe çıkan uzun bir yokuş ve düzlükte yuvarlanan bir kartopu. Limon yeşili noktalı bir çizgi yokuşu çıkıp igluların önünde, düzlükte duruyor. Aynı hattaki turuncu çizgi yokuşta güçsüz kalıp geri iniyor ve turuncu bir halkada bitiyor.",
          caption:
            "5. delik, İglu Tepesi. Limon yeşili vuruş yokuşu çıkacak hıza sahip. Turuncu olan biraz zayıf: tırmanıyor, duruyor ve geri yuvarlanıyor.",
        },
        {
          type: "p",
          text: "Hız pedleri (oklu turuncu pedler) topu okların gösterdiği yöne iter. Buzlu Zirve'deki buz topu neredeyse hiç yavaşlatmaz, bu yüzden göründüğünden çok daha yumuşak vur. Kum, çiçek tarhları, kar yığınları ve Neon Şehir'in mor yapışkanı topu çok çabuk durdurur; etraflarından dolaşan bir hat ara.",
        },
      ],
    },
    {
      heading: "4. Yel değirmenleri, pervaneler ve hareketli engellerde zamanlama",
      blocks: [
        {
          type: "p",
          text: "Yel değirmeninin kanatları geçidin önüne iner ve top geldiğinde yoldaysa onu geri iter. Hazır olur olmaz vurma: kanatların bir kez dönüşünü izle ve top geçide kanatlar yukarıdayken varacak şekilde vur. Topun oraya varması biraz sürer, yani geçit açıldığında değil, açılmadan önce vurursun.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 90, shots: [{ angle: 89, power: 78, tick: 0 }] },
              alt: "Çit Parkı'nın 2. deliği yukarıdan: ortasında açık bir yel değirmeni kapısı olan bir çit. Limon yeşili noktalı bir çizgi başlangıçtan dümdüz kapıdan geçip deliğe giriyor.",
              caption: "Doğru zamanlama: top geçide vardığında kanatlar yukarıda, top deliğe kadar gider.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 293, shots: [{ angle: 89, power: 78, tick: 200, tone: "bad" }] },
              alt: "Aynı yel değirmeni kapısı, bu kez kapalı. Turuncu noktalı bir çizgi başlangıçtan kapıya kadar çıkıyor ve çimenden geri iniyor, başlangıcın biraz üstünde turuncu bir halkada bitiyor.",
              caption: "Aynı vuruş biraz sonra: top vardığında kanatlar aşağıda ve onu geri gönderiyor.",
            },
          ],
        },
        {
          type: "p",
          text: "Pervaneler sabit hızla döner; çim biçme makineleri, maden vagonları, lazer çubuklar, kartopları ve kardan adamlar sabit bir hatta gidip gelir: birinin gidip gelişini izle, sonra top o noktadan o uzaklaştıktan hemen sonra geçecek şekilde vur. Çarpmanın cezası yoktur, sadece vuruş sayılır.",
        },
      ],
    },
    {
      heading: "5. Çukurların ve kenarların yanında güvenli oyna",
      blocks: [
        {
          type: "p",
          text: "Bir çukur sana vuruşu ve bir ceza vuruşunu kaybettirir, aynı yerden yeniden oynarsın; parkurdan uçan top da öyle. Deliğe giden hat bir çukurun ya da açık bir kenarın yanından geçiyorsa, bire kumar oynamaktansa güvenli tarafa vurup iki yapmak genelde daha iyidir. Dar köprüler nişan işidir, bırakmadan önce çekişi dümdüz hizala. Bir basamağın kenar şeridindeki boşluklar farklıdır: oradan alt kata inmek bedavadır ve çoğu zaman kestirmedir.",
        },
      ],
    },
    {
      heading: "6. Eşyalarını doğru zamanda kullan",
      blocks: [
        {
          type: "p",
          text: "Bir eşya kazanmak için ? kutusunun içinden geç. Çantan üç eşya alır, o yüzden onları sonsuza dek saklamak yerine kullan. Bir eşyayı sıradaki vuruşta açmak için ona dokun.",
        },
        {
          type: "ul",
          items: [
            "**Hayalet top:** bir vuruş boyunca tamponların, değirmenlerin ve hareketli engellerin içinden geçer. Yel Değirmeni Kapısı, Çim Biçme Yolu ya da kartoplarıyla dolu bir delik için sakla; zamanlama derdi tamamen biter.",
            "**Mıknatıs delik:** delik topu daha uzaktan çeker. Normalde ancak yaklaştırabileceğin uzun vuruşlarda en iyisidir.",
            "**Yapışkan top:** daha erken durur. Buzlu Zirve'nin buzunda ya da yokuş aşağı bir vuruşta kullan; fazla koşan top kayıp geçer ya da kaçar.",
            "**Mulligan:** son vuruşunu tekrarla. Çukura düşen ya da çok uzağa giden vuruş için sakla.",
          ],
        },
      ],
    },
    {
      heading: "7. Vurmadan önce bak",
      blocks: [
        {
          type: "p",
          text: "Her delik önce tamamını gösterir: bu saniyelerde çukurları, kenar şeritlerindeki boşlukları, yokuşları ve en iyi hattı gör. Sonra kamerayı çevirmek için topundan uzakta bir yeri sürükle, dar bir geçide yakınlaşmak için parmaklarınla kıstır ya da tekerleği kullan. Parkurun ilerisine bakmak için 🔭'a, topuna dönmek için ⟲'a bas. Bir dönemeci yandan görmek, topun arkasından kaçıracağın bir sektirmeyi çoğu zaman gösterir.",
        },
      ],
    },
    {
      heading: "8. Tek vuruşta deliğe hazırlık",
      blocks: [
        {
          type: "ul",
          items: [
            "**Deliklerini seç.** Tek vuruşta delik, temiz bir hattı olan deliklerde gerçekçidir: kapısı açıkken Yel Değirmeni Kapısı ya da rampadan Tepe Atlayışı gibi. Hareketli engellerle dolu deliklerde par için oyna.",
            "**Önce çizgiyi bul,** sonra gücü ayarla. Topun deliği biraz geçip durduğunu hayal et.",
            "**Kenarları kullan.** Bir kenardan ya da çitten sekme ikiyi bire çevirebilir; Çim Biçme Yolu'nda olduğu gibi.",
            "**İşe yarayanı tekrarla.** Her parkur her oynadığında aynıdır; geçen sefer giren vuruşu (ve ne zaman vurduğunu) hatırla.",
          ],
        },
      ],
    },
    {
      heading: "9. Öğret ile alıştırma yap",
      blocks: [
        {
          type: "p",
          text: "GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyununda **Öğret**'e bas: Kaplumbağa Hops gerçek oyun fiziğiyle bir vuruş planlar, çizgiyi sahaya çizer ve neden işe yaradığını söyler; örneğin tepenin çıkarken hızı alıp inerken geri verdiğini ya da topun değirmene geçit açıkken varması için ne zaman vurman gerektiğini. Oynamak için **Hops'un vuruşunu kullan**'a dokun ve ne olduğunu izle, sonra sıradakini kendin dene. Öğret'in yardım ettiği tur alıştırma sayılır, en iyi skoruna girmez.",
        },
        {
          type: "p",
          text: "Kolay ile başla, sonra Orta ve Zor'a geç, dört parkuru da dene ve skorunu herkesle karşılaştırmak için Günlük'ü oyna. Oyunda yeni misin? [Mini golf nasıl oynanır](/tr/rehberler/mini-golf-nasil-oynanir/) ile başla.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mini golfün sırrı nedir?",
      "Hız kontrolü. Yavaş yuvarlanan top biraz şaşsa da deliğe düşer, hızlı top ise deliğin ağzına çarpıp geçer. Deliği hemen geçip durmayı hedefle ve sektirme vuruşları için kenarlıkları kullan.",
    ],
    [
      "Mini golfte sektirme vuruşu nasıl yapılır?",
      "Kenarlığı ayna gibi düşün: top aşağı yukarı çarptığı açıyla çıkar. Topu deliğe gönderen noktaya nişan al ve her çarpma için biraz güç ekle.",
    ],
    [
      "Mini golfte tek vuruşta delik nasıl yapılır?",
      "Açık çizgisi ya da tek bir kolay sektirmesi olan kısa delikleri seç, önce çizgiyi bul, sonra topun deliği biraz geçip duracağı kadar vur.",
    ],
    [
      "Yel değirmeni nasıl geçilir?",
      "Kanatların bir kez dönüşünü izle ve top geçide kanatlar yukarıdayken varacak şekilde vur. Topun varması biraz sürdüğü için geçit açılmadan biraz önce vur. GameLake'te kanat topu sadece geri iter, ceza yoktur; Hayalet top ise doğrudan içinden geçer.",
    ],
    [
      "Mini golfte topa sert mi vurmalı?",
      "Genelde hayır. Sert vuruşlar yokuş yukarı, kumdan çıkarken ya da uzun sektirmelerde işe yarar ama fazla hızlı bir top deliği geçer ve bir çukura düşebilir ya da kenardan uçabilir.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
