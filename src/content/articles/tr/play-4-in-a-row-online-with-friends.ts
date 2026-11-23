import { C4_BLOCK, C4_CENTRE, C4_DOUBLE } from "../en/play-4-in-a-row-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-4-in-a-row-online-with-friends",
  slug: "4-tas-online",
  game: "connect4",
  title: "4 Taş online: arkadaşınla nasıl oynanır?",
  seoTitle: "4 Taş online: arkadaşınla nasıl oynanır? | GameLake",
  description:
    "4 Taş'ı arkadaşınla online oyna: bağlantıyı gönder, oyun onun telefonunda ya da bilgisayarında başlasın. Hızlı eşleşme, 45 saniyelik süre, ipuçları.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "4 Taş'ı arkadaşınla online oynamak için GameLake'te [4 Taş](/tr/oyunlar/4-tas/) oyununu aç, **Çevrimiçi**'ye dokun, **Arkadaşınla oyna**'yı seç ve bağlantıyı arkadaşına gönder. Arkadaşın bağlantıyı açtığı anda oyun başlar; telefonda da bilgisayarda da çalışır. Sırayla pul bırakırsınız, her hamle için **45 saniyelik** bir süre vardır ve dört pulunu yan yana ilk getiren kazanır. Ücretsizdir, ikinizin de hesap açması gerekmez.",
  sections: [
    {
      heading: "Arkadaşını adım adım davet et",
      blocks: [
        {
          type: "p",
          text: "4 Taş, birçok kişinin Connect 4 olarak da bildiği klasik pul bırakma oyunudur. GameLake'te kaplumbağa Hops'a karşı, aynı ekranda bir arkadaşına karşı ya da başka bir yerdeki arkadaşınla online bir masada oynayabilirsin:",
        },
        {
          type: "ol",
          items: [
            "[4 Taş](/tr/oyunlar/4-tas/) oyununu aç ve Kolay, Orta, Zor ve 2 oyuncu seçeneklerinin yanındaki **Çevrimiçi**'ye dokun.",
            "**Arkadaşınla oyna**'yı seç. GameLake özel bir masa açar ve bir bağlantı gösterir.",
            "Bağlantıyı herhangi bir mesaj uygulamasıyla göndermek için **Paylaş**'a ya da **Bağlantıyı kopyala**'ya dokun. Arkadaşının gördüğü önizleme aşağı yukarı şöyledir: \"Pebble204 seni 4 Taş oynamaya davet etti\".",
            "Arkadaşın bağlantıya dokunur ve kendi tarayıcısında doğrudan masana oturur.",
            "Oyun hemen başlar. İlk hamleyi sen yaparsın; sonraki her oyunda ilk hamle sırası değişir.",
          ],
        },
        {
          type: "tip",
          text: "Yan yana mı oturuyorsunuz? O zaman internete hiç gerek yok: **2 oyuncu**'yu seçin ve her hamlede telefonu birbirinize uzatın.",
        },
      ],
    },
    {
      heading: "Online 4 Taş nasıl işler?",
      blocks: [
        {
          type: "table",
          head: ["", "Online 4 Taş"],
          rows: [
            ["Tahta", "7 sütun × 6 sıra, standart tablo"],
            ["Hamle başına süre", "45 saniye"],
            ["Süre biterse", "Oyunu rakip kazanır"],
            ["Bağlantı koparsa", "Geri dönmek için 30 saniye"],
            ["Oyundan sonra", "İkiniz de Rövanş'a basarsınız; masa skoru tutar"],
            ["Sıralama", "İnsanlara karşı galibiyetler Çevrimiçi sekmesine yazılır"],
          ],
          caption: "Kurallar Hops'a karşı oyunla birebir aynı; yeni olan sadece süre.",
        },
        {
          type: "p",
          text: "Şu an müsait bir arkadaşın yok mu? **Hızlı eşleşme**'yi seç, GameLake seni oyun arayan bir sonraki kişiyle eşleştirsin. **20 saniye** içinde kimse gelmezse yerine Hops oturur, yani yine de oynarsın.",
        },
      ],
    },
    {
      heading: "İnsanlara karşı kazandıran üç alışkanlık",
      blocks: [
        {
          type: "p",
          text: "Arkadaşlar bilgisayardan farklı hatalar yapar, ama şu üç alışkanlık neredeyse herkesi yener.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: C4_CENTRE,
              alt: "Ortadaki sütunun en altındaki tek bir kırmızı pul dışında boş bir 4 Taş tablosu; ortadaki sütunun üstünde bir ok var.",
              caption: "1. Ortadan başla. Ortadaki sütun, diğer sütunlardan daha çok dörtlü çizginin parçasıdır.",
            },
            {
              diagram: C4_BLOCK,
              alt: "Sarının en alt sırada, dördüncü sütundan altıncıya yan yana üç pulu var; o sıranın ucundaki yedinci sütundaki yer hâlâ boş. Yedinci sütunun üstündeki ok, kırmızının pulunu nereye bırakması gerektiğini gösteriyor.",
              caption: "2. Her hamleden önce tehditlere bak. Sarının tek bir pula ihtiyacı var: hemen kapat.",
            },
            {
              diagram: C4_DOUBLE,
              alt: "Kırmızının en alt sırada iki ucu da boş, yan yana üç pulu var; iki boş yer de kazanma yeri olarak işaretli ve birinci ile beşinci sütunların üstünde oklar var.",
              caption: "3. Aynı anda iki tehdit kur. Kırmızı iki uçtan da kazanabilir; sarı sadece birini kapatabilir.",
            },
          ],
        },
        {
          type: "p",
          text: "Daha fazlasını mı istiyorsun? [4 Taş'ta nasıl kazanılır](/tr/rehberler/4-tas-nasil-kazanilir/) rehberi tek ve çift sıradaki tehditleri anlatıyor; [yeni başlayanlar için kurallar](/tr/rehberler/4-tas-nasil-oynanir/) da çaprazlar, beraberlik ve ilk kimin başladığıyla ilgili her soruyu yanıtlıyor.",
        },
      ],
    },
    {
      heading: "Ücretsiz, üyeliksiz ve çocuklar için güvenli",
      blocks: [
        {
          type: "p",
          text: "Online oyunlar ücretsizdir ve üye olman gerekmez: GameLake ilk oynadığında her oyuncuya bir misafir adı verir. Açık sohbet yoktur; sadece \"👋 Selam!\", \"👍 Güzel hamle!\" ve \"🤝 İyi oyundu!\" gibi altı sevimli emoji vardır. Bu yüzden çocukların dedeleri, nineleri ya da sınıf arkadaşlarıyla oynaması için güvenli bir yoldur. İlerlemeni başka bir cihazda sürdürmek istersen sonradan hesap açabilirsin.",
        },
      ],
    },
  ],
  faq: [
    [
      "4 Taş'ı arkadaşımla online oynayabilir miyim?",
      "Evet. GameLake'te 4 Taş'ı aç, Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açınca oyun başlar.",
    ],
    [
      "Online 4 Taş ücretsiz mi?",
      "Evet. Telefonda, tablette ve bilgisayarda her tarayıcıda ücretsizdir; indirme ve hesap gerekmez.",
    ],
    [
      "Her hamle için ne kadar sürem var?",
      "45 saniye. Kalan saniyeler, sırası gelen oyuncunun yanında geri sayar. Süre biterse oyunu rakip kazanır.",
    ],
    [
      "Tanımadığım biriyle de oynayabilir miyim?",
      "Evet. Hızlı eşleşme'yi seçersen oyun arayan bir sonraki kişiyle oynarsın. 20 saniye içinde kimse gelmezse kaplumbağa Hops rakibin olur.",
    ],
    [
      "Online oyunda ilk kim başlar?",
      "İlk oyuna daveti gönderen oyuncu başlar. Sonraki her oyunda ilk hamle sırası değişir, böylece rövanşlar adil kalır.",
    ],
  ],
  related: ["how-to-play-four-in-a-row", "how-to-win-connect-4", "play-sea-battle-online-with-friends"],
};

export default article;
