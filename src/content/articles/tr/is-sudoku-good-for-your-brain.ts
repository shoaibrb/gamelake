import type { TranslatedArticle } from "../types";
import { PUZZLE } from "../en/how-to-play-sudoku";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};

const article: TranslatedArticle = {
  source: "is-sudoku-good-for-your-brain",
  slug: "sudoku-beyne-iyi-gelir-mi",
  game: "sudoku",
  title: "Sudoku Beyne İyi Gelir mi? Araştırmalar Ne Diyor?",
  seoTitle: "Sudoku Beyne İyi Gelir mi? Sudokunun Faydaları | GameLake",
  description:
    "Araştırmalar Sudoku ve beyin hakkında gerçekte ne gösteriyor: bulmaca severler düşünme testlerinde daha iyi, ama yaşlanmayı yavaşlattığına kanıt zayıf.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Sudoku çalışma belleği, dikkat ve mantık yürütme için iyi bir egzersizdir ve büyük araştırmalar sık sık sayı bulmacası çözen insanların düşünme testlerinde daha iyi puan aldığını buluyor. Ama bu araştırmalar **bir ilişki gösteriyor, kanıt değil**: kimse Sudoku'nun kendisinin zihni keskinleştirdiğini ya da demansı önlediğini göstermedi. Keyif aldığın ve seni zorladığı için oyna, yanında da egzersiz ve aktif bir sosyal yaşam olsun.",
  sections: [
    {
      heading: "Sudoku çözerken beynin ne yapıyor",
      blocks: [
        {
          type: "p",
          text: "Sudoku'da matematik yoktur, ama aynı anda birkaç zihinsel beceriden çok şey ister. Bir kareyi kontrol ederken birkaç bilgiyi aklında tutarsın (**çalışma belleği**), eksik olanı bulmak için satırları, sütunları ve kutuları tararsın (**dikkat**) ve seçenekleri adım adım elersin (**tümdengelimli akıl yürütme**). Zor bulmacalar planlamayı da ekler: adayları takip etmek ve aralarındaki kalıpları fark etmek.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "Orta karenin satırı, sütunu ve kutusu gölgeli bir Sudoku tablosu. Bunlarda 5 dışında bütün sayılar var, bu yüzden ortaya yeşil bir 5 geliyor.",
          caption:
            "Bu 5'i yerleştirmek için üç yönden gelen sekiz sayıyı aynı anda aklında tutman gerekir: işte iş başındaki çalışma belleği.",
        },
        {
          type: "p",
          text: "Sudoku'nun iyi anlamda yorucu gelmesinin nedeni budur. Araştırmacıların sorduğu soru, bu becerileri bir bulmacada çalıştırmanın onları gündelik hayatta güçlendirip güçlendirmediğidir.",
        },
      ],
    },
    {
      heading: "Araştırmalar ne diyor",
      blocks: [
        {
          type: "h3",
          text: "Bulmaca severler düşünme testlerinde daha iyi",
        },
        {
          type: "p",
          text: "Sayı bulmacaları üzerine en büyük çalışma, Birleşik Krallık'taki çevrimiçi PROTECT araştırmasından gelir. Brooker ve arkadaşları (2019, International Journal of Geriatric Psychiatry), 50 ila 93 yaş arasındaki 19.078 sağlıklı yetişkine Sudoku gibi sayı bulmacalarını ne sıklıkla çözdüklerini sordu, sonra onlara bir dizi bilişsel test uyguladı. İnsanlar bulmacaları ne kadar sık çözüyorsa dikkat, akıl yürütme ve bellek ölçümlerinde o kadar iyi puan alma eğilimindeydi.",
        },
        {
          type: "p",
          text: "Daha küçük bir çalışma da aynı yönü gösteriyor. Cutting, Copeland ve McNab (2023, Heliyon), 60 ila 81 yaş arasındaki 181 yetişkinin çalışma belleğini test etti ve hangi dijital oyunları oynadıklarını sordu. Ağırlıklı olarak Sudoku, kelime avı ve bulmaca gibi bulmaca oyunları oynayanlar, bilgiyi aklında tutmakta ve dikkat dağıtıcıları görmezden gelmekte çalışmadaki genç yetişkinler kadar iyiydi.",
        },
        {
          type: "h3",
          text: "Ama ilişki kanıt değildir",
        },
        {
          type: "p",
          text: "İki çalışma da **korelasyoneldir**: zaten bulmaca çözen insanları çözmeyenlerle karşılaştırırlar. Bu, etkinin hangi yönde işlediğini söyleyemez. Zihni keskin kalan insanlar bulmacalardan daha çok keyif alıyor olabilir ve bulmaca severler eğitim, sağlık ya da yaşam tarzı bakımından farklı olabilir. Araştırmacılar bunu kendileri de söylüyor ve bulmaca alışkanlıkları katılımcıların kendi beyanına dayanıyordu.",
        },
        {
          type: "h3",
          text: "Yaşlanmayı yavaşlatır mı?",
        },
        {
          type: "p",
          text: "Aynı insanları yıllarca izleyen çalışmalar daha karışık bir cevap veriyor. Staff, Hogan, Williams ve Whalley (2018, BMJ), 1936 doğumlu, Aberdeen'den 498 kişiyi 15 yıla kadar izledi. Problem çözme dahil daha çok entelektüel uğraş bildirenlerin düşünme puanları **daha yüksekti**, ama puanları herkesinkiyle **aynı hızda düştü**. Yazarların ifadesiyle bu, onlara düşüşe karşı koruma değil, daha yüksek bir başlangıç noktası sağladı.",
        },
        {
          type: "p",
          text: "Altschul ve Deary (2019, The Journals of Gerontology: Series B), Lothian Birth Cohort 1936'daki 1.091 kişiyi 70'ten 79 yaşına kadar izledi. Daha çok oyun oynayanlar (soru kartları, satrancı, tombalayı ve çengel bulmacaları kapsıyordu) özellikle bellekte daha az bilişsel düşüş gösterdi. Bu cesaret verici bir sonuç, ama yine gözleme dayalı ve Sudoku'yu tek başına incelemedi.",
        },
        {
          type: "h3",
          text: "Pratik gündelik hayata taşınır mı?",
        },
        {
          type: "p",
          text: "Kanıtın en zayıf olduğu yer burası. Simons ve arkadaşlarının ticari beyin egzersizi araştırmaları üzerine kapsamlı incelemesi (2016, Psychological Science in the Public Interest), insanların çalıştıkları görevlerde güvenilir şekilde geliştiğini, ama kazanımların farklı görevlere ya da gündelik hayata yayıldığına dair çok az kanıt bulunduğunu ortaya koydu. Sudoku'nun bir istisna olduğunu düşünmek için bir neden yok: bol bol Sudoku çözmek seni kesinlikle Sudoku'da daha iyi yapar.",
        },
      ],
    },
    {
      heading: "Peki Sudoku beyne iyi gelir mi?",
      blocks: [
        {
          type: "table",
          head: ["İddia", "Kanıt ne diyor"],
          rows: [
            [
              "Sudoku belleği, dikkati ve mantığı çalıştırır",
              "Evet. Bir bulmacayı çözmek zaten bunu gerektirir.",
            ],
            [
              "Bulmaca severlerin düşünmesi daha keskindir",
              "Yaşlı yetişkinler üzerindeki büyük çalışmalarda ortalamada evet.",
            ],
            [
              "O keskin düşünmeye Sudoku neden olur",
              "Gösterilmedi. Çalışmalar nedeni sonuçtan ayıramıyor.",
            ],
            [
              "Sudoku zihinsel yaşlanmayı yavaşlatır",
              "Karışık. Bazı uzun çalışmalar daha az düşüş görüyor, bazıları görmüyor.",
            ],
            [
              "Sudoku demansı önler",
              "Kanıt yok. Araştırmacılar bunu iddia etmekten özenle kaçınıyor.",
            ],
          ],
        },
        {
          type: "p",
          text: "Sağlık kuruluşları da aynı ölçüde temkinli. Dünya Sağlık Örgütü'nün bilişsel düşüş riskini azaltmaya dair 2019 rehberi, yaşlı yetişkinlere bilişsel egzersizin **önerilebileceğini** söylüyor; bilerek çekinceli bırakılmış bir tavsiye. Fiziksel aktivite ise **önerilmelidir**. Beynine iyi bakmak istiyorsan günlük bir yürüyüşün arkasında günlük bir bulmacadan daha sağlam bir destek var. İşin iyi yanı, seçim yapmak zorunda değilsin.",
        },
      ],
    },
    {
      heading: "Sudoku'dan en iyi şekilde nasıl yararlanırsın",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zorlayıcı tut.** Otomatik pilotta bitirebildiğin bir bulmaca seni zorlamıyordur. Kolay hızlı gelmeye başlayınca bir seviye atla.",
            "Aynı tekniği tekrarlamak yerine **yeni teknikler öğren**. GameLake'te Kolay tekleri, Orta ikilileri, Zor ise kutu-satır tekniklerini gerektirir; [Sudokuda takıldın mı?](/tr/rehberler/sudoku-cozme-teknikleri/) bunları anlatıyor.",
            "**İpuçlarını bitirmek için değil, öğrenmek için kullan.** GameLake'in **Öğret** düğmesi bakılacak sayıları çevreler ve adımı sade bir dille açıklar, böylece akıl yürütmeyi kaparsın.",
            "**Çeşitlendir.** Çeşitlilik yeni düşünme biçimleri demektir: Sudoku'nun yanında [nonogram](/tr/rehberler/nonogram-nasil-cozulur/), Mayın Tarlası ya da bir çengel bulmaca dene.",
            "**Keyif aldığın bir alışkanlık yap.** Kısa bir günlük bulmacayı sürdürmek kolaydır. Günlük Sudoku her oyuncu için aynıdır ve bir seri oluşturur.",
            "**Orada durma.** Egzersiz, iyi uyku ve başkalarıyla vakit geçirmek sağlıklı bir beyin için hep önemlidir.",
          ],
        },
        {
          type: "p",
          text: "Oyunda yeni misin? [Sudoku nasıl oynanır](/tr/rehberler/sudoku-nasil-oynanir/) ile başla, sonra seni düşündürmeye devam eden seviyede bir bulmaca çöz.",
        },
      ],
    },
  ],
  faq: [
    [
      "Sudoku beyne iyi gelir mi?",
      "Çalışma belleğini, dikkati ve akıl yürütmeyi çalıştırır ve sayı bulmacası çözen insanlar düşünme testlerinde çoğu zaman daha iyi puan alır. Ama çalışmalar bir ilişki gösteriyor, Sudoku'nun daha iyi düşünmeye neden olduğunu kanıtlamıyor.",
    ],
    [
      "Sudoku demansı önler mi?",
      "Önlediğine dair iyi bir kanıt yok. Bulmaca çözenler üzerine yapılan çalışmalar gözleme dayalıdır ve araştırmacılar bulmacaların demans riskini azalttığını iddia etmekten özenle kaçınır.",
    ],
    [
      "Sudoku hafızayı güçlendirir mi?",
      "Bulmaca oyunları oynayan yaşlı yetişkinlerin çalışma belleği daha iyi olma eğiliminde, ama hiçbir çalışma bu gelişmeye Sudoku'nun neden olduğunu göstermedi. Sudoku'nun kendisinde kesinlikle daha iyi olursun.",
    ],
    [
      "Beyin için Sudoku mu çengel bulmaca mı daha iyi?",
      "İki yönde de iyi bir kanıt yok. Farklı beceriler kullanırlar (mantık ve sayılar ile kelimeler ve bilgi), bu yüzden ikisini birden yapmak çeşitlilik katar.",
    ],
    [
      "Ne sıklıkla Sudoku oynamalıyım?",
      "Keyif aldığın sıklıkta. Seni zorlayan seviyede günlük bir bulmaca, egzersiz ve sosyal etkinliklerin yanında iyi bir alışkanlıktır.",
    ],
  ],
  related: ["how-to-play-sudoku", "sudoku-when-stuck", "nonogram-techniques"],
};

export default article;
