import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "backgammon-strategy",
  slug: "tavla-taktikleri",
  game: "backgammon",
  title: "Tavla Taktikleri: Açılışlar, Kapılar ve Katlama Zarı",
  seoTitle: "Tavla Taktikleri: Açılışlar ve İpuçları | GameLake",
  description:
    "Yeni başlayanlar için tavla taktikleri: en iyi açılış hamleleri, kapı yapmak, açık pullar, dizi kurmak, pip sayımı ve ne zaman katlayıp kabul edeceğin.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Tavla taktiğinin özü **kapı yapmaktır**: bir hanedeki iki ya da daha fazla pul güvendedir ve rakibi durdurur. Açılış zarlarınla **5., 4. ve 7. haneleri** (bar kapısı) almaya çalış, kolayca kırılabilecek yerlerde **açık pul** bırakma ve rakibin arka pullarının önüne **dizi** (yan yana kapılar) kur. Yarışa mı gireceğine, savaşa mı devam edeceğine karar vermek için **pipleri say**. Katlama zarıyla oynuyorsan açıkça öndeyken **katla**, en az dörtte bir kazanma şansın varsa **kabul et**.",
  sections: [
    {
      heading: "1. Kapı yap, özellikle 5. haneyi",
      blocks: [
        {
          type: "p",
          text: "İki ya da daha fazla pulunun olduğu hane kırılmaz ve rakibin oraya gelmesini engeller. En değerli kapılar evinde ve evinin hemen dışındadır: **5. hane** (\"altın kapı\"), **4. hane** ve **bar kapısı** (7). Bunlar rakibin arka pullarını kıstırır ve kendi pullarına güvenli iniş yerleri verir.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 24: 2, 13: 4, 8: 2, 6: 4, 5: 2, 7: 1 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 }, ring: [5, 6, 7, 8], dice: [3, 1] },
          alt: "Birkaç hamleden sonra pulların: 5, 6, 7 ve 8. haneler yeşil boyalı; 5, 6 ve 8'de iki ya da daha fazla pul, 7'de bir pul var.",
          caption: "5, 6 ve 8. kapılar alındı, 7'de de bir pul var: oraya bir pul daha gelirse yan yana dört kapın olur.",
        },
      ],
    },
    {
      heading: "2. En iyi açılış hamleleri",
      blocks: [
        {
          type: "table",
          head: ["Zar", "En iyi hamle", "Neden"],
          rows: [
            ["3-1", "8/5, 6/5", "5. kapıyı alır"],
            ["4-2", "8/4, 6/4", "4. kapıyı alır"],
            ["6-1", "13/7, 8/7", "Bar kapısını alır"],
            ["5-3", "8/3, 6/3", "3. kapıyı alır"],
            ["6-5", "24/13", "Bir arka pulu güvenli yere kaçırır"],
            ["6-4", "24/14 ya da 8/2, 6/2", "Kaçar ya da 2. kapıyı alır"],
            ["Diğerleri", "Bir arka pulu ayır, bir pul indir", "Sonraki sıraya kapı hazırlar"],
          ],
          caption: "Standart açılış hamleleri. \"8/5\", 8. haneden 5. haneye bir pul demektir.",
        },
      ],
    },
    {
      heading: "3. Açık pullara dikkat",
      blocks: [
        {
          type: "p",
          text: "Tek bir pul kırılıp başa gönderilebilir. Açık pul bırakmak her zaman yanlış değildir (yeni kapılar için malzemeye ihtiyacın var), ama kaç zarın onu vurduğunu say. Rakip pulundan 6 hane uzaktaki bir açık pul 36 zardan 17'siyle, 12 hane uzaktaki ise sadece 3'üyle kırılır.",
        },
        {
          type: "table",
          head: ["Rakip pula uzaklık", "Kıran zar (36'da)"],
          rows: [
            ["1", "11"],
            ["3", "14"],
            ["6", "17"],
            ["7", "6"],
            ["9", "5"],
            ["12", "3"],
          ],
          caption: "6 hane içinde açık pullar kolay kırılır; 6'dan uzakta çok daha güvenlidir.",
        },
      ],
    },
    {
      heading: "4. Dizi kur",
      blocks: [
        {
          type: "p",
          text: "**Dizi**, yan yana alınmış kapılardır. Altı yan yana kapı tam bir dizidir: arkasındaki hiçbir pul geçemez. Dört ya da beş kapılık bir dizi bile rakibin arka pullarının kaçmasını çok zorlaştırır. Dizi kurup arkasında kıstırılmış bir pulu kırmak, mars almanın en yaygın yollarından biridir.",
        },
      ],
    },
    {
      heading: "5. Pipleri say: yarış mı, savaş mı?",
      blocks: [
        {
          type: "p",
          text: "**Pip sayın**, pullarının toplamak için daha kaç hane yürümesi gerektiğidir: her pulun bulunduğu hane numarasını topla (bardaki pul 25 sayılır). Başta iki tarafın da 167 pipi vardır. Yarışta çok öndeysen temastan kaç ve evine koş. Gerideysen arka pullarını ve kapılarını bir şey kırabilecekleri yerde tut. GameLake iki tarafın pip sayısını tahtada gösterir.",
        },
      ],
    },
    {
      heading: "6. Güvenli topla",
      blocks: [
        {
          type: "p",
          text: "Rakibin evinde ya da barda hâlâ pulu varsa dikkatli topla: haneleri arkadan boşalt (önce 6. hane) ve tek pul bırakmaktan kaçın. Temas bitince her zarda olabildiğince çok pul topla.",
        },
      ],
    },
    {
      heading: "7. Katlama zarını kullanmak",
      blocks: [
        {
          type: "ul",
          items: [
            "Açıkça öndeyken ama oyun henüz bitmemişken **katla**: güçlü bir dizilim, büyük bir pip farkı ya da bir dizinin arkasında kıstırılmış rakip.",
            "En az **%25** kazanma şansın varsa **kabul et**. Kabul edip kaybetmek 2 sayıya, pes etmek kesin 1 sayıya mal olur.",
            "Mars yeme ihtimalin yüksekse ya da kaybetmen neredeyse kesinse **pes et**.",
            "Zarın sahibi olmak avantajdır: bir sonraki katlamayı sadece sen yapabilirsin.",
            "**Crawford oyununda** kimse katlayamaz. Ondan sonra geride olan oyuncu hemen katlamalıdır.",
          ],
        },
        {
          type: "p",
          text: "[GameLake'te Tavla](/tr/oyunlar/tavla/) oynarken **Öğret** ile pratik yap: Hops bir hamle ya da katlama kararı önerir ve nedenini açıklar. Temel bilgiler için [tavla nasıl oynanır](/tr/rehberler/tavla-nasil-oynanir/) ve [tavla dizilişi](/tr/rehberler/tavla-dizilisi/) rehberlerine bak.",
        },
      ],
    },
  ],
  faq: [
    [
      "Tavlada en iyi açılış hamlesi hangisi?",
      "3-1 ile 8/5 ve 6/5 oynayıp 5. kapıyı almak. 4-2 (4. kapı) ve 6-1 (bar kapısı) hemen arkasından gelir.",
    ],
    [
      "Tavlada dizi nedir?",
      "Yan yana alınmış kapılar. Altı kapılık tam bir dizinin arkasındaki pullar dizi bozulana kadar geçemez.",
    ],
    [
      "Tavlada katlama ne zaman kabul edilir?",
      "Dört oyundan en az birini kazanacaksan. Bunun altında pes etmek ortalamada daha az kaybettirir.",
    ],
    [
      "Pip sayısı nedir?",
      "Pullarının toplanmak için daha yürümesi gereken toplam hane sayısı. İki oyuncu da 167'den başlar.",
    ],
    [
      "Açık pul her zaman kırılmalı mı?",
      "Genellikle evet, özellikle kendi evinde; ama kırmak seni geri kırılmaya açık bırakıp kazandığından fazlasını kaybettirecekse hayır.",
    ],
  ],
  related: ["how-to-play-backgammon", "how-to-set-up-backgammon", "ludo-strategy", "checkers-rules-jumps-kings"],
};

export default article;
