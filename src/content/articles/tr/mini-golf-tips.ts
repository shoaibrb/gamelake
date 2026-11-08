import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "mini-golf-taktikleri",
  game: "minigolf",
  title: "Mini Golf Taktikleri: Daha İyi Oyna ve Kazan",
  seoTitle: "Mini Golf Taktikleri: Daha İyi Oyna ve Kazan | GameLake",
  description:
    "Skorunu düşüren mini golf taktikleri: hızını kontrol et, kenarlıktan sektir, eğimi oku, değirmen ve kütüklerde zamanlamayı tuttur, eşyaları iyi kullan.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "Mini golfte daha iyi olmak için her şeyden önce **hızını** kontrol et: yavaşça gelen top deliğe düşer, hızlı top deliğin ağzına çarpıp geçer. **Kenarlıkları** sektirme vuruşları için kullan (top kenarlıktan aşağı yukarı çarptığı açıyla çıkar), vurmadan önce **eğimi oku**, yel değirmenlerinde ve kayan kütüklerde **zamanlamayı** tuttur ve sudan uzakta **güvenli** oyna. İki vuruş, suya düşmekten her zaman iyidir.",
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
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 82 }] },
              alt: "Nilüfer Gölü'nün 1. deliği yukarıdan: mavi suyun üstünde krem kenarlıklı düz bir yeşil yol, başlangıç altta, kırmızı bayraklı delik üste yakın. Limon yeşili noktalı bir çizgi başlangıçtan dümdüz deliğe çıkıyor.",
              caption: "Yavaşça gelen top deliğe düşer.",
            },
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 92, tone: "bad" }] },
              alt: "Aynı delik. Turuncu noktalı bir çizgi deliğin üstünden dümdüz geçiyor ve onun ötesinde, üst kenarlığa yakın, turuncu bir halkanın işaretlediği yerde duruyor.",
              caption: "Aynı çizgide biraz daha sert: deliğin ağzına çarpar ve geçip gider.",
            },
          ],
        },
        {
          type: "p",
          text: "Iskalarsa topun deliği birkaç top boyu geçip durmasını hedefle. Böylece ıska bile kolay bir dokunuş bırakır. Buna **yaklaştırma** denir ve iyi oyuncular üç vuruştan böyle kaçınır. Kolay'da uzun noktalı kılavuz topun nereye yuvarlanacağını gösterir; Orta'da kısadır, Zor'da ise kararı sen verirsin, o yüzden çekiş hissine erkenden alış.",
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
          diagram: { kind: "lakegolf", hole: 15, shots: [{ angle: 74, power: 64 }] },
          alt: "Nilüfer Gölü'nün 15. deliği yukarıdan: başlangıçtan çıkan dar bir yol geniş, yuvarlak bir yeşil alana açılıyor; oklar deliğin bulunduğu çukura inen eğimleri gösteriyor, sağda bir kum alanı var. Limon yeşili noktalı çizgi sağa doğru çıkıyor, yol genişlemeden hemen önce sağ kenarlığı sıyırıyor ve kıvrılıp deliğe giriyor.",
          caption:
            "15. delik, Vadi: sağ taraftan nişan al. Top, yol açılmadan hemen önce sağ kenarlığı sıyırır ve çukura inen eğim onu deliğe taşır.",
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
          text: "Tepeler, top üzerlerinde olduğu sürece onu aşağı doğru çeker ve Nilüfer Gölü'nde top asla bir eğimde durmaz: yokuşun yarısında durursa geri yuvarlanır. Yokuş yukarı sandığından fazla, yokuş aşağı çok daha az güç gerekir. Tepe çıkarken hızı alır, inerken geri verir; o yüzden gücü sadece ilk çıkışa göre değil, bütün yolculuğa göre ayarla.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 5,
            shots: [
              { angle: 90, power: 82 },
              { angle: 90, power: 60, tone: "bad" },
            ],
          },
          alt: "Nilüfer Gölü'nün 5. deliği yukarıdan: ortasında bir tümsek olan düz bir yol; tümseğin iki yanındaki oklar yokuş yukarıyı gösteriyor. Limon yeşili noktalı çizgi başlangıçtan tümseği aşıp üstteki deliğe giriyor. Aynı çizgideki turuncu noktalı çizgi, ilk yokuşun hemen önünde, tümseğin dibinde bir halkayla bitiyor.",
          caption:
            "5. delik, Küçük Tepe. Yeşil vuruş tümseği aşıp deliğe düşecek kadar hızlı. Turuncu çok yumuşak: tırmanır, durur ve en aşağıya kadar geri yuvarlanır.",
        },
        {
          type: "p",
          text: "Hız pedleri (oklu turuncu pedler) topu okların gösterdiği yöne iter ve 10. delikte onu yükseltilmiş bir yeşile taşır. 14. delikteki, Kaygan İskele'deki ıslak tahtalar topu neredeyse hiç yavaşlatmaz: göründüğünden çok daha yumuşak vur. Kum ise topu hemen durdurur, o yüzden etrafından geçen bir çizgi ara.",
        },
      ],
    },
    {
      heading: "4. Değirmenlerde ve kayan kütüklerde zamanlama",
      blocks: [
        {
          type: "p",
          text: "Yel değirmeninin kanatları geçidin önüne iner ve top geldiğinde yoldaysa onu geri iter. Hazır olur olmaz vurma: kanatların bir kez dönüşünü izle ve top geçide kanatlar yukarıdayken varacak şekilde vur. Topun oraya varması biraz sürer, yani geçit açıldığında değil, açılmadan önce vurursun.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 126, shots: [{ angle: 90, power: 92, tick: 0 }] },
              alt: "Nilüfer Gölü'nün 7. deliği yukarıdan: ortasında yolu kesen kırmızı bir değirmen gövdesi ve tam ortasında açık bir geçit olan düz bir yol. Limon yeşili noktalı çizgi başlangıçtan dümdüz geçitten geçiyor ve deliğe giriyor.",
              caption: "Doğru zamanlama: top geçide vardığında kanatlar yukarıda, top deliğe kadar gider.",
            },
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 277, shots: [{ angle: 90, power: 92, tick: 150, tone: "bad" }] },
              alt: "Aynı değirmen, bu kez geçidin önünde beyaz bir kanat var. Turuncu noktalı çizgi başlangıçtan kanada kadar çıkıyor ve yoldan geri iniyor; yolun üçte birinde turuncu bir halkayla bitiyor.",
              caption: "Aynı vuruş, bir saniyeden biraz sonra: top vardığında bir kanat aşağıda ve onu geri iter.",
            },
          ],
        },
        {
          type: "p",
          text: "13. delik, İkiz Değirmen'de farklı tempoda dönen iki değirmen var: ilkinden temiz geç, sonra ikincisinin zamanlamasını topun durduğu yerden ayarla. 16. delik, Yuvarlanan Kütükler'de iki kütük yolun bir yanından öbürüne kayar: birinin gidip gelişini izle ve top oradan kütük çekildikten hemen sonra geçecek şekilde vur. Geri itilmenin cezası yoktur, sadece vuruş sayılır.",
        },
      ],
    },
    {
      heading: "5. Su yanında güvenli oyna",
      blocks: [
        {
          type: "p",
          text: "Bir gölet sana vuruşu ve bir ceza vuruşunu kaybettirir, sonra aynı yerden tekrar oynarsın. Deliğe giden çizgi bir göletin yakınından geçiyorsa, yeşilin güvenli tarafına oynayıp iki vuruşta bitirmek genelde tek vuruşa kumar oynamaktan iyidir. Dar köprülerde önemli olan nişandır; bırakmadan önce çekişi dümdüz hizalamak için bir an dur.",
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
            "**Hayalet top:** bir vuruş boyunca tamponların, değirmenlerin ve kütüklerin içinden geçer. İkiz Değirmen, Yuvarlanan Kütükler ya da son delikteki değirmen için sakla; zamanlama derdini tamamen ortadan kaldırır.",
            "**Mıknatıs delik:** delik topu daha uzaktan çeker. Normalde ancak yaklaştırabileceğin uzun vuruşlarda en iyisidir.",
            "**Yapışkan top:** eğimler onu kaydırmaz ve daha erken durur. Fazla giden topun geri yuvarlandığı Vadi ya da Uzun Yol'da kullan.",
            "**Mulligan:** son vuruşunu yeniden yap. Suya düşen ya da çok uzağa kaçan vuruş için sakla.",
          ],
        },
      ],
    },
    {
      heading: "7. Vurmadan önce bak",
      blocks: [
        {
          type: "p",
          text: "Her delik önce deliğin tamamını gösterir: bu birkaç saniyeyi göletleri, eğimleri ve en iyi çizgiyi görmek için kullan. Sonra kamerayı çevirmek için topundan uzakta herhangi bir yeri sürükle, dar bir geçide yakınlaşmak için iki parmakla sıkıştır ya da tekerleği çevir. İleriye bakmak için 🔭'a, topuna dönmek için ⟲'a bas. Bir virajı yandan görmek, topun arkasından fark etmeyeceğin bir sektirme yolunu çoğu zaman gösterir.",
        },
      ],
    },
    {
      heading: "8. Tek vuruşta deliğe hazırlık",
      blocks: [
        {
          type: "ul",
          items: [
            "**Deliklerini seç.** Tek vuruşta delik; İlk Vuruş, Tahta Köprü ve Küçük Tepe gibi kısa, düz deliklerde gerçekçidir. Göletli ya da değirmenli deliklerde par için oyna.",
            "**Önce çizgiyi bul,** sonra gücü ayarla. Topun deliği biraz geçip durduğunu hayal et.",
            "**Kenarlıkları kullan.** Kenarlıktan tek bir sektirme ikiyi bire çevirebilir, Vadi'de olduğu gibi.",
            "**İşe yarayanı tekrarla.** Nilüfer Gölü her oynadığında aynıdır, o yüzden geçen sefer giren vuruşu hatırla.",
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
          text: "Her vuruşun nereye yuvarlanacağını uzun noktalı bir kılavuzun gösterdiği Kolay'da başla, sonra Orta ve Zor'a geç; skorunu herkesinkiyle karşılaştırmak için de Günlük'ü dene. Oyunda yeni misin? [Mini golf nasıl oynanır](/tr/rehberler/mini-golf-nasil-oynanir/) yazısıyla başla.",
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
      "Genelde hayır. Sert vuruşlar yokuş yukarı, kumdan çıkarken ya da uzun sektirmelerde işe yarar; ama fazla hızlı top deliği geçer ve suya bile gidebilir.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
