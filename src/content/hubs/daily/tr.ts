import type { HubText } from "../types";

/** daily hub, tr (1001 words of copy). */
const text: HubText = {
  ...{
  "lead": "Her gün herkes için aynı olan yeni bir bulmaca seti. Serini sürdür ve arkadaşlarınla karşılaştır.",
  "chips": [
    "Tümü",
    "Kelimeler",
    "Sayılar ve mantık",
    "Resimler",
    "Tek deneme",
    "Kartlar ve taşlar"
  ],
  "card": {
    "h2": "Bugünün bulmacaları",
    "sub": "Bugün herkes için aynı. Hepsini bitir, bir seri kalkanı kazan",
    "clock": "Yeni bulmacalara kalan"
  },
  "special": [
    {
      "h2": "Senin haftan",
      "sub": "Oynadığın her gün için bir tik. Bir kalkanın günü kurtardığı yerde bir elmas",
      "lines": [
        "Seri: {n} gün",
        "Kalkan: {n} / 2",
        "Kalkan için bugün {n} tane daha"
      ]
    }
  ],
  "moreH2": "Daha fazla günlük oyun",
  "guidesH2": "Rehberler"
},
  md: `# Online oynanacak ücretsiz günlük bulmacalar

Günlük bulmaca küçük ve güzel bir alışkanlıktır. Her gece yarısı, herkes için aynı olan yeni bir bulmaca seti gelir. Sabah kahvenle, otobüste ya da uyumadan önce yatakta çöz ve sonucunu bir arkadaşınınkiyle karşılaştır. Bazıları bir dakika sürer, bazıları biraz daha uzun; hepsi bir oturuşta bitirilmek için yapılmıştır. Ücretsizdir, telefonda ya da bilgisayarda tarayıcıda çalışır ve hiçbir şey indirmen ya da kurman gerekmez.

## Burada bulacağın bulmacalar

**Kelime bulmacaları.** [[wordguess]] beş harfli bir kelimeyi bulman için sana altı deneme hakkı verir. [[crossword]] her seferinde tam dolu bir ızgara getirir, asla yarı boş değil. [[wordhive]] oyununda bal peteğinde yedi harf vardır ve her kelime ortadaki harfi kullanmak zorundadır. [[arrowwords]] ipuçlarını ızgaranın içine, yolu gösteren oklarla yerleştirir. [[wordsearch]] ise günü bitirmek için en sakin olanıdır.

**Sayı ve mantık bulmacaları.** [[sudoku]] herkesin bildiği bulmacadır ve her gün yeni bir ızgarası vardır. [[minesweeper]] her gün yeni bir tahta verir ve ilk dokunuş her zaman güvenlidir. [[nonograms]] oyununda kenarlardaki sayılara göre kareleri doldurursun ve sonunda bir resim ortaya çıkar. [[starbattle]] ise yıldızları her satırda, her sütunda ve her bölgede tam bir tane olacak, iki yıldız birbirine değmeyecek şekilde yerleştirmeni ister.

**Resim ve şekil bulmacaları.** [[jigsaw]] her gün yeni bir resim sunar. [[tangram]] sana yedi parça ve doldurman gereken bir şekil verir. [[spotdiff]] oyununda iki resim yan yana durur, [[hidden]] oyununda ise bulunacak şeylerle dolu bir sahne vardır. [[colorbynumber]] oyununda her gün boyanacak yeni bir resim seni bekler.

**Günlük turu olan hızlı oyunlar.** [[fruitmerge]] herkese aynı meyveleri aynı sırayla verir ve tek deneme hakkın vardır. [[colorlines]] oyununda herkes aynı tahtayla başlar. [[applegame]] numaralı elmalarla dolu bir kasadır; toplamı on eden elmaları kutuya alırsın. [[maze]] her gece yeni bir bahçe labirenti getirir. Her biri günde yalnızca bir kez oynanır, o yüzden iyi değerlendir.

**Bilgi yarışmaları.** [[gkquiz]] bilimden yemeğe kadar her konuda kısa bir soru turu sorar; futbol bilgi yarışmalarının da günlük turu vardır. Her birinde tek bir deneme hakkın olur.

## Serin

En az bir günlük bulmaca oyna, serin bir gün artar. Bir günü kaçırırsan seri sıfırdan başlar; tabii bir seri kalkanın yoksa. Günlük bulmacalar sayfasındaki bütün bulmacaları oynadığın gün bir kalkan kazanırsın ve aynı anda iki kalkan taşıyabilirsin. Bir günü kaçırırsan kalkan kendiliğinden kullanılır ve serin devam eder.

Hafta şeridi hangi günler oynadığını gösterir; bir kalkanın kurtardığı günler ise ayrı bir işaretle görünür. Bir ay boyunca seriyi sürdürdükten sonra ona bakmak insana iyi gelir.

## Herkes için aynı bulmaca

Dünyadaki herkes aynı gün aynı bulmacayı kendi dilinde alır. Bu da karşılaştırmayı çok daha eğlenceli hale getirir. Sonucunu bir arkadaşına gönder ve kelimeyi kimin daha az denemede bulduğuna ya da çengel bulmacayı kimin daha hızlı bitirdiğine bakın. Günlük bulmacaların sıralama tabloları da vardır; herkese karşı nasıl yaptığını görmek istersen oraya göz at.

Bulmacalar uzun süre tekrarlanmaz. Her biri, yeniden başa dönmeden önce uzun ve karışık bir listeden geçer.

## Bulmacalar ne zaman yenilenir

Yeni bulmacalar başka bir yerin değil, senin yaşadığın yerin gece yarısında gelir. Sayfadaki saat bir sonraki sete tam olarak ne kadar kaldığını gösterir. Bir hatırlatma istersen bildirimleri aç, sabah sana bir tane gönderelim.

## Takıldığında yardım

Çoğu günlük bulmacada ipucu için Hops'a dokunabilirsin. Sana bir sonraki adımı gösterir ve neden işe yaradığını anlatır. İpucu kullanmak seni o günün sıralamasından çıkarır; yani karar senin: biraz yardım al ya da kendi başına devam et.

## Kendi dilinde günlük bulmacalar

Kelime bulmacaları yalnızca çevrilmiş değildir. Her dilin kendi kelime listeleri ve her ızgara için yazılmış kendi ipuçları vardır. Türkçe Kelime Tahmin Türkçe kelimeler kullanır, Japoncası ise kana ile oynanır. İki dil konuşuyorsan sayfanın üstünden dili değiştir; çözecek ikinci bir bulmaca setin olur.

## İşe yarayan bir günlük düzen

Uzun bir seriyi sürdüren insanların çoğunun bir düzeni vardır. Kahvaltıda bir bulmaca, yolda bir tane, akşam bir tane. Uyanmak için [[wordguess]] gibi hızlı bir şeyle başla, on dakikalık sessiz bir anın olduğunda [[sudoku]] gibi bir mantık bulmacası çöz ve günün sonuna [[jigsaw]] gibi rahatlatıcı bir şey sakla. Hepsini her gün oynamak zorunda değilsin. Günde bir tane seriyi canlı tutar; geri kalanlar canın istediğinde orada olur.

## Sonucunu paylaşmak

Bir günlük bulmacayı bitirdiğinde, cevabı ele vermeden nasıl yaptığını paylaşabilirsin: süren, puanın ya da kaç denemede bulduğun. Aile grubuna at ve kimin geçmeye niyetli olduğunu gör. Arkadaşların aynı bulmacayı aynı gün çözdüğü için sohbet kendiliğinden başlar: kim hangi kelimede takıldı, kim hangi ipucunu hemen gördü, kim son karede ter döktü.

## Herkes için adil

Her günlük bulmaca yalnızca tarihten üretilir. Daha önce nasıl oynadığın sana ne geleceğini değiştirmez; ekranındaki bulmaca herkesin ekranındakiyle birebir aynıdır. Zor geldiyse herkese zor gelmiştir.

## Bulmacaların zorluğu

Günlük bulmacalar her gün herkes için aynı kurallarla gelir. Daha kolay ya da daha zor bir şey istersen, oyunların çoğunda günlük turun yanında Kolay, Orta ve Zor seviyelerde istediğin kadar pratik bulmaca da vardır. Pratik bulmacalar seriyi etkilemez; günlük turu bitirdikten sonra elini ısıtmak ya da yeni bir oyunu öğrenmek için idealdir.

## Telefonda ve bilgisayarda

Günlük bulmacaların hepsi telefonda rahatça oynanacak şekilde yapıldı. Kelime oyunlarında ekranda kendi klavyesi açılır, ızgaralar ekranın genişliğine göre büyür ve küçülür, ve parmağınla dokunmak için yeterince büyük kalır. Bilgisayarda klavyeyle yazabilir, fareyle tıklayabilirsin. Bir cihazda başlayıp diğerinde devam etmek istersen ücretsiz bir hesap aç; serin, kalkanların ve sonuçların seninle gelir. Hiçbir cihaza bir şey yüklemen gerekmez, yalnızca güncel bir tarayıcı yeter. İnternet bağlantın zayıfsa da sorun olmaz, çünkü bulmacalar bir kez açıldıktan sonra cihazında çözülür.

## Hangi günlük bulmacayla başlamalı?

- İki dakikan var: [[wordguess]].
- Beynini uyandırmak istiyorsun: [[sudoku]].
- Sakin bir şey istiyorsun: [[jigsaw]] ya da [[wordsearch]].
- Yeni bir şey istiyorsun: [[starbattle]] ya da [[tangram]].
- Hızlı bir sınav istiyorsun: [[gkquiz]].

## Sık sorulan sorular

**Günlük bulmacalar ücretsiz mi?** Evet, her biri, her gün, herkes için.

**Dünün bulmacasını oynayabilir miyim?** Günlük tur yalnızca bugün içindir, ama çoğu oyunda istediğin kadar oynayabileceğin pratik bulmacalar vardır.

**Hesaba ihtiyacım var mı?** Hayır. Serin cihazında kaydedilir. Bir hesap açarsan seri seninle birlikte telefonuna ve bilgisayarına gelir.

**Tatile gidersem serime ne olur?** Seri kalkanları tam bunun için var. Gitmeden önce birkaç tane kazan.

Bugünkülerini bitirdikten sonra daha fazla bulmaca istersen, [bulmaca oyunları](@puzzle) ve [kelime oyunları](@word) sayfalarımızda oynayacak çok daha fazlası var.`,
};
export default text;
