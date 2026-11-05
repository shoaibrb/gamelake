import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "mini-golf-taktikleri",
  game: "minigolf",
  title: "Mini Golf Taktikleri: Daha İyi Oyna ve Kazan",
  seoTitle: "Mini Golf Taktikleri: Daha İyi Oyna ve Kazan | GameLake",
  description:
    "Skorunu düşüren mini golf taktikleri: hızını kontrol et, duvardan sektir, eğimi oku, değirmen ve kütüklerde zamanlamayı tuttur, su yanında güvenli oyna.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Mini golfte daha iyi olmak için her şeyden önce **hızını** kontrol et: yavaşça gelen top deliğe düşer, hızlı top üstünden atlar. Duvarları sektirme vuruşları için **kullan** (top duvardan çarptığı açıyla çıkar), vurmadan önce **eğimi oku**, yel değirmenleri ve hareketli engellerde **zamanlamayı** tuttur ve sudan uzakta **güvenli** oyna. İki vuruş, suya düşmekten her zaman iyidir.",
  sections: [
    {
      heading: "1. Önce hız, sonra nişan",
      blocks: [
        {
          type: "p",
          text: "Vuruşların çoğu yön yüzünden değil, hız yüzünden kaybedilir. Delik yalnızca yavaş yuvarlanan bir topu yakalar ve top ne kadar yavaşsa deliğin o kadar çoğunu kullanabilir: çizgiden biraz kaymış yumuşak bir vuruş yine de kıvrılıp girebilir, tam ortadan giden hızlı bir top ise deliğin üstünden atlayıp gider.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 272, power: 70 }],
              },
              alt: "Düz, duvarlı bir delik. Açık yeşil noktalı bir çizgi başlangıçtan dümdüz yukarı, deliğe gidiyor.",
              caption: "Yavaşça gelen top deliğe düşer.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 271, power: 77.5, tone: "bad" }],
              },
              alt: "Aynı delik. Turuncu noktalı bir çizgi deliğin üstünden geçip arka duvarın yanında duruyor.",
              caption:
                "Aynı çizgide biraz daha sert: top deliğin üstünden atlar.",
            },
          ],
        },
        {
          type: "p",
          text: "Iskalarsa topun deliği bir iki top boyu geçip durmasını hedefle. Böylece ıska bile kolay bir dokunuşla bitecek bir vuruş bırakır. Golfte buna **lag** vuruşu denir ve iyi oyuncular üç vuruşluk deliklerden böyle kaçınır.",
        },
      ],
    },
    {
      heading: "2. Duvardan sektir",
      blocks: [
        {
          type: "p",
          text: "Delik bir köşenin arkasındaysa yanından sıkışarak geçmeye çalışma. Duvarı ayna gibi kullan: top duvara hangi açıyla girerse o açıyla çıkar. Duvarda, seninle delik arasında (aynadaki gibi) yarı yolda bir nokta seç, oraya nişan al ve dönüşü duvara bırak.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "m5",
            shots: [{ angle: 227, power: 95 }],
          },
          alt: "Ortasında deliği saklayan bir duvar bloğu olan, duvarlı taş bir delik. Açık yeşil noktalı bir çizgi başlangıçtan sol duvara gidiyor, ondan sekiyor ve bloğun etrafından dönüp deliğe giriyor.",
          caption:
            "Blok deliği saklıyor, o yüzden sol duvardan sektir: top aynı açıyla çıkar ve dönüp deliğe yuvarlanır.",
        },
        {
          type: "tip",
          text: "Top her sekişte biraz hız kaybeder; iki duvarlı bir sektirme, aynı uzunluktaki düz bir vuruştan belirgin şekilde daha fazla güç ister.",
        },
      ],
    },
    {
      heading: "3. Vurmadan önce eğimi oku",
      blocks: [
        {
          type: "p",
          text: "Rampalar ve tepeler, top üstlerindeyken onu sürekli aşağı iter. Yokuş yukarı vurmak sandığından fazla güç ister ve kısa kalırsan top geri yuvarlanır. Yokuş aşağı çok daha az güç gerekir. Eğim çizgini yandan kesiyorsa yüksek taraftan nişan al ve topu deliğe eğimin indirmesine izin ver.",
        },
        {
          type: "p",
          text: "GameLake'te eğimlerin üstüne boyanmış oklar hangi yöne ittiğini gösterir ve yavaşça aşağı doğru kayar.",
        },
      ],
    },
    {
      heading: "4. Yel değirmenlerinde ve hareketli engellerde zamanlama",
      blocks: [
        {
          type: "p",
          text: "Değirmen kanatları ve hareket eden kütükler, top geldiğinde yoldaysa onu geri sektirir. Hazır olduğun anda vurma: engelin bir tur dönmesini izle, ritmi say ve top boşluğa bir kanat ya da kütük geçtikten hemen sonra varacak şekilde vur. Topun oraya varmasının biraz zaman aldığını unutma.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 85,
                shots: [{ angle: 242.5, power: 87.5, tick: 0 }],
              },
              alt: "Ortasından bir kütüğün kayarak geçtiği duvarlı bir delik. Açık yeşil noktalı bir çizgi başlangıçtan sol duvara gidiyor, kütüğün arkasından yukarı sekip deliğe giriyor.",
              caption:
                "Sol duvardan sektirilen top kütüğün yanından geçip deliğe girer.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 69,
                shots: [{ angle: 257, power: 87.5, tick: 0, tone: "bad" }],
              },
              alt: "Aynı delik. Turuncu noktalı bir çizgi başlangıçtan kütüğe gidiyor ve başlangıca doğru geri dönüyor.",
              caption:
                "Aynı anda dümdüz yukarı: kütük yoldadır ve topu geri iter.",
            },
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 72,
                rows: [2, 10],
                shots: [{ angle: 242, power: 72.5, tick: 0 }],
              },
              alt: "Ortasında bir yel değirmeni göbeği ve iki yanında birer boşluk olan bir taş duvarla bölünmüş bir delik. Açık yeşil noktalı bir çizgi soldaki boşluktan, kanatların arasından geçiyor.",
              caption:
                "Zamanlama doğruysa top kanatların arasındaki boşluktan süzülür.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 67,
                rows: [2, 10],
                shots: [{ angle: 244, power: 47.5, tick: 0, tone: "bad" }],
              },
              alt: "Aynı yel değirmeni. Daha yumuşak, turuncu noktalı bir çizgi boşluğa bir kanat aşağı inerken varıyor ve geri itiliyor.",
              caption:
                "Daha yavaş, yani daha geç: önce bir kanat gelir ve topu geri iter.",
            },
          ],
        },
      ],
    },
    {
      heading: "5. Su yanında güvenli oyna",
      blocks: [
        {
          type: "p",
          text: "Su sana vuruşa ve bir ceza vuruşuna mal olur, üstelik aynı yerden yeniden oynarsın. Deliğe giden çizgi açık bir kenar boyunca uzanıyorsa, tek vuruşa kumar oynamak yerine yeşilin güvenli ortasına vurup iki vuruşta bitirmek genelde daha iyidir. Cesur vuruşları etrafı duvarlı deliklere sakla.",
        },
        {
          type: "p",
          text: "Dar iskeleler ve taş köprüler nişan işidir; oku düzgünce hizalamak için bir an dur. Tamponlar ise topu sertçe uzağa fırlatır: kullanmak istemiyorsan yakınlarına vurma.",
        },
      ],
    },
    {
      heading: "6. Kum: etrafından dolaş ya da daha sert vur",
      blocks: [
        {
          type: "p",
          text: "Kum topu çok çabuk durdurur. İçinden geçirmek nadiren işe yarar; bu yüzden etrafından dolaşan bir çizgi ara, çoğu zaman bir yan duvardan sektirme. Kuma düşersen çıkmak için her zamankinden belirgin şekilde sert vur.",
        },
      ],
    },
    {
      heading: "7. Tek vuruşta deliğe hazırlık",
      blocks: [
        {
          type: "ul",
          items: [
            "**Deliklerini seç.** Tek vuruşta delik, açık bir çizgisi ya da tek bir sektirmesi olan kısa deliklerde gerçekçidir. Sulu uzun deliklerde par için oyna.",
            "**Önce çizgiyi bul,** sonra gücü ayarla. Topun deliği biraz geçip durduğunu hayal et.",
            "**Arka duvarı kullan.** Deliğin hemen arkasında duvar olan deliklerde, biraz fazla hızlı giden bir top duvardan geri dönüp yine de düşebilir.",
            "**İşe yarayanı tekrarla.** Yeniden oynadığın bir parkurda (GameLake'in Kolay, Orta ve Zor parkurları gibi) geçen sefer giren vuruşu hatırla.",
          ],
        },
      ],
    },
    {
      heading: "8. Öğret ile alıştırma yap",
      blocks: [
        {
          type: "p",
          text: "GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyununda **Öğret**'e bas: Kaplumbağa Hops gerçek oyun fiziğiyle yüzlerce vuruş dener, elin biraz titrese de işe yarayanları seçer ve en iyi çizgiyle gücü sahaya çizer. Nedenini de söyler: \"Topu sol duvardan sektir; dönüp deliğe doğru yuvarlansın. Bu çizgi kütüğün yanından geçer.\" Oynamak için **Vur**'a dokun (kütüklü ya da değirmenli deliklerde Hops planladığı anı bekler) ve ne olduğunu izle, sonra sıradakini kendin dene. Öğret ile oynanan tur alıştırma sayılır; en iyi skoruna ve sıralamaya girmez.",
        },
        {
          type: "p",
          text: "Her vuruşun nereden yuvarlanmaya başlayacağını noktalı bir çizginin gösterdiği Kolay'da başla, sonra Orta ve Zor'a geç; skorunu herkesinkiyle karşılaştırmak için de Günlük parkuru dene. Oyunda yeni misin? [Mini golf nasıl oynanır](/tr/rehberler/mini-golf-nasil-oynanir/) yazısıyla başla.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mini golfün sırrı nedir?",
      "Hız kontrolü. Yavaş yuvarlanan top çizgiden biraz kaysa bile deliğe düşer, hızlı top deliğin üstünden atlar. Deliği az geçecek şekilde vur ve sektirme vuruşları için duvarları kullan.",
    ],
    [
      "Mini golfte duvardan sektirme nasıl yapılır?",
      "Duvara ayna gibi bak: top çarptığı açıyla çıkar. Duvarda topu deliğe doğru sektirecek noktaya nişan al ve her sekiş için biraz güç ekle.",
    ],
    [
      "Mini golfte tek vuruşta delik nasıl yapılır?",
      "Açık bir çizgisi ya da tek kolay sektirmesi olan kısa delikleri seç, önce çizgiyi bul, sonra deliği az geçip duracak kadar sert vur. Deliğin hemen arkasındaki bir duvar, biraz fazla hızlı giden topu yakalayabilir.",
    ],
    [
      "Yel değirmeninden nasıl geçilir?",
      "Kanatların bir tur dönmesini izle, sonra top boşluğa bir kanat geçtikten hemen sonra varacak şekilde vur. GameLake'te kanat topu yalnızca geri iter, ceza yoktur.",
    ],
    [
      "Mini golfte topa sert mi vurmalı?",
      "Genelde hayır. Sert vuruşlar yokuş yukarı, kumdan çıkarken ya da uzun sektirmelerde işe yarar, ama fazla hızlı top deliğin üstünden atlar ve suya kaçabilir.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
