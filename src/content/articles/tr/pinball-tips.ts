import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "pinball-taktikleri",
  game: "pinball",
  title: "Pinball Taktikleri: Pinball'da Nasıl Daha İyi Olunur?",
  seoTitle: "Pinball Taktikleri: Daha İyi Oyna, Rekor Kır | GameLake",
  description: "Puanını hızla artıran pinball taktikleri: tek palet kullan, topu yakala, paletle nişan al, çarpanı erken yükselt ve çoklu topu iyi değerlendir.",
  published: "2026-11-01",
  updated: "2026-11-06",
  answer: "Pinball'da daha iyi olmak için **iki paleti birden kaldırmayı bırak**, nişan alabilmek için **topu kalkık bir palette yakala** ve topu istediğin yere göndermek için **paletin neresiyle** vuracağını öğren. Sonra kurallarla oyna: her topta **çarpanı erken yükselt**, risk almak için top kurtarmayı kullan ve en iyi atışlarını jackpotların olduğu **çoklu topa** sakla.",
  sections: [
    {
      heading: "1. İki paleti değil, tek paleti kullan",
      blocks: [
        {
          type: "p",
          text: "Yeni başlayanların en yaygın alışkanlığı, top her indiğinde iki düğmeye birden basmaktır. İkisini birden kaldırmak karşı taraftaki paleti boşuna kaldırır ve topun kaçabileceği bir boşluk bırakır. Topun hangi taraftan indiğine bak ve yalnızca o paleti kullan.",
        },
        {
          type: "p",
          text: "Bir de şu var: top alta yakın görünür görünmez vurma. İç şeritten inen ya da sapandan seken bir top çoğu zaman sana yavaş gelir. Onu bekle.",
        },
      ],
    },
    {
      heading: "2. Topu yakala, sonra nişan al",
      blocks: [
        {
          type: "p",
          text: "Kalkık bir palet bir raftır. Top üstüne inerken paleti yukarıda tutarsan top paletten aşağı yuvarlanır ve paletin iç şeritle birleştiği köşede durur. Oyuncular buna **cradle** (topu beşiğe almak) der ve pinball'un en işe yarar becerisidir: top durunca nefes alır, neyin yandığına bakar ve atışını seçersin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: [
              "up",
              "down",
            ],
            balls: [
              { x: 163, y: 878 },
            ],
            shots: [
              {
                pts: [
                  [74, 690],
                  [74, 790],
                  [118, 845],
                  [150, 868],
                ],
              },
            ],
            labels: [
              "inlanes",
            ],
          },
          alt: "Pinball masasının alt kısmı. Limon yeşili noktalı bir çizgi topu sol iç şeritten kalkık sol palete kadar izliyor; top, paletle iç şerit arasındaki köşede duruyor.",
          caption: "Top gelirken paleti yukarıda tut: köşeye yuvarlanır ve durur.",
        },
        {
          type: "tip",
          text: "Masanın altındaki **Öğret**'e bas, Hops nişanı seninle birlikte alsın: gitmeye değer sıradaki atışı halkayla işaretler, topun olması gereken yere palette limon yeşili bir nokta koyar ve doğru anda **VUR!** gösterir. Masa da biraz yavaşlar. Yardımlı oyunlar pratiktir, rekora sayılmaz.",
        },
        {
          type: "p",
          text: "Yakaladığın toptan atış yapmak için düğmeyi bırak: palet iner, top üstünde yuvarlanmaya başlar ve istediğin noktaya gelince yeniden vurursun (bir sonraki taktiğe bak). Zamanlamayı tutturmak birkaç deneme ister; Kolay'da çalış.",
        },
      ],
    },
    {
      heading: "3. Topun paletteki yeri nereye gideceğini belirler",
      blocks: [
        {
          type: "p",
          text: "Palet her topu aynı yere göndermez. GameLake masasında sol paletle vurulan top şuraya gider:",
        },
        {
          type: "ul",
          items: [
            "**Tabana yakın** (mile yakın): neredeyse dik yukarı, üç düşen hedefe.",
            "**Ortada:** yukarı ve sağa, Fener rampasına.",
            "**Uca yakın:** daha yatık, masanın karşısına; sağ taraftan yukarı çıkar ve tepedeki döngüyü dolanır.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 191, y: 896 },
              { x: 214, y: 912 },
              { x: 226, y: 920 },
            ],
            shots: [
              {
                pts: [
                  [196, 878],
                  [227, 775],
                  [258, 650],
                ],
              },
              {
                pts: [
                  [222, 892],
                  [306, 700],
                  [376, 506],
                ],
              },
              {
                pts: [
                  [240, 902],
                  [350, 741],
                  [474, 578],
                  [480, 420],
                ],
              },
            ],
            labels: [
              "drops",
              "ramps",
              "orbits",
            ],
          },
          alt: "Duran sol palette üç topla tüm pinball masası: mile yakın, ortada ve uca yakın. Mildeki toptan limon yeşili bir ok neredeyse dik olarak düşen hedeflere; ortadaki toptan bir ok yukarı ve sağa, Fener rampasına; uçtaki toptan daha yatık bir ok masayı geçip sağ taraftan döngüye doğru gidiyor.",
          caption: "Sol paletten üç atış; oyunun kendi fiziğiyle çizildi.",
        },
        {
          type: "p",
          text: "Sağ palet de aynı şekilde çalışır: tabanına yakın vurunca top Girdap'a ve tamponlara gider, ortasından vurunca **Sazlık Koyu rampasına** girer. Paleti indirdiğinde yakalanmış top tabandan uca doğru yuvarlandığı için **erken** vurmak dik atışı, **geç** vurmak çapraz atışı verir. İki rampanın zamanlamasını öğrenirsen görevler çok daha hızlı gelir.",
        },
      ],
    },
    {
      heading: "4. Önce çarpanı yükselt",
      blocks: [
        {
          type: "p",
          text: "Masadaki her puan ×1'den ×5'e kadar çarpanla çarpılır ve top düşünce çarpan sıfırlanır. Bu yüzden üstteki dört **L-A-K-E şeridi** her topun başında en iyi hedeftir: bir basamak çıkmak için dördünü de yak.",
        },
        {
          type: "tip",
          text: "Her palet vuruşu yanan şeritleri bir adım yana kaydırır. Top yeniden yukarı giderken sönük bir şeridi altına getirmek için bir palete dokun.",
        },
        {
          type: "p",
          text: "Bir jackpot ×1'de 7.500 ama ×5'te 37.500 eder; çoklu topa gitmeden önce şeritlere harcanan bir dakika katbekat geri döner.",
        },
      ],
    },
    {
      heading: "5. Ustalık atışını yap, top kurtarmayı kullan",
      blocks: [
        {
          type: "p",
          text: "Top fırlatıcıda beklerken üstteki şeritlerden biri yanıp söner. Atışta onu tutturmak **5.000** puan getirir ve aynı anda çarpan için bir şerit yakar. Tutturduğunda ne kadar çektiğini aklında tut ve tekrarla: aynı çekiş topu aynı şeride gönderir.",
        },
        {
          type: "p",
          text: "Atıştan hemen sonra **top kurtarma** açıktır (paletlerin arasındaki ışık yanıp söner): Kolay'da 15, Orta'da 8, Zor'da 4 saniye. Döngü ve rampalar gibi riskli atışların zamanı budur, çünkü top kaybı henüz bir şeye mal olmaz.",
        },
      ],
    },
    {
      heading: "6. Topların nereden düştüğünü bil",
      blocks: [
        {
          type: "p",
          text: "Toplar iki yerden kaybolur: ortadan, paletlerin arasından ve sağdaki **dış şeritten**, yani sağ sapanla atış şeridinin arasından. Ortayı paletlerle savunabilirsin. Dış şeridi savunamazsın; tek çare **geri tepmedir**: şeridin dibindeki yanan ok topu bir kez yukarı geri fırlatır. Sol taraf güvenlidir: Sazlık Koyu her zaman sol iç şeride boşalır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [478, 690],
                  [478, 800],
                  [478, 890],
                ],
                bad: true,
              },
              {
                pts: [
                  [259, 800],
                  [259, 890],
                  [259, 975],
                ],
                bad: true,
              },
            ],
            labels: [
              "outlanes",
              "kickbacks",
              "drain",
            ],
          },
          alt: "İki turuncu oklu pinball masasının alt kısmı: biri atış şeridinin yanındaki sağ dış şeritten aşağı iniyor, diğeri paletlerin arasından dümdüz çıkışa düşüyor. Etiketler dış şeridi, geri tepme okunu ve çıkışı gösteriyor.",
          caption: "Top kaybetmenin iki yolu. Yanan bir geri tepme dış şeritteki bir topu kurtarır.",
        },
        {
          type: "p",
          text: "Sağdaki dört hedefle **M-O-O-N**'u tamamlamak geri tepmeyi yakar; bu yüzden Orta ve Zor'da her topta bunu erken yapmaya değer. Kolay'da geri tepme yanık başlar ve kendiliğinden yeniden yanar.",
        },
      ],
    },
    {
      heading: "7. Çoklu topu iyi değerlendir",
      blocks: [
        {
          type: "p",
          text: "Girdap'ı açmak için üç düşen hedefi devir ve içine bir top kilitle. Bunu üç kez yaparsan çoklu top jackpot yanık olarak başlar. **Jackpot** için topu Girdap'a sok; her jackpottan sonra onu yeniden yakmak için bir **rampaya** çık ya da **döngüyü** yap, sonra Girdap'a dön.",
        },
        {
          type: "p",
          text: "Üç top birden sekerken paniğe kapılmak kolaydır. Şunu dene: **bir topu** bir palette **yakala** ve diğer paletle öbür topları oynarken orada tut. Ortalık sakinleşince yakaladığın topu gereken yere at. Çoklu topun başındaki 12 saniyelik top kurtarma sayesinde ilk düşüşler bedavadır.",
        },
      ],
    },
    {
      heading: "8. Görevleri izle, kombo yap",
      blocks: [
        {
          type: "p",
          text: "Masanın üstündeki çubuk o anki görevini gösterir ve her görev 5.000 ile 50.000 arası bonus öder. Görevler seni önemli atışlara mantıklı bir sırayla yönlendirir: önce şeritler, sonra Sazlık Koyu, Girdap, fener, M-O-O-N ve en sonunda her rampa, döngü ve Girdap atışının 40 saniye boyunca 10.000 ettiği **Gece Yarısı Gölü**. Top düşünce ilerleme kaybolmaz, o yüzden azar azar devam et.",
        },
        {
          type: "p",
          text: "Rampalar, döngü, Girdap, M-O-O-N ve düşen hedef dizisi **büyük atış** sayılır. 4 saniye içinde iki tane yaparsan kombo sayısı × 500 puanlık bir kombo alırsın ve zincir sürdükçe sayı artmaya devam eder. Fener rampası iyi bir başlangıçtır: topu sağ palete, bir sonraki atışa hazır şekilde geri bırakır.",
        },
      ],
    },
  ],
  faq: [
    [
      "Pinball'da hızla nasıl daha iyi olurum?",
      "Yalnızca topun geldiği paleti kullan, topu kalkık bir palette yakalamayı öğren ve bir atışı bilerek tutturana kadar çalış. Bu üç alışkanlık puanına her şeyden çok katkı yapar.",
    ],
    [
      "İki paleti aynı anda kaldırmalı mıyım?",
      "Genelde hayır. İkisini birden kaldırmak gerek olmayan paleti kaldırır ve topun kaçacağı bir boşluk açar. Yalnızca topun olduğu tarafı kullan.",
    ],
    [
      "Pinball'da nasıl nişan alınır?",
      "Vurduğun anda topun paletin neresinde olduğunu seçerek. GameLake masasında tabana yakın vurmak topu neredeyse dik gönderir, uca yakın vurmak masanın karşısına gönderir. Önce topu yakala, sonra paleti indir ve doğru anda yeniden vur.",
    ],
    [
      "Pinball'da cradle (topu yakalamak) nedir?",
      "Topun, paletle iç şerit arasındaki köşede durması için bir paleti yukarıda tutmak. Aksiyonu durdurur, böylece sonraki atışına nişan alırsın.",
    ],
    [
      "GameLake'te masayı sarsabilir miyim?",
      "Hayır, bu oyunda sarsma ya da tilt yok; masayı sallayarak top kurtaramaz ya da kaybedemezsin. Bu işi geri tepme ve top kurtarma görür.",
    ],
    [
      "GameLake'te iyi bir pinball puanı nedir?",
      "Seviyeye bağlı. Orta'da 10.000 bir yıldız, 50.000 iki yıldız, 150.000 üç yıldız getirir. Günün masası Orta'nın hedeflerini kullanır.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
