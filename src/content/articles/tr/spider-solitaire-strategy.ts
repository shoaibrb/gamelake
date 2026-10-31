import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spider-solitaire-strategy",
  slug: "spider-solitaire-taktikleri",
  game: "spider",
  title: "Spider Solitaire Taktikleri: Daha Çok Oyun Kazan",
  seoTitle: "Spider Solitaire Taktikleri: Daha Çok Kazan | GameLake",
  description:
    "Spider Solitaire'de daha çok kazan: gizli kartları aç, boş sütun peşine düş, aynı türle diz ve her dağıtımdan önce hazırlan. 1, 2 ve 4 tür için ipuçları.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Spider Solitaire'de daha çok kazanmak için **önce kapalı kartları aç**, bir **boş sütun** açmaya çalış ve oraya Papaz park etmek yerine onu kartları yeniden düzenlemek için kullan, seçme şansın olduğunda da **aynı türle diz**. Desteden yalnızca işe yarar hiçbir şey kalmadığında dağıt ve dağıtmadan önce masayı topla.",
  sections: [
    {
      heading: "Spider neden plan ister",
      blocks: [
        {
          type: "p",
          text: "Bir Spider oyununun başında masadaki 54 kartın 44'ü kapalıdır, 50 kart da destede bekler. Desteden yapılan her dağıtım on sütunun hepsinin üstüne birer kart bırakır ve üzerinde çalıştığın şeyi gömer. Yani oyun bir yarıştır: **dağıtımlar arasında** olabildiğince çok kart aç ve sırala.",
        },
        {
          type: "p",
          text: "Diğer büyük fikir seri kuralıdır: herhangi bir kartı bir büyüğünün üstüne koyabilirsin, ama yalnızca **aynı türden seriler** birlikte taşınır. 1 türde bu hiç yoluna çıkmaz. 2 ya da 4 türde her karışık bağlantı, sonra çözmen gereken bir düğümdür. Kurallar sana yeniyse önce [Spider Solitaire nasıl oynanır](/tr/rehberler/spider-solitaire-nasil-oynanir/) rehberini oku.",
        },
      ],
    },
    {
      heading: "Taktikler",
      blocks: [
        {
          type: "h3",
          text: "1. Önce gizli kartları aç",
        },
        {
          type: "p",
          text: "İki hamle arasında seçim yapabiliyorsan bir kartı açanı seç. Yeni bir kart yeni bilgi ve çoğu zaman yeni bir hamle demektir. Hiçbir şey açmadan açık kartlar arasında kart gezdirmek genellikle boşa harcanmış zamandır.",
        },
        {
          type: "h3",
          text: "2. Boşalmaya en yakın sütunu kaz",
        },
        {
          type: "p",
          text: "5'ten 10'a sütunlar dört, 1'den 4'e sütunlar beş gizli kartla başlar. Az gizli kartı olan bir sütun seç ve onu sıfıra indir. Erken açılan tek bir boş sütun, birkaç sütunun her birinde fazladan açılan birer karttan daha değerlidir.",
        },
        {
          type: "h3",
          text: "3. Boş sütunlara altın gibi davran",
        },
        {
          type: "p",
          text: "Boş bir sütun **herhangi** bir kartı ya da aynı türden seriyi alır; bu da onu oyunun en iyi aracı yapar. Sırf yapabildiğin için doldurma. Klasik hata yalnız bir Papaz'dır: Papaz başka hiçbir kartın üstüne gidemez, bu yüzden bir kez girdi mi, serisi tamamlanana ya da başka bir sütun boşalana kadar o sütun dolu kalır. Boş sütuna Papaz'ı yalnızca gizli bir kartı açıyorsa taşı.",
        },
        {
          type: "h3",
          text: "4. Fırsat buldukça aynı türle diz",
        },
        {
          type: "p",
          text: "Bir kart bir büyük değerdeki iki farklı karta gidebiliyorsa **aynı türden** olanı seç. Aynı türden bir seri ileride tek parça halinde taşınabilir ve sonunda tamamlanır; karışık bir bağlantı ise bunu yapamaz. GameLake'te bir karta dokunmak bunu senin yerine yapar: önce aynı türden bir yer arar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 3, up: ["8♠"] },
              { down: 2, up: ["8♥"] },
              { down: 4, up: ["7♥"] },
            ],
            warn: ["c0"],
            arrows: [["c2", "c1+"]],
            ring: ["c1+"],
            note: "İki 8 de uyar. 8♥ seriyi tek türde tutar.",
          },
          alt: "Üç sütun. 3. sütundaki kupa 7'si, 1. sütundaki maça 8'inin ya da 2. sütundaki kupa 8'inin üstüne gidebilir. Bir ok onu kupa 8'ine gönderiyor; maça 8'i turuncu halkalı.",
          caption:
            "7♥ iki 8'den birine de gidebilir. 8♥'nin üstünde taşınabilen ve tamamlanabilen bir seri başlatır; 8♠'nin üstünde bir düğüm yaratır.",
        },
        {
          type: "h3",
          text: "5. Düğümleri çözmek için boş sütun kullan",
        },
        {
          type: "p",
          text: "Karışık bir seri grup olarak taşınamaz, ama boş bir sütunla onu **her seferinde aynı türden bir parça** olarak taşıyabilirsin. Burada 9♥ 8♠ gizli kartların üstünde duruyor. İkili olarak taşınamaz, o yüzden:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 3, up: ["9♥", "8♠"] },
              { down: 2, up: ["10♠"] },
              {},
            ],
            arrows: [
              ["c0", "c2+"],
              ["c0.0", "c1+"],
            ],
            ring: ["c2+"],
            numbers: true,
            note: "Sonra 8♠, 9♥'nin üstüne geri döner",
          },
          alt: "1. sütunda kupa 9'u ve maça 8'inin altında üç kapalı kart var. 2. sütunda maça 10'u var. 3. sütun boş. Oklar maça 8'ini boş sütuna, kupa 9'unu maça 10'unun üstüne taşıyor.",
          caption:
            "Üç hamle: 8♠ boş sütuna, 9♥ 10♠'nin üstüne, 8♠ yeniden 9♥'nin üstüne.",
        },
        {
          type: "ol",
          items: [
            "**8♠**'yi boş sütuna taşı.",
            "**9♥**'yi **10♠**'nin üstüne taşı. 1. sütunda gizli bir kart açılır.",
            "**8♠**'yi **9♥**'nin üstüne geri taşı. Boş sütun bir sonraki iş için yeniden serbest kalır.",
          ],
        },
        {
          type: "p",
          text: "Aynı numara daha uzun zincirlerde de işler: aynı türden her parça bir sefer yapar. İki boş sütun çok daha uzun karışık serileri taşımanı sağlar; deneyimli oyuncuların ikincisi için bu kadar uğraşmasının nedeni budur.",
        },
        {
          type: "h3",
          text: "6. Aynı türden bir seriyi boşuna bölme",
        },
        {
          type: "p",
          text: "9♠ 8♠ 7♠'yi bölüp 7♠'yi başka bir 8'in üstüne koymak, ancak bir kartı açıyor ya da bir şeyi tamamlıyorsa mantıklıdır. Yoksa derli toplu tek bir parçayı ikiye çevirmiş olursun.",
        },
        {
          type: "h3",
          text: "7. Her dağıtımdan önce hazırlan",
        },
        {
          type: "p",
          text: "Ancak hiçbir hamle işe yaramadığında dağıt. Dağıtmadan önce kart açan her hamleyi yap, aynı türden parçaları birleştir ve boş sütunları doldur (biri açıkken dağıtamazsın). Onu elindeki en az işe yarar şeyle doldur; örneğin karışık bir serinin son kartıyla, ileride taşımak isteyeceğin uzun bir aynı tür serisiyle değil.",
        },
        {
          type: "h3",
          text: "8. Serileri olabildiğince erken bitir",
        },
        {
          type: "p",
          text: "Tamamlanan bir Papaz'dan As'a seri masadan kalkar ve genellikle altındaki kartı açar. Bu, idare edilecek on üç kart eksik demektir; biri yakınsa peşine düş.",
        },
        {
          type: "h3",
          text: "9. 2 ve 4 türde keşif için Geri al'ı kullan",
        },
        {
          type: "p",
          text: "Zor Spider dağıtımları çoğu zaman birçok hamle önceki tek bir seçime bağlıdır. GameLake'te 40 hamleye kadar geri alabilirsin: bir yol dene, tıkanırsa geri dön ve diğer seçeneği dene. Çoğu oyuncu hangi hamlelerin gerçekten önemli olduğunu böyle öğrenir.",
        },
      ],
    },
    {
      heading: "Hamle kontrol listesi (Öğret'in düşündüğü gibi)",
      blocks: [
        {
          type: "p",
          text: "GameLake'in **Öğret** düğmesi bir hamleyi, en iyi fikirden başlayarak bu listeden aşağı inerek seçer. Kafanda kullanmak için iyi bir sıradır:",
        },
        {
          type: "ol",
          items: [
            "Bir Papaz'dan As'a seriyi tamamla.",
            "Gizli bir kartı açıyorsa bir seriyi bir büyük kartın üstüne taşı; en az gizli kartı kalan sütunu tercih et.",
            "Gizli bir kartı açıyorsa bir seriyi boş sütuna park et.",
            "Bir sütunu boşalt.",
            "Karışık türlü bir bağlantıyı aynı türden bir bağlantıyla değiştir.",
            "Toplamak için bir seriyi bir büyük kartın üstüne koy; önce aynı tür.",
            "Ancak ondan sonra (boş sütunları doldurduktan sonra) yeni bir sıra dağıt.",
          ],
        },
        {
          type: "p",
          text: "Öğret daha önce bulunduğun konumları da hatırlar, bu yüzden seni sadece onlardan birine geri götüren bir hamle asla önermez.",
        },
      ],
    },
    {
      heading: "Sık yapılan hatalar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Çok erken dağıtmak.** Her dağıtım on kartı gömer. Önce işe yarar her hamleyi sıkıştır.",
            "**Boş sütunları Papazlarla doldurmak.** Papaz başka hiçbir yere gidemez, bu yüzden sütunu kilitler.",
            "**Aynı tür serbestken herhangi bir türle dizmek.** Şimdi işe yarar, sonra tıkar.",
            "**Emeği her sütuna yaymak.** Temizlenmiş tek bir sütun, yarım kazılmış beş sütundan iyidir.",
          ],
        },
        {
          type: "p",
          text: "Fikirler doğal gelene kadar 1 türde (Kolay) çalış, sonra 2 türe (Orta ya da Günlük) ve 4 türe (Zor) geç. Klasik oyunu da oynuyorsan [Solitaire taktiklerimizin](/tr/rehberler/solitaire-nasil-kazanilir/) bunlarla çok ortak yanı var; [FreeCell taktikleri](/tr/rehberler/freecell-taktikleri/) ise tamamen boş alanları kullanma becerisi üzerine.",
        },
      ],
    },
  ],
  faq: [
    [
      "Her Spider Solitaire oyunu kazanılabilir mi?",
      "Hayır. Bazı dağıtımlar, özellikle 4 türde, ne kadar iyi oynarsan oyna kazanılamaz, çünkü deste ihtiyacın olan kartları gömebilir. İyi oyun, kazanılabilir dağıtımların çok daha fazlasını kazandırır.",
    ],
    [
      "Spider Solitaire için en iyi strateji nedir?",
      "Önce kapalı kartları aç, bir boş sütun hedefle, fırsat buldukça aynı türle diz ve desteden ancak işe yarar bir şey kalmadığında dağıt.",
    ],
    [
      "Spider'da boş sütuna Papaz konmalı mı?",
      "Yalnızca gizli bir kartı açıyorsa. Boş sütuna her kart gidebildiği için onu düzenleme için serbest tutmak daha faydalıdır; Papaz ise başka hiçbir yere gidemez.",
    ],
    [
      "4 türlü Spider Solitaire nasıl kazanılır?",
      "Sabırlı ol: mümkün olduğunca sıkı şekilde aynı türle diz, boş sütunlar için çok uğraş, beş dağıtımın her birinden önce dikkatle hazırlan ve farklı yolları denemek için Geri al'ı kullan. Güçlü oyuncular bile bazı 4 türlü oyunları kaybeder.",
    ],
    [
      "Spider'da yeni kart ne zaman dağıtılmalı?",
      "Hiçbir hamle bir kart açmıyor, bir sütunu boşaltmıyor ya da aynı türden bir seriyi iyileştirmiyorsa. Önce her boş sütunu doldur, çünkü biri açıkken dağıtamazsın.",
    ],
  ],
  related: [
    "how-to-play-spider-solitaire",
    "how-to-win-solitaire",
    "freecell-strategy",
  ],
};

export default article;
