import type { LegalSet } from "./types";

const tr: LegalSet = {
  updatedLabel: "Son güncelleme",
  about: {
    title: "GameLake hakkında",
    description: "GameLake ücretsiz bir tarayıcı oyunları sitesidir: tek başına, arkadaşlarınla çevrim içi ya da aynı cihazda oynayabileceğin {games} oyun, 12 dilde.",
    sections: [
      {
        heading: "GameLake nedir?",
        body: [
          "GameLake; telefon, tablet ya da bilgisayarda tarayıcıda çalışan ücretsiz bir oyun sitesidir. Hepsi bizim yaptığımız, her biri kendi görünüşü ve sesiyle {games} oyun var.",
          "Kategoriler: kart oyunları, masa oyunları, bulmaca oyunları, kelime oyunları, arcade, io ve idle oyunları; ayrıca çiftler ve partiler için oyunlar.",
        ],
      },
      {
        heading: "Birlikte oyna",
        body: [
          "{online} oyun çevrim içi oynanabilir. Arkadaşına bir bağlantı ya da altı harfli bir kod gönder, açık bir meydan okuma paylaş ya da aynı cihazda oynayın. Kimse katılmazsa boş koltuğa Hops oturur.",
          "Hesapla arkadaş ekleyebilir, kimin çevrim içi olduğunu görebilir ve özel masalarda sohbet edebilirsin (13+).",
        ],
      },
      {
        heading: "Her gün yeni bir şey",
        body: [
          "{daily} oyunun günlük bir bulmacası var, o gün herkes için aynı. Serini sürdür, seviye atla, ödüller kazan ve sıralamalarda yüksel.",
        ],
      },
      {
        heading: "On iki dil",
        body: [
          "İngilizce, İspanyolca, Portekizce, Türkçe, Fransızca, Almanca, Lehçe, İtalyanca, Felemenkçe, İsveççe, Japonca ve Korece. Kelime oyunları her dilin gerçek kelime listelerini kullanır: Türkçe bulmaca gerçekten Türkçedir.",
        ],
      },
      {
        heading: "Adil tasarım",
        body: [
          "Belirleyen beceridir. Bulmacalar, dağıtılan kartlar ve bölümler yalnızca oyunun kurallarından gelir, nasıl oynadığından asla değil; hiçbir şey kaybetmen için ayarlanmaz. Takıldın mı? Bana öğret için Hops'a dokun: sonraki hamleyi ve nedenini gösterir.",
          "Reklamlar asla bir oyunun içinde ya da ana sayfada görünmez. Rehber sayfalarında ve oyun sayfalarında içeriğin çevresinde Google reklamları gösterilebilir.",
        ],
      },
      {
        heading: "Nasıl istersen",
        body: [
          "Hiçbir şey doldurmadan misafir olarak oyna. Hesap için yalnızca kullanıcı adı ve şifre yeter, e-posta gerekmez; ilerlemen her cihazda saklanır. Her oyun çevrim dışı oynamak için kaydedilebilir.",
        ],
      },
      {
        heading: "GameLake'i kim işletiyor?",
        id: "contact",
        body: [
          "GameLake bağımsızdır ve kendi oyunlarını yapar. Fikir, hata ya da soru: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Açık kaynak bildirimleri",
        body: [
          "Kelime listeleri Robyn Speer ve katkıda bulunanların wordfreq verilerini kullanır (CC BY-SA 4.0). Satranç oyun analizi [Stockfish](https://stockfishchess.org) kullanır (GNU GPL v3; [lisans ve kaynak](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Gizlilik Politikası",
    description: "GameLake cihazınızda ve sunucularında neleri, neden ve ne kadar süre saklar; seçimleriniz, haklarınız ve bunları nasıl silebileceğiniz.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "Kısaca",
        body: [
          "GameLake mümkün olduğunca az veri toplar. Oynamak için bize adınızı veya e-posta adresinizi vermeniz gerekmez. Verilerinizi satmayız ve hesabınızı ve skorlarınızı istediğiniz zaman silebilirsiniz. Reklamlar asla bir oyunun içinde görünmez; rehber sayfalarında ve oyun sayfalarında içeriğin çevresinde Google reklamları gösterilebilir ve bu reklamlar, yasanın gerektirdiği yerlerde çerezleri yalnızca onayınızla kullanır.",
        ],
      },
      {
        heading: "GameLake'i kim işletiyor",
        body: ["Burada açıklanan verilerden GameLake (gamelake.com) sorumludur. İletişim: hello@gamelake.com."],
      },
      {
        heading: "Cihazınızda neler saklanır",
        body: [
          "Oyunların çalışması için tarayıcınızın yerel depolama alanında birkaç şey tutarız: oyun ilerlemeniz ve kayıtlı oyunlarınız, ses gibi ayarlar, seviyeniz, XP'niz ve kullandığınız ödüller ve bir oyunu bitirdiğinizde bu cihazı misafir oyuncunuza veya hesabınıza bağlayan rastgele bir oturum anahtarı.",
          "Bir sekme açıkken, veritabanımızdan aldığı en yeni verilerin kısa bir işaretini de tutar; böylece sonra açtığınız sayfalar en son puanlarınızı ve ayarlarınızı gösterir. Sizinle ilgili hiçbir bilgi içermez ve sekmeyi kapattığınızda silinir.",
          "Bunlar cihazınızda kalır. Tarayıcınızda bu sitenin verilerini temizleyerek istediğiniz zaman kaldırabilirsiniz.",
        ],
      },
      {
        heading: "Sunucularımızda neler saklanır",
        body: [
          "Oyuncu profili: başka bir cihazda geri yüklenebilmesi için rastgele bir oyuncu kimliği, takma adınız (siz değiştirene kadar \"Ripple902\" gibi rastgele bir ad), seviyeniz, kullandığınız ödüller ve oyun ilerlemeniz. Ayrıca yaklaşık bir ülke bilgisini (Cloudflare'den iki harfli bir kod; asla IP adresiniz veya şehriniz değil) saklarız; ekibimiz bunu profilinizin yanında görür.",
          "Hesap (yalnızca oluşturursanız): kullanıcı adınız ve güvenli şekilde hash'lenmiş şifreniz. Şifrenizin kendisini asla saklamayız e-posta adresini ise yalnızca eklerseniz ya da Google veya Discord ile giriş yaparsanız saklarız (aşağıya bakın). Hesabına giremezsen ekibimiz yeni bir şifre seçmen için tek kullanımlık bir bağlantı (bir kez, 24 saat geçerli) oluşturabilir; şifreni asla görmeyiz. Ekibimizin bir hesapta yaptığı değişikliklerin (düzeltilmiş bir skor ya da verilen bir ödül gibi) kaydını hesap silinene kadar tutarız. Bazı oyunlar, başka bir cihazdan devam edebilmeniz için kayıtlı oyununuzun bir kopyasını da hesabınızda tutar (şimdilik: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Her oynadığınızda yenilenir ve hesabınızla birlikte silinir.",
          "Skorlar: liderlik tablolarının ve geçmişinizin çalışması için oyun, mod, skor, kazanıp kazanmadığınız ve ne zaman oynadığınız. Takma adınız, seviyeniz, çerçeveniz ve unvanınız liderlik tablolarında herkese açık olarak gösterilir.",
          "Ligler (hesapla): biten her el, oyun, mod, kazanıp kazanmadığın ve gün bilgisinden sunucumuzda lig puanı ekler; çevrimiçi oyunları masa sunucusu ekler. Her hafta için puanını, ligini ve grubunu, oynadığın günleri, her haftanın nasıl bittiğini (sıra ve yükselip düşmediğin), lig ödüllerini, puan kazandığın oyunları ve arkadaşlar arasındaki dürtmeleri (günde bir) saklarız. Takma adın, bayrağın, seviyen, çerçeven, puanın ve oynadığın günler grubundaki diğer oyunculara ve tablolarda gösterilir. Günlük sayımlar 3 gün, dürtmeler 2 gün sonra silinir; haftalık geçmiş hesabın olduğu sürece kalır ve hesapla birlikte silinir. Bu cihaz grubunda en son gördüğün sıraları (gl-lb-seen) ve gönderilmeyi bekleyen elleri (gl-league-q) hatırlar.",
          "Anonim kullanım sayıları: her gün sayfaların kaç kez açıldığını ve oyunların kaç kez başlatılıp bitirildiğini dile ve cihaz türüne (telefon, tablet veya masaüstü) göre sayarız. Bu sayılar size, cihazınıza veya IP adresinize bağlı değildir. Ziyaretçileri sayfa görüntülemelerinden ayırmak için her ziyarete ayrıca günlük bir ziyaretçi kodu verilir: IP adresiniz ve tarayıcı türünüz, her gün değişen ve sonra silinen rastgele bir anahtarla karıştırılarak oluşturulan tek yönlü bir kod. IP adresini asla saklamayız; kod sizi tanımlamaya yaramaz, günden güne değişir ve 35 gün sonra silinir.",
          "Ziyaret ve oyun etkinliği: bir ziyaret sırasında hangi oyunları açtığını, başlattığını, bitirdiğini ya da yarıda bıraktığını, ne kadar süre etkin oynadığını (yalnızca sayfa açıkken ve onu kullanırken), bir oyunu paylaşıp paylaşmadığını, arkadaşını davet edip etmediğini veya rövanş isteyip istemediğini; ülke kodun, cihaz türün, dilin ve nereden geldiğin (örneğin bir arama motoru, bağlantıyı açan uygulama ya da bağlantının kampanya etiketleri) ve girdiğin sayfayla birlikte kaydederiz. Bir hesabın ya da misafir profilin varsa, ekibimiz bir oyuncunun etkinliğini görebilsin diye bu bilgiler ona bağlanır. Geri dönen ziyaretçileri saymak için rastgele bir kod taşıyan gl_v adlı bir çerez kullanırız. Yalnızca sayım adresimize gönderilir, 13 ay saklanır ve geri döndüğünde yenilenir. Yasanın onay istediği yerlerde (AB/AEA, Birleşik Krallık, İsviçre, Türkiye ve Brezilya) yalnızca çerez bildiriminde kabul ettikten sonra oluşturulur; tarayıcın Global Privacy Control sinyali gönderiyorsa hiç oluşturulmaz; sonradan reddedersen bir sonraki ziyaretinde silinir. Botları dışarıda bırakmak için bir ziyaretin veri merkezi ağından gelip gelmediğini de kontrol ederiz. Bu kayıtlar 13 ay sonra silinir. Ayrıca bir sponsorun logosu ya da düğmesi gösterildiğinde veya dokunulduğunda ve sponsorlu bir ödül kazanıldığında ya da kullanıldığında bunu sayarız; sponsorlara yalnızca toplamları bildiririz, kim olduğunu asla öğrenmezler. Her oyun turunda oyunda kaç kez dokunduğunu ya da tuşa bastığını da sayarız ve başlangıç ekranı hâlâ açıkken çıkıp çıkmadığını not ederiz; böylece bir oyunun oyuncuları nerede kaybettiğini görürüz. Bir bildirim yayınladığımızda (Profil sayfasındaki zilde ya da sayfanın köşesinde bir kart olarak), gösterildiğini, kapatıldığını veya düğmesine dokunulduğunu sayarız. Tarayıcın hangi bildirimleri gördüğünü ve kapattığını hatırlar (gl-notice-seen, gl-notice-closed, gl-notice-shown); bir hesabın varsa kapattıkların ilerlemenle birlikte kaydedilir, böylece diğer cihazlarında da kapalı kalır. Bir davet bağlantısını paylaştığında veya açtığında, çevrim içi bir masa kurduğunda ya da masaya katıldığında veya hızlı eşleşme yaptığında, o masanın kısa kodunu ve yer bulup bulamadığını da (bulamadıysan nedenini: örneğin masa doluydu ya da sunucumuz yanıt vermedi) kaydederiz; böylece ekibimiz hangi davetlerin işe yaradığını ve kimin kiminle oynadığını görebilir. Cihazının saat dilimini de not ederiz (örneğin UTC+3), böylece ekibimiz oyun saatlerini senin saatinle görür. Bazı oyunlarda bir turun ne kadar ilerlediğini de not ederiz (örneğin hangi soruya, karta ya da kilide ulaştığın), böylece insanların nerede bıraktığını görürüz. Bir ziyaret sırasında hangi sayfaları açtığını da (örneğin bir rehber, bir oyun ya da bir kategori sayfası), hangi sırayla açtığını ve her birinde ne kadar etkin zaman geçirdiğini kaydederiz; böylece insanların hangi sayfaları okuduğunu ve ardından oynayıp oynamadığını görürüz. Bu sayfa kayıtları 100 gün sonra silinir.",
          "Hata raporları: bir sayfada bir şey bozulursa, düzeltebilmemiz için sayfa bize hata mesajını, sayfayı ve oyunu, sitenin sürümünü ve kısa bir cihaz tanımını (örneğin \"iOS, Safari, telefon\") gönderir. Seni tanımlayan hiçbir şey eklenmez ve raporlar 30 gün sonra silinir.",
          "Güvenlik kayıtları: şifre tahmin edilmesini veya sitenin isteklerle boğulmasını önlemek için giriş, kayıt ve misafir oluşturma denemelerinde kullanılan IP adresini kısa süreliğine kaydederiz. Bu kayıtlar 24 saat sonra silinir.",
        ],
      },
      {
        heading: "Google, Discord ya da e-posta ile giriş",
        body: [
          "Şifre yerine Google ya da Discord ile kaydolabilir veya giriş yapabilirsiniz. Bu durumda onlardan oradaki hesabınızın numarasını, orada kullandığınız adı ve e-posta adresinizi (Discord'dan yalnızca Discord doğruladıysa) alırız. Bunları yalnızca giriş yapmanız, adı ilk kez göstermek ve \"Şifreni mi unuttun?\" size ulaşabilsin diye kullanırız. Sizin adınıza hiçbir şey paylaşmayız; kişilerinizi ya da şifrenizi asla almayız. Google ya da Discord bağlantısını Profil › Ayarlar › Giriş yolları bölümünden kaldırabilirsiniz (bir giriş yolu kaldığı sürece); hesabınızı silmek hepsini siler.",
          "Kendiniz bir e-posta eklerseniz, onaylamanız için bağlantılı bir e-posta göndeririz; bağlantı 24 saat geçerlidir. \"Şifreni mi unuttun?\" kullandığınızda, yeni şifrenizi kendiniz belirlemeniz için hesabınızdaki e-postaya bir bağlantı göndeririz; bir kez, 30 dakika geçerlidir. Başka e-posta göndermeyiz ve sizi hiçbir e-posta listesine eklemeyiz. E-postalar Cloudflare'in e-posta hizmetiyle gönderilir.",
        ],
      },
      {
        heading: "Özel masalarda sohbet",
        body: [
          "Bir arkadaşınızın bağlantısıyla açılan masalarda, hesabı olan ve 3 çevrim içi oyunu bitirmiş oyuncular mesaj yazabilir; hızlı eşleşme masalarında yalnızca hazır ifadeler vardır. Sohbet 13 yaş ve üzeri içindir.",
          "Yazılan her mesajı oyuncu kimliğiniz, kullanıcı adınız, masa kodu, oyun ve saatle birlikte saklarız; otomatik filtremizin durdurduğu mesajlar da buna dahildir (bunlar kimseye gösterilmez). Şikâyetleri inceleyebilmek ve oyuncuları korumak için 30 gün saklar, sonra sileriz. Bir oyuncu şikâyet edilir, uyarılır, susturulur ya da engellenirse mesajları bu vakayla birlikte en fazla 1 yıl saklanır.",
          "Biri bir oyuncuyu şikâyet ederse, şikâyet masadaki son mesajların bir kopyasını saklar. Şikâyetler, susturmalar, yasaklar ve gönderdiğiniz itirazlar, nasıl ele aldığımızın kaydı olarak 1 yıl saklanır ve yasa gerektirirse yetkililerle paylaşılabilir. Birinin mesajlarını gizlemek yalnızca sizin ekranınızı değiştirir ve saklanmaz.",
          "Engellenen oyuncular yeni bir hesap açıp geri dönemesin diye yazdığın ağın şifreli bir parmak izini de saklarız: IP adresinin anahtarlı, tek yönlü bir özeti (adresin kendisi asla saklanmaz). 30 gün sonra silinir. Bir hesap engellenirse ağlarının parmak izleri engel sürdüğü sürece, en fazla 30 gün saklanır; engelden sonra açılıp bu ağlardan birinden yazan yeni bir hesap biz bakana kadar bekletilir. Engelden önce açılmış hesaplar hiçbir zaman etkilenmez.",
          "Filtre ve otomatik susturmalar sunucularımızda çalışır; şikâyetleri ve itirazları ekibimizden bir kişi inceler. Bir susturmaya veya yasağa sohbet kutusundan bir kez itiraz edebilirsiniz.",
        ],
      },
      {
        heading: "Arkadaşlar, meydan okumalar ve bildirimler",
        body: [
          "Sohbet etmeden ya da arkadaş eklemeden önce doğduğun yılı sorarız. Yalnızca 13 yaşında ya da büyük olup olmadığını saklarız, yılı asla: hesabında ve bu cihazda (gl-age). 13 yaşından küçüksen sohbet ve arkadaşlar kapalıdır; çevrim içi oyunlar dahil tüm oyunlar çalışmaya devam eder. 13 yaşından küçük çocukları korumak için sohbet satırları, birinin 13 yaşından küçük olduğunu söylemesine karşı otomatik olarak kontrol edilir ve oyuncular 13 yaşından küçük görünen birini bildirebilir. Ekibimiz bu durumda o hesabın sohbetine, oyunlarına ve birlikte oynadığı kişilere bakabilir; hesabı 13 yaş altı olarak işaretleyebilir ya da yaş sorusunu yeniden sorabilir.",
          "Hesabınla arkadaş ekleyebilirsin. Arkadaşlarını, arkadaşlık isteklerini (yanıtlanmazsa 60 gün sonra silinir), engellediğin oyuncuları ve hangi hesapla ne zaman çevrim içi oynadığını (90 gün sonra silinir; \"birlikte oynadınız\" ve sana kimin istek gönderebileceği için kullanılır) saklarız. Gizlilik seçimlerin (kimin istek gönderebileceği, kimin meydan okuyabileceği, kimin seni çevrim içi görebileceği) hesabınla saklanır. Her şey gizli başlar ve hepsi hesabınla birlikte silinir.",
          "Paylaştığın açık meydan okumalar oyuncu adın, seviyen ve oyunla birlikte masa sunucumuzda en fazla 10 dakika kalır; başka bir şey saklanmaz. Arkadaşların seni yalnızca GameLake sekmelerinden birinde açıkken ve izin verdiysen çevrim içi görür. Çevrim içi bir masada diğer oyuncular bağlantının geldiği ülkenin küçük bayrağını görür; masa kapanınca bu bilgi silinir.",
          "Arkadaşların seni çevrim içi görebildiğinde hangi oyunun sayfasında olduğunu da görür (\"Satranç oynuyor\"); kapattığında hiçbir şey saklanmaz. İki hesap arasındaki bir oyunda, o oyunda birbirinize karşı kaç kez kazandığınızı saklarız (bir yıl sonra silinir); Arkadaşlar sayfası böylece \"ona karşı 2–1 öndesin\" gösterebilir.",
          "Bildirimleri açarsan, bir arkadaşının meydan okuması ya da birinin seninkini kabul ettiği haberi sana ulaşabilsin diye tarayıcının push adresini, dilini, saat dilimini ve oturum açtıysan hesabını saklarız. Her push boştur; metni cihazın bizden ister ve biz onu Profil'deki gelen kutunda 30 gün saklarız. Senin saatinle 23.00 ile 08.00 arasında göndermeyiz. İstediğin zaman Profil › Ayarlar'dan kapatabilirsin.",
          "Profil › Ayarlar bölümünde hangi bildirimlerin geleceğini seçersin: günlük bulmacalar, bitmek üzere olan seri (20:00'de, kayıtlı ilerlemene göre: son günlük oyun günü, seri ve kalkanlar), meydan okumalar ve rövanşlar, açılan ödüller (geçen haftanın tacı gibi). Bu seçimleri bildirim adresinle birlikte ve bu cihazda (gl-push-off) saklarız. Hesabın varsa meydan okumalar, bitmek üzere olan seri ve taçlar bildirimler kapalıyken de Profil'deki gelen kutuna düşer; bu cihaz orada neyi okuduğunu ya da kapattığını ve hangi ödüllerin açıldığını gördüğünü hatırlar (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). İlerlemen ayrıca Profil'deki aylık özet için her aya ait birkaç sayı tutar (oynanan oyunlar, favori oyunun, en uzun günlük serin, en iyi haftalık sıran ve yeni rozetler); özet resmi cihazında oluşturulur ve sen paylaşmadıkça ya da kaydetmedikçe hiçbir yere gitmez. Bu cihaz, \"Sen yokken\" kartı ve bu hafta kaç sıra yükseldiğin için Profil'i en son ne zaman açtığını ve haftalık sıranı hatırlar (gl-me-seen, gl-me-rank0). Bu haftanın tablosunda hemen üstündeki oyuncu rekorlarından birini geçtiğinde, Profil ve gelen kutusu bunu sıralamalarda zaten olan puanlardan gösterir; bu cihaz bunu ilk ne zaman gösterdiğini hatırlar (gl-rival-seen).",
        ],
      },
      {
        heading: "Bize oyun gönderirseniz",
        body: [
          "Geliştiriciler sayfasından bir oyun gönderdiğinizde adınızı ya da stüdyonuzun adını, e-posta adresinizi, oyunun adını, açıklamasını, kategorisini ve dillerini, verdiğiniz bağlantıları, sayfanın dilini ve gönderim zamanını saklarız. Bunları yalnızca oyunu incelemek ve onayınızla bu oyun hakkında size yanıt vermek için kullanırız. Sizi hiçbir e-posta listesine eklemeyiz.",
          "Gönderimleri, incelemeyi bitirdikten sonra en fazla 12 ay, yayımladığımız oyunlar için ise (adınızı verebilmek için) daha uzun süre saklarız. hello@gamelake.com adresinden isterseniz sizinkini daha önce sileriz. İstenmeyen gönderimleri önlemek için formu göndermekte kullanılan IP adresi güvenlik kayıtlarımızda en fazla 24 saat tutulur.",
          "Yerleştirilen oyunlar: bir GameLake oyunu başka bir web sitesine yerleştirildiğinde, günde kaç kez ve hangi sitede (yalnızca alan adı) yüklendiğini ve o gün kaç farklı kişinin gördüğünü aynı günlük kodla sayarız. Yerleştirilen oyunlar oyuncu profili oluşturmaz ve skor göndermez; ilerleme tarayıcıda kalır.",
        ],
      },
      {
        heading: "Bize e-posta gönderirsen",
        body: [
          "hello@gamelake.com adresine yazdığında mesajını, e-posta programının gönderdiği şekliyle e-posta adresini ve adını, eklerini ve yanıtlarımızı Cloudflare'de barındırılan kendi posta kutumuzda saklarız (gönderdiğimiz e-postaları da Cloudflare iletir). Bunları yalnızca sana yanıt vermek için kullanırız ve seni asla bir e-posta listesine eklemeyiz. Her yazışmayı son mesajdan sonra en fazla 2 yıl saklarız; sildiğimiz veya spam olarak işaretlediğimiz mesajlar 30 gün sonra silinir. İstersen seninkileri daha erken sileriz.",
        ],
      },
      {
        heading: "GameLake'i Patreon'da desteklersen",
        onlyWhen: "support",
        body: [
          "GameLake'i Patreon'da desteklemeyi seçersen ödemeleri Patreon kendi gizlilik politikasına göre yönetir; kart ya da banka bilgilerini asla görmeyiz. Patreon'u GameLake hesabına bağladığında Patreon bize yalnızca Patreon hesap numaranı, GameLake'i destekleyip desteklemediğini ve ayda ne kadar verdiğini söyler. Ayrıcalıklarını ve destekçi rozetini açıp kapatmak için bunu hesabınla birlikte saklarız; bir şey değişince Patreon bize haber verir. GameLake adın destekçiler duvarında görünebilir (tutar asla görünmez); Profil › Ayarlar'dan gizleyebilir ya da Patreon bağlantısını kaldırabilirsin, hesabınla birlikte silinir.",
        ],
      },
      {
        heading: "Neden kullanıyoruz",
        body: [
          "Bu verileri yalnızca oyunları çalıştırmak, ilerlemenizi kaydetmek, liderlik tablolarını göstermek, siteyi güvende tutmak ve insanların hangi oyunlardan hoşlandığını anlamak için kullanırız. Hukuki dayanağımız, talep ettiğiniz hizmeti sunmak ve hizmeti güvende tutma ve geliştirme konusundaki meşru menfaatimizdir.",
        ],
      },
      {
        heading: "Çerezler",
        body: [
          "GameLake oynamak için çerez kullanmaz. Site yöneticileri için tek bir güvenlik çerezi yerleştiririz. Ayrıca Google Analytics'i (Google Ireland Limited ve Google LLC) kullanırız; bu hizmet _ga ve _ga_ ile başlayıp bir kodla devam eden çerezleri yerleştirir. En fazla 2 yıl kalırlar ve IP adresiniz anonimleştirilerek hangi sayfaların ve oyunların kullanıldığını görmemize yardımcı olurlar. Yasanın onayınızı gerektirdiği yerlerde (AB/AEA, Birleşik Krallık, İsviçre, Türkiye ve Brezilya) küçük bir bildirimle yalnızca bir kez sorarız ve kabul etmezseniz Google'dan hiçbir şey yüklenmez; \"Reddet\", \"Kabul et\" kadar geçerlidir. Diğer yerlerde, Amerika Birleşik Devletleri dahil, siz reddetmedikçe Google Analytics çalışır. Her yerde seçiminizi alt bilgideki \"Çerez ayarları\" ile istediğiniz zaman değiştirebilirsiniz (reddetmek çerezleri siler) ve tarayıcınızın Global Privacy Control sinyaline uyarız. AB/AEA, Birleşik Krallık ve İsviçre'de bu bildirim, rehber sayfalarımızdaki reklamlar için de onay isteyen Google onay mesajı olabilir (bkz. \"Rehber sayfalarındaki reklamlar\"). Kendi ziyaret sayacımız da aynı onay kurallarıyla bir çerez kullanır: gl_v (geri dönen ziyaretçileri saymak için rastgele bir kod, 13 ay). Bildirimimizde ayrıca \"Daha fazla seçenek\" bulunur; orada analitiğe ve kişiselleştirilmiş reklamlara ayrı ayrı izin verebilirsin. Kişiselleştirilmiş reklamlar kapalıyken GameLake'teki reklamlar seni profillemek için çerez kullanmaz.",
        ],
      },
      {
        heading: "Rehber sayfalarındaki reklamlar",
        body: [
          "Strateji rehberlerimizde Google AdSense (Google Ireland Limited ve Google LLC) reklamları gösterilebilir. Oyunların kendisinde ve ana sayfada asla reklam gösterilmez. Oyun sayfalarında oyunun çevresinde (yanında, oyun sırasının altında ve rehberin yanında) reklam gösterilebilir, oyunun içinde asla; bu bölümde rehber sayfaları için söylenen her şey onlar için de geçerlidir. Rehber sayfalarında Google ve reklam ortakları; reklam göstermek, bir reklamı kaç kez gördüğünüzü sınırlamak, reklamları ölçmek, dolandırıcılığı önlemek ve izin verirseniz ilgi alanlarınıza göre reklam seçmek için çerezler ve benzer teknolojiler kullanabilir. Google bu işlemde bağımsız veri sorumlusu olarak hareket eder; Google'ın verileri nasıl kullandığını [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites) adresinde görebilirsiniz.",
          "AB/AEA, Birleşik Krallık ve İsviçre'de onayınızı, amaçları ve reklam ortaklarını listeleyen Google mesajıyla isteriz; kabul edebilir, reddedebilir veya seçim yapabilir, fikrinizi istediğiniz zaman sayfanın altındaki \"Çerez ayarları\" bağlantısından değiştirebilirsiniz. Reddederseniz rehberlerde, sizi profillemek için çerez kullanmayan temel reklamlar gösterilmeye devam edebilir. Amerika Birleşik Devletleri'nde kişiselleştirilmiş reklamları, Google'ın rehber sayfalarında gösterdiği gizlilik bağlantısıyla veya istediğiniz zaman [myadcenter.google.com](https://myadcenter.google.com) adresinden kapatabilirsiniz.",
          "Google dahil üçüncü taraf sağlayıcılar, GameLake'e veya başka web sitelerine önceki ziyaretlerinize göre reklam göstermek için çerezler kullanır. Google'ın reklam çerezlerini kullanması, Google'ın ve ortaklarının size GameLake'e ve/veya internetteki başka sitelere yaptığınız ziyaretlere göre reklam göstermesini sağlar. Kişiselleştirilmiş reklamları Google'ın [Reklam Ayarları](https://adssettings.google.com) sayfasından kapatabilir, bazı üçüncü taraf sağlayıcıların kişiselleştirilmiş reklam çerezlerini [aboutads.info](https://www.aboutads.info/choices/) adresinden (Avrupa'da [youronlinechoices.eu](https://www.youronlinechoices.eu)) devre dışı bırakabilirsiniz.",
        ],
      },
      {
        heading: "Verileri başka kimler işler",
        body: [
          "Site, sayfaları sunan ve veritabanını saklayan Cloudflare tarafından barındırılmaktadır. Her web barındırma hizmeti gibi Cloudflare da siteyi sunmak ve saldırılara karşı korumak için IP adresinizi işler. Analiz çerezlerini kabul ederseniz Google (Google Analytics) de sayfa görüntülemelerinizi ve anonimleştirilmiş bir IP adresini alır ve veri işleyicimiz olarak hareket eder; veriler Google'ın standart güvenceleriyle ülkeniz dışına aktarılabilir. Aynı tercihe bağlı olarak Ahrefs (Ahrefs Pte. Ltd., Singapur) Ahrefs Web Analytics ile sayfa görüntülemelerini bizim için sayar: çerez kullanmaz ve cihazınızda hiçbir şey saklamaz; sayfa adresini, nereden geldiğinizi ve IP adresinizi (yalnızca ülkenizi belirlemek için kullanılır, saklanmaz) alır ve veri işleyicimiz olarak hareket eder. Bunun dışında verilerinizi başka hiç kimseyle paylaşmayız.",
          "Rehber sayfalarında Google (AdSense) ve Google onay mesajında listelenen reklam ortakları, \"Rehber sayfalarındaki reklamlar\" bölümünde açıklandığı gibi reklam göstermek ve ölçmek için IP adresiniz ve cihaz bilgileri gibi verileri alır.",
        ],
      },
      {
        heading: "Ne kadar süre saklıyoruz",
        body: [
          "Profilinizi, hesabınızı ve skorlarınızı siz silene kadar saklarız. Uzun süredir oynamamış misafir oyuncular kaldırılabilir. Güvenlik kayıtları 24 saat sonra silinir.",
        ],
      },
      {
        heading: "Seçenekleriniz ve haklarınız",
        body: [
          "Oyunlarım sayfasında takma adınızı değiştirebilir, oturumu kapatabilir veya hesabınızı ve tüm skorlarınızı istediğiniz zaman silebilirsiniz. Yaşadığınız yere bağlı olarak verilerinize erişme, onları düzeltme, dışa aktarma veya silme ya da nasıl kullanıldıklarına itiraz etme hakkınız da olabilir; hello@gamelake.com adresine yazın, size yardımcı olalım. Ayrıca bulunduğunuz yerdeki veri koruma otoritesine şikâyette bulunabilirsiniz.",
        ],
      },
      {
        heading: "Çocuklar",
        body: [
          "GameLake genel kitleye yönelik bir sitedir ve herkes misafir olarak oynayabilir. 13 yaşından küçük çocuklardan, oyunları çalıştırmak için gerekenin ötesinde bilerek kişisel bilgi toplamayız. Bir çocuğun hesap oluşturduğunu düşünüyorsanız bizimle iletişime geçin, hesabı silelim.",
        ],
      },
      {
        heading: "Değişiklikler",
        body: ["Verileri işleme şeklimizi değiştirirsek bu sayfayı ve en üstteki tarihi güncelleriz."],
      },
    ],
  },
  terms: {
    title: "Kullanım Koşulları",
    description: "GameLake'i kullanmanın basit kuralları: hesaplar ve takma adlar, adil oyun, içeriğimiz, oyunlarımızı gömme, oyun gönderimleri ve değişiklikler.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "GameLake'i kullanmak",
        body: [
          "GameLake kişisel eğlence amacıyla ücretsiz olarak kullanılabilir. Oynayarak bu koşulları kabul etmiş olursunuz. Kabul etmiyorsanız lütfen siteyi kullanmayın.",
        ],
      },
      {
        heading: "Hesaplar ve takma adlar",
        body: [
          "Şifrenizi kimseyle paylaşmayın; hesabınızda olanlardan siz sorumlusunuz. Takma adlar liderlik tablolarında herkese açık olarak görünür; bu yüzden saldırgan olan, başka birini taklit eden veya kişisel bilgi içeren adlar kullanmayın. Bu kuralları çiğneyen herhangi bir takma adı değiştirebilir veya herhangi bir hesabı kaldırabiliriz.",
        ],
      },
      {
        heading: "Adil oyna",
        body: [
          "Hile yapmayın, bot veya betik kullanmayın, sahte skor göndermeyin ve siteyi bozmaya, aşırı yüklemeye ya da siteye yetkisiz erişim sağlamaya çalışmayın. Bunu yapan oyuncuların skorlarını kaldırabilir ve onları askıya alabiliriz.",
        ],
      },
      {
        heading: "Sohbet",
        body: [
          "Nazik olun. Hakaret, nefret, cinsel konuşma, tehdit, spam veya reklam yasaktır; kişisel bilgi (gerçek ad, adres, telefon, sosyal medya veya başka uygulamalar) asla istemeyin ve paylaşmayın. Filtreyi atlatmaya çalışmayın.",
          "Bu kuralları çiğneyen mesajlar otomatik olarak durdurulur ve tekrarlamak sizi susturur: 10 dakikada 2 tane bir saat, aynı gün üçüncüsü 24 saat. 2 kişinin şikâyeti, biz bakana kadar sizi susturur. Herkesi uyarabilir, susturabilir, sohbetten yasaklayabilir veya hesabını kapatabiliriz; bir yılda onaylanmış 3 uyarı veya susturma 7 günlük sohbet yasağı demektir. Sohbet kutusundan bir kez itiraz edebilirsiniz. Bir engeli aşmak için yeni hesap açmak yasaktır: engellenmiş bir oyuncunun ağından sohbet eden yeni hesaplar biz bakana kadar bekletilir.",
        ],
      },
      {
        heading: "İçeriğimiz",
        body: [
          "GameLake'teki oyunlar, görseller, karakterler (Hops dahil), metinler ve kodlar GameLake'e aittir. Bağlantı ve ekran görüntüsü paylaşabilirsiniz, ancak lütfen oyunları veya görselleri kopyalamayın ya da yeniden yayımlamayın.",
        ],
      },
      {
        heading: "Oyunlarımızı yerleştirme",
        body: [
          "GameLake'in kendi oyunlarını Yerleştir düğmesindeki ya da Geliştiriciler sayfasındaki kodla web sitenize ücretsiz yerleştirebilirsiniz. Çerçeveyi, GameLake çubuğunu ve kaynak bağlantısını olduğu gibi bırakın: kırpmayın, örtmeyin, üstüne bir şey koymayın ya da gizlemeyin; oyunları kendinizinmiş gibi göstermeyin ve yasa dışı, yetişkin, nefret ya da kumar içerikli sitelere yerleştirmeyin. Yerleştirmek size oyunlar üzerinde bu şekilde göstermenin ötesinde bir hak vermez. Bu kurallara uymayan sitelerde yerleştirmeyi kapatabilir (oyunun yerine GameLake'te oynama bağlantısı gösterilir), oyunları istediğimiz zaman değiştirebilir ya da kaldırabiliriz.",
        ],
      },
      {
        heading: "Oyun gönderimleri",
        body: [
          "Bize bir oyun gönderirseniz telif hakkı sizde kalır. GameLake'e oyunu barındırmak, uyarlamak, çevirmek ve başka sitelere yerleştirilenler dahil GameLake markasıyla göstermek için ücretsiz, münhasır olmayan, dünya çapında bir lisans verir ve içindeki her şeyin haklarına sahip olduğunuzu onaylarsınız. Karşılığında oyun sayfasında ve emeği geçenler bölümümüzde adınıza ve bağlantınıza yer veririz. Gönderimler için ödeme yapmayız ve hiçbir oyunu yayımlamak zorunda değiliz. Kabul edilen oyunları kendimiz inceler ve yeniden kurarız; gönderilen kod incelenmeden GameLake'te asla çalışmaz.",
        ],
      },
      {
        heading: "Garanti yok",
        body: [
          "GameLake'in sorunsuz çalışması için çok çalışıyoruz, ancak site herhangi bir garanti olmaksızın olduğu gibi sunulmaktadır. Yalnızca cihazınızda kayıtlı ilerleme, tarayıcınızın verileri temizlenirse kaybolabilir. Yasanın izin verdiği ölçüde GameLake, sitenin kullanımından doğan herhangi bir kayıptan sorumlu değildir.",
        ],
      },
      {
        heading: "Değişiklikler",
        body: [
          "Oyunları ve bu koşulları zaman zaman güncelleyebiliriz. En üstteki tarih en son sürümü gösterir. Sorunuz mu var? hello@gamelake.com adresine yazın.",
        ],
      },
    ],
  },
};

export default tr;
