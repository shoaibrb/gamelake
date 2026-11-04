import type { GuideSet } from "./types";

const tr: GuideSet = {
  labels: { howToPlay: "Nasıl oynanır?", tips: "Kazanma taktikleri", faq: "Sık sorulan sorular", controls: "Kontroller", modes: "Modlar" },
  games: {
    wordguess: {
      intro:
        "Kelime Tahmin'i ücretsiz oyna: gizli 5 harfli kelimeyi 6 denemede bul, her tahminden sonra renkli ipuçları al. Her gün yeni bir günün kelimesi ve sınırsız pratik oyunu.",
      howTo: [
        "Ekrandaki klavyeyle (ya da bilgisayar klavyenle) 5 harfli gerçek bir kelime yaz ve Gir'e bas.",
        "Her kare renk değiştirir: turuncu harfin doğru yerde olduğunu, turkuaz (küçük bir noktayla) harfin kelimede olduğunu ama başka yerde durduğunu, koyu ise harfin kelimede olmadığını gösterir.",
        "Bu ipuçlarını bir sonraki tahmininde kullan. Kelimeyi bulmak için 6 hakkın var.",
        "Türkçe harflerin hepsi ayrı sayılır: I ile İ, O ile Ö, U ile Ü, C ile Ç, S ile Ş ve G ile Ğ farklı harflerdir.",
        "Günün kelimesi herkes için aynıdır ve her gün değişir. Kolay, Orta ve Zor istediğin kadar oynayabileceğin pratik oyunlarıdır. Zor'da bulduğun bütün ipuçlarını yeniden kullanmalısın.",
      ],
      tips: [
        "Beş farklı ve sık kullanılan harften oluşan bir kelimeyle başla: MERAK, EKRAN ya da KALEM gibi.",
        "İkinci tahminde koyu çıkan harfleri tekrar etme, yeni harfler dene.",
        "A, E ve İ çok sık geçer; bunları erken öğrenmeye çalış.",
        "Takıldın mı? Öğret düğmesine bas (Kolay ve Orta): Hops ne bildiğini anlatır ve bütün ipuçlarına uyan bir kelime önerir.",
      ],
      faq: [
        ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından ücretsiz oyna; indirme ve hesap gerekmez."],
        ["Günün kelimesi ne zaman değişir?", "Senin saatine göre gece yarısı. Türkçe oynayan herkes aynı kelimeyi alır; sonucunu Paylaş düğmesiyle arkadaşlarınla karşılaştırabilirsin."],
        ["Renkler ne anlama geliyor?", "Turuncu: doğru harf, doğru yer. Noktalı turkuaz: harf kelimede var ama başka yerde. Koyu: harf kelimede yok."],
        ["I ile İ aynı harf mi?", "Hayır. Türkçede I ve İ ayrı harflerdir; klavyede ikisi de vardır. Bilgisayar klavyesinde i tuşu İ, ı tuşu I yazar."],
        ["Günde birden fazla kelime oynayabilir miyim?", "Evet. Günün kelimesi günde bir kez gelir, ama Kolay, Orta ve Zor'da istediğin zaman yeni bir alıştırma kelimesi açabilirsin."],
      ],
    },
    battleship: {
      intro:
        "Amiral Battı'yı kurbağa Hops'a karşı ücretsiz online oyna: tahta gemilerini göle sakla, sonra filolardan biri batana kadar sırayla ateş edin. Telefon için tasarlanmış klasik deniz savaşı tahmin oyunu. Amiral Battı'yı arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Sen ve Hops, 10×10'luk bir göle beşer gemi saklarsınız; gemilerin uzunlukları 5, 4, 3, 3 ve 2. Gemiler asla birbirine değmez.",
        "Dizilişi beğenene kadar Gemileri karıştır'a dokun, ardından Savaşı başlat'a bas.",
        "Ateş etmek için Hops'un gölünde bir kareye dokun. Turuncu işaret isabet, beyaz halka ıska demektir.",
        "İsabet ettirirsen (ya da bir gemi batırırsan) bir atış daha yaparsın. Iskaladığında sıra Hops'a geçer ve o senin gölüne ateş eder.",
        "Kazanmak için Hops senin gemilerini batırmadan önce onun bütün gemilerini batır. Kolay, Orta ve Zor, Hops'un ne kadar akıllıca nişan aldığını belirler.",
      ],
      tips: [
        "Satranç tahtası düzeniyle başla: her gemi en az iki kare uzunluğunda olduğu için onları bulmak üzere bir kare atlayarak ateş etmen yeterli.",
        "İsabetten sonra çevresindeki dört kareye ateş et; ikinci isabeti bulunca o çizgiyi takip et.",
        "Gemiler birbirine değmediği için batmış bir geminin çevresindeki bütün kareler boştur. Oralara atış harcama.",
        "Oyunun sonlarına doğru, hâlâ batmamış en büyük geminin nereye sığabileceğini düşün ve oraya nişan al.",
        "Arkadaşınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açar açmaz oyun başlar: ikiniz de gemilerinizi aynı anda yerleştirip Hazırım!'a basarsınız, sonra her atış için 30 saniyen olur. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur.",
      ],
      faq: [
        ["Amiral Battı ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından ücretsiz oyna; indirme yok, hesap yok."],
        ["Hops ne kadar akıllı?", "Kolay'da Hops rastgele ateş eder ama isabet ettirdiği gemileri batırmadan bırakmaz. Orta'da gemilerini belli bir düzenle avlar. Zor'da ise gemilerinin en büyük ihtimalle hangi karelerde olduğunu hesaplar."],
        ["Bu, klasik gemi batırma oyunu mu?", "Evet. Birçok kişinin bildiği klasik deniz savaşı tahmin oyunu; sadece sevimli bir gölde, oyuncak teknelerle oynanıyor."],
        ["Amiral Battı'yı arkadaşımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    "2048": {
      intro:
        "2048 oyna, hem de ücretsiz ve indirmeden: taşları kaydır, aynı sayıları birleştir ve altın renkli 2048 taşına kadar yüksel. Öğrenmesi bir dakika, bırakması zor; telefonda parmağınla kaydırarak oynamak için tasarlandı.",
      howTo: [
        "Yukarı, aşağı, sola ya da sağa kaydır (veya klavyedeki ok tuşlarını kullan); tahtadaki bütün taşlar gidebildikleri yere kadar kayar.",
        "Aynı sayıya sahip iki taş birbirine değdiğinde iki katı değerinde tek bir taşa dönüşür: 2 ile 2 4 olur, 4 ile 4 8 olur ve böyle devam eder.",
        "Her hamleden sonra boş bir kareye yeni bir 2 (ya da bazen bir 4) gelir.",
        "Kazanmak için 2048 taşına ulaş; istersen Devam et diyerek daha yüksek bir skor için oynamayı sürdür. Tahta dolduğunda ve birleşecek hiçbir şey kalmadığında oyun biter.",
        "Kolay modda daha geniş bir 5×5 tahta, Orta modda klasik 4×4 tahta var; ikisinde de Geri al ile son hamleni geri alabilirsin. Zor ve Günlük mod 4×4'tür ve geri alma yoktur.",
      ],
      tips: [
        "Bir köşe seç ve en büyük taşını hep orada tut. İyi oyunların çoğunda her şey o köşeye doğru kurulur.",
        "Çoğunlukla iki yön kullan (örneğin aşağı ve sol), üçüncü yöne ancak mecbur kalınca başvur.",
        "Büyük taşının yanındaki sırayı dolu ve sıralı tut ki birleşmeler zincirleme şekilde köşeye doğru aksın.",
        "Tahtanın ortasındaki küçük birleşmelerin peşine düşme; taşlarını dağıtır ve yerini doldururlar.",
      ],
      faq: [
        ["2048 ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından indirmeden ve üye olmadan ücretsiz 2048 oyna."],
        ["2048'e ulaşınca ne olur?", "Kazanırsın! İstersen 4096 ve ötesine ulaşmak ve skorunu yükseltmek için oynamaya devam edebilirsin."],
        ["Günlük 2048 var mı?", "Var. Günlük modda herkese aynı yeni taşlar aynı yerlerde gelir, bu yüzden günlük liderlik tablosundaki yarış adildir."],
        ["Hamlemi geri alabilir miyim?", "Kolay ve Orta modda son hamleni geri alabilirsin. Zor ve Günlük modda geri alma yoktur."],
      ],
    },
    nonograms: {
      intro:
        "Nonogram'ı ücretsiz çevrimiçi oyna: sayı ipuçlarıyla hangi karelerin boyanacağını bul ve küçük bir kurbağadan deniz fenerine kadar gizli resmi ortaya çıkar. Her bulmaca tahmin gerektirmeden sadece mantıkla çözülür; Kolay, Orta, Zor ve günlük resim var.",
      howTo: [
        "Her satırın yanındaki ve her sütunun üstündeki sayılar o çizgideki boyalı kare bloklarını sırasıyla gösterir. \"3 1\", 3'lük bir blok, en az bir boşluk ve 1'lik bir blok demektir.",
        "Boyamak için bir kareye dokun ya da bir satır veya sütun boyunca sürükleyerek birden çok kare boya.",
        "Boş olduğunu bildiğin kareleri işaretlemek için ✕'e geç (ya da basılı tut).",
        "Bütün satır ve sütunlar sayılarına uyunca resim renkli olarak ortaya çıkar.",
        "Kolay (5×5 ile 8×8) ve Orta (10×10) hataları hemen gösterir; Orta ve Günlük'te üç canın var. Zor (15×15) resim doğru olana kadar hiçbir şeyi kontrol etmez.",
      ],
      tips: [
        "Büyük sayılardan başla. 10 karelik bir satırda 7, nereden başlarsa başlasın ortadaki 4 kareyi kaplar: iki uçtan say ve çakışan yeri boya.",
        "Tam dolan çizgileri ara: 10 karede \"4 5\" ve bir boşluk tam 10 eder, yani bütün satır belli.",
        "Bir çizginin bütün blokları çizildiyse kalanı çarpıyla işaretle. Oto ✕ bunu senin için yapar.",
        "Hiçbir bloğun ulaşamadığı kareleri ve tamamlanmış bir bloğun iki yanını çarpıyla işaretle.",
        "Satırlar ve sütunlar arasında gidip gel: her boyadığın ya da çarpıladığın kare diğer yönde yeni bilgi verir.",
        "Takıldın mı? Öğret'e dokun, Hops sıradaki kareyi ve hangi yöntemle bulunduğunu göstersin.",
      ],
      faq: [
        ["Nonogram nedir?", "Nonogram bir resimli mantık bulmacasıdır. Her satır ve sütundaki sayılar kaç karenin yan yana boyalı olduğunu söyler; hepsini çözünce piksel bir resim ortaya çıkar. Hanjie ya da picross olarak da bilinir."],
        ["Nonogram nasıl çözülür?", "En büyük ipuçlarından başla ve bloğun her durumda kapladığı kareleri boya. Boyanamayacak kareleri çarpıyla işaretle, sonra bulduklarını kullanarak satır ve sütunlar arasında gidip gel."],
        ["Tahmin etmek gerekir mi?", "Hayır. GameLake'teki her nonogram bir programla kontrol edildi: tek bir çözümü var ve tahmin etmeden çizgi çizgi çözülebilir."],
        ["Nonogramda 0 ne demek?", "O çizgide hiç boyalı kare yok demek; hepsini çarpıyla işaretleyebilirsin."],
        ["Nonogram ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez. Her gün yeni bir günlük resim var."],
      ],
    },
    blockpuzzle: {
      intro:
        "Blok oyunu ücretsiz: tahta blokları 9×9'luk nilüferli bir gölete sürükle, satırları, sütunları ve 3×3 kutuları doldurup temizle, kombolarla yüksek puan topla. İndirme yok, telefona göre yapıldı ve her gün yeni bir günlük bulmaca var.",
      howTo: [
        "Her seferinde üç parça alırsın. Birini tahtaya sürükle ve gölgenin gösterdiği yere bırak.",
        "Bir satırı, bir sütunu ya da dokuz 3×3 kutudan birini tamamen doldur; o bloklar temizlenir ve yine yer açılır.",
        "Tek parçayla birden fazla çizgi temizlersen kombo yaparsın; her hamlede temizlemeye devam edersen seri bonusu kazanırsın.",
        "Üç parçayı da yerleştirince üç yeni parça gelir. Parçalar döndürülemez.",
        "Hiçbir parça sığmayınca oyun biter. Kolay modda parçalar daha küçüktür ve bir geri alma hakkın olur; Zor modda daha garip şekiller gelir. Günlük modda herkese aynı parçalar gelir.",
      ],
      tips: [
        "Tahtanın ortasını boş tut: 5'li çubuk ve büyük köşe gibi büyük parçalar yer ister.",
        "Yerleştirmeden önce üç parçaya da bak ve en büyüğünü, hâlâ sığarken ilk oyna.",
        "Kenarlara ve köşelere doğru inşa et; sadece tek bloğun doldurabileceği yalnız boşluklar bırakma.",
        "Çizgileri tek tek temizlemek yerine birlikte temizlenecek iki çizgi hazırla ve kombo yap.",
        "Ne yapacağını bilemedin mi? Öğret'e dokun, Hops iyi bir yer gösterip nedenini anlatsın.",
      ],
      faq: [
        ["Blok oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve üyelik yok."],
        ["Puan nasıl kazanılır?", "Yerleştirdiğin her blok bir puandır. Bir çizgi temizlemek 20, aynı anda iki çizgi 50, üç çizgi 90 puan eder; art arda temizleyen hamleler puanını dört katına kadar çıkarır."],
        ["Oyun ne zaman biter?", "Elindeki üç parçadan hiçbiri tahtaya sığmadığında. Uzun oyunların sırrı büyük parçalara yer bırakmaktır."],
        ["Parçalar döndürülebilir mi?", "Hayır. Klasik block puzzle'daki gibi parçalar şeklini korur, her birinin nereye sığacağını planlamalısın."],
        ["Günlük blok oyunu var mı?", "Evet. Günlük modda herkes aynı parçaları aynı sırayla alır, böylece puanlar adilce karşılaştırılır. Günlük serini sürdürmek için hedef puana ulaş."],
      ],
    },
    mahjong: {
      intro:
        "Taş eşleştirmeli klasik bulmaca Mahjong Solitaire'i GameLake yorumuyla ücretsiz oyna: ay ışığındaki bir gölde lotus, nilüfer yaprağı ve koi balığı taşları. İndirme yok; her tahta temizlenebilecek şekilde hazırlanıyor.",
      howTo: [
        "Aynı olan taşları ikişer ikişer eşleştirerek tahtayı temizle.",
        "Yalnızca serbest taşları seçebilirsin: üstünde hiçbir şey olmayan ve sol ya da sağ yanı açık olan taşlar.",
        "Serbest bir taşa, sonra da eşine dokun; ikisi birden kaybolur. Her çiçek herhangi bir çiçekle, her mevsim de herhangi bir mevsimle eşleşir.",
        "Kolay modda 72 taş var ve henüz seçemeyeceğin taşlar soluk görünür. Orta modda 108, Zor modda 144 taş var ve soluklaştırma yok.",
        "Eşleşecek taş kalmadı mı? Karıştır, kalan taşları yine bitirilebilecek bir tahtaya dönüştürür.",
      ],
      tips: [
        "Önce üstten ve uzun sıralardan başla; bir sıranın ortasındaki taşlar en uzun süre kapalı kalır.",
        "Üç ya da dört aynı taş serbestse seçmeden önce düşün: en çok yeni taşı açacak çifti seç.",
        "Kenarlardaki kolay çiftler hiçbir şeyi tutmuyorsa onları erkenden harcama.",
        "Çiftleri art arda hızlıca eşleştirirsen kombo yapar, ekstra puan kazanırsın.",
      ],
      faq: [
        ["Her Mahjong tahtası temizlenebilir mi?", "Evet. Her tahta, eksiksiz bir oyun tersten oynanarak oluşturuluyor, yani temizlemenin her zaman bir yolu var. Karıştırınca da bu değişmiyor."],
        ["Hangi taşları eşleştirebilirim?", "Aynı taşları; örneğin iki lotus 5'i. Dört çiçek kendi aralarında eşleşir, dört mevsim de öyle."],
        ["Bu Mahjong oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından indirmeden ve hesap açmadan ücretsiz mahjong oyna."],
        ["Günlük Mahjong var mı?", "Var. Günlük tahta o gün herkes için aynıdır ve kendine ait bir liderlik tablosu vardır."],
      ],
    },
    solitaire: {
      intro:
        "Klasik Klondike kart oyunu Solitaire'i telefonda ve bilgisayarda ücretsiz oyna. GameLake'teki her dağıtım önceden bir çözücüyle kontrol edildi, yani başlattığın her oyun kazanılabilir.",
      howTo: [
        "52 kartın hepsini üstteki dört temel desteye taşı; her türü As'tan Papaz'a doğru sırayla diz.",
        "Yedi sütunda kartları renkleri değişerek azalan sırayla diz: kırmızı 9 siyah 10'un üstüne gelir. Açık kartlardan oluşan bir diziyi tek seferde taşıyabilirsin.",
        "Boş bir sütuna yalnızca Papaz (ya da Papaz'la başlayan bir dizi) konabilir.",
        "Kart açmak için desteye dokun. Kolay ve Günlük modda kartlar birer birer, Orta ve Zor modda üçer üçer açılır.",
        "Bir karta dokunursan en uygun yere kendiliğinden gider; istersen istediğin yere sürükleyebilirsin. Geri al her zaman elinin altında; Öğret'e dokunursan Hops iyi bir hamle gösterir ve nedenini anlatır.",
      ],
      tips: [
        "Kapalı kartları fırsat buldukça aç; oyunu genelde tıkayan onlardır.",
        "Hazırda taşıyacak bir Papaz'ın yoksa sütunu boşaltma.",
        "Seçme şansın varsa desteden çekmeden önce sütunlardaki kartları oyna.",
        "Diğer renkten bir diziyi tutmak için hâlâ ihtiyacın olan küçük kartları temel destelere göndermekte acele etme.",
      ],
      faq: [
        ["Her Solitaire oyunu kazanılabilir mi?", "GameLake'te evet. Her dağıtım sana sunulmadan önce bilgisayar tarafından çözülüyor, yani kazanmanın her zaman bir yolu var."],
        ["1 kart çekme ile 3 kart çekme arasındaki fark ne?", "1 kart çekmede desteden her seferinde tek kart açılır ve oyun daha kolaydır. 3 kart çekmede üç kart birden açılır ama yalnızca en üsttekini oynayabilirsin, bu da plan yapmayı zorlaştırır."],
        ["Solitaire ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından indirmeden ve hesap açmadan ücretsiz Solitaire oyna."],
        ["Günlük Solitaire var mı?", "Var. Günlük dağıtım o gün herkes için aynıdır ve kendine ait bir liderlik tablosu vardır."],
      ],
    },
    spider: {
      intro:
        "1, 2 ya da 4 türle ücretsiz Spider Solitaire oyna. İki deste, on sütun ve tamamlanan her dizi masadan kalkarken o tatlı tık sesi.",
      howTo: [
        "Aynı türden, Papaz'dan As'a kadar sekiz tam dizi oluşturarak masayı temizle.",
        "Türü ne olursa olsun, herhangi bir kartı kendinden bir büyük kartın üstüne koyabilirsin. Ama yalnızca aynı türden diziler birlikte taşınabilir.",
        "Tek türden Papaz'dan As'a tam bir dizi tamamlandığında masadan kendiliğinden kalkar.",
        "Desteye dokunarak her sütuna birer yeni kart dağıt. Boş sütun varken dağıtamazsın.",
        "Kolay 1 tür, Orta 2 tür, Zor ise 4 türün hepsiyle oynanır. Günlük mod 2 türle oynanır.",
      ],
      tips: [
        "Mümkün olduğunca aynı türden diz; karışık türlü diziler toplu halde taşınamaz.",
        "Boş sütunlar altın değerinde. Hemen doldurmak yerine dizileri çözmek için kullan.",
        "Yeni sıra dağıtmadan önce kapalı kartları aç, çünkü her dağıtım sütunları biraz daha gömer.",
        "2 ve 4 türde Geri al en iyi dostun: bir hamle dizisini dene, bir yere varmıyorsa geri dön.",
      ],
      faq: [
        ["Kaç türle oynamalıyım?", "Oyunu öğrenmek için 1 türle (Kolay) başla, sonra 2 türe (Orta) geç; gerçek bir meydan okuma istediğinde 4 türü (Zor) dene."],
        ["Neden yeni kart dağıtamıyorum?", "Yeni sıra dağıtmadan önce her sütunda en az bir kart olmalı. Önce boş sütuna bir kart taşı."],
        ["Spider Solitaire ücretsiz mi?", "Evet, her cihazda tarayıcından indirmeden ücretsiz oynayabilirsin."],
      ],
    },
    freecell: {
      intro:
        "FreeCell'i klasik numaralı dağıtımlarla ücretsiz online oyna. Bütün kartlar en baştan açık, yani her şey planlamaya bağlı ve neredeyse her dağıtım çözülebilir.",
      howTo: [
        "Bütün kartları dört temel desteye taşı; her türü As'tan Papaz'a doğru sırayla diz.",
        "Sekiz sütunda kartları renkleri değişerek azalan sırayla diz, örneğin siyah 7'yi kırmızı 8'in üstüne koy.",
        "Kartları yeniden düzenlerken tek tek bekletmek için üstteki dört boş hücreyi kullan.",
        "Yeterince boş hücren ve boş sütunun varsa, kartları tek tek taşıyormuş gibi birkaç kartı aynı anda taşıyabilirsin.",
        "Bir karta dokunarak en uygun yere gönder ya da sürükle. Artık işine yaramayacak kartlar kendiliğinden temel destelere gider.",
      ],
      tips: [
        "Boş hücreler çabuk dolar. Onları yalnızca bir As'ı ya da küçük bir kartı açmaya açıkça yaklaştıran hamlelerde kullan.",
        "Boş bir sütun, boş bir hücreden daha değerlidir: daha uzun dizileri taşımanı sağlar.",
        "Önce As'ları ve 2'leri kurtarmaya odaklan; oyunların çoğunu tıkayan, altta kalmış küçük kartlardır.",
        "Başlamadan önce birkaç hamle ilerisini düşün. Bütün kartlar görünür, yani sürpriz yok.",
      ],
      faq: [
        ["Her FreeCell oyunu kazanılabilir mi?", "Neredeyse. Klasik numaralı dağıtımlardan yalnızca birinin (#11982) çözülemediği biliniyor ve o burada kullanılmıyor."],
        ["Dağıtım numaraları ne anlama geliyor?", "Bunlar klasik FreeCell dağıtım numaraları; böylece aynı oyunu arkadaşlarınla karşılaştırabilirsin."],
        ["FreeCell ücretsiz mi?", "Evet. Telefonda ya da bilgisayarda tarayıcından indirmeden ücretsiz oyna."],
      ],
    },
    minesweeper: {
      intro:
        "Bildiğin klasik Mayın Tarlası, bu kez telefona göre yeniden tasarlandı: nilüferlerin altında saklanan balon balıklarını uyandırmadan gölü temizle. Her tahta sadece mantıkla çözülebilir, yani asla tahmin yürütmek zorunda kalmazsın.",
      howTo: [
        "Kazmak için herhangi bir nilüfere dokun. İlk dokunuşun her zaman güvenlidir ve genelde geniş bir su alanı açar.",
        "Bir karedeki sayı, çaprazlar da dahil o kareye değen balon balığı sayısını gösterir.",
        "Bir nilüferin altında balon balığı olduğundan eminsen basılı tut (ya da Bayrak moduna geç) ve işaretle.",
        "Güvenli nilüferlerin hepsini açınca göl temizlenir. Bir balon balığına dokunursan oyun biter.",
        "Kolay (9×9, 10 balon balığı), Orta (14×10, 21) veya Zor (18×12, 36) seç ya da herkes için aynı olan Günlük gölü oyna.",
      ],
      tips: [
        "Açık suyun kenarlarından başla: yalnızca tek bir kapalı nilüfere değen 1, o nilüferin balon balığı olduğunu gösterir.",
        "Bir sayının etrafındaki balon balıklarının hepsi zaten bayraklıysa, çevresindeki diğer nilüferlerin hepsi güvenlidir.",
        "Duvar boyunca 1-2-1 ve 1-2-2-1 dizilimlerine dikkat et; bunlar her zaman aynı şekilde çözülür.",
        "Takıldın mı? Öğret'e dokun: Hops bakman gereken sayıları ve karar verdikleri nilüferleri gösterip nedenini anlatır, can simidi de oyun başına bir kez seni kurtarır.",
      ],
      faq: [
        ["Mayın Tarlası ücretsiz mi?", "Evet. GameLake Mayın Tarlası'nı telefonda, tablette ve bilgisayarda tarayıcından ücretsiz oynayabilirsin; indirme ya da üyelik gerekmez."],
        ["Hiç tahmin yapmam gerekir mi?", "Hayır. Her tahta, ilk dokunuşundan itibaren mantıkla çözülebilecek şekilde oluşturulur."],
        ["Telefonda nasıl bayrak koyarım?", "Nilüfere basılı tut ya da mod düğmesini Bayrak'a alıp dokun."],
        ["Günlük göl nedir?", "Her gün tek bir tahta, bütün oyuncular için aynı. Süren ve puanın günün liderlik tablosuna girer; her gün çözersen serin büyür."],
      ],
    },
    sudoku: {
      intro:
        "Her gün yeni bir günlük bulmaca ve üç zorluk seviyesiyle ücretsiz online Sudoku. Her bulmacanın tek bir çözümü var ve gerektirdiği tekniklere göre derecelendiriliyor; yani Kolay gerçekten kolay, Zor da gerçekten zor.",
      howTo: [
        "9×9'luk tabloyu, her satırda, her sütunda ve her 3×3'lük kutuda 1'den 9'a kadar her sayı yalnızca bir kez olacak şekilde doldur.",
        "Bir kareye dokun, sonra yerleştirmek istediğin sayıya dokun. Bilgisayarda ok tuşlarını ve 1–9 tuşlarını da kullanabilirsin.",
        "Düşünürken olası sayıları kenara yazmak için Notlar'ı aç.",
        "Yanlış bir sayı bir canına mal olur; toplam üç canın var. Takıldın mı? Öğret'e dokun: Hops bakman gereken sayıları işaretler, doldurman gereken kareyi parlatır ve nedenini anlatır; böylece sadece cevabı almak yerine yöntemi öğrenirsin.",
      ],
      tips: [
        "Önce 1'den 9'a her sayıyı kutular boyunca tek tek tara: bu \"gizli tekler\" Kolay bulmacaların çoğunu çözer.",
        "Orta ve Zor'da notları kullan. Bir satırdaki iki kare yalnızca aynı iki sayıyı alabiliyorsa, bu sayıları satırın geri kalanından sil.",
        "En dolu satıra, sütuna ya da kutuya odaklan; orada seçenek en azdır.",
        "Emin değilsen kareyi boş bırak. Can götüren bir tahmin, biraz beklemekten çok daha kötüdür.",
      ],
      faq: [
        ["Kaç tane Sudoku bulmacası var?", "Sınırsız. Yeni oyun'a her bastığında yeni bir bulmaca oluşturulur; ayrıca herkesin ortak oynadığı bir Günlük bulmaca da var."],
        ["Seviyeler arasındaki fark ne?", "Kolay'ı tekleri bularak çözebilirsin, Orta ikilileri gerektirir, Zor ise daha zorlu ikili ve kutu-satır teknikleri ister."],
        ["Bulmacaya sonra devam edebilir miyim?", "Evet. Oyunun cihazına kaydedilir ve kaldığın yerden devam eder."],
      ],
    },
    wordsearch: {
      intro:
        "Altı dilde temalı bulmacalarla ücretsiz Kelime Avı. Harf tablosuna gizlenmiş bütün kelimeleri bul; rahat 8×8'lik tahtalardan kelimelerin her yöne uzandığı zorlu 12×12'lik tablolara kadar.",
      howTo: [
        "Kelime listesine bak ve her kelimeyi tablonun içinde bul.",
        "Parmağını ya da fareni kelimenin üzerinden sürükle veya önce ilk, sonra son harfine dokun.",
        "Bulduğun kelimeler daire içine alınır ve listeden çizilir. Hepsini bulunca bulmaca biter.",
        "Kolay'da 6 kelime soldan sağa ve yukarıdan aşağı gizlenir; Orta'ya çaprazlar eklenir; Zor'da ise 12×12'lik tabloda kelimeler tersten de dahil sekiz yöne birden gider.",
      ],
      tips: [
        "Önce Ğ, J, F ya da Ö gibi az kullanılan harfleri ara. Gözüne hemen çarparlar ve kelimenin nerede olabileceğini daraltırlar.",
        "Sadece ilk harfi değil, kelimenin ilk iki harfini yan yana ara.",
        "Zor'da kelimelerin sağdan sola ve aşağıdan yukarı da gidebileceğini unutma.",
        "Biriyle yarışmak için Yarış sekmesini aç. Arkadaşınla oyna sana gönderebileceğin bir bağlantı verir; Hızlı eşleşme Türkçe oynayan bir sonraki kişiyi bulur, 20 saniye içinde kimse gelmezse Hops'la oynarsın. İkiniz de aynı bulmacayı alırsınız ve bütün kelimeleri ilk bulan kazanır.",
      ],
      faq: [
        ["Kelime Avı ücretsiz mi?", "Evet, indirmeden tarayıcında ücretsiz oynayabilirsin. Her oyunda yeni bir bulmaca hazırlanır, ayrıca bir de Günlük bulmaca var."],
        ["Hangi temalar var?", "Bulmacalar temalıdır; örneğin göl hayatı, hayvanlar, meyveler, hava durumu ve spor. Kelimeler de senin dilinde."],
        ["Telefonda oynayabilir miyim?", "Evet. Dokunmatik ekran için tasarlandı: kelimenin üzerinden sürükle ya da ilk ve son harfine dokun."],
        ["Kelime Avı'nı çevrim içi biriyle oynayabilir miyim?", "Evet. Yarış'ı seç; bağlantı göndermek için Arkadaşınla oyna'ya, Türkçe oyun arayan biriyle yarışmak için Hızlı eşleşme'ye dokun. İkiniz de aynı bulmacayı alırsınız ve ilk bitiren kazanır. Ücretsizdir, hesap gerekmez."],
      ],
    },
    scramble: {
      intro:
        "Anagram'ı ücretsiz oyna: karışık harfleri sıraya koyup her kelimeyi bul, tema da ipucun olsun. Kolaydan Zora her turda sekiz kelime, her gün yeni bir Günlük bulmaca ve arkadaşına karşı yarışlar.",
      howTo: [
        "Her turun bir teması var, Meyveler ya da Hayvanlar gibi, ve çözülecek bir dizi kelime.",
        "Kelimeyi yazmak için harflere sırayla dokun ya da klavyeden yaz. Yerleşen bir harfe dokunursan geri gider.",
        "Bütün kutular dolunca kelime kontrol edilir. Aynı harflerden oluşan başka gerçek bir kelime de kabul edilir.",
        "Karıştır harfleri yeniden karıştırır, Geç başka bir kelimeye geçer, İpucu da sıradaki doğru harfi yerine koyar (turda üç tane).",
        "Kolay'da ilk harfi verilmiş kısa kelimeler var; Orta'da 4–8 harf; Zor'da 6–10 harf. Günlük bulmaca herkes için aynıdır.",
      ],
      tips: [
        "Önce ilk harfi bul. O yerine oturunca kelimenin gerisi çok daha kolay görünür.",
        "Sık yan yana gelen harflere bak, örneğin -LER/-LAR ya da -LIK gibi ekler.",
        "Temayı kullan: aklından birkaç uygun kelime geçir, hangisinde bu harfler var bak.",
        "Takıldın mı? Karıştır. Harfleri başka bir sırada görmek kelimeyi ortaya çıkarır.",
      ],
      faq: [
        ["Anagram nedir?", "Bir kelimenin harfleri yer değiştirilerek elde edilen başka bir dizilimdir. Burada her kelimenin harfleri karışık gelir, sen doğru sıraya koyarsın."],
        ["Karışık harflerden kelime nasıl bulunur?", "Temadan ve ilk harften başla, sık yan yana gelen harfleri ara, sonra kalan harfleri dene. Harfleri yeniden karıştırmak kelimeyi görmeni kolaylaştırır."],
        ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oynanır; indirme ve üyelik yok."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. Yarış'ı seç, sonra Arkadaşınla oyna ile bağlantı gönder. İkiniz de aynı harfleri alırsınız; bütün kelimeleri önce çözen kazanır."],
      ],
    },
    groups: {
      intro:
        "Kelime Grupları ücretsiz bir kelime bağlantı oyunu: on altı kelimenin içinde dörder kelimelik dört grup saklı, onları neyin bağladığını sen bulursun. Bazı kelimeler iki gruba da uyar, o yüzden kontrol etmeden önce düşün. Dört hatada tur biter. Kolaydan Zora seviyeler, her gün yeni bir Günlük tahta ve arkadaşına karşı yarışlar var.",
      howTo: [
        "On altı kelimeye bak ve ortak bir yanı olan dördünü bul: bir şeyin türleri, bir boşluğu dolduran kelimeler ya da saklı bir desen.",
        "Dört kelimeye dokun, sonra Kontrol et'e bas. Doğruysa grup adıyla renkli bir şerit olurlar.",
        "Her yanlış tahmin dört nilüferinden birine mal olur. Dördünden üçü doğruysa Hops bir tane kaldığını söyler.",
        "Grupların dört seviyesi var: açık yeşil (en kolay), turkuaz, turuncu ve mor (kelime oyunu). Kolay ilk ikisini kullanır; Orta her birinden birini; Zor en çetrefillileri.",
        "Karıştır kelimelerin yerini değiştirir, çoğu zaman gözden kaçan bir bağı gösterir. Öğret ile Hops kalan en kolay grubu ve onun bir kelimesini söyler.",
      ],
      tips: [
        "Önce yalnızca tek bir gruba girebilecek bir kelime bul, grubu onun etrafında kur.",
        "Tuzaklara dikkat: beş kelime aynı gruba uyuyor gibiyse, biri başka bir gruptandır.",
        "Kelimeleri önüne ya da arkasına bir boşlukla söyle, örneğin ___ BALIĞI ya da BAŞ___.",
        "Uzun kelimelerin içine bak: hayvan, sayı ya da başka kelimeler saklıyor olabilirler. Mor grup genellikle kelime oyunudur.",
      ],
      faq: [
        ["Kelime Grupları nasıl oynanır?", "Ortak bir yanı olan dörder kelimelik dört grup bulman gerekir. Dört kelime seçip kontrol edersin; tur bitmeden dört kez hata yapabilirsin."],
        ["Günlük bulmaca var mı?", "Evet. Günlük tahta o gün herkes için aynıdır; sonucunu cevapları vermeden renkli karelerle paylaşabilirsin."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. Yarış'ı seç, sonra Arkadaşınla oyna ile bağlantı gönder. İkiniz de aynı kelimeleri alırsınız; dört grubu önce bulan kazanır."],
        ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oynanır; indirme ve üyelik yok."],
      ],
    },
    crossword: {
      intro:
        "Her gün yeni bir günlük mini bulmaca, ayrıca Kolay, Orta ve Zor seviyelerde sınırsız yeni bulmaca. Kendi dilinde kısa ve samimi ipuçları; telefonunda ya da bilgisayarında birkaç dakikada çözülür.",
      howTo: [
        "Seçmek için bir kareye dokun, sonra ekran klavyesiyle ya da kendi klavyenle harfleri yaz.",
        "Soldan sağa ile yukarıdan aşağı arasında geçmek için aynı kareye tekrar dokun. Geçerli ipucu klavyenin üstünde görünür.",
        "Sonraki ipucuna atlamak için ipucunun yanındaki okları ya da Tab ve Enter tuşlarını kullan.",
        "Kontrol et, yanlış harfleri kırmızıyla işaretler. Göster tek bir harfi doldurur; her bulmacada üç hakkın var.",
        "Bulmacayı çözmek için bütün tabloyu doğru doldur. Ne kadar az Göster kullanır ve ne kadar hızlı bitirirsen o kadar çok yıldız kazanırsın.",
      ],
      tips: [
        "Emin olduğun ipuçlarıyla başla; kesişen harfler gerisini çok kolaylaştırır.",
        "Sık kullanılan harflerden (ünlüler ya da K, L, R, N gibi) oluşan kısa kelimeler başlamak için en iyi yerlerdir.",
        "Göster'den önce Kontrol et'i kullan: cevabı vermeden hangi harflerin yanlış olduğunu söyler.",
      ],
      faq: [
        ["Her gün yeni bir bulmaca var mı?", "Evet. Günlük bulmaca gece yarısı yenilenir, bütün oyuncular için aynıdır ve kendi liderlik tablosu vardır."],
        ["Bulmaca ücretsiz mi?", "Evet, tamamen ücretsiz; tarayıcında indirme ya da hesap gerekmeden oynayabilirsin."],
        ["İpuçları hangi dillerde?", "İngilizce, İspanyolca, Portekizce, Türkçe, Fransızca ve Almanca. Her sürümün kendi kelimeleri ve ipuçları var; çeviri değil."],
      ],
    },
    bubbleshooter: {
      intro:
        "Balon Patlatma oyununu ücretsiz oyna: nişan al, duvardan sektir ve aynı renkten üç balonu birleştirip patlat. Tavan balonları çizginin ötesine itmeden bütün gölü temizle. İndirme yok, telefona göre tasarlandı.",
      howTo: [
        "Nişan almak için fırlatıcının üstünde parmağını sürükle (ya da basılı tut). Noktalı çizgi, duvardan bir sekme dahil balonun nereye gideceğini gösterir. Atmak için bırak.",
        "Balon, başka bir balona ya da tavana değdiği yere yapışır. Aynı renkten üç ya da daha fazlasını birleştirirsen patlarlar.",
        "Artık tavana bağlı olmayan balonlar düşer ve ekstra puan kazandırır; büyük grupları tutan balonları hedefle.",
        "Sıradaki balona geçmek için fırlatıcıya dokun (ya da Değiştir'e bas). Sadece tahtada hâlâ bulunan renkler gelir.",
        "Birkaç atışta bir tavan bir sıra iner; fırlatıcının altındaki noktalar geri sayar. Bir balon alttaki çizgiyi geçerse oyun biter. Hepsini patlatırsan kazanırsın.",
      ],
      tips: [
        "Bütün bir grubu düşüren atışları ara: sarkan bir salkımın tepesindeki üç balonu patlatmak on balon daha düşürebilir.",
        "Duvarları kullan. Sektirme atışı, engellerin arkasına ve düz atışla ulaşamadığın boşluklara girer.",
        "Fırlatıcıdaki balon hiçbir yere uymuyorsa değiştir ya da rengi zaten büyüyen bir yere bırak.",
        "Ortayı alçak tut: ortada biriken balonlar tavan indiğinde çizgiye ilk ulaşır.",
        "Her rengin kendi sembolü var (kalp, yıldız, yaprak, damla, ay ve çiçek); şekle bakarak da eşleştirebilirsin.",
      ],
      faq: [
        ["Balon Patlatma oyunu nasıl kazanılır?", "Hiçbir balon alttaki çizgiyi geçmeden tahtadaki bütün balonları patlat. Büyük grupları tutan balonları hedefle: altlarında asılı olan her şey bir anda düşer ve ekstra puan getirir."],
        ["Balon Patlatma ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oynarsın; indirme ve hesap gerekmez."],
        ["Kolay, Orta ve Zor arasındaki fark nedir?", "Kolay 4 renk, balonun nereye yapışacağını gösteren tam nişan çizgisi ve yavaş bir tavanla oynanır. Orta beşinci, Zor altıncı rengi ekler; nişan çizgisi kısalır, tavan hızlanır."],
        ["Günlük bölüm var mı?", "Evet. Günlük bölüm herkes için aynıdır, gece yarısı değişir ve kendi sıralaması vardır."],
        ["Renk körü oyuncular oynayabilir mi?", "Evet. Her balon rengi kendi sembolünü de taşır, böylece balonları şekline göre eşleştirebilirsin."],
      ],
    },
    watersort: {
      intro:
        "Su Sıralama (Water Sort) oyununu ücretsiz online oyna: Her kavanoz tek renk olana kadar renkli suyu cam kavanozlar arasında dök. Yüzlerce bölüm, günlük bulmaca, gerektiğinde fazladan kavanoz ve bir sonraki dökmeyi gösteren Öğret düğmesiyle sakin bir renk sıralama oyunu. İndirme yok, telefona göre yapıldı.",
      howTo: [
        "Bir kavanozu almak için ona dokun, sonra içine dökmek için başka bir kavanoza dokun.",
        "Su yalnızca aynı rengin üstüne ya da boş bir kavanoza dökülür. Üstteki rengin bütün katmanları, sığdığı kadar, birlikte dökülür.",
        "Her kavanoz 4 katman alır. Tek renkle dolan kavanoza nilüfer tıpa takılır ve o kavanoz biter.",
        "Kazanmak için her rengi kendi kavanozuna topla. Daha az dökme daha çok yıldız getirir: Üç yıldız için Hops'un en iyi çözümünü (par) yakala.",
        "Kolay'da 4-5, Orta'da 7-8, Zor'da 10-12 renk var. Birkaç dökmeyi geri alabilir, Kolay ve Orta'da her bölümde bir kez fazladan boş kavanoz ekleyebilirsin. Günlük bulmaca herkes için aynıdır.",
      ],
      tips: [
        "Olabildiğince uzun süre en az bir kavanozu boş tut. Gömülü bir rengi çıkarmak için en iyi aracın odur.",
        "Fırsat bulunca bir kavanozu bitir: dolu kavanoz artık yolunu kesmez.",
        "Boş kavanoza dökmeden önce altta hangi rengin açığa çıkacağına bak ve onun gidecek bir yeri olduğundan emin ol.",
        "Gerekmedikçe bir rengi iki kavanoza bölme: sonra toplamak fazladan dökme ister.",
        "Takıldın mı? Öğret'e dokun: Hops kazanan bir yol bulur ve sıradaki dökmeyi basit sözlerle anlatır.",
      ],
      faq: [
        ["Su Sıralama nasıl oynanır?", "Bir kavanoza, sonra başka birine dokunarak ilkindeki suyu ikinciye dök. Su yalnızca aynı rengin üstüne ya da boş kavanoza gider. Her renk kendi kavanozunda olunca kazanırsın."],
        ["Her bölümün çözümü var mı?", "Evet. Her bölüm sen oynamadan önce bir çözücüyle denetlenir, fazla kolay olanlar atılır. Par, çözücünün en iyi yolundaki dökme sayısıdır."],
        ["Takılınca ne yapmalıyım?", "Birkaç dökmeyi geri al, Kolay ve Orta'da fazladan kavanozu ekle ya da bölüme baştan başla. Öğret her zaman hâlâ kazandıran bir dökmeyi gösterir ya da oradan çözüm kalmadıysa söyler."],
        ["Su Sıralama ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve üyelik gerekmez."],
        ["Renk körü oyuncular oynayabilir mi?", "Evet. Her rengin her katmanında kendi sembolü (kalp, yıldız, damla, yaprak, ay ve daha fazlası) var, yani şekle göre de sıralayabilirsin."],
      ],
    },
    snake: {
      intro:
        "Rengârenk bir gölde klasik yılan oyunu. Yılanı yönlendir, elma, böğürtlen ve altın nilüfer çiçeklerini ye; kendi kuyruğunu ısırmadan olabildiğince uza.",
      howTo: [
        "Dönmek için tahtada parmağını kaydır, ok tuşlarını ya da WASD'yi kullan veya ekrandaki yön tuşlarına dokun.",
        "Elma ve böğürtlenler 10 puan değerindedir ve seni bir birim uzatır. Altın nilüfer 50 puan değerindedir ve seni üç birim uzatır.",
        "Yemleri art arda hızlıca yiyerek ×5'e kadar çıkan bir kombo çarpanı topla.",
        "Kolay ve Orta'da kenarlardan geçip öbür taraftan çıkabilirsin. Zor'da kenarlar duvardır ve yılan en hızlı hâlindedir.",
        "Yılan kendini ısırdığında (ya da Zor'da duvara çarptığında) oyun biter. 10 uzunluğa ulaşırsan oyun galibiyet sayılır.",
      ],
      tips: [
        "Uzadıkça tahtanın dış kenarlarında dolaş, ortayı boş bırak.",
        "Dönüşünü yeme gelince değil, gelmeden önce planla; çoğu oyun hızlıyken yapılan keskin bir dönüşle biter.",
        "Altın nilüferler uzun süre kalmaz. Onlara dar bir aralıktan değil, yol açıkken git.",
      ],
      faq: [
        ["Yılan oyununu telefonda oynayabilir miyim?", "Evet. Dönmek için tahtanın herhangi bir yerinde parmağını kaydır ya da ekrandaki yön tuşlarını kullan."],
        ["Yılan oyunu ücretsiz mi?", "Evet. İndirmeden tarayıcında ücretsiz oyna. En iyi skorun her hız için ayrı kaydedilir."],
        ["Hızlar arasındaki fark ne?", "Kolay yavaştır ve kenarlardan geçilebilir, Orta daha hızlıdır, Zor ise en hızlısıdır; kenarlar duvardır ve daha çok puan kazandırır."],
      ],
    },
    tictactoe: {
      intro:
        "Bambu tahtada XOX: kurbağa Hops'a karşı üç seviyede oyna ya da telefonu arkadaşına uzatıp aynı ekranda birlikte oynayın. XOX'u arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Sen bambu X'sin, Hops ise turuncu simitlerle oynar. Sırayla boş bir kareye birer işaret koyun.",
        "Kazanmak için üç işaretini yan yana, alt alta ya da çapraz olarak diz.",
        "Dokuz karenin hepsi dolar ve kimse üçlü yapamazsa oyun berabere biter.",
        "Hops'a karşı Kolay, Orta veya Zor'u seç ya da aynı cihazda arkadaşınla oynamak için 2 oyuncu'yu seç.",
      ],
      tips: [
        "Mümkünse ilk hamlende ortayı al; orta kare dört olası çizginin parçasıdır.",
        "Ortayı alamıyorsan kenarı değil, köşeyi al.",
        "Kendi çizgine gitmeden önce Hops'un üçlü yapmak üzere olup olmadığını mutlaka kontrol et.",
        "Çatal kur: ikisi de tek bir işarete ihtiyaç duyan iki çizgi. Hops sadece birini engelleyebilir.",
        "Arkadaşınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açar açmaz oyun başlar ve her hamle için 30 saniyen var. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur.",
      ],
      faq: [
        ["Zor'da Hops'u yenmek mümkün mü?", "Hops Zor'da kusursuz oynar, bu yüzden alabileceğin en iyi sonuç beraberliktir. Kolay ve Orta'da ise cezalandırabileceğin hatalar yapar."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. 2 oyuncu'yu seç ve aynı telefonda ya da bilgisayarda sırayla oynayın."],
        ["XOX ücretsiz mi?", "Evet, indirmeden tarayıcında ücretsiz oynayabilirsin."],
        ["XOX'u arkadaşımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    connect4: {
      intro:
        "Kurbağa Hops'a ya da bir arkadaşına karşı ücretsiz online 4 Taş. Pullarını bırak, rakibini engelle ve dördü yan yana getiren ilk kişi sen ol. Birçok kişinin Connect 4 olarak bildiği klasik oyun. 4 Taş'ı arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Pul bırakmak için bir sütuna dokun. Pul, en alttaki boş yere düşer.",
        "Sen yeşil pullarla, Hops turuncu pullarla oynar. Sırayla birer pul bırakın.",
        "Kazanmak için dört pulunu yatay, dikey ya da çapraz olarak yan yana getir.",
        "Tahta dolar ve kimse dörtlü yapamazsa oyun berabere biter. Kolay, Orta veya Zor'u seç ya da aynı cihazda 2 oyuncu oyna.",
      ],
      tips: [
        "Oyunun başında ortadaki sütuna oyna; en çok olası çizginin parçası odur.",
        "Her hamleden önce Hops'un bir sonraki hamlede kazanıp kazanamayacağına bak ve engelle.",
        "Üst üste duran tehditler kur: aynı sütunda iki kez ihtiyacın varsa, rakibin ikinci yeri sana bırakmak zorunda kalabilir.",
        "Rakibinin ihtiyaç duyduğu karenin hemen altına pul bırakmaktan kaçın.",
        "Arkadaşınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açar açmaz oyun başlar ve her hamle için 45 saniyen var. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur.",
      ],
      faq: [
        ["Hops ne kadar güçlü?", "Kolay'da birkaç hamle, Orta'da dört, Zor'da ise altı hamle ileriyi görür; Zor gerçekten zorlar."],
        ["4 Taş'ü iki kişi oynayabilir miyim?", "Evet. 2 oyuncu'yu seç ve her hamlede cihazı birbirinize uzatın."],
        ["Ücretsiz mi?", "Evet. Telefonda ya da bilgisayarda, indirmeden tarayıcında ücretsiz oyna."],
        ["4 Taş'ı arkadaşımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    reversi: {
      intro:
        "Reversi'yi Hops kurbağaya ya da aynı ekranda bir arkadaşına karşı ücretsiz oyna. Nilüfer yapraklarınla Hops'un pembe lotus çiçeklerini sıkıştır, onları kendi rengine çevir ve oyunu tahtada en çok taşla bitir. Kolay, Orta ve Zor seviyeler; ayrıca iyi bir hamleyi gösterip nedenini anlatan bir Öğret düğmesi var. Reversi'yi arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Tahta 8×8 su karesinden oluşur ve ortada her renkten ikişer olmak üzere dört taşla başlar. Sen yeşil nilüfer yapraklarıyla oynar ve ilk hamleyi yaparsın; Hops pembe lotus çiçekleriyle oynar.",
        "Taş koymak için noktalardan birine dokun. Noktalar geçerli hamleleri gösterir: her hamle, yeni taşınla mevcut bir taşın arasında Hops'un taşlarından en az bir sırayı yatay, dikey ya da çapraz olarak sıkıştırmalıdır.",
        "Sıkışan bütün taşlar aynı anda her yönde senin rengine döner. Tek bir hamle birkaç sırayı birden çevirebilir.",
        "Geçerli hamlen yoksa pas geçersin ve Hops tekrar oynar. İki taraf da oynayamadığında, genellikle tahta dolunca, oyun biter.",
        "Sonunda en çok taşı olan kazanır. Kolay, Orta ya da Zor'u veya aynı cihazda 2 oyuncuyu seç; ipucu istediğinde Öğret'e bas.",
      ],
      tips: [
        "Köşeleri al. Köşedeki bir taş asla geri çevrilemez ve yanındaki kenarları tutmana yardım eder.",
        "Boş bir köşenin hemen yanındaki karelerden, özellikle çapraz olandan uzak dur. Oraya oynamak çoğu zaman köşeyi rakibe hediye eder.",
        "Oyunun başında olabildiğince çok taş çevirmeye çalışma. Daha az taş çoğu zaman rakip için daha az hamle demektir; iyi hamlesi kalmayan kaybeder.",
        "Oynamadan önce rakibin kaç cevabı kalacağını say: rakibi bir ya da iki seçenekle bırakan hamle genelde güçlüdür.",
        "Kenarlarda dikkatli ol. Güvenli bir kenar taşı iyidir, ama iki yandan sıkıştırılabilen bir kenar taşı rakibe hediyedir.",
        "Arkadaşınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açar açmaz oyun başlar ve her hamle için 45 saniyen var. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur.",
      ],
      faq: [
        ["Reversi nasıl oynanır?", "İki oyuncu, ortada dört taşla başlayan 8×8'lik bir tahtaya sırayla taş koyar. Her hamle, yeni taşla kendi taşlarından biri arasında rakibin en az bir düz sırasını sıkıştırmalıdır; sıkışan taşlar senin rengine döner. Hamlen yoksa pas geçersin; kimse oynayamadığında en çok taşı olan kazanır."],
        ["Reversi'de nasıl kazanılır?", "Köşeleri al, boş köşelerin yanındaki karelerden uzak dur ve rakibi az sayıda iyi hamleyle bırak. Oyunun ortasında çok taşın olması, köşelere ve son iyi hamlelere sahip olmaktan çok daha az önemlidir."],
        ["Reversi ile Othello aynı oyun mu?", "Othello aynı oyunun tescilli bir markasıdır. Burada standart kurallar geçerlidir: aynı 8×8 tahta, aynı dört taşlı başlangıç ve aynı çevirme kuralı."],
        ["Reversi'de hamle yapamazsan ne olur?", "Pas geçersin ve rakibin tekrar oynar. İki oyuncu da oynayamıyorsa oyun biter ve taşlar sayılır."],
        ["Hops ne kadar güçlü?", "Kolay'da sık hata yapar ve köşeleri kolayca verir, Orta'da iki hamle, Zor'da beş hamle ileriyi düşünür ve son on kareyi kusursuz oynar."],
        ["Reversi ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
        ["Reversi'yi arkadaşımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    chess: {
      intro:
        "Hops'a karşı üç farklı güç seviyesinde ya da aynı ekranda bir arkadaşına karşı ücretsiz online satranç oyna. Rok, geçerken alma ve terfi dahil bütün kurallar geçerli. Satrancı arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Beyazlarla oynuyorsun ve ilk hamle senin. Bir taşa dokunup gidebileceği kareleri gör, sonra işaretli bir kareye dokun ya da taşı sürükle.",
        "Her taşın kendine özgü hareketi var: piyon ileri, at L şeklinde, fil çapraz, kale düz çizgide, vezir her yöne, şah ise bir kare gider.",
        "Kazanmak için rakibin şahına kaçış yolu kalmayacak şekilde şah çek (şah mat).",
        "Pat, üç kez aynı pozisyonun tekrarı, 50 hamle kuralı ya da mat için yetersiz taş durumunda oyun berabere biter.",
        "Piyonun karşı uca ulaştığında hangi taşa terfi edeceğini seç. Kolay ve Orta'da Geri al kullanılabilir.",
      ],
      tips: [
        "Piyonlarınla merkezi kontrol et, atlarını ve fillerini erkenden oyuna sok.",
        "Şahını güvende tutmak için ilk on hamle içinde rok yap.",
        "Her hamleden önce rakibinin son hamlesinin neyi tehdit ettiğini kendine sor.",
        "Açılışta iyi bir sebep olmadan aynı taşı iki kez oynama.",
        "Oyun bitince Oyun analizi'ne dokun: Hops her hamleyi En iyi'den Büyük hata'ya kadar değerlendirir, iki tarafın isabetini gösterir ve daha iyi bir hamleyi okla çizer.",
        "Arkadaşınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açar açmaz oyun başlar. Renkler her oyunda değişir ve her oyuncunun 10 dakikalık bir saati var, her hamlede 5 saniye eklenir. Beraberlik teklif edebilir ya da oyunu terk edebilirsin. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur.",
      ],
      faq: [
        ["Bilgisayara karşı satranç oynayabilir miyim?", "Evet. Hops Kolay, Orta ve Zor seviyelerde oynar. Zor'da daha derin hesaplar ve hamleleri geri almana izin vermez."],
        ["İki kişi aynı cihazda oynayabilir mi?", "Evet. 2 oyuncu'yu seç; tahta tek ekranda paylaşılır. İlk hamleden önce saat düğmesine dokunarak süre ekleyebilirsin (3 + 2, 5 ya da 10 dakika)."],
        ["Bu satranç oyunu ücretsiz mi?", "Evet. İndirme ya da hesap gerekmeden tarayıcında ücretsiz oynayabilirsin."],
        ["Satrancı arkadaşımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    checkers: {
      intro:
        "Hops adlı kurbağaya karşı üç seviyede ya da aynı ekranda bir arkadaşına karşı ücretsiz online dama oyna. Burada klasik 8×8 Amerikan daması (İngiliz daması) oynanır: taşlar çapraz gider, almak zorunludur, art arda alma ve dama çıkarma vardır. Damayı arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Sen alttaki yeşil nilüferlerle oynarsın ve ilk sen başlarsın; Hops ahşap taşlarla oynar. Taşlar yalnızca su karelerinde durur.",
        "Bir taşa, sonra parlayan bir kareye dokun ya da taşı sürükle. Normal bir taş çapraz olarak bir kare ileri gider.",
        "Rakip taşın üzerinden çapraz atlayıp arkasındaki boş kareye inerek onu alırsın. Alabiliyorsan almak zorundasın ve alabildiğin sürece atlamaya devam edersin. Almak zorunda olan taşlarda kesikli turuncu bir halka görünür.",
        "Son sıraya ulaşan taş dama olur. Dama ileri ve geri çapraz olarak birer kare gider ve alır.",
        "Dikkat: Türk daması düz hareket eden taşlarla oynanır, burada ise çapraz hareketli klasik 8×8 Amerikan daması kuralları geçerlidir: taşlar sadece ileri alır, dama birer kare gider.",
        "Rakibin bütün taşlarını alan ya da onu hamlesiz bırakan kazanır. Taş alınmadan 40'ar hamle ya da aynı konumun üç kez tekrarı beraberliktir.",
      ],
      tips: [
        "Arka sıranı olabildiğince dolu tut: o kareler korunurken Hops dama çıkaramaz.",
        "Kenardaki taşlar alınamaz, güvenli birer basamaktır.",
        "Oynamadan önce taşının önünde çapraz bir rakip taş ve arkasında boş kare kalıp kalmayacağına bak.",
        "Zorunlu almayı kullan: Hops'a bir taş ver ki almak zorunda kalsın, karşılığında çifte atlama hazırla.",
        "Öndeysen taşları bire bir değiş: tahtada taş azaldıkça üstünlüğün daha çok işe yarar.",
        "Takıldın mı? Öğret'e bas, Hops iyi bir hamleyi işaretleyip nedenini anlatsın.",
        "Arkadaşınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açar açmaz oyun başlar ve her hamle için 45 saniyen var. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur.",
      ],
      faq: [
        ["Dama nasıl oynanır?", "Bu sürümde her oyuncu 8×8 tahtanın koyu karelerinde 12 taşla başlar. Taşlar çapraz bir kare ileri gider ve rakip taşın üzerinden atlayarak alır. Almak zorunludur, art arda alınabilir ve son sıraya ulaşan taş geri de gidebilen dama olur. Rakibini taşsız ya da hamlesiz bırakan kazanır."],
        ["Damada taş almak zorunlu mu?", "Evet. Alabiliyorsan almak zorundasın. Birden fazla alma varsa hangisini seçeceğine sen karar verirsin ama bütün atlamaları tamamlamalısın."],
        ["Türk damasından farkı ne?", "Türk damasında taşlar düz (ileri ve yana) gider ve dama uzun gider. Burada klasik 8×8 Amerikan daması oynanır: taşlar çapraz gider, sadece ileri alır ve dama birer kare gider."],
        ["Damada nasıl kazanılır?", "Rakibin bütün taşlarını al ya da hareket edemeyecek hale getir. Arka sıranı koru, çifte atlamaya izin veren boşluklar bırakma ve erkenden dama çıkarmaya çalış."],
        ["Bilgisayara karşı dama oynayabilir miyim?", "Evet. Hops Kolay, Orta ve Zor seviyede oynar. Kolay öğrenmek için idealdir, Zor ise birçok hamle ileriyi düşünür."],
        ["İki kişi aynı cihazda oynayabilir mi?", "Evet. 2 oyuncu'yu seç ve aynı telefon, tablet ya da bilgisayarda sırayla oynayın."],
        ["Ücretsiz mi?", "Evet. İndirme ya da üyelik olmadan tarayıcında ücretsiz."],
        ["Damayı arkadaşımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    jigsaw: {
      intro:
        "Ücretsiz online yapboz oyna: tilkiler, pandalar, martılar, mercan resifi, liman kasabası ve daha fazlasını içeren 16 detaylı resimden kesilmiş, çıkıntılı ve girintili gerçek yapboz parçaları. Parçaları tahtaya sürükle, yerine oturunca tık sesini duy; 12 ile 63 parça arasında seç. İndirme yok, telefona göre yapıldı.",
      howTo: [
        "Bir mod seç: Kolay'da 12, Orta'da 35, Zor'da 63 parça var. Günlük yapboz herkes için aynı resim ve aynı kesim.",
        "Boştaki parçalar tahtanın altındaki tepside bekler (büyük ekranda yanında). Daha fazlasını görmek için tepsiyi yana kaydır.",
        "Bir parçayı tahtaya sürükle. Yerine yaklaşınca tık diye oturur ve orada kalır.",
        "Birbirine ait iki boş parça, birini diğerinin yanına bırakınca birleşir ve artık birlikte hareket eder.",
        "Takıldın mı? Silik resim, resmin soluk bir kopyasını tahtada gösterir; Kenarlar yalnızca düz kenarlı parçaları gösterir; Öğret ise bir parçayı ve yerini işaretler.",
      ],
      tips: [
        "Önce dört köşeyle, sonra kenarın geri kalanıyla başla: düz kenarlı parçalar her zaman çerçeveye gider.",
        "Renklere göre ayır. Gökyüzü parçaları üste, su ve çimen alta gider.",
        "Bitirdiğin yerden devam et: tamamlanmış bir bölgenin yanındaki parçaları bulmak en kolayıdır.",
        "Şekle de bak. İki yanında çıkıntı olan parça, girintili iki parçanın arasına girer.",
        "Küçük parça gruplarını tahtanın dışında birleştir, sonra bütün grubu bir kerede yerine bırak.",
      ],
      faq: [
        ["Yapboz oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından indirmeden ve hesap açmadan ücretsiz oyna."],
        ["Kaç parça var?", "Kolay'da 12, Orta'da 35, Zor'da 63, Günlük'te 30 parça var."],
        ["Resmi ben seçebilir miyim?", "Evet. Kolay, Orta ve Zor'da Resim'e dokunup göl resimlerinden istediğini seç. Günlük yapbozda resim önceden seçilidir."],
        ["Silik resim nedir?", "Bitmiş resmin tahtadaki soluk kopyası; her parçanın nereye gittiğini görmeni sağlar. Kolay'da açıktır, Orta'da ve Günlük'te açabilirsin, Zor'da yoktur."],
        ["Günlük yapboz var mı?", "Var. Her gün yeni bir Günlük yapboz çıkar: herkes için aynı resim ve aynı kesim, kendi liderlik tablosuyla."],
        ["Telefonda yapboz nasıl oynanır?", "Tahta ekrana sığar, parçalar da altındaki tepside bekler. Parçalara bakmak için tepsiyi yana kaydır, bir parçayı yukarı, tahtaya sürükle."],
      ],
    },
    ludo: {
      intro:
        "Kızma Birader'i ücretsiz online oyna: kurbağa Hops ve göldeki arkadaşlarına karşı ya da telefonu elden ele vererek 2-4 kişi. Zarı at, dört taşını nilüfer yolunda ilerlet ve herkesten önce eve sok. Kızma Birader'i arkadaşlarınla online da oynayabilirsin, 2 ile 4 kişi: bir bağlantı gönder, telefondan ya da bilgisayardan katılsınlar.",
      howTo: [
        "1-3 bota karşı oynamak için Kolay, Orta ya da Zor'u, aynı cihazda 2-4 kişi oynamak için Arkadaşlar'ı seç. Oyuncu sayısını seçip Başla'ya dokun.",
        "Zar atmak için zara dokun. Bir taşı gölünden başlangıç karesine çıkarmak için 6 atman gerekir.",
        "Parlayan bir taşa dokun, zar kadar ilerlesin. Tek bir hamle varsa taş kendiliğinden gider.",
        "6 atarsan tekrar atarsın, ama üst üste üç 6 sıranı kaybettirir. Rakip taşın üstüne gelirsen onu gölüne geri yollarsın. Yıldızlar ve başlangıç kareleri güvenlidir.",
        "Gölün etrafını bir kez dolaş, sonra kendi renkli ev yoluna gir. Eve girmek için tam sayı gerekir. Dört taşını ilk eve sokan kazanır.",
      ],
      tips: [
        "6'ları erken taş çıkarmak için kullan: oyunda ne kadar taşın varsa her zarda o kadar seçeneğin olur.",
        "Bir rakibin bir ila altı kare önünde durma: tam oraya gelip seni yakalayabilir. Yıldızlar ve başlangıç kareleri güvenlidir.",
        "Çok yol almış bir taşı yakalamak rakibi en çok geriye atar.",
        "Ev yolundaki taşa kimse dokunamaz; tehlikedeki taşları acele ettir, güvende olanları beklet.",
        "\"Öğret\" düğmesini aç, Hops her turda iyi bir hamleyi gösterip nedenini anlatsın.",
        "Arkadaşlarınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç, 2, 3 ya da 4 oyuncu seç ve bağlantıyı gönder. En az bir arkadaşın katıldığında Hops ile hemen başla'ya basabilirsin; boş yerlere Hops oturur. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur. Her sıra için 20 saniyen var.",
      ],
      faq: [
        ["Kızma Birader'de taş nasıl çıkar?", "6 atman gerekir. Taş başlangıç karene çıkar ve 6 attığın için bir kez daha zar atarsın."],
        ["Üst üste üç 6 atarsam ne olur?", "Sıran hemen biter ve üçüncü 6 oynanmaz. Sıra sonraki oyuncuya geçer."],
        ["Yıldızın üstündeki taş yenir mi?", "Hayır. Yıldızlar ve renkli başlangıç kareleri güvenlidir: oradaki taş yenmez, farklı renkler aynı kareyi paylaşabilir."],
        ["Eve girmek için tam sayı mı gerekir?", "Evet. Taş eve ancak tam sayıyla girer. Zar fazla gelirse başka bir taşı oynat."],
        ["Kaç kişi oynayabilir?", "İki ile dört kişi. 1, 2 ya da 3 bota (Hops, ördek Pip ve kaplumbağa Shelly) karşı oyna ya da Arkadaşlar'ı seçip cihazı sırayla verin."],
        ["Botlar ne kadar iyi oynuyor?", "Kolay'da neredeyse rastgele oynarlar, Orta'da mantıklı oynarlar ama ara sıra hata yaparlar, Zor'da ise her zaman taş yemeyi, güvenli kareleri ve eve en kısa yolu ararlar."],
        ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ya da hesap gerekmez. Yarıda bırakırsan oyunun kaydedilir."],
        ["Kızma Birader'i arkadaşlarımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Bir masada dört kişiye kadar oynanır. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    dominoes: {
      intro:
        "Kurbağa Hops'a karşı ücretsiz online domino oyna. Çift altılı setle klasik çekmeli domino: uçları eşleştir, elini ondan önce bitir ve 100 puana ulaş; Kolay, Orta ya da Zor. Taş çekmeden mi oynamak istersin? Bloklu dominoya geç. Telefona göre yapıldı, indirme yok. Dominoyu arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Sen ve Hops 28 taşlık çift altılı setten 7'şer taş alırsınız. Kalanlar kapalı olarak pazarda durur.",
        "En yüksek çifti (6-6, sonra 5-5…) olan oyuna başlar. Kimsede çift yoksa en ağır taş başlar.",
        "Sıran gelince sayısı iki açık uçtan birine uyan bir taş oyna. Oynanabilecek taşlar yukarı kalkar: birine dokun ya da bir uca sürükle. İki uca da uyuyorsa istediğin uca dokun.",
        "Hiçbir taş uymuyor mu? Pazara dokun ve uyan bir taş gelene kadar çek. Pazar boşsa pas geçersin. Bloklu kurallarda taş çekilmez: sadece pas geçersin.",
        "Elini bitirerek eli kazan ve Hops'un elinde kalan puanları al. Kimse oynayamazsa oyun kilitlenir ve eli hafif olan kazanır. 100 puana (Kolay'da 50) ilk ulaşan maçı kazanır.",
      ],
      tips: [
        "6-6 ve 6-5 gibi ağır taşları erken elden çıkar: Hops elini önce bitirirse elindeki her puan onun olur.",
        "Çiftleri de erken oyna: çift taş tek bir sayıya uyar, elde kalma ihtimali en yüksek olandır.",
        "Hops hangi ucu bırakırsa bıraksın cevap verebilmek için elinde farklı sayılar tut.",
        "Aynı sayıdan birkaç taşın varsa o sayıyı açık uç yap: cevap vermeye devam edebilirsin.",
        "Hops taş çektiğinde ya da pas geçtiğinde dikkat et: o anki uçlardaki sayılardan hiç yok. Bu sayıları açık bırak, yine çeksin.",
        "Takıldın mı? Öğret düğmesine bas: Hops iyi bir taşı işaretler ve nedenini anlatır.",
        "Arkadaşınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açar açmaz oyun başlar ve her hamle için 45 saniyen var. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur.",
      ],
      faq: [
        ["Domino nasıl oynanır?", "Her oyuncu 7 taş alır. En yüksek çift başlar, sonra oyuncular sırayla sayısı açık uçlardan birine uyan taşlar koyar. Oynayamazsan pazardan çekersin (pazar boşsa pas geçersin). Bütün taşlarını ilk bitiren eli kazanır ve rakibin elinde kalan puanları alır."],
        ["Dominoda puan nasıl hesaplanır?", "Bu çekmeli oyunda eli kazanan, rakibin elinde kalan taşların toplam puanını alır. Oyun kilitlenirse puanı az olan kazanır ve diğerinin puanını alır. Maç 100 puana, Kolay'da 50 puana kadar oynanır."],
        ["Kimse oynayamazsa ne olur?", "Oyun kilitlenir. İki el sayılır ve puanı düşük olan eli kazanır. Puanlar eşitse kimse puan almaz."],
        ["Çekmeli ve bloklu domino arasındaki fark nedir?", "Çekmeli dominoda oynayamadığında pazardan taş çekersin. Bloklu dominoda çekecek pazar yoktur, sadece pas geçersin; bu yüzden rakibin uçlarını kapatmak daha da önemlidir."],
        ["Çift altılı domino setinde kaç taş var?", "28 taş: 0'dan 6'ya kadar her sayı çifti bir kez bulunur, 0-0'dan 6-6'ya yedi çift dahil. Bütün setin toplamı 168 puandır."],
        ["Dominoda en iyi strateji nedir?", "Ağır taşları ve çiftleri erken oyna, elinde farklı sayılar tut, en çok taşın olan sayıya doğru oyna ve rakibin hangi sayılarda taş çektiğini ya da pas geçtiğini hatırla."],
        ["Bu domino oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oynanır; indirme ve hesap gerekmez."],
        ["Dominoyu arkadaşımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    spacerocks: {
      intro:
        "Uzay Kayaları ücretsiz bir uzay oyunu: Hops'un küçük nilüfer uzay gemisini göl üzerindeki yıldızlı gece göğünde uçur ve kayalar sana çarpmadan onları parçala. Büyük kayalar ortanca parçalara, ortancalar küçüklere bölünür; uçan daireler de gelip sana ateş eder. Telefonda ya da bilgisayarda oyna, günlük dalgayı dene ya da bir arkadaşınla online yarış.",
      howTo: [
        "Sol ve sağ oklarla (ya da A ve D) dön, yukarı okla (ya da W) uç, Boşluk ile ateş et. Telefonda Nişan (ateş etmek istediğin yere gökyüzünde dokun, Hops kendisi döner ve ateş eder) ya da Kumanda (solda dönme ve uçma, sağda Ateş) seç.",
        "Uç'u bıraktığında gemin uzaydaki gibi kaymaya devam eder. Yavaşlamak için arkanı dön ve ters yöne uç.",
        "Her şey kenarlardan geçer: bir kenardan çıkınca karşı kenardan girersin. Kayalar ve atışlar da öyle.",
        "Büyük kayalar 20 puan ve ikiye bölünür, ortancalar 50, küçükler 100 puan. Büyük uçan daire 200, küçüğü 1.000 puan.",
        "Dalgayı bitirmek için bütün kayaları kır; sonraki dalgada daha çok ve daha hızlı kaya olur. Her 10.000 puanda (Kolay'da 5.000) bir gemi kazanırsın. Son gemin vurulunca oyun biter.",
      ],
      tips: [
        "Ortaya yakın dur ve kayaların sana gelmesini bekle: gemilerin çoğu kalabalığın içine hızla uçarken kaybedilir.",
        "Büyük kayaları teker teker kır. Hepsini birden kırarsan gökyüzü küçük ve hızlı parçalarla dolar.",
        "Uçan daireleri görür görmez vur. Sana ateş ederler, küçük olan da tam sana nişan alır.",
        "Atışların da kenarlardan geçer, yani gökyüzünün öbür ucundaki bir kayayı vurabilirsin.",
        "Zorlanıyor musun? Öğret düğmesine bas: Hops izlemen gereken kayayı halkayla gösterir ve atışının gideceği yere noktalı bir çizgi çizer. Yardımlı oyunlar alıştırmadır, rekor sayılmaz.",
        "Biriyle online yarışmak için Yarış sekmesini aç. 3 dakika boyunca ikiniz de aynı kayalarla oynarsınız, en yüksek puan kazanır.",
      ],
      faq: [
        ["Uzay oyunu telefonda nasıl oynanır?", "Gökyüzünün altında Nişan ya da Kumanda'yı seç. Nişan'da ateş etmek istediğin yere dokun, gemi kendisi döner ve ateş eder; hareket için Uç'a basılı tut. Kumanda'da solda dönme ve uçma, sağda Ateş tuşu olur."],
        ["Uzay Kayaları ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıdan ücretsiz oynanır; indirme ve üyelik gerekmez."],
        ["Bu orijinal atari oyunu mu?", "Hayır. Uzay Kayaları, 1979'un klasik atari oyunu Asteroids tarzında GameLake'in kendi oyunu; kuralları benzer: kayma, kenarlardan geçme, bölünen kayalar, uçan daireler ve fazladan gemiler. Siyah ekranda beyaz çizgiler için Klasik görünüm'ü aç."],
        ["Her kaya kaç puan?", "Büyükler 20, ortancalar 50, küçükler 100 puan. Uçan daireler 200 (büyük) ya da 1.000 (küçük) puan."],
        ["Kolay, Orta ve Zor arasındaki fark ne?", "Kolay'da 5 gemi, daha yavaş kayalar, sakin uçan daireler ve daha küçük bir çarpışma alanı var. Orta, atari salonundaki gibi oynar. Zor daha çok ve daha hızlı kayayla başlar, 2. dalgadan itibaren isabetli küçük daireler gelir."],
        ["Günlük dalga nedir?", "Her gün herkes Orta'da aynı oyunu oynar; her dalgada aynı kayalar gelir. Günlük serini sürdürmek ve puanları karşılaştırmak için oyna."],
      ],
    },
    minigolf: {
      intro:
        "Mini golfü ücretsiz online oyna: topu nilüferlerin, ahşap iskelelerin ve taş yolların üzerinden vur, duvarlardan sektir ve en az vuruşla deliğe sok. Her parkurda dokuz delik; hareket eden kütükler, yel değirmenleri, eğimler, tamponlar, kum ve su var. Tek başına oyna ya da telefonu 4 oyuncuya kadar elden ele geçir. İndirme yok, telefona uygun.",
      howTo: [
        "Sapan gerer gibi sahanın herhangi bir yerinden geri sürükle. Ok, yönü ve gücü gösterir: ne kadar çok çekersen vuruş o kadar sert olur. Vurmak için bırak.",
        "Topu en az vuruşla deliğe sok. Her deliğin bir parı vardır: iyi bir oyuncunun ihtiyaç duyduğu vuruş sayısı.",
        "Su bir vuruşa mal olur: top vurduğun yere döner ve bir ceza vuruşu eklenir. Kum topu çabucak durdurur, eğimler aşağı iter, tamponlar topu sektirir.",
        "Hareket eden kütüklerin ve değirmen kanatlarının yanından geçmek için zamanlamayı ayarla: topa çarparlarsa geri iterler.",
        "Dokuz deliğin hepsini oyna. Skor kartın her deliği parla karşılaştırır. Kolay'da noktalı bir çizgi topun nereye yuvarlanacağını gösterir; Orta ve Zor'da tahmin sende.",
      ],
      tips: [
        "Duvarları kullan. Top duvara hangi açıyla gelirse o açıyla seker; köşeleri ve engelleri böyle dolaşabilirsin.",
        "Sert vurmak yerine yakına bırak. Yavaş top deliğe düşer, hızlı top üstünden atlar.",
        "Yakında su varsa ortaya güvenli oyna. İki vuruş, suya düşüp ceza almaktan iyidir.",
        "Vurmadan önce kütüğün ya da değirmenin bir turunu izle, geçtiği anda vur.",
        "Yokuş yukarı sandığından daha fazla güç ister; yokuş aşağı çok daha az.",
        "Takıldın mı? Öğret'e bas: Hops iyi bir çizgi ve güç gösterir, neden işe yaradığını anlatır.",
      ],
      faq: [
        ["Mini golf nasıl oynanır?", "Topu başlangıç noktasından deliğe en az vuruşla götürürsün. Her deliğin bir parı vardır, iyi bir oyuncudan beklenen skor. Dokuz deliğin sonunda en düşük toplam kazanır."],
        ["Mini golfte par ne demek?", "Par, iyi bir oyuncunun bir delik için ihtiyaç duyduğu vuruş sayısıdır; mini golfte genelde 2 ya da 3'tür. Parın bir altı birdie, iki altı eagle, bir üstü bogey'dir. İlk vuruşta sokmak tek vuruşta deliktir."],
        ["Top suya düşerse ne olur?", "Bir ceza vuruşu alırsın ve vurduğun yerden tekrar oynarsın. Yani suya düşmek toplam iki vuruşa mal olur: vuruşun kendisi ve ceza."],
        ["Tek vuruşta delik nasıl yapılır?", "Deliğe giden yolu açık olan ya da tek bir duvar sekmesiyle doğrudan deliğe giden delikleri seç, topun deliğin hemen gerisinde duracağı kadar yumuşak vur. Hızlı toplar deliğin üstünden atlar."],
        ["Arkadaşlarımla mini golf oynayabilir miyim?", "Evet. Tek telefonu ya da bilgisayarı elden ele geçirmek için 2–4 oyuncu seç: herkes sırayla deliği bitirir, skor kartı herkesin vuruşunu tutar."],
        ["Günlük mini golf parkuru var mı?", "Evet. Günlük, her gün herkes için aynı olan yeni bir dokuz delikli parkurdur: üç kolay, üç orta ve üç zor delik."],
        ["Bu mini golf oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve üyelik gerekmez."],
      ],
    },
    brickbreaker: {
      intro:
        "Blok Kırma oyununu ücretsiz oyna: kütüğü kaydır, inciyi sektir ve göldeki bütün kabukları, taşları ve buz bloklarını kır. Kolaydan Zora el yapımı bölümler, beş güçlendirme, kombolar, her gün yeni bir Günlük bölüm ve arkadaşlarınla çevrimiçi puan yarışları. İndirme yok, telefona göre tasarlandı.",
      howTo: [
        "Kütüğü sağa sola kaydırmak için gölün herhangi bir yerinde sürükle. Bilgisayarda fareyi oynat ya da ok tuşlarını kullan.",
        "İnciyi atmak için parmağını kaldır, tıkla ya da Boşluk'a bas. İncinin kütüğe çarptığı yer açısını belirler: orta düz yukarı, uçlar yana gönderir.",
        "Bölümü bitirmek için bütün kabukları, taşları ve buz bloklarını kır. Kabuklar bir vuruşta, taşlar iki, buz üç vuruşta kırılır. Yosunlu kayalar hiç kırılmaz, etraflarından sektir.",
        "Kırılan bloklardan düşen baloncukları yakala: Uzun kütük, Üç inci, Yavaş inci, Yapışkan kütük ve Lazer kurbağa. Kaçırırsan göle batar.",
        "İnci kütüğün altından düşerse bir can gider. İncilerin bitmeden bir zorluktaki beş bölümü ya da Günlük bölümü bitir.",
      ],
      tips: [
        "Kütüğün uçlarıyla nişan al. İnciyi kenara yakın vurmak onu dik bir açıyla gönderir; kenarlara ve kayaların arasındaki boşluklara böyle ulaşırsın.",
        "İnciyi blokların üstüne çıkar. Üst duvar ile blokların arkası arasında sekerken kendi kendine birçok blok kırar ve büyük bir kombo yapar.",
        "İnci kütüğe değmeden blok kırdıkça kombo büyür: her üç blokta çarpan artar, ×5'e kadar.",
        "Her baloncuğun peşinden koşma. Önce inciye bak, güçlendirmeyi ancak inci yukarıdayken al.",
        "Yapışkan kütük inciyi tutar, sen de nişan alırsın: kütüğü oynat, sonra parmağını kaldırıp istediğin yere gönder.",
        "Öğreniyor musun? Öğret'e bas: Hops incinin nereye düşeceğini, onu yakalaman gereken yeri soluk bir kütükle ve vuracağı bloğa giden çizgiyi çizer. İnci biraz yavaşlar; yardımlı oyunlar alıştırma sayılır ve sıralamaya girmez.",
        "Renkli blok sıraları, düz bir raket ve kare bir topla retro bir atari ekranı için Klasik görünümü aç.",
      ],
      faq: [
        ["Blok Kırma nasıl oynanır?", "İnci geri sekerek yukarı gitsin diye kütüğü altına getir ve yukarıdaki bütün blokları kır. İncinin kütüğe düştüğü nokta açısını belirler. Göle düşerse bir can kaybedersin."],
        ["Blok Kırma'da nasıl nişan alınır?", "İncinin düştüğü kütük kısmıyla. Orta neredeyse dik yukarı gönderir; bir uca ne kadar yakınsa o yana o kadar eğilir, yaklaşık 60 dereceye kadar."],
        ["Güçlendirmeler ne işe yarar?", "Uzun kütük kütüğü genişletir, Üç inci inciyi üçe böler, Yavaş inci yavaşlatır, Yapışkan kütük inciyi tutup nişan almanı sağlar, Lazer kurbağa kütüğe oturup blokları vurur."],
        ["Blok Kırma ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
        ["Günlük bir Blok Kırma bölümü var mı?", "Evet. Her gece yarısı yeni bir Günlük bölüm gelir. Herkes için aynıdır, böylece puanını arkadaşlarınla ve sıralamada karşılaştırabilirsin."],
        ["Bir arkadaşıma karşı oynayabilir miyim?", "Evet. Yarış'ı, ardından Arkadaşınla oyna'yı seç ve bağlantıyı gönder. İkiniz de iki buçuk dakika boyunca aynı bölümleri ve aynı güçleri alırsınız; süre bitince en yüksek puan kazanır."],
      ],
    },
    pinball: {
      intro:
        "Boyalı bir gölün üstünde ücretsiz pinball oyunu; telefon ve bilgisayar için. Topu lotus tamponlarına, nilüfer hedeflerine ve üstteki üç şeride gönder, çoklu top için H-O-P'u yak ve en yüksek puanı kovala. Üç zorluk seviyesi, herkese aynı Günün masası ve 3 dakikalık çevrim içi puan yarışı.",
      howTo: [
        "Topu fırlatıcıyla at: masada aşağı sürükleyip bırak (ya da Boşluk'a basılı tutup bırak). Ne kadar çekersen o kadar sert gider.",
        "O paleti kaldırmak için masanın sol ya da sağ yarısına dokun; yukarıda tutmak için basılı tut. Klavyede ← ve → (ya da Z ve M) kullan.",
        "Lotus tamponları, sapanlar ve hedeflerle puan topla. Çarpanı ×5'e kadar artırmak için üstteki üç nilüfer şeridinden de geç.",
        "Çoklu topu yakmak için H, O ve P hedeflerine vur, sonra topu Hops'un kütüğüne sok. İki top daha gelir ve kütük jackpot verir.",
        "Top paletlerin arasından ya da yanlardan düşerse kaybolur. 3 topun var (Kolay'da 5); son top düşünce oyun biter.",
      ],
      tips: [
        "Pinball'a yeni misin? Öğret'e bas: Hops sıradaki atışı işaretler, palete yeşil bir nokta koyar ve ne zaman vuracağını söyler. Yardımlı oyunlar pratiktir, rekora sayılmaz.",
        "Topu yakalayıp durdurmak için bir paleti yukarıda tut. Sonra sakin bir atışla nişan alabilirsin.",
        "Topun paletteki yeri atışı belirler: tabana yakınsa top neredeyse dik çıkar, uca yakınsa masanın karşısına gider.",
        "Alışkanlıkla iki paleti birden kaldırma: ortada boşluk bırakır.",
        "Topu yanıp sönen üst şeritten geçirecek güçte fırlat: 3.000 puanlık ustalık atışı.",
        "Her palet vuruşu yanan şeritleri yana kaydırır. Sönük şeridi topun altına getirmek için kullan.",
        "Dış şeritlerde topu kurtaran geri tepmeleri yakmak için dört nilüferi de devir.",
      ],
      faq: [
        ["Pinball nasıl oynanır?", "Topu fırlatıcıyla at ve alttaki iki paletle oyunda tut. Topun dokunduğu her tampon, hedef ve şerit puan getirir. Top paletleri geçerse kaybolur; son top da düşünce oyun biter. Amaç en yüksek puan."],
        ["Telefonda paletleri nasıl kullanırım?", "Sol palet için masanın sol yarısına, sağ palet için sağ yarısına dokunup basılı tut. İki başparmağını birden kullanabilirsin. Fırlatmak için aşağı sürükleyip bırak ya da sağdaki atış şeridine dokun."],
        ["Çoklu top nedir?", "Soldaki üç hedefe vurarak H-O-P'u yak, sonra topu Hops'un kütüğüne sok. İki top daha fırlar ve birden fazla topun varken kütük 5.000 puanlık jackpot verir (çarpanla birlikte)."],
        ["Ustalık atışı nedir?", "Top fırlatıcıdayken üst şeritlerden biri yanıp söner. Topu tam o şeritten geçecek güçte fırlatırsan 3.000 puan kazanırsın."],
        ["Bu pinball oyununda tilt var mı?", "Hayır. Burada masayı itmek ya da sarsmak yok, yani bu yüzden asla top kaybetmezsin. Ayrıca Kolay'da geri tepmeler hep açıktır ve fırlattıktan sonra kaybettiğin top daha uzun süre geri verilir."],
        ["Bu pinball oyunu ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıda ücretsiz oyna; indirme ve hesap yok."],
        ["Pinball'u çevrim içi biriyle oynayabilir miyim?", "Evet. 3 dakikalık puan yarışı için Yarış'ı seç: ikiniz de aynı masayı ve aynı şansı alırsınız, süre bitince yüksek puan kazanır. Bir arkadaşınla oynamak için bağlantı gönder."],
      ],
    },
    whackamole: {
      intro:
        "Köstebek Vurma, güneşli bir göl kıyısında oynanan klasik köstebek oyunu: köstebekler çamur deliklerinden çıkar, sen de onlar saklanmadan oyuncak tokmağınla vurursun. Altın köstebekler daha çok puan verir, uykucu kaplumbağa puan kaybettirir ve her tur 60 saniye sürer. Telefonda ya da bilgisayarda ücretsiz oyna, günlük turu dene ya da bir arkadaşınla online yarış.",
      howTo: [
        "Köstebek deliğinin dışındayken ona dokun (ya da tıkla). Bilgisayarda Q W E, A S D ve Z X C tuşlarını da kullanabilirsin: her delik için bir tuş, delikler gibi dizili.",
        "Kahverengi köstebek 10 puan, taçlı altın köstebek 50 puan. Altın köstebekler daha çabuk saklanır, önce onlara vur.",
        "Takkeli uykucu kaplumbağaya vurma: 25 puan kaybettirir ve komboyu bitirir. Bırak geri insin.",
        "Arka arkaya vurarak kombo yap: 5 vuruş puanını ikiye, 10 vuruş üçe, 20 vuruş dörde katlar. Bir köstebek kaçarsa kombo sıfırlanır. Boş deliğe vurmak puan kaybettirmez.",
        "60 saniye ilerledikçe köstebekler daha hızlı çıkar ve daha erken saklanır. Süre bitince puanına göre yıldız kazanırsın: Kolay'da 6, Orta ve Zor'da 9 delik var.",
      ],
      tips: [
        "Parmağını ya da tokmağı alanın ortasına yakın tut: böylece her delik kısa bir hareket uzakta olur.",
        "İki köstebek dışarıdaysa önce çıkana vur. İlk o saklanacak.",
        "Altın köstebeği her zaman önce kap: beş kahverengi köstebeğe bedel, komboyla daha da fazla.",
        "Yeşil bir şey çıkınca vurmadan önce bak. Kaplumbağa köstebekten geniştir ve mavi bir takke takar.",
        "Kombo tek bir köstebekten daha değerlidir: 20'lik komboda her köstebek 40 puan eder.",
        "Zorlanıyor musun? Öğret düğmesini aç: Hops sıradaki köstebeği çıkmadan gösterir, kaplumbağa için uyarır ve turu biraz yavaşlatır. Yardımlı turlar antrenmandır, rekor sayılmaz.",
      ],
      faq: [
        ["Köstebek oyunu nasıl oynanır?", "Köstebekler bir an için deliklerinden çıkar, sen de saklanmadan önce onlara vurursun. Vurduğun her köstebek puan getirir. GameLake'te bir tur 60 saniye sürer, altın köstebek 50, kahverengi köstebek 10 puan verir, kaplumbağaya vurmak 25 puan kaybettirir."],
        ["Köstebek vurma oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oynanır; indirme ve üyelik gerekmez."],
        ["Yüksek puan nasıl yapılır?", "Kombo yap. Arka arkaya beş vuruş puanı ikiye, yirmi vuruş dörde katlar; yani hiçbir köstebeği kaçırmamak tek başına hızdan daha değerlidir. Bütün altın köstebekleri kap ve kaplumbağaya asla vurma."],
        ["Kolay, Orta ve Zor arasındaki fark ne?", "Kolay'da 6 delik ve neredeyse iki saniye dışarıda kalan yavaş köstebekler var. Orta'da 9 delik ve aynı anda üç köstebeğe kadar çıkar. Zor'da 9 delik var, köstebekler sona doğru yarım saniyede saklanır ve daha çok kaplumbağa çıkar."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. Yarış sekmesini aç ve arkadaşına bağlantıyı gönder ya da hızlı eşleşmeyi bekle. 60 saniye boyunca ikiniz de aynı anda aynı köstebekleri görürsünüz, birbirinizin puanını canlı izlersiniz ve en çok puanı yapan kazanır."],
        ["Günlük tur nedir?", "Her gün herkes aynı Orta turu oynar; aynı köstebekler aynı deliklerden çıkar. Günlük serini sürdürmek ve puanları karşılaştırmak için oyna."],
        ["Klasik atari makinesi görünümü var mı?", "Oyunun altındaki Klasik görünüm düğmesini aç: puan ve süre için parlayan kırmızı rakamlı, kırmızı bir atari makinesi görünümü gelir. Kurallar aynı kalır."],
      ],
    },
    airhockey: {
      intro:
        "Air Hockey'i ücretsiz online oyna: nilüferini cam gibi bir göl masasında kaydır ve inciyi Hops'un kalesine at. 7'ye ilk ulaşan kazanır. Kolay, Orta ve Zor Hops, aynı telefonda ya da bilgisayarda 2 oyuncu, bir Öğret koçu ve retro Klasik görünüm. İndirme yok, telefon için yapıldı. Hava hokeyi ya da masa hokeyi diye de bilinir.",
      howTo: [
        "Nilüferini masanın kendi yarında sürükle (telefonda alt yarı, bilgisayarda sol yarı). Fareyle sadece oynatman yeter; W A S D ya da ok tuşlarıyla da yönetebilirsin.",
        "İnciyi masanın öbür ucundaki boşluğa, Hops'un kalesine at. Orta çizgiyi geçemezsin, o yüzden incinin senin tarafına gelmesini bekle.",
        "İnciye sadece dokunma, içinden geçerek vur: nilüferinin hızı inciye geçer, yani hızlı bir vuruş hızlı bir şut demektir.",
        "Şutların arasında kaleni koru. İnciyle kalenin ortası arasındaki çizgide, biraz önde dur.",
        "Her gol bir sayıdır ve golü yiyen oyuncu sıradaki servisi yapar. 7 gole ilk ulaşan maçı kazanır.",
      ],
      tips: [
        "Bant vuruşları ortada bekleyen kaleciyi geçer: yan banda nişan al, inci kurtarması zor bir açıyla girer.",
        "İnciyi Hops'un yarısına kadar kovalama. Vur, sonra hemen kalenin önüne geri kay.",
        "İnciyi asla önünden kendi kalene doğru itme. Nilüferinin arkasındaysa önce etrafından dolaş.",
        "Senin tarafında yavaşlayan inci bedava şuttur: arkasına geç, Hops'un kapatmadığı köşeye nişan al ve vur.",
        "Kolay'da Hops bant vuruşlarını okuyamaz. Zor'da okur, o yüzden düz şutlarla bant vuruşlarını karıştır.",
        "Öğreniyor musun? Öğret'e bas: Hops nerede durman ya da hangi şutu çekmen gerektiğini işaretler, inci için noktalı bir çizgi çizer ve nedenini tek cümleyle söyler. İnci biraz yavaşlar; yardımlı maçlar antrenmandır, kayıtlarına sayılmaz.",
        "Hava delikli beyaz bir salon masası, kırmızı ve mavi raketler ve LED skor tabelası için Klasik görünümü aç.",
      ],
      faq: [
        ["Air Hockey nasıl oynanır?", "Her oyuncunun masanın kendi yarısında bir raketi (burada bir nilüfer) vardır. Diski (inciyi) rakibin kalesine at ve kendi kalene girmesini engelle. Her gol bir sayıdır, 7'ye ilk ulaşan kazanır."],
        ["Hava hokeyinin temel kuralları neler?", "Kendi yarında kal, diski tamamen öbür kaleye sokarak gol at; golü yiyen servis yapar. Bu oyunda maç 7 gole kadar sürer; gerçek masalarda da bir oyun genellikle 7 sayıdır."],
        ["Air hockey'de nasıl kazanılır?", "Önce savun: raketini disk ile kalenin ortası arasında tut. Sonra yan bantlardan bant vuruşlarıyla ve rakibin kapatmadığı köşeye hızlı düz şutlarla hücum et."],
        ["İki kişi aynı cihazda oynayabilir mi?", "Evet. 2 oyuncu'yu seç. Telefonda bir oyuncu alt yarıyı, diğeri üst yarıyı kullanır. Bilgisayarda 1. oyuncu fareyi ya da W A S D'yi, 2. oyuncu ok tuşlarını kullanır."],
        ["Air Hockey ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
        ["Çocuklar için uygun mu?", "Evet. Kolay'da Hops yavaştır ve çoğu zaman geç kalır, böylece küçükler de kazanabilir; Öğret de nerede durup nereye vuracaklarını gösterir."],
      ],
    },
    dinorun: {
      intro:
        "Dinozor oyununu ücretsiz oyna: Dino Run'da sevimli küçük bir dinozor göl kıyısında durmadan koşar. Sazların, kayaların ve kütüklerin üstünden atla, yusufçukların altından eğilerek geç; hız arttıkça ve gündüz geceye dönerken olabildiğince uzağa git. Telefonda ve bilgisayarda çalışır, piksel Klasik görünümü de var.",
      howTo: [
        "Zıplamak için kıyıya dokun (ya da Boşluk veya ↑ tuşuna bas). Daha yüksek ve uzun bir zıplama için basılı tut: uzun kütüklerde ve arka arkaya iki engelde buna ihtiyacın olacak.",
        "Eğilmek için aşağı kaydır (ya da ↓ tuşuna veya telefondaki eğil düğmesine bas). Baş hizasındaki yusufçukların altından eğilerek geç; alçaktakilerin üstünden atla, yüksektekiler zaten üstünden geçer.",
        "Havadayken eğilirsen dinozor hızla iner; erken zıpladığında çok işe yarar.",
        "Puanın koştuğun metre artı her böğürtlen için 10 puandır. Bazı böğürtlenler yukarıda durur, onları almak için zıplaman gerekir.",
        "Koşu giderek hızlanır ve her 700 metrede bir süreliğine gece olur. Kolay'da 3 kalbin var; Orta, Zor, Günlük ve online yarışlarda tek bir çarpma koşuyu bitirir.",
      ],
      tips: [
        "Dinozoruna değil ekranın sağ tarafına bak: engeli ne kadar erken görürsen zıplaman o kadar rahat olur.",
        "Sazlar ve kayalar için dokun, uzun kütükler için basılı tut. Basılı tutulan zıplama havada daha uzun kalır, iki engeli birden de geçer.",
        "Sadece baş hizasındaki yusufçuklar için eğil. Alçak uçan bir yusufçuğun kaya gibi üstünden atlanır, yüksek uçana hiç aldırmayabilirsin.",
        "Çok erken zıplama: erken zıplarsan engelin üstüne düşersin, ama hızlı bir zıplama son ana kadar işe yarar. Yere inmeden hemen önce basılan zıplama da ayakların yere değdiği anda gerçekleşir.",
        "Antrenman için Öğret'i aç: Hops sıradaki engeli işaretler ve doğru anda \"zıpla\" ya da \"eğil\" diye bağırır, nedenini de söyler. Yardımlı koşular rekor sayılmaz.",
      ],
      faq: [
        ["Dinozor oyunu nasıl oynanır?", "Zıplamak için dokun ya da Boşluk'a bas, eğilmek için aşağı kaydır ya da ↓ tuşuna bas. Sazların, kayaların ve kütüklerin üstünden atla, yusufçukların altından geç ve olabildiğince uzun koş. Ne kadar uzağa gidersen puanın o kadar yüksek olur."],
        ["Dinozor oyununun sonu var mı?", "Hayır, sonsuz bir koşu oyunu: parkur hiç bitmez. Hız en yüksek seviyeye kadar artar, koşu bir şeye çarptığında biter."],
        ["Daha yüksek nasıl zıplanır?", "Dokunup bırakmak yerine zıplamayı basılı tut (parmağını ekranda tut ya da Boşluk'u basılı tut). Kısa bir süre boyunca ne kadar uzun tutarsan zıplama o kadar yüksek ve uzun olur."],
        ["Klasik görünüm var mı?", "Evet. Klasik görünümü açınca, tarayıcılardaki ünlü internetsiz dinozor oyununun tarzında beyaz zemin üzerinde gri pikseller görürsün; dinozor ve engeller bizim kendi piksel çizimlerimiz. Gece renkler de ters döner."],
        ["Arkadaşımla yarışabilir miyim?", "Evet. Yarış'ı seçince başka bir oyuncuyla aynı anda aynı parkurda koşarsın. Onun hayalet dinozorunu yanında görürsün, en uzağa giden kazanır. Sunucu her zıplamayı ve eğilmeyi tekrar oynatıp mesafeyi kontrol eder, yani hile yapılamaz."],
        ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıda ücretsiz oyna; indirme ve üyelik gerekmez."],
      ],
    },
    pingpong: {
      intro:
        "Gölde yüzen bir masada kurbağa Hops'a karşı ücretsiz online masa tenisi oyna. Raketini kaydır, kenarıyla topa açı ver, falso için kaydırarak vur ve top hızlanırken ralliyi kazan. 2 sayı farkla 11'e ilk ulaşan kazanır. Kolay, Orta ya da Zor seç, aynı telefonda veya klavyede 2 kişi oyna ya da bir arkadaşınla gerçek zamanlı online oyna.",
      howTo: [
        "Raketini kaydırmak için masada herhangi bir yere sürükle. Bilgisayarda fareyi, W/S'yi ya da ok tuşlarını kullan.",
        "Topu Hops'un raketinin arkasına geçecek şekilde geri gönder. Topun rakete değdiği yer açıyı belirler: orta düz gönderir, kenarlar yana gönderir.",
        "Vururken raketini oynatırsan top falso alır ve yolda kavis çizer. Ralli her vuruşta hızlanır.",
        "Top bir raketin arkasına geçerse sayıyı diğer oyuncu alır. Servis her iki sayıda bir, 10–10'dan sonra her sayıda değişir.",
        "11 sayıya ilk ulaşan kazanır ama iki sayı fark gerekir. Kolay, Orta ya da Zor, tek cihazda 2 oyuncu ya da Çevrimiçi seç.",
      ],
      tips: [
        "Yan kenarlara dikkat et: kenara giden top aynı açıyla seker, yani topun şimdi gittiği yere değil, döneceği yere git.",
        "Raketinin kenarlarını kullan. Dik açıyla giden bir topa Hops'un yetişmesi, ortadan dönen bir toptan çok daha zordur.",
        "Hops'tan uzağa nişan al. Raketi soldaysa topu masanın sağ tarafına gönder.",
        "Her vuruştan sonra ortaya doğru dön. Oradan iki tarafa da yetişirsin.",
        "Uzun rallilerde top sürekli hızlanır, bu yüzden Hops vurur vurmaz hareket etmeye başla.",
        "Öğreniyor musun? Öğret'e bas: Hops topun yolunu, geleceği yerde parlayan bir noktayı ve raketinin olması gereken yerde bir hayalet raketi çizer, nedenini de tek cümleyle söyler. Oyun biraz yavaşlar ve yardımlı oyunlar antrenman sayılır, galibiyete yazılmaz.",
        "Siyah beyaz, eski usul bir oyun salonu ekranı için Klasik görünümü aç: düz raketler, kare top ve büyük piksel rakamlar.",
      ],
      faq: [
        ["Online masa tenisi nasıl oynanır?", "Raketini top ona çarpıp rakibin raketinin arkasına geçecek şekilde oynat. Telefonda sürükle; bilgisayarda fareyi, W/S'yi ya da ok tuşlarını kullan. Top diğer raketi her geçtiğinde bir sayı alırsın; 2 farkla 11'e ilk ulaşan kazanır."],
        ["Topa nasıl falso verilir?", "Rakete çarptığı anda raketini yana doğru oynat. Ne kadar hızlı kaydırırsan top o kadar kavis çizer."],
        ["Aynı cihazda iki kişi oynanır mı?", "Evet. 2 oyuncu seç: telefonda 1. oyuncu alt yarıda, 2. oyuncu üst yarıda sürükler. Bilgisayarda masa yana döner; 1. oyuncu W ve S, 2. oyuncu ok tuşlarıyla oynar."],
        ["Arkadaşımla online masa tenisi oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder. İkiniz aynı anda kendi ekranınızda oynarsınız; skoru ve her vuruşu masa belirler, bu yüzden yavaş bağlantıda bile adil kalır. Hızlı eşleşme sana rastgele bir rakip bulur."],
        ["Hops ne kadar zor?", "Kolay'da Hops yavaştır ve topu sık sık yanlış hesaplar, başlamak için iyidir. Orta dengeli bir maçtır; Zor'da hızlı tepki verir, senden uzağa nişan alır ve falso kullanır."],
        ["Bu masa tenisi oyunu ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
      ],
    },
    mancala: {
      intro:
        "Mangala oyununu gölde yüzen oymalı ahşap bir tahtada ücretsiz oyna. Kuyularından birindeki inci taşları al ve tahtanın etrafına, her kuyuya birer tane olacak şekilde dağıt. Son taş hazinene düşerse bir daha oynarsın; kendi boş kuyuna düşerse karşıdaki taşları alırsın. Kurbağa Hops'a karşı kolay, orta ya da zor seviyede, aynı ekranda ya da online bir arkadaşınla oyna veya günlük bulmacayı çöz.",
      howTo: [
        "Tahtada her biri dört taşlı altışar kuyudan oluşan iki sıra ve iki uçta birer hazine var. Senin kuyuların alt sıra, hazinen de sağdaki.",
        "Kuyularından birine dokunup içindeki bütün taşları al. Taşlar sonraki kuyulara birer birer dağıtılır: kendi sıranda sağa doğru, hazinene ve sonra üst sıra boyunca. Rakibin hazinesi atlanır.",
        "Son taş hazinene düşerse bir daha oynarsın.",
        "Son taş kendi tarafındaki boş bir kuyuya düşer ve karşıdaki kuyuda taş varsa, o taşların hepsini kendi taşınla birlikte hazinene alırsın.",
        "Bir sıra boşalınca oyun biter ve herkes kendi tarafında kalan taşları hazinesine ekler. Hazinesinde en çok taş olan kazanır.",
      ],
      tips: [
        "Önce ekstra hamle ara. Bir kuyudaki taş sayısı hazineye uzaklığına eşitse son taş hazineye düşer: hazinenin yanındaki kuyuda 1 taş, bir öncekinde 2 taş, böyle devam eder.",
        "Hazinene en yakın kuyu hazır olduğunda onu erken oyna. Önce uzaktaki kuyuları oynarsan ona bir taş ekleyip ekstra hamleyi bozabilirsin.",
        "Boş kuyularına dikkat et. Karşısında dolu kuyu olan boş bir kuyu seni bekleyen bir taş alma fırsatıdır; aynısı rakibin için de geçerli.",
        "Rakibin boş kuyusunun karşısında büyük bir yığın bırakma. Ya taşları oyna ya da rakibin boş kuyusuna bir taş düşürüp tehlikeyi kapat.",
        "Oyunun sonuna doğru kendi tarafında taş tut. Bir sıra boşalınca kalan taşlar sahibine gider, yani sonda dolu bir sıra puan demektir.",
        "Takıldın mı? Öğret'e bas: Hops en iyi kuyuyu parlatır ve nedenini söyler; ekstra hamle mi, taş alma mı, korunacak bir kuyu mu. Yardımlı oyunlar antrenman sayılır.",
        "Koyu ahşap tahta ve cam taşlar için Klasik görünümü aç.",
      ],
      faq: [
        ["Mangala nasıl oynanır?", "Sıran gelince altı kuyundan birindeki bütün taşları al ve sonraki kuyulara saat yönünün tersine birer birer dağıt; kendi hazinene de taş bırak ama rakibin hazinesini atla. Son taş hazinene düşerse bir daha oyna, kendi boş kuyuna düşerse karşıdaki taşları al. Bir taraf boşalınca oyun biter ve en çok taşı olan kazanır."],
        ["Mangalada nasıl kazanılır?", "Tam hazinende biten kuyularla ekstra hamleleri zincirle, boş kuyularınla taş alma fırsatları hazırla ve büyük yığınlarını rakibin boş kuyularından koru. Öğret düğmesi en iyi hamleyi ve nedenini gösterir."],
        ["Son taş boş kuyuya düşerse ne olur?", "Kuyu senin ve karşısında taş varsa, o taşları kendi taşınla birlikte hazinene alırsın. Karşıdaki kuyu boşsa ya da boş kuyu rakibinse bir şey olmaz ve sıra geçer."],
        ["Bu Mangala hangi kuralları kullanıyor?", "Yaygın Kalah kurallarını: her tarafta 6 kuyu, her kuyuda 4 taş, hazinede biten hamleye ekstra hamle, kendi boş kuyundan taş alma ve oyun sonunda kalan taşların sahibinin hazinesine gitmesi. Türkiye'de geleneksel Mangala'da ise dağıtmaya taşı aldığın kuyudan başlamak ve rakibin kuyusunu çift sayıya getirince taşları almak gibi farklı kurallar da oynanır."],
        ["Günlük Mangala bulmacası nedir?", "Her gün herkes aynı oyun sonu pozisyonunu alır. İlk hamle senindir ve Hops kusursuz oynar, ama kazanmanın her zaman bir yolu vardır. Günlük serini sürdürmek için çöz; istediğin kadar deneyebilirsin."],
        ["Arkadaşımla online Mangala oynayabilir miyim?", "Evet. Çevrimiçi'yi, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın açınca oyun başlar; masa her hamleyi kontrol eder. Hızlı eşleşme rastgele bir rakip bulur, 20 saniye içinde kimse gelmezse yeri Hops alır."],
        ["Hops ne kadar güçlü?", "Kolay seviyede Hops çoğu zaman rastgele bir kuyu seçer, çocuklar için iyi bir başlangıç. Orta seviyede üç hamle, zor seviyede yaklaşık on bir hamle ileriye bakar."],
        ["Mangala ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve üyelik yok."],
      ],
    },
    hearts: {
      intro:
        "Hearts'ı Hops kurbağa ve arkadaşları Pip ile Shelly'ye karşı ücretsiz oyna. 3 kart ver, renge uy, kupalardan ve maça kızından kaç: her kupa 1 puan, maça kızı 13 puan. 26 puanın hepsini alırsan aya ateş edersin. Biri 100 puana ulaşınca oyun biter ve en az puanı olan kazanır. Kolay, Orta ya da Zor seç, günün dağıtımını dene ya da 2–4 arkadaşınla online oyna.",
      howTo: [
        "Her elde 13 kart alırsın. Oynamadan önce vereceğin 3 karta dokun ve Ver'e bas. Sırayla sola, sağa ve karşıya verilir; her dördüncü elde kart verilmez.",
        "Sinek ikilisi kimdeyse ilk eli onunla açar. Sola doğru herkes bir kart oynar.",
        "Renge uymak zorunlusun: açılan renkten kartın varsa onu oyna. Yoksa istediğin kartı atabilirsin; maça kızını ya da bir kupayı atmanın tam zamanı.",
        "Açılan rengin en büyük kartı eli alır ve eli alan bir sonrakini açar. Daha önce bir kupa oynanmadan kupayla açılamaz.",
        "13 elden sonra aldığın her kupa 1 puan, maça kızı 13 puandır. Hepsini alırsan aya ateş edersin: sen 0, diğerleri 26 puan alır. 100 puanda en az puanı olan kazanır.",
      ],
      tips: [
        "Maça kızını, arkasına saklayacak dört küçük maçan yoksa ver. Maça ası ve papazını da ver: kızı yakalayan genellikle onlardır.",
        "Kısa bir rengi, örneğin iki sineği ver ki o renkten kartın kalmasın. O renk açıldığında kızı ya da büyük bir kupayı atabilirsin.",
        "Eğil: renge uymak zorundaysan, kazanan karttan küçük olan en büyük kartını oyna. Eli kaybedersin ve tehlikeli bir karttan kurtulursun.",
        "İlk elde kimse puan atamaz: en büyük sineğini atmak için bedava fırsat.",
        "Kız sende değilse küçük maçalarla aç. Kız kimdeyse onu oynamak zorunda kalabilir, sen de altında güvende olursun.",
        "Her oyuncunun bu elde aldığı puana bak (toplamın yanındaki küçük sayı). Biri bütün puanları topluyorsa, aya ateşini durdurmak için bir kupa al.",
        "Öğreniyor musun? Öğret'e bas: Hops vermen ya da oynaman gereken kartları gösterir ve nedenini anlatır. Yardımlı oyunlar alıştırmadır, galibiyet sayılmaz.",
        "Klasik görünümü aç: yeşil çuha, beyaz kartlar, gri puan penceresi ve kazanınca zıplayan kartlar.",
      ],
      faq: [
        ["Hearts nasıl oynanır?", "Her oyuncu 13 kart alır, 3 kart verir ve sonra her elde bir kart oynar; elinde varsa açılan renge uyar. Aldığın her kupa 1 puan, maça kızı 13 puandır. Biri 100'e ulaşınca en az puanı olan kazanır."],
        ["Aya ateş etmek ne demek?", "Bir elde 13 kupanın hepsini ve maça kızını alırsan aya ateş edersin: o elde sen 0, diğer herkes 26 puan alır."],
        ["Maça kızı kaç puan?", "13 puan, yani bütün kupalar kadar. Bu yüzden çoğu oyuncu onu verir ya da alamayacağı bir ele atar."],
        ["Kupayla ne zaman açılabilir?", "Kupalar kırıldıktan sonra, yani biri önceki bir elde kupa oynadıktan sonra. Elinde yalnızca kupa varsa yine de kupayla açabilirsin."],
        ["Günün dağıtımı nedir?", "Her gün herkes aynı kartları ve aynı verilen kartları alır. Par, senin yerinde oynayan Hops'un aldığı puandır; o kadar ya da daha az alırsan parı geçersin."],
        ["Arkadaşlarımla online Hearts oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç, 2, 3 ya da 4 oyuncu seç ve bağlantıyı gönder. Boş yerlere Hops ve arkadaşları oturur, masa her hamleyi kontrol eder."],
      ],
    },
    spades: {
      intro:
        "Spades'i ücretsiz ve online oyna: kurbağa Hops'la takım olup Pip ve Shelly'ye karşı yarış. Kaç el alacağını söyle, aynı türden kart at ve her türü yenen maçayla kes. Takımının sözünü tutarsan el başına 10 puan kazanırsın; fazla elden (fazlalardan) kaçın ya da Nil deyip hiç el alma. 500 puana ilk ulaşan takım kazanır, kısa oyunda 250. Kolay, Orta ya da Zor seç, günün dağıtımını dene veya arkadaşlarınla online Spades oyna.",
      howTo: [
        "Herkese 13 kart dağıtılır. Sen altta oturursun, ortağın Hops karşında; Pip ve Shelly diğer takımdır.",
        "Kaç el alacağını düşünüyorsan söyle: 1'den 13'e kadar, ya da hiç el almayacaksan Nil. Senin sözün ve Hops'un sözü takımınızın kontratını oluşturur.",
        "Dağıtanın solundaki oyuncu ilk kartı atar. Elinde varsa açılan türden kart at; yoksa istediğini atabilirsin, kesmek için maça da olabilir.",
        "Eli en yüksek maça alır; maça atılmadıysa açılan türün en yüksek kartı alır. Biri başka bir türe maça atmadan maçayla el açılamaz.",
        "Kontratı tutarsan söylediğin her el için 10 puan, fazladan aldığın her el (fazla) için 1 puan alırsın. Tutamazsan söylediğin her el için 10 puan kaybedersin. Her 10 fazla 100 puana mal olur.",
        "Nil diyen oyuncu hiç el almazsa 100 puan kazanır, bir el alırsa 100 puan kaybeder. Kartlara bakmadan söylenen Kör Nil 200 puan değerindedir ve yalnızca takımın 100 puan ya da daha fazla gerideyken söylenebilir.",
      ],
      tips: [
        "Kesin elleri say: aslar, korunan papazlar (yanında aynı türden bir kart daha olan) ve yüksek maçalar. Uzun bir maça serisi için bir el ekle; sözünü fazla değil, biraz eksik söyle.",
        "Hops'un sözünü dinle. Yüksek söylerse takım senden daha az el bekler; Nil derse ona kalabilecek elleri sen al.",
        "Bir türden az kartın mı var? O tür bitince küçük bir maçayla kesebilirsin. Maçan yetiyorsa bir türden bir ya da iki kart tutmak bir el değerindedir.",
        "İhtiyacın olmayan fazlaları toplama. Kontrat garantiye girince küçük kart at ve elleri rakip takım alsın.",
        "Rakibi batır: her ele ihtiyaçları olduğunda yüksek kartlarını sakla ve kazanan kartlarını kes.",
        "Nil mi diyeceksin? As ve papaz yoksa, az maçan varsa ve her türde küçük kartların varsa iyi çalışır. Açılan türden kartın yoksa en yüksek kartlarını at.",
        "Öğreniyor musun? Öğret'e bas: Hops bir söz önerir ya da atılacak kartı parlatır ve nedenini tek satırda söyler. Yardımlı oyunlar alıştırma sayılır, galibiyete eklenmez.",
        "Yeşil çuha masada beyaz kartlar ve gri puan penceresi için Klasik görünümü aç.",
      ],
      faq: [
        ["Spades nasıl oynanır?", "İkişerli iki takımdaki dört oyuncu kaç el alacaklarını söyler. Sonra 13 el oynanır; elinde varsa açılan türden kart atılır, maça her zaman koz olur. Takımının sözünü tutarsan el başına 10 puan alırsın. 500 puana ilk ulaşan takım kazanır."],
        ["Spades'te puanlama nasıl yapılır?", "Sözünü tutan takım söylediği her el için 10 puan, her fazla el için 1 puan alır. Tutamayan takım söylediği her el için 10 puan kaybeder. Nil +100 ya da −100, Kör Nil +200 ya da −200'dür."],
        ["Spades'te fazla nedir?", "Fazlalar, bir takımın sözünden fazla aldığı ellerdir. Her biri 1 puan getirir ama her 10 fazla 100 puan götürür, bu yüzden bilerek toplamak nadiren işe yarar."],
        ["Maçayla ne zaman el açılır?", "Ancak maça kırıldıktan sonra, yani biri açılan türden kartı olmadığı için başka bir türe maça attıktan sonra. Elinde yalnızca maça varsa yine de maçayla açabilirsin."],
        ["Günün dağıtımı nedir?", "Her gün herkes aynı Spades dağıtımını alır ve Hops'la bir el oynar. Par, senin yerinde oynayan Hops'un takımının yaptığı puandır; ona eşit ol ya da geç."],
        ["Arkadaşlarımla online Spades oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder. İki kişiyseniz birbirinize karşı oynarsınız, ortağınız Hops'un gölden arkadaşları olur; dört kişiyseniz iki iki karşı karşıya. Boş yerlere Hops ve arkadaşları oturur. Hızlı eşleşme sana başka bir oyuncu bulur."],
      ],
    },
    pyramid: {
      intro:
        "Piramit Solitaire'i ücretsiz ve online oyna: 28 açık kart yedi sıralı bir piramit oluşturur; toplamı 13 eden açıktaki kart çiftlerini kaldırarak piramidi temizlersin. Papaz tek başına 13'tür. Buradaki her dağıtım bir çözücüyle kontrol edildi ve kazanılabilir. Kolay, Orta ya da Zor seç (desteden kaç kez geçebileceğin), günün dağıtımını oyna ya da Klasik görünümü aç.",
      howTo: [
        "Toplamı 13 olan, üstü açık iki kartı kaldır. As 1, vale 11, kız 12 sayılır; yani çiftler A+Q, 2+J, 3+10, 4+9, 5+8 ve 6+7'dir. Papaz tek başına 13'tür: ona dokun, gitsin.",
        "Piramitteki bir kartın üstünde başka kart yoksa o kart açıktır. Kapalı kartlar daha koyu görünür, böylece neyin oynanabileceğini bir bakışta görürsün.",
        "Bir karta, sonra eşine dokun ya da birini diğerinin üstüne sürükle. Kolay'da seçtiğin kartın eşleri parlar.",
        "Yanındaki açık desteye bir kart çevirmek için desteye dokun. Açık destenin en üstteki kartı da oynanır: onu piramitteki bir kartla eşle, papazsa tek başına kaldır.",
        "Deste bitince açık desteyi çevirip yeniden geçmek için boş desteye dokun: Kolay'da istediğin kadar, Orta'da ve günün dağıtımında iki kez, Zor'da bir kez. Destenin üstündeki rozet kaç hakkın kaldığını gösterir.",
        "Kazanmak için piramitteki 28 kartın hepsini temizle. Destede kalan kartlar önemli değil.",
      ],
      tips: [
        "Önce piramidin içindeki kartları eşle. Açık destedeki kartlar bir sonraki turda geri gelir; piramitteki kartlar ise ancak onları eşlediğinde gider.",
        "Alt sıralardan yukarı doğru çalış: alttaki her kart üstündeki iki kartı kapatır, bu yüzden alt sıraları temizlemek en çok kartı açar.",
        "Bir çifti almadan önce neyi açacağına bak. İki çift mümkünse daha çok kartı ya da ihtiyacın olan kartları açanı seç.",
        "Aynı çiftin iki kartının birbirini kapattığı durumlara dikkat et, örneğin tek 9'un üstünde duran bir 4. Onlar için diğer 4'lere ve 9'lara ihtiyacın olacak, onları başka yerde harcama.",
        "Orta ve Zor'da açık destedeki kart uyuyorsa hemen kullan: çevirme hakkın bitince geri gelmez.",
        "Takıldın mı? Öğret'e bas: Hops, dağıtımı kazanılabilir tutan bir hamleyi çözücüye sorar, parlatır ve nedenini tek satırda söyler. Kazanma yolu kalmadıysa birkaç hamleyi geri almanı söyler.",
        "Yeşil çuha ve beyaz kartlar için Klasik görünümü aç; piramidi temizleyince kartlar zıplar.",
      ],
      faq: [
        ["Piramit Solitaire nasıl oynanır?", "Toplamı 13 eden açık kart çiftlerini kaldır (as 1, vale 11, kız 12); papazlar tek başına gider. Yeni eşlere ihtiyacın olunca desteden kart çevir ve kazanmak için piramitteki 28 kartın hepsini temizle."],
        ["Piramit Solitaire'de hangi kartlar 13 eder?", "As ve kız, 2 ve vale, 3 ve 10, 4 ve 9, 5 ve 8, 6 ve 7. Papaz tek başına 13'tür."],
        ["Her Piramit Solitaire oyunu kazanılabilir mi?", "Hayır, rastgele dağıtımların çoğu temizlenemez. GameLake'teki her dağıtım, seviyesinin kurallarıyla bir çözücüde kontrol edildi; hepsi kazanılabilir."],
        ["Desteden kaç kez geçebilirim?", "Kolay'da istediğin kadar, Orta'da ve günün dağıtımında iki kez, Zor'da bir kez."],
        ["Günün Piramidi nedir?", "Her gün herkes Orta kurallarıyla aynı dağıtımı alır. Günlük serini sürdürmek ve süreni arkadaşlarınla karşılaştırmak için onu temizle."],
        ["Piramit Solitaire ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve üyelik yok."],
      ],
    },
  },
};

export default tr;
