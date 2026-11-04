import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mahjong-solitaire",
  slug: "mahjong-nasil-oynanir",
  game: "mahjong",
  title: "Mahjong Nasıl Oynanır? Mahjong Solitaire Kuralları",
  seoTitle: "Mahjong Nasıl Oynanır? Kurallar ve Taşlar | GameLake",
  description:
    "Mahjong Solitaire kuralları: tahta temizlenene kadar serbest taş çiftlerini eşleştir. Bir taşı serbest yapan ne, hangi taşlar eşleşir ve Mahjong'dan farkı.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mahjong Solitaire tek kişilik bir eşleştirme oyunudur: üst üste dizilmiş taşları **aynı taşlardan oluşan çiftleri** kaldırarak temizlersin. Yalnızca **serbest** bir taşı alabilirsin; yani **üstünde hiçbir şey olmayan** ve **sol ya da sağ yanı açık** bir taşı. Her çiçek her çiçekle, her mevsim her mevsimle eşleşir. Mahjong taşlarını kullanır, ama dört kişilik Mahjong'un kurallarıyla hiçbir ilgisi yoktur.",
  sections: [
    {
      heading: "Mahjong Solitaire, Mahjong değildir",
      blocks: [
        {
          type: "p",
          text: "Adlar çok karışıklığa yol açar. **Mahjong**, 19. yüzyılda Çin'de şekillenen dört kişilik bir oyundur: biraz okey ya da remi gibi, kazanan bir el kurmak için taş çeker ve atarsın. **Mahjong Solitaire** ise yalnızca taşları ödünç alır. Tek başına oynarsın, el yoktur ve bütün oyun çift bulmaktır.",
        },
        {
          type: "p",
          text: "Ayrıca çok daha gençtir. İlk sürüm, Brodie Lockard'ın 1981'de PLATO sistemi için yazdığı Mah-Jongg adlı bir bilgisayar oyunuydu ve 1986'da Activision'ın yayımladığı Shanghai adıyla ünlendi. Bugün çoğu zaman sadece Mahjong denir; GameLake'in sürümünün Mahjong Solitaire adını taşımasının nedeni budur.",
        },
      ],
    },
    {
      heading: "Kurallar",
      blocks: [
        {
          type: "ol",
          items: [
            "Taşlar birkaç katmanlı bir düzende üst üste dizili başlar.",
            "İkisi de **serbest** olan **eşleşen iki taş** seç. Tahtadan kalkarlar.",
            "Tahta boşalana kadar çiftleri eşleştirmeye devam et. Bu bir galibiyettir.",
            "Serbest çift kalmazsa takılmışsındır. En katı sürümlerde oyun biter; GameLake dahil pek çoğu kalan taşları **Karıştır**manıza izin verir.",
          ],
        },
        {
          type: "p",
          text: "Süre sınırı ve uyman gereken bir sıra yoktur, yani öğrenmen gereken tek gerçek kural bir taşı serbest yapan şeydir.",
        },
      ],
    },
    {
      heading: "Bir taşı serbest yapan ne?",
      blocks: [
        {
          type: "p",
          text: "Bir taş, şunların ikisi de doğru olduğunda serbesttir:",
        },
        {
          type: "ul",
          items: [
            "**Üstünde hiçbir şey yok**, kısmen bile.",
            "**Sol ya da sağ yanı açık**: bu iki yandan en az birinde ona değen bir taş yok. Resimde üstünde ve altında duran taşlar sayılmaz.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 P2 K3 L4 P5", "F3 L6 G1 K7 F1"],
              [". . S1 . .", ". . . . ."],
            ],
            pick: ["0,1,0", "4,1,0"],
          },
          alt: "Beşer taşlık iki sıra ve üst sıranın ortasına yatmış bir taş, bir ilkbahar mevsim taşı. Her sıranın uçlarındaki taşlar ve üstteki taş parlak; ortadaki taşlar soluk. Alt sıranın uçlarındaki iki çiçek taşı açık yeşil halkalı.",
          caption:
            "Parlak taşlar serbest: sıra uçları ve üstteki taş. Alt sıranın uçlarındaki iki çiçek, farklı çiçekler olsalar da bir çift oluşturur.",
        },
        {
          type: "p",
          text: "Resimde üst sıranın ortasındaki koi 3 iki kez engellenmiş: üstünde bir taş yatıyor ve iki yanı da kapalı. Yanındaki taşlar, örneğin nilüfer yaprağı 2, yalnızca komşuları tarafından engelleniyor: sıranın ucundaki nilüfer çiçeği 1'i al, nilüfer yaprağı 2 serbest kalır.",
        },
        {
          type: "tip",
          text: "GameLake'in Kolay seviyesinde engellenmiş taşlar tıpkı bunun gibi soluk gösterilir, böylece neyin oynanabildiğini bir bakışta görürsün. Orta ve Zor bunu sana bırakır.",
        },
      ],
    },
    {
      heading: "Hangi taşlar eşleşir?",
      blocks: [
        {
          type: "p",
          text: "Taşların çoğu yalnızca **tıpatıp ikiziyle** eşleşir: aynı resim, aynı sayı. İstisnalar bonus taşlardır: **dört çiçeğin hepsi birbiriyle**, **dört mevsim** de birbiriyle eşleşir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              [
                "L1 L2 L3 L4 L5 L6 L7 L8 L9",
                "P1 P2 P3 P4 P5 P6 P7 P8 P9",
                "K1 K2 K3 K4 K5 K6 K7 K8 K9",
                "WN WE WS WW G1 G2 G3 . .",
                "F1 F2 F3 F4 S1 S2 S3 S4 .",
              ],
            ],
            dim: false,
          },
          alt: "GameLake'in her tür mahjong taşı: nilüfer çiçeği 1'den 9'a, nilüfer yaprağı 1'den 9'a, koi 1'den 9'a, dört rüzgâr, üç mücevher (kırmızı dut, yeşil yaprak, beyaz inci), dört çiçek ve dört mevsim.",
          caption:
            "GameLake'in taşları: dokuzar taşlık üç takım (nilüfer çiçeği, nilüfer yaprağı, koi), dört rüzgâr, üç mücevher, dört çiçek ve dört mevsim.",
        },
        {
          type: "table",
          head: ["Grup", "Klasik set", "GameLake", "Eşleşir"],
          rows: [
            [
              "Takımlar",
              "Daireler, bambular, karakterler, 1–9",
              "Nilüfer çiçeği, nilüfer yaprağı, koi, 1–9",
              "Aynı takım ve sayı",
            ],
            [
              "Rüzgârlar",
              "Doğu, Güney, Batı, Kuzey",
              "Dört rüzgâr",
              "Aynı rüzgâr",
            ],
            ["Ejderhalar", "Kırmızı, yeşil, beyaz", "Üç mücevher", "Aynı mücevher"],
            ["Çiçekler", "Dört çiçek", "Dört çiçek", "Herhangi bir çiçek"],
            ["Mevsimler", "Dört mevsim", "Dört mevsim", "Herhangi bir mevsim"],
          ],
          caption:
            "Tam bir set 144 taştır: her takım, rüzgâr ve ejderha taşından dörder tane, artı her çiçek ve mevsimden birer tane.",
        },
      ],
    },
    {
      heading: "Düzenler ve seviyeler",
      blocks: [
        {
          type: "p",
          text: "Klasik düzen **kaplumbağadır**: 144 taşın hepsi birkaç katman yüksekliğinde geniş bir şekilde. GameLake bir telefon ekranına sığan daha yüksek ve daha dar piramitler kullanır:",
        },
        {
          type: "table",
          head: ["Seviye", "Taş", "Katman", "Yardım"],
          rows: [
            ["Kolay", "72", "2", "Engellenmiş taşlar soluk"],
            ["Orta (ve Günlük)", "108", "3", "Soluklaştırma yok"],
            ["Zor", "144", "3", "Soluklaştırma yok"],
          ],
        },
        {
          type: "p",
          text: "Zor tam seti kullanır, yani her taşın tam üç ikizi vardır. Kolay ve Orta setin bir kısmını kullanır, bu yüzden bazı taşlar yalnızca iki kez çıkar. GameLake'teki her tahta bir oyunu geriye doğru oynayarak kurulur, yani her zaman temizlenebilir.",
        },
      ],
    },
    {
      heading: "İlk tahtan",
      blocks: [
        {
          type: "p",
          text: "Soluklaştırmanın neyin serbest olduğunu gösterdiği Kolay'la başla. Her çiftten önce gördüğün ilk eşleşmeyi kapmak yerine serbest taşların **hepsine** bak ve bir yığının tepesinde ya da uzun bir sıranın ucunda duran taşları tercih et: onları almak en çok yeni taşı açar. Aynı anda üç ya da dört eşleşen taş serbestse dur ve en çok yer açan ikisini seç.",
        },
        {
          type: "p",
          text: "Tahta tıkanmış görünüyorsa en üst katmana ve her sıranın uçlarına yeniden bak. Bir çift çoğu zaman göz önünde saklanıyordur; gerçekten hiç yoksa oyun sana söyler.",
        },
      ],
    },
    {
      heading: "Karıştır, Geri al, Öğret ve puanlama",
      blocks: [
        {
          type: "ul",
          items: [
            "**Karıştır**, kalan taşları hâlâ bitirilebilecek yeni bir düzene karıştırır. Çift kalmadığında kullan; 50 puana ve üç yıldızlı sonuca mal olur.",
            "**Geri al** son çiftini (art arda 40'a kadar) 10 puan karşılığında geri alır.",
            "**Öğret**'te Hops, tahtayı kilitlemeyeceğini hızlı bir aramayla kontrol ettikten sonra bir çifti yakar ve neden iyi olduğunu açıklar.",
            "**Kombolar:** her çift 10 puan eder ve birbirinden dört saniye içinde yapılan çiftler bunu beş katına kadar çarpar.",
          ],
        },
        {
          type: "p",
          text: "Tahtaları daha hızlı ve karıştırmadan temizlemeye hazır mısın? [Mahjong taktikleri](/tr/rehberler/mahjong-taktikleri/) rehberini oku. Eşleştirme bulmacalarını seviyor musun? [Su Sıralama taktikleri](/tr/rehberler/su-siralama-taktikleri/) ve [Mayın Tarlası nasıl kazanılır](/tr/rehberler/mayin-tarlasi-nasil-kazanilir/) iyi sonraki duraklar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mahjong Solitaire'in kuralları nelerdir?",
      "Aynı serbest taşlardan oluşan çiftleri eşleştirerek bütün taşları kaldır. Bir taş, üstünde hiçbir şey olmadığında ve sol ya da sağ yanı açık olduğunda serbesttir. Çiçekler her çiçekle, mevsimler her mevsimle eşleşir.",
    ],
    [
      "Mahjong Solitaire ile Mahjong aynı mı?",
      "Hayır. Mahjong, bir el kurmak için taş çekilip atılan dört kişilik bir oyundur. Mahjong Solitaire ise yalnızca aynı taşları kullanan tek kişilik bir eşleştirme bulmacasıdır.",
    ],
    [
      "Mahjong'da neden bir taşı seçemiyorum?",
      "Serbest değil. Ya üstünde başka bir taş yatıyor ya da hem sol hem sağ yanına değen taşlar var. Önce onlardan birini temizle.",
    ],
    [
      "Çiçek ve mevsim taşları tıpatıp eşleşmek zorunda mı?",
      "Hayır. Her çiçek başka herhangi bir çiçekle, her mevsim başka herhangi bir mevsimle eşleşir.",
    ],
    [
      "Her Mahjong Solitaire oyunu kazanılabilir mi?",
      "Rastgele dağıtımlarla değil: bazı tahtalar temizlenemez. GameLake'teki her tahta temizlenebilecek şekilde kurulur ve Karıştır bunu korur.",
    ],
  ],
  related: [
    "mahjong-solitaire-strategy",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
