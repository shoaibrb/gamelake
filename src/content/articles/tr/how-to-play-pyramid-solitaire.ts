import type { TranslatedArticle } from "../types";

const PYRAMID = [
  ["Kh"],
  ["4c", "9s"],
  ["Qd", "7c", "2h"],
  ["5s", "Jd", "8h", "3c"],
  ["10s", "6d", "Ac", "9h", "Ks"],
  ["2s", "7h", "4d", "Qc", "10h", "6c"],
  ["8d", "5c", "Jh", "3d", "9c", "Ah", "Qs"],
];

const article: TranslatedArticle = {
  source: "how-to-play-pyramid-solitaire",
  slug: "piramit-solitaire-nasil-oynanir",
  game: "pyramid",
  title: "Piramit Solitaire Nasıl Oynanır? Kurallar ve Diziliş",
  seoTitle: "Piramit Solitaire Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Piramit Solitaire kuralları: 28 kart, toplamı 13 eden çiftler, papazlar, deste ve açık deste, desteyi kaç kez çevirebileceğin ve nasıl kazanılır.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Piramit Solitaire'de **28 kart, yedi sıralı bir piramit halinde açık dizilir** ve piramidi **toplamı 13 eden üstü açık kart çiftlerini** kaldırarak temizlersin. As 1, vale 11, kız 12 sayılır; yani çiftler A+Q, 2+J, 3+10, 4+9, 5+8 ve 6+7'dir, **papaz (13) ise tek başına gider**. Kalan 24 kart bir deste olur ve çift bulmak için kartları tek tek açarsın. Kazanmak için piramitteki 28 kartın hepsini temizle.",
  sections: [
    {
      heading: "Diziliş",
      blocks: [
        {
          type: "p",
          text: "52 kartlık standart bir deste kullanılır. **En üst sıraya bir kart, sonrakine iki, sonra üç** koyarak **en alt sırada yedi** karta kadar in: toplam 28 kart, hepsi açık. Her sıra bir üsttekinin üstüne biner, yani her kart alttaki iki kart tarafından yarı yarıya örtülür. **Kalan 24 kart** kapalı olarak deste olur.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PYRAMID, stock: 24, labels: ["Deste", "Açık deste"] },
          alt: "Bir Piramit Solitaire dağıtımı: tepedeki papazdan en alttaki yedi karta kadar yedi sıra açık kart, örtülü kartlar daha koyu. Altında kapalı bir deste ve boş bir açık deste.",
          caption: "Dağıtım: yedi sırada 28 kart. Başta sadece en alt sıra üstü açıktır (açık renkli); koyu kartlar örtülüdür.",
        },
      ],
    },
    {
      heading: "Kart değerleri ve 13 eden çiftler",
      blocks: [
        {
          type: "table",
          head: ["Kart", "Değer", "Çifti"],
          rows: [
            ["As", "1", "Kız"],
            ["2", "2", "Vale"],
            ["3", "3", "10"],
            ["4", "4", "9"],
            ["5", "5", "8"],
            ["6", "6", "7"],
            ["Papaz", "13", "Tek başına gider"],
          ],
          caption: "Tür önemli değil: her 5, her 8 ile çift olur.",
        },
        {
          type: "tip",
          text: "Kolay bir hatırlama yolu: bir kartın çifti 13 eksi kendi değeridir. Papazın ise hiçbir şeye ihtiyacı yok.",
        },
      ],
    },
    {
      heading: "Hangi kartlar kullanılabilir?",
      blocks: [
        {
          type: "p",
          text: "Piramitteki bir kart, üstünde hiç kart kalmadığında, yani bir alt sıradaki iki kart da kalktığında **üstü açık** (oynanabilir) olur. Başta sadece en alt sıradaki yedi kart açıktır. Kaldırdığın her çift, üstündeki bir ya da iki kartı serbest bırakabilir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 23,
            waste: "2c",
            labels: ["Deste", "Açık deste"],
            ring: ["8d", "5c", "Ah", "Qs", "Jh", "2c"],
            pairs: [
              ["8d", "5c"],
              ["Ah", "Qs"],
              ["Jh", "2c"],
            ],
          },
          alt: "Aynı piramit, yeşil kesikli çizgilerle bağlanmış üç çiftle: sol altta 8 ve 5, sağ altta as ve kız, ve en alt sıradaki kupa vale ile açık destedeki sinek 2.",
          caption: "Hazır üç çift: 8 + 5, as + kız, ve vale ile açık desteye yeni gelen 2.",
        },
      ],
    },
    {
      heading: "Deste ve açık deste",
      blocks: [
        {
          type: "p",
          text: "Yeni bir karta ihtiyacın olduğunda destenin üstündeki kartı çevirip **açık desteye** koy. Açık destenin üstündeki kart her zaman kullanılabilir: piramitteki üstü açık bir kartla çift yap ya da papazsa tek başına kaldır.",
        },
        {
          type: "p",
          text: "Deste bitince açık desteyi ters çevirip yeni bir deste yapabilir ve yeniden üzerinden geçebilirsin. Kaç kez olacağı kurallara bağlıdır: klasik Piramit'te genellikle bir veya iki tura izin verilir. GameLake'te **Kolay** istediğin kadar çevirmene izin verir, **Orta** ve **günün dağıtımı** iki tur daha, **Zor** ise bir tur daha verir.",
        },
      ],
    },
    {
      heading: "Nasıl kazanılır?",
      blocks: [
        {
          type: "p",
          text: "**Piramitteki 28 kartın hepsi gidince** kazanırsın. Destede ya da açık destede kalan kartların önemi yoktur. Turların bittiğinde piramitte hâlâ kart varsa oyun kaybedilmiştir.",
        },
        {
          type: "p",
          text: "Rastgele Piramit dağıtımlarının çoğu hiçbir şekilde kazanılamaz; oyunun zor diye bilinmesinin nedeni bu. GameLake'teki her dağıtım **bir çözücüyle, seviyesinin kurallarına göre denetlenmiştir**, yani doğru hamlelerle hepsi temizlenebilir.",
        },
      ],
    },
    {
      heading: "Adım adım ilk oyun",
      blocks: [
        {
          type: "ol",
          items: [
            "Üstü açık **papazları** kaldır. Sana hiçbir şeye mal olmazlar.",
            "En alt sırada **piramit içindeki çiftlere** bak: en değerli hamleler bunlardır.",
            "Desteden bir kart çevir. Üstü açık bir kartla çift oluyorsa ikisini kaldır; olmuyorsa çevirmeye devam et.",
            "Her çiftten sonra neyi **açtığına** bak: yeni bir kart zaten açık olan başka bir kartla çift olabilir.",
            "Deste bitince, turun kaldıkça açık desteyi çevirip devam et.",
          ],
        },
        {
          type: "p",
          text: "Taktiklere hazır mısın? [Piramit Solitaire taktikleri](/tr/rehberler/piramit-solitaire-taktikleri/) rehberimiz önce hangi çifti kaldıracağını ve nasıl tıkanmayacağını anlatıyor. Ya da şimdi [Piramit Solitaire oyna](/tr/oyunlar/piramit-solitaire/) ve takıldığında **Öğret**'e dokun.",
        },
      ],
    },
  ],
  faq: [
    [
      "Piramit Solitaire'de hangi kartlar 13 eder?",
      "As + kız, 2 + vale, 3 + 10, 4 + 9, 5 + 8 ve 6 + 7. Papaz tek başına 13'tür ve tek başına gider.",
    ],
    [
      "Piramitte kaç kart var?",
      "Yedi sırada 28: tepede bir karttan altta yediye. Diğer 24 kart desteyi oluşturur.",
    ],
    [
      "Bir kart, onu örten kartla çift yapılabilir mi?",
      "Hayır. İki kartın da aynı anda üstü açık olmalı; bir kartın üstü ise ancak alttaki iki kart kalktığında açılır.",
    ],
    [
      "Piramit Solitaire'de deste kaç kez çevrilebilir?",
      "Kurallara bağlı. Klasik oyunlar bir ile üç tur arası izin verir. GameLake'te Kolay sınırsızdır, Orta ve günün dağıtımı iki tur daha, Zor bir tur daha verir.",
    ],
    [
      "Piramit Solitaire'i kazanmak zor mu?",
      "Rastgele dağıtımlarda oyunların çoğu kazanılamaz. GameLake sadece bir çözücünün temizlenebildiğini kanıtladığı oyunları dağıtır, yani hepsi kazanılabilir.",
    ],
  ],
  related: ["pyramid-solitaire-strategy", "how-to-play-solitaire", "how-to-win-solitaire", "how-to-play-freecell"],
};

export default article;
