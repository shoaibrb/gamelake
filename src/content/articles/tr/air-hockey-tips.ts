import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "air-hockey-tips",
  slug: "air-hockey-taktikleri",
  game: "airhockey",
  title: "Air Hockey Taktikleri: Daha Çok Maç Nasıl Kazanılır?",
  seoTitle: "Air Hockey Taktikleri: Nasıl Kazanılır? | GameLake",
  description:
    "Maç kazandıran air hockey taktikleri: doğru yerden savun, şut atmadan önce diski kontrol et, boş tarafa nişan al ve kaleciyi bant vuruşuyla geç.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Air hockey'de kazanmak için **önce savun**: raketini diskle kalenin ortası arasındaki çizgide, kaleden biraz önde tut. Sonra **şut atmadan önce diski kontrol et** ve rakibinin kapatmadığı tarafa nişan al; ortayı kapatıyorsa **diski yan banttan sektir**. Şutunu at, sonra hemen savunma noktana dön.",
  sections: [
    {
      heading: "1. Doğru yerden savun",
      blocks: [
        {
          type: "p",
          text: "Arkadaş arasında oynanan air hockey'de gollerin çoğu durdurulamaz şutlardan değil, yanlış yerde duran bir raketten gelir. İyi oyuncular oyunun çoğunu tek bir yerde geçirir: **kalelerinin ortasından diske uzanan çizgide**, kaleden bir iki raket boyu önde. Oradan düz bir şut raketine çarpar ve bir bant vuruşunu karşılamak için de biraz kayman yeter.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [276, 688],
            hop: [400, 214],
            puck: [372, 270],
            guardLine: true,
            spots: [[276, 688]],
            window: [160, 800],
            maxWidth: 320,
          },
          alt: "Hops sağdan şut atmak üzere. Kalenin ortasından inciye kesikli bir çizgi uzanıyor ve açık yeşil raketin bu çizginin üstünde, kalenin biraz önünde bekliyor.",
          caption:
            "Disk hareket ettikçe kay, böylece onunla kalenin ortası arasındaki çizgide kal.",
        },
        {
          type: "ul",
          items: [
            "**Diskle birlikte hareket et.** Sola kayarsa sen de sola kay; çizgi onunla birlikte kayar.",
            "**Kale çizgisinde durma.** Fazla geride kalırsan tepki verecek zamanın olmaz; fazla öne çıkarsan bir bant vuruşu arkana sızar.",
            "**Hızlı bir şut gelince savur değil, kes.** Doğru yerde duran sabit bir raket, rastgele bir savuruştan daha çok şut durdurur.",
          ],
        },
      ],
    },
    {
      heading: "2. Önce diski kontrol et, sonra şut at",
      blocks: [
        {
          type: "p",
          text: "Her diske sana ulaştığı anda vurmak hareketli görünür ama nadiren gol getirir. Raketinden hızla geri seken disk, sekişin götürdüğü yere gider. Bunun yerine **diskin senin tarafında yavaşlamasına izin ver**, sonra arkasına geç ve amaçlı bir şut at. Resmî kurallarda diski öbür tarafa göndermek için yedi saniyen var; bu fazlasıyla yeterli.",
        },
        {
          type: "p",
          text: "Hazırlanmak için raketini diskin, gitmesini istediğin yerin ters tarafına götür, sonra hedefe doğru diskin içinden geç. Disk raketinin hızını ve yönünü alır, yani düz ve hızlı bir hareket düz ve hızlı bir şut demektir.",
        },
      ],
    },
    {
      heading: "3. Kalenin boş tarafına nişan al",
      blocks: [
        {
          type: "p",
          text: "Rakibin kalenin tamamını kapatamaz. Raketinin nerede olduğuna bak ve **olmadığı taraftan** şut at. Düz şut kaleye giden en hızlı yoldur, bu yüzden yol açık olduğunda en iyi seçim odur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [168, 640],
            hop: [318, 112],
            puck: [184, 570],
            shot: { aim: [205, 0], speed: 1300 },
            window: [0, 700],
            maxWidth: 320,
          },
          alt: "Hops kalesinin sağ tarafını koruyor. Açık yeşil noktalı bir çizgi, senin tarafındaki inciden dümdüz Hops'un kalesinin sol kısmına gidiyor.",
          caption:
            "Oyunun fiziğiyle çizildi: Hops sağda, yani sol tarafa atılan düz şut gol olur.",
        },
      ],
    },
    {
      heading: "4. Orta kapalıysa bant vuruşu yap",
      blocks: [
        {
          type: "p",
          text: "Rakibin tam kalesinin önünde duruyorsa diski bunun yerine bir **yan banttan** sektir. Disk kaleye yandan ve açılı gelir; bunu kesmek, ortadan düz gelen bir şutu kesmekten çok daha zordur.",
        },
        {
          type: "p",
          text: "Nişan almanın püf noktası şu: kalenin bir aynadaki gibi **bandın öbür yanına yansıdığını** düşün. O ayna kaleye nişan al; disk banttan sekip gerçek kaleye girer. (Gerçek masada bant sekişi biraz yumuşatır, o yüzden ayna kalenin ortasının biraz ötesine nişan al.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [232, 640],
            hop: [250, 116],
            puck: [250, 560],
            shot: { aim: [706, 0], speed: 1300 },
            mirror: "right",
            window: [-30, 700],
            maxWidth: 420,
          },
          alt: "Hops kalesinin ortasını kapatıyor. Krem rengi kesikli bir çizgi inciden sağ bandın ötesine çizilmiş bir kale kopyasına uzanıyor. İncinin açık yeşil noktalı yolu masanın yarısında sağ banda çarpıyor ve pembe raketinin yanından geçerek Hops'un gerçek kalesine giriyor.",
          caption:
            "Bandın ötesindeki ayna kaleye nişan al: sekiş diski gerçek kaleye götürür (oyunun fiziğiyle çizildi).",
        },
        {
          type: "tip",
          text: "Bant vuruşları düz şutlardan yavaştır, çünkü disk daha uzun yol alır; iyi bir kaleci onları okuyabilir. İkisini karıştır: birkaç bant vuruşu rakibini yana çeker, sonra düz şutun yolu açılır.",
        },
      ],
    },
    {
      heading: "5. Falsoyla diske kavis ver",
      blocks: [
        {
          type: "p",
          text: "Gerçek bir masada falsolu bir disk pek kavis çizmez, ama [GameLake'in Air Hockey oyununda](/tr/oyunlar/air-hockey/) falso bir silahtır. **Vururken raketi yana doğru kaydır**; bu süpürme hareketi inciyi döndürür ve inci yolda kavis çizer. Rakibin raketine doğru çıkan bir şut onun etrafından dolaşıp kaleye girebilir.",
        },
        {
          type: "ul",
          items: [
            "**Daha yakından vur.** Falso inci ilerledikçe azalır, bu yüzden kavis vuruştan hemen sonra en güçlüdür.",
            "**Bantlar falsoyu alır.** Bant vuruşu düz seker; banttan sonra kavisini korumaz.",
            "**Sadece ileri değil, yana süpür.** Vuruş anında raketin ne kadar yana giderse o kadar çok falso verirsin.",
            "**Karıştır.** İki düz şut görmüş bir kaleci, üçüncüsü kavis çizdiğinde yanlış tarafa yatar.",
          ],
        },
      ],
    },
    {
      heading: "6. Güçlü şutları boş bir köşe için sakla",
      blocks: [
        {
          type: "p",
          text: "İnciye çok sert vurursan **güçlü şut** olur: kehribar rengi parlar, arkasında iz bırakır ve hızı km/sa olarak görünür; sağ banttaki gösterge de vuruşunun gücünü gösterir. Güçlü şutları durdurmak çok zordur ama bir tuzağı var: biri rakibin raketine çarparsa sana aynı hızla geri gelir.",
        },
        {
          type: "ul",
          items: [
            "**Yol açıkken sert vur**, rakibin kapatmadığı köşeye.",
            "**Rakip önündeyse kontrollü vur.** Daha yumuşak bir bant vuruşu ya da kavis, raketine çarpan bir füzeden iyidir.",
            "**Sert bir vuruştan sonra geri dön.** Şut ne kadar hızlıysa, sekip gelen inci de kalene o kadar çabuk ulaşır.",
          ],
        },
        {
          type: "tip",
          text: "Ne kadar sert vurman gerektiğini öğrenmek için vururken sağ banttaki hız göstergesine bak: neredeyse dolduğunda inci güçlü şut olarak parlar.",
        },
      ],
    },
    {
      heading: "7. Fazla öne çıkma",
      blocks: [
        {
          type: "p",
          text: "Şutundan sonra disk dümdüz geri gelebilir. Gol yemenin en yaygın yolu, şutunun peşinden masada ilerleyip kaleni boş bırakmaktır. **Şutunu at, sonra hemen** disk dönmeden savunma noktana **geri kay**.",
        },
        {
          type: "p",
          text: "Diski asla önünden kendi kalene doğru da itme. Raketinin arkasına geçtiyse önce etrafından dolaş. Kendi kalesine atılan gollerin çoğu, oyuncu kendisiyle kalesi arasındaki diski çekip almaya çalışırken olur.",
        },
      ],
    },
    {
      heading: "8. Hops'a karşı çalış",
      blocks: [
        {
          type: "p",
          text: "[GameLake'in Air Hockey oyunu](/tr/oyunlar/air-hockey/) bu alışkanlıkları çalışmak için iyi bir yer. Hops her seviyede farklı oynar:",
        },
        {
          type: "table",
          head: ["Seviye", "Hops nasıl oynar", "Onu ne yener"],
          rows: [
            [
              "Kolay",
              "Yavaş, bir adım geç ve bant vuruşlarını okuyamıyor",
              "Boş tarafa sakin şutlar; her türlü bant vuruşu",
            ],
            [
              "Orta",
              "Daha hızlı, tek sekişi okuyor, daha iyi nişan alıyor",
              "Kontrollü şutlar ve iyi nişanlanmış bant vuruşları",
            ],
            [
              "Zor",
              "Hızlı, bant vuruşlarını okuyor ve kendisi de kullanıyor",
              "Önce iyi savunma, sonra düz şutlarla bant vuruşlarını karıştırmak",
            ],
          ],
          caption:
            "Kaplumbağa Hops, GameLake'in Air Hockey oyununda her seviyede nasıl oynar.",
        },
        {
          type: "p",
          text: "**Öğret**'i aç; oynarken Hops nerede duracağını ve hangi şutu atacağını, düz mü banttan mı, inci için noktalı bir çizgi ve nedenini anlatan bir cümleyle gösterir. O öğretirken oyun biraz yavaşlar; yardımlı maçlar antrenmandır, bu yüzden kayıtlarına sayılmaz.",
        },
        {
          type: "p",
          text: "Farklı bir sınav istediğinde, masadaki güç jetonlarının sana ikinci bir inci, nişan alacağın daha geniş bir kale ya da kendi kalen için bir kalkan verdiği **Parti** modunu dene ya da başka biriyle gerçek zamanlı oynamak için **Çevrimiçi**'yi seç.",
        },
      ],
    },
  ],
  faq: [
    [
      "Air hockey'de en iyi taktik nedir?",
      "Önce savun, kontrollü şut at. Raketini diskle kalenin ortası arasındaki çizgide tut, diskin senin tarafında yavaşlamasına izin ver, sonra rakibinin kapatmadığı tarafa vur ya da diski banttan sektir.",
    ],
    [
      "Air hockey'de bant vuruşu nasıl yapılır?",
      "Diski bir yan banda vur, oradan sekip kaleye girsin. Nişan almak için kalenin bandın öbür yanına yansıdığını düşün ve o yansımaya nişan al; sekiş diski gerçek kaleye götürür.",
    ],
    [
      "Savunurken raketimi nerede tutmalıyım?",
      "Kalenin ortasından diske uzanan çizgide, kalenden biraz önde. O çizgide kalmak için diskle birlikte hareket et.",
    ],
    [
      "Diske nasıl daha sert vurulur?",
      "İçinden geçerek vur. Disk raketinin hızını alır; diskin ortasından geçen hızlı ve düz bir hareket sert bir şut yapar, hafif bir dokunuş ise onu sadece biraz iter.",
    ],
    [
      "Neden hep kendi kaleme gol atıyorum?",
      "Genellikle disk raketinin arkasına geçtiği ve sen onu önden ittiğin için. Disk seninle kalen arasındayken vurmadan önce etrafından dolaş.",
    ],
    [
      "Air hockey'de diske nasıl kavis verilir?",
      "Vururken raketini yana doğru hareket ettir. GameLake'in oyununda bu, inciye falso verir ve inci yolda kavis çizer. Falso mesafeyle azalır, banda çarpınca da neredeyse tamamen gider; bu yüzden kavisli şutlar yakından en iyi sonucu verir.",
    ],
    [
      "Güçlü şut nedir?",
      "En yüksek hıza yakın bir vuruş. İnci kehribar rengi parlar, arkasında iz bırakır ve hızını km/sa olarak gösterir. Durdurması çok zordur ama bir rakete çarparsa aynı hızla geri seker, o yüzden boş bir köşe için sakla.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-history",
    "brick-breaker-tips",
    "mini-golf-tips",
  ],
};

export default article;
