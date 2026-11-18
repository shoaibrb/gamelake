import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mahjong-solitaire-strategy",
  slug: "mahjong-taktikleri",
  game: "mahjong",
  title: "Mahjong Taktikleri: Tahta Nasıl Temizlenir?",
  seoTitle: "Mahjong Taktikleri: Tahtayı Temizle | GameLake",
  description:
    "Daha çok Mahjong Solitaire tahtası temizle: önce yüksek yığınları ve uzun sıraları aç, üçten doğru ikiyi seç, ikizi kıstırma, karıştırmayı sakla.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bir Mahjong Solitaire tahtasını temizlemek için çiftleri yalnızca neyin eşleştiğine göre değil, **neyi serbest bıraktıklarına** göre seç. Önce **yığınların tepesindeki** ve **uzun sıraların uçlarındaki** taşları al. Aynı türden üç taş serbestse en çok yer açan ikisini al ve **kendi ikizinin üstünde yatan** bir taşı her zaman al. Nelerin gittiğini takip et ve Karıştır'ı gerçekten takıldığın zamana sakla.",
  sections: [
    {
      heading: "Tahtalar neden tıkanır",
      blocks: [
        {
          type: "p",
          text: "Gördüğün ilk çifti eşleştirmek verimli hissettirir, ama çoğu tahta tam da böyle hamlesiz biter. İhtiyacın olan taşların hepsi temizleyemediğin taşların **altında ya da yanında** kaldığında tahta tıkanır. Aldığın her çift ya yeni taşlar açar ya açmaz ve Mahjong Solitaire becerisi büyük ölçüde bunları birbirinden ayırmaktır. (Oyunda yeni misin? [Mahjong nasıl oynanır](/tr/rehberler/mahjong-nasil-oynanir/) ile başla.)",
        },
      ],
    },
    {
      heading: "Taktikler",
      blocks: [
        {
          type: "h3",
          text: "1. Her çiftten önce bütün tahtaya bak",
        },
        {
          type: "p",
          text: "Yalnızca ilkini değil, serbest çiftlerin **hepsini** bulmak için bir saniye ayır. Çoğu zaman üç dört seçenek vardır ve hepsi aynı derecede iyi değildir. Bakmaya harcadığın zaman, tıkanmayarak kolayca geri kazanılır.",
        },
        {
          type: "h3",
          text: "2. Önce yüksek yığınları ve uzun sıraları aç",
        },
        {
          type: "p",
          text: "Uzun bir sıranın ortasındaki taşlar, sıra bir uçtan yenip bitirilene kadar engelli kalır; bir yığının dibindeki taşlar da üstlerindeki her şey gidene kadar bekler. Yani bir yığının tepesindeki ya da uzun bir sıranın ucundaki taş, kısa bir sıranın ucundaki taştan daha çok taşı **tutar**. Önce onları temizle.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 K1 K2 K3 K4 K5 F2", "F4 L9 . . . . ."],
              ["F1 . . . . . .", ". . . . . . ."],
            ],
            pick: ["0,0,1", "6,0,0"],
            warn: ["0,1,0"],
          },
          alt: "İlk taşının üstünde bir çiçek taşı, sağ ucunda bir çiçek olan yedi taşlık uzun bir sıra ve altında üçüncü bir çiçekle başlayan kısa bir sıra. Üstteki çiçek ve uzun sıranın ucundaki çiçek açık yeşil, kısa sıradaki çiçek turuncu halkalı.",
          caption:
            "Üç çiçek serbest. Açık yeşil çift iki taşı serbest bırakır (üstteki çiçeğin altındaki karakter 1 ve sıranın ucundaki bambu 5). Turuncu olan hiçbir şey açmaz; onu dördüncü çiçeğe sakla.",
        },
        {
          type: "h3",
          text: "3. Üçü serbestken doğru ikisini seç",
        },
        {
          type: "p",
          text: "Bir türden üç taş serbestken dördüncüsü hâlâ bir yerde gömülüdür. Kaldırılması en çok yer açan ikisini al ve üçüncüsünü son ikizini beklemeye bırak. **Dördü de** serbestse fark etmez: iki çifti de al.",
        },
        {
          type: "h3",
          text: "4. Bir taşı asla ikizinin üstünde mahsur bırakma",
        },
        {
          type: "p",
          text: "Klasik tuzak budur. Bir taş kendi ikizinin üstünde yatıyorsa alttaki ancak üstteki gidince serbest kalabilir. Onu eşleştirecek başka serbest bir ikiz hâlâ varken üstteki taşı **şimdi** eşleştir. Önce diğer ikisini eşleştirirsen son ikisi asla buluşamaz.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                warn: ["0,0,0", "2,1,0"],
              },
              alt: "İki sıra halinde altı taş; üst sıranın sağında bir bambu 5 başka bir bambu 5'in üstünde yatıyor. Üst sıranın sol ucundaki ve alt sıranın sağ ucundaki diğer iki serbest bambu 5 turuncu halkalı.",
              caption:
                "Tuzak: bu ikisini eşleştir, üstteki bambu 5 tek ikizinin üstünde oturup kalır.",
            },
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                pick: ["2,0,1", "0,0,0"],
              },
              alt: "Aynı taşlar; yığının tepesindeki bambu 5 ve üst sıranın sol ucundaki bambu 5 açık yeşil halkalı.",
              caption:
                "Doğrusu: üstteki bambu 5'i şimdi al. Altındaki, son ikiz için serbest kalır.",
            },
          ],
        },
        {
          type: "h3",
          text: "5. Nelerin gittiğini say",
        },
        {
          type: "p",
          text: "Zor'da her taşın tam dört kopyası vardır. İki karakter 7 gittiğinde, diğer ikisi ikisi de serbest olduğu her an garanti bir çifttir ve onları istediğin zaman alabilirsin. Kalan her taşı serbest olan herhangi bir tür için de aynısı geçerlidir: onları eşleştirmek asla zarar vermez. Kolay ve Orta'da setin yalnızca bir kısmı kullanılır, bu yüzden bir türün yalnızca iki taşı olabilir.",
        },
        {
          type: "h3",
          text: "6. Kenardaki kolay çiftlerde acele etme",
        },
        {
          type: "p",
          text: "Kısa sıraların uçlarındaki iki serbest taş sonra da serbest olacaktır. Hiçbir şey açmıyorlarsa acil değildirler. Onları erken almak onları boşa harcamak bile olabilir, çünkü biri, çıkarmak üzere olduğun bir taşın tek eşi olabilirdi.",
        },
        {
          type: "h3",
          text: "7. Karıştır'ı sakla, Geri al'ı kullan",
        },
        {
          type: "p",
          text: "Serbest çift kalmadığında Karıştır kalan taşları hâlâ temizlenebilecek bir tahtaya karıştırır. GameLake'te 50 puana ve üç yıldızlı sonuca mal olur, bu yüzden karıştırmadan önce **Geri al**'ı dene (40 çifte kadar geri, her biri 10 puan): çoğu zaman birkaç çift önceki farklı tek bir seçim çıkmazdan tamamen kurtarır.",
        },
        {
          type: "h3",
          text: "8. Hız en sona",
        },
        {
          type: "p",
          text: "Birbirinden dört saniye içinde yapılan çiftler, beş kata kadar puan değerinde bir kombo kurar. Ama hızlı ve yanlış bir çift, yavaş ve doğru bir çiftten pahalıya mal olur. Birkaç çift ilerisini planla, sonra onları art arda hızlıca oyna.",
        },
      ],
    },
    {
      heading: "Çift seçme kontrol listesi",
      blocks: [
        {
          type: "ol",
          items: [
            "Bir taş kendi ikizinin üstünde yatıyorsa onu başka bir serbest ikizle al.",
            "Yoksa en çok yeni taş açan çifti al.",
            "Hiçbir şey taş açmıyorsa en çok taşı tutan çifti al (yığın tepeleri, uzun sıra uçları).",
            "Bir türden üç taş serbestse en az yer açanı beklet.",
            "Hiç çift yok mu? Önce birkaç adım geri al; ancak işe yaramazsa karıştır.",
          ],
        },
        {
          type: "p",
          text: "GameLake'in **Öğret**'i de böyle seçer: Hops en çok taş açan çifti yakar ve nedenini açıklar, altta mahsur kalmış bir ikiz için seni uyarır ve seçiminin tahtayı asla kilitlemediğinden emin olmak için hızlı bir arama yapar. Bir adım ilerisini düşünmeyi ödüllendiren başka bulmacalar için [Su Sıralama taktikleri](/tr/rehberler/su-siralama-taktikleri/) ve [Mayın Tarlası nasıl kazanılır](/tr/rehberler/mayin-tarlasi-nasil-kazanilir/) rehberlerine bak.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mahjong Solitaire için en iyi strateji nedir?",
      "Çiftleri neyi serbest bıraktıklarına göre seç: önce yığınların tepesindeki ve uzun sıraların uçlarındaki taşlar. Kendi ikizinin üstünde yatan bir taşı her şeyden önce al ve bir türden üç taş serbestken en az yer açanı beklet.",
    ],
    [
      "Mahjong'da önce hangi taşlar kaldırılmalı?",
      "En yüksek yığınların tepesindeki ve en uzun sıraların uçlarındaki taşlar, çünkü en çok başka taşı onlar engeller.",
    ],
    [
      "Eşleşen üç taş serbestken ne yapılır?",
      "En çok taş açan ikisini al ve üçüncüsünü dördüncü taş için tut. Üçünden biri dördüncünün üstünde yatıyorsa aldığın ikisinden biri o olmalıdır.",
    ],
    [
      "Mahjong'da karıştırmak kötü mü?",
      "Son çaredir. Karıştırmak seni yeniden hareket ettirir, ama GameLake'te 50 puana ve üç yıldızlı sonuca mal olur, bu yüzden önce Geri al'ı dene.",
    ],
    [
      "Her Mahjong Solitaire tahtası temizlenebilir mi?",
      "Rastgele tahtalar bazen temizlenemez. GameLake'teki her tahta bir oyunu geriye doğru oynayarak kurulur, yani her zaman temizlenebilir ve karıştırmak bunu korur.",
    ],
  ],
  related: [
    "how-to-play-mahjong-solitaire",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
