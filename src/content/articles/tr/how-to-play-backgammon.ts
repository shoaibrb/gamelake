import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-play-backgammon",
  slug: "tavla-nasil-oynanir",
  game: "backgammon",
  title: "Tavla Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "Tavla Nasıl Oynanır? Tavla Kuralları | GameLake",
  description:
    "Adım adım tavla kuralları: tahta, zarla pul oynamak, çift zar, açık pul ve kırmak, kırık pulu sokmak, pul toplamak, mars ve katlama zarı.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Tavla iki kişilik bir yarıştır: her oyuncunun **15 pulu** vardır ve bunları **iki zarın** gösterdiği kadar, kendi **evine** doğru yürütür. Her zar ayrı bir hamledir, **çift zar dört kez oynanır**. Rakibin **iki ya da daha fazla** pulu olan haneye (kapıya) giremezsin; ama **tek** bir pulun (açık pul) olduğu haneye gelirsen onu **kırarsın**, o pul kenara çıkar ve sahibi başka bir şey oynamadan önce onu tekrar oyuna sokmak zorundadır. Bütün pulların evine gelince onları **toplamaya** başlarsın; 15 pulunu ilk toplayan kazanır.",
  sections: [
    {
      heading: "Tahta ve diziliş",
      blocks: [
        {
          type: "p",
          text: "Tavla tahtasında altılı dört bölüme ayrılmış **24 ince üçgen**, yani hane vardır. Ortadaki şerit **bar**dır. Her oyuncu 15 pulla başlar ve kendi tarafından sayarak pulları şöyle dizer: **24. haneye 2, 13. haneye 5, 8. haneye 3 ve 6. haneye 5 pul**. Senin **evin** 1'den 6'ya kadar olan hanelerdir.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START },
          alt: "Başlangıç dizilişinde bir tavla tahtası. Senin yeşil pulların: 24. hanede 2, 13. hanede 5, 8. hanede 3 ve 6. hanede 5. Hops'un kahverengi pulları bunların aynası: 1. hanede 2, 12. hanede 5, 17. hanede 3 ve 19. hanede 5.",
          caption: "Senin tarafından başlangıç dizilişi: yeşil 24'ten 1'e, kahverengi ters yöne ilerler.",
        },
        {
          type: "p",
          text: "Gerçek bir tahta mı kuruyorsun? [Tavla dizilişi](/tr/rehberler/tavla-dizilisi/) rehberimiz pulları tek tek anlatıyor.",
        },
      ],
    },
    {
      heading: "Kim başlar?",
      blocks: [
        {
          type: "p",
          text: "Her oyuncu **bir zar** atar. Büyük atan başlar ve ilk hamlesinde **atılan iki sayıyı** oynar. Eşit gelirse zarlar tekrar atılır.",
        },
      ],
    },
    {
      heading: "Pulları oynamak",
      blocks: [
        {
          type: "ul",
          items: [
            "Her zar **bir hamledir**: 5-3 atınca bir pulu 5, başka bir pulu 3 hane oynayabilir ya da tek bir pulu önce 5, sonra 3 (toplam 8) yürütebilirsin.",
            "Evine doğru ilerlersin: 24. haneden 1. haneye.",
            "Pul **boş bir haneye**, **zaten senin olan** bir haneye ya da rakibin **tek** pulunun olduğu bir haneye gidebilir. Rakibin **iki ya da daha fazla** pulu olan haneye (kapıya) gidemez.",
            "**Çift zar** dört kez oynanır: 4-4 dört kez 4 hane demektir.",
            "Oynayabiliyorsan **iki zarı da** oynamak zorundasın. Yalnızca biri oynanabiliyorsa, mümkünse **büyük olanı** oynamalısın.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, dice: [3, 1], arrows: [[8, 5], [6, 5]], ring: [5] },
          alt: "3 ve 1 zarlı başlangıç dizilişi. Oklar bir pulun 8. haneden 5. haneye, bir pulun da 6. haneden yeşil boyalı 5. haneye gittiğini gösteriyor.",
          caption: "En iyi açılış 3-1: bir pul 8'den 5'e, bir pul 6'dan 5'e. Bir hanedeki iki pul o haneyi senin kapın yapar.",
        },
      ],
    },
    {
      heading: "Açık pul, kırmak ve kırık pullar",
      blocks: [
        {
          type: "p",
          text: "Bir hanede tek başına duran pula **açık pul** denir. Rakibin oraya gelirse pul **kırılır** ve bara çıkar. Bir sonraki sırada **başka hiçbir şey oynamadan önce** onu oyuna sokmak zorundasın: kırık pul rakibin evine, zarın gösterdiği haneden girer (3 atarsan rakibin 3. hanesine, yani senin 22. hanene). İki zarın gösterdiği haneler de kapalıysa sıranı kaybedersin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "backgammon",
            you: { 13: 4, 8: 3, 6: 5, 24: 2, 9: 1 },
            opp: { 1: 2, 12: 5, 17: 3, 19: 4, 15: 1 },
            dice: [6, 4],
            arrows: [[13, 9]],
            warn: [15],
          },
          alt: "Oyunun ortası: 13. haneden yeni gelmiş tek bir pulun 9. hanede duruyor. Hops'un da 15. hanede turuncu boyalı açık bir kahverengi pulu var.",
          caption: "Açık pullar risklidir: bir hanedeki iki pul güvendedir, tek pul kırılıp bara gönderilebilir.",
        },
      ],
    },
    {
      heading: "Pul toplamak",
      blocks: [
        {
          type: "p",
          text: "**15 pulunun hepsi** evine gelince **pul toplamaya** başlayabilirsin: zar, aynı numaralı haneden bir pulu dışarı çıkarır (4, 4. haneden toplar). O hanede pul yoksa daha yukarıdaki bir haneden pul oynamalısın. Yukarıda da pul yoksa en yüksek hanedeki pulu toplayabilirsin. Toplarken bir pulun kırılırsa, devam etmeden önce o pul eve kadar geri gelmelidir.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 6: 2, 5: 3, 4: 2, 2: 3, 1: 1 }, opp: { 19: 3, 20: 4, 22: 2 }, dice: [5, 3], arrows: [[5, 0], [6, 3]] },
          alt: "Bütün pulların evinde, 1'den 6'ya kadar olan hanelerde. 5 ve 3 zarıyla bir pul 5. haneden toplanıyor, bir pul da 6. haneden 3. haneye gidiyor.",
          caption: "5, 5. haneden pul toplar. 3, 3. haneden toplayabilirdi; orada pul olmadığı için yukarıdan bir pul aşağı oynanır.",
        },
      ],
    },
    {
      heading: "Kazanmak: tek oyun, mars ve üç sayı",
      blocks: [
        {
          type: "table",
          head: ["Sonuç", "Ne zaman", "Sayı"],
          rows: [
            ["Tek oyun", "Kaybeden en az bir pul toplamış", "1"],
            ["Mars", "Kaybeden hiç pul toplayamamış", "2"],
            ["Üç sayı (backgammon)", "Kaybeden hiç pul toplayamamış ve hâlâ barda ya da kazananın evinde pulu var", "3"],
          ],
          caption: "Sayılar katlama zarıyla çarpılır.",
        },
      ],
    },
    {
      heading: "Katlama zarı ve maçlar",
      blocks: [
        {
          type: "p",
          text: "Oyunlar genellikle belli bir sayıya kadar **maç** olarak oynanır (GameLake'te 1, 3 ya da 5). Klasik tavla katlama zarı olmadan oynanır, ama istersen açabilirsin: zar atmadan önce oyunu **katlayabilirsin**. Rakip ya **kabul** eder (oyun iki kat değerli olur ve zar onun olur) ya da **pes** eder (oyunu o anki değerle kaybeder). Bir oyuncu maçı almaya bir sayı uzaktayken sıradaki oyun **Crawford oyunudur**: o oyunda katlama yoktur.",
        },
        {
          type: "p",
          text: "Oynamaya hazır mısın? [GameLake'te Tavla](/tr/oyunlar/tavla/) ile Hops kaplumbağaya karşı üç seviyede oynayabilir, telefonu bir arkadaşınla paylaşabilir ya da zarları sunucunun attığı online oyunlar oynayabilirsin. **Öğret** bir hamle önerir ve nedenini açıklar. Ardından [tavla taktikleri](/tr/rehberler/tavla-taktikleri/) rehberimize göz at.",
        },
      ],
    },
  ],
  faq: [
    [
      "Tavlada her oyuncunun kaç pulu var?",
      "On beş. Başlangıçta dört haneye dizilirler: 24. haneye 2, 13. haneye 5, 8. haneye 3 ve 6. haneye 5.",
    ],
    [
      "Tavlada çift zar gelirse ne olur?",
      "Sayı dört kez oynanır. 3-3, dört kez 3 hane demektir ve bunu pullar arasında istediğin gibi bölebilirsin.",
    ],
    [
      "Tek pulun olduğu haneye girilir mi?",
      "Evet. O pul açık puldur: üstüne gelirsen kırılır ve bara çıkar.",
    ],
    [
      "Tavlada oynayamazsan ne olur?",
      "Hiç geçerli hamle yoksa sıran geçer. Yalnızca bir zar oynanabiliyorsa onu oynamak zorundasın (mümkünse büyük olanı).",
    ],
    [
      "Tavlada mars nedir?",
      "Rakip daha tek pul toplayamadan oyunu bitirmek. 2 sayı değerindedir; rakibin pulu hâlâ barda ya da senin evindeyse 3 sayı.",
    ],
    [
      "Tavla ile backgammon aynı oyun mu?",
      "Evet. Tavla oyunun Türkçe adıdır ve kurallar aynıdır. Kahvelerde katlama zarı genellikle kullanılmaz.",
    ],
  ],
  related: ["how-to-set-up-backgammon", "backgammon-strategy", "how-to-play-checkers", "how-to-play-ludo"],
};

export default article;
