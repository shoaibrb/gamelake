import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-groups-strategy",
  slug: "kelime-gruplari-taktikleri",
  game: "groups",
  title: "Kelime Grupları Taktikleri: Her Tahtayı Çözmenin Yolu",
  seoTitle: "Kelime Grupları Taktikleri ve İpuçları | GameLake",
  description:
    "Kelime bağlantı oyunları için taktikler: tek gruba uyan kelime, tuzakları saymak, boşluk denemek ve kelimelerin içine bakmak.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Kelime gruplama oyununda en iyi taktik, benzeyen ilk dört kelimeyi göndermek yerine **sadece tek bir gruba ait olabilecek bir kelime bulup** grubu onun etrafında kurmaktır. Bir gruba **beş veya daha fazla kelime** uyuyorsa, biri başka gruba ait bir tuzaktır. En zor gruplar için **her kelimeyi bir boşlukla dene** (___ BALIĞI, ___ TAŞI) ve **uzun kelimelerin içine bak**, daha kısa kelimeler saklıyor olabilirler.",
  sections: [
    {
      heading: "1. Gördüğün ilk dördü gönderme",
      blocks: [
        {
          type: "p",
          text: "Bariz grup çoğunlukla bir tuzaktır. Tahtayı hazırlayanlar, en kolay kategoriye uyan beş altı kelime koyar ki biri daha zor bir grubun yerini çalsın. Göndermeden önce gördüğün gruba **uyabilecek bütün kelimeleri listele**. Tam dört taneyse devam et. Beş taneyse düşünmeye devam.",
        },
      ],
    },
    {
      heading: "2. Tek yuvası olan kelimeyle başla",
      blocks: [
        {
          type: "p",
          text: "Garip kelimeyi ara: ilk bakışta **hiçbir şeye** ya da sadece bir şeye uymayan kelime. Genellikle turuncu ya da mor gruba aittir. Tahtadaki başka üç kelimeyle ortak ne olabileceğini sor kendine; grup çoğu zaman ortaya çıkar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["MEZAR", "SOĞAN", "TESTERE", "KLAVYE", "DEĞİRMEN", "FERMUAR", "HAVUÇ", "ÇARK", "BİLGİSAYAR", "BİBER", "BÖBREK", "TARAK", "KUMANDA", "KİLOMETRE", "SARIMSAK", "PİYANO"],
            picked: ["FERMUAR"],
            mistakes: 0,
          },
          alt: "4'e 4 bir tahta: MEZAR, SOĞAN, TESTERE, KLAVYE, DEĞİRMEN, FERMUAR, HAVUÇ, ÇARK, BİLGİSAYAR, BİBER, BÖBREK, TARAK, KUMANDA, KİLOMETRE, SARIMSAK, PİYANO. FERMUAR yeşille seçili.",
          caption: "FERMUAR neredeyse hiçbir yere uymuyor… «dişleri var» dışında. Diğerlerini ara: TESTERE, ÇARK, TARAK… ve SARIMSAK?",
        },
      ],
    },
    {
      heading: "3. Adayları say",
      blocks: [
        {
          type: "p",
          text: "Bir grubun dörtten fazla adayı varsa, fazlası başka bir gruba aittir. Yukarıdaki tahtada FERMUAR, TESTERE, ÇARK, TARAK **ve** SARIMSAK'ın (sarımsak dişi) dişi var: dört kişilik bir grup için beş aday. Demek ki biri tuzak.",
        },
        {
          type: "p",
          text: "Hangisi? Tuşlulardan (KLAVYE, BİLGİSAYAR, KUMANDA, PİYANO) ve ___ TAŞI'ndan (MEZAR, DEĞİRMEN, BÖBREK, KİLOMETRE) sonra kalana bak: **sebze** olan SOĞAN, HAVUÇ ve BİBER'in bir dördüncüye ihtiyacı var. SARIMSAK da sebze, yani oraya gider; dişliler de FERMUAR, TESTERE, ÇARK ve TARAK olur. Her grupta hangi kelimenin fazla olduğunu bulmak zor tahtaların anahtarıdır.",
        },
        {
          type: "tip",
          text: "Tahta zorlaşınca adayları not al. Aynı başlığın altında beş kelime görmek tuzağı göze sokar.",
        },
      ],
    },
    {
      heading: "4. Önüne ve arkasına bir kelime dene",
      blocks: [
        {
          type: "p",
          text: "Boşluk doldurma grupları (GameLake'te turuncu) en çok gözden kaçanlardır. Her kelimeyi önüne ya da arkasına sık kullanılan bir kelimeyle söyle: ___ BALIĞI, ___ YAĞI, ___ TAŞI, BAŞ___. Birden üç dört kelime bir ifade oluşturuyorsa buldun demektir.",
        },
        {
          type: "table",
          head: ["Dene…", "Uyabilecek kelimeler"],
          rows: [
            ["___ BALIĞI", "KILIÇ, JAPON, KEDİ, AY, PALYAÇO"],
            ["___ YAĞI", "ZEYTİN, AYÇİÇEK, FINDIK, MAKİNE"],
            ["___ TAŞI", "MEZAR, DEĞİRMEN, BÖBREK, KİLOMETRE"],
            ["BAŞ___", "KENT, ÖRTÜ, PARMAK, HEKİM"],
          ],
          caption: "Türkçe tahtalarda sık görülen boşluklar.",
        },
      ],
    },
    {
      heading: "5. Uzun kelimelerin içine bak",
      blocks: [
        {
          type: "p",
          text: "Mor grup genellikle bir kelime oyunudur: saklı bir kelime, bir sayı, bir harf. Hiçbir yere uymayan uzun kelimeler en iyi ipucudur. Yavaşça oku ve içlerinde daha kısa kelimeler ara: sa**AT**, **KUŞ**ak, **FİL**e ve k**AYI**sı hayvan saklar. Başka kelime oyunu grupları tersten okununca da aynı olan kelimeleri (KAZAK, KABAK, KEPEK) kullanır.",
        },
      ],
    },
    {
      heading: "6. Kolay grubu başta değil sonda çöz",
      blocks: [
        {
          type: "p",
          text: "Ters gibi gelir, ama tuzak içerme ihtimali en yüksek olan en kolay kategoridir. Önce en zor grubu bulursan, kolay olan sonunda kendiliğinden çözülür, çünkü sadece dört kelime kalır. Emin değilsen, rengi ne olursa olsun **tam dört** net adayı olan grubu çöz.",
        },
      ],
    },
    {
      heading: "7. «Bir tane kaldı!»dan yararlan",
      blocks: [
        {
          type: "p",
          text: "«Bir tane kaldı!» dört kelimenden üçünün doğru olduğunu söyler. Kelimeleri rastgele değiştirme: dördünden hangisinin başka bir gruba da ait olabileceğini ve onun yerine hangi boştaki kelimenin geçebileceğini düşün. Düşünülmüş bir değişiklik, körlemesine üç denemeden iyidir.",
        },
      ],
    },
    {
      heading: "8. Karıştır ve yeniden bak",
      blocks: [
        {
          type: "p",
          text: "Gözler yan yana duran kelimeleri gruplar. **Karıştır** kelimelerin yerini değiştirip sahte desenleri bozar. Hâlâ takıldıysan **Öğret**'e bas: Hops, senin yerine çözmeden kalan en kolay grubu söyler ve kelimelerinden birini verir.",
        },
        {
          type: "p",
          text: "Oyuna yeni misin? [Kelime Grupları nasıl oynanır](/tr/rehberler/kelime-gruplari-nasil-oynanir/) rehberiyle başla ya da [şimdi bir tahta oyna](/tr/oyunlar/kelime-gruplari/). Her gün yeni bir günlük tahta var.",
        },
      ],
    },
  ],
  faq: [
    [
      "Kelime bağlantı oyunları için en iyi taktik nedir?",
      "Sadece bir gruba uyan bir kelime bulup oradan başlamak, her gruba kaç kelimenin uyduğunu saymak ve barizi göndermeden önce boşluk doldurma ve saklı kelime gruplarını aramak.",
    ],
    [
      "Tuzak nasıl anlaşılır?",
      "Bir gruba beş veya daha fazla kelime uyuyorsa biri başka gruba aittir. Ona ihtiyaç duyan grubu bul, fazla olan kelime kendiliğinden belli olur.",
    ],
    [
      "En zor grup hangisi?",
      "Genellikle kelime oyunu grubu (GameLake'te mor): saklı kelimeler, tersten okunuşu aynı olanlar ve benzeri oyunlar. Ardından boşluk doldurma (turuncu) gelir.",
    ],
    [
      "Emin değilken tahmin etmeli miyim?",
      "Ancak seçenekleri daralttıysan. Dört hata hakkın var; bir şey öğreten bir deneme («Bir tane kaldı!» gibi) değebilir, ama rastgele denemeler hızla tükenir.",
    ],
  ],
  related: ["how-to-play-word-groups", "how-to-unscramble-words", "5-letter-word-game-strategy", "best-starting-words"],
};

export default article;
