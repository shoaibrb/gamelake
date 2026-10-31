import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-2048",
  slug: "2048-nasil-kazanilir",
  game: "2048",
  title: "2048 Nasıl Kazanılır? Köşe Stratejisi",
  seoTitle: "2048 Nasıl Kazanılır? Köşe Stratejisi | GameLake",
  description:
    "2048'i köşe stratejisiyle kazan: en büyük taşını bir köşeye park et, kenar boyunca yılan zinciri kur, onu bozan hamleden kaçın ve hızla toparlan.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "2048'i kazanmak için en büyük taşını **tek bir köşede** tut ve kenar boyunca ondan uzaklaşan, giderek küçülen taşlardan bir zincir kur. Çoğunlukla o köşeye doğru iten **iki yöne** kaydır, üçüncüsünü yalnızca zorunda kaldığında kullan ve dördüncüsünden kaçın, çünkü büyük taşını dışarı sürükler. Kaymasın diye kenar sırasını dolu tut.",
  sections: [
    {
      heading: "Köşe stratejisi neden işe yarar",
      blocks: [
        {
          type: "p",
          text: "Her hamle tahtaya yeni bir 2 ya da 4 ekler ve yalnızca eşit taşlar birleşebilir. Sorun büyük taşlardır: eşleşmeleri uzun sürer ve beklerken yer kaplarlar. Ortada dururlarsa tahtayı, yeni taşların sıkıştığı küçük ceplere bölerler.",
        },
        {
          type: "p",
          text: "En büyük taşı bir köşeye koy, yalnızca iki komşuya değer. Sıradaki en büyük taşları yanına sırayla diz; yaptığın her birleşme zinciri besler: yeni bir 64 dizinin sonundaki 64 ile birleşir, o 128 yanındaki 128 ile birleşir ve böyle her şey köşeye yuvarlanana kadar devam eder. Tahtanın geri kalanı küçük taşlar için açık kalır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 0, 0, 0],
              [2, 0, 0, 2],
              [4, 8, 16, 32],
              [512, 256, 128, 64],
            ],
            chain: [
              "1,0",
              "2,0",
              "2,1",
              "2,2",
              "2,3",
              "3,3",
              "3,2",
              "3,1",
              "3,0",
            ],
            good: ["3,0"],
          },
          alt: "4'e 4'lük bir tahta. Alt sıra soldan sağa 512, 256, 128, 64. Üstündeki sıra 4, 8, 16, 32. 4'ün üstünde bir 2 var. Bir çizgi 2'den aşağı 4'e iniyor, sağa 32'ye kadar gidiyor, aşağı 64'e iniyor ve alt sıra boyunca sola, sol alt köşedeki halkalı 512'ye gidiyor.",
          caption:
            "Sağlıklı bir tahta: 512 köşede duruyor ve taşlar ondan yılan gibi uzaklaşıyor; her biri bir öncekinin yarısı.",
        },
      ],
    },
    {
      heading: "1. adım: Bir köşe ve iki yön seç",
      blocks: [
        {
          type: "p",
          text: "Her köşe olur; yeter ki seçtiğine bütün oyun boyunca bağlı kal. Bu rehber **sol alt** köşeyi kullanıyor, yani iki ana kaydırman **aşağı** ve **sola**. Artık her yönün bir görevi var:",
        },
        {
          type: "table",
          head: ["Kaydırma", "Ne zaman kullanılır (sol alt köşe)"],
          rows: [
            ["Aşağı", "Ana hamle. Alt sırayı sıkı tutar."],
            ["Sola", "Ana hamle. Alt sırayı köşeye doğru iter."],
            [
              "Sağa",
              "Yalnızca aşağı ve sola hiçbir şeyi kıpırdatmadığında ve yalnızca alt sıra doluysa.",
            ],
            ["Yukarı", "Son çare. Bütün alt sırayı kenardan kaldırır."],
          ],
        },
        {
          type: "p",
          text: "Çoğu zaman aşağı ile sola arasında gidip gel. İkisi de hiçbir şeyi kıpırdatmadığında sağa ihtiyacın olur. Alt sıra **dolu ve eşit komşusu yoksa** sağa güvenlidir, çünkü birleşecek bir şeyi olmayan dolu bir sıra yana kayamaz. Alt sırada bir boşluk varsa sağa, büyük taşını köşeden dışarı sürükler.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [0, 0, 0, 2],
                  [0, 4, 8, 2],
                  [512, 256, 128, 64],
                ],
                swipe: "right",
                after: true,
                good: ["3,0"],
              },
              alt: "Alt sıra doluyken sağa kaydırdıktan sonra alt sıra hâlâ 512, 256, 128, 64. Yalnızca üstteki küçük taşlar sağa kaymış.",
              caption:
                "Dolu alt sıra: sağa kaydırmak yalnızca küçük taşları oynatır. 512 yerinde kalır.",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 2],
                  [0, 0, 4, 8],
                  [2, 4, 16, 32],
                  [0, 0, 512, 256],
                ],
                swipe: "right",
                after: true,
                bad: ["3,2"],
              },
              alt: "Alt sırada iki boşluk varken sağa kaydırdıktan sonra 512 ve 256 sağa kaymış ve sol alt köşe boş kalmış.",
              caption:
                "Alt sırada boşluklar: aynı kaydırma 512'yi köşesinden çeker.",
            },
          ],
        },
      ],
    },
    {
      heading: "2. adım: Yılan zincirini kur",
      blocks: [
        {
          type: "p",
          text: "Alt sırayı köşeden itibaren azalan sırayla doldur: en büyüğü, sonra onun yarısı, sonra yine yarısı. Alt sıra dolunca üstteki sırada devam et, ama zincir yılan gibi geri kıvrılsın diye **yönü tersine çevir**: üstteki sıra alttaki en küçük taşın üstünden başlar ve köşenin tarafına doğru geri giderken küçülür.",
        },
        {
          type: "p",
          text: "Birleşmeleri çağlayan gibi akıtan bu zikzaktır. Zincirin sonuna uyan bir taş yap, bütün dizi her kaydırmada bir adım olmak üzere köşeye çökebilir:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 64],
                  [512, 256, 128, 64],
                ],
                swipe: "down",
                good: ["2,3", "3,3"],
              },
              alt: "Alt sıra 512, 256, 128, 64 ve sonuncusunun hemen üstünde ikinci bir 64 var. İki 64 de halkalı.",
              caption: "İki 64 zincirin sonunda buluşuyor. Aşağı kaydır...",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 0],
                  [1024, 0, 0, 0],
                ],
                good: ["3,0"],
              },
              alt: "Alt sırada artık köşede tek bir 1024 var.",
              caption:
                "...sonra sola, sola, sola: 128, 256 ve 512 sırayla birleşip bir 1024 olur (yeni taşlar gösterilmedi).",
            },
          ],
        },
        {
          type: "tip",
          text: "Her kaydırmadan önce köşeye değil, zincirinin **sonuna** bak. Sondaki taş, sıradaki besleyeceğin taştır. Onun ikizini yakında, üstteki sırada yapmaya çalış.",
        },
      ],
    },
    {
      heading: "3. adım: Kaçınılacak hamleler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dördüncü yön.** Sol alt köşede yukarı, bütün alt sırayı kaldırır ve boş köşeye yeni bir taş düşebilir. Onu yalnızca kalan tek hamle buysa kullan.",
            "**Alt sırada boşluk varken sağa kaydırmak.** Büyük taşı uzaklaştırır (yukarıdaki çizime bak). Yapabiliyorsan önce boşluğu bir aşağı kaydırmasıyla doldur.",
            "**Ortada birleşme peşine düşmek.** Zinciri beslemeyen bir birleşme çoğu zaman taşları dağıtır ve ihtiyacın olan alanı doldurur.",
            "**Küçük bir taşın zincirin içinde oturmasına izin vermek.** 256 ile 128 arasına sıkışmış bir 2, sen onu temizleyene kadar çağlayanı tıkar.",
            "**Otomatik pilotta kaydırmak.** Aşağı-sola-aşağı-sola diye basıp durmak bir süre işe yarar, sonra tahtayı çöple doldurur. Tahta yarı dolunca yavaşla.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 2, 0, 0],
              [4, 0, 2, 0],
              [8, 16, 4, 32],
              [512, 256, 2, 128],
            ],
            good: ["3,0"],
            bad: ["3,2"],
          },
          alt: "Alt sıra 512, 256, 2, 128. Zincirin içinde durduğu için 2 turuncu halkalı.",
          caption:
            "Sıkışmış bir 2 zinciri bozar. Onu hızla büyüt (2'den 4'e, 8'e...), yoksa arkasındaki her birleşmeyi engeller.",
        },
      ],
    },
    {
      heading: "4. adım: İşler ters gidince toparlanmak",
      blocks: [
        {
          type: "p",
          text: "İyi oyuncular bile kötü bir kaydırmaya zorlanır. Önemli olan sonraki hamledir:",
        },
        {
          type: "ol",
          items: [
            "**Büyük taş köşeden mi çıktı?** Oraya yeni bir taş inmeden hemen köşeye doğru geri kaydır. Çoğu zaman doğrudan yerine kayar.",
            "**Köşene küçük bir taş mı indi?** Panik yapma. O taşı yanındaki taşlardan büyüterek komşusuyla eşleştir ya da büyük taş oraya kaydıysa köşeni yandakine değiştir. Köşeyi bir kez değiştirmek sorun değil; ileri geri değiştirmek sorun.",
            "**Zincir sıkışmış bir taşla mı bozuldu?** O taşın ikizini üstteki sırada yap ve aşağı birleştir. Zinciri soruna en yakın uçtan onar.",
            "**Tahta neredeyse dolu mu?** İki ana yönünden biri olmasa bile en çok taşı birleştiren hamleyi ara. Kaybetmek üzereyken yer, düzenden önemlidir.",
          ],
        },
        {
          type: "p",
          text: "GameLake'in **Kolay** ve **Orta** modlarında **Geri al** son hamleni geri alır. Büyük taşını dışarı çeken bir kaydırmadan geri dönmek için kullan. Zor ve Günlük'te geri alma yoktur, bu yüzden yavaş oynamayı ödüllendirirler.",
        },
      ],
    },
    {
      heading: "2048'e ulaşmak ne kadar sürer?",
      blocks: [
        {
          type: "p",
          text: "Her hamle yalnızca bir 2 ya da 4 ekler (yaklaşık on seferde bir 4), yani tahtadaki taşların toplamı her hamlede kabaca 2,2 artar. Bir 2048 taşına sahip olmak için tahtada en az 2.048 olmalıdır, bu da **yaklaşık 900 ila 1.000 hamle** demektir. Sabrın ve istikrarlı bir düzenin zekice kaydırmalardan üstün olmasının nedeni budur.",
        },
        {
          type: "p",
          text: "Her birleşme yeni taşın değeri kadar puan getirir, yani 2'lerden bir 2048 taşı kurmak tek başına yaklaşık 20.000 puan eder. Puanın 20.000'e yakınsa hedefe yakınsın.",
        },
      ],
    },
    {
      heading: "GameLake'te pratik yapmak",
      blocks: [
        {
          type: "table",
          head: ["Mod", "Tahta", "Geri al"],
          rows: [
            ["Kolay", "5×5", "Evet, son hamlen"],
            ["Orta", "4×4", "Evet, son hamlen"],
            ["Zor", "4×4", "Hayır"],
            ["Günlük", "4×4, herkese aynı yeni taşlar", "Hayır"],
          ],
        },
        {
          type: "p",
          text: "Kolay'la başla: 5×5'lik tahtada dokuz kare fazladır, böylece ezilmeden köşeyi ve zinciri çalışabilirsin. Orada 2048'e ulaşınca Orta'ya geç. 2048'i yaptığında **Devam et**'e basıp tam olarak aynı yöntemle 4096'ya yüklenebilirsin. Özgün oyunun bej taşlarını mı tercih edersin? **Klasik görünüm**'ü aç.",
        },
        {
          type: "p",
          text: "Oyunda yeni misin? [2048 nasıl oynanır](/tr/rehberler/2048-nasil-oynanir/) ile başla.",
        },
      ],
    },
  ],
  faq: [
    [
      "2048 için en iyi strateji nedir?",
      "En büyük taşını tek bir köşede tut, sıradaki en büyük taşları kenar boyunca yılan gibi azalan sırayla diz ve çoğunlukla o köşeye doğru iten iki yöne kaydır.",
    ],
    [
      "2048'de en iyi köşe hangisi?",
      "Hiçbiri diğerlerinden iyi değil. Önemli olan birini seçip ona bağlı kalmak; böylece hangi iki yönün güvenli olduğunu her zaman bilirsin.",
    ],
    [
      "2048'de hangi yöne asla kaydırmamalı?",
      "Büyük taşını kenarından uzaklaştıran yöne. Sol alt köşede bu yukarıdır. Onu yalnızca başka hiçbir hamle mümkün değilken kullan.",
    ],
    [
      "2048 her zaman kazanılır mı?",
      "Hayır. Yeni taşlar rastgele yerlerde çıkar, bu yüzden iyi oynasan bile oyun ters gidebilir. Yine de köşe stratejisi rastgele kaydırmaktan çok daha sık kazandırır.",
    ],
    [
      "2048'e ulaşmak kaç hamle sürer?",
      "Yaklaşık 900 ila 1.000. Her hamle yalnızca bir 2 ya da 4 ekler ve tahtadaki taşların toplamı en az 2.048 olmalıdır.",
    ],
    [
      "2048'den sonra oynamaya devam edilebilir mi?",
      "Evet. GameLake'te 2048 taşı çıktıktan sonra Devam et'e bas ve aynı köşe ve zincirle 4096'yı hedefle.",
    ],
  ],
  related: ["how-to-play-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
