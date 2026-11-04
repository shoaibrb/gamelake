import { CHESS_OPENING, CHESS_START } from "../en/play-chess-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-chess-online-with-friends",
  slug: "arkadasla-online-satranc",
  game: "chess",
  title: "Arkadaşınla online satranç nasıl oynanır?",
  seoTitle: "Arkadaşınla online satranç nasıl oynanır? | GameLake",
  description:
    "Arkadaşınla ücretsiz online satranç oyna: bağlantıyı gönder, her hamle için 90 saniye, her oyunda renk değişir. Hesap ve indirme gerekmez.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Arkadaşınla online satranç oynamak için GameLake'te [Satranç](/tr/oyunlar/satranc/) oyununu aç, **Çevrimiçi**'ye dokun, **Arkadaşınla oyna**'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açtığı anda oyun başlar. Her hamle için **90 saniyelik** bir süre vardır, renkler her oyunda değişir ve bütün kuralları (rok, geçerken alma, terfi) oyun senin yerine kontrol eder. Ücretsizdir, ikinizin de hesap açması gerekmez.",
  sections: [
    {
      heading: "Arkadaşını adım adım davet et",
      blocks: [
        {
          type: "ol",
          items: [
            "[Satranç](/tr/oyunlar/satranc/) oyununu aç ve Kolay, Orta, Zor ve 2 oyuncu seçeneklerinin yanındaki **Çevrimiçi**'ye dokun.",
            "**Arkadaşınla oyna**'yı seç. GameLake özel bir masa açar ve bir bağlantı gösterir.",
            "Bağlantıyı herhangi bir mesaj uygulamasıyla göndermek için **Paylaş**'a ya da **Bağlantıyı kopyala**'ya dokun. Önizleme aşağı yukarı şöyledir: \"Comet562 seni satranç oynamaya davet etti\".",
            "Arkadaşın bağlantıya dokunur ve telefondan ya da bilgisayardan, kendi tarayıcısında masana oturur.",
            "Oyun hemen başlar. Bu oyunda hangi rengin sende olduğunu Hops söyler; tahta dönerek senin taşlarını hep alta getirir.",
          ],
        },
        {
          type: "diagram",
          diagram: CHESS_START,
          alt: "Başlangıç pozisyonunda bir satranç tahtası; d1'deki beyaz vezir ve e1'deki beyaz şah vurgulu.",
          caption: "Alışılmış başlangıç: vezir kendi renginde (d1), şah hemen yanında. İlk hamleyi beyaz yapar.",
        },
      ],
    },
    {
      heading: "Online satranç nasıl işler?",
      blocks: [
        {
          type: "table",
          head: ["", "Online satranç"],
          rows: [
            ["Hamle başına süre", "90 saniye"],
            ["Süre biterse", "Oyunu rakip kazanır"],
            ["Renkler", "Her oyunda değişir, böylece rövanşlar adil kalır"],
            ["Kurallar", "Bütün kurallar: rok, geçerken alma, terfi, pat"],
            ["Beraberlik", "Pat, üç kez aynı pozisyon, 50 hamle kuralı, mat için yetersiz taş"],
            ["Bağlantı koparsa", "Geri dönmek için 30 saniye"],
            ["Oyundan sonra", "İkiniz de Rövanş'a basarsınız; masa skoru tutar"],
          ],
          caption: "Bu bir hamle saati, oyun saati değil: oyun ne kadar uzarsa uzasın, her hamle için 90 saniye.",
        },
        {
          type: "p",
          text: "Şu an müsait bir arkadaşın yok mu? **Hızlı eşleşme** seni satranç oynamak isteyen bir sonraki kişiyle eşleştirir. **20 saniye** içinde kimse gelmezse yerine kurbağa Hops oturur. Gerçek kişilere karşı kazandığın oyunlar, tahtanın altındaki sıralamanın **Çevrimiçi** sekmesine yazılır.",
        },
        {
          type: "tip",
          text: "Aynı masada mı oturuyorsunuz? Bunun yerine **2 oyuncu**'yu seçin: tek ekranda tek tahtayı paylaşırsınız ve süre olmaz.",
        },
      ],
    },
    {
      heading: "Başlamak için kolay bir açılış",
      blocks: [
        {
          type: "p",
          text: "Sen de arkadaşın da daha öğreniyorsanız şu ilk hamleler taşlarını hızla oyuna sokar ve yanlış gitmesi zordur: merkeze bir piyon, merkeze doğru bir at, sonra zayıf f7 karesine nişan alan bir fil.",
        },
        {
          type: "diagram",
          diagram: CHESS_OPENING,
          alt: "1. e4 e5 2. Af3 Ac6 3. Fc4 sonrası bir satranç tahtası. e4'teki beyaz piyon, f3'teki at ve c4'teki fil vurgulu; c4'teki filden f7'deki siyah piyona bir ok var.",
          caption: "1. e4 e5 2. Af3 Ac6 3. Fc4 sonrası: piyon, at ve fil oyunda, fil de f7'ye bakıyor.",
        },
        {
          type: "p",
          text: "f7'ye kurulan dört hamlelik tuzağa, yani [çoban matına](/tr/rehberler/4-hamlede-mat-coban-mati/) dikkat et. Masada hatırlatmaya ihtiyacı olan varsa [satranç taşlarının nasıl hareket ettiğine](/tr/rehberler/satranc-taslari-nasil-hareket-eder/) birlikte göz atın.",
        },
      ],
    },
    {
      heading: "Ücretsiz, üyeliksiz ve çocuklar için güvenli",
      blocks: [
        {
          type: "p",
          text: "GameLake'te online satranç ücretsizdir ve üyelik gerektirmez: her oyuncu ilk oynadığında kendiliğinden bir misafir adı alır. Açık sohbet yoktur; sadece \"👋 Selam!\", \"👍 Güzel hamle!\" ve \"🤝 İyi oyundu!\" gibi altı sevimli emoji vardır. Bu yüzden bir çocuğun dedesiyle, ninesiyle ya da okuldan bir arkadaşıyla oynaması için güvenli bir yoldur. İlerlemeni başka bir cihazda sürdürmek istersen sonradan hesap açabilirsin.",
        },
      ],
    },
  ],
  faq: [
    [
      "Arkadaşımla ücretsiz online satranç oynayabilir miyim?",
      "Evet. GameLake'te Satranç oyununu aç, Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açınca oyun başlar.",
    ],
    [
      "Üye olmamız gerekiyor mu?",
      "Hayır. GameLake her oyuncuya otomatik olarak bir misafir adı verir. İlerlemeni başka bir cihazda sürdürmek istersen sonradan hesap açabilirsin.",
    ],
    [
      "Her hamle için ne kadar sürem var?",
      "Her hamle için 90 saniye. Süre biterse oyunu rakip kazanır.",
    ],
    [
      "Beyazla kim oynar?",
      "Renkler her oyunda değişir. Beyaz mı siyah mı olduğunu oyunun başında Hops söyler; ilk hamleyi her zaman beyaz yapar.",
    ],
    [
      "Online oyunda hamle geri alınır mı?",
      "Hayır. Geri al yalnızca Hops'a karşı Kolay ve Orta seviyede kullanılabilir. Bir insana karşı her hamle sayılır.",
    ],
  ],
  related: ["how-chess-pieces-move", "how-to-set-up-a-chess-board", "how-to-win-chess-in-4-moves"],
};

export default article;
