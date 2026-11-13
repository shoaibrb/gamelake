import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-obstacles",
  slug: "mini-golf-engelleri",
  game: "minigolf",
  title: "Mini golf engelleri: tüm türleri ve nasıl geçilir",
  seoTitle: "Mini golf engelleri ve her birini geçmenin yolu | GameLake",
  description:
    "Tüm mini golf engelleri ve nasıl geçileceği: rampalar, tamponlar, yel değirmenleri, dönen kollar, vagonlar, kum, çakıl, su, uçurum, köprü ve atlamalar.",
  published: "2026-11-14",
  updated: "2026-11-14",
  answer:
    "Mini golf engelleri birkaç gruba ayrılır: topu hızlandıran ya da yavaşlatan **yokuşlar ve rampalar**, topu sektiren **tamponlar ve duvarlar**, yel değirmenleri ve dönen kollar gibi **dönen şeyler**, kayan kütükler ve vagonlar gibi **hareket eden şeyler**, kum ve çakıl gibi **yavaş zemin**, ve bir vuruşa mal olan su ve uçurum gibi **tehlikeler**. Her birinin basit bir cevabı var: önce engeli izle, sonra gücünü seç.",
  sections: [
    {
      heading: "1. Yokuşlar, tepeler ve rampalar",
      blocks: [
        {
          type: "p",
          text: "Yokuş en yaygın engel ve yanlış hesaplaması en kolay olanı. Yokuş yukarı top hız kaybeder, yokuş aşağı hız kazanır ve eğimde asla durmaz: yokuşun yarısında duran bir vuruş en alta kadar geri yuvarlanır. Deliğe doğru alçalan bir çanak ise tam tersini yapar ve her şeyi deliğe çeker.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 13, crop: [-2, 36], shots: [{ angle: 94, power: 88 }] },
          alt: "Kanyon Tepeleri'nin 13. deliği, Çanak, yukarıdan: kumtaşı kenarlı geniş yeşil bir alan, zeminin ortaya doğru alçaldığını gösteren oklar, ortanın solunda yuvarlak bir kaya sütunu ve deliğin çevresinde küçük kırmızı tamponlar. Fıstık yeşili noktalı bir çizgi aşağıdaki başlangıç noktasından çıkıyor, bir hız pedinin üstünden geçiyor, kayanın solundan gidiyor ve kıvrılarak deliğe giriyor.",
          caption: "Kanyon Tepeleri'nin Çanak deliği: alan deliğe doğru alçalıyor, top çukura ulaşsın yeter.",
        },
        {
          type: "tip",
          text: "Yokuş yukarı içinden geldiğinden sert, yokuş aşağı daha yumuşak vur. Bir rampa daha yüksek bir zemine çıkıyorsa topun tepeye ulaştığından emin ol: rampada duran top ayağının dibine geri gelir.",
        },
      ],
    },
    {
      heading: "2. Tamponlar, direkler ve duvarlar",
      blocks: [
        {
          type: "p",
          text: "Duvarlar ve kenarlar topu aşağı yukarı geldiği açıyla geri gönderir, tıpkı bir ayna gibi; bu yüzden virajlarda bant vuruşları için işe yarar. Tamponlar farklıdır: topu geldiğinden daha hızlı fırlatır, yani yanında yapılan yumuşak bir vuruş bile öbür tarafa uçabilir.",
        },
        {
          type: "ul",
          items: [
            "**Kenarlar:** topu deliğe yansıtacak noktaya nişan al ve her sekme için biraz güç ekle.",
            "**Tamponlar:** fırlatmasını istemiyorsan aralarına mesafe koy, asla birine dümdüz sert vurma.",
            "**Alanı kesen duvarlar:** boşluğu bul ve oradan geç; zikzak duvarlar genelde tek zor vuruş değil, iki üç kolay vuruştur.",
          ],
        },
      ],
    },
    {
      heading: "3. Yel değirmenleri ve dönen kollar",
      blocks: [
        {
          type: "p",
          text: "Dönen engeller yolu zamanın bir kısmında kapatır. Yel değirmeninin kanatları tünelini arada bir kapatır; dönen kolun kolları bir daire çizer ve topa vurur, uçlarda ortaya göre daha sert.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, crop: [12, 44] },
          alt: "Kanyon Tepeleri'nin 6. deliği, Araba Tekerleği, yukarıdan: deliğin önünde alanın ortasında dönen dört kollu ahşap bir tekerlek, iki yanında birer kaya ve dört küçük kırmızı tampon.",
          caption: "Araba Tekerleği: deliğin önünde dört kol dönüyor. Bir turu izle, sonra top tekerleğe bir kol geçer geçmez varacak şekilde vur.",
        },
        {
          type: "p",
          text: "Vurmadan önce engelin tam bir turunu izle. Topun oraya varması biraz sürer, o yüzden boşluk açılmadan az önce vur. Dönen kolun yanındaki boş çim gibi bir yan yol varsa genelde daha güvenli seçim odur.",
        },
      ],
    },
    {
      heading: "4. Hareket eden engeller",
      blocks: [
        {
          type: "p",
          text: "Kayan kütükler, maden vagonları, çalı topları ve yuvarlanan kayalar alanı sabit bir yolda ve sabit bir ritimle geçer. Vuruşa mal olmazlar ama çarparlarsa topu çizgisinden çıkarırlar, bazen çok uzağa.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 12, crop: [-2, 32], tick: 515, shots: [{ angle: 89, power: 86, tick: 0, tone: "bad" }] },
          alt: "Kanyon Tepeleri'nin 12. deliği, Maden Vagonu, yukarıdan: raylar üzerindeki iki maden vagonu alanı bir yandan öbür yana geçiyor. Turuncu noktalı bir çizgi başlangıçtan dümdüz yukarı çıkıyor ve uzaktaki vagonla tam çizgiyi geçerken karşılaşıyor.",
          caption: "Kötü zamanlama: ikinci vagon topla aynı anda geliyor. Bir saniye önce ya da sonra vurmak topu geçirir.",
        },
        {
          type: "p",
          text: "Hile yel değirmenindekiyle aynı, sadece yandan: engelin şu an nerede olduğuna değil, topun vardığı anda nerede olacağına bak. İki engel farklı hızlarda geçiyorsa uzaktakine göre zamanla ve yakındakinin önce geçmesini bekle.",
        },
      ],
    },
    {
      heading: "5. Kum, çakıl ve diğer yavaş zeminler",
      blocks: [
        {
          type: "p",
          text: "Kum topu çabucak durdurur, çakıl ise çok yavaşlatır. İkisi de iyi bir vuruşu kısa bırakabilir; ya etrafından dolaş ya da içinden geçecek kadar sert vur. Topu asla kum havuzunun hemen önünde durdurmaya çalışma: biraz uzun kaçarsa kumda kalır ve sonraki vuruş çok güç ister.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, crop: [-2, 30], shots: [{ angle: 86, power: 100 }] },
          alt: "Kanyon Tepeleri'nin 8. deliği, Kuru Dere, yukarıdan: iki kahverengi çakıl şeridi yeşil alanı çapraz kesiyor. Fıstık yeşili noktalı bir çizgi başlangıçtan çıkıp küçük ahşap bir atlama rampasına tırmanıyor, ilk çakıl şeridinin üstünden uçuyor ve ötesindeki çime iniyor.",
          caption: "Kuru Dere: başlangıcın yanındaki atlama rampası tam güçlü bir vuruşu ilk çakıl yatağının üstünden temizce uçurur.",
        },
      ],
    },
    {
      heading: "6. Su, düşüşler ve uçurumlar",
      blocks: [
        {
          type: "p",
          text: "Tehlikeler, vuruşa mal olan tek engellerdir. GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyununda gölete ya da uçuruma düşen top vurduğun yere döner, artı bir vuruş. Kanyon Tepeleri'ndeki uçurumların korkuluğu yoktur, yani çizgiden kayan top düpedüz düşer.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 90, power: 100 }] },
              alt: "Kanyon Tepeleri'nin 3. deliği, Halat Köprü, yukarıdan: koyu bir uçurum alanı kesiyor, üstünde tahta bir köprü, sağ ucunda çimden bir geçit ve önünde bir atlama rampası var. Fıstık yeşili noktalı bir çizgi köprünün üstünden dümdüz geçip karşıdaki çimde duruyor.",
              caption: "Köprünün tam ortasından dümdüz: güvenli.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 84, power: 100, tone: "bad" }] },
              alt: "Aynı delik. Turuncu noktalı bir çizgi aynı yerden biraz sağa çıkıyor, köprünün yanından kaçıyor ve uçurumda bitiyor; turuncu bir halka topu gösteriyor.",
              caption: "Birkaç derece sapma: top tahtalardan kaçıp düşüyor.",
            },
          ],
        },
        {
          type: "tip",
          text: "Dar köprülerde önemli olan güç değil, nişan. Bırakmadan önce vuruşu tahtalarla aynı hizaya getir; çizgi riskliyse, tehlikenin etrafından iki güvenli vuruş cezayla biten tek vuruştan iyidir.",
        },
      ],
    },
    {
      heading: "7. Atlamalar",
      blocks: [
        {
          type: "p",
          text: "Atlama rampası hızlı bir topu havaya fırlatıp düşüşlerin, duvarların ve yavaş zeminin üstünden geçirir. Yavaş bir top rampanın üstünden yuvarlanıp geçer; yani atlama bir güç sınavıdır: çok yumuşaksa top kısa düşer, belki de üstünden uçmak istediğin uçuruma; çok sertse iniş yerini aşabilir.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 77, power: 92 }] },
              alt: "Kanyon Tepeleri'nin 16. deliği, İki Köprü, yukarıdan: iki koyu uçurum alanı kesiyor, her birinde birer tahta köprü var; başlangıca yakın, önünde hız pedi olan bir atlama rampası duruyor. Fıstık yeşili noktalı bir çizgi hız pedinden geçiyor, rampaya çıkıyor, ilk uçurumun üstünden uçuyor ve ikinci köprünün üstünden yuvarlanmaya devam ediyor.",
              caption: "Hız pedinden ve rampadan kararlı geç: top ilk uçurumu aşar ve ikinci köprüden devam eder.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 73, power: 60, tone: "bad" }] },
              alt: "Aynı delik. Turuncu noktalı bir çizgi rampaya fazla yavaş giriyor ve turuncu bir halkayla gösterilen ilk uçurumda bitiyor.",
              caption: "Çok yumuşak: top havalanıyor ama uçuruma düşüyor.",
            },
          ],
        },
        {
          type: "p",
          text: "Atlamanın önündeki hız pedleri yardım için oradadır: rampaya doğru içlerinden dümdüz geç. Gücünden emin değilsen köprü her zaman orada.",
        },
      ],
    },
    {
      heading: "Hepsini Kanyon Tepeleri'nde dene",
      blocks: [
        {
          type: "p",
          text: "Bu rehberdeki tüm engeller GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyununda, tarayıcında ücretsiz. Oyunun altından **Kanyon Tepeleri**'ni seç: kızıl kaya tepelerin üstünde atlamalar, uçurumlar, halat köprüler, vagonlar ve kayalarla dolu 18 büyük delik. Ya da yel değirmenleri, içi boş kütükler ve göletler için Nilüfer Gölü'nü seç. **Öğret**'e bas, Hops gerçek fizikle bir vuruş planlayıp parkura çizsin.",
        },
        {
          type: "p",
          text: "Oyunda yeni misin? Önce [mini golf nasıl oynanır](/tr/rehberler/mini-golf-nasil-oynanir/) rehberine bak, sonra [mini golf taktikleri](/tr/rehberler/mini-golf-taktikleri/) ile kendini geliştir.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mini golf engellerine ne ad verilir?",
      "En yaygınları yokuş ya da tepe, rampa, tampon, duvar, yel değirmeni, dönen kol, tünel, köprü, kayan kütük gibi hareketli engeller, kum havuzu ve su engelidir. Büyük parkurlar bunlara atlama ve uçurum da ekler.",
    ],
    [
      "En zor mini golf engeli hangisidir?",
      "Genelde dar bir çizgide bir vuruşa mal olan tehlike, örneğin su ya da korkuluksuz bir düşüş. Yel değirmeni gibi zamanlama engelleri ilk başta zor gelir ama vurmadan önce bir turunu izleyince kolaylaşır.",
    ],
    [
      "Mini golfte yel değirmeni ya da dönen kol nasıl geçilir?",
      "Bir turunu izle, sonra top boşluk açıldığı anda ya da bir kol geçer geçmez varacak şekilde vur. Topun varması biraz sürer, o yüzden biraz erken vur.",
    ],
    [
      "Top parkurdan çıkarsa ne olur?",
      "Çoğu mini golfte suya ya da parkur dışına giden top bir vuruşa mal olur ve vurduğun yerden tekrar oynarsın. GameLake'in Kanyon Tepeleri'nde top uçuruma düştüğünde de aynısı olur.",
    ],
    [
      "Mini golfte atlama rampası nasıl kullanılır?",
      "Rampaya kararlı ve dümdüz vur: sadece hızlı bir top havalanır. Önündeki hız pedini kullan; yeterli gücün yoksa köprüden ya da uzun yoldan git.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
