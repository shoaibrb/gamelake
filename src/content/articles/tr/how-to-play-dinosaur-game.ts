import type { TranslatedArticle } from "../types";

/*
 * Numbers and diagrams match the English guide (checked against src/games/dinorun/engine.ts):
 * a tap jump stays up about 0.6 s and rises about 1.7 dino heights; a held jump stays up about
 * 0.75 s and rises about 136 units.
 */
const article: TranslatedArticle = {
  source: "how-to-play-dinosaur-game",
  slug: "dinozor-oyunu-nasil-oynanir",
  game: "dinorun",
  title: "Dinozor Oyunu Nasıl Oynanır? Zıpla, Eğil ve Koş",
  seoTitle: "Dinozor Oyunu Nasıl Oynanır? | GameLake",
  description:
    "Dinozor oyunu nasıl oynanır: zıplamak için dokun, daha yükseğe için basılı tut, eğilmek için aşağı kaydır. Tüm engeller, puanlama ve oyunun sonu var mı?",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Dinozor oyununda dinozorun kendi kendine koşar, sen yalnızca iki şey yaparsın: **zıplamak** (ekrana dokun ya da Boşluk veya ↑ tuşuna bas) ve **eğilmek** (aşağı kaydır ya da ↓ tuşuna bas). Yerdeki her şeyin üstünden atla, baş hizasında uçan her şeyin altından eğilerek geç ve oyun hızlandıkça koşmaya devam et. Koştuğun her metreyle puanın artar; bir şeye çarptığında koşu biter.",
  sections: [
    {
      heading: "Amaç: olabildiğince uzağa koşmak",
      blocks: [
        {
          type: "p",
          text: "Dinozor oyunu bir **sonsuz koşu** oyunudur. Bölüm de bitiş çizgisi de yoktur: kıyı gelmeye devam eder ve tek soru ne kadar uzağa gidebileceğindir. GameLake'in sürümü olan [Dinozor Oyunu](/tr/oyunlar/dinozor-oyunu/)'nda (Dino Run) mercan renkli sevimli bir dinozor sazların, kayaların, kütüklerin ve yusufçukların arasından bir göl kıyısı boyunca koşar. İnternet kesildiğinde web tarayıcılarında çıkan ünlü internetsiz dinozor oyunundan esinlenmiştir ve aynı şekilde oynanır, yani burada anlatılan her şey orada da işe yarar.",
        },
        {
          type: "p",
          text: "**Puanın**, metre cinsinden koştuğun mesafe artı yolda topladığın **her böğürtlen için 10 puandır**. Her seviyedeki en iyi puanın cihazına kaydedilir.",
        },
      ],
    },
    {
      heading: "Kontroller",
      blocks: [
        {
          type: "table",
          head: ["Ne için", "Telefonda ya da tablette", "Klavyede"],
          rows: [
            ["Koşmaya başla", "Kıyıya dokun", "Boşluk"],
            ["Zıpla", "Dokun", "Boşluk, ↑ ya da W"],
            ["Daha yükseğe zıpla", "Parmağını basılı tut", "Boşluk'u basılı tut"],
            ["Eğil", "Aşağı kaydır ya da ↓ düğmesini basılı tut", "↓ ya da S'yi basılı tut"],
            ["Zıplarken hızla in", "Havada aşağı kaydır", "Havada ↓"],
            ["Duraklat", "Duraklatma düğmesi", "P ya da Esc"],
          ],
          caption: "Fareyle oynayanlar zıplamak için kıyıya tıklayabilir.",
        },
        {
          type: "p",
          text: "Hepsi bu: sağa sola koşmak yok, saldırı yok. Bütün oyun bu iki hareketin **zamanlamasına** dayanır.",
        },
      ],
    },
    {
      heading: "Zıplamak: kısa için dokun, büyük için basılı tut",
      blocks: [
        {
          type: "p",
          text: "Hızlı bir **dokunuş** kısa bir zıplama yapar: dinozor yarım saniyeden biraz fazla havada kalır ve kendi boyunun yaklaşık bir buçuk katına yükselir. Sazlar, kayalar ve kısa kütükler için bu yeterlidir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [20, 330],
            obstacles: [{ kind: "reed", x: 120, n: 2, ring: "lime" }],
            jumps: [{ x: 40, v: 5.6 }],
            ghosts: [
              { x: 40, h: 0, pose: "run" },
              { x: 90, h: 67 },
              { x: 186, h: 62 },
            ],
            dino: { x: 135, h: 87, pose: "air" },
          },
          alt: "Kıyının yandan görünümü. Dinozor iki sazdan oluşan bir öbeğin biraz önünde havalanıyor, onların üstünden noktalı bir yay çiziyor ve epey ötesine iniyor.",
          caption:
            "Bir çift sazın üstünden dokunarak zıplama. Noktalı çizgi dinozorun ayaklarının yolu; oyunun gerçek zıplama fiziğiyle hesaplandı.",
        },
        {
          type: "p",
          text: "Zıplamayı **basılı tutarsan** (parmağını ekranda ya da Boşluk'u basılı tutarsan) dinozor bir an daha yükselmeye devam eder: basılı tutulan zıplama yaklaşık bir buçuk kat daha yükseğe çıkar ve üçte bir kadar daha uzun havada kalır. **Uzun kütükler** için ve koşunun ilerleyen kısımlarında tek zıplamayla geçilmesi gereken **birbirine yakın iki engel** için buna ihtiyacın olur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [30, 360],
            obstacles: [{ kind: "log", x: 170, w: 92 }],
            jumps: [
              { x: 60, v: 5.6, color: "orange" },
              { x: 60, v: 5.6, hold: 14, color: "lime" },
            ],
            dino: { x: 60, h: 0, pose: "run" },
          },
          alt: "Uzun bir kütüğün önünde aynı noktadan başlayan iki noktalı zıplama yayı. Alçaktaki turuncu yay kütüğün uzak ucuna iniyor; yüksekteki açık yeşil yay onun ötesine iniyor.",
          caption:
            "Aynı kalkış noktası, aynı hız: dokunuş (turuncu) uzun kütüğün ucuna iner, basılı tutulan zıplama (açık yeşil) onu aşar.",
        },
        {
          type: "tip",
          text: "Zamanlama yükseklikten daha önemlidir. **Çok erken** zıplarsan engelin üstüne inersin; hızlı bir zıplama ise engele varana kadar işe yarar. Bir önceki zıplamadan inmeden hemen önce zıplamaya basarsan dinozor ayakları yere değer değmez yeniden zıplar.",
        },
      ],
    },
    {
      heading: "Eğilmek: yalnızca baş hizasındaki yusufçuklar için",
      blocks: [
        {
          type: "p",
          text: "Kıyının ilk kısmından sonra, yerden biraz daha hızlı giden **yusufçuklar** vınlamaya başlar. Üç farklı yükseklikte uçarlar ve her biri farklı bir hareket ister:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 140, y: 6, ring: "lime" }],
                jumps: [{ x: 70, v: 5.6 }],
                dino: { x: 70, h: 0, pose: "run" },
              },
              alt: "Yerin hemen üstünde uçan bir yusufçuk ve onun üstünden geçen noktalı bir zıplama yayı.",
              caption: "Alçak: bir kaya gibi üstünden atla.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 34, ring: "lime" }],
                dino: { x: 62, h: 0, pose: "duck" },
              },
              alt: "Eğilmiş bir dinozor ve sırtının hemen üstünden geçen bir yusufçuk.",
              caption: "Baş hizası: altından eğilerek geç.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 66 }],
                dino: { x: 62, h: 0, pose: "run" },
              },
              alt: "Ayakta duran bir dinozor ve başının çok üstünde uçan bir yusufçuk.",
              caption: "Yüksek: koşmaya devam et.",
            },
          ],
        },
        {
          type: "p",
          text: "Havada eğilmek de işe yarar: dinozorun **hızla inmesini** sağlar, yani çok erken zıpladıysan sıradaki engel için zamanında yere dönebilirsin.",
        },
      ],
    },
    {
      heading: "Kıyıdaki her şey ve ne yapmalı",
      blocks: [
        {
          type: "table",
          head: ["Engel", "Neye benzer", "Ne yapmalı"],
          rows: [
            ["Sazlar", "Kahverengi başlı 1 ila 3 kamış", "Dokunarak zıpla"],
            ["Kaya", "Küçük ya da büyük gri bir taş", "Dokunarak zıpla"],
            [
              "Kütük",
              "Uzun, devrilmiş bir kütük, bazen üstünde mantar",
              "Uzunlar için basılı tut",
            ],
            [
              "Arka arkaya iki engel",
              "Başka bir şeyin hemen arkasında küçük bir kaya",
              "Basılı tutulan tek zıplama ikisini de geçer",
            ],
            ["Alçak yusufçuk", "Yerin hemen üstünde uçar", "Zıpla"],
            ["Baş hizasında yusufçuk", "Dinozorun başı hizasında", "Eğil"],
            ["Yüksek yusufçuk", "Dinozorun çok üstünde", "Hiçbir şey: altından koş"],
            [
              "Böğürtlenler",
              "Mavi ya da pembe salkımlar, bazıları yukarıda süzülür",
              "İçlerinden koş ya da zıpla: tanesi 10 puan",
            ],
          ],
        },
      ],
    },
    {
      heading: "Hız, gece ve oyunun sonu var mı?",
      blocks: [
        {
          type: "p",
          text: "Koşu en yüksek hızına ulaşana kadar sürekli **hızlanır**; Orta'da bu yaklaşık bir buçuk dakika sonra olur. Daha hızlı demek tepki için daha az zaman ama aynı zamanda daha uzun zıplamalar demektir, yani zamanlama sen ilerledikçe değişir.",
        },
        {
          type: "p",
          text: "Her **700 metrede** akşam olur ve kıyı bir süreliğine yıldızlar, ay ve koyu renklerle geceye döner; sonra güneş geri gelir. Gece başka hiçbir şey değişmez, ama dikkatin dağılması için klasik bir andır.",
        },
        {
          type: "p",
          text: "Ve hayır, oyun kendi kendine **hiç bitmez**: parkur sonsuza kadar sürer. Koşu yalnızca bir şeye çarptığında biter (Kolay'da üç kalbin var, yani üç çarpma gerekir).",
        },
      ],
    },
    {
      heading: "Modlar, Öğret ve Klasik görünüm",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kolay** daha yavaş başlar, 3 kalp verir ve yusufçukları daha uzun süre uzak tutar. Çocuklar ve ilk koşular için iyidir.",
            "**Orta** ve **Zor**'da ilk çarpmada koşu biter; Zor baştan daha hızlıdır, daha çok yusufçuk ve daha dar aralıklar vardır.",
            "**Günlük**, o gün her oyuncu için aynı parkurdur; böylece mesafeleri arkadaşlarınla karşılaştırabilirsin.",
            "**Yarış** seni başka bir oyuncuyla aynı anda aynı parkura koyar. Onun hayalet dinozoru yanında koşar ve en uzağa giden kazanır.",
            '**Öğret**\'te kaplumbağa Hops sıradaki engeli işaretler ve doğru anda nedenini de söyleyerek "zıpla" ya da "eğil" diye bağırır. Yardımlı koşular rekora sayılmaz.',
            "**Klasik görünüm**, internetsiz tarayıcı oyunundaki gibi beyaz üstüne gri piksellere geçer; gece renkler ters döner.",
          ],
        },
        {
          type: "p",
          text: "Rekorunu kırmaya hazır mısın? [Dinozor oyunu rekor taktiklerimizi](/tr/rehberler/dinozor-oyunu-rekor-taktikleri/) oku ya da hemen [Dinozor Oyunu oyna](/tr/oyunlar/dinozor-oyunu/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Dinozor oyunu nasıl oynanır?",
      "Zıplamak için ekrana dokun ya da Boşluk'a bas, eğilmek için aşağı kaydır ya da ↓ tuşuna bas. Yerdeki her şeyin üstünden atla, baş hizasındaki yusufçukların altından eğilerek geç ve olabildiğince uzağa koş.",
    ],
    [
      "Dinozor oyununda daha yükseğe nasıl zıplanır?",
      "Dokunmak yerine zıplamayı basılı tut: parmağını ekranda ya da Boşluk'u basılı tut. Basılı tutulan zıplama yaklaşık bir buçuk kat daha yükseğe çıkar ve havada daha uzun kalır.",
    ],
    [
      "Dinozor oyununun sonu var mı?",
      "Hayır. Bu bir sonsuz koşu oyunu: parkur hiç bitmez. En yüksek hıza kadar hızlanır ve bir şeye çarptığında koşu biter.",
    ],
    [
      "Telefonda nasıl eğilinir?",
      "Oyunun üstünde aşağı kaydır ya da alt köşedeki yuvarlak ↓ düğmesine basılı tut. Yeniden ayağa kalkmak için bırak.",
    ],
    [
      "Dinozor oyunu internet kesilmeden oynanabilir mi?",
      "Evet. Dinozor Oyunu, telefonda ya da bilgisayarda, istediğin zaman her tarayıcıda aynı şekilde oynanır. Ücretsizdir, indirme ve hesap gerekmez.",
    ],
  ],
  related: [
    "dinosaur-game-high-score-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
