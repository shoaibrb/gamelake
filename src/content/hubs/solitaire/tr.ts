import type { HubText } from "../types";

/** solitaire hub, tr (1001 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Spider, FreeCell ve kısa bir mola için birkaç hızlı oyun. Her gün yeni bir el.",
  "chips": [
    "Hepsi",
    "Klasikler",
    "Uzun oyunlar",
    "Kısa oyunlar",
    "Günün eli"
  ],
  "card": {
    "h2": "Bugünün elleri",
    "sub": "Bugün herkese aynı kartlar. Hepsini oyna, serini büyüt",
    "clock": "Yeni eller"
  },
  "special": [
    {
      "h2": "Zorluğu seç",
      "items": [
        {
          "name": "Solitaire, tek kart",
          "line": "Kolay, her seferinde bir kart"
        },
        {
          "name": "Solitaire, üç kart",
          "line": "Eski usul"
        },
        {
          "name": "Spider, 1 renk",
          "line": "Yavaş bir başlangıç"
        },
        {
          "name": "Spider, 2 renk",
          "line": "Çoğu kişinin karar kıldığı yer"
        },
        {
          "name": "Spider, 4 renk",
          "line": "Asıl sınav"
        },
        {
          "name": "FreeCell",
          "line": "Neredeyse her el kazanılır"
        }
      ]
    }
  ],
  "moreH2": "Kart sevenler için daha fazlası",
  "guidesH2": "Solitaire rehberleri"
},
  md: `# Ücretsiz solitaire oyunları

Solitaire tek başına oynadığın kâğıt oyunu, ve sadece bir tane değil. Bu sayfada hepsi var: herkesin bildiği klasik Klondike, vaktin olduğunda Spider, kafa yormak istediğinde FreeCell ve kısa bir mola için birkaç hızlı oyun. Hepsi ücretsiz, indirecek bir şey yok ve telefonda ya da bilgisayarda tarayıcıda çalışıyor.

## Klondike, klasik olan

Çoğu insan solitaire dediğinde Klondike'ı kastediyor, bizim [[solitaire]] oyunumuz da bu. Yedi sütun var; her sütunun ilk kartı açık, gerisi kapalı. Renkleri sırayla dizerek aşağı inersin, kırmızının üstüne siyah, siyahın üstüne kırmızı, ve dizilerin tamamını sütundan sütuna taşıyabilirsin. Her as yukarıdaki temellere çıkar, oradan her rengi astan papaza kadar yükseltirsin. 52 kartın hepsini eve götürdüysen kazandın.

Kolay seviyede desteden kartları tek tek açarsın. Orta ve Zor seviyede üçer üçer açılır, eski usul, bu da desteyi geçmeyi zorlaştırır. Sen de böyle öğrendiysen doğrudan [üç kartlı solitaire](#solitaire-turn-3) ile açılan bir sayfamız var.

## Spider Solitaire, uzun olan

[[spider]] iki deste ve on sütunla oynanır. Kartları temellere tek tek göndermek yerine bir sütunda papazdan asa kadar bütün bir rengi dizersin ve o seri masadan kendiliğinden kalkar. Bunu sekiz kez yaparsan kazandın.

Ne kadar zor olduğu renk sayısına bağlı. [Tek renkli Spider](#spider-1-suit) sakin bir oyun; her kart, kendinden bir büyük her kartın üstüne gider. İki renk, yani Orta seviye, çoğu kişinin karar kıldığı yer. [Dört renkli Spider](#spider-4-suits) ise asıl sınav: bir saat sürebilir ve elde edebileceğin her boş sütuna ihtiyacın olur.

## FreeCell, düşündüren

[[freecell]] baştan bütün kartları açık dağıtır, yani gördüğün şeyde şans yok. Çalışırken bir kartı park etmek için dört boş hücren ve dizmen gereken dört temel var. Neredeyse her el kazanılabilir; bu da onu var olan en adil solitaire yapıyor. Kaybedersen sebebi senin yaptığın bir hamledir ve bir dahakine onu fark edersin.

## Kısa mola için hızlı solitaire oyunları

Vaktin az mı? Bu üçü birkaç dakika sürüyor.

[[pyramid]] kartları bir üçgen şeklinde dizer. Toplamı 13 eden çiftleri al (kız 12, vale 11 sayılır, papaz tek başına gider) ve piramidi en alta kadar temizle.

[[tripeaks]] oyununda üç kart tepesi var. Açık destedeki karttan bir büyük ya da bir küçük olan herhangi bir kartı al ve seriyi olabildiğince uzat. Kazandıran şey uzun seriler.

[[golf]] TriPeaks gibi işliyor ama kartlar beşer kartlık yedi sütunda açık duruyor. Kolay seviyede papaz ile as komşu sayılıyor; Zor seviyede papaz seriyi anında bitiriyor. Kısa ama göründüğünden zor.

## Mahjong Solitaire, taşlı hâli

[[mahjong]] bir kâğıt oyunu değil ama tek başına oynanıyor ve fikir aynı: masayı çift çift temizlemek. Eşleşen iki serbest taş seç, ikisi de gider. Bir taşın üstünde bir şey yoksa ve bir yanı açıksa o taş serbesttir. Bizimki mavi beyaz porselen gibi boyanmış. Taşlar büyük ve okunaklı; takılırsan Hops eşleşen bir çifti gösterir, karıştırma da sıkışan bir masayı yeniden açar.

## Her gün yeni bir el

Buradaki her solitaire oyununun bir günlük eli var. Gece yarısı herkese aynı kartlar geliyor; bugünün elini oynayıp sonra süreni ve hamle sayını bir arkadaşınla karşılaştırabilirsin. Her gün oynarsan serin büyür. [Günlük bulmacalar](@daily) sayfamız hepsini bir arada tutuyor.

Günün eli herkes için aynı olduğu için arkadaşlarla küçük bir yarışa dönüşmesi çok kolay. Sabah kahvenle oynarsın, öğlen bir arkadaşın aynı eli oynar ve akşam kimin daha az hamleyle bitirdiğine bakarsınız. Bir günü kaçırırsan serin hemen bitmiyor: her gün bütün günlük oyunları bitirirsen bir seri kalkanı kazanıyorsun ve kalkan, kaçırdığın bir günü kurtarıyor. Ertesi gece yarısı yeni eller geliyor ve sayaç baştan başlıyor.

## Takıldın mı? Hops'a sor

Hamle göremediğinde Hops'a dokun; sana en iyi hamleyi gösterir ve nedenini anlatır. Amaç öğrenmene yardım etmek, yani bir süre sonra bu hamleleri kendin görmeye başlarsın. Hata yaparsan Geri Al hamleyi geri alır.

## Telefonda solitaire

Solitaire oyunlarımızın hepsi parmakla oynamaya göre yapıldı. Bir karta dokunursan gidebileceği en iyi yere kendiliğinden gider; istersen sürükleyip istediğin yere bırakırsın. Ekran küçük olsa da kartlar büyük kalıyor, çünkü masa telefonun boyuna göre kendini ayarlıyor. Otobüste, kuyrukta ya da kahve molasında bir eli bitirip kaldığın yerden çıkabilirsin; yarım kalan oyun sen dönene kadar bekliyor. İnternetin yoksa da sorun değil: oyunu bir kez indirirsen çevrimdışı da oynayabilirsin.

## Rekorlar ve seriler

Bir hesap açarsan en iyi sürelerin ve günlük serilerin her cihazda seninle gelir. Her oyunun kendi sıralama tablosu var; günün elinde herkes aynı kartlarla oynadığı için oradaki sıralama gerçekten adil. Hops'tan yardım aldığın eller alıştırma sayılıyor ve tabloya girmiyor, böylece tablodaki her süre gerçek bir oyuncunun kendi başına yaptığı süre oluyor.

## İlk hangi solitaire oyunu?

- Sadece kâğıt oynamak istiyorsun: Kolay seviyede [[solitaire]].
- Yarım saatin ve bir bardak çayın var: iki renkli [[spider]].
- Yeterince düşünürsen kazanabileceğin bir oyun seviyorsun: [[freecell]].
- Otobüste beş dakika: [[tripeaks]] ya da [[pyramid]].
- Kart yerine taş tercih ediyorsun: [[mahjong]].

## Birkaç ipucu

**Klondike:** önce kapalı kartları aç. Bir kartı açan hamle, kartları sadece yer değiştiren hamleden neredeyse her zaman daha iyidir.

**Klondike:** boş bir sütunu herhangi bir kartla doldurmak için acele etme. Onu bir papaz için sakla, tercihen altında işe yarar bir dizi olan bir papaz için.

**Spider:** fırsat buldukça aynı renkte diz. Karışık renkli diziler ilerleme gibi görünür ama onları tek parça taşıyamazsın.

**FreeCell:** doldurduğun her boş hücre bir sonraki hamleyi zorlaştırır. Bir kartı park etmeden önce birkaç hamle ilerisini düşün.

**TriPeaks:** seçme şansın olduğunda kapalı bir kartı açan kartı al. Daha çok açık kart daha uzun seri demek.

## Sık sorulanlar

**Bu solitaire oyunları ücretsiz mi?**
Evet. Hepsi ücretsiz ve hesap gerekmiyor. En iyi sürelerini ve serilerini her cihazda saklamak istersen bir hesap aç.

**Solitaire, Spider ve FreeCell arasındaki fark ne?**
Solitaire (Klondike) kapalı kartlarla ve tek desteyle oynanır. Spider iki deste kullanır ve sütunlarda bütün renkleri dizersin. FreeCell baştan bütün kartları gösterir ve kart park etmek için dört hücre verir, yani neredeyse tamamen beceri.

**En zor solitaire hangisi?**
Dört renkli Spider kazanması en uzun süren oyun. Üçer kart açılan Klondike ise kazanması en zor olan, çünkü bazı ellerin çözümü hiç yok.

**Her solitaire eli kazanılabilir mi?**
Her Klondike eli değil. İstisna FreeCell: doğru hamlelerle neredeyse her el kazanılır.

**Solitaire telefonda çalışıyor mu?**
Evet. Bir karta dokunarak en iyi yere gönderebilir ya da sürükleyip istediğin yere bırakabilirsin. Her oyun fareyle olduğu kadar parmakla da çalışıyor.`,
};
export default text;
