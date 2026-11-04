import type { TranslatedArticle } from "../types";

/*
 * Facts and diagrams match the English guide (checked against src/games/dinorun/engine.ts):
 * stars on Medium 200 / 500 / 1,000 m, on Easy 150 / 400 / 800 m; berries 10 points;
 * night every 700 m; Medium reaches top speed after about 90 s.
 */
const article: TranslatedArticle = {
  source: "dinosaur-game-high-score-tips",
  slug: "dinozor-oyunu-rekor-taktikleri",
  game: "dinorun",
  title: "Dinozor Oyunu Taktikleri: Rekor Nasıl Kırılır?",
  seoTitle: "Dinozor Oyunu Taktikleri: Rekor Kır | GameLake",
  description:
    "Dinozor oyununda rekor kır: sağ kenara bak, aralığın ortasında zıpla, kütükler için basılı tut, sadece gerekince eğil ve havada hızla in.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Dinozor oyununda yüksek puan yapmak için dinozoruna değil **ekranın sağ tarafına bak**, olabildiğince erken değil **güvenli aralığın ortasında zıpla**, uzun kütükler ve ikili engeller için **zıplamayı basılı tut**, **yalnızca** baş hizasındaki yusufçuklar için **eğil** ve erken zıpladıysan havada aşağıya basarak **hızla in**. Koşuların çoğu hız yüzünden değil, aceleyle yapılmış tek bir erken zıplama yüzünden biter.",
  sections: [
    {
      heading: "1. Dinozora değil, sağ kenara bak",
      blocks: [
        {
          type: "p",
          text: "Dinozorun hiç sağa sola gitmez, o yüzden ona bakmana gerek yok. Koşuyu bitiren her şey **sağ kenardan** gelir ve onu ne kadar erken fark edersen dokunmak, basılı tutmak ya da eğilmek arasında karar vermek için o kadar zamanın olur. Gözlerini ekranın yaklaşık üçte ikisine dinlendir ve dinozoru kendi hâline bırak.",
        },
        {
          type: "p",
          text: "Koşu hızlandıkça bu daha da önemli olur. Orta'da dinozor yaklaşık bir buçuk dakika sonra en yüksek hızına ulaşır ve o noktada bir engel ekranı bir saniyeden çok daha kısa sürede geçer.",
        },
      ],
    },
    {
      heading: "2. Aralığın ortasında zıpla",
      blocks: [
        {
          type: "p",
          text: "Her engelin bir **aralığı** vardır: önündeki, havalanmanın işe yaradığı bir kıyı parçası. Aralıktan önce havalanırsan engelin üstüne inersin; sonra havalanırsan ona çarparsın. Aralık dardır, dokunarak zıplamada yaklaşık saniyenin üçte biri, o yüzden başına değil **ortasına** nişan al.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [60, 380],
            obstacles: [{ kind: "reed", x: 300, n: 2, ring: "lime" }],
            ghosts: [
              { x: 100, h: 0, pose: "run" },
              { x: 240, h: 0, pose: "run" },
            ],
            jumps: [
              { x: 100, v: 7 },
              { x: 240, v: 7 },
            ],
            dino: { x: 170, h: 0, pose: "run" },
            arrows: [
              { from: [193, -18], to: [128, -18], color: "orange" },
              { from: [193, -18], to: [258, -18], color: "orange" },
            ],
          },
          alt: "Bir çift sazın önünde üç dinozor. Soldaki ve sağdaki soluk dinozorlardan çıkan noktalı zıplama yaylarının ikisi de sazları aşıyor; dolu renkli dinozor ikisinin tam ortasında duruyor. Alttaki turuncu oklar ikisinin arasındaki mesafeyi gösteriyor.",
          caption:
            "Bu hızda iki soluk dinozorun arasındaki her kalkış sazları aşar: soldaki kıl payı, sağdaki son anda. Ortadaki dolu renkli dinozor rahat noktadır.",
        },
        {
          type: "p",
          text: "Pratik bir kural olarak engel **bir iki dinozor boyu** uzaktayken zıpla, ne kadar hızlıysan biraz daha uzaktan. En yaygın hata, bir şey belirir belirmez zıplamaktır; bu seni tam üstüne indirir. Geç zıplamalar erken olanlardan daha affedicidir: hızlı bir zıplama, burnun neredeyse engele değene kadar işe yarar.",
        },
      ],
    },
    {
      heading: "3. Emin değilsen zıplamayı basılı tut",
      blocks: [
        {
          type: "p",
          text: "Basılı tutulan zıplama dokunuştan daha yükseğe çıkar ve üçte bir kadar daha uzun havada kalır. Bu onu **uzun kütükler** ve **birbirine yakın iki engel** için doğru hamle yapar, ama aynı zamanda daha affedici kılar: yukarıdaki örnekte basılı tutulan zıplama, soldaki dinozordan epey önce havalansan bile sazları aşar.",
        },
        {
          type: "p",
          text: "Bedeli, daha geç inmendir. Engeller sıklaşmaya başlayınca (Zor'da ya da uzun bir Orta koşusunda) hep basılı tutma alışkanlığı seni tam sıradaki engel gelirken yere indirebilir. Sazlar ve kayalar için dokun, basılı tutmayı gerektiğinde ya da erken zıpladığında kullan.",
        },
        {
          type: "tip",
          text: "İnmeden hemen önce zıplamaya basarsan dinozor ayakları yere değdiği anda yeniden zıplar. Basmak için yere inmeyi beklemene gerek yok.",
        },
      ],
    },
    {
      heading: "4. Sadece baş hizasındaki yusufçuklar için eğil",
      blocks: [
        {
          type: "p",
          text: "Yusufçuklar üç yükseklikte uçar. Yalnızca ortadaki, dinozorun başı hizasındaki, **eğilmeni** gerektirir. Alçaktakinin bir kaya gibi üstünden atlanır, yüksekteki de sen içine zıplamadığın sürece zararsızca üstünden geçer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [40, 300],
            obstacles: [{ kind: "fly", x: 122, y: 66, ring: "orange" }],
            berries: [{ x: 200, y: 78 }],
            jumps: [{ x: 62, v: 7, color: "orange" }],
            dino: { x: 62, h: 0, pose: "run" },
          },
          alt: "Kıyının üstünde turuncu halkalı yüksek bir yusufçuk ve arkasında süzülen böğürtlenler. Dinozordan çıkan turuncu noktalı zıplama yayı tam yusufçuğun içinden geçiyor.",
          caption:
            "Tuzak: yüksek bir yusufçuğun arkasında süzülen böğürtlenler. Onlar için şimdi zıplarsan dosdoğru yusufçuğa uçarsın. Yerde kalırsan başının üstünden geçer.",
        },
        {
          type: "p",
          text: "Havada eğilmek dinozorun **hızla inmesini** sağlar. Çok erken zıpladıysan ve sıradaki engelin geldiğini görüyorsan, yere daha çabuk dönmek için aşağıya bas (ya da aşağı kaydır).",
        },
      ],
    },
    {
      heading: "5. Böğürtlenler hedef değil, bonus",
      blocks: [
        {
          type: "p",
          text: "Her böğürtlen **10 puan**, yani 10 metre değerindedir; birkaç salkım puanını güzelce yükseltebilir. Alçaktakiler sadece içlerinden koşarak toplanır, yukarıda süzülenler için zıplamak gerekir. Önündeki kıyı boşken onları kap, yakınlarında bir yusufçuk ya da hemen arkalarında bir engel varsa bırak gitsin. Açgözlü tek bir zıplama, herhangi bir böğürtlenin değerinden çok daha pahalıya patlar.",
        },
      ],
    },
    {
      heading: "6. Gece ve en yüksek hızda sakin kal",
      blocks: [
        {
          type: "p",
          text: "Her 700 metrede kıyı bir süreliğine geceye döner. Engellerde hiçbir şey değişmez ama yeni renkler dikkatin dağılması için klasik bir andır, özellikle siyahla beyazın yer değiştirdiği Klasik görünümde. Bunu bekle ve gözünü sağ kenardan ayırma.",
        },
        {
          type: "p",
          text: "Koşu **en yüksek hıza** ulaşınca zorlaşmayı bırakır; oraya kadar geldiysen gerisi aynı ritmi korumaktan ibarettir. Nefes al, kasılma ve dokunuşlarını kısa tut.",
        },
      ],
    },
    {
      heading: "7. Akıllıca çalış",
      blocks: [
        {
          type: "ul",
          items: [
            '**Öğret**: Hops sıradaki engeli halkayla işaretler ve tam zamanında, nedenini de söyleyerek "zıpla" ya da "eğil" diye bağırır. Birkaç koşu onu izlemek, zamanlamayı öğrenmenin en hızlı yoludur. Yardımlı koşular rekora sayılmaz.',
            "**Kolay** sana üç kalp verir, yani tek bir hata dersi bitirmez.",
            "**Günlük**, bütün gün herkes için aynı parkurdur: birkaç kez oyna, zor yerlerini öğrenirsin.",
            "**Yarış** seni başka bir oyuncuyla aynı hızda aynı parkura koyar, yani daha az hata yapan kazanır.",
          ],
        },
        {
          type: "p",
          text: "Oyunda yeni misin? Önce [dinozor oyunu nasıl oynanır](/tr/rehberler/dinozor-oyunu-nasil-oynanir/) yazısıyla başla, sonra [Dinozor Oyunu oyna](/tr/oyunlar/dinozor-oyunu/) ve ne kadar uzağa gidebileceğini gör.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dinozor oyununda yüksek puan nasıl yapılır?",
      "Ekranın sağ tarafına bak, olabildiğince erken değil güvenli aralığın ortasında zıpla, uzun kütükler ve ikili engeller için zıplamayı basılı tut, yalnızca baş hizasındaki yusufçuklar için eğil ve çok erken zıpladıysan havada aşağıya basarak in.",
    ],
    [
      "Dinozor oyununda iyi bir puan kaçtır?",
      "GameLake'in Dinozor Oyunu'nda Orta'da 200 metre ilk yıldızı, 500 metre iki yıldızı, 1.000 metre de üç yıldızı getirir. Kolay'da yıldızlar 150, 400 ve 800 metrede gelir.",
    ],
    [
      "Zıplayınca neden hep çarpıyorum?",
      "Genellikle çok erken zıplayıp engelin üstüne indiğin için. Engel bir iki dinozor boyu uzaklaşana kadar bekle. Uzun kütükler için zıplamayı basılı tut ki daha uzun sürsün.",
    ],
    [
      "Dinozor oyunu sürekli hızlanır mı?",
      "Yalnızca en yüksek hıza kadar. Orta'da dinozor ona yaklaşık bir buçuk dakika sonra ulaşır; ondan sonra hız aynı kalır.",
    ],
    [
      "Dinozor oyununun hilesi var mı?",
      "GameLake'te yok: puanlar oynarken kaydedilir ve online yarışlarda sunucu mesafeyi kontrol etmek için her zıplamayı yeniden oynatır. Adil kestirme yol Öğret'tir; ne zaman zıplayıp eğileceğini tam olarak gösterir.",
    ],
  ],
  related: [
    "how-to-play-dinosaur-game",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
