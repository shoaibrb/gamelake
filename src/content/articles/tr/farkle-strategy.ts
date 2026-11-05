import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-strategy",
  slug: "farkle-taktikleri",
  game: "farkle",
  title: "Farkle taktikleri: Ne zaman atmalı, ne zaman kasaya koymalı?",
  seoTitle: "Farkle taktikleri: At mı, kasaya koy mu? | GameLake",
  description:
    "Gerçek olasılıklarla Farkle taktikleri: 1 ila 6 zarla Farkle ihtimali, hangi zarları ayırmalı, ne zaman kasaya koymalı ve son tur nasıl oynanır.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Farkle taktiğinin özü olasılıkları bilmektir: **6 zarla Farkle ihtimali yalnızca yaklaşık %2**, 5 zarla yaklaşık %8, 4 zarla %16, 3 zarla %28, **2 zarla %44** ve **1 zarla %67**. Yani **elinde 4 ya da daha çok zar varken atmaya devam et**; 2 ya da daha az zarla, tur toplamın hâlâ küçük değilse **kasaya koy**. Puan getiren her zarı ayırma: daha az zar ayırmak (bir 1 ve bir 5 yerine yalnızca 1'i) sana atacak daha çok zar ve daha güvenli turlar verir.",
  sections: [
    {
      heading: "Farkle ihtimali",
      blocks: [
        {
          type: "table",
          head: ["Atılan zar", "Farkle ihtimali", "Kısacası"],
          rows: [
            ["6", "%2,3", "Yaklaşık 43 atışta 1"],
            ["5", "%7,7", "Yaklaşık 13'te 1"],
            ["4", "%15,7", "Yaklaşık 6'da 1"],
            ["3", "%27,8", "4'te 1'den fazla"],
            ["2", "%44,4", "Neredeyse yarısı"],
            ["1", "%66,7", "3'te 2"],
          ],
          caption: "Yaygın modern puanlamayla bir atışta puan getiren hiç zar çıkmama ihtimali.",
        },
        {
          type: "p",
          text: "Geri kalan her şey bu tablodan çıkar. Altı ya da beş zar atmak neredeyse bedavadır, dört zar makul bir risktir, iki ya da bir zar ise çoğu zaman kaybettiğin bir yazı turadır. Her kararda bunu aklında tut.",
        },
      ],
    },
    {
      heading: "Daha az ayır, daha çok at",
      blocks: [
        {
          type: "p",
          text: "Her atışta puan getiren en az bir zarı ayırmalısın ama hepsini değil. Çoğu zaman en iyi hamle **yalnızca birini** ayırmaktır: en değerli tek zarı, genellikle bir 1'i. Böylece sonraki atış için daha çok zarın kalır; bu da daha düşük Farkle ihtimali ve büyük bir kombinasyon için daha iyi şans demektir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Açgözlü", dice: [1, 5, 2, 3, 6, 6], keep: [0, 1], pts: "150 · 4 kaldı" },
              { label: "Daha iyi", dice: [1, 5, 2, 3, 6, 6], keep: [0], dim: [1], pts: "100 · 5 kaldı" },
            ],
          },
          alt: "Aynı atış iki kez: 1, 5, 2, 3, 6, 6. Açgözlü sırasında 1 ve 5 işaretli, 150 puan ve 4 zar kaldı. Daha iyi sırasında yalnızca 1 işaretli, 5 soluk, 100 puan ve 5 zar kaldı.",
          caption: "5'i ayırmak şimdi 50 getirir ama seni 5 zar (%8) yerine 4 zarla (%16 Farkle) atmak zorunda bırakır.",
        },
        {
          type: "p",
          text: "İstisna, hepsini ayırmanın **sıcak zar** getirdiği durumdur: altı zarın hepsi puan getiriyorsa hepsini ayır ve yeniden altı zar at.",
        },
      ],
    },
    {
      heading: "Ne zaman kasaya koymalı?",
      blocks: [
        {
          type: "p",
          text: "Çoğu oyuncu için iyi işleyen basit bir kural:",
        },
        {
          type: "table",
          head: ["Atılacak zar", "Tur en az şu kadarsa kasaya koy…"],
          rows: [
            ["6", "Asla: her zaman at"],
            ["5", "yaklaşık 2.000"],
            ["4", "yaklaşık 1.000"],
            ["3", "yaklaşık 400"],
            ["2", "yaklaşık 300"],
            ["1", "yaklaşık 300"],
          ],
          caption: "Oyunun ortası için kabaca kasaya koyma sınırları.",
        },
        {
          type: "p",
          text: "Bunlar başlangıç noktası, kanun değil. Tur toplamın ne kadar büyükse kaybedecek o kadar çok şeyin vardır, o kadar temkinli olmalısın. Skor durumu ise daha da önemlidir; sonraki bölümler bunu gösteriyor.",
        },
      ],
    },
    {
      heading: "Skora göre oyna",
      blocks: [
        {
          type: "ul",
          items: [
            "**Geride misin?** Daha çok risk al. Garanti 300 puan, 3.000 önde olan bir oyuncuya yetişmez; büyük turlara ihtiyacın var.",
            "**Önde misin?** Daha küçük turları kasaya koy, seni yakalamak için riski başkaları alsın.",
            "**10.000'e yakın mısın?** İlk sen geçiyorsan geçtiğin anda kasaya koy; o zaman diğer herkes seni tek turda geçmek zorunda kalır.",
          ],
        },
      ],
    },
    {
      heading: "Son tur",
      blocks: [
        {
          type: "p",
          text: "Biri 10.000'e ulaştığında diğer herkesin bir turu daha olur. O turda yukarıdaki sınırların hiçbir önemi yoktur: **lideri geçmek zorundasın**, o yüzden geçene kadar atmaya devam et. 1.200 gerekirken 800'ü kasaya koymak tam olarak Farkle ile aynıdır.",
        },
        {
          type: "p",
          text: "Liderin sensen yapabileceğin tek şey izlemektir. Bu yüzden sona doğru kasaya koymadan önce 10.000'i rahat bir farkla geçmek işe yarayabilir.",
        },
      ],
    },
    {
      heading: "Sıcak zar peşinde",
      blocks: [
        {
          type: "p",
          text: "İki zar kaldığında Farkle ihtimali kötüdür ama ikisi de puan getirirse altı zarın hepsini geri alırsın. Tek zar kaldığında bir 1 ya da 5 (üçte bir şans) aynı işi görür. Turun başında, toplam küçükken bu kumar değebilir. Turun sonunda, ortada 1.500 puan varken neredeyse hiç değmez.",
        },
      ],
    },
    {
      heading: "Öğret ile pratik yap",
      blocks: [
        {
          type: "p",
          text: "[GameLake'teki Farkle'da](/tr/oyunlar/farkle/) **Öğret**'i aç; Hops hangi zarları ayıracağını ve atman mı kasaya koyman mı gerektiğini her seferinde Farkle ihtimaliyle birlikte söylesin. **Zor** seviyesinde Hops kazanmak için oynar: daha çok zar atmak için daha az zar ayırır ve ne zaman kasaya koyacağını kalan zarlara ve herkesin skoruna göre ayarlar; bu yüzden ondan öğrenmek için iyi bir rakiptir. Temeller için [Farkle kurallarına](/tr/rehberler/farkle-kurallari/) ve [puan tablosuna](/tr/rehberler/farkle-puan-hesaplama/) bak.",
        },
      ],
    },
  ],
  faq: [
    [
      "Farkle ihtimali nedir?",
      "6 zarla yaklaşık %2,3, 5 zarla %7,7, 4 zarla %15,7, 3 zarla %27,8, 2 zarla %44,4 ve 1 zarla %66,7.",
    ],
    [
      "Farkle'da atmayı ne zaman bırakmalı?",
      "Genellikle 2 ya da 3 zarın kaldığında ve elinde birkaç yüz puan ya da daha fazlası varken. 4 ya da daha çok zarla, turun zaten çok büyük değilse atmaya devam et.",
    ],
    [
      "Puan getiren her zarı her zaman ayırmalı mı?",
      "Hayır. Yalnızca en iyi zarını, örneğin tek bir 1'i ayırmak sana atacak daha çok zar bırakır ve Farkle ihtimalini düşürür.",
    ],
    [
      "Farkle'ın sonunda en iyi taktik nedir?",
      "Biri 10.000'e ulaştıysa onu geçene kadar atmaya devam et: daha azı kaybetmek demektir. 10.000'e ilk ulaşmak üzereysen onu farkla geçmeye çalış.",
    ],
  ],
  related: ["farkle-rules", "farkle-scoring", "ludo-strategy", "dominoes-strategy"],
};

export default article;
