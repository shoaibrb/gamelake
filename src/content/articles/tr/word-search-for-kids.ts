import type { TranslatedArticle } from "../types";

/**
 * The Easy puzzle is a real one from GameLake's Turkish generator (theme: Hayvanlar), made with
 * generate("tr", "easy", mulberry32(3), 1) from src/games/wordsearch/engine.ts.
 */

const article: TranslatedArticle = {
  source: "word-search-for-kids",
  slug: "cocuklar-icin-kelime-avi",
  game: "wordsearch",
  title: "Çocuklar İçin Kelime Avı: Anne Babalara ve Öğretmenlere İpuçları",
  seoTitle: "Çocuklar İçin Kelime Avı: Veli ve Öğretmenlere | GameLake",
  description:
    "Kelime avı bulmacaları çocuklarla nasıl kullanılır: neyi çalıştırır, hangi seviye hangi okura uyar, cevabı vermeden nasıl yardım edilir ve sınıf fikirleri.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Kelime avı (kelime bulmaca), çocuklara **harfleri tanıma**, kelimelerin nasıl **yazıldığını** fark etme, **dikkatle tarama** ve bir işe sebat etme konusunda baskısız bir alıştırma sunar. Bulmacayı çocuğa göre seç: kelimelerin yalnızca yatay ve dikey gittiği küçük tablolarla başla, kendine güveni arttıkça çaprazları ve ters kelimeleri ekle. Kelimeler hakkında da konuş; böylece bulmaca harf eşleştirmenin yanında kelime dağarcığını da geliştirir.",
  sections: [
    {
      heading: "Çocuklar kelime avında neyi çalıştırır",
      blocks: [
        {
          type: "ul",
          items: [
            "**Harf tanıma.** Bir harf tablosunda bir Ç bulmak, onu C'den, O'dan ve Ö'den tekrar tekrar ayırmak demektir.",
            "**Yazım kalıpları.** Bir kelimeyi bulmak için çocuğun harflerini sırasıyla aklında tutup tek tek kontrol etmesi gerekir. Bunu sık yapmak, -LIK ekleri ya da çift harfler gibi yaygın kalıpları daha tanıdık kılar.",
            "**Dikkatli bakmak.** Bir tabloyu sıra sıra süpürmek, etrafa göz gezdirmek yerine düzenli tarama alıştırmasıdır.",
            "**Sebat.** Son kelime her zaman en zorudur. Birkaç dakika aradıktan sonra onu bulmak küçük ama gerçek bir başarıdır.",
            "Sohbet eklersen **kelime dağarcığı**. Temalı bir liste (hayvanlar, hava durumu, meyveler) her kelimenin ne anlama geldiğini konuşmak için doğal bir fırsattır.",
          ],
        },
        {
          type: "p",
          text: "Sınırlar konusunda dürüst olmakta fayda var. Bir çocuk, kelimeyi okuyamadan ya da anlamını bilmeden harf şekillerini eşleştirerek bulabilir. Kelime avı okuma ve yazım alıştırmasını destekler; birlikte okumanın, ses temelli okuma öğretiminin ya da yazmanın yerini tutmaz. Aşağıdaki fikirler her bulmacadan daha fazla öğrenme çıkarmak üzerine.",
        },
      ],
    },
    {
      heading: "Doğru seviyeyi seçmek",
      blocks: [
        {
          type: "p",
          text: "Seviyeyi yalnızca yaşa göre değil, çocuğun yapabildiklerine göre seç. Fazla zor bir bulmaca birkaç dakika içinde hayal kırıklığına döner; biraz kolay olan ise özgüven kazandırır.",
        },
        {
          type: "table",
          head: ["Çocuk...", "Dene", "Neden"],
          rows: [
            [
              "Hâlâ harfleri öğreniyorsa",
              "Kolay, birlikte",
              "Küçük 8×8 tablo, 6 kelime, yalnızca yatay ve dikey. Önce her kelimeyi yüksek sesle okuyun.",
            ],
            [
              "Kısa kelimeleri okuyabiliyorsa",
              "Kolay, tek başına",
              "Kelimeler onun okuduğu yönde gider (soldan sağa, yukarıdan aşağı).",
            ],
            [
              "Kendinden emin bir okursa",
              "Orta",
              "8 kelimeli ve çaprazlı 10×10 tablo. İyi bir sonraki adım.",
            ],
            [
              "Gerçek bir meydan okumaya hazırsa",
              "Zor",
              "Ters yönler dahil sekiz yöne giden 11 kelimeli 12×12 tablo.",
            ],
          ],
          caption: "GameLake'in üç seviyesi.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: [
              "MTTRTRZT",
              "AAÇATYÜR",
              "YVNRAĞRN",
              "MŞŞTNŞAK",
              "UAYĞSEFO",
              "NNAAMAAA",
              "PENGUENL",
              "PNPANDAA",
            ],
            found: [
              ["0,0", "5,0"],
              ["0,6", "5,6"],
              ["6,0", "6,6"],
            ],
          },
          alt: "Hayvanlar temalı 8'e 8'lik bir Kolay kelime avı. MAYMUN ve ZÜRAFA aşağı doğru, PENGUEN yatay olarak işaretli. TAVŞAN, KOALA ve PANDA hâlâ saklı.",
          caption:
            "Kolay bir Hayvanlar bulmacası: MAYMUN, ZÜRAFA ve PENGUEN bulundu; TAVŞAN, KOALA ve PANDA sırada. Kolay'da kelimeler yalnızca yatay ya da dikey gider.",
        },
      ],
    },
    {
      heading: "Cevabı vermeden nasıl yardım edilir",
      blocks: [
        {
          type: "p",
          text: "Amaç, bulanın çocuk olmasıdır. Onu yeniden harekete geçirecek en küçük dürtüyü ver:",
        },
        {
          type: "ol",
          items: [
            "**Kelimeyi söyleyin ve birlikte heceleyin.** \"Koala: K, O, A, L, A.\" Pek çok çocuk yanlış harfleri aradığı için takılır.",
            "**Kelimedeki bir ipucunu göster.** \"Koala'da bir O var. Tabloda tek bir O var, bulabilir misin?\"",
            "**Alanı daralt.** \"Sağ yarıda bir yerde.\" Sonra \"Bu sütunda.\"",
            "Son adım olarak **ilk harfi göster.** GameLake'te **İpucu** düğmesi tam olarak bunu yapar: henüz bulunmamış bir kelimenin ilk harfini halkayla işaretler. Her bulmacada üç tane var.",
          ],
        },
        {
          type: "tip",
          text: "Dokunmatik ekranda küçük çocuklara dokunma yöntemini göster: ilk harfe, sonra son harfe dokun. Küçük parmaklar için kelimenin üzerinden sürüklemekten daha kolaydır.",
        },
      ],
    },
    {
      heading: "Sınıf için fikirler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Isınma ya da erken bitirenler için etkinlik.** Bir bulmaca birkaç dakika sürer, ilk seferden sonra açıklama gerektirmez ve sessizdir.",
            "**Önce listeyi okuyun.** Aramadan önce her kelimeyi sınıfça yüksek sesle okuyun ve yeni olanları konuşun.",
            "**Yazıyla devam edin.** Öğrencilerden buldukları kelimelerden üçünü kullanarak bir cümle yazmalarını ya da kelimeleri harf veya hece sayısına göre sıralamalarını isteyin.",
            "**Eşler.** Bir çocuk bulur, diğeri yazımı harf harf kontrol eder, sonra yer değiştirirler.",
            "**Kendinizinkini yapın.** Öğrencilerin bu haftanın yazım kelimeleriyle kareli kâğıda bir arkadaşları için bulmaca hazırlamasına izin verin. Kelimeleri tabloya yazmak başlı başına iyi bir yazım alıştırmasıdır.",
            "**Dil öğrenenler.** GameLake'in kelime avı İngilizce, İspanyolca, Portekizce, Türkçe, Fransızca ve Almanca olarak, her biri kendi kelime listeleriyle sunuluyor; yani aynı etkinlik bir yabancı dil dersinde de işe yarar.",
          ],
        },
      ],
    },
    {
      heading: "Ev için fikirler",
      blocks: [
        {
          type: "ul",
          items: [
            "**İlk bulmacayı birlikte yapın,** sırayla birer kelime bulun, sonra tek başına bir tane denemesine izin verin.",
            "**Küçük bir günlük alışkanlık yapın.** GameLake'in herkes için aynı olan ve gece yarısı değişen bir Günlük bulmacası var; böylece bir kardeşle ya da büyükanne büyükbabayla paylaşılabilir.",
            "**Tema hakkında konuşun.** Bir Hayvanlar bulmacasından sonra en çok hangi hayvanı görmek istediğini ya da hangisinin en büyük olduğunu sorun.",
            "**Hızı değil, emeği fark edin.** \"Sonuncuyu bulana kadar aramaya devam ettin\" demek, küçük bir çocuk için bir süreden daha anlamlıdır.",
          ],
        },
      ],
    },
    {
      heading: "Kısa ve ekran dostu tutmak",
      blocks: [
        {
          type: "p",
          text: "Kolay bir bulmaca genellikle birkaç dakika sürer, bu da kısa oturumlara uyar. GameLake'in kelime avı indirme ve hesap gerektirmeden tarayıcıda oynanır. Temalar arasında göl hayatı, hayvanlar, meyveler, hava durumu, sporlar ve evdeki eşyalar var; her bulmaca yeniden oluşturulur, yani her zaman taze bir tane vardır.",
        },
        {
          type: "p",
          text: "Daha hızlı olmak isteyen büyük çocuklarla [kelime avı nasıl oynanır](/tr/rehberler/kelime-avi-nasil-oynanir/) rehberimizi paylaşın.",
        },
      ],
    },
  ],
  faq: [
    [
      "Kelime avı çocuklar için faydalı mı?",
      "Harf tanıma, yazım kalıpları, dikkatli tarama ve sebat için işe yarar, baskısız bir alıştırma yoludur. Kelimeleri okumanın ve konuşmanın yerine değil, yanında en iyi sonucu verir.",
    ],
    [
      "Kelime avı hangi yaş için uygun?",
      "Yaştan çok çocuğun okumasına bağlıdır. Harflerini bilen çocuklar yardımla kolay, yatay ve dikey bir bulmacayı yapabilir; kendinden emin okurlar çaprazlara ve ters kelimelere geçebilir.",
    ],
    [
      "Kelime avı yazıma yardımcı olur mu?",
      "Bir kelimenin harflerini sırasıyla aklında tutma ve tek tek kontrol etme alıştırması sağlar; bu da yazım kalıplarını daha tanıdık hale getirebilir. Sonradan kelimeleri yazmak buna katkıda bulunur.",
    ],
    [
      "Bir çocuk için kelime avını nasıl kolaylaştırırım?",
      "Kelimelerin yalnızca yatay ve dikey gittiği küçük bir tablo seç, kelimeleri önce yüksek sesle oku ve alan ya da ilk harf gibi küçük ipuçları ver.",
    ],
    [
      "GameLake'in kelime avı ücretsiz mi?",
      "Evet. İndirme ya da hesap gerekmeden tarayıcıda ücretsiz; altı dilde ve her gün yeni bir Günlük bulmacayla.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "how-to-do-a-crossword-puzzle",
    "how-to-do-a-jigsaw-puzzle-faster",
  ],
};

export default article;
