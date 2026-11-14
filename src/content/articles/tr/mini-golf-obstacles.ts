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
          diagram: { kind: "lakegolf", course: "frost", hole: 1, shots: [{ angle: 90.125, power: 94.9 }] },
          alt: "Buzlu Zirve'nin 1. deliği, İlk İzler, yukarıdan: tee'den deliğe inen uzun karlı bir pist, tee'nin hemen ötesinde bir hız pedi. Açık yeşil noktalı bir çizgi pedden geçip pistten iner ve deliğin yanında durur.",
          caption: "Buzlu Zirve'de İlk İzler: pist deliğe doğru iner, yani zayıf görünen bir vuruş yolda hız kazanır.",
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
          diagram: { kind: "lakegolf", course: "neon", hole: 8 },
          alt: "Neon Şehir'in 8. deliği, Turnike, yukarıdan: alanı iki duvar kesiyor, her birinin ortasında dönen bir kolun olduğu bir kapı ve yanlarda tamponlar var. Delik ikinci duvarın ötesinde.",
          caption: "Neon Şehir'de Turnike: her kapıda bir kol dönüyor. Bir tur dönüşünü izle, sonra top kapıya bir kol geçtikten hemen sonra varacak şekilde vur.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, tick: 191, shots: [{ angle: 342, power: 95, tone: "bad", tick: 0 }] },
          alt: "Kanyon Tepeleri'nin 4. deliği, Vagon Geçidi, yukarıdan: tee tarafında kenar şeridinde boşluk olan bir yükleme rampası ve alt katta raylar üzerinde gidip gelen iki maden vagonu. Turuncu noktalı bir çizgi rampadan düşer, raydaki bir vagona çarpar ve geri savrulur.",
          caption: "Kötü zamanlama: vagon top ile aynı anda gelir. İki vagonun bir kez geçişini izle, sonra boşluğa vur.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 2 },
          alt: "Kanyon Tepeleri'nin 2. deliği, Zikzak Yol, yukarıdan: basamak basamak inen üç uzun kat, kenar şeritlerinde sırayla iki uçta boşluklar ve deliğe giderken alt katta kahverengi bir çakıl şeridi.",
          caption: "Zikzak Yol: alt kattaki çakıl tam deliğe giden çizgide. Etrafından dolaş ya da içinden dümdüz geçecek kadar sert vur.",
        },
      ],
    },
    {
      heading: "6. Su, düşüşler ve uçurumlar",
      blocks: [
        {
          type: "p",
          text: "Tehlikeler, vuruşa mal olan tek engellerdir. GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyununda gölete ya da uçuruma düşen top vurduğun yere döner, artı bir vuruş. Kanyon Tepeleri'ndeki uçurumların korkuluğu yoktur, yani çizgiden kayan top düpedüz düşer. Alt kata düşmek farklıdır: ceza yoktur, top nereye düşerse oradan oynamaya devam edersin; bu bazen kestirme, bazen uzun bir yoldur.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 1, power: 100 }] },
              alt: "Kanyon Tepeleri'nin 3. deliği İkiz Kemerler, yukarıdan: alanın ortasında karanlık bir uçurum ve üstünde tahta bir köprü. Açık yeşil noktalı bir çizgi başlangıçtan dümdüz köprüden geçiyor ve karşıdaki çimde duruyor.",
              caption: "Köprünün tam ortasından dümdüz: güvenli.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 5, power: 100, tone: "bad" }] },
              alt: "Aynı delik. Turuncu noktalı bir çizgi başlangıçtan birkaç derece sapıyor, tahtaları ıskalıyor ve uçurumda bitiyor; topu turuncu bir halka gösteriyor.",
              caption: "Birkaç derece sapma: top tahtaları ıskalar ve düşer.",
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
          text: "Atlama rampası hızlı bir topu havaya fırlatıp boşlukların, duvarların ve yavaş zeminin üstünden geçirir. Yavaş bir top rampanın üstünden yuvarlanıp geçer; yani atlama bir güç sınavıdır: çok yumuşaksa top kısa düşer, belki de delikten uzak bir alt kata; çok sertse iniş yerini aşabilir.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 90 }] },
              alt: "Kanyon Tepeleri'nin 6. deliği, Tepe Atlayışı, yukarıdan: tepeyi ikiye bölen bir kanyon, uzak uçta dar bir tahta köprü ve tee tarafındaki kenarda bir hız pedi ile bir atlama rampası. Açık yeşil bir çizgi pedden ve rampadan geçer, uzun kesiklerle kanyonu uçar ve karşı tarafa iner.",
              caption: "Hız pedinden ve rampadan tam güç: top kanyonu uçar ve karşı tarafa iner.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 76, tone: "bad" }] },
              alt: "Aynı delik. Turuncu bir çizgi rampaya çok yavaş girer, kısa kalır ve turuncu bir halkayla işaretli olarak kanyona düşer.",
              caption: "Çok yavaş: top kanyona düşer ve bir vuruş eklenerek tee'den yeniden oynarsın.",
            },
          ],
        },
        {
          type: "p",
          text: "Atlamanın önündeki hız pedleri yardım için oradadır: rampaya doğru içlerinden dümdüz geç. Gücünden emin değilsen kanyonun üstündeki dar köprü her zaman orada.",
        },
      ],
    },
    {
      heading: "Hepsini Kanyon Tepeleri'nde dene",
      blocks: [
        {
          type: "p",
          text: "Bu rehberdeki tüm engeller GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyununda, tarayıcında ücretsiz. **Kanyon Tepeleri**'ni seç: kat kat kızıl kaya tepelerde düşüşler, atlamalar, çukurlar, pervaneler, vagonlar ve tamponlarla dolu 9 bulmaca deliği. Dönen çubuklar için Neon Şehir'i, yel değirmenleri, içi boş kütükler ve göletler için Nilüfer Gölü'nü seç. **Öğret**'e bas, Hops gerçek fizikle bir vuruş planlayıp parkura çizsin.",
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
      "Çoğu mini golfte suya ya da parkur dışına giden top bir vuruşa mal olur ve vurduğun yerden tekrar oynarsın. GameLake'in Kanyon Tepeleri'nde uçurumda da aynısı olur, ama bir kenardan alt kata düşmek hiçbir şeye mal olmaz: top nereye düşerse oradan devam edersin.",
    ],
    [
      "Mini golfte atlama rampası nasıl kullanılır?",
      "Rampaya kararlı ve dümdüz vur: sadece hızlı bir top havalanır. Önündeki hız pedini kullan; yeterli gücün yoksa köprüden ya da uzun yoldan git.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
