import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "pinball-taktikleri",
  game: "pinball",
  title: "Pinball Taktikleri: Pinball'da Nasıl Daha İyi Olunur?",
  seoTitle: "Pinball Taktikleri: Daha İyi Oyna, Rekor Kır | GameLake",
  description:
    "Puanını hızla artıran pinball taktikleri: tek palet kullan, topu yakala, paletle nişan al, çarpanı erken yükselt ve çoklu topu iyi değerlendir.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Pinball'da daha iyi olmak için **iki paleti birden kaldırmayı bırak**, nişan alabilmek için **topu kalkık bir palette yakala** ve topu istediğin yere göndermek için **paletin neresinden** vuracağını öğren. Sonra kurallara göre oyna: her topta **çarpanı erkenden yükselt**, risk almak için top kurtarmayı kullan ve en iyi atışlarını jackpotların olduğu **çoklu top** için sakla.",
  sections: [
    {
      heading: "1. İki paleti değil, tek paleti kullan",
      blocks: [
        {
          type: "p",
          text: "Yeni başlayanların en yaygın alışkanlığı, top her indiğinde iki düğmeye birden basmaktır. İkisini birden kaldırmak, uzak taraftaki paleti boşuna kaldırır ve topun kaçabileceği bir boşluk bırakır. Topun hangi taraftan indiğine bak ve yalnızca o paleti kullan.",
        },
        {
          type: "p",
          text: "Bir de şu: top alta yaklaştığı anda ona vurma. Bir iç şeritten yuvarlanan ya da bir sapandan seken top çoğu zaman sana yavaşça gelir. Onu bekle.",
        },
      ],
    },
    {
      heading: "2. Topu yakala, sonra nişan al",
      blocks: [
        {
          type: "p",
          text: "Kalkık bir palet bir raf gibidir. Top üstüne inerken paleti yukarıda tutarsan top paletten aşağı yuvarlanır ve paletin iç şeritle birleştiği köşede durur. Oyuncular buna **cradle** (topu beşiğe almak) der ve pinball'daki en işe yarar beceri budur: top durunca nefes alabilir, nelerin yandığına bakabilir ve atışını seçebilirsin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 116, y: 609 }],
            shots: [
              {
                pts: [
                  [58, 505],
                  [62, 560],
                  [98, 592],
                  [112, 603],
                ],
              },
            ],
            labels: ["inlanes"],
          },
          alt: "Pinball masasının alt kısmı. Açık yeşil noktalı bir çizgi topu sol iç şeritten kalkık sol palete kadar izliyor; top paletle iç şeridin arasındaki köşede duruyor.",
          caption:
            "Top gelirken paleti yukarıda tut: top köşeye yuvarlanır ve durur.",
        },
        {
          type: "tip",
          text: "Masanın altındaki **Öğret**'e bas, Hops nişanı seninle birlikte alsın: gitmeye değer sıradaki atışı halkayla gösterir, paletin üstüne topun olması gereken yere açık yeşil bir nokta koyar ve doğru anda **VUR!** yazar. Masa da biraz yavaşlar. Yardımlı oyunlar alıştırmadır, rekora sayılmaz.",
        },
        {
          type: "p",
          text: "Yakaladığın toptan atış yapmak için düğmeyi bırak: palet iner, top paletten aşağı yuvarlanmaya başlar ve istediğin noktaya gelince yeniden vurursun (bir sonraki ipucuna bak). Zamanlamayı tutturmak birkaç deneme ister, o yüzden Kolay'da alıştırma yap.",
        },
      ],
    },
    {
      heading: "3. Topun paletteki yeri nereye gideceğini belirler",
      blocks: [
        {
          type: "p",
          text: "Palet her topu aynı yere göndermez. GameLake'in masasında sol paletle vurulan top şuraya gider:",
        },
        {
          type: "ul",
          items: [
            "**Tabana yakın** (menteşenin yanında): neredeyse dik yukarı, nilüferlere ve lotus tamponlarına.",
            "**Ortada:** yukarı ve sağa, Hops'un kütüğüne doğru.",
            "**Uca yakın:** daha yatık ve masanın karşısına, sağ tarafa doğru.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 130, y: 619 },
              { x: 146, y: 627 },
              { x: 161, y: 634 },
            ],
            shots: [
              {
                pts: [
                  [138, 600],
                  [164, 514],
                  [186, 410],
                ],
              },
              {
                pts: [
                  [156, 610],
                  [220, 485],
                  [278, 352],
                ],
              },
              {
                pts: [
                  [172, 618],
                  [273, 494],
                  [318, 440],
                ],
              },
            ],
            labels: ["drops", "saucer"],
          },
          alt: "Tüm pinball masası; inik sol palette üç top var: menteşeye yakın, ortada ve uca yakın. Menteşedeki toptan açık yeşil bir ok neredeyse dik yukarı, nilüfer hedeflerine; ortadaki toptan bir ok sağ yukarı, Hops'un kütüğüne; uçtaki toptan daha yatık bir ok sağ tarafa uzanıyor.",
          caption:
            "Sol paletten üç atış, oyunun kendi fiziğiyle çizildi. Sağ palet bunların ayna görüntüsüdür.",
        },
        {
          type: "p",
          text: "Sağ palet bunun ayna görüntüsüdür. Yakaladığın top, paleti indirince tabandan uca doğru yuvarlandığı için **erken** vurmak dik yukarı atışı, **geç** vurmak karşıya atışı verir. Hops'un kütüğüne giden tek zamanlamayı öğrenirsen çoklu topu çok daha sık başlatırsın.",
        },
      ],
    },
    {
      heading: "4. Önce çarpanı yükselt",
      blocks: [
        {
          type: "p",
          text: "Masadaki her puan ×1'den ×5'e kadar çıkan çarpanla çarpılır ve top kaçınca çarpan sıfırlanır. Bu da üstteki üç **nilüfer şeridini** her topta en iyi erken hedef yapar: bir basamak çıkmak için üçünü de yak.",
        },
        {
          type: "tip",
          text: "Her palet vuruşu yanan şeritleri bir adım yana kaydırır. Top yeniden yukarı giderken sönük şeridi altına getirmek için bir palete hafifçe dokun.",
        },
        {
          type: "p",
          text: "Bir jackpot ×1'de 5.000, ×5'te ise 25.000 eder; yani çoklu topa gitmeden önce şeritlere harcanan birkaç dakika kat kat geri döner.",
        },
      ],
    },
    {
      heading: "5. Ustalık atışını yap ve top kurtarmayı kullan",
      blocks: [
        {
          type: "p",
          text: "Top fırlatıcıda beklerken üst şeritlerden biri turuncu yanıp söner. Fırlatırken onu tutturmak **3.000** puan getirir ve aynı anda çarpan için bir şeridi yakar. Tutturduğunda ne kadar çektiğini aklında tut ve aynı çekişi tekrarla: aynı çekiş topu aynı şeride gönderir.",
        },
        {
          type: "p",
          text: "Fırlatıştan hemen sonra **top kurtarma** çalışır (paletlerin arasındaki nilüfer yanıp söner): Kolay'da 15 saniye, Orta'da 8, Zor'da 4. Yörüngeler gibi riskli atışların zamanı tam budur, çünkü topun kaçması henüz bir şeye mal olmaz.",
        },
      ],
    },
    {
      heading: "6. Topların nereden kaçtığını bil",
      blocks: [
        {
          type: "p",
          text: "Toplar iki yerden kaybolur: paletlerin arasından dümdüz aşağı ve yan duvarlar boyunca uzanan **dış şeritlerden**. Ortayı paletlerle savunabilirsin. Dış şeritleri savunamazsın, ancak bir **geri tepme** kurtarır: dış şeridin dibindeki yanan ok topu bir kez yukarı geri fırlatır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [34, 470],
                  [28, 560],
                  [28, 650],
                ],
                bad: true,
              },
              {
                pts: [
                  [184, 560],
                  [184, 640],
                  [184, 700],
                ],
                bad: true,
              },
            ],
            labels: ["outlanes", "kickbacks", "drain"],
          },
          alt: "Pinball masasının alt kısmında iki turuncu ok: biri duvar boyunca sol dış şeritten aşağı, biri paletlerin arasından dümdüz çıkışa. Etiketler dış şeridi, geri tepme okunu ve çıkışı gösteriyor.",
          caption:
            "Topu kaybetmenin iki yolu. Yanan bir geri tepme, dış şerite düşen bir topu kurtarır.",
        },
        {
          type: "p",
          text: "Ortadaki **dört nilüferin** hepsini devirmek iki geri tepmeyi de yakar; bu yüzden Orta ve Zor'da her topta o sırayı erkenden temizlemeye değer. Kolay'da geri tepmeler her zaman yanıktır ve kendiliğinden yeniden yanar.",
        },
      ],
    },
    {
      heading: "7. Çoklu topu değerlendir",
      blocks: [
        {
          type: "p",
          text: "Soldaki üç hedefle H-O-P'u yak, sonra Hops'un kütüğüne at. Çoklu top sırasında kütük bir **jackpot** verir; her jackpottan sonra onu yeniden yakmak için bir **yörüngeye** (iki yan duvar boyunca yukarı çıkan halkalar) at, sonra kütüğe dön.",
        },
        {
          type: "p",
          text: "Etrafta üç top zıplarken paniğe kapılmak kolaydır. Şunu dene: **bir topu** bir palette **yakala** ve diğerlerini öbür paletle oynarken onu orada tut. Ortalık sakinleşince yakaladığın topu kütüğe at. Çoklu topun başındaki 12 saniyelik top kurtarma, erken kaçan topların bedava olduğu anlamına gelir.",
        },
      ],
    },
    {
      heading: "8. Büyük atışlarını komboya bağla",
      blocks: [
        {
          type: "p",
          text: "Yörüngeler, Hops'un kütüğü, H-O-P'u tamamlamak ve nilüfer sırasını tamamlamak **büyük atış** sayılır. Birbirinden 4 saniye içinde ikisini yaparsan 500 × kombo sayısı değerinde bir kombo kazanırsın; zinciri sürdürdükçe sayı da artmaya devam eder. Bir palete geri inen yörünge iyi bir başlangıçtır: yakala, nişan al ve yeniden at.",
        },
      ],
    },
  ],
  faq: [
    [
      "Pinball'da nasıl hızla daha iyi olurum?",
      "Yalnızca topun geldiği paleti kullan, topu kalkık bir palette yakalamayı öğren, sonra tek bir atışı bilerek tutturana kadar çalış. Bu üç alışkanlık puanına her şeyden çok katkı sağlar.",
    ],
    [
      "İki paleti aynı anda kaldırmalı mıyım?",
      "Genelde hayır. İkisini birden kaldırmak gerek olmayan paleti de kaldırır ve topun kaçabileceği bir boşluk açar. Yalnızca topun olduğu taraftakini kullan.",
    ],
    [
      "Pinball'da nasıl nişan alınır?",
      "Vururken topun paletin neresinde olduğunu seçerek. GameLake'in masasında tabana yakın vuruş topu neredeyse dik yukarı, uca yakın vuruş masanın karşısına gönderir. Önce topu yakala, sonra paleti indir ve doğru anda yeniden vur.",
    ],
    [
      "Pinball'da cradle nedir?",
      "Topun paletle iç şerit arasındaki köşede durması için paleti yukarıda tutmaktır. Oyunu durdurur, böylece sıradaki atışına nişan alabilirsin.",
    ],
    [
      "GameLake'te masayı sarsabilir miyim?",
      "Hayır, bu oyunda sarsma ya da tilt yok; yani sallayarak top kurtaramaz ya da kaybedemezsin. Bu işi geri tepmeler ve top kurtarma görür.",
    ],
    [
      "GameLake'te iyi bir pinball puanı kaçtır?",
      "Seviyeye göre değişir. Orta'da 10.000 bir yıldız, 50.000 iki yıldız, 150.000 üç yıldız kazandırır. Günün masası Orta'nın hedeflerini kullanır.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
