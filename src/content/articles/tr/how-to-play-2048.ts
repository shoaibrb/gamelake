import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-2048",
  slug: "2048-nasil-oynanir",
  game: "2048",
  title: "2048 Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "2048 Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Sade bir dille 2048 kuralları: taşlar nasıl kayar ve birleşir, puan nasıl hesaplanır, oyun ne zaman biter ve ilk galibiyetin için basit bir plan.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "2048, numaralı taşlardan oluşan 4×4'lük bir tabloda oynanır. Parmağını kaydır (ya da bir ok tuşuna bas), **her taş** o yönde gidebildiği kadar **kayar**; çarpışan **aynı sayılı** iki taş, toplamları değerinde tek bir taşa dönüşür. Her hamleden sonra yeni bir 2 ya da 4 çıkar. Kazanmak için bir **2048 taşı** yap; tahta dolup hiçbir şey birleşemediğinde oyun biter.",
  sections: [
    {
      heading: "Adım adım 2048 kuralları",
      blocks: [
        {
          type: "ol",
          items: [
            "**Tahta**, 4×4'lük bir tabloda her biri 2 ya da 4 olan iki taşla başlar.",
            "Yukarı, aşağı, sola ya da sağa **kaydır**. Tahtadaki her taş, kenara ya da başka bir taşa çarpana kadar o yönde kayar.",
            "**Birleştir:** aynı sayılı iki taş çarpıştığında değeri iki katına çıkan tek bir taş olur. 2 ile 2, 4 eder; 4 ile 4, 8 eder ve böyle 2048'e kadar.",
            "Tahtayı değiştiren her hamleden sonra rastgele boş bir kareye **yeni bir taş** (bir 2, arada bir de 4) çıkar. Hiçbir şeyi oynatmayan kaydırma sayılmaz.",
            "Bir 2048 taşı yaptığında **kazanırsın**. Daha büyük bir taş ve daha yüksek puan için devam edebilirsin.",
            "Her kare dolu olduğunda ve komşu iki taş eşleşmediğinde, yani hiçbir kaydırma bir şeyi değiştiremediğinde **kaybedersin**.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 0, 0, 2],
              [0, 0, 0, 0],
              [0, 4, 0, 0],
              [0, 0, 0, 4],
            ],
            good: ["0,0", "0,3"],
          },
          alt: "Üst köşelerinin her birinde bir 2, daha aşağıda iki 4 olan 4'e 4'lük bir tahta. İki 2 halkalı.",
          caption:
            "Burada sola ya da sağa kaydırırsan iki 2 birbirine kayar ve bir 4'te birleşir.",
        },
      ],
    },
    {
      heading: "Taşlar nasıl kayar ve birleşir",
      blocks: [
        {
          type: "p",
          text: "Yeni başlayanların çoğu temel fikri hemen kavrar. İnsanları şaşırtan bu üç ayrıntıdır:",
        },
        {
          type: "ul",
          items: [
            "**Bir taş her hamlede yalnızca bir kez birleşir.** Yan yana dört 2, bir 8 değil iki 4 olur. Yeni iki 4 bir sonraki kaydırmada birleşebilir.",
            "**Kaydırdığın duvara en yakın taşlar önce birleşir.** Sola kaydırılan üç 8'lik bir sırada soldaki iki 8 birleşir, üçüncüsü yanlarına kayar.",
            "**Birleşmiş bir taş,** eşit bir taşın yanına inse bile **aynı hamlede yeniden birleşmez**. Sola kaydırılan 2, 2, 4, 8 değil 4, 4 olur.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [2, 2, 2, 2],
                  [4, 0, 4, 8],
                  [2, 2, 4, 0],
                  [0, 8, 8, 8],
                ],
                swipe: "left",
              },
              alt: "Kaydırmadan önce. Birinci sıra: 2, 2, 2, 2. İkinci sıra: 4, boş, 4, 8. Üçüncü sıra: 2, 2, 4, boş. Dördüncü sıra: boş, 8, 8, 8.",
              caption: "Sola kaydırmadan önce dört sıra...",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [4, 4, 0, 0],
                  [8, 8, 0, 0],
                  [4, 4, 0, 0],
                  [16, 8, 0, 0],
                ],
              },
              alt: "Kaydırmadan sonra. Birinci sıra: 4, 4. İkinci sıra: 8, 8. Üçüncü sıra: 4, 4. Dördüncü sıra: 16, 8.",
              caption:
                "...ve sonrası (yeni taş çıkmadan önce). Her taş en fazla bir kez birleşti.",
            },
          ],
        },
      ],
    },
    {
      heading: "Puan nasıl hesaplanır",
      blocks: [
        {
          type: "p",
          text: "Her birleşme, yeni taşın değerini puanına ekler. İki 2'yi birleştirmek 4, iki 64'ü birleştirmek 128, son 1024 çifti de 2048 puan getirir. Birleşmeden kaymak puan getirmez. Her büyük taş birçok küçük birleşmeden kurulduğu için, 2'lerden yapılmış bir 2048 taşı yol boyunca sana yaklaşık 20.000 puan kazandırmış olur.",
        },
        {
          type: "p",
          text: "GameLake her mod için **en iyi puanını** saklar, böylece gelişip gelişmediğini görebilirsin.",
        },
      ],
    },
    {
      heading: "Oyun ne zaman biter?",
      blocks: [
        {
          type: "p",
          text: "Tahtanın dolması oyunun bittiği anlamına gelmez. Birbirine değen (yan yana ya da üst üste) iki taş aynı sayıya sahip olduğu sürece bir kaydırma onları birleştirip bir kare açabilir. Oyun ancak tahta dolu **ve** hiçbir komşu eşleşmiyorsa biter.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 4, 2, 4],
              [4, 2, 4, 2],
              [2, 4, 2, 4],
              [4, 2, 4, 2],
            ],
          },
          alt: "2'lerin ve 4'lerin dama tahtası gibi sırayla dizildiği dolu bir tahta; birbirine değen hiçbir iki taş eşit değil.",
          caption:
            "Oyun bitti: her kare dolu ve birbirine değen hiçbir iki taş eşleşmiyor, yani hiçbir şey hareket edemez.",
        },
      ],
    },
    {
      heading: "İlk galibiyetin için basit bir plan",
      blocks: [
        {
          type: "p",
          text: "Rastgele kaydırmak genellikle en büyük taşın 128 ya da 256 olmasıyla biter. Bu başlangıç planı çoğu kişiyi çok daha ileriye götürür:",
        },
        {
          type: "ol",
          items: [
            "**Bir köşe seç** (diyelim sol alt) ve bütün oyun boyunca en büyük taşını orada tutmaya çalış.",
            "**Çoğunlukla iki yöne kaydır**; o köşe için aşağı ve sola. Takıldığında sağı, yalnızca başka hiçbir şey kıpırdamadığında yukarıyı kullan.",
            "Büyük taşların yerinden kaymasın diye **alt sırayı dolu tut**.",
            "Sonunda tek bir birleşme bir birleşme zinciri başlatabilsin diye **taşları köşeden itibaren sıraya diz**: 256, 128, 64, 32...",
          ],
        },
        {
          type: "p",
          text: "Köşe stratejisi özetle bu. Tam rehberimiz [2048 nasıl kazanılır](/tr/rehberler/2048-nasil-kazanilir/), yılan zincirini, kaçınılacak hamleleri ve büyük taşın yerinden çıktığında nasıl toparlanacağını gösteriyor.",
        },
      ],
    },
    {
      heading: "Yeni başlayanların sık yaptığı hatalar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Gördüğün her şeyi birleştirmek.** Tahtanın ortasındaki bir birleşme iyi hissettirir ama çoğu zaman taşlarını dağıtır. Köşene yardım edip etmediğini sor.",
            "**Dört yönü de eşit kullanmak.** Bu, en büyük taşını tahtada gezdirir ve yeni taşlar onun arkasında sıkışıp kalır.",
            "**Yeni taşların boşlukları doldurduğunu unutmak.** Her kaydırma bir taş ekler, yani büyük taşının yanında boşluk açan bir hamle oraya bir 2'nin inmesine davetiye çıkarır.",
            "**Acele etmek.** Tahta sakin görünebilir, sonra birkaç kaydırmada dolar. Karelerin yarısından fazlası dolunca yavaşla.",
          ],
        },
      ],
    },
    {
      heading: "GameLake'te 2048 oynamak",
      blocks: [
        {
          type: "table",
          head: ["Mod", "Tahta", "Geri al"],
          rows: [
            ["Kolay", "5×5", "Evet, son hamlen"],
            ["Orta", "4×4 (klasik boyut)", "Evet, son hamlen"],
            ["Zor", "4×4", "Hayır"],
            ["Günlük", "4×4", "Hayır"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Kontroller:** telefonda ya da tablette kaydır; bilgisayarda ok tuşlarını ya da W, A, S, D'yi kullan.",
            "**Günlük:** herkes aynı yerlerde aynı yeni taşları alır, yani günlük puanlar adil bir yarıştır. Gece yarısı değişir.",
            "**Devam et:** 2048'i yaptıktan sonra 4096 için sürdür ya da yeni bir oyun başlat.",
            "**Klasik görünüm:** özgün web oyununun bej taşlarına geçer.",
          ],
        },
      ],
    },
    {
      heading: "2048 nereden geldi",
      blocks: [
        {
          type: "p",
          text: "2048, İtalyan web geliştiricisi **Gabriele Cirulli** tarafından yazıldı ve **Mart 2014**'te web'de ücretsiz yayımlandı. Daha önceki kayan sayı bulmacalarının bir çeşitlemesiydi ve kodu açık kaynak olduğu için pek çok başka sürüm onu izledi. 4×4'lük tablo, 2'ler ve 4'ler ve 2048 hedefi hep o özgün sürümden gelir.",
        },
      ],
    },
  ],
  faq: [
    [
      "2048'in amacı nedir?",
      "Eşleşen taşları kaydırıp birleştirerek 2048 değerinde bir taş yapmak. Daha yüksek puan için sonra da oynamaya devam edebilirsin.",
    ],
    [
      "2048'de taşlar nasıl birleşir?",
      "Aynı sayılı iki taş bir kaydırma sırasında çarpıştığında, toplamları değerinde tek bir taşa dönüşür. Her taş her hamlede yalnızca bir kez birleşebilir.",
    ],
    [
      "Neden 2 yerine 4 çıktı?",
      "Yeni taşlar genellikle 2'dir, ama arada bir onun yerine 4 çıkar. GameLake'te bu, yaklaşık her on yeni taştan biridir.",
    ],
    [
      "2048'de oyun ne zaman biter?",
      "Her kare dolu olduğunda ve birbirine değen iki taşın sayısı aynı olmadığında, yani hiçbir kaydırma tahtayı değiştiremediğinde.",
    ],
    [
      "2048 şans oyunu mu beceri oyunu mu?",
      "İkisi de. Yeni taşların nerede çıkacağı rastgeledir, ama tahtayı nasıl düzenlediğin çoğu oyunu belirler. Kararlı bir köşe stratejisi rastgele kaydırmaktan çok daha sık kazandırır.",
    ],
  ],
  related: ["how-to-win-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
