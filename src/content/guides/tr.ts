import type { GuideSet } from "./types";

const tr: GuideSet = {
  labels: { howToPlay: "Nasıl oynanır?", tips: "Kazanma taktikleri", faq: "Sık sorulan sorular", controls: "Kontroller", modes: "Modlar" },
  games: {
    starbattle: {
      intro:
        "Star Battle'ı ücretsiz oyna: her satırda, her sütunda ve her renkte tam bir yıldız olan, yıldızların birbirine değmediği bir mantık bulmacası. Kolay 6×6, Orta 8×8, Zor 10×10 ve her gün yeni bir günlük bulmaca; hepsi yalnızca mantıkla çözülür.",
      howTo: [
        "Her satıra, her sütuna ve her renkli bölgeye bir yıldız koy.",
        "Yıldızlar birbirine değemez, çaprazdan bile.",
        "Nokta (burada yıldız yok) için bir kareye bir kez, yıldız için iki kez dokun; bir sırayı noktalamak için sürükle.",
        "Son yıldızı hiçbir kuralı bozmadan koyunca vitray ışıl ışıl olur.",
      ],
      tips: [
        "En küçük bölgelerden başla: az kareli bir renk, yıldızının gideceği yeri daraltır.",
        "Her yıldız kendi satırını, sütununu, rengini ve çevresindeki sekiz kareyi eler; hemen noktala.",
        "İki renk yalnızca aynı iki satıra sığıyorsa, başka hiçbir renk o satırlara yıldız koyamaz.",
        "Takıldın mı? Öğret için Hops'a dokun: sıradaki adımı gösterir ve nedenini anlatır.",
      ],
      faq: [
        ["Star Battle nedir?", "Renkli bölgelere ayrılmış bir ızgarada oynanan mantık bulmacasıdır. Her satır, sütun ve bölgede bir yıldız olacak, yıldızlar birbirine değmeyecek şekilde yerleştirirsin."],
        ["Kraliçe oyunuyla aynı mı?", "Popüler kraliçe bulmacalarıyla aynı kuralları izler: her satır, sütun ve bölgede bir tane, birbirine değmeden. Burada asıl adıyla Star Battle diye geçer."],
        ["Tahmin etmem gerekir mi?", "Hayır. Her bulmacanın tek bir çözümü var ve yalnızca mantık adımları kullanan bir çözücüyle kontrol edildi."],
        ["Günlük bulmaca var mı?", "Evet. Her gün gece yarısı herkes için aynı olan yeni bir 8×8 bulmaca gelir."],
        ["Noktalar ne işe yarar?", "Nokta, yıldız konamayacak bir kareyi işaretler. Elediğin kareleri noktalamak, sonraki yıldızın nereye gideceğini görmenin en hızlı yoludur."],
      ],
    },
    wordhive: {
      intro:
        "Kelime Türetme'yi ücretsiz oyna: petekteki yedi harfle, her seferinde ortadaki altın harfi kullanarak türetebildiğin kadar kelime türet. Her gün yeni bir günün kovanı ve istediğin kadar pratik kovanı.",
      howTo: [
        "En az 4 harfli bir kelime için harflere dokun (ya da yaz) ve Gir'e bas.",
        "Her kelimede ortadaki altın harf olmalı; öteki harfler istediğin kadar tekrar edebilir.",
        "4 harfli kelimeler 1 puan, daha uzunları harf başına 1 puan; yedi harfin hepsini kullanan kelime 7 puan fazla getirir.",
        "Yeni gelen'den Kovanın kraliçesi'ne kadar yüksel. Çalışkan arı olunca kovanı bitirirsin, istersen devam edersin.",
      ],
      tips: [
        "Kovanın harfleriyle -LAR, -LER, -LIK gibi sık ekleri dene.",
        "Dıştaki harfleri karıştır: yeni bir sıra gözden kaçan kelimeleri gösterir.",
        "Yedi harfli kelimeyi erkenden ara: en çok puan onda.",
        "Öğret için Hops'a dokun: bulmadığın bir kelimenin ilk iki harfini ve uzunluğunu söyler.",
      ],
      faq: [
        ["Kelime türetme nasıl oynanır?", "Petekteki yedi harften kelimeler türetirsin. Her kelime en az 4 harfli olmalı ve ortadaki harfi içermeli."],
        ["Hangi kelimeler geçerli?", "Sözlükteki yaygın kelimeler. Özel adlar, kısaltmalar ve kaba sözler sayılmaz."],
        ["Ç, Ğ, I, İ, Ö, Ş, Ü ayrı harf mi?", "Evet. Türkçede bunlar kendi başına harflerdir ve kovanda ayrı görünürler."],
        ["Ücretsiz mi?", "Evet. Tarayıcında ücretsiz oyna; her gün yeni bir kovan var."],
        ["Pangram nedir?", "Kovandaki yedi harfin hepsini en az bir kez kullanan kelime. Her kovanda en az bir tane vardır ve 7 ek puan kazandırır."],
      ],
    },
    tangram: {
      intro:
        "Tangram'ı ücretsiz oyna: her şekli yedi klasik tangram parçasıyla doldur; iki büyük üçgen, bir orta üçgen, iki küçük üçgen, bir kare ve bir paralelkenar. Yüzlerce şekil, üç seviye ve her gün yeni bir günün tangramı.",
      howTo: [
        "Yedi parçayı tepsiden koyu şeklin içine sürükle.",
        "Bir parçayı sekizde bir tur döndürmek için dokun; Çevir paralelkenarı ters yüz eder.",
        "Parçalar köşelere yaklaşınca kendiliğinden oturur.",
        "Şekil tamamen dolup hiçbir yer taşmadığında bulmaca çözülür.",
      ],
      tips: [
        "Önce iki büyük üçgeni yerleştir: her şeklin yarısını kaplarlar.",
        "45 derecelik sivri köşelere bak: onları yalnızca bir üçgen ya da paralelkenar doldurur.",
        "Kareyi ve küçük üçgenleri son boşluklara sakla.",
        "Kolay'da şeklin içindeki çizgiler her parçanın yerini gösterir.",
      ],
      faq: [
        ["Tangramın yedi parçası nedir?", "İki büyük üçgen, bir orta üçgen, iki küçük üçgen, bir kare ve bir paralelkenar; hepsi tek bir kareden kesilir."],
        ["Yedi parçanın hepsini kullanmak şart mı?", "Evet. Her şekil yedi parçanın hepsini, üst üste bindirmeden kullanır."],
        ["Tek bir çözüm mü var?", "Bazen birden fazla vardır. Şekli tam dolduran her dizilim geçerlidir."],
        ["Tangram çocuklar için iyi mi?", "Evet. Şekil ve uzam algısını geliştirir; Kolay seviyede yardımcı çizgiler de görünür."],
        ["Tangram nedir?", "Bir Çin bulmacası: yedi düz parçaya kesilmiş bir kare. Parçaları üst üste bindirmeden bir şekli dolduracak gibi yerleştirirsin. GameLake'te 500'den fazla şekil ve herkes için aynı bir Günlük tangram var."],
        ["Kolay, Orta ve Zor arasında ne değişir?", "Kolay şeklin içindeki birleşim çizgilerini gösterir, Orta gizler, Zor ise ayrıca tepsideki parçaları döndürür; her parçanın açısını kendin bulursun."],
      ],
    },
    spotdiff: {
      intro:
        "Farkı Bul'u ücretsiz oyna: iki resim aynı görünüyor ama birkaç şey değişmiş. Seviyeyi geçmek için her farka iki resimden birinde dokun. Seviyeler hiç tekrarlanmaz ve taktığın tarzda oynanır: Gazete Karikatürü, Suluboya Atölyesi ya da Kil Diorama.",
      howTo: [
        "Bir resimden diğerine bak. Bir şey eksik, rengi ya da şekli farklı, daha büyük ya da küçük, yeri değişmiş, öbür yöne dönmüş olabilir ya da bir şeyden daha az veya daha çok olabilir.",
        "Farka iki resimden birinde dokun. Bir halka iki resimde de işaretler, alttaki noktalar kalanları sayar.",
        "Yanlış dokunuş süreye 5 saniye ekler; dokunmadan önce bak. Seviyeyi bitirmek için hepsini bul.",
        "Kolay'da 5 büyük, Normal'de 7, Zor'da 9 küçük ve ince fark var. Günlük oyun herkes için aynı Normal resim, günde bir deneme.",
      ],
      tips: [
        "Şerit şerit çalış: önce üst kısmı, sonra ortayı, sonra altı karşılaştır, her seferinde bir nesne.",
        "Önce renklere bak, sonra şeyleri say (kitaplar, çiçekler, mumlar), sonra hangi yöne baktıklarına bak.",
        "Zor'da küçük değişiklikleri ara: yakın bir renk, biraz küçülmüş bir şey, bir eksik kitap.",
        "Takıldın mı? Hops'a dokun: farkın saklandığı yeri çember içine alır. O oyun sıralamaya girmez.",
      ],
      faq: [
        ["Farkı Bul nasıl oynanır?", "Neredeyse aynı iki resmi karşılaştır ve farklı olan her yere dokun. Bitirmek için hepsini bul; yanlış dokunuş 5 saniye ekler."],
        ["Kaç fark var?", "Kolay'da 5, Normal'de 7, Zor'da 9. Günlük resimde 7 fark var."],
        ["Seviyeler tekrarlanır mı?", "Hayır. Her seviyenin kendi sahnesi ve kendi farkları var: 12. seviye herkes için aynıdır ama 13. seviyeyle asla aynı değildir."],
        ["Diğer tarzları nasıl açarım?", "Gazete Karikatürü ücretsiz. Suluboya Atölyesi 10. seviyede, Kil Diorama 20. seviyede açılır; başlangıç kartından ya da Profil › Ödüller'den seç."],
        ["Arkadaşlarla oynayabilir miyim?", "Evet. Çevrimiçi 2–4 oyuncu tek resmi paylaşır: bir farka ilk dokunan onu alır, yanlış dokunuş seni 2 saniye dondurur. En çok bulan kazanır."],
      ],
    },
    hidden: {"intro": "Gizli nesneler oyununu ücretsiz online oyna: kalabalık bir resim ve bulunacaklar listesi. Yakınlaştır, rafların üstüne ve masaların altına bak, gördüğün her şeye dokun. Seviyeler hiç tekrar etmez ve açtığın üç görünümde oynanır.", "howTo": ["Zorluğu seç: Kolay 6 nesne saklar, Normal 8, Zor 10 ve daha küçük, daha gizli.", "Listeye bak, sonra resimde ara. Yakınlaştırmak için iki parmakla aç ya da tekerleği çevir, etrafa bakmak için sürükle; küçük harita nerede olduğunu gösterir.", "Gördüğün nesneye dokun. Listeden düşülür ve resimde işaretlenir.", "Yanlış dokunuş süreye 5 saniye ekler. Seviyeyi bitirmek için hepsini bul."], "tips": ["Her yere birden bakmak yerine her rafı, tezgâhı ve zemini soldan sağa tara.", "Rengine değil şekline bak: nesneler her renkte olabilir.", "Bir şey başka bir şeyin arkasında olabilir: yarısı örtülüyse üst kısmı genelde görünür.", "Takıldın mı? Hops'a dokun: bir nesnenin olduğu bölgeyi çember içine alır ve seviye alıştırmaya döner."], "faq": [["Bu gizli nesne oyunu ücretsiz mi?", "Evet. Tüm seviyeler, günün resmi ve online oyun ücretsiz, indirme yok."], ["Seviyeler tekrar eder mi?", "Hayır. Her seviye 30 sahneden birinde, başka eşyalar ve başka aranacaklarla kurulur."], ["Arkadaşlarımla oynayabilir miyim?", "Evet. Online 2–4 kişi aynı resimde arar; bir nesneye ilk dokunan alır, yanlış dokunuş seni 2 saniye dondurur."], ["Diğer görünümleri nasıl açarım?", "Çıkartma Pazarı ücretsiz; Antikacı Dükkânı 10. seviyede, Kurşun Kalem Çizimler 20. seviyede açılır."]]},
    applegame: {
      intro:
        "Elma Oyunu'nu ücretsiz oyna: sayılarının toplamı tam 10 olan elmaların üzerine kutu çiz, kasadan çıksınlar. 170 elmalık kasadan toplayabildiğin kadar elma toplamak için 2 dakikan var.",
      howTo: [
        "Kasaya bas ve sürükleyerek bir kutu çiz. Ortası kutunun içinde kalan her elma sayılır.",
        "Kutudaki sayıların toplamı tam 10 ise elmalar çıkar ve her biri bir puan olur. Başka bir toplam hiçbir şey yapmaz.",
        "Bir kutuda iki elma da olabilir on elma da: 1 + 9, 2 + 3 + 5 ve 1 + 1 + 2 + 2 + 4 olur. Boş yerler sayılmaz.",
        "Klasik modda 2 dakikan var. Rahat modda süre yoktur, hiçbir kutu 10 etmeyince biter. Günlük oyun herkese aynı kasadır, altın elmalar çift sayılır.",
      ],
      tips: [
        "İçinde çok küçük sayı olan büyük kutular en çok puanı getirir: küçük sayılar hâlâ yan yanayken onları al.",
        "Kolay ikilileri (9 + 1, 8 + 2) sona bırak; nadiren bir şeyi engellerler.",
        "Elma aldıkça boşluklar açılır; bir kutu boşluğun üzerinden geçip uzaktaki elmaları eşleştirebilir.",
        "Öğret için Hops'a dokun: 10 eden bir kutuyu çizer ve toplamı söyler.",
      ],
      faq: [
        ["Elma oyunu nasıl oynanır?", "Elmaların üzerine, içindeki sayıların toplamı tam 10 olacak şekilde bir kutu çiz. O elmalar kaybolur ve her biri bir puan kazandırır. 2 dakikada olabildiğince çok topla."],
        ["İyi bir skor kaç?", "60 elma bir yıldız, 90 iki, 120 üç yıldız. Bütün kasayı boşaltmak çok nadirdir."],
        ["Kutu boş yerlerin üzerinden geçebilir mi?", "Evet. Sadece kutuda kalan elmalar toplanır, yani kutu boşlukların üzerinden geçebilir."],
        ["Bir arkadaşıma karşı oynayabilir miyim?", "Evet. Arkadaşına çevrim içi meydan oku: ikiniz de aynı kasayı alırsınız, 2 dakikada daha çok elma toplayan kazanır."],
      ],
    },
    reaction: {
      intro:
        "Reaksiyon süreni ücretsiz ölç: ekranın kırmızıdan yeşile dönmesini bekle, sonra olabildiğince hızlı dokun. Beş denemeden sonra ortalama tepki süreni milisaniye cinsinden görürsün. Çoğu kişi 200 ile 300 ms arasındadır.",
      howTo: [
        "Başlamak için dokun. Ekran kırmızı olur: kıpırdama ve bekle.",
        "Rastgele bir beklemeden sonra yeşile döner. Gördüğün an dokun (ya da bir tuşa bas).",
        "Ekran hâlâ kırmızıyken dokunursan o deneme erken sayılır. Beş deneme bir test eder, sonucun ortalamandır.",
        "Başlangıç kartında testi seç: Görme (kırmızıdan yeşile), Ses (bip sesini duyunca dokun) ya da Nişan (ekranda bir yerde çıkan hedefe dokun).",
      ],
      tips: [
        "Parmağına değil ekranın ortasına bak ve parmağını camın hemen üstünde tut.",
        "Anı tahmin etmeye çalışma: bekleme her seferinde değişir ve erken dokunmak denemeyi yakar.",
        "Kablolu fare ya da klavyeli bir bilgisayar genelde dokunmatik ekrandan birkaç milisaniye hızlıdır.",
        "Çoğu insan sese görüntüden daha hızlı tepki verir. İkisini de dene ve karşılaştır.",
      ],
      faq: [
        ["İyi bir reaksiyon süresi kaç ms?", "Görme testinde 200 ms altı çok hızlı, 200–250 ms hızlıdır; çoğu kişinin ortalaması 250 ile 300 ms arasındadır."],
        ["Sürem neden her denemede değişiyor?", "Dikkat, yorgunluk ve cihaz etkiler. Bu yüzden test en iyi denemeyi değil, beş denemenin ortalamasını alır."],
        ["Telefonum sonucu etkiler mi?", "Biraz. Ekranlar ve dokunmatik paneller birkaç milisaniye ekler. Sürelerini aynı cihazda karşılaştır."],
        ["Bir arkadaşımla yarışabilir miyim?", "Evet. Arkadaşına çevrim içi meydan oku: ikiniz de aynı beş sinyali aynı anda alırsınız, daha hızlı dokunuşlar kazanır."],
      ],
    },
    wordtiles: {
      intro:
        "Kelime Taşları'nı ücretsiz oyna: yedi harf taşıyla bulmaca gibi kelimeler kurduğun klasik tahta kelime oyunu. Taşlarını tahtadaki kelimelere bağlanan tek bir sıraya diz, renkli karelerle bir harfi ya da bütün kelimeyi iki ya da üç katına çıkar, yedi taşın hepsini bir hamlede kullanıp 50 puan daha kazan. Hops'a karşı Kolay, Normal ya da Zor oyna, taşlar gizli kalarak telefonu iki kişi arasında uzat ya da bir bağlantıyla 2 ila 4 kişi çevrim içi oyna. Her kelime sayfanın dilindeki sözlükle kontrol edilir, torba başta bir kez karıştırılır ve herkes için aynı adalettedir.",
      howTo: [
        "Hops'un seviyesini, aynı cihazda 2 oyuncuyu ya da Çevrim içi'yi seç ve Oyna'ya bas. Yedi taş alırsın; ilk kelime ortadaki yıldızdan geçer.",
        "Taşları ıstakadan tahtaya sürükle ya da bir taşa, sonra bir kareye dokun. Geri almak için tahtadaki taşa dokun. Bir hamledeki taşlar tek satırda ya da sütunda, boşluksuz durur.",
        "Oyna düğmesi hamlenin kaç puan ettiğini gösterir. Bastığında yeni kelimeler kontrol edilip puanlanır, ıstakan torbadan tamamlanır.",
        "Takıldın mı? Torbada en az yedi taş varken birkaç taş değiştir ya da pas geç. Torba bitip biri son taşını kullanınca oyun biter, en yüksek puan kazanır.",
      ],
      tips: [
        "Açık mavi harfi iki, koyu mavi üç katına çıkarır; açık pembe kelimeyi iki, koyu pembe üç katına. En değerli harfini iki kelime kuran bir harf karesine koy.",
        "Başka bir kelimenin yanına uzanan kısa kelimeler iki kez puan alır: her taşın küçük bir çapraz kelime de kurar.",
        "Istakanı dengeli tut: üç sesli, dört sessiz civarı. Aynı harflerle dolu bir ıstakayı erken değiştir.",
        "Rakibine üçlü kelime karesi açma. Hamlen birini kolay ulaşılır bırakıyorsa sakin bir yer ara.",
        "Yedi taşın hepsini kullanmak 50 puan getirir; A, E ve İ gibi yaygın harfleri saklayıp yedi harfli bir kelime kurmaya çalış.",
      ],
      faq: [
        ["Kelime Taşları nasıl oynanır?", "Sırayla, ıstakandaki yedi taşla 15 × 15'lik tahtada kelimeler kurarsın. Taşlar tek sırada olur ve tahtadaki kelimelere bağlanır, ilk kelime ortadaki yıldızdan geçer ve her kelime sözlükte olmalıdır. Renkli kareler puanı katlar, en yüksek puan kazanır."],
        ["Boş taş ne işe yarar?", "Torbada iki tane var. Koyarken seçtiğin herhangi bir harf olur ama 0 puan değerindedir."],
        ["Oyun nasıl biter?", "Torba boşken biri son taşını kullanınca biter: diğerlerinin ıstakalarında kalan puanları kazanır, onlar da kaybeder. Üst üste altı puansız hamleden sonra da biter."],
        ["Hangi kelimeler geçerli?", "Sayfanın dilindeki kelime listesindekiler: en az iki harfli günlük kelimeler ve yaygın halleri. Özel isimler, kısaltmalar ve kaba sözler yok."],
        ["Arkadaşlarımla çevrim içi oynayabilir miyim?", "Evet. Başlangıç kartında Çevrim içi'ye basıp bir masa kur ve bağlantıyı paylaş ya da hızlı eşleşmeyi kullan. 2 ila 4 kişi, her hamle 90 saniye; süre biterse sıra geçer, boş yerlere Hops oturur."],
        ["Ücretsiz mi?", "Evet, telefonda ve bilgisayarda ücretsiz; hesap ya da indirme gerekmez."],
      ],
    },
    wordchain: {
      intro:
        "Ücretsiz kelime zinciri oyna: bir önceki kelimenin son harfiyle başlayan bir kelime söyle, tekrar etme ve 15 saniye içinde cevap ver. Hops'a karşı Kolay, Normal ya da Zor oyna, telefonu 2–4 oyuncu arasında dolaştır ya da günün meydan okumasını dene: herkese aynı başlangıç kelimesi ve en uzun zincir için 60 saniye.",
      howTo: [
        "Hops'un seviyesini ya da aynı cihazdaki oyuncu sayısını seç ve Oyna'ya bas.",
        "Son kelimenin sonundaki kırmızı harfle başlayan bir kelime yaz ve Enter'a bas.",
        "Hops (ya da sıradaki oyuncu) senin son harfinle başlayan bir kelimeyle cevap verir ve böyle devam eder.",
        "Süre biterse, pes edersen ya da karşı tarafı kelimesiz bırakırsan zincir biter. Uzun kelimeler daha büyük mühür kazanır.",
      ],
      tips: [
        "Kelimelerini az kelimenin başladığı harflerle bitir, örneğin ğ ya da j. Hops'un da sadece 15 saniyesi var.",
        "Sık gelen harfler için birkaç güvenli kelime aklında olsun, böylece donup kalmazsın.",
        "Uzun kelimeler daha çok puan getirir, ama zor bir harfle biten kısa bir kelime oyunu kazandırabilir.",
        "Zor'da Hops neredeyse hiçbir kelimenin devam edemediği bitirici kelimeler oynayabilir. Kelimenin onu nerede bıraktığını düşün.",
      ],
      faq: [
        ["Hangi kelimeler geçerli?", "Oyunun sözlüğündeki en az üç harfli kelimeler. Özel isimler ve tekrarlar sayılmaz."],
        ["ğ ile biten kelimeler ne olur?", "ğ ile başlayan kelime olmadığı için ondan önceki harf geçerlidir: dağ'dan sonra a ile başlayan bir kelime söylenir."],
        ["Bitirici kelime nedir?", "Sözlükte hiçbir kelimenin devam ettiremediği kelime. Oyun adil kalsın diye Kolay ve Normal'de kabul edilmez; Zor'da oynanabilir."],
        ["Günlük bir meydan okuma var mı?", "Evet. Her gün herkes aynı başlangıç kelimesini alır ve 60 saniye boyunca tek başına zincir kurarsın. Puanların günlük sıralamaya girer."],
        ["Kelime zincirini arkadaşlarımla online oynayabilir miyim?", "Evet. Başlangıç kartında Çevrimiçi'ne bas, bir masa aç ve bağlantıyı arkadaşlarına gönder ya da kendi dilinde oynayan biriyle eşleşmek için Hızlı eşleşme'yi kullan. 2–4 kişi sırayla oynar; süren biter ya da pes edersen oyun dışı kalırsın, son kalan kazanır. Boş koltuklara Hops oturur."],
      ],
    },
    arrowwords: {
      intro:
        "Çengel bulmacayı ücretsiz ve online çöz: sorular bulmacanın içinde yazar, her soru karesi bir okla tanımladığı kelimeyi gösterir, soldan sağa ya da yukarıdan aşağı. Kolay, Orta ya da Zor seç (9, 11 ve 13 karelik bulmacalar), herkes için aynı olan günün bulmacasını çöz ya da bir arkadaşınla yarış: ikiniz de aynı bulmacayı alırsınız, ilk hatasız bitiren kazanır. Üyelik yok, indirme yok; telefonda da bilgisayarda da oynanır.",
      howTo: [
        "Bir kelime seçmek için mavi bir soru karesine ya da beyaz bir kareye dokun. Ok, kelimenin nerede başladığını ve hangi yöne gittiğini gösterir: → soldan sağa, ↓ yukarıdan aşağı.",
        "Cevabı klavyeyle yaz. Kelimenin kareleri sarıya döner, imleç her harften sonra kendiliğinden ilerler.",
        "Aynı kareye yeniden dokun ya da boşluğa bas: orada kesişen yatay ve dikey kelime arasında geçersin. Tab bir sonraki kelimeye atlar.",
        "Bütün kareleri doldur. Bulmaca dolunca oyun kontrol eder: yanlış harflerin üstü kırmızıyla çizilir, hepsi doğruysa bulmaca biter.",
      ],
      tips: [
        "Kısa kelimelerle başla: iki üç harfli cevaplar, onları kesen uzun kelimelere harf verir.",
        "Türkçe harfler kendi karelerinde yazılır: Ç, Ğ, İ, Ö, Ş ve Ü birer harf sayılır.",
        "Bilgisayarda Kontrol et düğmesi yanlış harfleri gösterir, ama cevabı söylemez. Tamamen takılmadan önce kullan.",
        "Hâlâ takıldın mı? Hops'un yüzüne dokun, doğru bir harf yazsın. Bulmaca o zaman alıştırma sayılır.",
      ],
      faq: [
        ["Çengel bulmaca nasıl çözülür?", "Bir soru seç, okunu izle ve kelimeyi okun gösterdiği karelere yaz. Kelimeler klasik bulmacadaki gibi kesişir, her cevap çevresindeki kelimelere yardım eder. Bütün kareleri doğru doldurunca bulmaca biter."],
        ["Çengel bulmacanın klasik bulmacadan farkı ne?", "Klasik bulmacada sorular numaralı bir listede yazar. Çengel bulmacada sorular bulmacanın kendi karelerindedir ve bir ok cevabın yerini gösterir."],
        ["Ücretsiz mi?", "Evet. Bütün bulmacalar ücretsiz; üyelik ve indirme yok, telefonda ve bilgisayarda oynanır."],
        ["Her gün yeni bulmaca var mı?", "Evet. Her gün herkes aynı 9 × 9 bulmacayı alır. Tek hakkın var; bitirirsen günlük serin devam eder."],
        ["Arkadaşla yarış nasıl oluyor?", "Kapışma'yı seç, bağlantıyı gönder ya da hızlı eşleşmeyi kullan. İkiniz aynı anda aynı bulmacayı alırsınız, ilk hatasız dolduran kazanır."],
      ],
    },
    guessfootballer: {
      intro:
        "Futbolcu Bilme Oyunu'nu ücretsiz oyna: bir gözlemci dosyasında gizemli bir futbolcu seni bekliyor ve onu bulmak için 8 tahmin hakkın var. Denediğin her isim beş ipucu verir: ülke, lig, kulüp, mevki ve doğum yılı. Yeşil aynı, turuncu yakın demek; oklar gizemli oyuncunun daha genç mi yaşlı mı olduğunu söyler. Her gün herkes için yeni bir oyuncu çıkar, Sınırsız modda devam edebilirsin, MAÇ OYNA ise seni aynı oyuncuyu arayan bir rakiple eşleştirir: daha az tahminle bulan kazanır.",
      howTo: [
        "Bir futbolcu adı yaz ve listeden seç. Dosyada yalnızca Premier Lig, LaLiga, Serie A, Bundesliga ve Ligue 1 kulüplerindeki oyuncular var.",
        "Beş kareye bak. Tikli yeşil eşleşme demek. Turuncu yakın demek: aynı konfederasyon, 2 yıl içinde doğmuş ya da gizemli oyuncunun eskiden oynadığı bir kulüp.",
        "Doğum karesinde ok var: yukarı ise gizemli oyuncu daha sonra, aşağı ise daha önce doğmuş.",
        "8 tahmin hakkın var. Hops günde iki ipucu verir: önce forma numarası, sonra formadaki ismin ilk harfi. İpuçlu günlük oyun antrenman sayılır.",
      ],
      tips: [
        "Büyük bir ligden ünlü bir oyuncuyla başla: tek tahmin ligi, mevkiyi ve yaklaşık yaşı gösterebilir.",
        "Lig yeşil olunca o ligden farklı kulüplerin oyuncularını dene ve kulüp karesine bak: turuncu, orada oynadığı anlamına gelir.",
        "Mevki ya doğrudur ya yanlış: emin olmadığın mevkiyi de deneyen tahminler seç.",
        "Maçta süre yalnızca ikiniz aynı sayıda tahminle bulursanız önemlidir: her isimden önce düşün.",
      ],
      faq: [
        ["Futbolcu bilme oyunu nasıl oynanır?", "Beş büyük Avrupa liginden herhangi bir futbolcu yaz; oyun onun gizemli oyuncuya ne kadar yakın olduğunu gösterir: ülke, lig, kulüp, mevki ve doğum yılı. 8 tahminde bul."],
        ["Oyuncu listesi nereden geliyor?", "Özgür bilgi tabanı Wikidata'dan: beş büyük ligde güncel kulübü olan 2.000'den fazla oyuncu, en tanınmışlar önce."],
        ["Ücretsiz mi, rakibim kim?", "Telefonda ve bilgisayarda ücretsiz, indirme yok. MAÇ OYNA saniyeler içinde rakip bulur, Arkadaşınla oyna ise gönderebileceğin bir kod verir."],
      ],
    },
    footballbingo: {
      intro:
        "Futbol Tombalası'nı ücretsiz oyna: her 7 saniyede bir futbolcu çıkartması çıkar ve onu 16 yuvalı bir albüm sayfasına yapıştırırsın. Her yuva bir şey ister: oynadığı bir kulüp, ülkesi, şu an oynadığı lig, mevkisi, doğduğu on yıl ya da Dünya Kupası veya Şampiyonlar Ligi gibi bir kupa. 3 canın bitmeden sayfayı doldur. Her gün herkes için yeni bir sayfa var; MAÇ OYNA seni aynı sayfa ve aynı paketle bir rakibin karşısına çıkarır.",
      howTo: [
        "Paketi aç. LED tabelada çıkan çıkartma, 7 saniyelik süresi ve 24 çıkartmanın kaçının çıktığı görünür.",
        "Çıkartmayı uyduğu bir yuvaya sürükle ya da yuvaya dokun. Kulüp, şu an ya da daha önce oynadıysa sayılır; lig şu anki ligidir.",
        "Yanlış yuva 3 canından birini yırtar. Geç kalırsan çıkartma paketin sonuna döner; ikinci kez gelirse çıkar.",
        "İki değiştirme hakkı çıkartmayı hemen geri yollar. Arka arkaya her doğru seriyi x5'e kadar artırır.",
      ],
      tips: [
        "Önce zor yuvaları doldur: küçük bir kulüp ya da bir kupa az oyuncuya uyar.",
        "Her yuvanın pakette en az bir kendi oyuncusu vardır.",
        "Yanlış yuva süreyi durdurmaz: emin değilsen değiştirmek bir candan ucuzdur.",
      ],
      faq: [
        ["Futbol tombalası nasıl oynanır?", "Her 7 saniyede bir futbolcu çıkar ve onu uyduğu bir yuvaya yapıştırırsın: kulüp, ülke, lig, mevki, on yıl ya da kupa. 3 canın bitmeden 16 yuvayı doldur."],
        ["Her gün yeni bir sayfa var mı?", "Evet. Günün sayfası herkes için aynıdır ve bir hakkın vardır."],
      ],
    },
    goalkeeper: {
      intro:
        "Kaleci'yi ücretsiz online oyna: yağmurlu bir gecede projektörlerin altında kaledesin ve bir sıra şutör sırayla sana vuruyor. Her biri farklı koşar ve koşu senin en iyi ipucun: uzun koşu güç demek, yavaş koşu plase ya da aşırtma, çapraz koşu topun dışa kavis yapması. Uç, tut, yerden gelen topu kucakla ya da doksana giden şutu direğin yanından çel. Üç gol yersen oyun biter. OYNA sana aynı şutlara karşı kaleyi koruyan bir rakip bulur: daha çok kurtaran kazanır.",
      howTo: [
        "Telefonda yan tut ve kaleciden topun gittiği yere doğru kaydır: hareket ne kadar uzunsa o kadar uzanır. Kısa bir dokunuş, üstüne gelen şut için yerinde kalıp büyümesini sağlar.",
        "Bilgisayarda ok tuşlarına ya da W A S D'ye bas (köşe için ikisi birden, örneğin yukarı ve sol), kalede kapatmak istediğin noktaya tıkla ya da yerinde kalmak için Boşluk'a bas.",
        "Şuttan önce karar verebilirsin: kaleci tarafını seçer ve şutör vurduğu anda çıkar. Vuruşu beklersen hemen çıkar; top çok yakındaysa biraz daha hızlı, ama bir yere kadar.",
        "İki eldiven topu tutar: tutuş, uçarak tutuş ya da yerden alma. Tek eldiven ya da parmak ucu topu iter. Direğin yanından ya da üst direğin üstünden çelmek de kurtarıştır.",
        "Her kurtarış 100 puan; tutulan top 30, parmak ucu kurtarışı 50, doksan kurtarışı 50 puan ekler. Üst üste kurtarışlar seri çarpanını beş katına kadar yükseltir.",
      ],
      tips: [
        "Son adımlarda şutörün kalçasına bak. Çoğu zaman topun gideceği yeri gösterir ama Çakal'ınki yalan söyler: ona karşı vuruşu bekle.",
        "Direğin dibine giden yerden şutlar en zor ulaşılanlardır. Golcü'ye karşı geç değil erken yat.",
        "Uzaktan şutlar titrer ve sonda düşer. Topu ilk gördüğün an uçma: bir an bekle.",
        "Tutamayacağın topu ortaya değil dışarı çelmek daha iyi. Uçuşunu topun çizgisinin biraz dışına yönelt.",
        "Günün kurtarışında herkes için aynı on beş şut var. Hops her şutun çizgiyi geçeceği yeri gösterebilir ama o zaman oyunun antrenman sayılır.",
      ],
      faq: [
        ["Kaleci oyunu nasıl oynanır?", "Şutun gittiği yere doğru uçmak için kaydır (telefonda) ya da ok tuşlarını veya tıklamayı kullan (bilgisayarda); yerinde kalmak için dokun ya da Boşluk'a bas. Üst üste olabildiğince çok şut kurtar; üç gol oyunu bitirir."],
        ["Her gün yeni bir kaleci görevi var mı?", "Evet. Günün kurtarışı herkese günde bir kez aynı on beş şutu verir ve puanın günlük sıralamaya girer."],
        ["Kime karşı oynuyorum?", "OYNA sana seninle tam olarak aynı şutlara karşı oynayan bir rakip bulur; daha çok kurtaran kazanır ve sonuç online sıralamaya sayılır. Arkadaşınla oyna, tanıdığın birine göndereceğin bir kod verir."],
        ["Ücretsiz mi?", "Evet. Kaleci telefonda ve bilgisayarda ücretsizdir; oynamak için indirme ya da üyelik gerekmez."],
      ],
    },
    footballquiz: {
      intro:
        "Futbol Bilgi Yarışması'nı ücretsiz oyna: her atışın futbolcularla ilgili bir soru olduğu bir penaltı serisi. Dört cevap kalenin dört köşesindedir; doğruyu seçersen gol, yanlışı seçersen kaleci kurtarır. Sorular kulüpler, milli takımlar, ligler, mevkiler, yaş, kadrolar ve Dünya Kupası ya da Şampiyonlar Ligi şampiyonları üzerinedir. Bugünün on penaltısını at ya da maç oyna: herkese beş atış, sonra ani ölüm.",
      howTo: [
        "Soruyu oku ve atmak istediğin köşedeki cevaba dokun. Bilgisayarda 1–4 tuşlarını da kullanabilirsin.",
        "Her atış için 8 saniyen var. Doğru cevap gol, yanlış ya da cevapsız kurtarış.",
        "Maçta sırayla atarsınız. Rakibin atışında, ondan önce doğru cevaplarsan kurtarırsın.",
        "Beşer atıştan sonra çok gol atan kazanır; eşitlikte ani ölüm.",
      ],
      tips: [
        "Kulüp soruları oynadığı tüm kulüpleri sayar.",
        "Lig, şu an oynadığı ligdir.",
        "Rakibin atışında hız her şeydir.",
      ],
      faq: [
        ["Penaltılı bilgi yarışması nasıl oynanır?", "Her penaltı köşelerde dört cevabı olan bir sorudur. Doğru gol, yanlış kurtarış."],
        ["Her gün yeni sorular var mı?", "Evet, herkes için aynı on penaltı, günde bir hak."],
      ],
    },
    gkquiz: {
      intro:
        "Genel kültür sorularını ücretsiz oyna: her gün bilim, tarih, coğrafya, sanat ve kitaplar, spor, doğa, yemek ve uzaydan on soru. Her sorunun dört şıkkı ve 15 saniyesi var; doğru cevap 100 puan ve hız için 50 puana kadar fazlası getirir, her sorudan sonra kısa bir bilgi çıkar. Bugünün yarışması herkes için aynıdır ve gece yarısı değişir, alıştırma turları her zaman açıktır, MAÇ OYNA ise seni aynı on soruda bir rakiple karşılaştırır.",
      howTo: [
        "Soruyu oku ve süre bitmeden dört şıktan birine dokun. Bilgisayarda 1–4 tuşlarını da kullanabilirsin.",
        "Doğru cevap 100 puan ve hız için 50 puana kadar daha getirir. Yanlış cevap ya da cevapsız soru puan getirmez.",
        "Her cevaptan sonra doğru şık yeşile döner ve kısa bir bilgi çıkar. Sonraki soru için Sonraki'ye dokun.",
        "Günde bir kez Hops, bugünün yarışmasında ya da alıştırmada iki yanlış şıkkı eleyebilir. Onun yardımıyla bilinen soru yarım puan getirir.",
      ],
      tips: [
        "Emin olduğun anda cevapla: hız bonusu her saniye düşer ve on soruda fark yaratır.",
        "Dokunmadan önce dört şıkkı da oku. Yanlışlar doğru gibi görünür: komşu bir ülke ya da aynı dönemden bir ressam gibi.",
        "Hops'un yardımını zorlandığın bir konuya sakla: günde yalnızca bir kez var.",
        "Bilgisayardaki dizin (telefonda bitiş kartı) hangi konularda bildiğini gösterir. Kaçırdıklarında alıştırma yap.",
      ],
      faq: [
        ["Genel kültür yarışması nasıl oynanır?", "Her gün sekiz konudan on soru gelir; her birinin dört şıkkı ve 15 saniyesi vardır. Doğru cevap 100 puan ve hız için 50 puana kadar fazlası getirir, yani en yüksek puan 1.500'dür."],
        ["Her gün yeni sorular var mı?", "Evet. Bugünün on sorusu herkes için aynıdır ve gece yarısı değişir. 200 soru her turda yeni bir sırayla gelir, bu yüzden haftalarca aynı soruyu görmezsin."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. Arkadaşınla oyna sana bir kod ve bağlantı verir; farklı dillerde oynasanız da ikiniz aynı on soruyu alırsınız ve çok puan alan kazanır."],
        ["Soruları kim yazıyor?", "Sorular GameLake için yazıldı ve kaynak eserlerle kontrol edildi; her cevabın kısa bir bilgisi var. Her soru sitenin on iki dilinde de bulunur."],
      ],
    },
    footballgrid: {
      intro:
        "Football Grid'i ücretsiz oyna: her karenin bir soru olduğu futbol XOX'u. Her satır ve sütun bir ülke, bir kulüp ya da Dünya Kupası kazanmak gibi bir başarı; ikisine de uyan bir futbolcu yazıyorsun. Her gün herkes için yeni bir tablo çıkar, cevapların ne kadar nadirse puanın o kadar iyi olur, MAÇ YAP ise seni üçü yan yana yapanın kazandığı 1'e 1 bir maçta bir rakiple eşleştirir.",
      howTo: [
        "Boş bir kareye dokun. Sütunun üstündeki ve satırın başındaki rozetler oyuncunun neye uyması gerektiğini söyler: forma renklerinde bir kulüp, bir ülke bayrağı ya da bir kupa.",
        "Bir isim yaz ve listeden seç. Kulüpte oynamışsa (kariyerinin herhangi bir anında), ülkeyi temsil ediyorsa ya da kupayı kazandıysa sayılır.",
        "Günlük tablo dokuz kare için on iki hak verir: yanlış isim bir hak götürür, her oyuncu yalnızca bir kez kullanılır.",
        "MAÇ YAP bir rakip bulur. Sırayla oynarsınız: boş bir kareye dokun ve onu almak için bir oyuncu yaz. Yanlış isim ya da 20 saniye sessizlik sırayı geçirir; üçü yan yana yapan (ya da en çok kareyi alan) kazanır.",
      ],
      tips: [
        "En iyi bildiğin kareden başla. Doldurduğun her kare tabloyu açar, zor kareler için hak saklarsın.",
        "Çok kulüp değiştirmiş oyuncuları düşün: bol transferli bir golcü aynı anda iki kulübe uyabilir.",
        "Nadirlik, aynı ismi seçen oyuncuların oranıdır. Ünlü bir isim güvenlidir; unutulmuş biri daha iyi puan getirir.",
        "Maçta ortadaki kare dört çizgide yer alır: erkenden al ve kendi karene koşmadan önce rakibin ihtiyaç duyduğu kareyi kapat.",
      ],
      faq: [
        ["Futbol XOX nasıl oynanır?", "Her kare bir satırla bir sütunun kesiştiği yerdedir. İkisine de uyan bir futbolcu yaz, örneğin Real Madrid'de oynamış bir Brezilyalı. Günlük tabloda dokuz kareyi doldurursun; maçta iki oyuncu sırayla kare alır, üçü yan yana kazanır."],
        ["Oyuncu listesi nereden geliyor?", "Wikidata'dan ve Wikipedia'daki Dünya Kupası ve Şampiyonlar Ligi şampiyonları listelerinden: 48 büyük kulüpte oynamış 23.000'den fazla futbolcu."],
        ["Yüzde ne anlama geliyor?", "Bugün o kare için o futbolcuyu seçen oyuncuların oranını gösterir. %5 ve altı nadirdir; nadirlik puanın tüm kareleri toplar (kaçan kare 100): düşük olan iyidir."],
        ["Ücretsiz mi, rakibim kim?", "Telefonda ve bilgisayarda ücretsiz, indirme yok. MAÇ YAP saniyeler içinde rakip bulur, Arkadaşınla oyna ise gönderebileceğin bir kod verir."],
      ],
    },
    colorlines: {
      intro:
        "Renkli Toplar'ı ücretsiz oyna: 9 × 9 tahtada cam topları kaydır, aynı renkten beş veya daha fazlasını satır, sütun ya da çaprazda yan yana getirip sil ve puan topla. Hiçbir şey silmeyen her hamlede üç yeni top gelir ve tahta yavaş yavaş dolar. Kolay, Normal ya da Zor seç, herkes için aynı olan günlük tahtayı oyna veya bir arkadaşınla aynı toplarla 75 hamlede kapış.",
      howTo: [
        "Bir topa dokunup kaldır, sonra boş bir kareye dokun. Top, ancak arada boş karelerden bir yol varsa gider (yukarı, aşağı, sola, sağa).",
        "Aynı renkten beş veya daha fazla topu satır, sütun ya da çaprazda yan yana getir: silinir ve puan getirir.",
        "Hamlen hiçbir şey silmezse Sıradaki üç top rastgele boş karelere düşer.",
        "Tahta dolunca oyun biter. Kolay beş, Normal altı, Zor yedi renk kullanır.",
      ],
      tips: [
        "Tahtanın ortasını açık tut: köşelere sıkışan toplar zor hareket eder.",
        "Aynı anda iki üç sıra hazırla, her biri bir iki top eksik olsun.",
        "Hamle yapmadan önce sıradaki üç topa bak ve gelen renge yer bırak.",
        "Takıldın mı? Hops'un yüzüne dokun: iyi bir hamle gösterir ama oyun alıştırma sayılır.",
      ],
      faq: [
        ["Renkli Toplar nasıl oynanır?", "Her turda bir topu ulaşabileceği boş bir kareye taşırsın. Aynı renkten beş veya daha fazlası yan yana gelince silinir ve puan verir. Hiçbir şey silinmezse üç top gelir; tahta dolunca oyun biter."],
        ["Bir sıra kaç puan?", "Beş top 10, altı 12, yedi 16, sekiz 22, dokuz 30 puan."],
        ["Ücretsiz mi?", "Evet, telefonda ve bilgisayarda ücretsiz; hesap ya da indirme gerekmez."],
        ["Kapışma nasıl işler?", "Sen ve arkadaşın aynı yerlere gelen aynı topları alırsınız. Herkes 75 hamle oynar, puanı yüksek olan kazanır."],
      ],
    },
    colorbynumber: {
      intro:
        "Sayılarla boyamayı ücretsiz oyna: bir renk seç, numarası o renk olan her kareyi boya ve resmin ortaya çıkışını izle. GameLake için çizilmiş üç boyutta 25 resim, her gün yeni bir resim ve en çok dört arkadaşla aynı resmi birlikte boyama modu.",
      howTo: [
        "Başlangıç kartında bir boyut (kenarı 20, 32 ya da 48 kare) ve galeriden bir resim seç ya da Boyamaya başla'ya bas.",
        "Bir renge dokun. O rengin kareleri kolayca bulman için açık bir tonla parlar.",
        "O numaralı bir kareye dokunarak boya ya da bütün bir bölgenin üzerinde sürükle. Yalnızca doğru numaralı kareler boyanır.",
        "Bir renk bitince sıradaki seçilir. Resmi bitirmek için bütün kareleri boya.",
      ],
      tips: [
        "Satır satır sürükle: tek hareket parmağının altındaki doğru kareleri boyar, gerisini atlar.",
        "48 × 48 büyük resimlerde yakınlaştırmak için iki parmakla aç, tekerleği ya da + ve - tuşlarını kullan; 1-9 tuşları renk seçer.",
        "Son birkaç karede mi takıldın? Hops'a dokun: en yakın kareyi gösterip ekrana getirir.",
        "İlerlemen her resimde kaydedilir; bir resmi yarıda bırakıp sonra dönebilirsin.",
      ],
      faq: [
        ["Sayılarla boyama nasıl oynanır?", "Resmin her karesinin bir numarası vardır ve her numara listedeki bir renktir. Bir renk seç, o rengin bütün karelerini boya; renkler doldukça resim ortaya çıkar."],
        ["Ücretsiz mi?", "Evet. Bütün resimler ve boyutlar ücretsiz; hesap ya da indirme yok, telefonda da bilgisayarda da oynanır."],
        ["Arkadaşlarımla boyayabilir miyim?", "Evet. Birlikte boya'yı seç, bağlantıyı gönder; en çok dört kişi aynı resmi aynı anda boyar, herkesin bir fırçası ve diğerlerinin gördüğü bir imleci olur. Boş yerlerde Hops boyar."],
        ["Günün resmi var mı?", "Evet. Herkes her gün Normal boyutta aynı resmi alır. Günlük serini sürdürmek için onu bitir."],
      ],
    },
    stop: {
      intro:
        "İsim Şehir oyununu ücretsiz online oyna: bir harf, sekiz kategori ve hepsini doldurma yarışı. O harfle başlayan bir ülke, şehir, hayvan ve dahasını yaz, herkesten önce STOP'a bas. Hops'a karşı Kolay, Normal ya da Zor oyna, günün harfini dene ya da 2–8 arkadaşınla online oyna.",
      howTo: [
        "Hops'un seviyesini seç ve Oyna'ya bas. Altın taşın üstünde bir harf belirir.",
        "Her kategoriye o harfle başlayan bir cevap yaz. Yeşil işaret doğru harfle başladığını gösterir.",
        "Sekizi de dolunca STOP'a bas. Diğerlerinin kelimesini bitirmek için üç saniyesi kalır.",
        "Sonra cevaplar karşılaştırılır: kimsenin yazmadığı cevap 10, aynı cevap 5, boş ya da yanlış cevap 0 puan. Bir oyun beş harften oluşur.",
      ],
      tips: [
        "Önce kolayları doldur (isim, ülke, hayvan), zorlara sonra dön.",
        "Farklı cevaplar iki kat değerli: herkes Mısır yazarken Moğolistan yaz.",
        "Diğerlerini izle: biri yediye geldiyse mükemmel kelimeyi arama, her satıra bir şey yaz.",
        "Renk ve eşya bazı harflerde zor. Tonlar da sayılır: mor, mürdüm, menekşe.",
      ],
      faq: [
        ["İsim Şehir nasıl oynanır?", "Bir harf seçilir, herkes her kategoriye o harfle başlayan bir kelime yazar: isim, şehir, hayvan, bitki, eşya… Hepsini ilk dolduran STOP der, tek kalan cevaplar en çok puanı alır."],
        ["Kategoriler hangileri?", "Her harfte on kategoriden sekizi gelir: ülke, şehir, hayvan, meyve-sebze, isim, meslek, yemek, giysi, eşya ve renk."],
        ["Cevabım kabul edilmezse?", "Hops cevapları defterine bakarak kontrol eder. Cevabın doğru ama defterde yoksa Sayılsın'a dokun: puan alır, o oyun alıştırma sayılır ve sıralama adil kalır."],
        ["Arkadaşlarla online oynanır mı?", "Evet. Başlangıç kartında Online'a dokun ve bağlantıyı gönder. 2–8 kişi aynı harfi alır, kalemler bırakılana kadar kimse diğerlerinin kelimelerini görmez ve herkes şüpheli bir cevaba itiraz edebilir. Boş koltuklara Hops oturur."],
        ["Günlük oyun var mı?", "Evet. Her gün herkese aynı harf ve kategoriler, doldurmak için 90 saniye. Puanın günlük sıralamaya girer."],
      ],
    },
    yutnori: {
      intro:
        "Kore'nin Ay Yılı (Seollal) tahta oyunu Yut Nori'yi ücretsiz online oyna. Dört tahta çubuğu at, dört taşını 29 noktalı tahtada dolaştır ve hepsini diğerlerinden önce eve götür. Hops'a karşı Kolay, Normal ya da Zor oyna, aynı cihazda 2–4 kişi sırayla oyna ya da arkadaşlarınla online oyna.",
      howTo: [
        "Çubukları at'a bas. Yukarı bakan düz yüzler hamleyi verir: Do 1, Gae 2, Geol 3, Yut 4 (dördü de) ve Mo 5 (hiçbiri). Sadece işaretli çubuk düz düşerse Back-do: bir adım geri.",
        "Yut ve Mo yeniden attırır, yani bir turda birkaç atış birikebilir. İstediğin sırayla kullan: atışı seç, sonra taşa dokun. Telefonda ilk dokunuş nereye gideceğini gösterir, ikincisi oynatır.",
        "Rakip taşın üstüne gel ve onu başa gönder, sonra yeniden at. Kendi taşının üstüne gelirsen üst üste binerler: artık birlikte giderler.",
        "Tam bir köşede durursan o taş bir dahaki sefere ortadan kısa yoldan gider. Başlangıç köşesini geçen taş evdedir. Dört taşını ilk eve götüren kazanır.",
      ],
      tips: [
        "İlk köşede (5 nokta) durmak oyunun en iyi atışıdır: ortadan geçen çapraz yolu 20 noktadan 11'e indirir.",
        "Yığınlar hızlıdır ama risklidir: tek bir yakalanma yığındaki tüm taşları başa gönderir.",
        "Back-do'yu başlangıcı yeni geçmiş bir taşa sakla: bir adım geri onu başlangıç köşesine, evden bir adım uzağa koyar.",
        "Birkaç atış biriktiğinde büyüğünü köşeye ulaşan taşla, küçükleri yakalamak için kullan.",
      ],
      faq: [
        ["Her oyuncunun kaç taşı var?", "Dört. Bir atış onları sokana kadar tahtanın yanında beklerler."],
        ["Back-do nedir?", "Sadece işaretli çubuk düz yüzü üste düşerse: bir taşı bir adım geri götür. Tahtada taşın yoksa hiçbir şey olmaz."],
        ["Arkadaşlarla oynayabilir miyim?", "Evet. Bir cihazda dört kişiye kadar sırayla ya da online: arkadaşlarını davet et veya hızlı eşleşme kullan, boş yerlere Hops oturur."],
        ["Adil mi?", "Her atış rastgeledir. Online çubukları masa atar, yani kimse atışını seçemez."],
      ],
    },
    shogi: {
      intro:
        "Shogi'yi ücretsiz online oyna: Japon satrancı. Her tarafın 9'a 9 tahtada bir şahı, iki altını, iki gümüşü, iki atı, iki mızrağı, bir kalesi, bir fili ve dokuz piyonu var. Onu farklı kılan: aldığın taşlar tarafını değiştirir ve tahtaya geri konabilir. Hops'a karşı Kolay, Normal ya da Zor seviyede, tek cihazda iki kişi ya da bir arkadaşınla online oyna.",
      howTo: [
        "Hops'un seviyesini seç ve Oyna'ya bas. Sen sente'sin (▲) ve aşağıdan ilk sen oynarsın.",
        "Taşlarından birine dokun: yeşil kareler gidebileceği yerleri gösterir. Birine dokunarak oynat.",
        "Aldığın taşlar taş rafına (komadai) gider. Sıran geldiğinde birine, sonra boş bir kareye dokunarak koy.",
        "Bir taş son üç sıraya girer, orada oynar ya da çıkarsa terfi edebilir: tahta sorar. Hamlesi kalmayacak piyon, mızrak ve atlar terfi etmek zorundadır.",
        "Kazanmak için şahı mat et. Şahını şahta bırakamaz, aynı sütunda terfi etmemiş iki piyon tutamaz ve piyon koyarak mat edemezsin.",
      ],
      tips: [
        "Bir kale kur: saldırmadan önce şahını altın ve gümüşlerin arkasına, bir kenara çek.",
        "Kale ve fil en güçlü taşlarındır; terfi edince ejder ve ejder at olurlar ve her yöne bir kare de giderler.",
        "Eldeki bir taş çoğu zaman tahtadakinden değerlidir: tam acıtacağı yere koyabilirsin.",
        "Öğrenirken İpucu'nu kullan: Hops iyi bir hamle gösterir ve nedenini söyler. Geri al son hamleni geri alır.",
      ],
      faq: [
        ["Shogi satrançtan nasıl farklı?", "Alınan taşlar senin taşın olarak geri gelir, çoğu taş son üç sırada terfi eder; rok ve pat yoktur: yasal hamlesi kalmayan kaybeder."],
        ["Terfi ne işe yarar?", "Piyon, mızrak, at ve gümüş terfi edince altın gibi hareket eder. Kale bir çapraz adım (ejder), fil bir düz adım (ejder at) kazanır. Altın ve şah terfi etmez."],
        ["Nifu nedir?", "Aynı sütunda terfi etmemiş iki piyonun olamaz; zaten piyonun olan bir sütuna piyon koyamazsın."],
        ["Aynı pozisyon tekrar ederse?", "Aynı pozisyon dört kez gelirse sennichite olur, berabere; ancak bir taraf her hamlede şah çektiyse o taraf kaybeder."],
      ],
    },
    go: {
      intro:
        "Go'yu ücretsiz online oyna: kadim bölge oyunu. İki oyuncu sırayla ızgaranın noktalarına siyah ve beyaz taş koyar; taşlar hiç hareket etmez ama yanında boş nokta kalmayan grup alınır. Rakibinden daha çok yeri çeviren kazanır. 9×9, 13×13 ya da 19×19 tahtada Kolay, Normal ya da Zor Hops'a karşı, tek cihazda iki kişi ya da bir arkadaşınla online oyna.",
      howTo: [
        "Tahta boyutunu ve Hops'un seviyesini seç, Oyna'ya bas. Sen Siyahsın ve ilk sen oynarsın.",
        "Taş koymak için bir noktaya dokun (telefonda ilk dokunuş taşı gösterir, ikincisi koyar).",
        "Bir grubun yanındaki boş noktalar onun nefesleridir. Son nefesi doldurursan grup alınır ve taşlar esir olarak kâsene gider.",
        "Bir şey almadıkça nefessiz kalacak bir taş koyamazsın, tek bir taşı da hemen geri alamazsın (ko): önce başka bir yere oyna.",
        "Büyük bir şey kalmayınca pas geç. Art arda iki pas oyunu bitirir: bölge ve esirler sayılır, Beyaz ikinci oynadığı için 6,5 puan komi alır.",
      ],
      tips: [
        "Köşelerden başla, sonra kenarlara geç: orada taşlar en az çabayla bölge yapar.",
        "Gruplarını bağlı tut ve her birine iki ayrı göz için yer bırak: iki gözü olan grup asla alınamaz.",
        "Saldırmadan önce nefesleri say. Nefesi çok olan taraf genelde alma yarışını kazanır.",
        "Öğrenirken İpucu'nu kullan: Hops iyi bir noktayı işaretler ve nedenini söyler. Geri al son hamleni geri alır. 9×9 ile başla.",
      ],
      faq: [
        ["Go nasıl kazanılır?", "Sonunda daha çok puana sahip olarak: taşlarının çevirdiği boş noktalar (bölge) artı aldığın taşlar. Beyaz 6,5 komi ekler, bu yüzden beraberlik olmaz."],
        ["Ko nedir?", "Tek bir taş tek bir taşı alıp hemen geri alınabilecekse, rakip önce başka bir yere oynamak zorundadır. Böylece oyun sonsuza kadar tekrarlanmaz."],
        ["Hangi tahtayla başlamalıyım?", "9×9 yaklaşık on dakika sürer ve kuralları hızlı öğretir. 13×13 sonraki adım, 19×19 ise turnuvalarda kullanılan tam tahtadır."],
        ["Ölü taşlar nasıl sayılır?", "İkiniz de pas geçince GameLake tahtayı senin için sayar: kaçamayacak taşlar esir olarak kaldırılır ve yerleri bölge sayılır. Son ekran iki tarafın bölgesini gösterir."],
      ],
    },
    janggi: {
      intro:
        "Kore satrancı Janggi'yi ücretsiz online oyna. Her tarafın 9'a 10 noktalı tahtada sarayında bir generali, iki muhafızı, iki fili, iki atı, iki arabası, iki topu ve beş askeri var. Seninki yakalanmadan rakip generali sıkıştır. Hops'a karşı Kolay, Normal ya da Zor oyna, aynı cihazda iki kişi ya da online bir arkadaşla.",
      howTo: [
        "Hops'un seviyesini ve dizilişini (at ve fillerin hangi tarafta başladığı) seç, sonra Oyna'ya bas. Yeşil (Cho) başlar.",
        "Taşlarından birine dokun: noktalar gidebileceği yerleri, halka alabileceğin taşı gösterir. Oynamak için bir noktaya dokun.",
        "General ve muhafızlar saraydan çıkmaz, çizgileri boyunca (çaprazlar dahil) bir nokta gider. Araba düz çizgide istediği kadar gider. Top tam bir taşın üstünden atlamalıdır, başka bir topun üstünden asla.",
        "At bir düz bir çapraz, fil bir düz iki çapraz gider. Yoldaki bir taş onları engeller. Askerler ileri ya da yana gider.",
        "Mat kazandırır. Şahta değilsen pas geçebilirsin. Generaller açık bir sütunda karşı karşıya gelirse sonraki hamle bunu bozmalı, yoksa oyun puanla biter.",
      ],
      tips: [
        "Arabalar en güçlü taşlarındır: sütunlarını erken aç ve ortaya getir.",
        "Topa bir perde gerekir. Saldırmak için önüne bir taş koy, rakip top sana nişan alınca perdeyi kaldır.",
        "Saray çaprazlarına dikkat et: araba, top ve askerler oradan içeri girer.",
        "Puanda öndeyken taş değiş; kırmızı (Han) ikinci oynadığı için 1,5 puan önde başlar.",
      ],
      faq: [
        ["Janggi Çin satrancıyla aynı mı?", "Ortak bir atadan gelirler ve taşların çoğu aynıdır, ama Janggi'de nehir yoktur, top her zaman atlayarak gider, filler daha uzağa gider ve general sarayın ortasında başlar."],
        ["Taşların puanı ne?", "Araba 13, top 7, at 5, fil 3, muhafız 3, asker 2. Kırmızı ikinci oynadığı için 1,5 ekler, beraberlik olmaz."],
        ["Pas geçebilir miyim?", "Evet, şahta değilken. İki taraf art arda pas geçerse oyun puanla biter."],
        ["Bikjang nedir?", "İki generalin arada hiçbir şey olmadan aynı sütunda karşı karşıya gelmesi. Diğer taraf sonraki hamlede bunu bozmalı; bozmazsa oyun puanla biter."],
      ],
    },
    lanternnight: {
      intro:
        "Lantern Night'ı ücretsiz oyna: bayram gecesi 3B bir kanal kasabasında geçen, zincirleme tepkimeler üzerine bir idle clicker oyunu. Kasaba karanlık başlar: bir ipte birkaç kâğıt fener ve rıhtımda bir direk feneri. Bir fenere dokun, parıltısı ulaştığı her feneri yakar; onlar da yakınlarındakileri yakar ve alev ilerler. Yanan her fener ışık verir, zincirdeki her fener bir öncekinden biraz daha fazla verir; yani iyi seçilmiş tek bir dokunuş yüz hızlı dokunuştan değerli olabilir. Işığı daha çok fenere, daha uzun parıltıya ve sen yokken de fener yakan fenercilere harca. Uzun zincirler göğe fener gönderir; gök dolunca şenlik yeni bir kasabaya taşınır. İndirme gerekmez.",
      howTo: [
        "Oyna'ya bas ve bir fenere dokun. Parıltısı yanındakileri, onlar da sonrakileri yakar: zincirin sayısı kasabanın üstünde görünür.",
        "Alttaki Fenerler sekmesinden kâğıt fener al. Her biri iplere diğerlerinin yanına gelir, böylece zincirler uzar. Direk fenerleri, köprü ışıkları, nehir fenerleri, uçurtma fenerler ve büyük fener ışık topladıkça açılır.",
        "Yanan bir fener birkaç saniye yanar, söner ve yeniden yakılabilir. Hâlâ yanan bir fener alevi geçirir ama bir şey kazandırmaz.",
        "Kasaba sekmesi bütün fenerleri güçlendirir: Uzun parıltı daha uzağa ulaşır, Parlak kâğıt tüm ışığı katlar, Yavaş yanış daha uzun yakar, Bayram davulu uzun zincirleri daha kazançlı yapar.",
        "Yardımcılar sekmesinden fenerci tutarsın. Birkaç saniyede bir fener yakarlar ve sen yokken sekiz saate kadar yarı hızda çalışırlar.",
        "40 ve daha uzun zincirler göğe fener gönderir ve dörtte bir fazla kazandırır. Gök dolunca Sonraki şenlik'e dokun ve yeni kasabayı seç.",
      ],
      tips: [
        "İki fener grubu birleşmiyorsa, bir seviye Uzun parıltı çoğu zaman onları tek büyük zincir yapar.",
        "Yeniden dokunmadan önce fenerlerin sönmesini bekle: yanan bir grup bir şey kazandırmaz.",
        "Erkenden bir fenerci tut: tek bir tanesi bile kasabayı kazandırmaya devam ettirir.",
        "Uçurtma fenerler üç kat uzağa ulaşır ve zinciri karşı kıyıya taşır.",
        "Takıldın mı? Hops'a dokun: Teach me en uzun zinciri başlatan feneri ya da en çabuk kendini ödeyen alımı gösterir.",
      ],
      faq: [
        ["Idle clicker oyunu nedir?", "Önce dokunarak başladığın, sonra kazandığını kendi kendine kazanmaya devam eden şeylere harcadığın bir oyun; sen yokken de ilerler. Lantern Night'ta para birimi ışıktır."],
        ["Zincirler nasıl çalışır?", "Her fenerin bir menzili vardır. Yanan bir fener menzilindeki her sönük feneri sırayla yakar ve her biri bir öncekinden biraz daha fazla kazandırır."],
        ["Şenlik taşınınca neler kalır?", "Biten her şenlik için kalıcı %50 ışık bonusu, fener defterin ve rekorların. Işık, fenerler ve geliştirmeler farklı düzenli yeni kasabada sıfırdan başlar."],
        ["Fener defteri nedir?", "20 ve daha uzun zincirler bazen bir fener deseni bulur. 30 desen vardır, her biri kalıcı olarak %3 ışık ekler."],
        ["Oyunu kapatınca devam eder mi?", "Evet, fenercilerin varsa: sekiz saate kadar (Uzun gece ile daha fazla) yarı hızda fener yakarlar."],
        ["Arkadaşıma karşı oynayabilir miyim?", "Evet. Arkadaşına meydan oku ikinize de üç dakikalığına aynı kasabayı verir; en çok ışığı toplayan kazanır."],
      ],
    },
    candycounter: {
      intro:
        "Candy Counter'ı ücretsiz oyna: bir şekerci dükkânında geçen bir idle clicker oyunu. Köşede küçük bir tezgâh ve boş bir tezgâh üstüyle başlarsın. Şeker çekmek için tezgâha dokun, kendi kendine şeker yapan şekerleme makinelerine harca ve tezgâhı şekerciye, şeker dükkânına, şekerleme evine ve sonunda bir şekerleme sarayına çevir. Her makinenin kendi tadı vardır ve yan yana duran makineler bir karışım yapar: çileğin yanında limon pembe limonata, çikolatanın yanında nane naneli çikolatadır. 21 karışımın hepsini bulmak için makineleri tezgâhta sürükle, siparişleri servis et, yoğun saati başlat ve kalıcı şeker yıldızlarıyla daha büyük bir şehirde dükkân aç. İndirme yok; sen yokken de makineler çalışmaya devam eder.",
      howTo: [
        "Oyna'ya bas ve tezgâha dokun: her dokunuş şeker çeker. Klavyede Boşluk ya da Enter da aynı işi görür.",
        "Alttaki Makineler sekmesini aç ve karamel kancasını al. Her saniye şeker yapar. Tekrar almak seviyesini artırır; her 25 seviyede ikiye katlanır.",
        "Dükkânın her aşamasında daha çok makineye yer vardır: tezgâhta iki, şekercide dört, şeker dükkânında beş, şekerleme evinde yedi.",
        "Yan yana duran makineler bir karışım yapar ve ikisi de daha çok üretir. Komşularını değiştirmek için bir makineyi sola ya da sağa sürükle. Tezgâhtaki etiketler her karışımı ve kaç kat artırdığını gösterir.",
        "İki tat ilk kez yan yana geldiğinde karışım tarif defterine girer: açtığın her dükkânda kalıcı +%4 şeker.",
        "Arada bir müşteri bir karışım ister. O iki tadı yan yana koy ve çubuk bitmeden Servis et'e dokun.",
        "Yoğun saat sen oynadıkça dolar. 30 saniye boyunca beş kat şeker için başlat. Şekerleme sarayında daha büyük bir şehirde dükkân açıp şeker yıldızı kazanabilirsin (her biri kalıcı +%50 şeker).",
      ],
      tips: [
        "En büyük makineni, onunla en iyi karışan iki tadın arasına koy: her makine iki yanındaki karışımları sayar.",
        "Portakallı çikolata ve naneli çikolata en güçlü karışımlardır. Vanilya neredeyse her şeyle iyi karışır.",
        "Yeni çiftleri erken dene. Tarif defterindeki her karışım, makineleri sonra ayırsan bile kalıcı +%4 şeker verir.",
        "Yoğun saati büyük bir alımın hemen sonrasına sakla; makineler o zaman en çok üretir.",
        "Siparişler iyi öder: biri gelince bir makineyi kaydır, servis et, istersen geri koy.",
        "Takıldın mı? Hops'a dokun: Teach me hangi makineyi nereye kaydıracağını, hangi siparişi vereceğini ya da parasını en hızlı çıkaracak alımı gösterir.",
      ],
      faq: [
        ["Idle clicker oyunu nedir?", "Dokunarak başladığın, sonra kazandığını kendi kendine kazanmaya devam eden şeylere harcadığın bir oyundur; sen yokken de ilerler. Candy Counter'da para şekerdir ve kurduğun şey bir şekerci dükkânıdır."],
        ["Karışımlar nasıl çalışır?", "Her makinenin bir tadı vardır. Tezgâhta yan yana duran iki makine bir karışım yapar ve ikisi de daha çok üretir: hafif bir karışımda ×1,25'ten portakallı ya da naneli çikolatada ×2'ye kadar. Ortadaki bir makine iki yanındaki karışımları sayar."],
        ["Kaç karışım var?", "21: yedi tadın (çilek, limon, portakal, yaban mersini, vanilya, çikolata ve nane) bütün ikilileri. Tarif defteri bulduklarını gösterir."],
        ["Yeni dükkân açınca neler kalır?", "Şeker yıldızları, tarif defteri ve dükkân geliştirmeleri. Şeker ve makineler sıfırdan başlar ve yeni dükkân daha hızlı büyür."],
        ["Oyunu kapatınca devam ediyor mu?", "Evet. Döndüğünde makinelerin sekiz saate kadar yarı hızda şeker yapmış olur (Şeker çuvallarıyla daha uzun)."],
        ["İlerlemem nereye kaydediliyor?", "Birkaç saniyede bir bu tarayıcıya, varsa GameLake hesabına da; böylece başka bir cihazdan devam edebilirsin."],
        ["Oyun herkes için aynı mı?", "Evet. Fiyatlar, siparişler ve yoğun saat sabit kurallara uyar; ne kadar ya da ne sıklıkla oynadığına göre hiçbir şey değişmez."],
      ],
    },
    starseed: {
      intro:
        "Starseed'i ücretsiz oyna: gerçek gibi görünen 3D bir yıldız sisteminde geçen bir idle clicker oyunu. Küçük bir kırmızı cüce olarak başlarsın. Herhangi bir yere dokun, yıldızın yıldız tozu çeksin; tozu kendi kendine toz çıkaran dünyalara harca ve yıldızının sarı yıldıza, beyaz yıldıza ve mavi deve büyüyüşünü izle. Dünyaların yörüngelerini birbirini katlayacak şekilde rezonansa sürükle, hizalandıklarında yıldıza dokunup ×10 patlama al, güçlendirici için kuyruklu yıldız yakala ve kalıcı yıldız tohumlarıyla daha büyük bir yıldıza başlamak için süpernova ol. Gezegenlerde Mars, Dünya, Satürn, Jüpiter ve Neptün'ün gerçek haritaları var. İndirme yok; sen yokken de dünyaların çalışmaya devam eder.",
      howTo: [
        "Oyna'ya bas ve sistemde herhangi bir yere dokun: her dokunuş yıldızına yıldız tozu çeker. Klavyede Boşluk ya da Enter da aynısını yapar.",
        "Alttaki çubukta Dünyalar sekmesini aç ve bir kayalık dünya al. Her saniye yıldız tozu çıkarır. Buz, halkalı, derin, okyanus dünyaları ve gaz devleri yıldız büyüdükçe açılır. Bir ay, etrafında döndüğü dünyayı ikiye katlar.",
        "Bir dünyayı yörüngesi boyunca içeri ya da dışarı sürükle. İki komşu yörünge 2 : 1 ya da 3 : 2 oranına kilitlenince yörünge altın rengine döner ve ürettiğin her şey katlanır. Rezonans paneli her çifti gösterir.",
        "Ayarlı dünyalar 90 saniyede bir hizalanır. Tam o anda yıldıza dokun, ×10 patlama gelsin (biraz erken ya da geç kalırsan ×3).",
        "Sistemi geçen kuyruklu yıldızlara dokun: her biri bir miktar yıldız tozu verir, bazen de güçlendirici düşürür.",
        "Yıldız sekmesi yıldızın kendisini geliştirir: daha büyük dokunuşlar, senin yerine dokunan bir korona, daha çok kuyruklu yıldız, daha güçlü rezonans ve daha uzun uzak kalma süresi.",
        "500B kütlede mavi devin süpernova olabilir. Yıldız tohumları kazanırsın (her biri kalıcı +%50 toz) ve daha hızlı, yeni bir sisteme başlarsın.",
      ],
      tips: [
        "Erken ayarla. 2 : 1'deki iki dünya bile her şeyi 1,5 kat güçlendirir ve eklediğin her çift yeniden katlar.",
        "Her çift 2 : 1 olamaz: sistemin yeri sınırlı. 2 : 1 ile 3 : 2'yi karıştırınca altı dünyanın hepsi ayarlı sığar.",
        "Sağ üstteki hizalanma saatine göz kulak ol ve parmağını hazır tut: kusursuz bir patlama 15 saniye boyunca her şeyi on katına çıkarır.",
        "Aylar yaptıkları işe göre ucuzdur. Bir dünya üretiminin büyük kısmı olunca hemen bir ay al.",
        "Güçlendiricileri iyi bir an için sakla: büyük bir alımdan hemen sonra Güneş patlaması, dünyaları yeniden dizerken Yörünge kilidi.",
        "500B'yi biraz geçene kadar beklemek daha çok tohum verir. Daha çok tohum, sonraki sistemi çok hızlandırır.",
        "Ne yapacağını bilemiyor musun? Hops'a dokun: sana yakalanacak kuyruklu yıldızı, sürüklenecek yörüngeyi ya da kendini en hızlı ödeyen alımı gösterir.",
      ],
      faq: [
        ["Idle clicker oyunu nedir?", "Dokunarak başladığın, sonra kazandığını kendi kendine kazanmaya devam eden şeylere harcadığın bir oyun; yani sen yokken de ilerler. Starseed'de para yıldız tozu, kurduğun şey de bir yıldız sistemi."],
        ["Yörünge rezonansı nedir?", "Gerçek sistemlerde komşu gezegenler çoğu zaman basit oranlarla döner; Neptün ile Plüton 3 : 2 gibi. Starseed'de yörüngeleri 2 : 1 ya da 3 : 2'ye kilitlenen iki dünya tüm yıldız tozunu katlar."],
        ["Süpernovadan sonra neler kalır?", "Yıldız tohumların, okyanus dünyalarının bulduğu yaşam, güçlendiricilerin ve yıldız geliştirmelerin. Dünyalar ve toz baştan başlar, yeni sistem daha hızlı büyür."],
        ["Oyunu kapatınca devam ediyor mu?", "Evet. Döndüğünde dünyaların sekiz saate kadar yarı hızla toz çıkarmış olur (Uzun gece ile daha uzun)."],
        ["Gezegenler gerçek mi?", "Dünya gerçek: NASA'nın Blue Marble ve Black Marble haritalarını kullanır ve senin yıldızınla aydınlanır. Diğer dünyalar GameLake için yapıldı; Mars, Satürn, Jüpiter, Neptün, buzlu bir cüce gezegen ve Ay'dan esinlenildi."],
        ["İlerlemem nerede kaydediliyor?", "Birkaç saniyede bir bu tarayıcıda, varsa GameLake hesabında da; böylece başka bir cihazdan devam edebilirsin."],
        ["Oyun herkes için aynı mı?", "Evet. Fiyatlar, kuyruklu yıldızlar ve hizalanmalar sabit kurallara uyar; ne kadar ya da ne sıklıkla oynadığına göre hiçbir şey değişmez."],
      ],
    },
    puddle: {
      intro:
        "Su Birikintisinden Denize'yi ücretsiz oyna: gerçekçi bir 3D vadide geçen idle tıklama oyunu. Küçük bir su birikintisine yağmur yağdırmak için buluta dokun, damlaları kendiliğinden yağan çisenti, dere, nehir ve şelalelere harca ve suyun gölet, göl, büyük göl ve sonunda deniz olmasını izle. Her damla vadide kalır, yani harcamak suyu küçültmez; su her büyüdüğünde kamera geri çekilir. İndirme yok, sen yokken de vadide yağmur yağar.",
      howTo: [
        "Oyna'ya bas ve buluta (ya da vadinin herhangi bir yerine) dokun. Her dokunuş damla yağdırır; klavyede Boşluk veya Enter da olur.",
        "Alttaki Yağmur sekmesinden kendiliğinden yağan yağmur al: önce çisenti ve çiy, su büyüdükçe dereler, kaynaklar, nehirler, şelaleler, buzul erimesi, musonlar ve gelgit.",
        "Bulutu da büyüt: her seviye dokunuşları güçlendirir.",
        "Vadi sekmesinden vadi süsleri al: taşlar, sazlar, iskele, ördekler, kayık ve daha fazlası. Her biri vadide görünür ve tüm yağmuru artırır.",
        "Fırtına düğmesi dolunca bas (ya da S) ve 30 saniye beş kat yağmur yağsın.",
        "Soldaki merdiven su birikintisi, gölet, göl, büyük göl ve denizi gösterir. + ve − düğmeleri, fare tekerleği veya iki parmakla yakınlaştır.",
      ],
      tips: [
        "Erken ve sık al: kendiliğinden yağan yağmur sen dokunmasan da suyu büyütür.",
        "Vadi süsleri her şeyi çarpar; çoğu zaman bir seviye daha yağmurdan iyidir.",
        "İlk dakikalarda bol bol dokun: başta yağmurun çoğu dokunuşlarından gelir.",
        "Fırtınayı çok yağmur aldıktan hemen sonra kullan: hepsini çarpar.",
        "Vadi defterini doldurmak için sık dokun: her bulgu tüm yağmura %3 ekler.",
        "Ne alacağını bilemiyor musun? Hops'a dokun: Bana öğret, kendini en çabuk çıkaran alımı gösterir.",
        "Sonra yine gel: sen yokken vadi sekiz saate kadar yarı hızla yağar.",
      ],
      faq: [
        ["İdle tıklama oyunu nedir?", "Önce dokunarak başladığın, sonra kazandığını kendi kendine kazandıran şeylere harcadığın bir oyun; sen yokken de ilerler. Burada para yağmur damlası, kurduğun şey bir göl."],
        ["Damla harcamak gölü küçültür mü?", "Hayır. Su, topladığın tüm damlalarla büyür; elindeki damlalar sadece neyi alabileceğini belirler."],
        ["Oyunu kapatınca devam eder mi?", "Evet. Döndüğünde vadi sekiz saate kadar yarı hızla yağmış olur."],
        ["Vadi defteri nedir?", "28 bulgudan oluşan bir koleksiyon: kuşlar, balıklar, bitkiler, hayvanlar ve ilginç eşyalar. Dokunurken ortaya çıkarlar ve her biri yağmuru %3 güçlendirir."],
      ],
    },
    maze: {
      intro:
        "Ücretsiz online labirent oyna: feneri gece çit labirentinde, bir köşedeki taş fenerden diğer köşedeki parlayan ay kapısına götür. Her labirentin tek bir çıkış yolu vardır. Kolay, Normal ya da Zor seç (sadece fenerinin aydınlattığı karanlık bir gece), günün labirentini dene ya da aynı labirentte bir arkadaşınla yarış.",
      howTo: [
        "Başlangıç kartında bir boyut seç ve Oyna'ya bas.",
        "Parmağını ya da fareni yollar boyunca sürükle. Fener parmağının altındaki yolu izler, asla çitin içinden geçmez. Klavyede bir ok tuşu seni bir sonraki dönemece kadar götürür.",
        "Karşı köşedeki ay kapısını bul. Süre ilk hamlende başlar, kapıda durur.",
        "Bazı çıkmaz sokaklarda ateş böcekleri bekler. Yarısını yakala, ikinci yıldızı al; hepsini yakala, üçüncüyü al.",
      ],
      tips: [
        "Yürümeden önce bak: bir yolu gözünle takip et ve kapıya varıp varmadığını gör.",
        "Çıkmaz sokağa girersen son ayrıma geri dön. Geri döndükçe ışıklı iz kısalır, böylece geldiğin yolu hep görürsün.",
        "Zor'da gece karanlıktır. Kısa adımlarla ilerle ve açıklıklar için fenerin ışığının kenarına bak.",
        "Takıldın mı? Öğret bana çıkışa giden sonraki adımları aydınlatır, ama o oyun sıralamaya girmez.",
      ],
      faq: [
        ["Her zaman bir çıkış var mı?", "Evet. Her labirent, iki nokta arasında tam bir yol olacak şekilde yapılır; yani başlangıçtan kapıya her zaman bir yol vardır."],
        ["Günün labirenti herkes için aynı mı?", "Evet. Herkes her gün aynı Normal labirenti alır ve tek deneme hakkı vardır. Süren günlük sıralamaya girer."],
        ["Ateş böcekleri ne işe yarar?", "İsteğe bağlıdır. Çıkmak bir yıldız, ateş böceklerinin yarısı ikinci, hepsi üçüncü yıldızı verir. Sıralamalar yalnızca süreni sayar."],
        ["Bir arkadaşıma karşı oynayabilir miyim?", "Evet. Bir arkadaşına online meydan oku: ikiniz aynı anda aynı labirenti alırsınız, ay kapısına ilk ulaşan kazanır."],
      ],
    },
    typing: {
      intro:
        "Klavye hız testini ücretsiz yap: kâğıttaki satırı olabildiğince hızlı ve doğru yaz, dakikadaki kelime hızını ve doğruluğunu gör. Tuş yerleri, sık kelimeler, kısa cümleler ya da uzun metinler arasından seç ve günlük testi dene: herkes için aynı beş cümle.",
      howTo: [
        "Başlangıç kartında bir çalışma türü seç ve Oyna'ya bas.",
        "Kâğıttaki satırı altındaki kutuya yaz. Süre ilk tuşla başlar.",
        "Doğru harfler yeşil, yanlışlar kırmızı olur. Hatayı geri tuşuyla düzeltebilirsin ama doğruluğuna sayılır.",
        "Bir satır bitince sıradaki gelir. Sonunda hızını, doğruluğunu, süreni ve en çok yanlış yaptığın harfleri görürsün.",
      ],
      tips: [
        "İşaret parmaklarını F ve J'ye koy; bu tuşlardaki küçük çıkıntılar bakmadan bulmanı sağlar.",
        "Klavyeye değil ekrana bak. Bilgisayarda kâğıdın altındaki klavye haritası sıradaki tuşu ve hangi parmağın basacağını gösterir.",
        "Neredeyse hiç hata yapmayana kadar yavaşla. Doğruluk, seni hızlandıran alışkanlıkları kurar.",
        "Yazarken klavyeye bakıyorsan Tuş yerleri ile başla.",
      ],
      faq: [
        ["İyi bir yazma hızı kaç?", "Dakikada 40 kelime ortalamadır. 60 ve üstü hızlıdır, birçok profesyonel 70 ile 90 arasına ulaşır."],
        ["Hız nasıl hesaplanıyor?", "Her doğru tuş sayılır ve 5 tuş bir kelime eder. Satırda bıraktığın hatalar hıza eklenmez."],
        ["Telefonda çalışır mı?", "Evet. Telefonun kendi klavyesi kutuya yazar. Klavye haritası yalnızca bilgisayarda görünür, Tuş yerleri gerçek bir klavyeyle anlamlıdır."],
        ["Bir arkadaşımla yarışabilir miyim?", "Evet. Arkadaşına çevrim içi meydan oku: ikiniz de aynı üç cümleyi yazarsınız, ilk bitiren kazanır."],
      ],
    },
    fruitmerge: {
      intro:
        "Karpuz Oyunu'nu ücretsiz oyna: kasaya meyve bırak; aynı iki meyve değince daha büyüğüne dönüşür, kirazdan karpuza kadar. Meyveleri olabildiğince uzun kırmızı çizginin altında tut.",
      howTo: [
        "Kasanın üstünde kaydır ve meyveyi bırakmak için dokun (ya da Boşluk'a bas).",
        "Aynı iki meyve değince bir üstteki meyveye dönüşür.",
        "Büyük meyveler daha çok puan getirir; en büyüğü karpuz.",
        "Meyveler kırmızı çizginin üstünde kalınca oyun biter.",
      ],
      tips: [
        "Büyük meyveleri dipte ve kenarlarda, küçükleri ortada tut.",
        "Bırakmadan önce sıradaki meyveye (sepette) bak.",
        "Küçük meyveleri ikizinin yanına bırak ki hemen birleşsinler.",
        "Öğret için Hops'a dokun: elindeki meyve için iyi bir yer gösterir.",
      ],
      faq: [
        ["Karpuz nasıl yapılır?", "İki kavunu birleştirerek. Her meyve ikiziyle bir sonrakine dönüşür: kiraz, çilek, üzüm, limon, portakal, elma, armut, şeftali, ananas, kavun ve karpuz."],
        ["Bu karpuz oyunu mu?", "Evet, ünlü meyve birleştirme oyunu gibi oynanır: bırak, birleştir ve karpuza ulaş."],
        ["Oyun ne zaman biter?", "Bir meyve iki saniye boyunca kırmızı çizginin üstünde kalınca."],
        ["Günlük oyun var mı?", "Evet. Günün kasası herkese aynı meyveleri aynı sırayla verir; günde bir hakkın var."],
        ["Suika ne demek?", "Suika Japoncada karpuz demektir; meyve birleştirme oyununun aslının adı bu yüzden Suika Game'dir. Karpuz Oyunu da aynı oynanır: karpuza ulaşana kadar birleştir."],
        ["Oyun kaybedeyim diye meyve mi seçiyor?", "Hayır. Meyveler kasana hiç bakmayan sabit, rastgele bir sırayla gelir; iyi bir oyun nereye bıraktığına bağlıdır."],
      ],
    },
    lingle: {
      intro: "Endless Lingle'ı ücretsiz oyna: beş harfli kelimeyi altı denemede bul, sonra bir sonrakini, sonra bir sonrakini; ta ki birini kaçırana dek. Erken bulursan kalan denemeler bir sonraki kelimeye geçer. Yapımcı: Bastiaan Burghardt.",
      howTo: [
        "Beş harfli gerçek bir kelime yaz ve Gir'e bas. Yeşil: harf doğru yerde. Sarı (noktalı): kelimede var, başka yerde. Gri: kelimede yok.",
        "Kelimeyi altı denemede bul, sonraki kelime hemen altında belirir. Tahta bulduğun bütün kelimeleri saklar.",
        "Deneme artarsa en fazla üçü sonraki kelimeye geçer. Kesik çizgili satırlar ve sayaçta +1, +2, +3 olarak görünür.",
        "Bulamadığın ilk kelimede oyun biter. Puanın arka arkaya kaç kelime bildiğindir.",
      ],
      tips: [
        "Üç dört denemede bulmak iki kez kazandırır: hem erken puan alırsın hem de zor bir kelime için deneme biriktirirsin.",
        "Beş farklı yaygın harfli bir kelimeyle başla, ikinci denemede beş yeni harf dene.",
        "Takıldın mı? «Öğret» bütün ipuçlarına uyan bir kelime gösterir; oyun alıştırma sayılır.",
      ],
      faq: [
        ["Endless Lingle ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna, indirme yok."],
        ["Endless Lingle'ı kim yaptı?", "Hollandalı bağımsız yapımcı Bastiaan Burghardt. Orijinali endlesslingle.com'da."],
        ["Bonus denemeler nasıl işler?", "Kelimeyi altıncı denemeden önce bulursan kullanmadıkların, en fazla üç tane, sonraki kelimeye geçer."],
      ],
    },
    wordguess: {
      intro:
        "Kelime Tahmin'i ücretsiz oyna: gizli 5 harfli kelimeyi 6 denemede bul, her tahminden sonra renkli ipuçları al. Her gün yeni bir günün kelimesi ve sınırsız pratik oyunu.",
      howTo: [
        "Ekrandaki klavyeyle (ya da bilgisayar klavyenle) 5 harfli gerçek bir kelime yaz ve Gir'e bas.",
        "Her kare renk değiştirir: yeşil harfin doğru yerde olduğunu, sarı (küçük bir noktayla) harfin kelimede olduğunu ama başka yerde durduğunu, gri ise harfin kelimede olmadığını gösterir.",
        "Bu ipuçlarını bir sonraki tahmininde kullan. Kelimeyi bulmak için 6 hakkın var.",
        "Türkçe harflerin hepsi ayrı sayılır: I ile İ, O ile Ö, U ile Ü, C ile Ç, S ile Ş ve G ile Ğ farklı harflerdir.",
        "Günün kelimesi herkes için aynıdır ve her gün değişir. Kolay, Orta ve Zor istediğin kadar oynayabileceğin pratik oyunlarıdır. Zor'da bulduğun bütün ipuçlarını yeniden kullanmalısın.",
      ],
      tips: [
        "Beş farklı ve sık kullanılan harften oluşan bir kelimeyle başla: MERAK, EKRAN ya da KALEM gibi.",
        "İkinci tahminde gri çıkan harfleri tekrar etme, yeni harfler dene.",
        "A, E ve İ çok sık geçer; bunları erken öğrenmeye çalış.",
        "Takıldın mı? Öğret düğmesine bas (Kolay ve Orta): Hops ne bildiğini anlatır ve bütün ipuçlarına uyan bir kelime önerir.",
      ],
      faq: [
        ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından ücretsiz oyna; indirme ve hesap gerekmez."],
        ["Günün kelimesi ne zaman değişir?", "Senin saatine göre gece yarısı. Türkçe oynayan herkes aynı kelimeyi alır; sonucunu Paylaş düğmesiyle arkadaşlarınla karşılaştırabilirsin."],
        ["Renkler ne anlama geliyor?", "Yeşil: doğru harf, doğru yer. Noktalı sarı: harf kelimede var ama başka yerde. Gri: harf kelimede yok."],
        ["I ile İ aynı harf mi?", "Hayır. Türkçede I ve İ ayrı harflerdir; klavyede ikisi de vardır. Bilgisayar klavyesinde i tuşu İ, ı tuşu I yazar."],
        ["Günde birden fazla kelime oynayabilir miyim?", "Evet. Günün kelimesi günde bir kez gelir, ama Kolay, Orta ve Zor'da istediğin zaman yeni bir alıştırma kelimesi açabilirsin."],
      ],
    },
    battleship: {
      intro:
        "Amiral Battı'yı Hops'a karşı ücretsiz online oyna: tahta gemilerini deniz haritasına sakla, sonra filolardan biri batana kadar sırayla ateş edin. Telefon için tasarlanmış klasik deniz savaşı tahmin oyunu. Amiral Battı'yı arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Sen ve Hops, 10×10'luk bir deniz haritasına beşer gemi saklarsınız; gemilerin uzunlukları 5, 4, 3, 3 ve 2. Gemiler asla birbirine değmez.",
        "Dizilişi beğenene kadar Gemileri karıştır'a dokun, ardından Savaşı başlat'a bas.",
        "Ateş etmek için Hops'un denizinde bir kareye dokun. Turuncu işaret isabet, beyaz halka ıska demektir.",
        "İsabet ettirirsen (ya da bir gemi batırırsan) bir atış daha yaparsın. Iskaladığında sıra Hops'a geçer ve o senin denizine ateş eder.",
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
        ["Bu, klasik gemi batırma oyunu mu?", "Evet. Birçok kişinin bildiği klasik deniz savaşı tahmin oyunu; sadece bir deniz haritasında, oyuncak teknelerle oynanıyor."],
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
        "Blok oyunu ücretsiz: renkli cam blokları 9×9'luk bir vitraya sürükle, satırları, sütunları ve 3×3 kutuları doldurup temizle, kombolarla yüksek puan topla. İndirme yok, telefona göre yapıldı ve her gün yeni bir günlük bulmaca var. Block Blast seviyorsan, satır doldurup temizlemenin aynı keyfini burada tarayıcında ücretsiz yaşarsın.",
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
        ["Oyun bilerek kötü parça mı veriyor?", "Hayır. Parçalar yalnızca tohumdan ve zorluk seviyesinin sabit karışımından gelir, herkes için aynıdır. Oyun seni zorlamak için nasıl oynadığına asla bakmaz; tahtayı yalnızca hiçbir parçanın sığmadığı bir tepsi vermemek için kontrol eder. Her şeyi becerin belirler."],
      ],
    },
    mahjong: {
      intro:
        "Taş eşleştirmeli klasik bulmaca Mahjong Solitaire'i GameLake'in Porselen ve Şakayık görünümüyle ücretsiz oyna: klasik karakter, daire ve bambu taşları, sakin bir çay evinde mavi beyaz porselen gibi boyanmış. İndirme yok; her tahta temizlenebilecek şekilde hazırlanıyor.",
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
        ["Hangi taşları eşleştirebilirim?", "Aynı taşları; örneğin iki daire 5'i. Dört çiçek kendi aralarında eşleşir, dört mevsim de öyle."],
        ["Bu Mahjong oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından indirmeden ve hesap açmadan ücretsiz mahjong oyna."],
        ["Günlük Mahjong var mı?", "Var. Günlük tahta o gün herkes için aynıdır ve kendine ait bir liderlik tablosu vardır."],
        ["Mahjong ile Mahjong Solitaire arasındaki fark nedir?", "Klasik Mahjong dört oyuncuyla, taş çekip atarak el kurmaya dayanır. Mahjong Solitaire aynı taşlarla tek kişilik bir bulmacadır: tahta boşalana kadar serbest taşları eşleştirirsin."],
        ["Mahjong nasıl oynanır?", "Serbest olan (üstünde taş olmayan ve bir yanı açık) iki aynı taşa dokun, ikisi de kaybolur. Her çiçek başka bir çiçekle, her mevsim başka bir mevsimle eşleşir. Kolay seviyede henüz alamayacağın taşlar soluk görünür."],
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
        ["Spider Solitaire nedir?", "İki deste ve on sütunla oynanan bir kart oyunu. Papazdan Asa diziler kurarsın; tek renkten tamamlanan her dizi masadan çıkar."],
        ["Günlük Spider Solitaire var mı?", "Evet. Günlük oyun iki renkle oynanır, o gün herkes için aynıdır ve kendi sıralaması vardır."],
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
        ["FreeCell nedir?", "Tek desteyle oynanan bir kart oyunu: 52 kartın hepsi sekiz sütuna açık dağıtılır, kartları park etmek için dört boş hücre vardır. Gizli kart ve deste olmadığından şans değil plan kazandırır."],
        ["Günlük FreeCell var mı?", "Evet. Günlük oyun o gün herkes için aynıdır ve kendi sıralaması vardır."],
      ],
    },
    minesweeper: {
      intro:
        "Klasik Mayın Tarlası, telefon için yeniden yapıldı: karelerin altına gizlenmiş mayınları kazmadan tahtayı temizle. Her tahta yalnızca mantıkla çözülür, yani asla tahmin etmen gerekmez.",
      howTo: [
        "Kazmak için herhangi bir kareye dokun. İlk dokunuş her zaman güvenlidir ve genellikle tarlanın büyük bir kısmını açar.",
        "Bir sayı, köşegenler dahil o kareye değen mayın sayısını gösterir.",
        "Bir karenin altında mayın olduğundan eminsen, bayrak dikmek için basılı tut (ya da Bayrak moduna geç).",
        "Tarlayı temizlemek için bütün güvenli kareleri aç. Bir mayın kazarsan oyun biter.",
        "Kolay (9×9, 10 mayın), Orta (14×10, 21) ya da Zor (18×12, 36) seç veya herkes için aynı olan Günlük tarlayı oyna.",
      ],
      tips: [
        "Açık kumun kenarlarından başla: yalnızca bir kapalı kareye değen bir 1, o karenin mayın olduğu anlamına gelir.",
        "Bir sayının bütün mayınları zaten işaretliyse, çevresindeki diğer bütün kareler güvenlidir.",
        "Kenarlardaki 1-2-1 ve 1-2-2-1 desenlerine bak; her zaman aynı şekilde çözülürler.",
        "Takıldın mı? Bana öğret'e dokun: Hops okunacak sayıları ve onların belirlediği kareleri yakar, nedenini anlatır; şans yoncası da oyun başına bir kez seni kurtarır.",
      ],
      faq: [
        ["Bu Mayın Tarlası ücretsiz mi?", "Evet. GameLake Mayın Tarlası telefonda, tablette ve bilgisayarda tarayıcıda ücretsizdir; indirme ve kayıt yok."],
        ["Hiç tahmin etmem gerekir mi?", "Hayır. Her tahta, ilk dokunuştan itibaren mantıkla çözülebilecek şekilde oluşturulur."],
        ["Telefonda nasıl bayrak koyarım?", "Bir kareye basılı tut ya da mod düğmesini Bayrak'a getirip dokun."],
        ["Günlük tarla nedir?", "Her gün bir tahta, herkes için aynı. Süren ve puanın bugünün sıralamasına girer; her gün çözersen serin uzar."],
        ["Mayın Tarlası'ndaki sayılar ne demek?", "Her sayı, o kareye değen mayın sayısını gösterir; çaprazlar dahil sekiz komşunun hepsi sayılır. Tek bir kapalı kareye değen 1, o karede mayın olduğunu söyler."],
        ["Mayın Tarlası nasıl oynanır?", "Kazmak için bir kareye dokun; ilk dokunuş hep güvenlidir. Sayılardan mayınların yerini çıkar, onları bayrakla işaretle ve kazanmak için tüm güvenli kareleri aç."],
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
        ["Sudoku nasıl oynanır?", "9×9'luk tabloyu her satırda, her sütunda ve her 3×3 kutuda 1'den 9'a kadar sayılar birer kez olacak şekilde doldur. En dolu satır ve kutulardan başla: orada seçenek az."],
        ["Sudoku nasıl çözülür?", "Önce her sayıyı kutular boyunca tara ve tek bir yere sığanları yerleştir. Zor bulmacalarda notları aç: bir satırda iki kare yalnızca aynı iki sayıyı alabiliyorsa, o sayıları satırın geri kalanından sil."],
      ],
    },
    wordsearch: {
      intro:
        "Sekiz dilde temalı bulmacalarla ücretsiz Kelime Avı. Harf tablosuna gizlenmiş bütün kelimeleri bul; rahat 8×8'lik tahtalardan kelimelerin her yöne uzandığı zorlu 12×12'lik tablolara kadar.",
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
    memory: {
      intro:
        "Hafıza oyununu ücretsiz oyna: her seferinde iki kart çevir ve bütün eşleri bul. Çarşı hazineleriyle 6 ila 18 çiftlik (Kozmik Kartpostallar ve Ada Kâşifi kartları seviye atladıkça açılır) bir tahta seç, tek başına rekorunu geç, Hops'a Kolay, Orta ya da Zor seviyede meydan oku, arkadaşlarınla aynı cihazda ya da çevrimiçi oyna ve herkes için aynı olan günlük tahtayı dene.",
      howTo: [
        "Bütün kartlar kapalı başlar. Bir kartı çevirmek için ona dokun, sonra ikinci bir karta dokun.",
        "İki resim aynıysa çift senindir ve yeniden oynarsın. Aynı değilse iki kart geri kapanır: yerlerini aklında tut!",
        "Tek kişilik oyunda tahtayı olabildiğince az turda bitir. Daha az tur daha çok yıldız getirir ve her tahta boyu için en iyi skorun saklanır.",
        "Hops'a ya da arkadaşlarına karşı sırayla oynanır. Son çift bulunduğunda en çok çifti olan kazanır.",
        "Günlük tahtada o gün herkes aynı 12 çifti oynar, böylece tur sayını arkadaşlarınla karşılaştırabilirsin.",
      ],
      tips: [
        "Bir köşeden başla ve tahtayı sırayla tara: yan yana yerler rastgele dağılmış kartlardan daha kolay hatırlanır.",
        "Çıkan resimlerin adını içinden söyle (balıkçıl sol üstte, ördek ortada); böylece daha iyi aklında kalır.",
        "İlk kartının eşi henüz çıkmadıysa kimsenin görmediği bir kartı çevir: her durumda yeni bir şey öğrenirsin.",
        "Hops'un turlarını da izle: çevirdiği her kart senin için bedava bilgidir.",
        "Takıldın mı? Öğret'e dokun; Hops daha önce gördüğün bir çifti gösterir ya da hangi kartı denemen gerektiğini söyler.",
      ],
      faq: [
        ["Hafıza oyunu nasıl oynanır?", "Bütün kartlar kapalı dizilir. Her turda iki kart çevrilir. Eşleşirse çift senin olur ve yeniden oynarsın; eşleşmezse kartlar geri kapanır. Bütün çiftler bulununca en çok çifti olan kazanır."],
        ["Hafıza oyununda kaç kart vardır?", "Burada sen seçersin: 12 kart (6 çift), 16 (8 çift), 20 (10 çift), 24 (12 çift) ya da 36 kart (18 çift). Küçük tahtalar küçük çocuklar için idealdir; 36 kart gerçek bir hafıza antrenmanıdır."],
        ["Hafıza oyunu çocuklar için faydalı mı?", "Evet. Çift bulmak kısa süreli belleği, dikkati ve odaklanmayı geliştirir; resimler okuma bilmeyi gerektirmez. 6 çiftle başla, kolaylaştıkça büyüt."],
        ["Hafıza oyununda en iyi strateji nedir?", "Bildiğin bir çift yoksa yeni kartlar çevir, daha önce gördüğün çiftleri önce al. Rakiplerinin çevirdiği kartları da aklında tut."],
        ["Hafıza oyununu arkadaşlarla oynayabilir miyim?", "Evet. Aynı cihazda sırayla 2 ila 4 kişi için Arkadaşlar'ı, her yerden bağlantı ya da kodla veya hızlı eşleşmeyle oynamak için Çevrimiçi'yi seç."],
      ],
    },
    drawtogether: {
      intro:
        "Birlikte Çiz'i ücretsiz oyna: iki kişi, her biri kendi telefonunda ya da bilgisayarında aynı resmi aynı anda çizer ve birbirinin çizgilerini canlı olarak görür. Çizim ne kadar ayrıntılı olursa olsun akıcı kalan basit ve hızlı araçlar (kalem, yarı saydam keçeli kalem, pastel boya, gökkuşağı, damgalar ve doldurma) ve üyelik gerektirmeyen ücretsiz bir davet bağlantısı. Bu cihazda tek başına da çizip resmi kaydedebilirsin.",
      howTo: [
        "Çevrimiçi'yi seç, bir masa aç ve bağlantıyı partnerine gönder. Açtığında ikiniz aynı tuvalde olursunuz.",
        "Tuvalin altından bir araç seç: Kalem, Keçeli kalem, Pastel boya, Gökkuşağı, Damgalar, Silgi ya da Doldur. Sonra bir renge dokun ya da kendi rengini karıştırmak için sonuncusuna.",
        "Parmağınla, fareyle ya da kalemle boya. Partnerinin çizgileri o çizerken görünür, fırçasının yanında adı yazar.",
        "Geri al yalnızca senin çizgilerini geri alır. Menü düğmesinden kâğıdı değiştirebilir ya da yeni bir tuvale başlayabilirsin (çevrimiçi ikiniz de evet demelisiniz).",
        "Bitmiş resmi cihazında saklamak için Kaydet'e dokun. Hiçbir şey yüklenmez.",
      ],
      tips: [
        "Önce büyük alanları yarı saydam Keçeli kalemle boya, sonra kenar çizgilerini Kalemle üstüne çiz.",
        "Kalemle kapalı bir şekil çiz ve tek dokunuşla doldur. Damgalar bir çizgi boyunca kalp, yıldız ya da çiçek serper.",
        "Küçük ayrıntılar için iki parmakla yakınlaştır, resmin tamamını yeniden görmek için yüzdeye dokun.",
        "Fikir mi yok? Fikir mi lazım?'a dokun, Hops birlikte boyayacak bir şey önersin.",
        "İşi bölüşün: biri arka planı, öteki öndeki şeyi boyasın. Konuşmadan konuşmanın eğlenceli bir yolu.",
      ],
      faq: [
        ["İki kişi çevrimiçi aynı tuvale çizebilir mi?", "Evet. **Çevrimiçi**'yi seç, bir masa aç ve bağlantıyı gönder. Her biriniz kendi cihazında boyar ve birbirinizin fırça darbelerini çizilirken görürsünüz; hesap ya da uygulama gerekmez."],
        ["Birlikte Çiz ücretsiz mi?", "Evet, telefon, tablet ve bilgisayarda tarayıcıda ücretsizdir. Satın alma yok, kurulacak bir şey yok."],
        ["Partnerim çizgilerimi geri alabilir mi?", "Hayır. Geri al yalnızca kendi çizgilerini geri alır, diğer kişininkileri asla. Kâğıtta olduğu gibi ikiniz de silgiyi resmin her yerinde kullanabilirsiniz."],
        ["Çizimimizi nasıl kaydederim?", "**Kaydet**'e dokun. Resim, seçtiğin kâğıtla senin cihazında oluşturulur ve oradan kaydedilir ya da paylaşılır. Hiçbir yere yüklenmez."],
        ["Partnerim çıkarsa ne olur?", "Resim kalır. Tek başına boyamaya devam edebilir ya da yeniden davet edebilirsin; yeni masa aynı resimle başlar."],
      ],
    },
    lovetester: {
      intro:
        "Love Tester'ı ücretsiz oynayın: iki kişilik retro bir atari aşk makinesi. İsimlerinizden tahmin yürütmek yerine gerçek bir şeyi ölçer: aynı ritimde dokunabiliyor musunuz? Her birinizin bir düğmesi var; dokunuşlarınız ne kadar yakınsa ölçer o kadar ısınır, Buz gibi'den Ruh eşi'ne kadar. Tek telefonda ya da klavyede, ya da iki telefonda bağlantıyla oynayın.",
      howTo: [
        "İsimlerinizi yazın, bir ritim seçin (Ağır dans, Pop aşkı ya da Hızlı buluşma) ve Makineyi çalıştır'a basın.",
        "Geri sayımdan sonra halkalar kalbe doğru uçar. Halka kalbe ulaşınca düğmene dokun. Klavyede sol düğme A, sağ düğme L.",
        "Her vuruş, iki dokunuşun birbirine ve ritme ne kadar yakın olduğunu puanlar. Birlikte dokunuşlar ölçeri en hızlı doldurur.",
        "30 saniye sonra makine kararını verir: aşk seviyeniz, ne sıklıkla uyumlu olduğunuz, en iyi seriniz ve kimin erken ya da geç dokunduğu.",
      ],
      tips: [
        "Birbirinizin parmağına değil, aynı halkaya bakın.",
        "Ağır dans ile başlayın, ritmi bulunca daha hızlısını deneyin.",
        "Vuruşu birlikte sesli sayın. Sandığınızdan iyi işe yarar.",
      ],
      faq: [
        ["Love Tester nasıl çalışır?", "İsimleri değil zamanlamayı ölçer. Her vuruşta ikiniz de dokunursunuz; dokunuşlar birbirine ve ritme ne kadar yakınsa aşk puanı o kadar yüksek olur."],
        ["İki telefonda oynayabilir miyiz?", "Evet. Çevrimiçi'yi seçin ve partnerinize bağlantıyı gönderin. İkiniz de Hazır'a basınca makine sizi aynı anda saydırır."],
        ["Aşk Testi'nde nasıl %100 alınır?", "Bütün tur boyunca partnerinle aynı anda, tam ritimde dokun. Dokunuşlarınız birbirine ne kadar yakın düşerse ölçer o kadar ısınır; sonuna kadar uyumlu kalırsanız makine Ruh eşi der."],
      ],
    },
    escaperoom: {
      intro:
        "İki kişilik online kaçış odasını tarayıcında ücretsiz oyna: Saatçinin Evi. Sen çalışma odasında, arkadaşın yan taraftaki atölyede kilitli ve her oda diğerinin kilitlerinin ipuçlarını tutuyor. Saatlerini ona oku, o da kavanozlarını sana okusun, kapakçıktan bir dişli ve bir anahtar geçirin, çıkmak için kapı kollarını birlikte çevirin. Yaklaşık 20 dakika, indirme yok, her oda gerçek 3D. Çözülecek dört vaka var: Saatçinin Evi, Gece Treni (bir gece treninin iki kompartımanı), Süit 214 (1920'lerden büyük bir otelin iki süiti) ve zor olanı, Gece Galerisi: kapanıştan sonra bir müze, üç oda ve on dört kilit.",
      howTo: [
        "Bir vaka seç, Bir arkadaşla oyna'ya bas ve davet linkini gönder. Her birinize iki odadan biri düşer.",
        "Odanın her yanına bakmak için sürükle, dikkatini çeken her şeye dokunup yakından bak. Kilitler yakın çekimlerde açılır.",
        "Senin ipuçların onun kilitlerini, onunkiler seninkileri açar; konuşun: konuşma borusuna yazın, hızlı mesaj gönderin ya da birbirinizi arayın.",
        "Ortak duvardaki kapakçıktan eşya geçirin. İki kapı da açılınca kaçmak için kolları aynı anda çevirin.",
      ],
      tips: [
        "Gördüğünü tam anlat: boyutlar, renkler, semboller ve sıralama önemli.",
        "Takıldınız mı? Her kilidin dürtmeden cevaba kadar üç ipucu var. Her üç ipucu bir yıldız götürür.",
        "Bir bilgisayar ve bir telefonla ya da aynı kanepede iki telefonla oynayın: herkesin kendi ekranı olmalı.",
      ],
      faq: [
        ["İki kişilik online kaçış odası nasıl oynanır?", "Her oyuncu kendi odasını kendi cihazında açar. Bir odanın kilitlerinin ipuçları diğer odadadır; gördüklerinizi birbirinize anlatır, iki kapı da açılana kadar kapakçıktan eşya geçirirsiniz."],
        ["Bu online kaçış odası ücretsiz mi?", "Evet. Ücretsiz, telefon ve bilgisayarda tarayıcıda çalışır, indirme ya da hesap gerekmez."],
        ["Kaçış odasını tek başıma oynayabilir miyim?", "Evet. Herhangi bir dosyada Tek başına oyna'ya bas, iki odayı da sen oynarsın: geçmek için üstteki oda düğmesine dokun; kapaktan geçirdiğin eşyalar doğrudan öbür odana gider. İkinizi de isteyen bir kilit, bir kapıdan öbürüne gitmen için 15 saniye verir. Tek başına kaçışlar, çiftlerinkiyle aynı sıralamada sayılır."],
        ["Ne kadar sürer?", "Çoğu ikili Saatçinin Evi'nden 15-30 dakikada kaçar. Üç yıldız için 18 dakikanın altında ve az ipucuyla bitirin."],
        ["Kaç vaka var?", "Dört: Saatçinin Evi, Gece Treni, Süit 214 ve Gece Galerisi. Her birinin kendi odaları, kendi bulmacaları ve eşya geçirmenin kendi yolu var: bir kapak, kapının altındaki aralık, bir yemek asansörü ya da kayıp eşya yuvası."],
        ["Gece Galerisi neden zor?", "Her ipucu iki oda arasında bölünmüştür, yani kimse bir kilidi tek başına açamaz. Arka arkaya üç yanlış kod o kilidi 20 saniye kilitler, ipuçları üç dakika sonra açılır ve her biri sürenize iki dakika ekler. Sonunda kasa odasında buluşur ve iki kolu iki saniye içinde çekersiniz."],
      ],
    },
    twotruths: {
      intro:
        "İki Doğru Bir Yalan'ı online ve ücretsiz oyna: çiftler, arkadaşlar ve partiler için klasik tanışma oyunu. Kendin hakkında üç şey yaz, ikisi doğru biri yalan; diğerleri yalanı yakalamaya çalışsın. Fikir mi lazım? Arkadaşlar'dan Parti'ye beş paketten cümle başlangıçları için Bana fikir ver'e dokun. Tek telefonu dolaştırın ya da davet linkiyle herkes kendi telefonunda oynasın.",
      howTo: [
        "Oyuncuların adlarını ekle (2–8), bir paket ve kişi başı tur sayısını seç, sonra Dosyayı aç'a dokun.",
        "Anlatan kendisi hakkında üç cümle yazar, yalan olanı işaretler ve onaylar. Diğerleri bakmaz.",
        "Telefonu ver: her tahminci yalan olduğunu düşündüğü cümleyi seçer. Önce anlatana bir soru sorabilirsin.",
        "Yalan açılır: yakalayan her oyuncuya 10 puan, kandırılan her oyuncu için anlatana 10 puan. Sonra anlatan doğrulardan birinin hikâyesini anlatır.",
      ],
      tips: [
        "En iyi yalanlar sıkıcıdır: küçük, inandırıcı bir ayrıntı çılgın bir hikâyeden iyidir.",
        "Bir doğruyu o kadar olmayacak gibi söyle ki yalan sanılsın.",
        "Online herkes aynı anda yazar, bu yüzden sekiz kişiyle bile tur hızlı geçer.",
      ],
      faq: [
        ["İki Doğru Bir Yalan nasıl oynanır?", "Her oyuncu kendisi hakkında üç cümle söyler: ikisi doğru, biri yalan. Diğerleri hangisinin yalan olduğunu tahmin eder. Yakalamak tahmin edene, kandırmak anlatana puan kazandırır."],
        ["İki doğru bir yalan için iyi fikirler neler?", "Küçük ve somut bilgiler en iyisi: ilk işin, nefret ettiğin bir yemek, gittiğin bir yer. Oyunda çocukluk, seyahat, ilişkiniz ve daha fazlası için Bana fikir ver'e dokun."],
        ["İki Doğru Bir Yalan online oynanır mı?", "Evet. Çevrimiçi'yi seç, arkadaşlarını ya da sevgilini linkle davet et; herkes kendi telefonunda oynar. Ücretsizdir, indirme gerekmez."],
      ],
    },
    minddial: {
      intro:
        "Mind Dial'ı ücretsiz oynayın: 2 ila 8 oyunculu bir ipucu oyunu. Her kart, Soğuk ve Sıcak gibi iki zıt arasında bir ölçek. Bir oyuncu hedefin nerede olduğunu gizlice görür ve ipucu verir; diğerleri ibreyi çevirip hedefi bulmaya çalışır. Puan takımındır, bu yüzden çiftler, arkadaşlar ve aile için ideal. Tek telefonu dolaştırın ya da davet bağlantısıyla ayrı telefonlarda oynayın.",
      howTo: [
        "Oyuncu isimlerini ekleyin (2 ila 8), 6 ya da 10 kart seçin ve Başla'ya basın.",
        "İpucu veren telefonu alır, gizli hedefe bakar ve ölçekte o noktaya uyan bir ipucu düşünür. Sesli söyler ya da yazar.",
        "Telefonu verin: diğerleri ipucunu okur, ibreyi hedefin olduğunu düşündükleri yere sürükler ve onaylar.",
        "Hedef görünür: tam isabet 4, yakın 3, civarı 2 puan. İpucu veren her kartta değişir. Sonunda takımın puanları toplanır.",
      ],
      tips: [
        "İyi bir ipucu arada bir yerdedir: Soğuk ile Sıcak arasında \"çorba\", \"dondurma\"dan daha sıcağı gösterir.",
        "Onaylamadan önce tartışın. İbre üzerine konuşmak eğlencenin yarısı.",
        "Ayrı telefonlarda herkes kendi ibresini ayarlar, takım ortalamayı alır.",
      ],
      faq: [
        ["Mind Dial nasıl oynanır?", "Bir oyuncu iki zıt arasındaki ölçekte gizli bir nokta görür ve ipucu verir. Diğerleri ibreyi orada olduğunu düşündükleri yere çevirir. Ne kadar yakınsa takım o kadar çok puan alır."],
        ["Kaç kişi oynayabilir?", "2 ila 8 kişi; tek telefonda ya da herkes kendi telefonunda davet bağlantısıyla."],
        ["Ücretsiz mi?", "Evet, ücretsiz ve tarayıcıda; indirme ya da hesap yok."],
      ],
    },
    mash: {
      intro:
        "MASH'i çevrimiçi ücretsiz oynayın: okul yıllarının klasik kağıt fal oyunu, bir defter sayfasında. MASH dört evdir: Malikâne, Daire, Kulübe ve Ev (İngilizce baş harfleri). Balayı, meslek, evcil hayvan, araç ve hayal buluşma için dörder seçenek yazın (ya da fikirlerimizi bırakın), sarmalı çizin, MASH sayarak geleceğinizi bulsun. Çift misiniz? Birbirinizin seçeneklerini yazın, kahkahalar garanti.",
      howTo: [
        "Kimin geleceği olduğunu yaz, her satıra dört seçenek doldur ya da yeni fikirler için zara dokun.",
        "Sarmalı çiz'e bas, istediğin an Dur'a dokun. Halka sayısı sihirli sayın.",
        "MASH tüm seçenekleri sayar, denk geldiğini çizer; tek seçeneği kalan satırları atlar.",
        "Her satırda bir seçenek kalınca geleceğin hazır. Paylaş, tekrar döndür ya da partnerininkini yap.",
      ],
      tips: [
        "Hayal seçenekleri saçma olanlarla karıştır: en komik gelecekler paylaşmaya en değer olanlardır.",
        "Çiftler için: partnerinin seçeneklerini gizlice yaz, sarmalı o çizsin.",
      ],
      faq: [
        ["MASH ne demek?", "İngilizce Mansion, Apartment, Shack ve House kelimelerinin baş harfleri: yaşayabileceğin dört yer. Diğer satırları sen seçersin."],
        ["Sayma nasıl işliyor?", "Sihirli sayın kalan tüm seçenekleri sayar ve denk geldiğini çizer; her satırda bir seçenek kalana kadar."],
        ["MASH oyunu nedir?", "Okul yıllarından bir kağıt falı oyunu: ev, iş, evcil hayvan gibi listelere seçenekler yazarsın, sihirli sayı için bir spiral çizersin ve sayarak tek bir geleceğe varırsın. Sadece eğlence için."],
        ["MASH kağıtta nasıl oynanır?", "En üste MASH yaz, her listeye dört seçenek ekle ve biri dur diyene kadar spiral çiz; halkalarını say. Bu sayıyla seçenekleri say, denk geleni çiz; her listede bir tane kalana kadar devam et."],
      ],
    },
    fortune: {
      intro:
        "Kağıt falını ücretsiz oyna: okuldaki klasik katlama kağıt fal, iki kişi için. Biriniz kağıdı oynatır, öbürü bir renk ve iki sayı seçer; son kapak falı gösterir. Dört paket (Aşk, Geleceğimiz, İkimize cesaret ve Buluşma fikirleri) ya da kendi sekiz falını yazıp bağlantıyı partnerine gönder.",
      howTo: [
        "Bir paket seç. Partnerin dört renkten birini seçsin.",
        "Fal, rengin her harfi için bir kez açılır; bir yana, bir yukarı. Partnerin görünen sayılardan birini seçer.",
        "O kadar kez açılır. Partnerin son bir sayı seçer ve o kapak kalkıp falı gösterir.",
        "Aynı falla yeniden sor ya da sekiz yeni falla yenisini katla.",
      ],
      tips: [
        "Sırayla oynayın: biri kağıdı oynatsın, öbürü seçsin, sonra değişin.",
        "İkimize cesaret ve Buluşma fikirleri gerçekten yapmak için: bu akşam birini deneyin.",
        "Kendin yap: sekiz tatlı cümle yaz ve bağlantıyı gönder, partnerin senin katladığın falı açsın.",
      ],
      faq: [
        ["Kağıt falı nasıl oynanır?", "Bir renk seçersin, her harfte bir açılır; bir sayı seçersin, o kadar açılır; sonra son bir sayı seçip kapağını kaldırır ve falı okursun."],
        ["Kendi fallarımı yazabilir miyim?", "Evet. Kendin yap'ı seç, sekiz fal yaz ve onlarla oyna ya da bağlantıyı partnerine gönder."],
        ["Ücretsiz mi?", "Evet. Telefonda ya da bilgisayarda tarayıcıda ücretsiz, indirme yok."],
        ["Kağıt falı nasıl yapılır?", "Kare bir kağıdın dört köşesini ortaya katla, ters çevir ve köşeleri yine ortaya katla. İki yönde ikiye katla, parmaklarını dört cebe geçir. Dışa renkler, içe sayılar, her kapağın altına bir mesaj yaz."],
        ["Kağıt falına ne yazılır?", "Dıştaki dört yüze renkler, içteki yüzlere sekiz sayı, kapakların altına sekiz mesaj: soru, cesaret görevi ya da plan. Burada bir paket seçebilir ya da kendi sekiz mesajını yazabilirsin."],
      ],
    },
    coupleshow: {
      intro:
        "Çift Şov'u ücretsiz oyna: tek telefonda oynanan, klasik yeni evliler yarışmalarının havasında iki kişilik retro bir TV yarışması. Her soruda, soru hakkında olan kişi kendi cevabını gizlice seçer, telefonu verir ve partneri tahmin eder. Tutarsa puan: 1. turda 10, 2. turda 20, finalde 30. Üç tur, on iki soru, iki kürsü ve kocaman kırmızı bir buton.",
      howTo: [
        "İsimlerinizi yazıp Şov başlasın'a basın.",
        "Kart sorunun kim hakkında olduğunu söyler. O kişi cevabını seçerken diğeri bakmaz.",
        "Telefonu verin. Partner tahmin eder; tutarsa turun puanını alır.",
        "Sonraki soru için butona basın. Üç turun sonunda final kaç kez tuttuğunu gösterir.",
      ],
      tips: [
        "Çok düşünmeyin: partnerinizle ilgili ilk sezginiz genelde doğrudur.",
        "Her ıskayı konuşun. En güzeli sürprizler.",
        "3. tur ikinizle ilgili ve üç kat değerli, yani her şey değişebilir.",
      ],
      faq: [
        ["Evde çift yarışması nasıl oynanır?", "Biri kendisiyle ilgili bir soruyu gizlice cevaplar, diğeri tahmin eder; tutarsa puan alır. Çift Şov soruları, sırayı ve puanları tek telefonda halleder."],
        ["İkimiz de puan alıyor muyuz?", "Evet. Doğru tahmin eden puanı alır, yani ikiniz de toplarsınız."],
        ["Ücretsiz mi?", "Evet. Tarayıcıda ücretsiz, indirme ya da üyelik yok."],
        ["Kaç soru var?", "Her şov, daha büyük bir havuzdan seçilen dört soruluk üç turdan oluşur; bir sonraki şov başka şeyler sorar."],
      ],
    },
    duet: {
      intro:
        "Düet Ritmi, tarayıcıda oynanan ücretsiz, iki kişilik bir ritim oyunu. Biriniz keytarla melodiyi, diğeriniz davulu çalar; notalar müziğin temposunda iki şeritten aşağı iner. Altın düet notaları iki şeritten aynı anda gelir: birlikte vurun, Uyum dolsun ve çift puanlı Düet modu açılsın. Valsten diskoya 24 özgün şarkı, üç zorluk ve bir kaplumbağa grubu. Tek klavyede, her birinize üç tuş düşen tek telefonda ya da davet bağlantısıyla iki telefonda çevrimiçi oynayın.",
      howTo: [
        "1. oyuncu (pembe, melodi) A, S ve D ile çalar. 2. oyuncu (mavi, davul) J, K ve L ya da ok tuşlarıyla çalar. Telefonda her birinizin altta üç tuşu olur.",
        "Nota şeridin altındaki çizgiye geldiği anda o şeridin tuşuna bas. Mükemmel, Harika ve İyi puan verir; kaçan nota Iska sayılır.",
        "Altın notalar iki şeritten aynı anda iner. Birlikte vurursanız Uyum yükselir; mükemmel vuruşlar da doldurur, ıskalar boşaltır.",
        "Uyum dolunca Düet modu başlar: sekiz vuruş boyunca her puan iki kat sayılır. Şarkıyı bitirin, S ile D arası not alın; her şarkı bir sonrakini açar.",
      ],
      tips: [
        "Sadece bakmayın, dinleyin de: melodi notaları ezgiyi, davul notaları bas davulu, trampeti ve hi-hat'i izler.",
        "Altın notalardan önce birlikte sayın, gerekirse yüksek sesle. Onları birlikte vurmak uzun bir tek kişilik kombodan çok daha değerli.",
        "Kolay ile başlayın: daha az nota var, hi-hat yok ve notalar daha yavaş iner.",
      ],
      faq: [
        ["İki telefonda oynayabilir miyiz?", "Evet. Çevrimiçi'yi seç, bir masa aç ve bağlantıyı arkadaşına gönder: her biriniz kendi telefonunda kendi partisini çalar, şarkı ikisinde aynı anda başlar."],
        ["Tek başıma oynayabilir miyim?", "Hayır, Düet Ritmi iki kişi için: biri melodiyi, diğeri davulu çalar. Çevrimiçi modda yanınızda olmayan biriyle oynayabilirsiniz."],
        ["S nasıl alınır?", "Notaların yaklaşık %94'ünü birlikte vurun. Mükemmel vuruşlar daha çok sayılır, Uyum'u dolu tutmak puanı ikiye katlar."],
      ],
    },
    armory: {
      intro:
        "Armory Range'i ücretsiz oyna: bir cephanelik kurup atış alanını düşmanlardan temizlediğin birinci şahıs silah oyunu. Silah satın al, bir silahı ikizinin üstüne bırakarak yükselt ve küçük bir tabancadan dürbünlü tüfeklere, şeritli makineliye ve minigun'a çık: üç seride 16 model, sonra sonsuz yıldızlar. Alanda nişangâhın bir hedefin üstündeyken silah kendiliğinden ateş eder; yani beceri nereye nişan aldığında ve ne zaman şarjör değiştirdiğinde. Kafadan vuruşlar iki kat kazandırır, seriler paranı katlar ve ikmal kutusu birkaç dakikada bir bedava silah verir. İndirme yok, bilgisayarda ve telefonda oynanır.",
      howTo: [
        "Sıradaki görevi başlatmak için Oyna'ya bas. Düşmanlar kapılardan girer ve sandıklarla varillerin arkasına siper alır.",
        "Fareyle ya da telefonda parmağını sürükleyerek nişan al. Nişangâh birinin üstündeyken silah kendiliğinden ateş eder; tıklamak ya da düğmeyi basılı tutmak da ateş eder.",
        "Her düşmanın halkası sana ateş etmeden önce dolar. Önce halkası dolmak üzere olanı indir ve can çubuğunun sıfıra düşmesine izin verme.",
        "Şarjör değiştirmek için R'ye (telefonda Şarjör'e) bas. Çubuk altın işaretteyken tekrar basarsan kusursuz değişim olur: şarjör anında dolar ve bitene kadar daha çok hasar verir.",
        "Silah almak için Cephanelik'i aç (üstteki düğme ya da E). Bir silahı ikizinin üstüne bırakıp bir üst seviyeye çıkar, eline almak için bir silaha dokun. Raftaki her silah da para kazandırır.",
        "Mühimmat sekmesinde ağır mermi, uzatılmış şarjör, hızlı eller ve oyuk uçlu mermi satılır. Görevleri bitirerek para ve en fazla üç yıldız kazan, geçtiğin görevleri yeniden oyna.",
      ],
      tips: [
        "Kafaya nişan al: kafadan vuruş iki kat hasar verir, kafadan indirmek iki kat para getirir.",
        "Seriyi sürdür: hasar almadan yapılan her üç indirme para çarpanını artırır, en fazla ×2,5.",
        "Yeniden almadan önce bir çifti birleştir: aldığın her silahla fiyatlar artar, birleştirmek ise bedava.",
        "İkmal kutusu sallanınca hemen aç: bedava bir silah verir, bazen bir seviye üstünü.",
        "Kalkanlar gövde atışlarını durdurur: kafanın görünmesini bekle ya da keskin nişancı tüfeği kullan.",
        "Keskin nişancı tüfeğiyle öldüren bir kafa atışı görüntüyü yakınlaştırır, tek atışlık olanı ise zamanı bir an yavaşlatır.",
        "Şarjörü dalgaların arasında değiştir, çatışmanın ortasında değil, ve her seferinde altın işareti tutturmaya çalış.",
      ],
      faq: [
        ["Armory Range ücretsiz mi?", "Evet. gamelake.com'da tarayıcıda oynanır; indirme ve kayıt gerekmez, bilgisayarda, tablette ya da telefonda çalışır."],
        ["Bir silahı nasıl yükseltirim?", "Cephanelikte bir silahı aynı seviyedeki başka bir silahın üstüne bırak. Çift, daha çok hasar veren ve saniyede daha çok para kazandıran bir üst seviye silaha dönüşür."],
        ["Kaç silah var?", "Pip tabancasından Spinner minigun'a on altı model, üç seride: Field, altın halkalı Mk II ve camgöbeği halkalı Mk III. 48. seviyeden sonra silahlar yıldız kazanır."],
        ["Görevi kaybedersem paramı tutar mıyım?", "Evet. Her indirme anında ödenir ve kazansan da kaybetsen de sende kalır. Görevi bitirmek bir bonus ve en fazla üç yıldız ekler."],
        ["Oynamazken para kazanır mıyım?", "Evet. Oyun kapalıyken rafın iki saate kadar yarı hızda kazanmaya devam eder."],
        ["Ateş etmek için tıklamam gerekiyor mu?", "Hayır. Nişangâh bir hedefin üstündeyken silah kendiliğinden ateş eder; sen nişan almaya, kafaya ve şarjöre odaklanırsın."],
        ["Bir arkadaşıma karşı oynayabilir miyim?", "Evet. Arkadaşına meydan oku ikinize de iki dakikalığına aynı düşmanları ve aynı ödünç silahı verir; indirmeler, kafadan vuruşlar ve hızlı, canlı bitirmek kazandırır."],
      ],
    },
    riftpatrol: {
      intro:
        "Rift Patrol'ü ücretsiz oyna: şehir caddesinin her yerinde açılan yarıklardan canavarların aktığı raylı bir nişancı oyunu. Kamera seni cadde boyunca durak durak ilerletir ve canavarların geldiği yere döner: yoldaki bir yarık, garaj kapısının yanındaki bir yırtık, karanlık bir avlunun kapısı ya da önüne bir iblis düşüren gökteki bir delik. Sen nişan alıp ateş edersin. Bir canavar saldırmak üzereyken üstüne bir nişangâh kapanır: yeşil, sarı, kırmızı. Kilitlenmeden önce vur. Bir durağı temizle, yarığı kapanır. Kafadan vuruşlar zamanı yavaşlatan Öfkeyi doldurur. Harita 1 Kaba Kral ile biter.",
      howTo: [
        "Oyna'ya bas: kamera Dördüncü Cadde'den ilk yarığa yürür.",
        "Nişan al ve ateş için tıkla, telefonda dokun. Altı mermin var: R, sağ tık ya da Doldur düğmesi.",
        "Saldıracak canavarın üstünde nişangâh yeşilden kırmızıya kapanır. Kilitlenmeden vur, yoksa bir can gider.",
        "Her durağı temizle, kamera bir sonraki yere döner. Sonda Kaba Kral topuzu kaldırınca parlayan gözlerini vur.",
      ],
      tips: [
        "Kafaya nişan al: çift hasar, çift puan ve Öfke dolar.",
        "Önce en kırmızı nişangâhı vur, en yakını değil.",
        "Gökte bir yarık açılırsa önüne bir iblis düşecek demektir.",
        "Kamera ilerlerken doldur, nişangâh kırmızıyken değil.",
      ],
      faq: [
        ["Rift Patrol ücretsiz mi?", "Evet. Tarayıcıda oynanır; indirme ya da kayıt yok, bilgisayarda ve telefonda çalışır."],
        ["Canavarın üstündeki nişangâh ne demek?", "Saldırmak üzere demek. Geniş ve yeşil başlar, sarıyla daralır ve vuruştan hemen önce kırmızı olur."],
        ["Kaba Kral'ı nasıl yenerim?", "Topuzu kaldırınca parlayan gözlerini vur: iki isabet onu sendeletir. Çağırdığı iblisleri de vur."],
      ],
    },
    hardest: {
      intro:
        "Dünyanın en zor oyunu iddiasındaki En Zor Oyun'u ücretsiz oyna: yukarıdan görünen bir kaçma oyunu. Mavi küreler sabit desenlerle zemini tararken kırmızı küpü yeşil başlangıç alanından altın renkli bitişe götür. Bütün paraları topla, yeşil alanlarda dinlen ve dört dünyadaki 40 bölüm boyunca hatalarını say. Fırtına dünyasını bitirebilirsen gerçekten en zor oyun mu, sen karar ver. İndirme yok; bilgisayarda da telefonda da oynanır.",
      howTo: [
        "Başlangıç ekranında bir dünya ve bölüm seç, Oyna'ya bas. Bitirdiğin her bölüm bir sonrakini açar.",
        "Ok tuşları ya da WASD ile hareket et. Telefonda parmağını ekranda istediğin yere koy ve gitmek istediğin yöne sürükle; küp sen tuttukça ilerler, bırakınca durur.",
        "Mavi bir küreye değmek bir hatadır: ulaştığın son yeşil alana dönersin ve o zamandan beri aldığın paralar da yerine döner. Kırmızı hayalet bir küp o noktayı işaretler.",
        "Bütün altın paraları al, sonra bölümü bitirmek için altın bitişe ulaş. Bölüme istediğin an baştan başlamak için R'ye ya da çubuktaki yeniden başlat düğmesine bas.",
      ],
      tips: [
        "Hareket etmeden önce izle. Her küre aynı yolu aynı hızla tekrarlar; bir kez açılan boşluk yine açılır.",
        "Küreler istediğin gibi dizilene kadar yeşil alanda bekle, sonra tek seferde git.",
        "Parayı aldıktan sonra hemen güvenli bir alana dön: para ancak onunla yeşil bir alana ulaşınca senin olur.",
        "Bir kürenin karşısına çıkma, onu şeridi boyunca arkadan takip et. Kürenin hemen arkası en güvenli yerdir.",
        "Hayalet küplerden yararlan. Bir yerde birikmişlerse zamanlaman tam orada aksıyor demektir.",
        "Çapraz gitmek düz gitmekten hızlı değildir; köşeyi ancak yol gerçekten kısalıyorsa kes.",
        "Takıldın mı? Öğret düğmesi Hops'un hayaletini yanında bölümden geçirir. Bir kez onu takip et, sonra kendin dene; o oyun sıralamaya sayılmaz.",
      ],
      faq: [
        ["Oyun adil mi?", "Evet. Küreler yalnızca zamana bağlı sabit desenlerle hareket eder, nerede olduğuna asla bakmaz. Her bölüm, her hamlede biraz erken ya da geç kalabilen bir test oyuncusu tarafından bitirildi; yani hepsi beceriyle geçilebilir."],
        ["Hatalar bir şeye mal olur mu?", "Hayır. Hatalar sayılır, cezalandırılmaz. Hiç hata yapmadan bitirirsen üç yıldız, en fazla üç hatayla iki yıldız, diğer durumlarda bir yıldız kazanırsın."],
        ["Kaç bölüm var?", "Onarlı dört dünyada kırk bölüm: Devriye, Çarklar, Labirent ve Fırtına."],
        ["Telefonda oynayabilir miyim?", "Evet. Telefonu dik tut, bölüm başlangıç aşağıda kalacak şekilde döner; yönlendirmek için ekranın herhangi bir yerinde sürükle."],
        ["Sıralama neyi sayar?", "Bitirdiğin bütün bölümlerde kazandığın yıldızları; daha çok bölümde daha az hata seni yukarı taşır."],
      ],
    },
    streetfootball: {
      intro:
        "Sokak Futbolu, tarayıcında oynanan ücretsiz bir 3D futbol oyunu: eski bir deponun içindeki sahada bire bir maç. Koş, zıpla, kafa vur, topa havada vole vur, kayarak gir ve Süper çubuğunu doldurup rakibi yere seren alevli bir şut çek. Oyna'ya bas, saniyeler içinde bir rakiple eşleş ya da başlangıç ekranındaki bağlantıyı bir arkadaşına gönderip çevrim içi oyna. Maç 90 saniye sürer; berabereyse sıradaki gol kazanır. İndirme ve kayıt yok.",
      howTo: [
        "A ve D (ya da oklar) ile hareket et, W ile zıpla. Saldırdığın kale karşıda, kendi kalen arkanda.",
        "Vurmak için Boşluk'a bas. Yerde kaleye şut, havada vole olur. Sert ve yerden şut için kaleye doğru, aşırtma için geriye doğru tut.",
        "Zıplayıp kafa vurmak için E'ye bas. Zıplamanın tepesinde vurulan kafa topu kaleye gönderir.",
        "Kaymak için S'ye bas. Topa önce yetişirsen top fırlar; yalnızca oyuncuyu düşürürsen faul olur. İkinci faul sarı, üçüncüsü kırmızı karttır ve rakibe gol verir.",
        "Top arkandayken Boşluk'a bas: diz hizasından yukarıdaysa röveşata, yerdeyse şutla biten bir dönüş yaparsın. Yuvarlanan topa geri koşarsan kendiliğinden onunla dönersin.",
        "Her iyi dokunuş Süper çubuğunu doldurur. Dolunca sonraki şutun ya da kafan Süper olur: top alev alır ve çarptığı kişiyi yere serer.",
      ],
      tips: [
        "Topu kendi kale ağzına kadar kovalama: yanından geç, dönüş onu dışarı çıkarsın.",
        "Süper'i kale önündeki bir top için sakla. Rakibe çarpan Süper onu yere serer ama top geri seker.",
        "Yalnızca topa önce yetişeceksen kay. İki fauldan sonra hediye gole bir kayma uzaktasın.",
        "Yüksek topları kafalar kazanır. Top sana doğru inerken erken zıpla.",
      ],
      faq: [
        ["Bir arkadaşımla oynayabilir miyim?", "Evet. Başlangıç ekranında arkadaşın için hazır bir bağlantı var: gönder, o açınca maç iki ekranda da başlar."],
        ["Telefonda oynayabilir miyim?", "Evet. Telefonu yan çevir; ekrandaki düğmelerle hareket eder, zıplar, kafa vurur, kayar ve şut çekersin."],
        ["Kalenin üstünde duran top neden gol sayılmadı?", "Gol yalnızca top üst direğin altından girerse sayılır. Her kalenin üstü filelidir; üstte duran top oyuna geri döner."],
        ["Oyun bitti mi?", "Bu bir deneme sürümü: yeni ve hâlâ ayarlanıyor. Bir şey tuhaf gelirse oyunun altındaki Sorun bildir ile haber ver."],
      ],
    },
    penalty: {
      intro:
        "Penaltı Atışları, tarayıcında ücretsiz oynanan 3D bir penaltı oyunu. Hops'a karşı beşer atış, sonra ani ölüm: hem vurursun hem kaleyi korursun. Topun içinden kaydırarak şutunu yerleştir, hareketi kıvırarak doksana falsolu gönder ya da erken atlayan kaleciye aşırtma yap. Kalede vurucunun koşusunu oku ve vuruş anında atla. Hops'a karşı Kolay, Normal ya da Zor oyna, ya da bir bağlantıyla arkadaşına karşı çevrim içi oyna. İndirme yok, üyelik yok, para yok: sadece futbol.",
      howTo: [
        "Vurmak için toptan kalede istediğin noktaya doğru kaydır. Ne kadar hızlı kaydırırsan şut o kadar sert olur; sadece son hareket sayılır, parmağın hâlâ hareket ederken bırak.",
        "Falso için hareketi kıvır: sola kavis yapan hareket topu sola, sağa kavis yapan sağa döndürür. Düz hareket düz gider.",
        "Aşırtma'ya bas (bilgisayarda Shift'e basılı tut): top üst direğin altına düşer, erken atlayan kaleciye karşı birebir.",
        "Kalede atlamak istediğin yere kaydır. Vuruş anında atla: erken atlarsan iyi bir vurucu bunu görür ve öbür köşeye vurur.",
        "Her taraf beş penaltı atar. Eşitlikte ani ölüm başlar: biri atıp öbürü kaçırana kadar birer atış.",
      ],
      tips: [
        "Köşeye yerden ve sert vuruş, doksana yavaş bir şuttan daha sık gol olur. Doksanları gerçekten sert vurduğunda dene.",
        "Köşeleri değiştir. Normal ve Zor'da Hops nereye vurduğunu hatırlar ve doğru tahmin etmeye başlar.",
        "Koşuyu izle: bir taraftan geniş koşu genelde topu çaprazına gönderir. İpucu için Hops'un yüzüne dokun.",
      ],
      faq: [
        ["Arkadaşımla penaltı atabilir miyim?", "Evet. Çevrim içi oyna'yı seç ve bağlantıyı gönder. İkiniz aynı anda seçersiniz, şutu ve atlayışı, sonra penaltı iki ekranda da oynanır."],
        ["Bu bir bahis oyunu mu?", "Hayır. Parasız, bahissiz ve ödülsüz ücretsiz bir futbol oyunu. Skor ve sıralamadaki yerin için oynarsın."],
        ["Telefonda oynayabilir miyim?", "Evet. Telefonu dik tut ve başparmağınla kaydır. Bilgisayarda fareyle de oynanır."],
        ["Topa nasıl falso veririm?", "Hareketini kıvır. Ne kadar kavis yaparsa o kadar falso alır; kaydırırken falso göstergesinde görürsün."],
      ],
    },
    pool: {
      intro:
        "Bilardo, tarayıcında oynayabileceğin ücretsiz bir 8 top bilardo oyunu. Üçgeni kır, düz ya da çizgili grubunu seç, kendi toplarını temizle ve 8 numarayı söylediğin cebe at. Masa gerçeğine çok yakın: beyaz top ileri efekt, geri efekt ve yan efekt alır, toplar birbirine çarpınca sapar, bantlardan doğru açıyla seker. Hops'a karşı Kolay, Orta ya da Zor seviyede oyna, istersen tek telefonu iki kişi sırayla kullan. İndirmek ya da üye olmak yok.",
      howTo: [
        "Istakayı beyaz topun etrafında döndürmek için masada herhangi bir yerde parmağını sürükle. Istaka parmağına yapışmaz, parmağını ne kadar kaydırırsan o kadar döner. Bir topa dokunursan direkt ona nişan alır, çok küçük ayarlar için masanın altındaki şeridi kullan.",
        "Sağdaki güç çubuğunu aşağı çekip bırakınca vuruş yapılır. Ne kadar çok çekersen vuruş o kadar sert olur. Üstten görünümde ıstakayı topun arkasından tutup geri de çekebilirsin.",
        "Efekt vermek için köşedeki beyaz topa dokun: topun altına vurursan beyaz top geri gelir (çekme), üstüne vurursan ileri gitmeye devam eder, sola ya da sağa vurursan yan efekt almış olur.",
        "Kırıştan sonra attığın ilk top grubunu belirler: düz (1–7) ya da çizgili (9–15). Yedisini de attıktan sonra sıra 8'e gelir. 8'i atmadan önce cebini seçersin; başka cebe girerse oyunu kaybedersin.",
        "Faul yaparsan rakip elde top hakkı kazanır. Faul sayılanlar: beyaz topu cebe atmak, önce rakibin grubuna vurmak, hiçbir topa değmemek ya da temastan sonra hiçbir topun banta gitmemesi.",
      ],
      tips: [
        "Bir vuruş sonrasını düşün: topu attıktan sonra beyaz top nerede duracak? Biraz çekme ya da takip efekti bir sonraki atışı kolaylaştırır.",
        "Kırışta öndeki topa tam ve sert vur. Yumuşak kırış üçgeni sıkı bırakır, masayı da rakibe açık verir.",
        "Atacak düzgün bir top yoksa savunma oyna: beyaz topu kendi toplarının arkasına yatır ki rakibin net bir açısı kalmasın.",
      ],
      faq: [
        ["Arkadaşımla bilardo oynayabilir miyim?", "Evet. Sırayla Oyna modunu seç, her turdan sonra telefonu arkadaşına uzat. Aynı bilgisayarı paylaşarak da oynayabilirsiniz."],
        ["8 numarayı erken atarsam ne olur?", "Gerçek 8 top bilardoda olduğu gibi oyunu kaybedersin. Tek istisna kırıştır: kırışta 8 cebe girerse topu yerine geri koyarız."],
        ["Beyaz topa nasıl efekt veririm?", "Köşedeki beyaz topa dokun, kırmızı noktayı sürükle: aşağısı çekme, yukarısı takip, sol ya da sağ yan efekt. Istakanın ucu da buna göre kayar."],
        ["Telefondan oynayabilir miyim?", "Evet. Bilardo telefonda dikey oynanır; masa ekran boyunca uzanır, kontroller de başparmaklarının altında olur."],
      ],
    },
    seesaw: {
      intro:
        "Tahterevalli, tarayıcıda ücretsiz oynanan iki kişilik ortak bir denge oyunu. İki arkadaş bir destek üstündeki tahtayı paylaşır: bir uca atla, öbür uç arkadaşını havaya fırlatsın. Bu fırlatmalarla ekrandaki bütün ödülleri topla. Tek klavyede, tek telefonda herkes kendi tuşlarıyla ya da davet bağlantısıyla iki telefonda çevrim içi. Üç dünyada 36 bölüm; penguenler, tavşancıklar ya da tuz ve biber.",
      howTo: [
        "1. oyuncu A ve D ile yürür, W ile zıplar, S ile sert iner. 2. oyuncu ok tuşlarını kullanır. Telefonda herkes ekranın bir yanını kullanır.",
        "Tahterevallinin bir ucunda dur. Arkadaşın öbür uca indiğinde senin ucun kalkar ve seni havaya fırlatır.",
        "İniş ne kadar sertse fırlatma o kadar yüksek olur: yüksek bir bloktan düş ya da havada aşağı basıp sert in.",
        "Uçarken bir ödüle ya da çıkıntıya ulaşmak için sola ya da sağa yönel. Bölümü geçmek için bütün ödülleri topla; üç yıldız için hızlı ol.",
      ],
      tips: [
        "Fırlatmadan önce uçacak olanın tahtanın tam ucunda durduğuna bak: en yükseğe oradan fırlatır.",
        "Kaçırdın mı? Tahta senin yanına eğik kalır, arkadaşının yalnızca tekrar atlaması yeter.",
        "Uzakta mısınız? Çevrim içi'yi seçip bağlantıyı gönderin: herkes kendi telefonunda oynar.",
      ],
      faq: [
        ["İki telefonda oynayabilir miyiz?", "Evet. Çevrim içi'yi seçin, bir masa açın ve bağlantıyı partnerinize gönderin: herkes kendi telefonunda oynar."],
        ["İki kişi tek telefonda oynayabilir mi?", "Evet. İki oyuncu modunda herkesin ekranın kendi yanında düğmeleri var: sol, sağ, zıpla ve sert iniş."],
        ["Üç yıldızı nasıl alırım?", "Bütün ödülleri hızlıca topla. Her bölümün bir hedef süresi var: onu geçersen üç, biraz uzun sürerse iki yıldız alırsın."],
      ],
    },
    threelegged: {
      intro:
        "Üç Ayaklı Koşu, tarayıcıda oynanan çiftler için ücretsiz bir üç ayaklı koşu oyunudur. Sen ve eşinin iç bacakları kırmızı bir kurdeleyle bağlı; ancak tek vücut gibi hareket ederseniz iyi koşarsınız: ikiniz de müziğin her vuruşunda Adım'a basar, her engelde birlikte Zıpla'ya basarsınız. Üç yarışlık Spor Şenliği Kupası'nda Hops'un takımlarına karşı tek klavyede (bir ya da iki çift), yan tutulan tek telefonda ya da herkes kendi cihazında en çok dört çiftle çevrimiçi yarışın. İndirme yok.",
      howTo: [
        "Her vuruşta Adım'a bas. Vuruşlar sırayla gelir: BAĞ vuruşunda bağlı iç bacaklar, DIŞ vuruşunda dış bacaklar adım atar. Adım şeridindeki karelere bak ve her biri sarı çizgiye geldiğinde bas.",
        "İkiniz de her vuruşa basarsınız. Tam vuruşta ve birlikte tam bir adım atarsınız; biraz kayınca sendeleyip yavaşlarsınız; bir vuruşu kaçırırsanız (ya da iki kez basarsanız) tökezlersiniz, art arda iki tökezleme ikinizi de yere düşürür.",
        "\"Birlikte zıplayın!\" çıkınca ikiniz de çeyrek saniye içinde, engelden hemen önce Zıpla'ya basın. Geç zıplarsanız engele çarpıp düşersiniz.",
        "Tek klavyede 1. oyuncu A ile adım atar, W ile zıplar; 2. oyuncu L ile adım atar, I ile zıplar; ikinci çift V ve F, N ve J'yi kullanır. Yan tutulan telefonda herkesin kendi köşesinde büyük bir Adım ve bir Zıpla düğmesi vardır.",
        "Bir kupa üç yarıştır: Isınma, Engeller ve Final; her biri biraz daha hızlı. Her yarış sıraya göre 4, 3, 2 ya da 1 puan verir, en çok puanı alan çift kupayı kazanır.",
      ],
      tips: [
        "Olabildiğince hızlı değil, vuruşta bas: fazladan dokunuş tökezleme sayılır.",
        "Birlikte yüksek sesle sayın: \"bağ, dış, bağ, dış\". Konuşan çiftler uyumlu kalır.",
        "Vuruşta uzun bir adım serisi sizi her seferinde biraz hızlandırır: temiz bir koşu telaşlı bir koşuyu yener.",
      ],
      faq: [
        ["Üç Ayaklı Koşu'yu kaç kişi oynayabilir?", "İki oyuncu bir çift olur. Telefonda bir çift, tek klavyede bir ya da iki çift, ya da çevrimiçi ikişerli 2 ila 8 kişi oynayın. Hops boş kulvarlarda koşar ve yalnız gelenle eş olur."],
        ["Üç ayaklı koşu nasıl kazanılır?", "Uyumlu kalarak: ikiniz önce bağlı bacakları, sonra dış bacakları birlikte, sabit bir sayıyla hareket ettirirsiniz. Kısa ve eşit adımlar uzun ve aceleci adımları yener, konuşmak (\"bağ, dış\") sizi bir arada tutar."],
        ["Ücretsiz mi?", "Evet. Telefonda ve bilgisayarda tarayıcıdan ücretsiz, indirme ve kayıt yok."],
        ["Arkadaşlarımla çevrimiçi oynayabilir miyim?", "Evet. Çevrimiçi'yi seç, arkadaşlarını bağlantı ya da kodla davet et veya hızlı eşleşmeyi kullan. Herkes kendi cihazında bir çiftin bir bacağını yönetir."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush, tarayıcında oynanan, 16 oyuncunun her birinin kendi başına yarıştığı ücretsiz bir io oyunudur. Büyük bir kâğıt zeminde koşarsın ve her adımda arkana bir domino taşı dikersin: senin sıran. Yerdeki paketler elini doldurur. Sıranı devir, sana en yakın uçtan başlayan bir dalga onu baştan sona geçer; düşen her taş sana bir puan. Düşen bir taş yanında duran her taşı da devirir, başkalarınınkileri de, ve o puanlar senindir; bu yüzden devirmeden önce bir rakibin sırasının üstünden geç. Ama başkasının başlattığı bir dalga sen sıranın ucunda dururken sıranı baştan sona tırmanırsa devrilirsin. Hemen oyna ve zaten süren bir zemine katıl ya da bir parti odası açıp arkadaşlarını davet et. Süre yok, indirme yok, kayıt yok.",
      howTo: [
        "Fare, ok tuşları ya da WASD ile yönlen. Telefonda zeminin herhangi bir yerinde sürükle, o yöne koşarsın.",
        "Elini doldurmak için paketlerin üstünden geç. Her paket beş taş verir ve elinde taş oldukça her adımda arkana bir tane dikersin.",
        "Boşluk, tıklama ya da telefondaki büyük Devir düğmesiyle devir. Sana en yakın uçtan bir dalga sıranı geçer, düşen her taş bir puandır. Bir sonraki taşın yeni bir sıra başlatır.",
        "Düşen bir taş hemen yanındaki her taşı devirir, kimin olursa olsun. Bir rakibin sırasının üstünden geç, sonra devir: dalgan onun sırasına atlar ve düşen her taşı senin puanın olur.",
        "Sırana göz kulak ol. Koşucun kırmızı yanıp sönüyorsa senin başlatmadığın bir dalga sırana tırmanıyordur. Hemen devir: kendi ucundan başlayan dalgan seni korur.",
        "Başkasının dalgası sen yanındayken sıranın en yeni taşına ulaşırsa devrilirsin ve bitiş kartını görürsün: puanların, en büyük devrilmen, en iyi sıran ve süren.",
      ],
      tips: [
        "Yakında başka koşucular varken sık sık devir. Uzun bir sıra çok değerlidir ama uzun bir fitildir de.",
        "En iyi puanlar başkalarının sıralarından gelir. Yakında uzun bir sıra bul, üstünden geç ve devir.",
        "Elini dolu tut. Taşın yoksa arkanda sıra kalmaz, devirecek bir şeyin olmaz.",
        "Kesişen sıralar birlikte düşer. Uzun bir sıranın içinden geçmeden önce hangi dalganın ona önce ulaşabileceğini düşün.",
        "Koşucunun etrafında kırmızı bir halka tehlike demektir. Hemen devirmek neredeyse her zaman doğru cevaptır.",
      ],
      faq: [
        ["Domino Rush nedir?", "Domino Rush, 16 oyuncunun oynadığı bir tarayıcı io oyunudur. Koşarken bir domino sırası dizer ve puan için devirirsin; bir dalga senin sırandan başkalarınınkine atlayabilir."],
        ["Takım hâlinde mi oynanıyor?", "Hayır. Herkes kendi başına. Boş yerleri sıradan isimlerle Hops oynar, bu yüzden zemin hep doludur."],
        ["Nasıl elenirim?", "Yalnızca başkasının başlattığı bir dalgayla. Sen yanındayken sıranın en yeni taşına kadar tırmanırsa devrilirsin. Önce kendi sıranı devirmek seni korur."],
        ["Devrilirsem puanlarımı kaybeder miyim?", "Hayır. Senin için düşen her taş puanında kalır. Oyun biter ve bitiş kartı toplamını gösterir."],
        ["Arkadaşlarımla nasıl oynarım?", "Parti odasını seç, bağlantı ya da kodla davet et ve kaç yerin insanlara ait olacağını seç. Herkes aynı zeminde koşar, boş yerleri Hops oynar."],
        ["Domino Rush ücretsiz mi?", "Evet. Telefonda, tablette ve bilgisayarda tarayıcıda ücretsiz, indirme ve kayıt yok. Sıralamaya girmek için giriş yap."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag, tarayıcında oynanan, 16 oyuncunun her birinin kendi başına yarıştığı ücretsiz bir ebelemece io oyunudur. Güneş bir okul bahçesinin üstünden geçer ve her oyuncunun gölgesi güneşin tersine düşer: sabah ve gün batımında uzun, öğlen kısa, sen büyüdükçe daha uzun. Gölgeni bir rakibin üstüne düşür, parıltısı sana aksın. Senden küçük bir oyuncuyu bir an tamamen gölgende tutarsan ebelenir ve parıltısının yarısı senin olur. Ağaç gölgesi güvenlidir, gece de kimse ebelenemez. Hemen oyna ve zaten süren bir bahçeye katıl ya da bir parti odası açıp arkadaşlarını davet et. Süre yok, indirme yok, kayıt yok.",
      howTo: [
        "Fare, ok tuşları ya da WASD ile yönlen. Telefonda bahçenin herhangi bir yerinde sürükle, o yöne koşarsın.",
        "Bahçedeki güneş kıvılcımlarının üstünden geçerek onları topla. Her biri parıltını artırır, daha çok parıltı da seni büyütür.",
        "Ekranın üstündeki güneşe bak. Gölgeler güneşin tersini gösterir: sabah batıya, öğlen kuzeye, gün batımında doğuya düşer ve günün iki ucunda en uzun hâllerindedir.",
        "Gölgen başka bir oyuncunun üstüne düşecek şekilde dur, parıltısı sana aksın. Senden küçük bir oyuncu bir an tamamen gölgende kalırsa ebelenir ve parıltısının yarısını alırsın.",
        "Büyüklerin gölgesinden uzak dur. Bir gölge seni tamamen tutarken etrafında bir halka dolar: kapanmadan atıl ya da bir ağacın gölgesine koş, orada kimse parıltını çekemez, seni ebeleyemez.",
        "Boşluk, tıklama ya da telefondaki yuvarlak Atıl düğmesiyle atıl. Kısa sürer ve geri gelmesi biraz zaman alır; kaçmak ya da yakalamak için kullan.",
        "Ebelenirsen bitiş kartını görürsün: en büyük parıltın, kaç kişiyi ebelediğin, en iyi sıran ve güneşte geçen süren.",
      ],
      tips: [
        "Gün doğumunda ve batımında avlan. Uzun gölgeler uzağa uzanır: büyüklerin küçükleri yakaladığı, küçüksen saklanman gereken zaman budur.",
        "Öğlen açıkta kıvılcım toplamak güvenlidir: gölgeler kısadır ve kimseyi yakalamak kolay değildir.",
        "Seni yalnızca senden büyük biri ebeleyebilir ama herkesin gölgesi parıltını çekebilir. Başkalarının yanında durma.",
        "Ağaç gölgesi güneşle birlikte kayar. Ona koşmadan önce nerede olduğuna bak.",
        "Çok büyük bir parıltı arkana yavaş yavaş kıvılcım olarak dökülür. Zirvede kalmak için kımılda ve yakalamaya devam et.",
      ],
      faq: [
        ["Shadow Tag nedir?", "Shadow Tag, 16 oyuncunun oynadığı ve ebeleme işini gölgelerin yaptığı bir tarayıcı io oyunudur. Gölgen üstüne düştüğü herkesin parıltısını çeker, büyük bir oyuncunun gölgesi de küçük birini ebeleyebilir."],
        ["Takım hâlinde mi oynanıyor?", "Hayır. Her oyuncu kendi başına. Boş yerleri sıradan isimlerle Hops oynar, bu yüzden bahçe hep doludur."],
        ["Neden benden büyük birini ebeleyemiyorum?", "Ebelemek için diğer oyuncunun tamamen gölgende kalması gerekir ve bir gölge onu düşüren oyuncudan yalnızca biraz geniştir. Yine de büyük bir oyuncunun parıltısını gölgenle çekebilirsin."],
        ["Gece ne olur?", "Her günün sonunda güneş birkaç saniyeliğine batar. Gece gölge yoktur, kimse parıltı çekemez ya da ebeleyemez; sonra yeni bir sabah başlar."],
        ["Arkadaşlarımla nasıl oynarım?", "Parti odasını seç, arkadaşlarını bağlantı ya da kodla davet et ve kaç yerin insanlara ait olacağını seç. Herkes aynı bahçede koşar, boş yerleri Hops oynar."],
        ["Shadow Tag ücretsiz mi?", "Evet. Telefonda, tablette ve bilgisayarda tarayıcıda ücretsiz, indirme ve kayıt yok. En büyük parıltını sıralamaya koymak için giriş yap."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir, tarayıcında 16 oyuncu için ücretsiz bir io ritim oyunu. Gece yarısı duvarlarla çevrili bir bahçede ateşböceklerinden oluşan bir koroyu yönetiyorsun ve bütün bahçe tek bir ritmi izliyor. Vuruşta yanıp sön, koron şarkı söylesin: bir ışık halkası yayılır ve içindeki tüm yabani ateşböcekleri sana katılır. Seri yapmak için ritimde yanıp sönmeye devam et, çünkü seri uzadıkça şarkın güçlenir ve başka bir koronun yanında daha güçlü bir şarkı onun ateşböceklerinden bazılarını alır. Vuruş dışında yanıp sönersen serin bir adım düşer ve bir an susarsın: kazanan hız değil, zamanlamadır. Oyna ve hâlihazırda süren bir bahçeye katıl ya da bir parti odası açıp arkadaşlarını davet et. Süre sınırı yok, indirme yok, kayıt yok.",
      howTo: [
        "Öndeki ateşböceğini fare, ok tuşları veya WASD ile yönlendir. Telefonda bahçenin herhangi bir yerinde sürükle, koron o yöne döner.",
        "Ritmi dinle ya da koronun çevresindeki noktalı halkayı izle: her vuruşta senin üstüne kapanır, alttaki noktalar da her cümlenin vuruşlarını sayar.",
        "Vuruşta Boşluk, tıklama veya telefondaki yuvarlak Yanıp sön düğmesiyle yanıp sön. Koron şarkı söyler ve ışık halkasının içindeki tüm yabani ateşböcekleri katılır.",
        "Seri yapmak için vuruş üstüne vuruş yanıp sön. Ritimdeki her yanıp sönme daha yüksek bir nota çalar, halkan uzağa uzanır ve şarkın güçlenir.",
        "Başka bir koronun yanında daha güçlü bir şarkı söylersen ateşböceklerinden bazıları sana geçer. Vuruş dışı bir yanıp sönme serinden bir adım götürür ve seni bir an susturur; şarkıyı bırakan koro yavaş yavaş dağılır.",
        "Korondan neredeyse kimse kalmamışken yenilirsen koron dağılır ve özetini görürsün: en büyük koron, bahçenin ne kadarını aydınlattığın, en iyi serin ve süren.",
      ],
      tips: [
        "Sayarak söyle: bir, iki, üç, dört. Her vuruşta düzenli yanıp sönmek hızlı basmaktan çok daha değerlidir, hızlı basmak sadece seni susturur.",
        "Başka bir koronun üstüne ancak senin serin onunkinden uzunsa git. Yaklaşmadan önce bak.",
        "Çok büyük korolar daha yavaş uçar ve kolay yakalanır. Uzun serili küçük bir koro bir devden ateşböceği alabilir.",
        "Yakında bir şey olmasa da yanıp sönmeye devam et. Serin bir sonraki çatışmaya hazır kalır ve koron dağılmaz.",
        "Sesi aç: ritim hafifçe tıklar ve söylediğin notalar seri uzadıkça yükselir, böylece ritimde olup olmadığını duyarsın.",
      ],
      faq: [
        ["Firefly Choir nedir?", "Firefly Choir, ritimle oynanan bir tarayıcı io oyunudur. Her oyuncu bir ateşböceği korosunu yönetir; ritimde yanıp sönmek daha fazlasını toplamanın ve diğer korolardan almanın yoludur."],
        ["Hızlı basmak işe yarar mı?", "Hayır. Vuruş dışı bir yanıp sönme serinden bir adım götürür ve seni bir an susturur, yani düzenli zamanlama her zaman kazanır."],
        ["Bir bahçede kaç kişi oynar?", "On altı koro. İnsanlar istediği an katılır ve boştaki her koroyu Hops yönetir, bu yüzden bahçe hep doludur."],
        ["Arkadaşlarımla nasıl oynarım?", "Parti odası'nı seç, arkadaşlarını bağlantı veya kodla davet et ve kaç yerin insanlara ait olacağını seç. Herkes kendi korosunu yönetir."],
        ["Firefly Choir ücretsiz mi?", "Evet. Telefon, tablet ve bilgisayarda tarayıcıda ücretsizdir; indirme ve kayıt gerekmez. En büyük koronu sıralamaya koymak için giriş yap."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight, tarayıcında oynanan, 2 kişilik takımlarla 16 oyunculu ücretsiz bir io uçurtma savaşıdır. Uçurtman altın renkli bir bulut denizinin üstünde uçar ve ipini arkasında bırakır. İpini uzatmak için makaraları topla, sonra rakiplerin ipinden geçerek onları kes. Her ipin uçurtmanın hemen yanındaki altın kısmı boyundur: oradan geçersen o uçurtma tamamen uçup gider. İpi daha geriden keserek geçersen yalnızca eski ucu düşer ve herkesin toplayabileceği makaralara dönüşür. Hemen oyna ve zaten başlamış bir gökyüzüne katıl ya da parti odası açıp arkadaşlarını davet et. Süre yok, indirme yok, üyelik yok.",
      howTo: [
        "Fare, ok tuşları ya da WASD ile yönlendir. Telefonda gökyüzünün herhangi bir yerinde sürükle, uçurtman o yöne döner.",
        "Uçurtman hiç durmaz. Uçtuğu her yerde ipini bırakır ve ipin uzunluğu ekranın üstündeki sayı kadardır.",
        "Bulutların üstündeki makaraların üzerinden geçerek onları topla: her biri ipine bir metre ekler. Altın makaralar kesilen iplerden düşer ve yarım dakika sonra kaybolur.",
        "Başka bir uçurtmanın ipinden geçerek onu kes. Uçurtmanın yanındaki parıldayan altın boyundan geçersen o uçurtma uçup gider; daha geriden geçersen eski ucu kesilir ve makara olarak düşer.",
        "Daha hızlı uçmak için Çek'i basılı tut (Boşluk, farenin sol tuşu ya da telefondaki yuvarlak düğme). Çek ip harcar, bu yüzden kaçmak ve saldırmak için kullan.",
        "Ortağının ipi senin için, seninki de onun için her zaman güvendedir. Boynun kesildiğinde sonuç kartını görürsün: en uzun ipin, kestiğin uçurtmalar, havada kalma süren ve en iyi sıran.",
      ],
      tips: [
        "Rakip uçurtmaların nerede olduğuna değil, nereye gittiğine bak. Biri altın boynuna dönerse sert dön ya da Çek.",
        "Uzun ip çok puan getirir ama uzun da bir hedeftir. İpini ortağının yakınında kıvrık tut.",
        "Uzunken ve rakipler yakınken onların eski uçlarını kes: makaralar tam önüne düşer.",
        "Boyna önden değil yandan saldır, böylece kendi boynun arkanda kalır.",
        "Çek'i kısa kısa kullan. Doğru anda iki saniye, boşa giden on saniyelik ipten iyidir.",
      ],
      faq: [
        ["Kite Fight nedir?", "Kite Fight, herkesin birbirinin ipini kesmeye çalıştığı eski uçurtma savaşından esinlenen bir tarayıcı io oyunudur. Burada her uçurtmanın ipi uçtuğu yoldur ve kendi uçurtmanla bir rakibin ipinden geçmek onu keser."],
        ["İpin altın kısmı nedir?", "Boyundur: her uçurtmanın yanındaki son 15 metrelik ip. Bir rakibin boynundan geçersen uçurtması uçup gider; kendi boynunu diğer uçurtmalardan uzak tut."],
        ["Bir gökyüzünde kaç kişi oynar?", "On altı uçurtma, sekiz ikili takım halinde. İnsanlar istedikleri an katılır, boş yerleri Hops uçurur, böylece gökyüzü hep doludur."],
        ["Arkadaşlarımla nasıl oynarım?", "Parti odası'nı seç, arkadaşlarını bağlantı ya da kodla davet et ve kaç yerin insanlara ait olacağını seç. Yan yana oturan arkadaşlar aynı takımda uçar."],
        ["Kite Fight ücretsiz mi?", "Evet. Telefon, tablet ve bilgisayarda tarayıcıdan ücretsiz oynanır; indirme ve üyelik gerekmez. En uzun ipini sıralamaya koymak için giriş yap."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad, tarayıcıda oynanan, 2 kişilik takımlarla 16 oyuncu için ücretsiz bir io oyunudur. Her blob, yeşil bir kesim matının üstünde parlak bir jöle damlasıdır: takımının bölgesinden çık, bir çizgi çiz ve çizginin kapattığı her yeri almak için eve dön. Rakiplerin çizgilerine dokunarak onları ez, ezilen ortağını canlandır ve turlarınızı birleştirip dev alanlar kazanın. Oyna'ya bastığında zaten süren bir odaya girersin; istersen bir parti odası açıp arkadaşlarını çağır. Süre yok, indirme yok, üyelik yok.",
      howTo: [
        "Fare, ok tuşları ya da WASD ile yönlendir. Telefonda matın herhangi bir yerini sürükle, blob o yöne gider.",
        "Takımının bölgesindeyken güvendesin. Bölgeden çıktığın anda blob arkasında bir jöle çizgisi bırakır.",
        "Bölgene dön; çizgi ve onun matın kenarından ayırdığı her yer takımının jölesi olur. Çizgili alan, şimdi dönersen alacağın yeri gösterir.",
        "Başka bir takımın çizgisine dokunursan o blobu ezersin. Biri senin çizgine dokunursa ya da kendi çizgini kesersen ezilen sen olursun.",
        "Ortağının çizgisi seninkine değerse ikiniz birden alan kazanırsınız: dikiş. Ezilen blob 5 saniyelik bir hayalet bırakır; ortağı dokunursa canlanır, rakip dokunursa patlar. Canlandırma 45 saniyede bir yapılabilir.",
        "Hayaletin kaybolunca kartın çıkar: matın en büyük payın, ezdiklerin ve ne kadar dayandığın. Yeniden oyna seni ortağının yanına bırakır.",
      ],
      tips: [
        "Bölgene yakın çıkıp dönen kısa turlarla başla: küçük ve güvenli alanlar hızla birikir.",
        "Sadece nereye gittiğine değil, çizgine kimin yakın olduğuna da bak. Bir rakip sana döndüğü anda eve dön.",
        "Turları ortağınla planlayın: biri bir yanı, diğeri öbür yanı çizsin, ortada buluşup dikin.",
        "Rakipler, bölgelerinden uzakta ve arkalarında uzun bir çizgi varken en savunmasızdır. O an çizgiyi kes.",
        "Ortağını canlandırabilecek kadar yakın kal; canlanan blob bölgeyi korur ve 3 saniyelik bir kalkan alır.",
      ],
      faq: [
        ["io oyunu nedir?", "io oyunu, birçok oyuncunun tek bir haritayı paylaştığı ve istediğin an katılabildiğin hızlı bir tarayıcı oyunudur. Goo Squad bir alan kapma io oyunudur: tur çizerek büyürsün, biri çizgini keserse kaybedersin."],
        ["Bir odada kaç kişi oynar?", "On altı: ikişerli sekiz takım. Parti odasında arkadaşların yerlere oturur, boşlukları Hops doldurur; oda hep doludur."],
        ["Arkadaşlarımla nasıl oynarım?", "Parti odası'nı seç, arkadaşlarını bağlantı ya da kodla davet et ve kaç yerin insanlara ait olacağını belirle. Yan yana oturan arkadaşlar aynı takımda olur."],
        ["Oyunun süresi var mı?", "Oynarken saat yok ama oda turlarla oynanır. Matın çoğu alınınca yeni üs çıkmaz: ezilirsen ortağın seni canlandırmadıkça oyundan çıkarsın; turu ayakta kalan son takım (ya da üç dakika sonra en büyük takım) kazanır. Sonra herkes temiz bir matta yeniden başlar."],
        ["Goo Squad ücretsiz mi?", "Evet. Telefon, tablet ve bilgisayarda tarayıcıda ücretsizdir; indirme ve üyelik gerekmez. En büyük alanını sıralamaya yazdırmak için giriş yap."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up, tarayıcıda oynanan 2 ila 8 arkadaş için ücretsiz çevrimiçi bir parti oyunudur. Herkes yuvarlak, kilden küçük bir arkadaşı oynar ve bir bölüm ancak hepiniz kapıdan geçince biter. Ağır kasaları birkaç kişi aynı anda itmeli, yüksek çıkıntılar için birinin başına çıkmalı, plakalar da kapıları yalnızca üstünde biri beklerken açık tutar. Tek klavyede dört kişiye kadar, yan tutulan tek telefonda iki kişi ya da herkes kendi cihazında 2 ila 8 kişi çevrimiçi oynayın. Gün Batımı Tepeleri'nde elle yapılmış on bölüm, indirme yok.",
      howTo: [
        "Sağa sola yürü ve zıpla. Tek klavyede 1. oyuncu A, D ve W'yi; 2. oyuncu ok tuşlarını; 3. oyuncu J, L ve I'yı; 4. oyuncu F, H ve T'yi kullanır. Yan tutulan telefonda her arkadaşın düğmeleri kendi tarafındadır.",
        "Anahtarı alıp kapıya götür. Kapı açılınca herkes içeri girmeli: son arkadaş da geçince bölüm biter.",
        "Kasa, aynı anda kaç kişinin itmesi gerektiğini gösterir (oynayanlardan fazlası asla değil). Çukura itilirse köprü, çıkıntıya dayanırsa basamak olur.",
        "Bir çıkıntı çok yüksekse bir arkadaş kıpırdamadan durur, diğeri onun başına zıplayıp yukarı çıkar.",
        "Plakalar kapılarını ya da köprülerini yalnızca üstlerinde yeterince arkadaş ya da bir kasa varken açık tutar. Dikenler dokunanı başa gönderir.",
      ],
      tips: [
        "Hareket etmeden önce konuşun: çoğu bölümde birinin plakada beklemesi ya da diğerlerine basamak olması gerekir.",
        "Zıplamak üzere olan bir arkadaşın başına çıkma: ağırlığın onun zıplamasını engeller.",
        "Üç yıldız: herkes içeride, kimse düşmüyor ve bölümün süresini geçiyorsunuz.",
      ],
      faq: [
        ["Huddle Up'ı kaç kişi oynayabilir?", "2 ila 8. Tek klavyede dört kişiye kadar, tek telefonda iki kişi ya da çevrimiçi 2 ila 8 kişi, herkes kendi cihazında."],
        ["Çevrimiçi nasıl oynanır?", "Çevrimiçi'yi seç, sonra arkadaşlarını bağlantı ya da kodla davet et veya hızlı eşleşmeyle bir grup bul. Herkes kendi karakterini yönetir."],
        ["Huddle Up ücretsiz mi?", "Evet. Telefonda ve bilgisayarda tarayıcıdan ücretsiz, indirme ve kayıt yok."],
        ["Biri bölümün ortasında ayrılırsa ne olur?", "Bölüm kalanlarla devam eder; kasalar ve plakalar daha az kişi ister."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove, tarayıcıda ücretsiz oynanan iki kişilik bir ateş ve su oyunu. Wick ateşten, Drip sudan: Wick lavdan, Drip denizden geçer ve her adayı ancak birbirinize yardım ederek geçersiniz. Tek klavyede (WASD ve ok tuşları), yan tutulan tek telefonda herkese bir tuş takımıyla ya da iki cihazda online, arkadaşının bağlantısıyla veya hızlı eşleşmeyle oynayın. Fener Adaları'nda elle yapılmış on bölüm, indirme yok.",
      howTo: [
        "Wick A ve D ile yürür, W ile zıplar. Drip ok tuşlarını kullanır. Yan tutulan telefonda Wick'in tuşları solda, Drip'inkiler sağda.",
        "Lav Wick'e, deniz Drip'e zarar vermez. Biri öbürünün havuzuna basarsa ikiniz de başa dönersiniz. Mor katran ikinizi de geri gönderir.",
        "Wick turuncu kıvılcımları, Drip mavi incileri toplar.",
        "Kapısını açmak ya da ışık köprüsünü yakmak için bir düğmeye basın. Çoğu zaman biri düğmede beklerken öbürü geçer.",
        "Wick bir buhar deliğinin üstünde durunca buhar yükselir ve Drip'i yukarı taşır. Bölümü bitirmek için herkes kendi kapısına girsin: Wick güneşli kapıya, Drip dalgalı kapıya.",
      ],
      tips: [
        "Konuşun: çoğu bölümde biriniz düğmede ya da buhar deliğinde beklerken öbürü ilerler.",
        "Öbürünün havuzu hiçbir zaman bir zıplamadan geniş değil: biraz koşup atlayın.",
        "Üç yıldız: eve varın, bütün kıvılcım ve incileri toplayın, bölümün süresini geçin.",
      ],
      faq: [
        ["Cinder Cove bir ateş ve su oyunu mu?", "Evet. GameLake için yapılmış özgün bir ateş ve su ortak oyunu: biriniz ateş, öbürü su ve herkes sadece kendi havuzlarından geçebilir."],
        ["İki cihazda oynayabilir miyiz?", "Evet. Online'ı seçip bağlantıyı arkadaşına gönder ya da yeni biriyle oynamak için hızlı eşleşmeyi kullan. Herkes kendi karakterini kendi cihazında oynar."],
        ["Tek telefonda iki kişi oynanır mı?", "Evet. Telefonu yan çevirin: Wick'in tuşları solda, Drip'inkiler sağda."],
        ["Cinder Cove, Fireboy and Watergirl'e benziyor mu?", "Fireboy and Watergirl gibi ateş ve su bulmacalarını seviyorsan Cinder Cove aynı havada: biri ateş biri su iki arkadaş, her birinin kendi havuzları, mücevherleri ve kapısı var. Kendi karakterleri ve bölümleri olan özgün bir oyun; o serinin parçası değil."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring, tarayıcıda oynanan ücretsiz, iki kişilik ortak bir platform oyunu. İki küçük fener ruhu Rosa ile Blu parlayan tek bir iple birbirine bağlı ve her çatı ancak ikiniz de fenerli kapıya varınca biter. Tek klavyede (WASD ve oklar), herkesin kendi düğmeleriyle tek telefonda ya da davet bağlantısıyla iki telefonda çevrim içi. Dört dünyada (Fenerli Çatılar, Saat Kulesi, Karlı Geçit ve Festival Gecesi) el yapımı 48 bölüm, indirme yok.",
      howTo: [
        "Rosa A ve D ile yürür, W ile zıplar, S ile çeker. Blu okları kullanır. Telefonda her biriniz ekranın bir yanını kullanır.",
        "İp kısa: gerilince sizi tutar ve sağlam zeminde duran, havadakini taşır.",
        "Pembe bloklar yalnızca Rosa'yı, mavi bloklar yalnızca Blu'yu taşır. Taş ikinizi de taşır. Pembe duvarlar Rosa'yı durdurur ama Blu'yu geçirir, mavi duvarlar tam tersi.",
        "Kapısını açmak ya da bir ışık köprüsünü yakmak için plakaya basın. Dikenler ikinizi de bölümün başına gönderir.",
        "Sağlam zeminde durup Çek'i basılı tutarak arkadaşınızı kendinize çekin, zıplayamayacağınız kadar yüksek bir duvardan bile. Bitirmek için ikiniz de fenerli kapıya girin, yolda üç yıldızı toplayın.",
      ],
      tips: [
        "Konuşun: çoğu bölümde biri beklerken, plakayı tutarken ya da ipi sabitlerken öbürü ilerler.",
        "Bir çıkıntıya yetişemediniz mi? Tırmanabilen önce çıksın, sonra öbürünü çeksin.",
        "İpte mi sallanıyorsunuz? Bir yıldıza doğru sallanmak için sola ya da sağa basın.",
      ],
      faq: [
        ["İki telefonda oynayabilir miyiz?", "Evet. Çevrim içi'yi seçin, bir masa açın ve bağlantıyı partnerinize gönderin: herkes kendi telefonunda oynar."],
        ["İki kişi tek telefonda oynayabilir mi?", "Evet. İki oyuncu'da her birinizin ekranın kendi yanında düğmeleri olur: yürü, zıpla ve çek."],
        ["Üç yıldızı nasıl alırım?", "İkiniz de kapıya girmeden önce bölümdeki üç yıldızı toplayın. Bazılarına yalnızca Rosa ya da yalnızca Blu ulaşabilir."],
        ["Festival Gecesi'nde neler yeni?", "Seni yukarı fırlatan balonlar (daha yükseğe sekmek için inerken Zıpla'yı basılı tut), fener köprülerini birkaç saniye yakan kâğıt fenerler ve kancalar: havadayken tutunmak için Çek'i basılı tut, partnerin altından karşıya sallanabilir."],
      ],
    },
    thisorthat: {
      intro:
        "Bu mu Şu mu oyununu partnerinle ücretsiz oyna: daha çok sevdiğin kartı seç, sonra partnerinin hangisini seçtiğini tahmin et. Birbirinizi ne kadar iyi tanıdığınızı öğrenmenin tatlı bir yolu ve çiftler için güzel bir oyun. Tek telefonda, bağlantıyla birlikte çevrimiçi oyna ya da her gün herkes için aynı beş soruluk Günün 5'ini dene. Beş pakette 100 soru: Günlük, Randevu, Seyahat, Yemek ve Hayaller.",
      howTo: [
        "Bir soru paketi (ya da Karışık) ve tur sayısı seç, sonra Başla'ya bas. Tek telefonda sırayla oynar, telefonu birbirinize verirsiniz; çevrimiçi oyunda herkes kendi telefonunu kullanır.",
        "Her turda daha çok sevdiğin karta dokun ve onayla. Seçimin açıklanana kadar gizli kalır.",
        "Sonra partnerinin hangi kartı seçtiğini tahmin et. Her doğru tahmin sana bir puan kazandırır.",
        "Açıklama ekranı iki seçimi de gösterir. Aynı seçimler tatlı bir an olur; farklı seçimler sorulacak yeni bir şeydir.",
        "Sonunda Hops ne kadar uyumlu olduğunuzu söyler ve konuşmaya değer bir konu önerir. Yeni sorular için Keşfetmeye devam'a dokun.",
      ],
      tips: [
        "Yanlış cevap yok. Farklı seçim hata değil, henüz duymadığın bir hikâyedir.",
        "Neden diye sor. Oyunun en güzel yanı her açıklamadan sonraki sohbettir.",
        "Normalde seçmeyeceğin bir paketi dene: Hayaller büyük cevaplar çıkarır, Randevu ise ilk buluşmada çok iyi gider.",
        "Günün 5'ini her akşam birlikte oyna: beş soru yaklaşık üç dakika sürer ve sorular her gün değişir.",
        "Uzak mesafe ilişkisi mi? Çevrimiçi bir masa kur ve bağlantıyı gönder. Birbirinizin cevaplarını aynı anda görürsünüz.",
      ],
      faq: [
        ["Bu mu Şu mu partnerle nasıl oynanır?", "Her tur iki kart gösterir. İkiniz de daha çok sevdiğinizi gizlice seçer, sonra diğerinin ne seçtiğini tahmin edersiniz. Açıklamadan sonra eşleşmeleri, sürprizleri ve kimin doğru bildiğini görürsünüz."],
        ["Çift olarak çevrimiçi oynayabilir miyiz?", "Evet. **Çevrimiçi**'yi seç, bir masa kur ve bağlantıyı partnerine gönder. Her biriniz kendi telefonunda oynarsınız ve iki cevap aynı anda açıklanır."],
        ["Günlük bir sürüm var mı?", "Evet. Günün 5'i her gün herkes için aynı olan beş yeni sorudur ve günlük serine sayılır. Aynı telefon seçeneğiyle tek telefonda birlikte oynayabilirsiniz."],
        ["Kaç soru var?", "Beş pakette 100 soru var: Günlük, Randevu, Seyahat, Yemek ve Hayaller. Bir oyunda 8 ya da 12 soru çıkar; oyun yakın zamanda gördüklerini tekrar etmez, böylece hep taze kalır."],
        ["Sık sık farklı şeyler seçersek ne olur?", "Bu kötü değil, iyi bir işaret. Farklı seçimler en ilginç kısımdır: her biri birbiriniz hakkında yeni öğrendiğiniz küçük bir şeydir."],
      ],
    },
    bingo: {
      intro:
        "Ücretsiz online tombala oyna: 90 toplu klasik tombala (3 sıralı kartlar) ya da 75 toplu Amerikan bingosu. Hops torbadan sayıları çeker, sen kartındakileri işaretler ve her ödülü ilk sen bağırırsın: 1. çinko, 2. çinko ve tombala. Hops ve arkadaşlarına karşı oyna, 8 kişiye kadar çevrimiçi oyna ya da yılbaşında evde oynamak için torbayı burada çekip kartları yazdır. Para yok, üyelik yok.",
      howTo: [
        "90 ya da 75 top, bir veya iki kart ve hızı seç, başla.",
        "Hops birkaç saniyede bir top çeker. Sayı kartındaysa işaretlemek için dokun (ya da Otomatik işaretle'yi aç).",
        "Sıradaki ödül yanar: önce 1. çinko, sonra 2. çinko ve tombala. Tamamlayınca büyük düğmeye herkesten önce dokun.",
        "Torba modu evdeki tombala için: topları çek, tabloyu TV'de göster, sayıları sesli okut ve altı kart yazdır.",
      ],
      tips: [
        "Hızlandıkça iki kartla oyna.",
        "Öğret, kaçırdığın sayıları ve ödül için eksik olanları gösterir.",
        "En az sayısı kalan sıraya odaklan: çinko için en iyi şansın o.",
        "Hops'un arkadaşları kazandıktan bir an sonra bağırır; hızlıysan ödül senin.",
      ],
      faq: [
        ["Tombala nasıl oynanır?", "Herkesin sayılı bir kartı vardır. Torbadan sayılar tek tek çekilir, herkes kartındakileri işaretler. Bir sırayı ilk tamamlayan çinko, kartın tamamını ilk dolduran tombala yapar."],
        ["Çinko ve tombala ne demek?", "Çinko, kartın bir sırasındaki beş sayının hepsinin çıkmasıdır; ilk çinko ve ikinci çinko ayrı ödüllerdir. Tombala ise karttaki 15 sayının hepsinin çıkmasıdır."],
        ["Arkadaşlarla çevrimiçi tombala oynanabilir mi?", "Evet. Çevrimiçi ve Arkadaşınla oyna'yı seç, bağlantıyı gönder. 8 kişiye kadar oynanır; masa sayıları çeker ve her ödülü kontrol eder."],
        ["Yılbaşında evde kullanabilir miyim?", "Evet. Torba modu sayıları çeker, tabloda gösterir, sesli okur ve kart yazdırır; evde ya da ofiste yılbaşı tombalası için idealdir."],
        ["Parayla mı oynanıyor?", "Hayır. Tamamen eğlence için: ücretsiz, parasız, bahissiz ve üyeliksiz."],
      ],
    },
    xmasquiz: {
      intro:
        "Yılbaşı Bilgi Yarışması'nı ücretsiz oyna: beş pakette 130 soru (Noel ve yılbaşı gelenekleri, Noel filmleri, Noel şarkıları, kış bilmeceleri ve emoji yarışması), her soruda dört cevap ve ek puan veren bir saat. Tek başına oyna, Parti modunda telefonu sofrada dolaştır, her gün Günlük beş soruyu çöz ya da aynı anda cevaplayan 8 arkadaşınla çevrimiçi oyna. Her cevapla birlikte ilginç bir bilgi gelir; üyelik ve indirme yok.",
      howTo: [
        "Bir paket seç: Noel ve yılbaşı, filmler, şarkılar, bilmeceler, emoji ya da karışık; 10, 15 veya 20 soru.",
        "Soruyu oku ve süre çubuğu bitmeden dört cevaptan birine dokun. Doğru cevap 100 puan, hıza göre 100 puana kadar ek puan.",
        "Her sorudan sonra doğru cevabı ve ilginç bir bilgiyi görürsün. Devam etmek için Sonraki soru'ya dokun.",
        "Parti modu: 2–6 kişi tek telefonda sırayla oynar, herkesin kendi soruları vardır. Çevrimiçi: herkes aynı soruyu aynı anda cevaplar, ilk doğru bilenler ek puan alır.",
      ],
      tips: [
        "Dokunmadan önce dört cevabı da oku: yanlışlar çoğu zaman çok benzer.",
        "Emoji yarışmasında emojileri sesli oku: genelde adı sırayla anlatırlar.",
        "Bilmeceler yılbaşında gördüğün bir şeyi anlatır: yılbaşı sabahı salonu düşün.",
        "Takıldın mı? Öğret düğmesi doğru cevabı ve hikâyesini gösterir (Günlük'te yoksun).",
      ],
      faq: [
        ["Yılbaşı için iyi bilgi yarışması soruları neler?", "İyi bir yarışma gelenekleri (Noel ağacı nerede başladı: Almanya), filmleri (Evde Tek Başına'da aile nereye uçar: Paris), şarkıları ve bilmeceleri karıştırır. Burada beş pakette 130 soru var, her birinde ilginç bir bilgi."],
        ["Aileyle nasıl oynanır?", "Parti'yi seç, 2–6 oyuncu belirle ve telefonu dolaştırın. Herkes kendi sorusunu cevaplar, en çok puanı alan kazanır. Ya da herkes kendi telefonundan Çevrimiçi oynasın."],
        ["Birlikte çevrimiçi oynanabilir mi?", "Evet. Çevrimiçi ve Arkadaşınla oyna'yı seç, bağlantıyı gönder; 8 kişiye kadar katılabilir. Herkes aynı soruyu aynı anda, kendi dilinde görür."],
        ["Her gün yeni soru var mı?", "Evet. Günlük her gün herkese aynı beş yeni soruyu sorar; puanları karşılaştırabilirsiniz."],
        ["Ücretsiz mi?", "Evet. Telefon, tablet ve bilgisayarda tarayıcıda ücretsiz; hesap ve indirme gerekmez."],
      ],
    },
    hopsketch: {
      intro:
        "2 ila 8 oyunculu ücretsiz resim tahmin oyunu Hopsketch'i oyna: her turda biri bir kelime seçip çizer, diğerleri onu yazmak için yarışır. Doğru yerde bildiğin harfler boşluklarını doldurur, kelimenin tamamını ilk yazan turu kazanır. Çevrimiçi arkadaşlar kendi telefon ya da bilgisayarından bir bağlantıyla katılır; tek cihazda cihazı elden ele verirsiniz. Süre, harf ipuçları ve sonda ödüller; üyelik ve indirme gerektirmeyen harika bir parti oyunu.",
      howTo: [
        "Çevrimiçi'yi ve Arkadaşınla oyna'yı seç, oyuncu, tur ve saniye sayısını belirle, bağlantıyı gönder. Herkes gelince ev sahibi başlatır (ya da Aynı cihaz'da oynayıp cihazı dolaştırın).",
        "Sıra sana gelince üç kelimeden birini seç: kolay, orta ya da zor. Zor kelimeler daha çok puan değerindedir.",
        "Süre bitmeden çiz. Harf ya da rakam yok! Kalem, keçeli kalem, doldurma, silgi, renkler ve üç boyut var.",
        "Diğerleri tahmin yazar. Doğru yerdeki harfler kendi boşluklarını doldurur ve birkaç puan getirir; kelimenin tamamını ilk yazan turu kazanır. Yanlış tahminleri herkes görür, yaklaştığında Hops sana gizlice söyler.",
        "Boşluklar kelimenin kaç harf olduğunu gösterir; sürenin yarısında ve çeyreği kaldığında herkese harf açılır. Herkes çizdikten sonra en yüksek puan kazanır.",
      ],
      tips: [
        "Önce büyük şekli çiz, sonra onu ele veren bir ayrıntı ekle: kulaklar ve bıyıklar bir daireyi kediye çevirir.",
        "Zor kelimelerde parçaları çiz: 'kumdan kale' bir kova kum ve bir kaledir.",
        "Tahmin edenler: yazmaya devam edin. Doğru yerdeki her harf boşluklarınızı doldurur, yanlış tahmin hiçbir şey kaybettirmez.",
        "Boşluklara bak: harf ve kelime sayısı seçenekleri çok daraltır.",
      ],
      faq: [
        ["Çiz ve tahmin et nasıl oynanır?", "Bir oyuncu gizli bir kelime alır ve harf ya da rakam kullanmadan çizer; diğerleri tahmin yazar. Doğru yerdeki harfler dolar, kelimenin tamamını ilk yazan turu ve en çok puanı kazanır. Herkes sırayla çizer."],
        ["Kaç kişi oynayabilir?", "2 ila 8 oyuncu. Çevrimiçi herkes kendi cihazında bir davet bağlantısıyla oynar. Tek cihazda çizen çizer, diğerleri sırayla tahminlerini aynı cihaza yazar."],
        ["Puanlar nasıl hesaplanır?", "Kelimeyi yazmak turu kazandırır: süre azaldıkça düşen en fazla 150 puan. Ondan önce doğru yerde bildiğin her harf 5 puan. Zor kelimeler puanı katlar, çizen de kazananın puanının yarısını alır."],
        ["Hopsketch ücretsiz mi?", "Evet. Telefon, tablet ve bilgisayarda tarayıcıda ücretsiz; hesap, indirme ya da oyun içinde reklam yok."],
        ["Arkadaşlarla çevrimiçi çizip tahmin edebilir miyim?", "Evet. Çevrimiçi'yi, sonra Arkadaşınla oyna'yı seç ve bağlantıyı ya da kodu gönder. Bir masaya 8 kişiye kadar katılabilir."],
      ],
    },
    hangman: {
      intro:
        "Adam Asmaca'yı ücretsiz online oyna: darağacındaki adam tamamlanmadan gizli kelimeyi harf harf tahmin et. Her kelime, Meyveler ya da Kuşlar gibi bir kategori ipucuyla gelir. Kolay seviyede 10, Normal'de 7, Zor'da 5 hata hakkın var; her gün yeni bir günlük kelime, aynı cihazda iki kişilik mod ve 2 ila 6 arkadaş için çevrimiçi masalar seni bekliyor.",
      howTo: [
        "Darağacının yanında her harf için bir taşı olan gizli bir kelime var. Üstteki kategori, kelimenin ne tür bir kelime olduğunu söyler.",
        "Klavyeden bir harfe dokun ya da yaz. Harf kelimede varsa, bulunduğu her boşlukta görünür.",
        "Yoksa bir parça daha çizilir: darağacındaki adamın başı, gövdesi, kolları ve bacakları (Kolay'da önce darağacı kurulur).",
        "Hata hakkın bitmeden kelimenin tamamını bul. Her turda bir ipucu senin için bir harfi açar; kesikli çizgiler kaç hakkın kaldığını gösterir.",
        "Daha az hata daha çok yıldız getirir. Günlük kelime o gün herkes için aynıdır; iki kişilik modda biri gizli bir kelime yazar, diğeri tahmin eder.",
      ],
      tips: [
        "Sesli harflerle başla: A, E ve İ çoğu kelimede vardır ve kelimenin şeklini hemen gösterir.",
        "Sonra K, L, R, N ve M gibi yaygın sessiz harfleri dene; Ğ, J ve F gibi nadir harfleri sona bırak.",
        "Kategoriyi kullan: birkaç harf göründüğünde, o gruptan boşluklara uyan kelimeleri düşün.",
        "Takıldın mı? Öğret'e dokun, Hops hâlâ uyan en çok kelimede geçen harfi önersin.",
      ],
      faq: [
        ["Adam asmaca nasıl oynanır?", "Bir oyuncu bir kelime düşünür ve her harf için bir boşluk çizer; diğeri harf tahmin eder. Doğru harf boşluklarına yazılır, yanlış harf çizime bir çizgi ekler. Çizim tamamlanmadan kelimeyi bulan kazanır."],
        ["Hangi harfle başlamak en iyisi?", "Sesli harflerle: A ve E, Türkçede en sık geçen harflerdir. Kelimenin şeklini en hızlı onlar gösterir."],
        ["Kaç hata hakkım var?", "Burada Kolay seviyede 10 (darağacı da çizilir), Normal'de ve günlük kelimede 7, Zor'da 5 hata hakkın var; Zor'da kollar ve bacaklar ikişer ikişer gelir."],
        ["Adam asmacayı arkadaşımla oynayabilir miyim?", "Evet. Aynı cihazda sırayla gizli kelime yazmak için 2 oyuncu'yu, 2 ila 6 kişiyle çevrimiçi oynamak için Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç: biri gizli bir kelime yazar, diğerleri sırayla harf tahmin eder ve kelime seçme sırası her turda bir sonraki kişiye geçer."],
      ],
    },
    wordladder: {
      intro:
        "Kelime Merdiveni'ni ücretsiz oyna: her seferinde tek bir harf değiştirerek başlangıç kelimesini hedef kelimeye çevir. Her adım gerçek bir kelime olmalı, örneğin KAL, KAR, KUR, KUŞ. Kolay seviyede 3, Orta'da 4, Zor'da 5 harfli kelimeler var; her gün yeni bir günlük merdiven ve arkadaşlarla yarış seni bekliyor.",
      howTo: [
        "Merdivenin altında başlangıç kelimesiyle başlarsın. Hedef kelime en üstte bekler.",
        "Kelimendeki bir harfe dokun, sonra klavyeden yeni harfini seç. Yeni kelime gerçekse bir sonraki basamak olur. İstersen kelimenin tamamını yazıp Gönder'e de basabilirsin.",
        "Her adımda tam olarak bir harf değiştir, diğer harflerin yeri değişmez. Listede olmayan bir kelime ya da birden fazla harf değişikliği kabul edilmez.",
        "Par, merdivenin en az kaç adımda çıkılabileceğidir. Hedefe par sayısında ulaşırsan üç yıldız alırsın; Geri al ile istediğin zaman bir adım geri dönebilirsin.",
        "Bir adım göster sıradaki basamağı senin yerine oynar ama bir yıldıza mal olur. Günlük merdiven 4 harflidir ve o gün herkes için aynıdır.",
      ],
      tips: [
        "Önce hedefe bak ve zaten tutan harfleri say. Farklı olan harfleri tek tek değiştir.",
        "Ünlüleri değiştirmek en zorudur. Ünlü değiştiren adımı erkenden planla.",
        "Takılırsan, doğru olan bir harfi bir adımlığına değiştir: küçük bir sapma çoğu zaman yolu açar.",
        "Hops'u dinle: her adımın seni hedefe yaklaştırıp yaklaştırmadığını söyler.",
      ],
      faq: [
        ["Kelime merdiveni nasıl oynanır?", "Başlangıç kelimesinden hedef kelimeye her seferinde tek bir harf değiştirerek gidersin ve aradaki tüm kelimeler gerçek olmalıdır. KAL'dan KUŞ'a: KAL, KAR, KUR, KUŞ."],
        ["Kelime merdivenini kim icat etti?", "Alice Harikalar Diyarında'nın yazarı Lewis Carroll, oyunu 1879'da \"Doublets\" adıyla yayımladı."],
        ["Kelime Merdiveni ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından ücretsiz oynarsın; indirme ve hesap gerekmez."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. Yarış'ı, sonra Arkadaşınla oyna'yı seçip bağlantı gönder. İkiniz de aynı merdiveni alırsınız ve hedefe ilk ulaşan kazanır."],
      ],
    },
    groups: {
      intro:
        "Kelime Grupları ücretsiz bir kelime bağlantı oyunu: on altı kelimenin içinde dörder kelimelik dört grup saklı, onları neyin bağladığını sen bulursun. Bazı kelimeler iki gruba da uyar, o yüzden kontrol etmeden önce düşün. Dört hatada tur biter. Kolaydan Zora seviyeler, her gün yeni bir Günlük tahta ve arkadaşına karşı yarışlar var.",
      howTo: [
        "On altı kelimeye bak ve ortak bir yanı olan dördünü bul: bir şeyin türleri, bir boşluğu dolduran kelimeler ya da saklı bir desen.",
        "Dört kelimeye dokun, sonra Kontrol et'e bas. Doğruysa grup adıyla renkli bir şerit olurlar.",
        "Her yanlış tahmin dört kırmızı raptiyenden birine mal olur. Dördünden üçü doğruysa Hops bir tane kaldığını söyler.",
        "Grupların dört seviyesi var: sarı (en kolay), yeşil, mavi ve pembe (kelime oyunu). Kolay ilk ikisini kullanır; Orta her birinden birini; Zor en çetrefillileri.",
        "Karıştır kelimelerin yerini değiştirir, çoğu zaman gözden kaçan bir bağı gösterir. Öğret ile Hops kalan en kolay grubu ve onun bir kelimesini söyler.",
      ],
      tips: [
        "Önce yalnızca tek bir gruba girebilecek bir kelime bul, grubu onun etrafında kur.",
        "Tuzaklara dikkat: beş kelime aynı gruba uyuyor gibiyse, biri başka bir gruptandır.",
        "Kelimeleri önüne ya da arkasına bir boşlukla söyle, örneğin ___ BALIĞI ya da BAŞ___.",
        "Uzun kelimelerin içine bak: hayvan, sayı ya da başka kelimeler saklıyor olabilirler. Pembe grup genellikle kelime oyunudur.",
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
        "Her gün dolu dolu 9×9 ızgarada ücretsiz bir bulmaca, istediğin zaman da yenileri: Kolay, Orta ve Zor. Izgara hep dolu; seviye yalnızca kelimelerin ve ipuçlarının zorluğunu değiştirir. Tek başına çöz, aynı ızgarada bir arkadaşınla yarış ya da birlikte doldurun.",
      howTo: [
        "Kolay, Orta ya da Zor'u seç ve Oyna'ya bas. Her seviyede aynı dolu 9×9 ızgara var; zor seviyeler az bilinen kelimeler ve kurnaz ipuçları kullanır.",
        "Bir kareye dokun ve ekrandaki ya da kendi klavyenle yaz. Aynı kareye tekrar dokunarak soldan sağa ile yukarıdan aşağı arasında geçiş yap.",
        "Bulunduğun kelimenin ipucu ızgaranın üstünde (bilgisayarda yanında) görünür. Oklarla ya da Tab ve Enter ile sonraki ipucuna geç.",
        "Kontrol et yanlış harfleri kırmızıyla gösterir, Göster bulunduğun kareyi doldurur, Kurşun kalem emin olmadığın harfleri gri yazar. Duraklatmak için saate dokun: geri gelene kadar ızgara gizlenir.",
        "Bitirmek için bütün kareleri doğru doldur. Arkadaşınla oyna sana bir masa kodu verir: Düello'da ikiniz aynı ızgarayı çözer, en hızlı kazanır; Birlikte'de tek ızgarayı yan yana doldurursunuz.",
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
        ["Bulmacaya nasıl başlanır?", "Tüm ipuçlarını bir kez oku, önce emin olduklarını doldur ve kısa kelimelerden başla. Her cevap kesişen kelimelere harf verir, böylece geri kalanı kolaylaşır."],
        ["Bulmacada nasıl daha iyi olunur?", "Her gün biraz çöz: Günlük bulmaca birkaç dakika sürer. Cevabı kendin bulmaya devam etmek için Göster'den önce Kontrol Et'i kullan, Kolay hızlı gelmeye başlayınca Zor'a geç."],
      ],
    },
    bubbleshooter: {
      intro:
        "Balon Patlatma oyununu ücretsiz oyna: parlayan fırlatıcıyla nişan al, duvardan sektir ve aynı renkten üç balonu birleştirip patlat. Sakin bir gece tahtasında sonsuz bölüm var; her bölümün kendi hedefi ve sınırlı sayıda atışı var: tahtayı temizle, mahsur kalan fenerleri kurtar, balon düşür ya da puan topla. Özel balonlar, oynayarak kazandığın güçlendiriciler ve bölüm başına üç yıldıza kadar. İndirme yok, telefona göre tasarlandı.",
      howTo: [
        "Nişan almak için fırlatıcının üstünde herhangi bir yere sürükle, atmak için bırak. Dokunmatik ekranda alttaki şeritte (ceplerin olduğu yerde) parmağını sağa sola kaydırıp orada da bırakabilirsin; böylece başparmağın nişan çizgisini hiç kapatmaz. Bilgisayarda ok tuşları nişan alır, boşluk tuşu atar.",
        "Balonun başka bir balona ya da tavana değdiği yere yapışır. Aynı renkten üç ya da daha fazlasını birleştir, patlasınlar. Tutunacak yeri kalmayan balonlar alttaki beş puan cebine düşer: 100, 250, 500, 250 ve 100 puan.",
        "Her bölüm üstte hedefini ve kalan atışlarını gösterir: tahtayı temizle, mahsur kalan fenerleri kurtar (balonlarını düşürerek), belli sayıda balon düşür ya da bir puana ulaş. Kazandığında elinde kalan atışlar bonus kazandırır.",
        "Sıradaki balonla değiştirmek için fırlatıcıya dokun (ya da S'ye bas). Yalnızca tahtada hâlâ olan renkler gelir.",
        "Özel balonlar yavaş yavaş gelir: bomba, gökkuşağı, yıldız, buz ve zincirli. Güçlendiricilerin (Ateş topu, Bomba, Gökkuşağı ve Uzun nişan) tahtanın altında durur: yüklemek için birine dokun ya da 1 ile 4 arasına bas.",
        "İleriki bölümlerde tavan birkaç atışta bir sıra iner (Zor'da ilk bölümden itibaren). Bir balon alttaki çizgiyi geçerse ya da hedefe ulaşmadan atışların biterse bölümü yeniden dene.",
      ],
      tips: [
        "Sadece patlatma, kes: büyük bir salkımın asılı durduğu birkaç balonu patlatırsan hepsi düşer ve düşen her balon patlayan bir balondan daha çok puan getirir.",
        "Salkımları ortadan düşür: balonlar aşağı yukarı asılı durdukları yerin altına düşer ve ortadaki cep 500 puan değerindedir.",
        "Komboyu sürdür. Bir şey patlatan her ardışık atış çarpanı iki katına kadar yükseltir; yani hiçbir şey patlatmayan bir atış sandığından pahalıdır.",
        "Duvarları kullan. Sektirme atış, balonunu engellerin arkasına ve düz atışla ulaşamayacağın boşluklara götürür.",
        "Buz balonlarını çöz, zincirlileri serbest bırak: onlara güvenmeden önce hemen yanlarında bir şey patlat.",
        "Güçlendiricileri gerçekten gereken bölümlere sakla: Patron bölümünün en kalın yerine atılan bir Ateş topu, kolay bir tahtadakinden çok daha değerlidir.",
        "Her rengin kendi sembolü var (kalp, yıldız, yaprak, damla, ay ve çiçek), yani şekle göre de eşleştirebilirsin. Takıldın mı? Öğret'e dokun, Hops en iyi atışı göstersin.",
      ],
      faq: [
        ["Balon Patlatma nasıl kazanılır?", "Atışların bitmeden ve hiçbir balon alttaki çizgiyi geçmeden bölümün hedefine ulaş. Hedef ne olursa olsun bütün tahtayı temizlemek her zaman kazandırır. Büyük grupları tutan balonlara nişan al: onlara asılı olan her şey bir anda düşer."],
        ["Kaç bölüm var?", "Sonu yok. Kolay, Orta ve Zor'un her biri 1, 2, 3 diye giden kendi bölüm yolculuğudur; ilerlemen ve yıldızların her biri için ayrı kaydedilir. Her bölüm bir şekilden (sıralar, kalp, elmas, kemer, sütunlar, zikzak, huni, halkalar ya da kanatlar) üretilir ve her oyuncu için aynıdır. Zorluk adım adım artar ve her 10. bölüm daha zorlu bir Patron bölümüdür."],
        ["Fenerleri nasıl kurtarırım?", "Fenerler hiçbir renkle eşleşmeyen balonların içinde mahsur kalmıştır. Birini kurtarmak için balonunu düşür: onu tavana bağlayan balonları patlat ya da kes, serbest kalsın. Fenerin kendisine değil, onu tutan şeye bak."],
        ["Özel balonlar ne yapar?", "Bomba, atışın ona değdiğinde ya da yanında bir şey patladığında çevresindeki iki halka balonu havaya uçurur. Gökkuşağı her renk grubuna katılır. Yıldız, ona hangi renkle vurursan o renkteki bütün balonları patlatır. Buz, yanında bir balon patlayıp onu çözene kadar eşleşmez. Zincirli, çevresindeki her şey kopsa bile yanında bir balon patlayana kadar tutunur."],
        ["Güçlendiricileri nasıl kazanırım?", "Birkaç tane ile başlarsın, fazlasını para ödeyerek değil oynayarak kazanırsın: bir bölümü ilk kez 3 yıldızla bitirince, her 5. bölümü bitirince ve Günlük'ü kazanınca. Ateş topu duvarlardan sekerek yolundaki bütün balonları yakıp geçer; Bomba düştüğü yerde patlar; Gökkuşağı dokunduğu bütün renk gruplarını patlatır; Uzun nişan 4 atış boyunca tam nişan çizgisini ve balonun düşeceği yeri gösterir."],
        ["Yıldızlar nasıl verilir?", "Bölümü kazanmak bir yıldız verir. Üstteki yıldız çubuğu ikinci ve üçüncü yıldız için gereken puanları gösterir. Büyük düşüşler, ortadaki cep, kombolar ve elinde kalan atışlar (her biri bonus getirir) üç yıldızı kazandırır."],
        ["Kolay, Orta ve Zor arasındaki fark ne?", "Kolay daha az renkle başlar, tam nişan çizgisini gösterir ve tavanı çok daha sonraya kadar indirmez. Orta ve Zor daha çok renk ve sırayla başlar, daha kısa bir nişan çizgisi gösterir; Zor'da tavan ilk bölümden itibaren birkaç atışta bir iner."],
        ["Günlük Balon Patlatma bölümü var mı?", "Evet. Günlük, her gün herkes için aynı olan özel bir bölümdür ve kendi sıralaması vardır. Kazanmak güçlendirici de getirir."],
        ["Balon Patlatma ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme, hesap ya da satın alma yok."],
        ["Renk körleri oynayabilir mi?", "Evet. Her balon renginin kendi sembolü de var, yani balonları şekle göre eşleştirebilirsin."],
      ],
    },
    watersort: {
      intro:
        "Su Sıralama (Water Sort) oyununu ücretsiz online oyna: Her kavanoz tek renk olana kadar renkli suyu cam kavanozlar arasında dök. Yüzlerce bölüm, günlük bulmaca, gerektiğinde fazladan kavanoz ve bir sonraki dökmeyi gösteren Öğret düğmesiyle sakin bir renk sıralama oyunu. İndirme yok, telefona göre yapıldı.",
      howTo: [
        "Bir kavanozu almak için ona dokun, sonra içine dökmek için başka bir kavanoza dokun.",
        "Su yalnızca aynı rengin üstüne ya da boş bir kavanoza dökülür. Üstteki rengin bütün katmanları, sığdığı kadar, birlikte dökülür.",
        "Her kavanoz 4 katman alır. Tek renkle dolan kavanoza altın tıpa takılır ve o kavanoz biter.",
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
    rivercrossing: {
      intro:
        "Nehri Geç oyununu ücretsiz online oyna: Tilkileri ve tavukları küçük bir tekneyle nehrin karşısına geçir, kimse yenmesin. Çiftçiyle tilkiden altı çifte uzanan yedi seviye, en az geçişe göre yıldız puanı, Günlük nehir ve sıradaki geçişi gösteren Öğret düğmesiyle sakin bir mantık bulmacası. İndirme yok, telefona göre yapıldı.",
      howTo: [
        "Herkes başlangıç kıyısında başlar (bilgisayarda solda, telefonda altta). Bir hayvanı tekneye bindirmek için ona dokun, teknedeyken tekrar dokunursan iner.",
        "Nehri geç'e bas. Tekne karşı kıyıya yüzer ve hayvanlar iner.",
        "Hiçbir kıyıda tilki sayısı tavuk sayısından fazla kalmasın, yoksa tavuklar yenir. Hops seni uyarır ve o geçiş sayılmaz.",
        "Tekne yalnızca birkaç hayvan taşır (kaç tane olduğu yazar) ve içinde kimse yokken yüzemez. İlk seviyede çiftçi kürek çeker, yani tekne boş da gidebilir; tilki tavukla, tavuk da mısırla yalnız kalmamalı.",
        "Herkesi sağdaki güvenli kıyıya ulaştır. Daha az geçiş daha çok yıldız getirir: Üç yıldız için mümkün olan en iyi sayıyı (hedef) yakala. Bir seviyeyi yıldızla bitirince sıradaki açılır.",
      ],
      tips: [
        "Her geçişten sonra yalnızca tekneye değil, iki kıyıya da bak: tehlike az önce ayrıldığın kıyıda da, yeni vardığın kıyıda da olabilir.",
        "Önce tilkileri taşımak çoğu zaman güvenlidir, çünkü tavuğu olmayan bir kıyıda istediğin kadar tilki durabilir.",
        "Bir hayvanı geri getirmek hata değildir. Neredeyse her çözümde iki kıyıyı da güvende tutmak için biri en az bir kez geri götürülür.",
        "Takıldın mı? Bir geçişi geri almak için Geri al'a ya da Öğret'e dokun: Hops en kısa bir çözümün sıradaki hayvanlarını tekneye bindirir ve nedenini söyler.",
        "4. seviye, Üç ve üç, klasik bulmacadır. Mümkün olan en iyi sonuç 11 geçiştir ve rehberimiz hepsini tek tek gösterir.",
      ],
      faq: [
        ["Nehri Geç nasıl oynanır?", "Hayvanlara dokunup tekneye bindir, Nehri geç'e bas ve herkesi karşı kıyıya ulaştır. Bir kıyıda tilkiler tavuklardan fazla olursa tavuklar yenir, o yüzden kimin gideceğini iyi seç."],
        ["Nehri Geç, Misyonerler ve Yamyamlar bulmacası mı?", "Evet. 4. seviye bu klasik bulmacadır; misyonerlerin yerinde tavuklar, yamyamların yerinde tilkiler var. Diğer seviyeler tilki, tavuk ve mısır bulmacası ile daha büyük teknelerle oynanan büyük versiyonlardır."],
        ["Her seviyenin çözümü var mı?", "Evet. Her seviye sen oynamadan önce bir çözücüyle denetlenir ve hedef, en kısa çözümündeki geçiş sayısıdır. Öğret her zaman hâlâ kazandıran bir geçişi gösterir ya da durumun çıkmaza girdiğini söyler."],
        ["Günlük nehir nasıl çalışır?", "Her gün herkes için aynı olan yeni bir nehir vardır ve kendi sıralaması bulunur. Gece yarısı değişir ve haftalarca tekrar etmez."],
        ["Nehri Geç ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve üyelik gerekmez."],
      ],
    },
    snake: {
      intro:
        "Yumuşak bir bahçe çiminde klasik yılan oyunu. Yılanı yönlendir, elma, böğürtlen ve altın armutları ye; kendi kuyruğunu ısırmadan olabildiğince uza.",
      howTo: [
        "Dönmek için tahtada parmağını kaydır, ok tuşlarını ya da WASD'yi kullan veya ekrandaki yön tuşlarına dokun.",
        "Elma ve böğürtlenler 10 puan değerindedir ve seni bir birim uzatır. Altın armut 50 puan değerindedir ve seni üç birim uzatır.",
        "Yemleri art arda hızlıca yiyerek ×5'e kadar çıkan bir kombo çarpanı topla.",
        "Kolay ve Orta'da kenarlardan geçip öbür taraftan çıkabilirsin. Zor'da kenarlar duvardır ve yılan en hızlı hâlindedir.",
        "Yılan kendini ısırdığında (ya da Zor'da duvara çarptığında) oyun biter. 10 uzunluğa ulaşırsan oyun galibiyet sayılır.",
      ],
      tips: [
        "Uzadıkça tahtanın dış kenarlarında dolaş, ortayı boş bırak.",
        "Dönüşünü yeme gelince değil, gelmeden önce planla; çoğu oyun hızlıyken yapılan keskin bir dönüşle biter.",
        "Altın armutlar uzun süre kalmaz. Onlara dar bir aralıktan değil, yol açıkken git.",
      ],
      faq: [
        ["Yılan oyununu telefonda oynayabilir miyim?", "Evet. Dönmek için tahtanın herhangi bir yerinde parmağını kaydır ya da ekrandaki yön tuşlarını kullan."],
        ["Yılan oyunu ücretsiz mi?", "Evet. İndirmeden tarayıcında ücretsiz oyna. En iyi skorun her hız için ayrı kaydedilir."],
        ["Hızlar arasındaki fark ne?", "Kolay yavaştır ve kenarlardan geçilebilir, Orta daha hızlıdır, Zor ise en hızlısıdır; kenarlar duvardır ve daha çok puan kazandırır."],
        ["Yılan Oyunu nasıl bitirilir?", "Yılan oyununun son bölümü yoktur: en yüksek puan için oynarsın, 10 uzunluğa ulaşmak galibiyet sayılır. Uzaklara gitmek için uzunken kenarlarda kal ve yemeğe gelmeden önce dön."],
        ["Kombo nasıl çalışır?", "Bir sonraki yemi öncekinden hemen sonra yersen çarpan ×5'e kadar çıkar. Çok beklersen ×1'e döner."],
      ],
    },
    tictactoe: {
      intro:
        "Yumuşak kil tahtada XOX: Hops'a karşı üç seviyede oyna ya da telefonu arkadaşına uzatıp aynı ekranda birlikte oynayın. XOX'u arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Sen beyaz tebeşir X'sin, Hops ise sarı tebeşir O ile oynar. Sırayla boş bir kareye birer işaret koyun.",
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
    karuta: {
      intro:
        "Hyakunin Isshu karutayı ücretsiz oyna: 100 klasik şiirden oluşan bir derlemeye dayanan Japon kart oyunu. Okuyucu bir şiir okur, sen de ikinci yarısını taşıyan karta Hops'tan önce dokunmaya çalışırsın. Romaji açıkken Japonca bilmesen de oynayabilirsin.",
      howTo: [
        "Her taraf kartlarını dizer (zorluğa göre 8, 12 ya da 15). Her kartta şiirin yalnızca ikinci yarısı kana ile yazılıdır.",
        "Okuyucu şiiri önce ilk, sonra ikinci yarısıyla okur. Bazı şiirlerin kartı masada yoktur: bunlar ölü kartlardır.",
        "Doğru karta Hops'tan önce dokun. Kart senin tarafındaysa masadan çıkar; Hops'un tarafından alırsan ona kendi kartlarından birini gönderirsin.",
        "Yanlış karta ya da ölü kart okunurken herhangi bir karta dokunmak hatadır: Hops sana bir kart gönderir ve o şiiri artık alamazsın.",
        "Kendi tarafını ilk boşaltan kazanır.",
      ],
      tips: [
        "Her şiir ilk birkaç sesinden sonra belli olur: bunlar belirleyici hecelerdir (kimariji). Öğrenmek için seçeneği aç.",
        "Yedi şiir daha ilk sesinde belli olur: mu, su, me, fu, sa, ho, se. Önce bunları öğren.",
        "Kolay'da ikinci yarıyı bekleyebilirsin; Zor'da Hops belirleyici hecelerin hemen ardından dokunur.",
      ],
      faq: [
        ["Hyakunin Isshu nedir?", "13. yüzyılda derlenen, 100 şairden birer şiir içeren bir derlemedir. Kart oyunu karuta, Japonya'da özellikle yılbaşında çok sevilir."],
        ["Japonca bilmem gerekir mi?", "Hayır. Romaji'yi aç; okuyucu da kartlar da şiirleri Latin harfleriyle gösterir."],
        ["Ölü kart nedir?", "Kartı masada olmayan şiirdir. Bunlar da okunur: görebildiğin bir şiir çıkana kadar hiçbir şeye dokunma."],
      ],
    },
    daifugo: {
      intro:
        "Japonya'da Daifugō (大富豪) diye bilinen kart oyunu Başkan'ı ücretsiz oyna. Her hamleyi daha güçlüsüyle geçerek kartlarını herkesten önce bitir, masayı 8 ile temizle ve devrimle sıralamayı tersine çevir. Üç rakibe karşı Kolay, Orta ya da Zor seviyede 3 veya 5 el oyna.",
      howTo: [
        "53 kart dört oyuncuya dağıtılır: 52 kart ve bir joker. İlk eli karo 3'ü olan başlatır.",
        "Açan oyuncu tek kart, aynı değerden bir grup (2-4 kart) ya da aynı renkten 3 veya daha fazla kartlık seri atar. Sonrakiler aynı şekli daha yüksek atmalı ya da pas geçmeli.",
        "3 en düşük, 2 en yüksek karttır; joker her kartın yerine geçer. Diğer herkes pas geçince masa temizlenir ve son atan yeniden açar.",
        "İçinde 8 olan her hamle masayı hemen temizler. Dörtlü bir devrim başlatır: bir sonrakine kadar düşük kartlar yüksekleri yener.",
        "İlk bitiren Başkan olur, ardından Başkan yardımcısı, Yoksul ve Dilenci. Sonraki elde Dilenci en iyi 2 kartını Başkan'a verip 2 kart alır; Yoksul ile Başkan yardımcısı 1 kart değişir.",
      ],
      tips: [
        "Tek düşük kartlarını, diğerleri hâlâ düşük oynarken erkenden at.",
        "Masayı geri almak için bir 2 ya da jokeri sakla.",
        "Oynanan jokerleri ve 2'leri say: bitince asların masaya hükmeder.",
      ],
      faq: [
        ["Başkan ile Daifugō aynı mı?", "Evet. Daifugō (大富豪) Japonca adıdır; başka yerlerde Başkan (President) diye bilinir."],
        ["8 ne yapar?", "İçinde 8 olan her hamle turu hemen bitirir ve yeniden sen açarsın."],
        ["Devrim nedir?", "Dörtlü atmak sıralamayı tersine çevirir: 3 en güçlü, 2 en zayıf kart olur, ta ki yeni bir devrime kadar."],
      ],
    },
    tarot: {
      intro:
        "Fransız Tarotu'nu ücretsiz oyna: fal tarotu değil, Fransa'daki kafe masalarının kart oyunu. 78 kartla (süvarili dört renk, 21 koz ve Excuse) bir oyuncu kontrat alır ve diğerlerine karşı oynayarak oudler'larının istediği puanı toplamaya çalışır. 3, 4 ya da 5 kişi Hops'a karşı veya arkadaşlarınla çevrim içi.",
      howTo: [
        "Herkes aynı sayıda kart alır (3 kişide 24, 4'te 18, 5'te 15); birkaç kart ortada kapalı durur: köpek.",
        "Sırayla Petite, Garde, Garde sans ya da Garde contre teklif edilir, her seferinde daha yüksek, ya da pas geçilir. En yüksek teklif veren tek başına diğerlerine karşı oynar (5 kişide bir papaz çağırır, o kartı tutan onunla oynar).",
        "Petite veya Garde'da alan köpeği açar, eline alır ve aynı sayıda kartı ayırır: papaz ve oudler olmaz.",
        "Açılan rengi takip et. Yoksa koz atmalısın, mümkünse daha yüksek; koz da yoksa istediğini oyna. Excuse her zaman oynanabilir.",
        "Sonunda alan puanlarını sayar. Oudler'lar (koz 1, koz 21 ve Excuse) hedefi belirler: hiç yoksa 56, birle 51, ikiyle 41, üçüyle 36 puan.",
      ],
      tips: [
        "Koz ve oudler'a göre teklif ver: 4 kişide bir iki oudler'la on kadar koz iyi bir Garde'dır.",
        "Savunmada puanlarını kendi tarafının aldığı ellere ver.",
        "Koz 1'i koru: karşı tarafa düşerse alan bir oudler kaybeder.",
      ],
      faq: [
        ["Bu fal tarotu mu?", "Hayır. Fransız Tarotu 78 kartlık bir desteyle oynanan bir el alma oyunudur; burada kimse fal bakmaz."],
        ["Puanlar nasıl sayılır?", "Oudler ve papazlar 4,5, kızlar 3,5, süvariler 2,5, valeler 1,5, diğerleri 0,5: toplam 91. El 25 artı fark, çarpı kontrat değerindedir."],
        ["Avuç nedir?", "Çok kozun varsa ilk kartını oynarken gösterebilirsin: eli kazanan tarafa 20, 30 veya 40 puan."],
        ["5 kişi nasıl oynanır?", "Herkesin 15 kartı, köpeğin 3 kartı olur. Alan bir papaz çağırır; o kartı tutan gizlice onunla oynar."],
      ],
    },
    koikoi: {
      intro:
        "Hanafuda'nın (Japon çiçek kartları) iki kişilik klasiği Koi-Koi'yi ücretsiz oyna. Aynı ayın kartlarını eşleştir, yaku denen setleri topla ve bir set yaptığında karar ver: durup puanı al ya da koi-koi deyip daha fazlası için devam et. Hops'a karşı Kolay, Orta ya da Zor seviyede 3, 6 veya 12 ay oyna.",
      howTo: [
        "48 kart 12 ayın çiçeklerini gösterir, her aydan dört kart. Her oyuncu 8 kart alır, 8 kart da masaya açık konur.",
        "Sıran gelince elinden bir kart oyna. Masada aynı çiçekten (aydan) bir kart varsa ikisini de alırsın; iki kart eşleşirse birini seçersin; üç kart eşleşirse dördünü alırsın. Yoksa kartın masada kalır.",
        "Sonra destenin üstündeki kart açılır ve aynısını yapar.",
        "Aldığın kartlar setleri (yaku) oluşturur: Üç Işık, Yonca-Geyik-Kelebek, kırmızı şiir kurdeleleri, mavi kurdeleler, 5 hayvan, 5 kurdele, 10 sade ve daha fazlası.",
        "Yeni bir set yaptığında seçersin: Dur ve puanı şimdi al ya da Koi-koi deyip devam et. Koi-koi'den sonra Hops önce puan alırsa sana hiçbir şey kalmaz. 7 puan ve üstü iki kat sayılır.",
      ],
      tips: [
        "Işıklar ve sake kâsesi en değerli kartlardır: alabildiğin her an al.",
        "Hops'un kartlarına bak: bir set için bir kartı eksikse o kartı al ya da masaya bırakma.",
        "Puanın azken erken koi-koi de; Hops bir sete yakınsa ya da elin bitiyorsa dur.",
      ],
      faq: [
        ["Koi-Koi nasıl oynanır?", "Masadan aynı aydan bir kart almak için kart oyna, sonra desteden kart aç ve aynısını yap. Yaku topla ve bir tane yaptığında dur ya da koi-koi de."],
        ["Koi-koi ne demek?", "«Gel gel» demektir: daha fazla puan için devam edersin. Rakip senden önce puan alırsa o ay hiçbir şey alamazsın."],
        ["En iyi yaku hangileri?", "Beş Işık (10 puan), Dört Işık (8), Yağmurlu Dört Işık (7), ardından Üç Işık, Yonca-Geyik-Kelebek ve kurdele setleri (her biri 5)."],
        ["Para ile mi oynanır?", "Hayır. Burada Koi-Koi yalnızca puan için Hops'a karşı oynanır. Hiçbir şey yatırılmaz ya da satın alınmaz."],
      ],
    },
    gomoku: {
      intro:
        "Japonların beşli oyunu Gomoku'yu (五目並べ) ücretsiz online oyna. Sırayla 15×15'lik tahtaya taş koyun; beş taşı ilk yan yana getiren kazanır. Hops'a karşı Kolay, Orta ya da Zor oyna, aynı cihazda bir arkadaşınla ya da bağlantı gönderip online oyna.",
      howTo: [
        "Tahtada 15 × 15 nokta var. Bir taraf siyahla, diğeri beyazla oynar; siyah başlar.",
        "Sırayla boş bir noktaya bir taş koyun. Taşlar yer değiştirmez ve alınmaz.",
        "Beş taşı kesintisiz bir sıraya ilk dizen kazanır: yatay, dikey ya da çapraz. Burada altı ya da daha fazlası da kazandırır (serbest kurallar).",
        "Tahta beşli olmadan dolarsa oyun berabere biter.",
        "Telefonda ilk dokunuş taşını gösterir, ikincisi yerleştirir; böylece parmağın kayarsa oyunu kaybetmezsin. Fareyle tek tık yeter.",
      ],
      tips: [
        "Ortaya yakın başla: oradaki taş her yöne beşliye uzanabilir.",
        "Rakibin açık üçlüsüne dikkat et (iki ucu boş üç taş). Bir ucunu hemen kapat, yoksa durdurulamayan açık dörtlüye döner.",
        "Açık dörtlü kazanır: tamamlamak için iki yer vardır ve yalnızca biri kapatılabilir.",
        "En güçlü saldırı çifte tehdittir; örneğin tek taşla bir dörtlü ve bir açık üçlü. İki çizginin kesiştiği noktaları ara.",
        "Takıldın mı? Öğret'e dokun: Hops iyi bir nokta gösterir ve nedenini söyler, örneğin bir üçlüyü kapatmak ya da dörtlü yapmak.",
      ],
      faq: [
        ["Gomoku nasıl kazanılır?", "Beş taşını kesintisiz bir sıraya ilk dizen kazanır: yatay, dikey ya da çapraz. Burada altı ya da fazlası da kazandırır."],
        ["Gomoku'da kim başlar?", "Her zaman siyah başlar. Hops'a karşı renkler her oyundan sonra değişir, böylece ilk hamle sırayla size düşer."],
        ["Açık üçlü nedir?", "İki ucu boş, yan yana üç taşın. Bir taş daha engellenemeyen açık dörtlü yapar, bu yüzden açık üçlüye hemen cevap vermek gerekir."],
        ["Gomoku beşli oyunuyla aynı mı?", "Evet. Gomoku Japoncada 'beş taş sırada' demektir. Gobang ya da renju diye de bilinir (renju siyaha ek kurallar getirir)."],
        ["Gomoku'yu arkadaşımla oynayabilir miyim?", "Evet. Aynı telefon ya da bilgisayarda oynamak için 2 oyuncu'yu, bir arkadaşına bağlantı göndermek için Çevrimiçi'ni seç."],
      ],
    },
    connect4: {
      intro:
        "Kaplumbağa Hops'a ya da bir arkadaşına karşı ücretsiz online 4 Taş. Pullarını bırak, rakibini engelle ve dördü yan yana getiren ilk kişi sen ol. Birçok kişinin Connect 4 olarak bildiği klasik oyun. 4 Taş'ı arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Pul bırakmak için bir sütuna dokun. Pul, en alttaki boş yere düşer.",
        "Sen kırmızı pullarla, Hops sarı pullarla oynar. Sırayla birer pul bırakın.",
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
    towerdefense: {
      intro:
        "Tower Defense'i 3D olarak ücretsiz online oyna. İskeletler yıkık kapılardan çıkıp altıgen bir adanın yollarından kalene yürür. Yolun yanındaki çimen altıgenlerine okçu, mancınık, büyücü ve şövalye kur, gelen altınla onları geliştir ve kaleyi son dalgaya kadar koru. El yapımı on iki harita sırayla açılır; her birinin kendi nehirleri, köprüleri, tepeleri ve ormanları vardır. Kolay, Normal veya Zor oyna, üç yıldız için canlarını koru ya da bir haritayı online bir arkadaşınla birlikte savun.",
      howTo: [
        "Bir harita ve zorluk seç. Kolay 20 can ve daha çok altın verir, Normal klasik oyundur, Zor ise 10 can ve daha zorlu dalgalar getirir.",
        "Yolun yanındaki bir çimen ya da tepe altıgenine dokun ve bir kule seç: Okçular (tek iskelete hızlı atış), Mancınık (kalabalığa yavaş taşlar), Büyücü (kalkanı delen ve yavaşlatan büyü) ya da Şövalyeler (yola iner, iskeletleri durdurur ve savaşır).",
        "Hazır olunca İlk dalgayı başlat'a bas. Düşen her iskelet altın verir; kaleye ulaşan her iskelet bir can götürür, Kemik Lordu ise beş.",
        "Bir kuleye dokunup onu iki kez geliştirebilir ya da maliyetinin %70'ine satabilirsin. Sonraki dalga kısa bir aradan sonra kendiliğinden gelir; erken gönderirsen ek altın kazanırsın.",
        "Haritayı kazanmak için bütün dalgalara dayan. Üç yıldız için canlarının en fazla onda birini kaybet; bir haritayı kazanınca sonraki açılır.",
      ],
      tips: [
        "Yolun döndüğü yerlere kur. Virajın iç tarafındaki bir kule aynı iskeletleri düz yoldakinin iki katı süre görür.",
        "Kuleleri karıştır. Kalkanlılar oka ve taşa dayanıklıdır, bu yüzden ölü çağıranların geldiği ilk dalgadan itibaren bir iki büyücü kulesi işe yarar.",
        "Şövalyeleri en iyi atıcılarının hemen önüne koy: iskeletin durup savaştığı her saniye kulelerinin vurduğu bir saniyedir.",
        "Tepeler kulelere %20 daha fazla menzil verir; takıldığında Hops'un ipucundaki altın halka en çok yolu kapsayan altıgeni gösterir.",
        "Yayılmadan önce geliştir. 3. seviye bir okçu iki yeni okçudan fazla vurur ve yol kenarında yer kaplamaz.",
      ],
      faq: [
        ["Bu Tower Defense oyunu ücretsiz mi?", "Evet. Telefonda, tablette ve bilgisayarda tarayıcıda çalışır; indirme, üyelik ve satın alma yoktur."],
        ["Her kule ne yapar?", "Okçular tek iskelete hızlı ok atar, mancınık düştüğü yerdeki herkese vuran yavaş taşlar atar, büyücünün büyüsü kalkanları deler ve yavaşlatır, şövalyeler yolu kapatıp savaşır. Büyü ölü çağıranlara iki kat vurur."],
        ["Ölü çağıranlar nedir?", "Kırmızı şapkalı iskelet büyücüler; birkaç saniyede bir yakınlarındaki düşmüş iskeletleri kaldırırlar. Önce onları indir, en iyisi bir büyücü kulesiyle."],
        ["Üç yıldızı nasıl alırım?", "Haritayı canlarının en fazla onda birini kaybederek kazan: Kolay ve Normal'de iki, Zor'da bir can. Her harita her zorluk için en iyi yıldızlarını saklar."],
        ["Tower Defense'i bir arkadaşımla oynayabilir miyim?", "Evet. Başlangıç kartında Birlikte savunun'u seç ve bağlantıyı gönder. Aynı adada ortak altınla kule kurarsınız; sonraki dalgayı ikiniz de gönderebilirsiniz."],
        ["Haritaların hepsi aynı mı?", "Hayır. On iki harita dörder haritalık üç dünyada. Yeşil Çayırlar'da tepelerdeki kuleler %20 daha uzağa yetişir; Buzlu Geçit'in buzlu yollarında iskeletler %8 daha hızlı yürür ama daha fazla altınla başlarsın; Sonbahar Yaylaları'nda tepelerdeki kuleler %40 daha uzağa yetişir, yani yüksek zemin çok değerlidir."],
      ],
    },
    dirtflip: {
      intro:
        "Dirt Flip'i oyna: 3D, ücretsiz bir motor oyunu. Kros motorunu tahta rampalar, boşluklar, sandıklar, kütükler ve variller arasından başlangıç çizgisinden bitiş kemerine kadar sür. İki tekerin üstüne inmek için geriye ve öne yaslan, havada takla atıp saatinden süre düş, iki dünyadaki 20 bölümün her birinde üç yıldıza kadar kazan: sabah güneşinde Çam Sırtı ve gün batımında Altın Saat. Her gün yeni bir günün pisti ve aynı bölümde bir arkadaşınla yarıştığın bir Kapışma var.",
      howTo: [
        "İlerlemek için gaza basılı tut: telefonda mercan rengi GAS düğmesi, klavyede ↑ ya da W. Diğer düğmeyle, ↓ ya da S ile fren yap.",
        "← ya da A ile geriye (telefonda soldaki ‹ › düğmeleri), → ya da D ile öne yaslan. Havada bütün motor döner; yerde gaza basarken geriye yaslanırsan şaha kalkar, kütüklerin ve sandıkların üstünden atlarsın.",
        "İki tekerle toprağa ya da rampaya in. Sürücünün başı ya da sırtı bir yere çarparsa düşersin ve geçtiğin son sarı bayraktan devam edersin.",
        "Havada attığın ve temiz indiğin her tam tur süreden 1,5 saniye düşer. Bölümü bitirmek için bitiş kemerinden geç.",
        "Yıldız için hızlı bitir: bitiş kartı her bölümde üç ve iki yıldızın sürelerini gösterir. Bir bölümü bitirmek sonrakini açar.",
      ],
      tips: [
        "Rampalarda gazı bırakma: yavaş kalkış inişe yetmez, çukura düşersin.",
        "İniş rampasının açısına uy: aşağı inen rampada burnu biraz aşağı ver.",
        "Taklayı sadece büyük atlayışlarda dene. Bir takla için havada neredeyse bir saniye gerekir.",
        "Sandıklara fazla hızlı geliyorsan önce fren yap, tahtadan çık ve hafifçe geriye yaslanarak öbür taraftan in.",
        "Takıldın mı? Hops'a dokun: hayaleti yanında sürer ve ne zaman yaslandığını gösterir (o tur alıştırma sayılır).",
      ],
      faq: [
        ["Dirt Flip ücretsiz mi?", "Evet. Telefonda, tablette ve bilgisayarda tarayıcıda çalışır; indirme, kayıt ve satın alma yok."],
        ["Motorla nasıl takla atılır?", "Havadayken geriye (ya da öne) yaslanmayı basılı tut. Bastıkça motor döner; tekerler önce değsin diye inişten biraz önce bırak."],
        ["Düşünce ne olur?", "Sürücü düşer ve bir saniye sonra son kontrol bayrağına dönersin. Saat işlemeye devam eder; düşmek süreye mal olur ama bölüme değil."],
        ["Telefonda oynanır mı?", "Evet. Telefonu yan çevir: gaz ve fren sağ başparmağının, yaslanma düğmeleri sol başparmağının altında."],
        ["Bir arkadaşımla yarışabilir miyim?", "Evet. Başlangıç kartında Kapışma'yı seç ve bağlantıyı gönder. İkiniz aynı bölümü aynı anda sürersiniz, bitişe ilk varan kazanır."],
        ["Günün pisti nedir?", "Herkes için aynı olan günde bir bölüm; tek deneme hakkın var. Süren günlük sıralamaya girer."],
      ],
    },
    goose: {
      intro:
        "Kaz Oyunu'nu 3D olarak ücretsiz oyna. Altmış üç kare bir adadaki tepeye sarmal şekilde kaleye çıkar. İki zar at, yolda ilerle ve Hops ile arkadaşlarına karşı 63. kareye koş. Kazlar seni uçurur; köprü, han, kuyu, labirent, kule ve fırtına yolunu değiştirir. 1-3 rakibe karşı, aynı cihazda 2-4 kişi ya da bir bağlantıyla online oyna.",
      howTo: [
        "Zar at düğmesine bas. Zarlar yola düşer ve piyonun toplam kadar kare kare ilerler.",
        "Kazlar 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 ve 59. karelerin yanındadır: oraya gelirsen aynı sayı kadar tekrar uçarsın.",
        "6 köprüdür ve 12'ye geçirir. 19 handır: bir tur beklersin. 31 kuyudur: başkası düşene ya da üç tur geçene kadar çıkamazsın.",
        "42 labirent seni 30'a döndürür. 52 kule iki tur kilitler. 58 fırtına seni 46'ya savurur.",
        "Başka bir piyonun karesine gelirsen o, senin çıktığın kareye döner. 63'e ulaşan ya da geçen kazanır.",
      ],
      tips: [
        "Seçim yok: her şeyi zar belirler, herkes için adil.",
        "Kalabalık oyunda kuyu daha az korkutur: başkası düşerse kurtulursun.",
        "Online oynamak için Online, Arkadaşla oyna'yı seç ve bağlantıyı paylaş. Dört kişiye kadar.",
      ],
      faq: [
        ["Kaz Oyunu nasıl oynanır?", "İki zar atılır ve toplam kadar ilerlenir. Kazlar aynı sayı kadar tekrar uçurur; köprü, han, kuyu, labirent, kule ve fırtına yolu değiştirir. 63'e ilk ulaşan kazanır."],
        ["Arkadaşlarla online oynanır mı?", "Evet: Online, Arkadaşla oyna'yı seç ve bağlantıyı gönder. 2-4 oyuncu."],
      ],
    },
    isolation: {
      intro:
        "Abluka oyununu ücretsiz online oyna. Her hamle iki adımdır: taşını sekiz yönden birine bir kare oynat, sonra boş bir kareyi oyunun sonuna kadar kapat. Tahta her hamlede daralır ve sırası geldiğinde hareket edemeyen kaybeder. Hops'a karşı Kolay, Normal ya da Zor seviyede oyna, arkadaşınla aynı ekranda oyna ya da bir bağlantı gönderip online oyna. Maç tek set, 3 set ya da 5 set üzerinden olabilir.",
      howTo: [
        "Tahtada taş bir tepside 7 × 7 beyaz kare var. Ayçiçeği sarısı taşın alt sıranın ortasından, deniz yeşili taş üst sıranın ortasından başlar.",
        "Sıran geldiğinde koyu noktalardan birine dokunup taşını bir kare oynat: yana, ileri, geri ya da çapraz; diğer taşın olmadığı açık bir kareye.",
        "Sonra tahtada istediğin boş kareye dokunup onu kapat. Kare koyu bir çukura düşer ve oraya bir daha kimse basamaz.",
        "Sırası gelen oyuncunun taşının yanında hiç açık kare kalmadıysa abluka altındadır ve seti kaybeder. Yeterince set alan maçı kazanır.",
      ],
      tips: [
        "Başta ortada kal. Açık alanda sekiz çıkışın olur; kenarda beş, köşede yalnızca üç.",
        "Can alıcı yeri kapat: en iyi kare genelde rakip taşın hemen yanında, kaçmak için ihtiyaç duyacağı karedir, uzaktaki bir kare değil.",
        "İki tarafı da say. Oynamadan önce kaç çıkışın kalacağına ve kapatmandan sonra rakibin kaç çıkışı olacağına bak.",
        "Duvarlara dikkat et. Çukurlar tahtayı ikiye böldüğünde genelde büyük tarafta kalan kazanır; büyük taraf için savaş.",
      ],
      faq: [
        ["Abluka nedir?", "Abluka, yıllarca ahşap kutu oyunu olarak satılan bu oyunun Türkçe adıdır: küçük bir tahtada iki taş, her hamlede bir adım ve bir kapatma, ta ki biri kuşatılana dek. Dünyada Isolation adıyla da bilinir."],
        ["Taşlar vezir gibi uzağa gidebilir mi?", "Hayır. Abluka'daki gibi her taş her hamlede sekiz yönden birine tam bir kare gider."],
        ["Oyun berabere bitebilir mi?", "Hayır. Her hamle bir kareyi kapattığı için sonunda biri mutlaka abluka altında kalır. Bir hamle iki taşı birden kapatırsa o hamleyi yapan kazanır."],
        ["Hops ne kadar güçlü?", "Kolay'da rastgele oynar ve gelişigüzel kapatır, Normal'de bir hamle ilerisine bakar, Zor'da birkaç hamle ilerisini hesaplar. En iyi hamleyi görmek için Öğret'e bas; oyun o zaman antrenman sayılır."],
        ["Arkadaşımla online oynayabilir miyim?", "Evet. Online'ı, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Hızlı eşleşme bekleyen başka birini bulur. Kendi taşın ekranında hep aşağıdadır."],
      ],
    },
    reversi: {
      intro:
        "Reversi'yi Hops kaplumbağaya ya da aynı ekranda bir arkadaşına karşı ücretsiz oyna. Siyah taşlarınla Hops'un beyaz taşlarını sıkıştır, onları kendi rengine çevir ve oyunu tahtada en çok taşla bitir. Kolay, Orta ve Zor seviyeler; ayrıca iyi bir hamleyi gösterip nedenini anlatan bir Öğret düğmesi var. Reversi'yi arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Tahta 8×8 karelik yeşil bir çuhadır ve ortada her renkten ikişer olmak üzere dört taşla başlar. Sen siyahlarla oynar ve ilk hamleyi yaparsın; Hops beyazlarla oynar.",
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
        "Arkadaşınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Arkadaşın bağlantıyı açar açmaz oyun başlar. Bağlantıyı göndermeden önce süreyi sen seçersin: 1, 3 + 2, 5, 10, 10 + 5 ya da 30 dakika; arkadaşın bunu ilk hamleden önce görür. Renkler her oyunda değişir; hızlı eşleşmede herkesin 10 dakikası olur ve her hamlede 5 saniye eklenir. Beraberlik teklif edebilir ya da oyunu terk edebilirsin. Hızlı eşleşme seni rakip arayan bir sonraki kişiyle eşleştirir; 20 saniye içinde kimse gelmezse yerine Hops oturur.",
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
        "Hops adlı kaplumbağaya karşı üç seviyede ya da aynı ekranda bir arkadaşına karşı ücretsiz online dama oyna. Burada klasik 8×8 Amerikan daması (İngiliz daması) oynanır: taşlar çapraz gider, almak zorunludur, art arda alma ve dama çıkarma vardır. Damayı arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
      howTo: [
        "Sen alttaki siyah taşlarla oynarsın ve ilk sen başlarsın; Hops fildişi taşlarla oynar. Taşlar yalnızca koyu kırmızı karelerde durur.",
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
        "Kızma Birader'i ücretsiz online oyna: kaplumbağa Hops ve arkadaşlarına karşı ya da telefonu elden ele vererek 2-4 kişi. Zarı at, dört taşını tahtada ilerlet ve herkesten önce eve sok. Kızma Birader'i arkadaşlarınla online da oynayabilirsin, 2 ile 4 kişi: bir bağlantı gönder, telefondan ya da bilgisayardan katılsınlar.",
      howTo: [
        "1-3 bota karşı oynamak için Kolay, Orta ya da Zor'u, aynı cihazda 2-4 kişi oynamak için Arkadaşlar'ı seç. Oyuncu sayısını seçip Başla'ya dokun.",
        "Zar atmak için zara dokun. Bir taşı başlangıç alanından başlangıç karesine çıkarmak için 6 atman gerekir.",
        "Parlayan bir taşa dokun, zar kadar ilerlesin. Tek bir hamle varsa taş kendiliğinden gider.",
        "6 atarsan tekrar atarsın, ama üst üste üç 6 sıranı kaybettirir. Rakip taşın üstüne gelirsen onu başlangıç alanına geri yollarsın. Yıldızlar ve başlangıç kareleri güvenlidir.",
        "Tahtanın etrafını bir kez dolaş, sonra kendi renkli ev yoluna gir. Eve girmek için tam sayı gerekir. Dört taşını ilk eve sokan kazanır.",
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
        ["Kaç kişi oynayabilir?", "İki ile dört kişi. 1, 2 ya da 3 bota (Hops, ördek Pip ve salyangoz Shelly) karşı oyna ya da Arkadaşlar'ı seçip cihazı sırayla verin."],
        ["Botlar ne kadar iyi oynuyor?", "Kolay'da neredeyse rastgele oynarlar, Orta'da mantıklı oynarlar ama ara sıra hata yaparlar, Zor'da ise her zaman taş yemeyi, güvenli kareleri ve eve en kısa yolu ararlar."],
        ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ya da hesap gerekmez. Yarıda bırakırsan oyunun kaydedilir."],
        ["Kızma Birader'i arkadaşlarımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı mesajla gönder. Arkadaşın bağlantıya dokunur ve oyun telefonunda ya da bilgisayarında başlar. Bir masada dört kişiye kadar oynanır. Hızlı eşleşme sana rastgele bir rakip bulur; insanlara karşı kazandığın oyunlar Çevrimiçi sıralamasına yazılır."],
        ["Online oynamak için hesap gerekiyor mu?", "Hayır. Ücretsiz ve üyelik yok: GameLake her oyuncuya otomatik olarak bir misafir adı verir. Açık sohbet yok, sadece birkaç sevimli emoji var. İstersen ilerlemeni başka bir cihazda sürdürmek için sonradan hesap açabilirsin."],
      ],
    },
    dominoes: {
      intro:
        "Kaplumbağa Hops'a karşı ücretsiz online domino oyna. Çift altılı setle klasik çekmeli domino: uçları eşleştir, elini ondan önce bitir ve 100 puana ulaş; Kolay, Orta ya da Zor. Taş çekmeden mi oynamak istersin? Bloklu dominoya geç. Telefona göre yapıldı, indirme yok. Dominoyu arkadaşınla online da oynayabilirsin: bir bağlantı gönder, telefondan ya da bilgisayardan katılsın.",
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
        "Uzay Kayaları ücretsiz bir uzay oyunu: Neon ışıklı bir uzay gemisini derin uzayın yıldızlı göğünde uçur ve kayalar sana çarpmadan onları parçala. Büyük kayalar ortanca parçalara, ortancalar küçüklere bölünür; uçan daireler de gelip sana ateş eder. Telefonda ya da bilgisayarda oyna, günlük dalgayı dene ya da bir arkadaşınla online yarış.",
      howTo: [
        "Sol ve sağ oklarla (ya da A ve D) dön, yukarı okla (ya da W) uç, Boşluk ile ateş et. Telefonda Nişan (ateş etmek istediğin yere gökyüzünde dokun, geminiz kendisi döner ve ateş eder) ya da Kumanda (solda dönme ve uçma, sağda Ateş) seç.",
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
        ["Bu orijinal atari oyunu mu?", "Hayır. Uzay Kayaları, 1979'un klasik atari oyunu Asteroids tarzında GameLake'in kendi oyunu; kuralları benzer: kayma, kenarlardan geçme, bölünen kayalar, uçan daireler ve fazladan gemiler."],
        ["Her kaya kaç puan?", "Büyükler 20, ortancalar 50, küçükler 100 puan. Uçan daireler 200 (büyük) ya da 1.000 (küçük) puan."],
        ["Kolay, Orta ve Zor arasındaki fark ne?", "Kolay'da 5 gemi, daha yavaş kayalar, sakin uçan daireler ve daha küçük bir çarpışma alanı var. Orta, atari salonundaki gibi oynar. Zor daha çok ve daha hızlı kayayla başlar, 2. dalgadan itibaren isabetli küçük daireler gelir."],
        ["Günlük dalga nedir?", "Her gün herkes Orta'da aynı oyunu oynar; her dalgada aynı kayalar gelir. Günlük serini sürdürmek ve puanları karşılaştırmak için oyna."],
      ],
    },
    minigolf: {
      intro:
        "Mini Golf'ü 3D olarak ücretsiz online oyna, 9 delikli dört parkurda: Çit Parkı'nın bahçe çimenleri ve çit labirentleri, Neon Şehir'in gece bir şehrin üstündeki labirentleri, Kanyon Tepeleri'nin kızıl kaya bulmacaları ve Buzlu Zirve'nin karlı alanları. Labirentlerde yolunu bul, basamaklardan aşağı yuvarlan, yel değirmenleri, çim biçme makineleri, lazer çubuklar, kartopları ve yürüyen kardan adamlar arasından zamanlamanı tuttur, ? kutularından eşya kap. Günlük, herkes için aynı olan altı deliktir. 8 arkadaşınla aynı delikte online oyna ya da Hops'a karşı parti yap. İndirme yok, telefonlar için yapıldı.",
      howTo: [
        "Topundan geriye doğru, sapan gibi sürükle: ne kadar çok çekersen vuruş o kadar güçlü olur. Vurmak için bırak. Bilgisayarda ok tuşları nişan alır ve gücü ayarlar, Boşluk vurur.",
        "Kamerayı çevirmek için başka herhangi bir yeri sürükle, yakınlaştırmak için iki parmakla sıkıştır ya da tekerleği çevir. 🔭 sıradaki deliğe doğru ileri bakar, ⟲ kamerayı topuna geri getirir. Her delik önce tamamını gösterir, böylece çizgini planlayabilirsin.",
        "Topu olabildiğince az vuruşla deliğe sok. Her deliğin bir parı vardır, iyi bir oyuncunun ihtiyaç duyduğu vuruş sayısı; Çit Parkı'nın 9 deliği par 29'dur. Üç yıldız için parda ya da altında bitir.",
        "Bir basamağın kenar şeridindeki boşluk, topun cezasız olarak alt kata yuvarlanmasını sağlar. Çukurlar bir vuruşa mal olur ve topu vurduğun yere geri koyar. Çiçek tarhları, kum ve kar yığınları onu çok yavaşlatır, buz kaydırır, hız pedleri iter, tamponlar sektirir; pervaneler, yel değirmenleri ve hareket eden her şey onu yolundan çıkarır. Kolay ve Orta'da top 8 vuruştan sonra, Zor'da 6 vuruştan sonra alınır.",
        "Eşya kazanmak için bir ? kutusundan geç (çantan üç tane alır): Hayalet top tamponların, yel değirmenlerinin ve hareket eden engellerin içinden geçer, Mıknatıs delik topu daha uzaktan çeker, Yapışkan top daha erken durur, Mulligan da son vuruşunu tekrarlatır. Sonraki vuruşunda açmak için bir eşyaya dokun.",
      ],
      tips: [
        "Önce hız. Yavaş yuvarlanan top deliğe düşer; hızlı top deliğin ağzına çarpıp geçer. Topun deliği biraz geçip durmasını hedefle.",
        "Kenarlıkları kullan. Top kenarlıktan aşağı yukarı çarptığı açıyla çıkar, böylece virajlarda sektirebilir ve engellerin yanından geçebilirsin.",
        "Vurmadan önce kenar şeritlerindeki boşluklara bak. Alt kata inmek çoğu zaman kestirmedir ama topun nereye düşüp yuvarlanacağını düşün.",
        "Bir değirmenin bir kez dönüşünü izle, sonra top geçide kanatlar yukarıdayken varacak şekilde vur. Varması biraz sürer, o yüzden geçit açılmadan hemen önce vur.",
        "Hayalet topu Yel Değirmeni Kapısı ve Çim Biçme Yolu için, Yapışkan topu da topun kayıp geçeceği buzlu delikler için sakla. Çukura giden vuruş için bir Mulligan tut.",
        "Takıldın mı? Öğret'e bas: Hops gerçek fizikle bir vuruş planlar, çizgiyi sahaya çizer ve açıklar. Oynamak için Hops'un vuruşunu kullan'a dokun. Öğret'in yardım ettiği tur alıştırma sayılır.",
      ],
      faq: [
        ["Mini golf nasıl oynanır?", "Topu başlangıç noktasından deliğe olabildiğince az vuruşla sok ve her zaman durduğu yerden oyna. Her deliğin bir parı vardır, yani iyi bir oyuncudan beklenen skor. Bütün deliklerden sonra en düşük toplam kazanır."],
        ["Mini golfte par ne demek?", "Par, iyi bir oyuncunun bir delik için ihtiyaç duyması gereken vuruş sayısıdır; mini golfte genelde 2 ile 4 arasıdır. Parın bir altı birdie, iki altı eagle, bir üstü bogey'dir. Çit Parkı'nda 9 delik par 29'dur."],
        ["Top suya düşerse ne olur?", "Bir ceza vuruşu alırsın ve vurduğun yerden tekrar oynarsın. Yani suya düşmek toplam iki vuruşa mal olur: vuruşun kendisi ve ceza."],
        ["? kutuları ne işe yarar?", "Eşya kazanmak için içinden geç. Çantan üç tane alır: Hayalet top (bir vuruş boyunca tamponların, yel değirmenlerinin ve hareket eden engellerin içinden geçer), Mıknatıs delik (delik topu daha uzaktan çeker), Yapışkan top (daha erken durur) ve Mulligan (son vuruşunu tekrarla)."],
        ["Arkadaşlarımla mini golf oynayabilir miyim?", "Evet. Online'ı seç ve bağlantıyı paylaş: her parkurda 8 oyuncuya kadar aynı deliğe aynı anda vurur, her delikte süre vardır ve boş koltukları Hops doldurur. Toplar birbirine çarpar, ? kutuları da sabotaj eşyaları verir: Dondur, Rüzgâr, Sis, Takas, Çamur ve Minik Delik. Hops'a Karşı Parti aynı oyunun üç Hops'a karşı çevrimdışı hâlidir."],
        ["Kolay, Orta ve Zor arasındaki fark ne?", "Üçü de 9 deliğin hepsini oynar. Kolay, topun nereye yuvarlanacağını sekmeler dahil noktalarla gösterir ve delikler topu daha uzaktan çeker. Orta'da yalnızca nişan oku vardır (yeşil hafif, sarı orta, kırmızı tam güç). Zor'da ok renksiz beyazdır, yel değirmenleri ve hareketli engeller daha hızlıdır ve top 8 yerine 6 vuruştan sonra alınır."],
        ["Başka mini golf parkurları var mı?", "Evet, turdan önce açılan parkur haritasından (ve Menü düğmesinden) seçilen 9 delikli dört parkur var: Çit Parkı, çit labirentleri, çim biçme makineleri, fıskiyeler, yel değirmenleri ve çiçek tarhlarıyla bahçe çimenleri; Neon Şehir, gece bir şehrin üstünde süzülen, dönen çubuklar, kayan lazer çubuklar, hız pedleri, düşüşler ve topu yavaşlatan mor yapışkanla dolu labirentler; Kanyon Tepeleri, kızıl kaya tepelerden aşağı inen, düşüşler, atlama rampaları, çukurlar, tahta köprüler, pervaneler, maden vagonları ve yuvarlanan kayalarla dolu bulmaca delikleri; ve Buzlu Zirve, karlı yokuşlarda inip çıkan, yuvarlanan kartopları, yürüyen kardan adamlar, tamponlar, buz pistleri ve kar yığınlarıyla kış delikleri. Her parkur kendi turunu ve en iyi skorlarını ayrı tutar, online masalar da istedikleri parkuru seçebilir. Günlük Çit Parkı'nda oynanır."],
        ["Kanyon Tepeleri'ndeki atlamalar ve uçurumlar nasıl işler?", "Atlama rampası hızlı bir topu bir uçurumun ya da duvarın üstünden uçurur; yavaş bir top rampanın üstünden yuvarlanıp geçer. Uçurumların korkuluğu yoktur: içine yuvarlanan ya da düşen top kaybolur, bir vuruşa mal olur ve su gibi vurduğun yere geri döner. Halat köprülerden geç ya da atlamayı dene."],
        ["Büyük deliklerin tamamına bakabilir miyim?", "Evet. Kamerayı döndürmek için parkuru sürükle, deliğin tamamını görmek için iki parmakla sıkıştır ya da tekerleği çevir, parkurda gezinmek için de iki parmakla kaydır (fareyle sağ tuşla ya da Shift ile sürükle). ⟲ düğmesi kamerayı topuna geri getirir."],
        ["Günlük bir mini golf parkuru var mı?", "Evet. Günlük, Çit Parkı'ndan altı deliktir ve o gün tüm oyuncular için aynıdır, böylece skorlarını arkadaşlarınla karşılaştırabilirsin."],
        ["Bu mini golf oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcında ücretsiz oyna; indirme ve hesap gerekmez."],
      ],
    },
    brickbreaker: {
      intro:
        "Blok Kırma oyununu ücretsiz oyna: ahşap tepsiyi kaydır, krem topu sektir ve şirin bir köşe kafede bütün blokları kır. Kolay, Orta ve Zor'da bitmeyen bölümler, her 10 bölümde bir boss, sekiz güçlendirme, TNT zincirleri, ×5'e kadar kombolar, her gün yeni bir Günlük bölüm ve arkadaşlarınla çevrimiçi puan yarışları. İndirme yok, telefona göre tasarlandı.",
      howTo: [
        "Raketi sağa sola kaydırmak için herhangi bir yerde sürükle. Telefonda tahtanın altındaki şeritte de başparmağını kaydırabilirsin; böylece parmağın topu hiç kapatmaz. Bilgisayarda fareyi oynat ya da ok tuşlarını veya A ile D'yi kullan.",
        "Topu atmak için dokun, tıkla ya da Boşluk'a bas. Topun rakete çarptığı yer açısını belirler: orta düz yukarı, uçlar yana gönderir.",
        "Bölümün hedefine ulaş: tahtayı temizle, kedi yavrularını kurtar, altınları topla, boss'u yen ya da bir puana ulaş. Renkli bloklar bir vuruşta, çelik bloklar iki, kristal bloklar üç vuruşta kırılır. Duvarlar hiç kırılmaz, etraflarından nişan al.",
        "Kırılan bloklardan düşen kapsülleri yakala: Geniş raket, Üç top, Yavaş top, Yapışkan raket, Lazer, Ateş topu, Kalkan ve Mıknatıs. İki kötü kapsülden kaç: Küçültme ve Hızlı top.",
        "Top aşağıdan düşerse bir can gider: Kolay'da her bölümde 5, Orta ve Zor'da 3 canın var. Bölümü geçince 1–3 yıldız kazanır ve sonrakini açarsın. Durdurmak için P ya da Esc'ye bas.",
      ],
      tips: [
        "Raketin uçlarıyla nişan al. Topu kenara yakın vurmak onu dik bir açıyla gönderir; kenarlara ve duvarların arasındaki boşluklara böyle ulaşırsın.",
        "Topu blokların üstüne çıkar. Üst duvar ile blokların arkası arasında sekerken kendi kendine birçok blok kırar ve büyük bir kombo yapar.",
        "Top rakete değmeden blok kırdıkça kombo büyür: 4. bloktan itibaren ×2, 7.'den itibaren ×3, en fazla ×5. Uzun kombolar ve kalan canlar daha çok yıldız getirir.",
        "TNT'yi sert blokların ya da başka TNT'lerin yanındayken vur: tek bir patlama koca bir zinciri ateşleyebilir.",
        "Her kapsülün peşinden koşma. Önce topa bak, iyi kapsülleri top yukarıdayken al, Küçültme ve Hızlı top'u düşmeye bırak.",
        "Her 10. bölüm bir boss bölümüdür: üstte kayan, çok vuruş isteyen kocaman bir blok yaratık. Attıklarından kaç; Ateş topu ya da Lazer savaşı çok kısaltır.",
        "Öğreniyor musun? Öğret'e bas: Hops topun nereye düşeceğini, raketi nereye koyman gerektiğini ve topun hangi bloğa çarpacağını gösterir.",
      ],
      faq: [
        ["Blok Kırma nasıl oynanır?", "Top geri sekerek yukarı gitsin diye raketi altına getir ve bölümün hedefine ulaşana kadar blokları kır. Topun rakete düştüğü nokta açısını belirler. Top aşağıdan düşerse bir can kaybedersin."],
        ["Blok Kırma'da nasıl nişan alınır?", "Topun düştüğü raket kısmıyla. Orta neredeyse dik yukarı gönderir; bir uca ne kadar yakınsa o yana o kadar eğilir. Yapışkan raketle topu tutup tekrar atmadan önce nişan alabilirsin."],
        ["Güçlendirmeler ne işe yarar?", "Geniş raket raketi genişletir, Üç top sana üç top verir, Yavaş top topu yavaşlatır, Yapışkan raket topu tutup nişan almanı sağlar, Lazer üstteki bloklara ateş eder, Ateş topu blokların içinden geçer, Kalkan raketin altına bir topu kurtaran bir çizgi çeker, Mıknatıs da kapsülleri sana çeker. Küçültme ve Hızlı top kötüdür, onlardan kaç."],
        ["Kaç bölüm var?", "Sonu yok. Kolay, Orta ve Zor el yapımı 5 bölümle başlar, sonra yeni bölümler gelmeye devam eder ve giderek zorlaşır. 25. bölüm herkes için aynıdır, her 10. bölümde bir boss vardır ve bölüm haritasından ulaştığın her bölümü yeniden oynayabilirsin."],
        ["Blok Kırma ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
        ["Günlük bir Blok Kırma bölümü var mı?", "Evet. Her gece yarısı yeni bir Günlük bölüm gelir. Herkes için aynıdır, böylece puanını arkadaşlarınla ve sıralamada karşılaştırabilirsin."],
        ["Bir arkadaşıma karşı oynayabilir miyim?", "Evet. Yarış'ı, ardından Arkadaşınla oyna'yı seç ve bağlantıyı gönder. İkiniz de iki buçuk dakika boyunca aynı bölümleri ve aynı güçleri alırsınız; süre bitince en yüksek puan kazanır."],
      ],
    },
    pinball: {
      intro:
        "Yıldızlı bir gece göğünün altında ücretsiz pinball oyunu; telefon ve bilgisayar için. Topu teleskop şeridine ve sol yörüngeye, Kuyruklu Yıldız Koyu'na ve Girdap'a at, çoklu top için üç top kilitle, altı görevi tamamla ve en yüksek puanı kovala. Üç zorluk seviyesi, herkese aynı Günün masası ve 3 dakikalık çevrim içi puan yarışı.",
      howTo: [
        "Topu fırlatıcıyla at: masada aşağı sürükleyip bırak (ya da Boşluk'a basılı tutup bırak). Ne kadar çekersen o kadar sert gider.",
        "O paleti kaldırmak için masanın sol ya da sağ yarısına dokun; yukarıda tutmak için basılı tut. Klavyede ← ve → (ya da Z ve M) kullan.",
        "Tamponlar, hedefler, yörüngeler ve Kuyruklu Yıldız Koyu'yla puan topla. Çarpanı ×5'e kadar artırmak için üstteki dört S-T-A-R şeridinden de geç.",
        "Girdap kilidini yakmak için üç düşen hedefi devir, sonra bir topu Girdap'a sokup kilitle. Üç top kilitleyince çoklu top başlar: iki top daha gelir ve Girdap jackpot verir.",
        "Top paletlerin arasından ya da iki yandaki dış şeritlerden birinden düşerse kaybolur. 3 topun var (Kolay'da 5); son top düşünce oyun biter.",
      ],
      tips: [
        "Pinball'a yeni misin? Öğret'e bas: Hops sıradaki atışı işaretler, palete altın rengi bir nokta koyar ve ne zaman vuracağını söyler. Yardımlı oyunlar pratiktir, rekora sayılmaz.",
        "Topu yakalayıp durdurmak için bir paleti yukarıda tut. Sonra sakin bir atışla nişan alabilirsin.",
        "Topun paletteki yeri atışı belirler: tabana yakınsa top neredeyse dik çıkar, uca yakınsa masanın karşısına gider.",
        "Yan şeritler çapraz atıştır: teleskop şeridi için sol palet, sol yörünge için sağ palet; uca yakın vur. Dipteki kesikli plakaya ulaşmak yeter: fırlatma deliği topu şeritten yukarı fırlatır.",
        "Masanın üstündeki görev çubuğunu takip et: her görev sıradaki değerli atışları gösterir ve bitince büyük bir bonus verir.",
        "Alışkanlıkla iki paleti birden kaldırma: ortada boşluk bırakır.",
        "Topu yanıp sönen üst şeritten geçirecek güçte fırlat: 5.000 puanlık ustalık atışı.",
        "Her palet vuruşu yanan şeritleri yana kaydırır. Sönük şeridi topun altına getirmek için kullan.",
        "Sağdaki dört hedefle M-O-O-N'u yaz; dış şeritlerde topu kurtaran iki geri tepme de yanar.",
      ],
      faq: [
        ["Pinball nasıl oynanır?", "Topu fırlatıcıyla at ve alttaki iki paletle oyunda tut. Topun dokunduğu her tampon, hedef ve şerit puan getirir. Top paletleri geçerse kaybolur; son top da düşünce oyun biter. Amaç en yüksek puan."],
        ["Telefonda paletleri nasıl kullanırım?", "Sol palet için masanın sol yarısına, sağ palet için sağ yarısına dokunup basılı tut. İki başparmağını birden kullanabilirsin. Fırlatmak için aşağı sürükleyip bırak ya da sağdaki atış şeridine dokun."],
        ["Çoklu top nedir?", "Ortadaki üç düşen hedefi devirerek Girdap kilidini yak, sonra topu Girdap'a sokup kilitle. Üç top kilitleyince iki top daha fırlar. Birden fazla topun varken Girdap 7.500 puanlık jackpot verir (çarpanla birlikte); bir yörünge ya da Kuyruklu Yıldız Koyu'na bir atış onu yeniden yakar."],
        ["Ustalık atışı nedir?", "Top fırlatıcıdayken üst şeritlerden biri yanıp söner. Topu tam o şeritten geçecek güçte fırlatırsan 5.000 puan kazanırsın."],
        ["Bu pinball oyununda tilt var mı?", "Hayır. Burada masayı itmek ya da sarsmak yok, yani bu yüzden asla top kaybetmezsin. Ayrıca Kolay'da geri tepme hep açıktır ve fırlattıktan sonra kaybettiğin top daha uzun süre geri verilir."],
        ["Bu pinball oyunu ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıda ücretsiz oyna; indirme ve hesap yok."],
        ["Pinball'u çevrim içi biriyle oynayabilir miyim?", "Evet. 3 dakikalık puan yarışı için Yarış'ı seç: ikiniz de aynı masayı ve aynı şansı alırsınız, süre bitince yüksek puan kazanır. Bir arkadaşınla oynamak için bağlantı gönder."],
      ],
    },
    whackamole: {
      intro:
        "Köstebek Vurma, gece bir lunapark tezgâhında oynanan klasik köstebek oyunu: köstebekler tezgâhtaki deliklerden çıkar, sen de onlar saklanmadan oyuncak tokmağınla vurursun. Altın köstebekler daha çok puan verir, uykucu yavru köstebek puan kaybettirir ve her tur 60 saniye sürer. Telefonda ya da bilgisayarda ücretsiz oyna, günlük turu dene ya da bir arkadaşınla online yarış.",
      howTo: [
        "Köstebek deliğinin dışındayken ona dokun (ya da tıkla). Bilgisayarda Q W E, A S D ve Z X C tuşlarını da kullanabilirsin: her delik için bir tuş, delikler gibi dizili.",
        "Kahverengi köstebek 10 puan, taçlı altın köstebek 50 puan. Altın köstebekler daha çabuk saklanır, önce onlara vur.",
        "Takkeli uykucu yavru köstebeğe vurma: 25 puan kaybettirir ve komboyu bitirir. Bırak geri insin.",
        "Arka arkaya vurarak kombo yap: 5 vuruş puanını ikiye, 10 vuruş üçe, 20 vuruş dörde katlar. Bir köstebek kaçarsa kombo sıfırlanır. Boş deliğe vurmak puan kaybettirmez.",
        "60 saniye ilerledikçe köstebekler daha hızlı çıkar ve daha erken saklanır. Süre bitince puanına göre yıldız kazanırsın: Kolay'da 6, Orta ve Zor'da 9 delik var.",
      ],
      tips: [
        "Parmağını ya da tokmağı alanın ortasına yakın tut: böylece her delik kısa bir hareket uzakta olur.",
        "İki köstebek dışarıdaysa önce çıkana vur. İlk o saklanacak.",
        "Altın köstebeği her zaman önce kap: beş kahverengi köstebeğe bedel, komboyla daha da fazla.",
        "Takkeli biri çıkınca vurmadan önce bak. Yavru köstebek ötekilerden küçük ve daha açık renklidir, gözleri kapalıdır ve mavi bir takke takar.",
        "Kombo tek bir köstebekten daha değerlidir: 20'lik komboda her köstebek 40 puan eder.",
        "Zorlanıyor musun? Öğret düğmesini aç: Hops sıradaki köstebeği çıkmadan gösterir, yavru köstebek için uyarır ve turu biraz yavaşlatır. Yardımlı turlar antrenmandır, rekor sayılmaz.",
      ],
      faq: [
        ["Köstebek oyunu nasıl oynanır?", "Köstebekler bir an için deliklerinden çıkar, sen de saklanmadan önce onlara vurursun. Vurduğun her köstebek puan getirir. GameLake'te bir tur 60 saniye sürer, altın köstebek 50, kahverengi köstebek 10 puan verir, yavru köstebeğe vurmak 25 puan kaybettirir."],
        ["Köstebek vurma oyunu ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oynanır; indirme ve üyelik gerekmez."],
        ["Yüksek puan nasıl yapılır?", "Kombo yap. Arka arkaya beş vuruş puanı ikiye, yirmi vuruş dörde katlar; yani hiçbir köstebeği kaçırmamak tek başına hızdan daha değerlidir. Bütün altın köstebekleri kap ve yavru köstebeğe asla vurma."],
        ["Kolay, Orta ve Zor arasındaki fark ne?", "Kolay'da 6 delik ve neredeyse iki saniye dışarıda kalan yavaş köstebekler var. Orta'da 9 delik ve aynı anda üç köstebeğe kadar çıkar. Zor'da 9 delik var, köstebekler sona doğru yarım saniyede saklanır ve daha çok yavru köstebek çıkar."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. Yarış sekmesini aç ve arkadaşına bağlantıyı gönder ya da hızlı eşleşmeyi bekle. 60 saniye boyunca ikiniz de aynı anda aynı köstebekleri görürsünüz, birbirinizin puanını canlı izlersiniz ve en çok puanı yapan kazanır."],
        ["Günlük tur nedir?", "Her gün herkes aynı Orta turu oynar; aynı köstebekler aynı deliklerden çıkar. Günlük serini sürdürmek ve puanları karşılaştırmak için oyna."],
      ],
    },
    airhockey: {
      intro:
        "Air Hockey'i ücretsiz online oyna: parlak raketini ışıl ışıl neon bir masada kaydır ve inci beyazı diski Hops'un kalesine at. 7'ye ilk ulaşan kazanır. Falsoyla diske kavis ver, sert şutlar çek, Parti modunda güçler topla; Kolay, Orta ve Zor Hops'a karşı, aynı cihazda 2 kişi ya da bir arkadaşınla gerçek zamanlı online oyna. İndirme yok, telefon için yapıldı. Hava hokeyi ya da masa hokeyi diye de bilinir.",
      howTo: [
        "Raketini (açık yeşil olanı) masanın kendi yarında sürükle: telefonda alt yarı, bilgisayarda sol yarı. Fareyle sadece oynatman yeter; W A S D ya da ok tuşlarıyla da yönetebilirsin. Telefonda tam ekran masayı büyütür.",
        "İnciyi (diski) masanın öbür ucundaki boşluğa, Hops'un kalesine at. Hops pembe raketle oynar. Orta çizgiyi geçemezsin, o yüzden incinin senin tarafına gelmesini bekle.",
        "İnciye sadece dokunma, içinden geçerek vur: raketinin hızı inciye geçer. Çok sert bir vuruş güçlü şut olur: inci kehribar rengi parlar, arkasında iz bırakır ve hızı km/sa olarak görünür. Sağ banttaki gösterge vuruşunun gücünü, masanın yanındaki oyuncu panoları da skoru gösterir.",
        "Vururken raketi yana doğru kaydırırsan inciye falso verirsin ve inci yolda kavis çizer. Falso yol boyunca azalır, banda çarpınca da neredeyse tamamen gider.",
        "Şutların arasında kaleni koru. İnciyle kalenin ortası arasındaki çizgide, biraz önde dur.",
        "Her gol bir sayıdır ve golü yiyen oyuncu sıradaki servisi yapar. 7 gole ilk ulaşan maçı kazanır; maçı bitiren gol ağır çekimde yeniden oynatılır (geçmek için dokun).",
      ],
      tips: [
        "Bant vuruşları ortada bekleyen kaleciyi geçer: yan banda nişan al, inci kurtarması zor bir açıyla girer.",
        "Önündeki raketi kavisle geç: yana doğru vuruş inciyi büker, yani Hops'un raketine doğru giden bir şut onun yanından dolaşabilir. Yakından vur, çünkü kavis mesafeyle azalır.",
        "Güçlü şutları boş bir köşe için sakla. Tam hızdaki inciyi durdurmak zordur ama onun raketine çarparsa aynı hızla geri gelir.",
        "İnciyi Hops'un yarısına kadar kovalama. Vur, sonra hemen kalenin önüne geri kay.",
        "İnciyi asla önünden kendi kalene doğru itme. Raketinin arkasındaysa önce etrafından dolaş.",
        "Kolay'da Hops bant vuruşlarını okuyamaz. Zor'da okur, o yüzden düz şutları, bant vuruşlarını ve kavisleri karıştır.",
        "Parti modunda inciyi parlayan jetonlardan geçir: İki inci sana 12 saniyeliğine ikinci bir inci verir, Dev kale Hops'un kalesini 10 saniye genişletir, Kalkan da kalenin önüne bir şutu durduran bir engel koyar.",
        "Öğreniyor musun? Öğret'e bas: Hops nerede durman ya da hangi şutu çekmen gerektiğini işaretler, inci için noktalı bir çizgi çizer ve nedenini tek cümleyle söyler. İnci biraz yavaşlar; yardımlı maçlar antrenmandır, kayıtlarına sayılmaz.",
      ],
      faq: [
        ["Air Hockey nasıl oynanır?", "Her oyuncunun masanın kendi yarısında bir raketi vardır. Diski (burada inciyi) rakibin kalesine at ve kendi kalene girmesini engelle. Her gol bir sayıdır, 7'ye ilk ulaşan kazanır."],
        ["Hava hokeyinin temel kuralları neler?", "Kendi yarında kal, diski tamamen öbür kaleye sokarak gol at; golü yiyen servis yapar. Bu oyunda maç 7 gole kadar sürer; gerçek masalarda da bir oyun genellikle 7 sayıdır."],
        ["Air hockey'de nasıl kazanılır?", "Önce savun: raketini disk ile kalenin ortası arasında tut. Sonra yan bantlardan bant vuruşlarıyla, kavisli şutlarla ve rakibin kapatmadığı köşeye hızlı düz şutlarla hücum et."],
        ["Diske nasıl kavis verilir?", "Vururken raketini yana doğru hareket ettir. Bu süpürme hareketi inciye falso verir ve inci yolda kavis çizer. Falso yavaş yavaş azalır, banda çarpınca da neredeyse tamamen gider."],
        ["Arkadaşımla online air hockey oynayabilir miyim?", "Evet. Çevrimiçi'yi seç, sonra rakip arayan bir sonraki kişiyle oynamak için Hızlı eşleşme'ye bas ya da arkadaşını özel bir masa bağlantısı veya koduyla davet et. Maç gerçek zamanlı ve bire birdir, 7'ye ilk ulaşan kazanır."],
        ["Parti modu ne işe yarar?", "Parti, masada güç jetonları olan bir Hops maçıdır. İnciyle birine vur ve İki inci (12 saniyeliğine ikinci bir inci), Dev kale (rakibin kalesi 10 saniye genişler) ya da Kalkan (kalenin önünde 10 saniye boyunca bir şutu durduran bir engel) kazan. Normal maçlarda güç yoktur."],
        ["İki kişi aynı cihazda oynayabilir mi?", "Evet. 2 oyuncu'yu seç. Telefonda bir oyuncu alt yarıyı, diğeri üst yarıyı kullanır. Bilgisayarda 1. oyuncu fareyi ya da W A S D'yi, 2. oyuncu ok tuşlarını kullanır."],
        ["Air Hockey ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
        ["Çocuklar için uygun mu?", "Evet. Kolay'da Hops yavaştır ve çoğu zaman geç kalır, böylece küçükler de kazanabilir; Öğret de nerede durup nereye vuracaklarını gösterir."],
      ],
    },
    dinorun: {
      intro:
        "Dinozor oyununu ücretsiz oyna: Dino Run'da sevimli küçük bir dinozor volkanik bir patikada durmadan koşar. Sazların, kayaların ve kütüklerin üstünden atla, yusufçukların altından eğilerek geç; hız arttıkça ve gündüz geceye dönerken olabildiğince uzağa git. Telefonda ve bilgisayarda çalışır.",
      howTo: [
        "Zıplamak için patikaya dokun (ya da Boşluk veya ↑ tuşuna bas). Daha yüksek ve uzun bir zıplama için basılı tut: uzun kütüklerde ve arka arkaya iki engelde buna ihtiyacın olacak.",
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
        ["Arkadaşımla yarışabilir miyim?", "Evet. Yarış'ı seçince başka bir oyuncuyla aynı anda aynı parkurda koşarsın. Onun hayalet dinozorunu yanında görürsün, en uzağa giden kazanır. Sunucu her zıplamayı ve eğilmeyi tekrar oynatıp mesafeyi kontrol eder, yani hile yapılamaz."],
        ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıda ücretsiz oyna; indirme ve üyelik gerekmez."],
      ],
    },
    pingpong: {
      intro:
        "Ücretsiz online ping pong oyna: kulüp spor salonundaki mavi turnuva masasında, yukarıdan görünen hızlı arcade ralliler. Raketini kaydır, kenarıyla topa açı ver, vururken kavis çizdir ve top rakibin raketini geçince sayıyı al. Kaplumbağa Hops'a karşı Kolay, Orta ya da Zor seviyede, aynı cihazda bir arkadaşınla ya da çevrim içi oyna. Masada seken top ve falsolarla gerçek sporu mu istiyorsun? Masa Tenisi 3D'yi dene.",
      howTo: [
        "Raketini masanın kendi tarafında kaydır: telefonda herhangi bir yerde sürükle, bilgisayarda fareyi (ya da W/S, ↑/↓) kullan. Servis için dokun, tıkla ya da Boşluk'a bas.",
        "Topu raketinle karşıla. Orta topu düz geri yollar; top kenara ne kadar yakın değerse açı o kadar geniş olur.",
        "Vururken raketini oynatırsan top kavis çizer. Ralli uzadıkça hızlanır.",
        "Top rakibin raketini geçince sayıyı alırsın. 2 sayı farkla 11'e ilk ulaşan kazanır; servis her 2 sayıda bir, 10–10'dan sonra her sayıda el değiştirir.",
      ],
      tips: [
        "Topu köşelere yollamak için kenarla vur, sonrakini diğer tarafa nişanla.",
        "Vururken raketi oynatmak topu rakibin raketinden uzağa büker: sayı bitirmek için harika, sıkıştığında riskli.",
        "Vuruşlar arasında kendi tarafının ortasına dön, böylece iki tarafa da yetişirsin.",
        "Öğreniyor musun? Öğret'e bas, Hops topun nereye gittiğini ve raketini nereye koyacağını gösterir. Yardımlı oyunlar alıştırmadır, sıralamaya girmez.",
      ],
      faq: [
        ["Online ping pong nasıl oynanır?", "Raketini topa doğru kaydır ve topu rakibinin yanından geçir. Raketin kenarı topa açı verir, vururken raketi oynatmak topa kavis çizdirir. Top öteki raketi geçince sayıyı alırsın; 2 sayı farkla 11'e ilk ulaşan kazanır."],
        ["Arkadaşımla ping pong oynayabilir miyim?", "Evet. Bir cihazı paylaşmak için 2 oyuncu'yu seç: telefonda 1. oyuncu alt yarıda, 2. oyuncu üst yarıda sürükler; bilgisayarda 1. oyuncu W ve S, 2. oyuncu ok tuşlarını kullanır. Ya da Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seçip bağlantıyı gönder; Hızlı eşleşme sana rastgele bir rakip bulur."],
        ["Ping Pong ile Masa Tenisi 3D arasındaki fark ne?", "Ping Pong yukarıdan görünen hızlı arcade oyunudur: top masada sekmez, öteki raketi geçince sayı olur. Masa Tenisi 3D ise neon bir kulüpte, raketinin arkasından görünen gerçek spordur: sekmeler, file, topspin, backspin, yan falso ve rakiplerle dolu bir Tur."],
        ["Bu ping pong oyunu ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
      ],
    },
    stickragdoll: {
      intro:
        "Ragdoll Ruckus'ı oyna, ücretsiz bir stickman ragdoll dövüş oyunu: kendi kişiliği, kendi alayı ve çılgın bir Özel hareketi olan sekiz lastik gibi çöp adam dört sahnede kapışıyor. Yumrukları tekmelere bağla, rakibi havaya fırlatıp havada vurmaya devam et, tutup fırlat, beyzbol sopasından lastik tavuğa kadar sahneye düşen silahları kap. Kolay, Orta ya da Zor'da bir rakibi yen ya da çevrim içi bir arkadaşınla veya rastgele biriyle düello yap.",
      howTo: [
        "Dövüşçünü, sahneyi ve silah düşüp düşmeyeceğini seç. Her dövüş 3 rauntluk: rakibi nakavt et ya da süre bittiğinde daha çok canın olsun.",
        "Sağa sola git, zıpla ve eğil. Blok için geri (rakipten uzağa) bas; vuruş geldiği an geriye dokunursan savuşturursun. Eğilip geri basınca alçak tekmeleri bloklarsın. Koşmak için bir yöne iki kez dokun.",
        "Arka arkaya yumruk: kısa, kısa, düz, aperkat; Tekme seriyi duvardan sektiren dönen bir tekmeyle bitirir; Fırlat rakibi havaya kaldırır, peşinden zıplayıp havada vurmaya devam edersin.",
        "Tut boyun kilidi yapar: diz at, sonra fırlat. Tutuşlar bloğu deler. Yakalanırsan kurtulmak için hızlıca Tut'a bas. Yere mi düştün? Yuvarlanmak için bir yöne bas.",
        "Dövüştükçe chi göstergen dolar. Parlayınca Özel'e bas. Silahlar açıksa sahneye düşer: üstüne gel, almak için Tut'a, savurmak için Yumruk ya da Tekme'ye, fırlatmak için yine Tut'a bas.",
      ],
      tips: [
        "Blokla, sonra cezalandır. Çoğu seri gelişi belli olan büyük bir vuruşla biter: blokla ya da savuştur, rakip toparlanmadan karşılık ver.",
        "Sürekli bloklayanı tut. Tutuş savunmayı deler ve fırlatma rakibi baktığın yöne yollar.",
        "Dövüşçünün Özel hareketini öğren. Script'in Lag Patlaması donar, ışınlanır ve kesik geç gelir; Trickster'ın Şapka Numarası seni küçültür ve saldıramazsın; Samon yiyerek iyileşir ama yemek yerken ona vurursan çift hasarlı bir göbek darbesi yersin; Syla'nın İç Huzur'u o iyileşirken seni oturtur.",
        "Silahlar birkaç vuruşta yıpranır, sandalye ilk vuruşta kırılır. Silah bitmek üzereyken fırlat ve muz kabuklarına dikkat et.",
        "Öğreniyor musun? Başlık ekranında ya da duraklatmada Koç ipuçları'nı aç: dövüşteki ipucu ne zaman blok, çelme, tutuş ya da Özel yapacağını söyler. Yardımlı dövüşler antrenmandır, sıralamaya girmez.",
      ],
      faq: [
        ["Stickman ragdoll dövüş oyunları nasıl oynanır?", "Hareket et, zıpla ve eğil, rakibin ters yönüne basarak blokla, Yumruk, Tekme, Fırlat ve Tut ile saldır. Vuruşlar kombolara dönüşür, çöp adamlar uçar, duvarlardan seker ve yuvarlanır. Dövüşü kazanmak için 2 raunt kazan."],
        ["Dövüşçüler kimler?", "Sekiz kişi: ciddi ve hep lag'da olan Script; silindir şapkalı şakacı Trickster; hiçbir şeyi umursamayan Syla; hep aç olan Samon; sihirbaz Kuro; ve yeni gelen üç kişi, Volt, Ronin ve Juno. Hepsi birbirini tanır (yeniler hariç), o yüzden dövüşürken konuşurlar."],
        ["Hangi silahlar var?", "Sahneye göre beyzbol sopası, tava, nunçaku, lastik tavuk, katlanır sandalye, muz, trafik konisi, şemsiye ve tırmık. Her biri farklı vurur ve birkaç vuruşta yıpranır; fırlatabilirsin de."],
        ["Ragdoll Ruckus'ı bir arkadaşımla çevrim içi oynayabilir miyim?", "Evet. Başlık ekranında Çevrimiçi oyna'yı, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder ya da arayan bir sonraki kişiyle dövüşmek için Hızlı eşleşme'yi seç. Herkes kendi dövüşçüsünü seçer; sahne ve silahlar masanın ayarlarından gelir."],
        ["Telefonda oynanır mı?", "Evet. Telefonda dövüşün altında bir kontrol paneli var: hareket, zıplama, eğilme ve blok için bir çubuk, Yumruk, Tekme, Fırlat, Tut, Özel ve Dalga düğmeleri; böylece parmakların dövüşçüleri kapatmaz. Bilgisayarda: A ve D hareket, W zıpla, S eğil, J yumruk, K tekme, U fırlat, O tut, I özel, E dalga."],
        ["Ragdoll Ruckus ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcında ücretsiz oyna; indirme ve hesap gerekmez."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble tarayıcıda oynanan ücretsiz bir parkur oyunu: 8 oyuncuya kadar şehir çatılarında sonsuz koşu yarışı. Şerit değiştir, bariyerlerin ve boşlukların üstünden zıpla, çamaşır iplerinin altından kay, her köşede dön ve yarışın sonundakileri kovalayan güvercin sürüsünün önünde kal. Hops'a karşı tek başına oyna, ortakların birbirini ileri fırlattığı İkili modda takım ol ya da bir parti kurup arkadaşlarınla çevrimiçi yarış.",
      howTo: [
        "Telefonda şerit değiştirmek için sola ya da sağa, zıplamak için yukarı, kaymak için aşağı kaydır. Bilgisayarda hareket için ← → (A D), zıplamak için ↑ / W / Boşluk, kaymak için ↓ / S / Shift kullan.",
        "Her çatı bir köşede biter. Köşeye yaklaşırken dönüş yönüne kaydır (ya da bas): dönüş sayıldığında ok yeşile döner ve köşeden girdiğin şeritten çıkarsın. Dönmezsen duvara çarparsın.",
        "Q yanındaki ya da hemen önündeki koşucunun dengesini bozar (İkili'de takım arkadaşını ileri fırlatır, sana gelen itişe de karşılık verir). E güçlendirmeni kullanır, R onu başkasına verir.",
        "Güçlendirmeler: Hız Takviyesi, Baloncuk Kalkanı ve Çift Zıplama sana yardım eder; Yapışkan Bomba ve Buz Pisti arkandan geleni düşürür; Ekmek Torbası ve Su Balonu öndeki birine atılır (kırmızı halka nereye düşeceğini gösterir).",
        "Güvercin sürüsü yarışın sonunu kovalar ve zamanla hızlanır. Çok geride kalırsan seni yakalar. Hâlâ koşan son koşucu (ya da takım) kazanır. Arkadaşlarla yarışmak için Arkadaşlarla oyna'ya dokun, daveti paylaş, herkes bir yere dokunsun ve kurucu yarışı başlatsın; boş yerlerde Hops koşar.",
      ],
      tips: [
        "Dönüş için köşeden bir saniye kadar önce kaydır. Yaklaşırken hâlâ şerit değiştirebilirsin: dönüş yönüne kaydırmak seni bir şerit kaydırır ve dönüş olarak da sayılır.",
        "Ekmek, isabet ettiği kişinin üstüne güvercinleri çeker; kendi kırıntılarından geçersen senin de üstüne.",
        "İkili'de takım arkadaşının hemen arkasına geç ve Q'ya basıp onu uzun bir sıçrayışla ileri fırlat.",
        "İtildin mi? Zamanında Q'ya bas, karşılık ver ve rakibin düşsün.",
        "Yarışın sonundaki kutularda daha çok atılacak eşya var, yani geride kalmak son değil.",
      ],
      faq: [
        ["Rooftop Scramble'ı kaç kişi birlikte oynayabilir?", "Bir partide çevrimiçi 8 kişiye kadar. Boş yerlerde Hops koşar, yani iki kişiyle başlayabilirsiniz."],
        ["İkili nedir?", "İki kişilik takımlar: sen ve takım arkadaşın birbirinizin içinden geçersiniz, itişlerin ona dokunmaz ve birbirinizi ileri fırlatabilirsiniz. Hâlâ koşan son takım kazanır."],
        ["Rooftop Scramble telefonda oynanır mı?", "Evet. Kaydırmak için yapıldı: şerit değiştirip dönmek için sola ve sağa, zıplamak için yukarı, kaymak için aşağı; itmek ve güçlendirmeler için düğmeler var. Bilgisayarda klavyeyle de oynanır."],
        ["Rooftop Scramble ücretsiz mi?", "Evet. İndirme ve hesap olmadan tarayıcında ücretsiz oyna. Koşulardan kazandığın altınlarla Görünüm'de kapüşonlu ve ayakkabı alırsın."],
      ],
    },
    drift: {
      intro:
        "Ücretsiz bir drift oyunu olan Drift Yarışı'nı online oyna: sekiz araba, iki tur ve arabanın arkasından 3D görünen iki pist. Gece neon ışıklı bir şehir olan Gece Yarısı Pisti'nde ya da kiraz ağaçlı güneşli sokaklarıyla Sakura Şehri'nde yarış. Garajda GT kupe, hatchback ya da muscle car seç; drift puanı toplamak ve nitronu doldurmak için virajlarda kay, düzlüklerde turbo bas, duvarlardan ve diğer arabalardan uzak dur, çünkü her çarpma hızına ve kombona mal olur. Hops ve altı rakiple Kolay, Orta ya da Zor seviyede ya da çevrimiçi yedi kişiye kadar başka oyuncuyla, telefondan ya da bilgisayardan yarış.",
      howTo: [
        "Telefonda gaz otomatik: ok tuşlarıyla direksiyonu çevir. Bilgisayarda gaz için ↑, fren için ↓, direksiyon için ← → kullan.",
        "Virajı dönerken Drift'i (bilgisayarda Space) basılı tut ve virajın içine çevirmeye devam et: arka kayar ve araba virajdan kayarak geçer. Bırak ve düzelt, araba yeniden yol tutar.",
        "Drift puan getirir: açı ve hız arttıkça puan artar, kaymayı ne kadar uzun tutarsan çarpan o kadar yükselir. Puanlar drift bitince eklenir.",
        "Drift nitroyu da doldurur. Bir düzlükte hız patlaması için Turbo'ya (Shift) bas.",
        "Duvarların ve arabaların sonuçları vardır: çarpma hız kaybettirir, sert bir çarpma seni döndürür ve biriktirdiğin komboyu siler, arkadan bir dokunuş rakibi döndürebilir. İki virajdaki su birikintileri daha az yol tutar, pistin yanındaki kaçış alanı yavaş ve kaygandır. Kazanmak için iki turu ilk sen bitir.",
      ],
      tips: [
        "Virajı biraz erken dön, Drift'e bas ve kaymaya doğru çevir. Fazla açı hızını keser; 30-40 derece en hızlısıdır.",
        "Nitroyu uzun start düzlüğüne ve keskin virajın çıkışına sakla, orada en uzun etkiyi verir.",
        "Virajın iç tarafından geç. Rakibe arka köşesinden dokunmak onu döndürür ama sert bir çarpma senin komboyu da siler.",
        "Öğreniyor musun? Öğret'e bas: Hops virajları söyler, ne zaman drift yapacağını ve ne zaman turbo basacağını anlatır. Yardımlı yarışlar alıştırmadır, sıralamaya girmez.",
      ],
      faq: [
        ["Drift Yarışı'nda nasıl drift yapılır?", "Virajı dönerken Drift'i (bilgisayarda Space) basılı tut ve virajın içine çevirmeye devam et. Arabanın arkası kayar; gazı açık tut ve açıyı korumak için direksiyonu ayarla, sonra Drift'i bırakıp düzelt."],
        ["Nitro ne işe yarar?", "Nitro hız patlaması verir. Drift yaptıkça dolar; ne kadar çok kayarsan o kadar turbon olur. Bir düzlükte Turbo'ya (Shift) bas; birkaç saniyede biter."],
        ["Çarparsam ne olur?", "Duvara çarpmak, çarpmanın sertliğine göre hız kaybettirir; sert ya da yandan bir çarpma arabayı döndürür, nitro harcatır ve drift kombonu siler. Arabalar da birbirine çarpar: arkadan itmek öndekini savurur, arka köşeye dokunmak onu döndürebilir."],
        ["Drift Yarışı ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
        ["Hangi pistler ve arabalar var?", "İki pist: iki virajında su birikintileri olan, gece neon ışıklı bir şehir olan Gece Yarısı Pisti ve Tokyo tarzı güneşli sokaklarıyla Sakura Şehri. Garajda her birinin kendi hızı, ivmesi ve yol tutuşu olan GT kupe, hatchback ya da muscle car seçersin; sekiz renk var."],
        ["Bu drift oyununu arkadaşlarımla çevrimiçi oynayabilir miyim?", "Evet. Çevrimiçi'yi, sonra Arkadaşınla oyna'yı seçip bağlantıyı gönder ya da rakip arayan biriyle yarışmak için Hızlı eşleşme'yi seç. Pistte en fazla sekiz sürücü olur, herkes seçtiği arabayla yarışır ve boş koltukları Hops'un botları doldurur."],
        ["Drift Yarışı engelsiz mi?", "gamelake.com'da tarayıcıda çalışır; indirme, kurulum ve hesap gerekmez. Oynatıcıdaki Çevrimdışı oynamak için indir düğmesiyle kaydedebilirsin; böylece internet olmadan da çalışır (çevrimiçi yarışlar için yine bağlantı gerekir)."],
      ],
    },
    tabletennis: {
      intro:
        "Neon bir kulüpte ücretsiz online masa tenisi oyna: lazerler, ışıklı çubuklar sallayan bir seyirci kalabalığı ve parlayan bir masa, hepsi raketinin arkasından 3D görünümde. Topun gerçek bir yüksekliği var: masada seker, fileye takılır ve dışarı çıkar, yani her sayı gerçek spordaki gibi oynanır. Topspin, backspin ve yan falso ver, güç göstergesini doldur ve smaç at. Kendi tarzı olan rakiplere karşı sonu olmayan Tur'da yüksel ya da Kolay, Orta veya Zor seviyede kaplumbağa Hops'la oyna.",
      howTo: [
        "Raketini sağa sola ve ileri geri oynat: öne çıkmak için yukarı, geri çekilmek için aşağı kaydır (telefonda ekranın herhangi bir yerinde sürükle; bilgisayarda fareyle ya da ok tuşlarıyla). Raket, sekmeden sonra topla nerede buluşursa orada vurur; topu erken karşılamak için öne çık. Servis için dokun, tıkla ya da Boşluk'a bas.",
        "Topa, filenin öbür tarafında sekecek şekilde vur. Raketin ortası güvenli bir dönüştür; kenarı topu açığa gönderir ve masayı ıskalatabilir.",
        "Falso vuruş hareketinden gelir: topspin için raketi topa doğru ileri it (yukarı kaydır ya da ↑'yi basılı tut), top daha hızlı, alçak ve derin gider; backspin için geri çek (↓), top daha yavaş, yüksek ve kısa gider. Vururken sağa ya da sola kaydırırsan top yan falsoyla o tarafa gider ve havada kavis çizer; biraz geri çekmek bile backspin verir.",
        "Vuruşun fileye takılır, dışarı çıkar ya da masaya düşmezse veya top senin tarafında iki kez sekerse sayıyı kaybedersin. Vururken çapraz (ileri ve bir yana) kaydırarak smaç atabilirsin; bir rallideki dönüşlerin ayrıca güç göstergesini doldurur: dolunca SMAÇ'a dokun (ya da S'ye bas), sıradaki vuruşun hızlı ve derin bir smaç olur.",
        "Setler 11 sayıya kadar oynanır ve 2 farkla kazanmak gerekir. Servis her 2 sayıda bir, 10–10'dan sonra her sayıda el değiştirir. Tur'u ya da Hops'a karşı Kolay, Orta veya Zor'u seç.",
      ],
      tips: [
        "Zor durumdayken raketin ortasını kullan. Kenar sayıyı bitirmek içindir: topu açığa gönderir ama topların masanın dışına gitmesinin sebebi de odur.",
        "Rakibinden uzağa nişan al. Açığa giden bir top onu bir yana çeker, sıradaki top da öbür yana gidebilir.",
        "Falsoları karıştır. Topspin hızlı ve derin gelir, backspin kısa ve yavaş düşer. İkisi arasında geçiş yapmak rakibinin ritmini bozar.",
        "Smacı doğru top için sakla. Gösterge rallideki her dönüşle dolar; önce topu oyunda tut, iyi yerleştiğinde smaç at. Smaç geri çevrilmesi çok zor bir vuruştur.",
        "Tur rakiplerini tanı: yengeç Pinch her vuruşu falsolu atar, baykuş Hoot her şeyi geri çevirir (sabırlı ol ve açılara oyna), kurbağa Zap yüksek toplara smaç atar (topların alçak kalsın), tilki Dash ise kısa stop topları oynar.",
        "Öğreniyor musun? Öğret'e bas: Hops topun nerede sekeceğini ve raketini koyman gereken parlayan halkayı gösterir; güvenli ortayı, kenarı ve falsoyu anlatır. Yardımlı oyunlar alıştırmadır, sıralamaya girmez.",
      ],
      faq: [
        ["Online masa tenisi nasıl oynanır?", "Raketini topa doğru kaydır ve topa öbür tarafta sekecek şekilde vur. Güvenli bir dönüş için raketin ortasını, açığa oynamak için kenarını kullan; falso için vururken raketi ileri it ya da geri çek. Rakibin ıskaladığında, fileye vurduğunda ya da top dışarı çıktığında sayı senindir; 2 sayı farkla 11'e ilk ulaşan kazanır."],
        ["Ping pong ile masa tenisi aynı şey mi?", "Evet. Masa tenisi sporun resmi adı, ping pong ise günlük dildeki adıdır; kurallar aynıdır. Bu oyun da o kurallara uyar: top öbür tarafta sekmeli, senin tarafında iki sekme sayıyı kaybettirir, setler 11'e kadar oynanır ve servis her 2 sayıda bir değişir."],
        ["Topa nasıl falso verilir?", "Falso vuruş hareketinden gelir. Topspin için vururken raketi topa doğru ileri it (yukarı kaydır ya da ↑'yi basılı tut): top daha hızlı, alçak ve derin gider. Backspin için geri çek (↓): daha yavaş, yüksek bir kavisle ve kısa gider. Vururken sağa ya da sola kaydırırsan top yan falsoyla kavis çizerek o tarafa gider."],
        ["Tur nedir?", "Sonu olmayan bir rakip merdiveni: penguen Pip her şeyden biraz oynar, yengeç Pinch her vuruşu falsolu atar, baykuş Hoot her şeyi geri çevirir, kurbağa Zap yüksek toplara smaç atar ve ilerleyen maçlarda tilki Dash kısa stop toplar oynar. Her 5. maç 3 setin en iyisi üzerinden oynanan patron DJ Octo maçıdır. Yükseldikçe rakipler güçlenir; her galibiyet 1 ila 3 yıldız getirir (rakip set başına ortalama 3 ya da daha az sayı alırsa 3, 6 ya da daha az alırsa 2) ve Tur haritasında ulaştığın her maçı yeniden oynayabilirsin."],
        ["Arkadaşımla çevrim içi masa tenisi oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder ya da rakip arayan bir sonraki kişiyle oynamak için Hızlı eşleşme'yi seç. Sen kendi ekranında yakın tarafta, arkadaşın kendi ekranında oynar; vuruş vuruş, gerçek zamanlı, aynı falso ve smaçlarla. 2 farkla 11'e ulaşan kazanır."],
        ["Bu masa tenisi oyunu ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez. Kulübün kendi müziği var ve tam ekran masayı büyütür."],
      ],
    },
    mancala: {
      intro:
        "Mangala oyununu oymalı ahşap bir tahtada ücretsiz oyna. Kuyularından birindeki cam taşları al ve tahtanın etrafına, her kuyuya birer tane olacak şekilde dağıt. Son taş hazinene düşerse bir daha oynarsın; kendi boş kuyuna düşerse karşıdaki taşları alırsın. Kaplumbağa Hops'a karşı kolay, orta ya da zor seviyede, aynı ekranda ya da online bir arkadaşınla oyna veya günlük bulmacayı çöz.",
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
        "Hearts'ı Hops kaplumbağa ve arkadaşları Pip ile Shelly'ye karşı ücretsiz oyna. 3 kart ver, renge uy, kupalardan ve maça kızından kaç: her kupa 1 puan, maça kızı 13 puan. 26 puanın hepsini alırsan aya ateş edersin. Biri 100 puana ulaşınca oyun biter ve en az puanı olan kazanır. Kolay, Orta ya da Zor seç, günün dağıtımını dene ya da 2–4 arkadaşınla online oyna.",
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
        "Spades'i ücretsiz ve online oyna: kaplumbağa Hops'la takım olup Pip ve Shelly'ye karşı yarış. Kaç el alacağını söyle, aynı türden kart at ve her türü yenen maçayla kes. Takımının sözünü tutarsan el başına 10 puan kazanırsın; fazla elden (fazlalardan) kaçın ya da Nil deyip hiç el alma. 500 puana ilk ulaşan takım kazanır, kısa oyunda 250. Kolay, Orta ya da Zor seç, günün dağıtımını dene veya arkadaşlarınla online Spades oyna.",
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
        "Piramit Solitaire'i ücretsiz ve online oyna: 28 açık kart yedi sıralı bir piramit oluşturur; toplamı 13 eden açıktaki kart çiftlerini kaldırarak piramidi temizlersin. Papaz tek başına 13'tür. Buradaki her dağıtım bir çözücüyle kontrol edildi ve kazanılabilir. Kolay, Orta ya da Zor seç (desteden kaç kez geçebileceğin) ya da günün dağıtımını oyna.",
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
    toepen: {"intro": "Toepen'i ücretsiz online oyna: yalnızca son elin sayıldığı, blöfün işin yarısı olduğu Hollanda'nın bar oyunu. Pip, Hops ve Shelly'ye karşı dörder kartla oynarsın: dördüncü eli alan turu kazanır, diğerleri ceza puanı yer. Toep! diyerek bahsi yükselt, kimin devam edip kimin pas geçtiğini izle. Sınıra ulaşan elenir; ayakta kalan son oyuncu kazanır. Kolaydan zora seviyeler var, istersen arkadaşlarınla online Toepen oyna.", "howTo": ["32 kart, 7'den As'a. Herkes 4 kart alır ve herkes kendi adına oynar; oyun sola doğru ilerler.", "Her renkte kartlar 10, 9, 8, 7, As, Papaz, Kız, Vale sırasıyla güçlüdür: en yüksek 10, en düşük Vale. Koz yok.", "Elinde varsa aynı renkten at; yoksa istediğin kartı oyna. Açılan rengin en yüksek kartı eli alır ve sonraki eli başlatır.", "Yalnızca dördüncü el sayılır: onu kazanan turu alır, oyunda kalan diğer herkes bahis kadar ceza puanı yer.", "Sıran geldiğinde Toep! diyebilirsin: bahis 1 artar. Diğerleri devam eder ya da pas geçer; pas geçen, toepten önceki bahsi yer. Art arda iki kez toep diyemezsin.", "Kirli çamaşır (vuile was): dört kartın da As ya da resimli kart (Papaz, Kız, Vale) ise oyun başlamadan göstererek dört yeni kart alabilirsin.", "10 (ya da 15) ceza puanına ulaşan elenir. Son kalan oyuncu oyunu kazanır."], "tips": ["En güçlü kartını son ele sakla, ilk üç eli zayıf kartlardan kurtulmak için kullan.", "Üçüncü eli alırsan son eli sen başlatırsın: elinde 10 varsa çoğu zaman tur senindir.", "Elinde başlatabileceğin bir rengin 10'u varsa toep de; ya da bahis hâlâ düşükken blöfle rakipleri korkutup oyundan at.", "Bahis ucuzken ve kartların kötüyse erkenden pas geç; zayıf elle devam etmek bir seferde birkaç puana mal olabilir.", "Kimin pas geçtiğini izle: güçlü oyuncular çekilince orta bir kart bile son eli alabilir.", "Yeni mi öğreniyorsun? Bana öğret düğmesine bas: Hops toep mi, devam mı, pas mı diyeceğini söyler ya da oynanacak kartı işaretler, gerekçesini de tek satırda yazar."], "faq": [["Toepen nasıl oynanır?", "Herkes dört kart alır ve dört el oynar; elinde varsa aynı renkten atılır. Yalnızca son el sayılır: onu kazanan turu alır, diğerleri ceza puanı yer. Sırası gelen herkes toep diyerek bahsi yükseltebilir; diğerleri devam eder ya da pas geçer. 10 ceza puanında oyuncular elenir, ayakta kalan son kişi kazanır."], ["Toepen'de en yüksek kart hangisi?", "10. Kart sırası 10, 9, 8, 7, As, Papaz, Kız, Vale şeklindedir; yani en düşük kart Vale'dir."], ["Toep demek (toepen) ne anlama gelir?", "Toep demek bahsi bir puan yükseltmektir. Diğer oyuncular ya yüksek bahsi göze alıp devam eder ya da pas geçip toepten önceki bahsi yer."], ["Kirli çamaşır (vuile was) nedir?", "Yalnızca As, Papaz, Kız ve Vale'den oluşan dört kartlık el. Oyun başlamadan önce gösterip dört yeni kart alabilirsin."], ["Toepen'i arkadaşlarımla online oynayabilir miyim?", "Evet. Online'ı seç, sonra Arkadaşla oyna'yı seçip bağlantıyı gönder. İki ile dört kişi oynayabilir; boş kalan yerleri Hops doldurur."], ["Toepen ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından ücretsiz oyna; indirme ve üyelik yok."]]},
    plump: {"intro": "Oh Hell'i ücretsiz online oyna: kaç el alacağını tam olarak tahmin ettiğin bir kart oyunu. Pip, Hops ve Shelly'ye karşı oynadığın oyunda her turda bir kart eksik dağıtılır: 10'dan 1'e, sonra tekrar yukarı. Alacağın elleri say, tahminini söyle, sonra tam o kadar el al: bir el fazla almak da bir el eksik almak kadar kötüdür. Oh Hell'i açılan kozla oyna ya da İsveç Plump'ı (kozsuz) veya Hollanda Boerenbridge kurallarına geç; tek başına ya da arkadaşlarınla online.", "howTo": ["Normal 52'lik deste, As en yüksek. Herkes kendi başına oynar; oyun sola doğru ilerler.", "1. turda herkese 10 kart dağıtılır, 2. turda 9, böyle 1'e kadar iner ve tekrar 10'a çıkar (19 tur; kısa oyunda 10 tur).", "Destenin üstündeki kart açılır: bu kartın takımı o turun kozudur (Plump'ta koz yoktur).", "Dağıtanın solundan başlayarak herkes kaç el alacağını söyler. Dağıtan en son tahmin eder ve tahminlerin toplamını el sayısına eşitleyemez.", "Elinde varsa aynı takımdan at; yoksa istediğin kartı oyna. En yüksek koz eli alır, koz yoksa açılan takımın en yüksek kartı.", "Tam tahminin kadar el alırsan 10 puan artı elleri kazanırsın. Bir el bile şaşarsan o tur puan alamazsın.", "Son turdan sonra toplamı en yüksek olan kazanır."], "tips": ["As'ları ve yüksek kozları kesin el say; papazları ancak takımında yeterli kart varsa ya da elin küçükse say.", "Elin küçük kartlardan oluşuyorsa 0 demek çoğu zaman en iyi tahmindir: sonra kazanamayacağın yerde en yüksek kartlarını at.", "İstediğin eller tamamsa kaç: kazanan kartın altından oyna ve yüksek kartlarından başkalarının ellerinde kurtul.", "Dağıtanın kısıtı yüzünden masada birinin tahmini mutlaka tutmaz: kimin ele ihtiyacı var, kim hiç el istemiyor, takip et.", "Öğreniyor musun? «Bana öğret» düğmesine bas: Hops gerekçesiyle bir tahmin önerir ya da oynanacak kartı işaretler."], "faq": [["Oh Hell nasıl oynanır?", "Her turda herkese aynı sayıda kart dağıtılır ve herkes kaç el alacağını söyler. Sonra eller oynanır; elinde varsa aynı takımdan atarsın. Yalnızca tahmini tam tutan oyuncu puan alır: 10 puan artı aldığı el sayısı. Kart sayısı her tur değişir ve sonunda toplamı en yüksek olan kazanır."], ["Dağıtan neden istediği sayıyı söyleyemiyor?", "Dağıtan en son tahmin eder ve tahminlerin toplamını el sayısına eşitleyemez. Böylece her turda masada en az bir oyuncunun tahmini tutmaz."], ["Plump nedir?", "İsveç versiyonu: koz yok, en yüksek tahmini yapan açar, tam tutan tahmin 10 artı elleri puan getirir, tutan 0 tahmini ise 5 puan. Tutmayan tahmine ıska denir."], ["Boerenbridge nedir?", "Hollanda versiyonu: açılan koz var, tam tahmine 10 puan artı el başına 2 puan verilir, şaştığın her el için de 2 puan düşer."], ["Arkadaşlarımla online oynayabilir miyim?", "Evet. Online'ı seç, sonra Arkadaşınla oyna'ya bas ve bağlantıyı gönder. İki ile dört kişi oynayabilir; boş koltukları Hops doldurur. Kuralları ve oyun uzunluğunu kurucu seçer."], ["Ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından ücretsiz oyna; indirme ve üyelik yok."]]},
    klaverjassen: {"intro": "Hollanda kafe kâğıt oyunu Klaverjassen'i ücretsiz online oyna; ortağın kaplumbağa Hops, rakiplerin Pip ve Shelly. Koz seç, renge uy, koz kes ve üstüne koz bas; elde dizi, stuk ve dört aynı kart için roem kazan. Kozu seçen takım puanın yarısından fazlasını almazsa nat olur. 16 (ya da 8) dağıtımlık tam bir oyunu Rotterdam veya Amsterdam kurallarıyla, Kolaydan Zora seviyelerle oyna ya da Klaverjassen'i arkadaşlarınla online oyna.", "howTo": ["32 kart, 7'den As'a. Sen ve Hops (karşılıklı), Pip ve Shelly'ye karşı oynarsınız. Herkese 8 kart dağıtılır, oyun sola doğru ilerler.", "Bir renk açılır. Sırayla her oyuncu onu koz yapıp oynar ya da pas der. Dördü de pas derse ilk oyuncu (dağıtanın solundaki) başka bir renk seçmek zorundadır. Zorunlu koz seçeneğinde kozu her zaman ilk oyuncu seçer.", "Renge uy. Koz açıldığında mümkünse daha yüksek koz oyna. Renge uyamıyorsan koz atmak zorundasın; biri zaten koz attıysa üstüne koz basmalısın. Küçük koz atabilmen için elinde yalnızca koz kalmış olmalı.", "Rotterdam kuralları: renge uyamadığında her zaman koz at. Amsterdam kuralları: ortağın eli alıyorsa istediğin kartı oynayabilirsin.", "Koz: Vale 20, 9 14, As 11, 10 10, Papaz 4, Kız 3. Diğer renkler: As 11, 10 10, Papaz 4, Kız 3, Vale 2. Son el 10 puan fazladır: toplam 162.", "Bir eldeki roem, eli alana yazılır: üçlü dizi 20, dörtlü dizi 50, kozun Papaz + Kızı (stuk) 20, dört As, 10, Papaz veya Kız 100, dört Vale 200.", "Kozu seçen takım, roem dahil tüm puanların yarısından fazlasını almalı, yoksa nat olur: diğer takım 162 puanı ve tüm roem'i alır. 8 eli de almak pit'tir: 100 roem fazla. 16 dağıtımdan sonra toplamı yüksek olan kazanır."], "tips": ["Kozun Valesi ve en az iki koz daha, mümkünse 9'la oyna. Vale yoksa çok güçlü bir el gerekir.", "Takımın kozu seçtiyse, rakiplerin elindeki kozları düşürmek için kozları erken oyna, sonra Asları topla.", "Hops bir eli kesin alıyorsa puan ekle: harcayabileceğin bir 10 ya da As, veya roem yapan bir kart.", "Eli rakipler alırken roemi izle: başka bir kart oynayabiliyorsan onlara dizi ya da stuk verme.", "Kozları say: toplam 8 tane. Vale ve 9 çıktıysa, koz As'ın en yüksek koz olur.", "Öğreniyor musun? Bana öğret düğmesine bas: Hops oynayıp oynamamayı önerir ya da oynanacak kartı vurgular ve nedenini tek satırda söyler. Koçlu oyunlar antrenmandır, galibiyet sayılmaz."], "faq": [["Klaverjassen nasıl oynanır?", "Klaverjassen, 32 kartla iki takım halinde dört kişi oynanır. Bir takım kozu seçer, sonra herkes 8 el oynar; renge uyar, uyamayınca koz keser. Kart puanları dağıtım başına 162 eder, buna roem eklenir. Kozu seçen takım yarıdan fazlasını almalıdır; 16 dağıtımdan sonra en çok puanı olan takım kazanır."], ["Klaverjassen'de roem nedir?", "Tek bir elde yapılan kombinasyonlar için bonus puandır; eli alan takım yazar: aynı renkten üç ardışık kart 20, dört ardışık kart 50, kozun Papaz ve Kızı (stuk) 20, dört As, 10, Papaz veya Kız 100, dört Vale 200. Diziler 7 8 9 10 Vale Kız Papaz As şeklinde ilerler."], ["Nat ne demek?", "Kozu seçen takım tüm puanların (kartlar artı roem) yarısından fazlasını alamazsa nat olur: o dağıtımda hiç puan alamaz, diğer takım 162 puanın hepsini ve tüm roem'i alır."], ["Pit nedir?", "8 eli de almak. Pit, 162 kart puanının üstüne 100 roem kazandırır."], ["Rotterdam ve Amsterdam kuralları arasındaki fark nedir?", "Rotterdam kurallarında renge uyamadığında her zaman koz atmalısın. Amsterdam kurallarında ortağın eli zaten alıyorsa koz atmak zorunda değilsin. İkisinde de elinde yalnızca koz kalmadıkça küçük koz atmak yasaktır."], ["Klaverjassen'i arkadaşlarımla online oynayabilir miyim?", "Evet. Online'ı, sonra Arkadaşla oyna'yı seç ve bağlantıyı gönder. Dört kişiyseniz iki kişi iki kişiye karşı oynar; iki ya da üç kişiyseniz boş yerleri Hops ve arkadaşları doldurur. Online oyunlar 8 dağıtımdır (ev sahibi seçerse 16), Rotterdam veya Amsterdam kurallarıyla."], ["Klaverjassen ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcında ücretsiz oyna; indirme ve üyelik yok."]]},
    belote: {
      intro:
        "Belote'u ücretsiz ve online oyna: klasik Fransız kart oyununda kaplumbağa Hops ortağın, rakiplerin Pip ve Shelly. Açılan kartın rengini koz olarak al ya da pas geç, renge uy, gerektiğinde kozla kes, kozun K ve Q'suyla belote ve rebelote de. Kozu alan takım savunmadan fazla puan yapmalı, yoksa dedans olur. 1000 puana (ya da 500 veya 1500) ilk ulaşan takım kazanır. Kolay, Orta ya da Zor seç, istersen deklarasyonları aç veya arkadaşlarınla online Belote oyna.",
      howTo: [
        "7'den asa 32 kart. Sen ve Hops (karşında) Pip ve Shelly'ye karşı. Herkese 5 kart dağıtılır ve sıradaki kart açılır.",
        "Açılan kartın rengini koz olarak al ya da pas geç. Herkes pas derse ikinci turda başka bir renk seçebilirsin.",
        "Alan oyuncu açılan kartı ve 2 kart daha, diğerleri 3 kart alır. Oyun sağa doğru döner.",
        "Renge uy. Uyamıyorsan koz at, ama el Hops'taysa gerekmez. Rakibin kozunu geçebiliyorsan geç; koz açılınca büyüt.",
        "Kozda: J 20, 9 14, as 11, 10 10, K 4, Q 3. Diğer renklerde: as 11, 10 10, K 4, Q 3, J 2. Son el +10: toplam 162.",
        "Kozun K + Q'su: belote, +20. Alan takım savunmadan fazla yapmalı, yoksa dedans (162 rakibe). 8 elin hepsi: kapot, 252.",
      ],
      tips: [
        "Kozun J'si ve en az iki koz daha varsa al, özellikle 9 ya da as varsa. J olmadan almak için çok güçlü bir el gerekir.",
        "Takımın kozu aldıysa erkenden koz açıp rakiplerin kozlarını topla, sonra aslarını oyna.",
        "El kesin Hops'taysa ona puan ver: ihtiyacın olmayan bir 10 ya da as at.",
        "O rengin ası daha çıkmadıysa 10 ile başlama: rakibe 21 puan hediye edersin.",
        "Kozları say: toplam 8 tane. J ve 9 çıktıktan sonra kozun ası en büyüktür.",
        "Öğreniyor musun? Öğret'e bas: Hops almalı mı pas mı geçmeli söyler ya da atılacak kartı parlatır ve nedenini tek satırda anlatır. Yardımlı oyunlar alıştırma sayılır, galibiyete eklenmez.",
      ],
      faq: [
        ["Belote nasıl oynanır?", "Belote dört kişiyle, iki takım hâlinde, 32 kartla oynanır. Koz seçildikten sonra 8 el oynanır; renge uyulur, uyulamıyorsa kozla kesilir. Kartlar her dağıtımda 162 puan eder ve kozu alan takım rakipten fazla puan yapmalıdır. 1000 puana ilk ulaşan takım kazanır."],
        ["Belote'ta kartların değeri nedir?", "Kozda: J 20, 9 14, as 11, 10 10, K 4, Q 3, 8 ve 7 sıfır. Diğer renklerde: as 11, 10 10, K 4, Q 3, J 2, 9, 8 ve 7 sıfır. Son el 10 puan ekler."],
        ["Belote ve rebelote ne demek?", "Kozun K ve Q'su aynı oyuncudaysa 20 puan kazanır. İlk kartı oynarken belote, ikincisini oynarken rebelote der."],
        ["Dedans ne demek?", "Kozu seçen takım savunmadan fazla puan yapamazsa dedans olur: 162 puanın (ve deklarasyonların) hepsini savunma alır. Beraberlikte savunma kendi puanını yazar, alan takımın puanı bir sonraki eli kazananlara gider."],
        ["Kapot nedir?", "8 elin hepsini almak. Kapot yapan takım 162 yerine 252 puan alır."],
        ["Deklarasyon var mı?", "Oyun, çoğu online salonda olduğu gibi varsayılan olarak deklarasyonsuz oynanır. Oyundan önce açarsan 3'lü (20), 4'lü (50) ve 5'li seriler (100) ile dörtlüler (dört J ile 200'e kadar) sayılır."],
        ["Arkadaşlarımla online Belote oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Dört kişiyseniz iki iki karşı karşıya; iki ya da üç kişiyseniz boş yerlere Hops ve arkadaşları oturur. Online oyunlar 500 puana oynanır. Hızlı eşleşme sana başka oyuncular bulur."],
      ],
    },
    chinesecheckers: {
      intro:
        "Çin damasını 2, 3, 4 ya da 6 oyuncuyla ücretsiz online oyna: Oyna'ya bas, oyun sana rakip bulsun ya da hep birlikte aynı cihazda oynayın. On bilyenle altı köşeli yıldızın üzerinden atla ve karşıdaki üçgeni ilk dolduran sen ol. Arkadaşlarınla online da oynayabilirsin: kodunu gönder, herhangi bir telefon ya da bilgisayardan katılsınlar.",
      howTo: [
        "2, 3, 4 ya da 6 oyuncu seç ve yıldızın ortasındaki Oyna'ya bas: her oyuncunun ucu o oturunca yanar. Aynı cihaz, herkesin tek telefon ya da bilgisayarda oynamasını sağlar.",
        "Sıran gelince bir bilye oynat: bilyeye dokun (ya da sürükle), sonra altın bir halkaya dokun. Bir atlayış seçince zincirin her atlaması tahtada numaralanır.",
        "Adım, bilyeyi hemen yanındaki boş deliğe götürür. Atlayış, herhangi bir renkteki tek bir bilyenin üstünden geçip hemen arkasındaki boş deliğe konar.",
        "Bir atlayıştan sonra kondüğün yerden, yapabildiğin kadar ve istediğin yöne atlamaya devam edebilirsin. Üstünden atlanan bilyeler tahtada kalır: taş alınmaz.",
        "Başladığı köşenin karşısındaki üçgeni ilk dolduran kazanır. Hedefinde hâlâ rakip bilyeleri varsa, oradaki tüm delikler dolduğunda ve en az biri senin bilyense kazanırsın.",
      ],
      tips: [
        "Merdiven kur: aralarında birer delik olan sıralı bilyeler, yıldız boyunca uzun atlayış zincirleri yapmanı sağlar.",
        "Geride bilye bırakma. En arkada kalan bir bilye sonunda sana çok sayıda yavaş adıma mal olur.",
        "Rakip bilyeleri de basamak olarak kullan: her rengin üstünden atlanabilir.",
        "Hedef üçgeninin en uç noktasını önce doldur ki arkadan gelen bilyelere yer kalsın.",
        "Bilyelerini başlangıç üçgeninden erken çıkar: modern kurala göre evde kalan bilyeler bir rakibin bitirmesine yardım edebilir.",
        "Takıldın mı? Öğret'e bas, Hops iyi bir hamle gösterip nedenini söylesin; örneğin bir atlayış zincirinin seni kaç sıra ilerlettiğini.",
        "Arkadaşlarınla online oynamak için başlangıç ekranındaki kodu gönder: sayfa açılır açılmaz hazırdır. Her turun bir saati var; biri ayrılırsa yerine başka bir oyuncu geçer.",
      ],
      faq: [
        ["Çin daması nasıl oynanır?", "Her oyuncunun yıldızın bir köşesinde 10 bilyesi vardır. Sırayla bir bilye oynanır: komşu deliğe bir adım ya da tek bilyelerin üstünden arkalarındaki boş deliklere, arka arkaya yapılabildiği kadar atlayış. Karşı köşeyi ilk dolduran kazanır."],
        ["Kendi bilyelerimin üstünden atlayabilir miyim?", "Evet. Hemen arkasındaki delik boş olduğu sürece kendi ya da rakip bilyenin üstünden atlayabilirsin. Taş alınmaz."],
        ["Aynı turda bir adım atıp sonra atlayabilir miyim?", "Hayır. Bir tur ya tek bir adımdır ya da arka arkaya bir veya daha fazla atlayış. Adım attığında turun biter."],
        ["Bir rakip hedef üçgenime bilye bırakırsa ne olur?", "GameLake engellemeye karşı yaygın modern kuralı kullanır: hedef üçgenindeki tüm delikler dolduğu ve bu bilyelerden en az biri senin olduğu anda kazanırsın. Birinin hedefine bilye park etmek onu durduramaz."],
        ["Bir bilye hedef üçgeninden tekrar çıkabilir mi?", "Hayır. Hedef üçgenine ulaşan bir bilye içeride hareket edebilir ama dışarı çıkamaz."],
        ["Kaç kişi oynayabilir?", "İki, üç, dört ya da altı. İki oyuncu karşılıklı köşelerden, üç oyuncu birer atlayarak, dört oyuncu iki karşılıklı çift olarak başlar; altı oyuncu tüm yıldızı doldurur. Her oyuncunun kartı kendi ucunda durur; eve getirdiği bilyeler için on nokta vardır."],
        ["Çin daması Çin'den mi çıkmıştır?", "Hayır. Oyun 1892'de Almanya'da, eski Halma oyununun yıldız biçimli bir hali olarak Stern-Halma adıyla icat edildi. Chinese Checkers adını 1920'lerin sonunda Amerikalı satıcılar verdi."],
        ["Kime karşı oynuyorum?", "Oyna'ya bas, oyun seçtiğin oyuncu sayısı kadar rakip bulsun. Her maçta senin seviyende yeni oyuncular gelir. Arkadaşlarınla tek ekranda oynamak için Aynı cihaz'ı seç; orada Hops sana iyi bir hamle gösterebilir."],
        ["Çin damasını arkadaşlarımla online oynayabilir miyim?", "Evet. Başlangıç ekranından kodu ya da bağlantıyı gönder; bir masaya altı kişiye kadar oturabilir. Hesap gerekmez."],
        ["Çin daması ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcından ücretsiz oyna; indirme yok, hesap yok. Yarıda bırakırsan oyunun kaydedilir."],
      ],
    },
    batak: {
      intro:
        "Batak oyna: Türkiye'nin en sevilen iskambil oyunlarından biri, ücretsiz ve indirmeden. Kaplumbağa Hops ve göletteki arkadaşları Shelly ve Pip'e karşı ihaleye gir, kozu seç ve söylediğin kadar el al; alamazsan batarsın! İhaleli Batak (herkes kendine) ya da Hops'la Eşli Batak oyna, Kolay, Orta veya Zor seç, günün dağıtımını dene ya da arkadaşlarınla online Batak oyna.",
      howTo: [
        "Herkese 13 kart dağıtılır. Oyun sağa doğru (saat yönünün tersine) döner; ihaleye dağıtanın sağındaki oyuncu başlar.",
        "İhale: kaç el alacağını söyle, son sözden yüksek olmalı, ya da pas de. İhale en az 4'ten (Eşli Batak'ta 7'den) başlar, en çok 13 olur. Pas diyen ihaleden çıkar; herkes pas derse dağıtan ihaleyi 4'ten almak zorundadır.",
        "İhaleyi alan kozu söyler ve ilk kartı atar. Koz kırılmadan, yani bir koz oynanmadan koz açılmaz; elinde sadece koz kaldıysa açabilirsin.",
        "Yerdeki türden atmak zorundasın ve elinde varsa yerdeki en büyük karttan büyüğünü atmalısın (yükseltme zorunlu). O tür yoksa koz atarsın, yerde koz varsa elinde büyüğü varsa onu geçersin. İkisi de yoksa istediğin kartı atarsın.",
        "Eli en büyük koz alır; koz yoksa yerdeki türün en büyüğü. Her el 1 puandır. İhaleyi alan sözünü tutarsa aldığı bütün elleri yazar, tutamazsa batar ve ihale kadar puan kaybeder. Diğerleri aldıkları elleri yazar.",
        "Oyun 3, 5 ya da 10 tur sürer (başlangıçta 5). En çok puanı olan kazanır; zirvede eşitlik varsa bir tur daha oynanır.",
      ],
      tips: [
        "En iyi türün koz olursa kaç el alacağını say: aslar, yanında as olan papazlar, büyük kozlar ve beşten fazla her koz için bir el daha. Sadece sayabildiğin kadarını söyle.",
        "İhaleyi almak avantajlıdır: kozu sen seçer, ilk kartı sen atarsın. Ama batmak bütün ihaleye mal olur; orta bir elle ihaleyi başkasına bırak, kendi ellerini topla.",
        "İhale sendeyse kozu erken çek: koz kırılınca büyük kozlarınla başla, ötekilerin kozu bitsin. Sonra asların ve uzun türün güvende olur.",
        "Yükseltme kuralını kullan: küçük bir kartla başla; o türü olan herkes büyüğünü atmak zorunda, papazlar ve kızlar erken düşer.",
        "Kimin yükseltemediğine dikkat et: küçük kart atan oyuncunun o türde daha büyüğü yok demektir.",
        "Bir türde kısa mısın? O tür bitince koz atmak zorunda kalırsın, küçük kozların da el alır.",
        "Öğreniyor musun? Öğret'e bas: Hops ihaleyi, kozu ya da atılacak kartı önerir ve tek cümleyle nedenini söyler. Yardımlı oyunlar alıştırma sayılır, galibiyete yazılmaz.",
      ],
      faq: [
        ["Batak nasıl oynanır?", "Dört oyuncuya 13'er kart dağıtılır ve herkes kaç el alacağını söyler. İhaleyi alan kozu seçer ve ilk kartı atar. Yerdeki türden atmak ve yerdekini geçmek zorundasın; o tür yoksa koz atarsın. Sözünü tutan aldığı elleri yazar, tutamayan batar ve ihale kadar puan kaybeder; diğerleri aldıkları elleri yazar."],
        ["İhaleli Batak'ta ihale en az kaç?", "GameLake'te ihale en az 4'tür; online Batak'ta en yaygın kural budur. Eşli Batak'ta en az 7'dir. Herkes pas derse dağıtan ihaleyi en az 4'ten almak zorundadır."],
        ["Batak'ta batmak ne demek?", "İhaleyi alan oyuncu söylediği kadar el alamazsa batar: ihale kadar puan eksi yazılır. Örneğin 6 deyip 5 el alan oyuncu 6 puan kaybeder."],
        ["Batak'ta büyük atmak zorunlu mu?", "Evet. Yerdeki türden kartın varsa ve yerdeki en büyük karttan büyüğü elindeyse onu atmak zorundasın. O tür yoksa koz atmalısın; yerde koz varsa ve geçebiliyorsan üstüne çıkmalısın."],
        ["Koz ne zaman açılır?", "Önceki ellerden birinde koz oynandıktan sonra (koz kırılınca) ya da elinde sadece koz kaldığında."],
        ["Eşli Batak nasıl oynanır?", "Sen ve karşındaki Hops, Shelly ve Pip'e karşı oynarsınız. İki eşin aldığı eller birlikte sayılır, ihale de takımındır; ihale en az 7'den başlar."],
        ["Arkadaşlarımla online Batak oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç, 2, 3 ya da 4 kişi seç ve bağlantıyı gönder. Boş koltuklara Hops'un gölet arkadaşları oturur, masa her ihaleyi ve kartı kontrol eder. Hızlı eşleşme sana başka bir oyuncu bulur."],
        ["Günün dağıtımı nedir?", "Her gün herkes aynı kartlarla tek tur İhaleli Batak oynar. Par, Hops'un senin yerinde oynayınca aldığı puandır; en az o kadar puan yaparsan parı geçersin."],
      ],
    },
    farkle: {
      intro:
        "Farkle'ı ücretsiz online oyna: Zilch ya da 10.000 adıyla da bilinen, şansını zorladığın klasik zar oyunu. Altı zar at, puan getirenleri ayır ve karar ver: daha çok puan için yeniden at ya da bir Farkle turunu silip süpürmeden puanı kasaya koy. Kaplumbağa Hops ve arkadaşlarıyla 10.000'e yarış, telefonu 2-4 oyuncu arasında dolaştır ya da arkadaşlarınla online Farkle oyna.",
      howTo: [
        "1 ila 3 bota karşı oynamak için Kolay, Orta ya da Zor'u; tek cihazı 2-4 kişi arasında dolaştırmak için Arkadaşlar'ı seç. Oyuncu sayısını seçip Başla'ya bas.",
        "Altı zar atmak için At'a bas, sonra puan getiren zarlara dokunup ayır: her 1 100, her 5 50 puan, üçlü ise yüz × 100 puan (üç tane 1 1.000). Bir üçlünün tek zarına dokunursan üçü birden seçilir.",
        "Büyük kombinasyonlar daha çok getirir: dörtlü, beşli ya da altılı 1.000, 2.000 ya da 3.000; 1–6 kent, üç çift ya da dörtlü + çift 1.500; iki üçlü 2.500. Tam liste için tur toplamının yanındaki ?'e dokun.",
        "Sonra kalan zarları atmak için At'a, turun puanını skoruna eklemek için Kasaya koy'a bas. Hiç puan getiren zar çıkmazsa Farkle olur ve turun tamamı gider. Altı zarın hepsi puan getirirse sıcak zarlar: altısını yeniden at.",
        "10.000'e ilk ulaşan hedefi belirler, diğerlerinin onu geçmek için son bir turu olur; en yüksek skor kazanır. Günlük modda herkes aynı zarları alır: 5 turda olabildiğince çok puan topla ve Hops'u geç.",
      ],
      tips: [
        "6 ya da 5 zarla atmaya devam et: Farkle ihtimali yalnızca yaklaşık yüzde 2 ya da yüzde 8. 2 zarla yüzde 44, 1 zarla yüzde 67, yani tur hâlâ küçük değilse kasaya koy.",
        "Puan getiren her zarı ayırmak zorunda değilsin. Bir 1 ve bir 5 varsa yalnızca 1'i ayırmak sana dört yerine beş zar bırakır: daha güvenli, ortalamada daha çok puan.",
        "Sona doğru gerideysen daha çok risk al. Çok öndeysen küçük turları kasaya koy, bırak diğerleri seni kovalasın.",
        "Son turda lideri geçmen gerekir, o yüzden onu geçene kadar atmaya devam et: daha azını kasaya koymak kaybetmekle aynı.",
        "Öğret'i aç, Hops hangi zarları ayıracağını ve atman mı kasaya koyman mı gerektiğini Farkle ihtimaliyle birlikte söylesin.",
        "İlk kasaya koyduğun puanın en az 500 olması kuralını mı seviyorsun? Başla'ya basmadan önce Tabloya girmek için 500'ü aç.",
        "Arkadaşlarınla online oynamak için Çevrimiçi'ni aç, Arkadaşınla oyna'yı seç, 2, 3 ya da 4 oyuncu seç ve bağlantıyı gönder. Boş koltuklara Hops oturabilir. Zarları herkes için masa atar, kimse hile yapamaz; her hamlenin 30 saniyelik saati vardır.",
      ],
      faq: [
        ["Farkle nasıl oynanır?", "Altı zar at ve puan getiren en az bir zarı ayır. Sonra turunu büyütmek için kalanları at ya da puanı kasaya koy. Bir atışta puan getiren hiçbir şey yoksa Farkle olur ve turun puanları gider. 10.000'e ilk ulaşan son turu başlatır, en yüksek skor kazanır."],
        ["Farkle'da neler puan getirir?", "Her 1 100, her 5 50 puan. Üçlü yüz × 100 puan, yalnızca üç tane 1 1.000 puan. Dörtlü, beşli ve altılı 1.000, 2.000 ve 3.000. 1–6 kent, üç çift ya da dörtlü + çift 1.500, iki üçlü 2.500. Puan getiren zarlar aynı atıştan gelmeli."],
        ["Farkle nedir?", "Hiçbir zarın puan getirmediği atış: 1 yok, 5 yok, üçlü yok, altı zarlık kombinasyon da yok. Turun hemen biter ve o tur ayırdığın bütün puanlar gider."],
        ["Sıcak zarlar nedir?", "Aynı turda altı zarın hepsini puan getiren zar olarak ayırdıysan hepsini toplar ve topladığın puanı kaybetmeden altı zarı yeniden atarsın. Farkle yapmadığın sürece devam edebilirsin."],
        ["Farkle yapma ihtimali nedir?", "Kaç zar attığına bağlı: 6 zarla yaklaşık yüzde 2,3, 5 zarla 7,7, 4 zarla 15,7, 3 zarla 27,8, 2 zarla 44,4 ve 1 zarla 66,7."],
        ["Farkle, Zilch ya da 10.000 ile aynı oyun mu?", "Evet, aynı zar oyunu ailesinin farklı adları; puanlama masadan masaya biraz değişir. GameLake en yaygın modern puanlamayı kullanır: son turdan sonra 10.000'e ilk ulaşan kazanır."],
        ["Hops ne kadar iyi oynuyor?", "Kolay'da sezgiyle oynar ve kabaca belli sınırlarda kasaya koyar. Orta'da puan getiren her zarı ayırır ve ortalama puan ne diyorsa ona göre kasaya koyar. Zor'da kazanmak için oynar: bazen daha çok zar atmak için daha az zar ayırır, ne zaman kasaya koyacağını kalan zarlara ve herkesin skoruna göre seçer."],
        ["Arkadaşlarımla online Farkle oynayabilir miyim?", "Evet. Çevrimiçi'ni, ardından Arkadaşınla oyna'yı seç, 2-4 oyuncu seç ve bağlantıyı gönder. Arkadaşların bağlantıya dokunup uygulama ve hesap olmadan herhangi bir telefon ya da bilgisayardan katılır. Hızlı eşleşme ise sana bir rakip bulur."],
        ["Farkle ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez. Yarıda bırakırsan oyunun kaydedilir."],
      ],
    },
    shutthebox: {
      intro:
        "Kutuyu Kapat'ı ücretsiz online oyna: iki zar at ve hiçbir şey tutmayana kadar toplamı tutan kapakları kapat. Açık kalan kapaklar puanındır, yani az olan iyidir; hepsini kapatırsan hemen kazanırsın. Tek başına bir tur oyna, Hops ve arkadaşlarına karşı yarış, telefonu elden ele ver, online oyna ya da günün zarlarını dene.",
      howTo: [
        "Zarları at. 7 ve üstündeki kapaklardan biri açık olduğu sürece iki zar atarsın; hepsi kapanınca bir ya da iki zar seçebilirsin.",
        "Toplamı tam zar kadar olan açık kapaklara dokun; istediğin kadar kapak kullanabilirsin (9; 9, 8+1, 5+4 ya da 6+2+1 olabilir).",
        "Yeniden at ve kapatmaya devam et. Hiçbir açık kapak birleşimi zarını tutmazsa turun biter.",
        "Puanın, açık kalan kapakların toplamıdır. Herkes bir tur oynar ve en düşük puan kazanır.",
        "Bütün kapakları kapatırsan kutuyu kapatırsın: 0 puan ve anında galibiyet. Uzun kutuda daha zor bir oyun için 1'den 12'ye kapak var.",
      ],
      tips: [
        "Önce yüksek kapakları kapat. 9 ya da 8 ancak büyük bir zarla kapanır, düşük kapaklar ise pek çok şekilde birleşir.",
        "Seçme şansın varsa açık sayıları dağınık bırak; böylece sonraki zarların daha çoğu tutar.",
        "7, 8 ve 9 kapandıktan sonra açık kapakların hepsi 6 ya da altındaysa tek zar at: küçük toplamlar çok daha sık tutar.",
        "Kalanı say: 4'te biten bir tur 12'de biten turu yener; kutuyu kapatamasan bile her kapak önemlidir.",
        "Takıldın mı? Öğret'e dokun: Hops zarın için en iyi kapakları gösterir ve sonraki zarın ne sıklıkla tutacağını söyler.",
      ],
      faq: [
        ["Kutuyu Kapat nasıl oynanır?", "İki zar at ve toplamı tutan açık kapakları kapat; tek kapak ya da birkaç kapak olabilir. Hiçbir şey tutmayana kadar atmaya devam et. Açık kalan kapaklar puanındır ve en düşük puan kazanır."],
        ["Ne zaman tek zar atılabilir?", "GameLake'te 7, 8 ve 9 kapandığında (uzun kutuda bunların üstündekiler de) tek zar atabilirsin. Ondan önce her zaman iki zar atılır."],
        ["Kutuyu kapatmak ne demek?", "Bütün kapakları kapatmak demek. Puanın 0 olur ve diğerleri ne yaparsa yapsın oyunu hemen kazanırsın."],
        ["En iyi taktik nedir?", "Kapatabildiğin en yüksek kapakları kapat, açık sayıları dağınık tut ve yalnızca küçük kapaklar kalınca tek zara geç. Öğret her zar için en iyi hamleyi gösterir."],
        ["Arkadaşlarımla oynayabilir miyim?", "Evet. Aynı ekranda 2-4 kişi telefonu elden ele verebilir ya da Online'ı seçip bir bağlantı gönderebilirsin. Hops ve arkadaşlarına karşı ya da tek başına da oynayabilirsin."],
      ],
    },
    morris: {
      intro:
        "Dünyanın en eski masa oyunlarından Dokuz Taş'ı ücretsiz online oyna. Dokuz taşını yerleştir, çizgiler boyunca kaydır ve üç taşı aynı çizgiye dizerek üçleme yap, rakibin bir taşını al. Rakip bulmak için Oyna'ya bas, aynı cihazda bir arkadaşınla oyna ya da kodunu gönderip online oyna.",
      howTo: [
        "Tahtada, dört çizgiyle birleşen iç içe üç karede 24 nokta vardır. Sen beyazla oynar ve ilk hamleyi yaparsın; iki tarafın da 9 taşı vardır.",
        "Önce sırayla boş bir noktaya birer taş koyarsınız, 18 taşın hepsi tahtaya girene kadar.",
        "Sonra sırayla taşlarından birini bir çizgi boyunca yandaki boş noktaya kaydırırsın.",
        "Bir çizgide üç taşın üçleme yapar: rakibin bir taşına dokunup al. Üçlemedeki taşlar alınamaz, hepsi üçlemedeyse alınabilir.",
        "Bir tarafın üç taşı kalınca o taraf boş herhangi bir noktaya uçabilir (başlangıç ekranında Uçma'yı kapatabilirsin). Rakibin iki taşı kalınca ya da hamlesi olmayınca kazanırsın.",
      ],
      tips: [
        "Yerleştirirken çizgilerin kesiştiği noktaları (kenarların ortası) al: dört komşuları vardır, köşelerin ise iki.",
        "Yerleştirirken üçleme için acele etme. Hops'un ikili dizisini kesen bir taş çoğu zaman daha değerlidir.",
        "Çift üçleme kur: iki üçleme arasında gidip gelen bir taş her hamlede bir taş alır.",
        "Taşlarının hareket alanı kalsın. Hamlesi kalmayan oyuncu, çok taşı olsa bile kaybeder.",
        "Takıldın mı? Öğret'e dokun: Hops iyi bir hamle gösterip nedenini anlatır; bir üçlemeyi kesmek ya da sonraki tur için açmak gibi.",
      ],
      faq: [
        ["Dokuz Taş nasıl kazanılır?", "Rakibi yalnızca iki taşla ya da hiç hamlesi olmadan bırak. Kapattığın her üçleme rakibinden bir taş alır."],
        ["Üçleme nedir?", "Aynı renkten üç taşın bir çizgide dizilmesidir. Üçleme kapatınca rakibin bir taşını alırsın; ama hepsi üçlemede değilse üçlemedeki bir taşı alamazsın."],
        ["Uçmak ne demek?", "Bir tarafın yalnızca üç taşı kalınca, taşını çizgiyi izlemeden herhangi bir boş noktaya götürebilir. Bu kural olmadan oynamak için başlangıç ekranında Uçma'yı kapat."],
        ["Oyun berabere bitebilir mi?", "Evet. Üç kez tekrar eden bir pozisyon ya da üçlemesiz art arda 50 hamle berabere sayılır."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. Tek telefonda ya da bilgisayarda oynamak için Aynı cihaz'ı seç ya da online oynamak için başlangıç ekranından kodunu gönder."],
      ],
    },    truco: {
      intro:
        "Arjantin ve Uruguay'ın blöf kart oyunu Truco'yu ücretsiz online oyna. Her elde İspanyol destesinden üç kart alırsın: üç elden ikisini al, aynı türden en iyi iki kartın için envido çağır ve elin değerini artırmak için truco çağır. Hops'a karşı Kolay, Orta ya da Zor seviyede ya da bir arkadaşınla online oyna.",
      howTo: [
        "Truco 40 kartlık İspanyol destesiyle oynanır: kılıç, sopa, altın ve kupa; 1'den 7'ye ve 10'dan 12'ye. Herkes üç kart alır.",
        "Kartların özel bir sırası var. Yüksekten düşüğe: kılıç ası, sopa ası, kılıç 7, altın 7, tüm 3'ler, tüm 2'ler, altın ve kupa asları, 12'ler, 11'ler, 10'lar, diğer 7'ler, 6'lar, 5'ler ve 4'ler.",
        "Her elde birer kart oynanır, yüksek olan alır. Üç elden ikisini alan eli kazanır. Eşit güçteki kartlar berabere kalır ve sonraki el belirler.",
        "İlk elde, kartını oynamadan önce envido çağırabilirsin: yüksek envido kazanır. Envidon 20 artı aynı türden en iyi iki kartındır (10, 11 ve 12 sıfır sayılır); aynı türden iki kartın yoksa en yüksek kartındır.",
        "Sıran geldiğinde truco çağırabilirsin: el artık 2 puan. Rakip kabul eder, reddeder (1 puan alırsın ve el biter) ya da retruco'ya (3) yükseltir; sen de vale cuatro'ya (4) çıkabilirsin. 15'e ya da 30'a ilk ulaşan kazanır.",
      ],
      tips: [
        "Kartlar gelir gelmez envidonu say: 27 ve üstü çağırmaya değer, 30 ve üstü güçlüdür.",
        "Envido önce gelir: ilk elde truco çağrılırsa yine envido ile yanıt verebilirsin, truco bekler.",
        "İlk ele orta bir kartla başla. En iyi kartını ikinci ele saklamak çoğu zaman eli kazandırır.",
        "Ret, sadece çağrıdan önceki değeri kaybettirir: kartların zayıfsa büyük bir yükseltmeyi reddet.",
        "Takıldın mı? Öğret'e dokun: Hops senin için bir kart ya da çağrı seçer ve nedenini anlatır.",
      ],
      faq: [
        ["Truco'da en yüksek kart hangisi?", "Kılıç ası, ardından sopa ası, kılıç 7 ve altın 7. Sonra tüm 3'ler ve tüm 2'ler gelir."],
        ["Envido nasıl sayılır?", "Aynı türden iki kart 20 artı numaralarıdır; 10, 11 ve 12 sıfır sayılır, yani en yüksek 33'tür (bir türün 7 ve 6'sı). Aynı türden iki kartın yoksa envidon en yüksek tek kartındır."],
        ["Bir el berabere biterse ne olur?", "İlk el berabere biterse ikinci el sonucu belirler. İlkini alıp ikincide berabere kalırsan el senindir. Hepsi berabereyse eli başlatan kazanır."],
        ["Kabul ve ret ne demek?", "Kabul, çağrıyı kabul eder ve oynanır. Ret ise reddeder: çağıran, çağrıdan önceki değeri alır ve reddedilen truco eli bitirir."],
        ["Truco'yu bir arkadaşımla oynayabilir miyim?", "Evet. Online'ı seç ve bağlantıyı bir arkadaşına gönder; masa sahibi 15 ya da 30 puanlık oyunu seçer."],
      ],
    },

    yatzy: {
      intro:
        "Yatzy'yi ücretsiz online oyna: klasik beş zarlı zar oyunu. Her turda en fazla üç kez at, istediğin zarları tut ve puan tablondaki 13 kutuyu doldur; Birlerden Yatzy'ye, yani 50 puanlık beş aynı zara kadar. Kaplumbağa Hops'u Kolay, Orta ya da Zor seviyede yen, telefonu 2-4 oyuncu arasında dolaştır, arkadaşlarınla online oyna ya da herkesin aynı zarları aldığı Günlük oyunu dene.",
      howTo: [
        "1-3 bota karşı oynamak için Kolay, Orta veya Zor'u, tek cihazı 2-4 oyuncu arasında dolaştırmak için Arkadaşlar'ı seç. Oyuncu sayısını ve puan tablosunu (Klasik ya da İskandinav) seçip Başla'ya dokun.",
        "Beş zarı atmak için At'a dokun. Tutmak istediğin zarlara dokun (yükselip Tut yazarlar), sonra diğerlerini yeniden at. Bir turda en fazla üç kez atabilirsin; At düğmesindeki noktalar kalan atış hakkını gösterir.",
        "Her atıştan sonra tablondaki boş kutular, bu zarların orada kaç puan edeceğini gösterir. Yazmak için bir kutuya dokun. Her kutu yalnızca bir kez kullanılır; bazen 0 yazmak gerekir: kutuyu çizmek için iki kez dokun.",
        "Üst bölüm: Birlerden Altılara, o sayıdaki zarlar toplanır. Burada 63 ve üstüne ulaşırsan (her sayıdan üç tane) 35 puan bonus alırsın. Alt bölüm: Üçlü ve Dörtlü (beş zarın toplamı), Full house 25, Küçük kent (art arda dört) 30, Büyük kent (art arda beş) 40, Yatzy 50 ve Şans (her atış, tüm zarların toplamı).",
        "50'den sonraki her Yatzy +100 değerindedir ve joker olur. 13 kutunun hepsi dolunca en yüksek toplam kazanır. Üstteki sekmeler herkesin toplamını gösterir; bir oyuncunun tablosunu görmek için sekmesine dokun.",
      ],
      tips: [
        "Üst bölümde her sayıdan üç tane hedefle: toplam tam 63 eder ve bonusu getirir. Üstte 5'lerden ya da 6'lardan dörtlü, zayıf bir kutuyu telafi eder.",
        "Bir çiftten kent kovalamaya kalkma: 3-4-5 ya da 2-3-4-5 dizisini tut, ama bir çift ve üç tek zar varsa genelde çifti tutmak daha iyidir.",
        "Şans kutusunu, hiçbir yere uymayan yüksek bir atış için yedek olarak sakla; oyunun başında küçük bir toplam için harcama.",
        "Kötü giden bir turda, ortalamada iyi puan getiren bir kutu yerine sana az değeri olan bir kutuyu çiz: Birler ya da oyunun sonlarında Yatzy gibi.",
        "Büyük kent hangi sayılarla olursa olsun 40, Full house 25 eder: attığın anda yaz.",
        "Öğret'i aç, Hops hangi zarları tutacağını ya da hangi kutuya yazacağını tek satırlık bir nedenle söylesin. Zor seviyedeki Hops beklenen değere göre oynar ve zorlu bir rakiptir.",
        "İskandinav kurallarını mı seviyorsun? Başlamadan o tabloyu seç: Bir çift ve İki çift eklenir, yalnızca aynı zarlar sayılır, kentler 1-2-3-4-5 (15) ve 2-3-4-5-6 (20) olur, bonus 50'dir.",
      ],
      faq: [
        ["Yatzy nasıl oynanır?", "Sıran gelince beş zarı en fazla üç kez atarsın, atışlar arasında istediğin zarları tutarsın ve sonucu tablondaki 13 kutudan birine yazarsın. Her kutu bir kez kullanılır; 13 turdan sonra tablo dolar ve en yüksek toplam kazanır."],
        ["Yatzy'de puanlar nasıl hesaplanır?", "Birlerden Altılara o sayıdaki zarlar toplanır, 63'e ulaşınca 35 bonus gelir. Üçlü ve Dörtlü beş zarın toplamını, Full house 25, Küçük kent 30, Büyük kent 40, Yatzy (beşi aynı) 50, Şans da beş zarın toplamını verir."],
        ["Yatzy bonusu nedir?", "Birlerden Altılara kadar olan kutuların toplamı 63 ve üstüyse 35 puan bonus alırsın (İskandinav Yatzy'de 50). 63, her sayıdan üç tane demektir."],
        ["İkinci bir Yatzy atarsam ne olur?", "Yatzy kutunda zaten 50 varsa, her yeni Yatzy +100 değerindedir. Aynı zamanda jokerdir: boşsa kendi üst kutusuna, değilse herhangi bir alt kutuya yazılır; orada Full house ve kentler tam değer alır."],
        ["Yatzy ile Yahtzee aynı oyun mu?", "Evet, aynı beş zarlı oyunun farklı adları. Klasik tablo bilinen 13 kutuyu kullanır, İskandinav tablo ise çiftli ve sabit kentli kuzey kurallarıyla oynanır."],
        ["Yatzy atma olasılığı nedir?", "Üç atış hakkıyla ve en çok gelen sayıyı tutarak oynanan turların yaklaşık %4,6'sı beşi aynı zarla biter. Tek bir atışta ise 7.776'da 6, yani yaklaşık %0,08'dir."],
        ["Alınabilecek en yüksek puan kaç?", "Ek Yatzy olmadan klasik tabloda 375, İskandinav tabloda 374. Her ek Yatzy'nin +100'ü ile klasik puan çok daha yükseğe çıkabilir."],
        ["Yatzy'yi arkadaşlarımla online oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç, 2-4 oyuncu belirle ve bağlantıyı gönder. Zarları herkes için masa atar, kimse hile yapamaz; boş koltuklara Hops oturur."],
      ],
    },
    okey: {
      intro:
        "Okey oyna, ücretsiz ve üyeliksiz! Kahvehanelerin vazgeçilmez taş oyunu: 106 taş, dört oyuncu. Masada sen, Hops kaplumbağa ve göletteki arkadaşları Pip ile Shelly varsınız. Taş çek, taş at; 14 taşını seri ve perlere ya da 7 çifte dizip eli ilk sen bitir. Okey her taşın yerine geçer, hangisi olduğunu da gösterge söyler. Kolay, Orta ya da Zor seç ya da arkadaşlarınla online okey oyna: bir masada dört kişiye kadar.",
      howTo: [
        "Oyunda 106 taş var: kırmızı, sarı, mavi ve siyah renklerde 1'den 13'e kadar sayılar, her birinden iki tane, bir de iki sahte okey. Dağıtımdan sonra bir taş gösterge olarak açılır.",
        "Okey, göstergenin aynı renkteki bir üstüdür (13'ten sonra 1 gelir). İki okey de her taşın yerine geçer; sahte okeyler ise okeyin kendi rengini ve sayısını alır. Masanın ortasında okey altın çerçeveyle gösterilir.",
        "Başlayan oyuncu 15 taş alır ve bir taş atar, diğerlerinde 14 taş vardır. Oyun sağa doğru döner. Sıran gelince ortadaki destenin üstündeki taşı ya da solundaki oyuncunun attığı taşı al, sonra köşene bir taş at.",
        "Istakanı diz. Seri, aynı renkte en az 3 sıralı taştır (1, 13'ten sonra gelebilir: 12-13-1 gibi); per, aynı sayının farklı renklerdeki 3 ya da 4 taşıdır. Taşları sürükleyerek yerini değiştir ya da Seri diz, Per diz ve Çift diz düğmelerine dokun.",
        "14 taşın perlere ya da 7 çifte oturunca Bitir'e dokun: 15. taşın ortaya kapanır ve el senindir. Diğer herkes 2 puan kaybeder; okey atarak ya da çiftten bitirirsen 4, ikisi birden olursa 8 puan.",
        "İlk sırana göstergenin eşi elindeyse Göster'e dokun, diğer herkes 1 puan kaybeder. Herkes 20 puanla başlar (kısa oyunda 10); biri 0'a inince en yüksek puanlı oyuncu kazanır.",
      ],
      tips: [
        "Önce okeyi bul: göstergeye bak, aynı renkte bir üstünü say ve iki okeyi de sakla. Okey atmak, sağındaki oyuncuya bedava joker vermek demektir.",
        "İki yana açılan ikilileri tut (kırmızı 5-6 hem 4'ü hem 7'yi bekler); arası boş ikililer (kırmızı 5-7) yalnızca 6'yı bekler.",
        "Solundaki taşa dikkat et: yerden almak ne topladığını herkese gösterir. Bir peri tamamlıyorsa ya da güçlü bir ikiliye oturuyorsa al.",
        "Sağındakini besleme. Daha önce yerden mavi 8 aldıysa mavi 7, mavi 9 ya da başka bir 8 atmadan önce iki kez düşün.",
        "Çıkan taşları say. Bir taşın iki kopyası da köşelere atıldıysa onu bekleyen ikili ölüdür; önce onu boz.",
        "Daha başta beş ya da daha fazla çiftin varsa çifte gitmek çoğu zaman daha hızlıdır ve herkese 4 puan kaybettirir.",
        "Okeyi bitişe sakla: okey atarak bitirmek kazancını ikiye katlar.",
        "Öğreniyor musun? Öğret'e bas: Hops alacağın ya da atacağın taşı gösterir ya da bitirebileceğini söyler, nedenini de tek cümleyle açıklar.",
      ],
      faq: [
        ["Okey nasıl oynanır?", "Dört oyuncuya 14'er taş dağıtılır, başlayana 15. Sırayla ortadan ya da solundaki oyuncunun attığı taşı alır, bir taş atarsın. 14 taşını seri ve perlere ya da 7 çifte ilk dizen oyuncu, 15. taşı ortaya kapatarak eli bitirir ve kazanır."],
        ["Okey taşı hangisi?", "Okey, açık duran göstergenin aynı renkteki bir üstüdür; 13'ten sonra 1 gelir. İki kopyası da jokerdir. İki sahte okey ise okeyin kendi rengini ve sayısını alır."],
        ["12-13-1 seri olur mu?", "Evet. 1, 13'ten sonra gelebilir, yani 11-12-13-1 geçerli bir seridir. Ama başa dönülmez: 13-1-2 seri sayılmaz."],
        ["Okeyde puan nasıl hesaplanır?", "Klasik puanlı oyunda herkes 20 puanla başlar. Biri eli bitirince diğer herkes 2 puan kaybeder. Okey atarak ya da çiftten bitirmek herkese 4, ikisi birden 8 puan kaybettirir. İlk sırada göstergeyi göstermek diğer herkese 1 puan kaybettirir. Bir oyuncu 0'a inince en yüksek puanlı oyuncu kazanır."],
        ["Gösterge göstermek ne demek?", "Açık duran gösterge taşının eşi elindeyse ilk sırana onu gösterebilirsin; diğer herkes 1 puan kaybeder. İlk sıran geçtikten sonra gösteremezsin."],
        ["Ortada taş biterse ne olur?", "Son taş çekilip atılana kadar kimse bitiremezse el kazanansız biter ve kimse puan kaybetmez."],
        ["Arkadaşlarımla online okey oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç, 2, 3 ya da 4 oyuncu belirle ve bağlantıyı gönder. Boş yerlere Hops'un gölet arkadaşları oturur, yani masada her zaman dört ıstaka olur. Hızlı eşleşme sana başka bir oyuncu bulur."],
        ["Bu 101 okey mi?", "Hayır. Bu, eli eksiksiz dizerek bitirdiğin standart okey. Perlerle 101 sayı açarak oynanan 101 okey ayrı bir oyundur."],
      ],
    },
    okey101: {
      intro:
        "101 Okey'i ücretsiz ve indirmeden online oyna: taşlarını masaya açtığın Türk okey oyunu. 106 taş, dört oyuncu ve elindekileri ilk bitirme yarışı. Kaplumbağa Hops ve arkadaşları Pip ile Shelly'ye karşı tekli ya da eşli oynarsın; son elden sonra en düşük toplam kazanır. 101 puanlık seri ve perle ya da beş çiftle elini aç, sonra ıstakan boşalana kadar masaya işle. Kolay, Orta ya da Zor seç veya arkadaşlarınla masada dört kişiye kadar 101 online oyna.",
      howTo: [
        "Oyunda 106 taş var: kırmızı, sarı, mavi ve siyahta 1'den 13'e ikişer taş ve iki sahte okey. Bir taş gösterge olarak açılır; aynı renkte bir büyüğü okeydir ve iki okey de joker olur. Sahte okeyler okeyin kendi taşı yerine geçer.",
        "Başlayan 22 taş alır ve çekmeden oynar; diğerlerinde 21 taş vardır. Sıran gelince ortadaki desteden çek ya da solundaki oyuncunun attığı taşı al; ama yalnızca bu el masada kullanacaksan.",
        "Perler: seriler (aynı renkte art arda en az üç taş; 1 sadece küçük sayılır, 12-13-1 olmaz), perler (aynı sayının farklı renklerde üç ya da dört taşı) ve çiftler (aynı iki taş).",
        "Açmak için bir elde 101 puan ya da daha fazla seri ve per indir (sayıları topla; okey yerine geçtiği taş kadar sayılır) ya da beş çift aç. Taşlara dokun, her peri Diz ile açılış tepsine koy, tepside 101 görünce Aç'a bas.",
        "Açtıktan sonra kendi türünde yeni perler açabilir ve masadaki her seriye ve pere taş işleyebilirsin: bir taşa, sonra parlayan pere dokun. Çiftlere kimse işleyemez; masadaki okey yerinde kalır.",
        "Her eli bir taş atarak bitir. Okey ya da masaya işlenen bir taş atmak 101 ceza yazar. Son taş hariç hepsini açıp sonuncuyu atan eli bitirir: sana −101, diğerlerine elinde kalan taşların toplamı (hiç açamayana 202). Okey atarak ya da çiftten bitirmek her şeyi ikiye katlar; tek seferde hepsini açmak (elden bitmek) −202 yazar.",
      ],
      tips: [
        "Açmadan önce elini say: Perler düğmesi en iyi seri ve perlerini dizer, 101'e ne kadar yakın olduğunu görürsün.",
        "Büyük taşlar daha çabuk açar: 13'lerden bir per tek başına 39 eder, 1'lerden üç per sadece 9. Ama biri bitirince elde kalan büyük taşlar en çok yazar.",
        "Okeyi açılış için sakla. Bir serinin iki parçasını birleştirir; elde kalan okey ise 101 yazar.",
        "Atmadan önce masaya bak: oradaki bir seriye ya da pere işlenen taş 101'lik bir hatadır. Oyun seni uyarır ve tekrar sorar.",
        "Solundaki taşı izle. Ancak hemen kullanırsan alabilirsin; en iyisi açılışını tamamladığı zamandır.",
        "Çiftten açmak kumar gibidir: bitirirsen herkesin puanı ikiye katlanır, ama senin elinde kalan da iki kat yazar.",
        "Eşli oyunda takımına yardım et: ortağının perlerine yarayan taşları sağındaki rakibe atma.",
        "Yeni mi öğreniyorsun? Öğret düğmesine bas: Hops alacağın taşı, açacağın peri ya da atacağın taşı gösterir, açabileceğin zaman açılış tepsini doldurur.",
      ],
      faq: [
        ["101 Okey nasıl oynanır?", "Herkesin 21 taşı vardır (başlayanın 22). Sıran gelince çekersin, açabiliyorsan per açarsın ve bir taş atarsın. Bir elde en az 101 puanlık seri ve perle ya da beş çiftle açarsın; sonra masaya taş işleyebilirsin. Attığı son taş hariç her şeyini açan eli bitirir; bütün eller bitince en düşük toplam kazanır."],
        ["101'de açmak için kaç puan gerekir?", "Aynı elde indirilen seri ve perlerden 101 puan; her taş üzerindeki sayı kadar sayılır, okey yerine geçtiği taş kadar. Bunun yerine beş çiftle de açabilirsin."],
        ["101 Okey puanı nasıl hesaplanır?", "Eli bitiren −101 yazar. Diğerleri elinde kalan sayıları yazar, hiç açamayan 202. Okey atarak ya da çiftten bitirmek puanları ikiye katlar, ikisi birden dört katına çıkarır. Okey ya da masaya işlenen bir taş atmak 101 ceza ekler."],
        ["Ortadaki taşlar bitince ne olur?", "El kazanansız biter: herkes elinde kalan taşları yazar (çiftten açtıysa iki katı), hiç açamayan 202 yazar."],
        ["Seride 13'ten sonra 1 gelir mi?", "Hayır. 101 Okey'de 1 sadece küçük sayılır: 1-2-3 seridir, 12-13-1 değildir."],
        ["Eşli 101 nedir?", "Sen ve Pip, karşılıklı oturup Hops ve Shelly'ye karşı oynarsınız. Herkes normal puanlanır, eli bitirenin eşi o el 0 yazar ve toplamı düşük olan takım kazanır."],
        ["Arkadaşlarımla online 101 oynayabilir miyim?", "Evet. Online'ı, sonra Arkadaşınla oyna'yı seç; 2-4 oyuncu, tekli ya da eşli ve 3, 5 ya da 11 el seçip bağlantıyı gönder. Boş yerlerde Hops'un arkadaşları oynar, masada her zaman dört ıstaka olur."],
        ["Normal okeyle aynı mı?", "Hayır. Normal okeyde 14 taşı elinde dizerek bitirirsin. 101'de perlerini masaya açarsın, açmak için 101 puan gerekir ve kalan taşlarla puanlanırsın; en düşük toplam kazanır."],
      ],
    },
    golf: {
      intro:
        "Golf Solitaire'i ücretsiz online oyna: 35 kart yedi sütunda açık durur; kartları, türü ne olursa olsun, açık destedeki karttan bir büyük ya da bir küçükse desteye atarak sütunları temizlersin. Gerçek golf gibi dokuz delikte oynanır: her delik masada bıraktığın kartları sayar, yani az olan iyidir. Buradaki her dağıtım bir çözücüyle kontrol edildi ve temizlenebilir. Kolay, Orta ya da Zor seç ya da günün deliğini oyna.",
      howTo: [
        "Her sütunun en alttaki kartı serbesttir. Açık destenin üstündeki karttan bir büyük ya da bir küçükse onu desteye at: 7, 6'nın ya da 8'in üstüne gider. Kart türü önemli değil.",
        "Serbest bir karta dokunarak oyna ya da desteye sürükle. Kolay'da uyan kartlar parlar.",
        "Hiçbir şey uymuyorsa kapalı desteye dokunup açık desteye yeni bir kart aç. Destenin üstündeki rozet kaç kart kaldığını gösterir.",
        "Papazlar seviyeye göre değişir: Kolay'da papaz ile as komşudur (Q–K–A–2), Orta'da papazın üstüne kız gelebilir ama sıra başa dönmez, Zor'da ise papazın üstüne hiçbir şey gelmez.",
        "Delik, sütunlar boşalınca ya da kapalı deste bitip hiçbir şey uymayınca biter. Sütunlarda kalan kart sayısı skorundur; hepsini temizlersen kullanmadığın her deste kartı bir eksi sayılır.",
        "Bir tur dokuz deliktir ve her deliğin parı 3, 4 ya da 5'tir. Skor kartın birdie'leri daireyle, bogey'leri kareyle gösterir. Turu kazanmak için par ya da altında bitir.",
      ],
      tips: [
        "İki kart uyuyorsa daha uzun seriyi başlatanı oyna. Ardından 5, 4 ve 3'ü oynatan bir 6, hiçbir yere götürmeyen bir 6'dan iyidir.",
        "Önce uzun sütunlara yüklen. Beş kartlık bir sütun henüz ulaşamadığın dört kartı saklar; kısa sütunlar sonra çabucak biter.",
        "Gidenleri say: her sayıdan dört kart var. Üç 8 zaten destedeyse, 8 bekleyen bir 7 ya da 9 başka bir çıkış isteyebilir.",
        "Kapalı desteyi idareli kullan: sütunları temizlediğinde, ihtiyaç duymadığın her deste kartı skorundan bir vuruş daha düşer.",
        "Zor'da destedeki bir papaz serini bitirir: papazları başka hiçbir şey uymadığında oyna.",
        "Takıldın mı? Öğret'e bas: Hops çözücüye masayı temizlenebilir tutan hamleyi sorar, onu parlatır ve nedenini tek cümleyle söyler.",
      ],
      faq: [
        ["Golf Solitaire nasıl oynanır?", "Yedi sütundan herhangi birinin en alttaki kartını, türü ne olursa olsun, açık destenin üstündeki karttan bir büyük ya da bir küçükse desteye at. Hiçbir şey uymuyorsa kapalı desteden yeni kart aç. Delikte en iyi skor için 35 kartın hepsini temizle."],
        ["Golf Solitaire'de skor nasıl hesaplanır?", "Golfteki gibi az olan iyidir. Bir delik, sütunlarda kalan kartları sayar; hepsini temizlersen kullanılmayan her deste kartı bir eksi sayılır. Bir tur dokuz deliktir ve her deliğin parı 3, 4 ya da 5'tir."],
        ["Golf Solitaire'de asın üstüne papaz oynanır mı?", "Kolay'da evet: papaz ile as komşudur, A'nın üstüne K ve K'nin üstüne A gider. Orta'da komşu değiller ama papazın üstüne kız gelebilir. Zor'da papazın üstüne hiçbir şey gelmez; bu en katı geleneksel kuraldır."],
        ["Her Golf Solitaire oyunu kazanılabilir mi?", "Hayır. Katı kurallarla rastgele dağıtımların yarısından azı temizlenebilir. GameLake'teki her dağıtım, seviyesinin kurallarıyla bir çözücüyle kontrol edildi; hepsi temizlenebilir."],
        ["Günün deliği nedir?", "Herkes her gün aynı dağıtımı Orta kurallarıyla ve kendi parıyla oynar. Günlük serini sürdürmek ve skorunu arkadaşlarınla karşılaştırmak için temizle."],
        ["Golf Solitaire ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıda ücretsiz oyna; indirme ve kayıt yok."],
      ],
    },
    tripeaks: {
      intro:
        "TriPeaks Solitaire'i ücretsiz online oyna: 28 kart iç içe geçmiş üç tepe oluşturur; türü ne olursa olsun açık destedeki karttan bir büyük ya da bir küçük kartları oynayarak tepeleri temizlersin. Uzun seriler giderek daha çok puan getirir, her zirve de bonus verir. Buradaki her dağıtım bir çözücüyle kontrol edildi ve kazanılabilir. Kolay, Orta ya da Zor seç ya da günün dağıtımını oyna.",
      howTo: [
        "On kartlık alt sıra açık başlar. Üstünde kart olmayan bir kart oynanabilir: dokun ya da desteye sürükle.",
        "Açık destenin üstündeki karttan bir büyük ya da bir küçük olmalı: 9, 8'in ya da 10'un üstüne gider. Kart türü önemli değil. Kolay ve Orta'da papaz ile as komşudur (Q–K–A–2); Zor'da değildir.",
        "Kapalı bir kart, üstündeki iki kart gidince hemen açılır.",
        "Hiçbir şey uymuyorsa kapalı desteye dokunup açık desteye yeni bir kart aç. Destenin üstündeki rozet kaç kart kaldığını gösterir.",
        "Serideki her kart bir öncekinden 10 puan fazla getirir, bu yüzden uzun seriler çok puan kazandırır; kart çekmek yeni bir seri başlatır. Her zirve bonus ekler, kazandığında kullanılmayan deste kartları da sayılır.",
        "Kazanmak için üç tepeyi de temizle. Deste bitip hiçbir şey uymuyorsa birkaç hamle geri al ya da dağıtımı yeniden oyna.",
      ],
      tips: [
        "Önce kapalı kartları açan kartları oyna: her yeni kart, seriyi sürdürmek için yeni bir şanstır.",
        "Bir seriye başlamadan en uzun yolu ara: 7, 8, 9, 10 oynamak 8'de durmaktan çok daha fazla puan getirir.",
        "İki kart uyuyorsa sonrası için daha iyi köprü olanı sakla, özellikle masada o sayıdan son kartsa.",
        "Üç tepeyle de ilgilen. Unuttuğun bir tepe, kapalı kartlarını sonuna kadar kilitli tutar.",
        "Yalnızca işe yarar bir şey uymadığında kart çek: ihtiyaç duymadığın her deste kartı kazandığında puan getirir.",
        "Takıldın mı? Öğret'e bas: Hops çözücüye dağıtımı kazanılabilir tutan bir hamleyi sorar, onu parlatır ve hiçbir kapalı kartı ele vermeden nedenini tek cümleyle söyler.",
      ],
      faq: [
        ["TriPeaks Solitaire nasıl oynanır?", "Üstü açık ve üstünde kart olmayan herhangi bir kartı, türü ne olursa olsun, açık destenin üstündeki karttan bir büyük ya da bir küçükse desteye oyna. Kartlar üstleri açılınca döner. Hiçbir şey uymuyorsa desteden kart aç. Kazanmak için üç tepeyi de temizle."],
        ["TriPeaks'te asın üstüne papaz gelir mi?", "Kolay ve Orta'da evet: sayılar başa döner, papaz asın ya da kızın üstüne, as da papazın ya da 2'nin üstüne gider. Zor'da başa dönmez."],
        ["TriPeaks'te puan nasıl hesaplanır?", "Serideki her kart bir öncekinden 10 fazla getirir (10, 20, 30…), bu yüzden uzun seriler kazandırır; desteden kart çekmek yeni bir seri başlatır. Her zirve 150, sonuncusu 500 bonus verir ve kazandığında kalan her deste kartı 25 ekler. Hızlı bitirmek ekstra puan verir; Orta ve günün dağıtımı toplamı ikiye, Zor üçe katlar."],
        ["Her TriPeaks oyunu kazanılabilir mi?", "Her rastgele dağıtım değil, ama her kartın yerini bilirsen çoğu kazanılabilir. GameLake'teki her dağıtım, seviyesinin kurallarıyla bir çözücüyle kontrol edildi; hepsi kazanılabilir."],
        ["Günün TriPeaks'i nedir?", "Herkes her gün aynı dağıtımı Orta kurallarıyla oynar. Günlük serini sürdürmek ve skorunu arkadaşlarınla karşılaştırmak için temizle."],
        ["TriPeaks Solitaire ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıda ücretsiz oyna; indirme ve kayıt yok."],
      ],
    },
    backgammon: {
      intro:
        "Ücretsiz online tavla oyna: ahşap bir tavlada zar at, 15 pulunu evine taşı, rakibin açık pullarını kır ve pullarını ilk toplayan sen ol. Hops adlı kaplumbağaya karşı Kolay, Orta ve Zor seviyede 1, 3 ya da 5 sayılık maç yap, aynı ekranda bir arkadaşınla ya da online rakiplerle tavla keyfini çıkar. Mars 2, katmerli mars 3 sayı; istersen katlama zarını da açabilirsin.",
      howTo: [
        "Sen yeşil pullarla oynarsın ve pullarını 24. haneden 1. haneye, sağ alttaki evine doğru yürütürsün. Hops ahşap pullarla ters yönde oynar.",
        "Oyunun başında herkes bir zar atar; büyük atan başlar ve iki zarı da oynar. Sonra her elin başında zarların senin için atılır.",
        "Bir pula, sonra parlayan haneye dokun ya da pulu sürükle. Her zar bir pulu o kadar hane yürütür; iki zarı aynı pulla da oynayabilirsin. Çift zar (örneğin düşeş) dört kez oynanır. İki zarı da oynayabiliyorsan oynamak zorundasın; yalnızca biri oynanabiliyorsa büyüğünü oynarsın.",
        "Boş bir haneye, kendi pullarının olduğu haneye ya da rakibin tek (açık) pulunun olduğu haneye gidebilirsin. Açık pula gelmek onu kırar: kırık pul bara gider ve başka bir pul oynanmadan önce rakibin evinden içeri girmek zorundadır. İki ya da daha fazla pul bir kapıdır, oraya gidilemez.",
        "Geri al ile hamleni geri alabilir, elin bitince Tamam'a basarsın. Bütün pulların evine girince onları sağdaki çekmeceye toplarsın. 15 pulunu ilk toplayan oyunu alır.",
        "Oyun 1 sayı, mars (kaybeden hiç pul toplamamışsa) 2 sayı, katmerli mars (kaybedenin pulu hâlâ barda ya da kazananın evindeyse) 3 sayıdır. Klasik tavlada katlama zarı kullanılmaz, burada da kapalı başlar; açarsan zar atmadan önce oyunu katlayabilirsin, rakip ya kabul eder ya da pes edip oyunu verir.",
      ],
      tips: [
        "Kapı al: özellikle 5., 4. ve 7. haneler çok değerlidir. Yan yana iki pul kırılmaz ve Hops'un yolunu keser.",
        "Hops'un pullarına 6 hane ya da daha yakın açık pul bırakma: böyle bir pul aşağı yukarı her üç zardan birinde kırılır. Daha uzaktaki pullar çok daha az tehlikededir.",
        "Art arda kapılarla duvar ör: altı kapılık bir duvarın arkasındaki pul hiç geçemez, dört beş kapı bile kaçmayı çok zorlaştırır.",
        "Geri pullarını erken yürüt ya da Hops'un evinde, onun 5. veya 4. hanesinde kapı tut; böylece her zaman güvenli bir yerin olur.",
        "Çekmecedeki pip sayılarına bak: yarışta açık ara öndeysen kavgayı bırak ve eve koş; gerideysen kapını koru ve kırmak için fırsat bekle.",
        "Mars tehlikesi varsa en az bir pulunu bir an önce topla: tek bir pul toplamak marsı önler.",
        "Takıldın mı? Öğret'e bas: Hops zarın için en iyi hamleyi gösterir ve nedenini tek cümleyle anlatır; katlama zarı açıksa ne zaman katlayacağını, kabul edeceğini ya da pes edeceğini de söyler. Öğret'le oynanan maçlar antrenman sayılır.",
      ],
      faq: [
        ["Tavla nasıl oynanır?", "Her oyuncunun 15 pulu vardır ve iki zarla pullarını tahtanın etrafında kendi evine doğru yürütür. Rakibin iki ya da daha fazla pulunun olduğu haneye (kapıya) gidilemez; tek pulun olduğu haneye gelirsen o pulu kırar ve bara gönderirsin. Bütün pulların evine girince toplamaya başlarsın. 15 pulunu ilk toplayan kazanır."],
        ["Tavlada mars nedir?", "Oyunu kaybeden hiç pul toplayamamışsa mars olur ve kazanan 2 sayı alır. Kaybedenin pulu hâlâ barda ya da kazananın evindeyse katmerli mars olur, kazanan 3 sayı alır."],
        ["Tavla kaç sayı oynanır?", "Genelde 5 sayıya oynanır. Burada maçtan önce 1, 3 ya da 5 sayı seçebilirsin; online maçlar 3 sayıya oynanır."],
        ["Çift zar gelince ne olur?", "Çift zar dört kez oynanır: hep yek dört kez 1, dubara dört kez 2, dü se dört kez 3, dört cihar dört kez 4, dü beş dört kez 5, düşeş dört kez 6 hane demektir."],
        ["Katlama zarı nedir?", "Modern tavlada kullanılan, üzerinde 2, 4, 8… yazan zardır. Zar atmadan önce oyunu ikiye katlarsın; rakip kabul edip oyuna iki katına devam eder ve katlama hakkı ona geçer, ya da pes edip oyunu o anki değeriyle verir. Biri maçı almaya bir sayı uzakken oynanan ilk oyunda (Crawford oyunu) katlama yapılmaz. Klasik tavlada kullanılmadığı için burada kapalı başlar."],
        ["Arkadaşımla online tavla oynayabilir miyim?", "Evet. Çevrimiçi'yi, ardından Arkadaşınla oyna'yı seç ve bağlantıyı gönder. Online maçlar katlama zarıyla 3 sayıya oynanır; zarları masa atar ve her hamleyi kontrol eder. Her el için 60 saniyen var. Hızlı eşleşme sana rakip bulur; 20 saniye içinde kimse gelmezse yerine Hops oturur."],
        ["Hops ne kadar iyi oynuyor?", "Kolay'da Hops rahat oynar ve sık hata yapar, yeni başlayanlar için idealdir. Orta'da zarı için bütün hamleleri tartar, Zor'da ise her hamleye senin nasıl cevap verebileceğine de bakar."],
        ["Tavla oynamak ücretsiz mi?", "Evet. İndirme ya da üyelik olmadan telefonda, tablette ve bilgisayarda tarayıcından ücretsiz tavla oyna."],
      ],
    },
    dotsandboxes: {
      intro:
        "Kutu Kapmaca'yı Hops kaplumbağaya karşı ücretsiz online oyna ya da telefonu elden ele vererek 2-4 kişi oynayın. Sırayla noktaların arasına çizgi çizin; bir kutunun dördüncü kenarını çizen kutuyu alır ve bir daha oynar. Küçük, orta ya da büyük tahtayı seç veya arkadaşlarınla online oyna: bir bağlantı gönder, herhangi bir telefon ya da bilgisayardan katılsınlar.",
      howTo: [
        "Hops'a karşı oynamak için Kolay, Orta ya da Zor'u (3 ya da 4 oyuncuda arkadaşları da katılır), tek cihazda oynamak için Arkadaşlar'ı seç. 3×3, 5×5 ya da 7×7 kutuluk bir tahta seç ve Başla'ya dokun.",
        "Sıra sendeyken yan yana iki nokta arasına bir çizgi çiz: aralarındaki boşluğa dokun ya da bir noktadan diğerine sürükle.",
        "Bir kutunun dördüncü kenarını çizersen kutu senin olur: senin rengine boyanır ve bir daha oynarsın.",
        "Kutu kapatmayan bir çizgiyle sıran biter. Bir kutuya üçüncü kenarını veren çizgi, o kutuyu sıradaki oyuncuya hediye eder.",
        "Bütün kutular alınınca en çok kutusu olan kazanır.",
      ],
      tips: [
        "Başlarda bir kutunun üçüncü kenarını asla çizme: sıradaki oyuncu onu hemen alır.",
        "Er geç her çizgi kutu kaptırır. O zaman önce en kısa zinciri ver.",
        "İki kutuluk bir zinciri ortadaki çizgisiyle ver, böylece sana geri veremezler.",
        "Çifte hamle: rakibin uzun bir zincir açınca son iki kutu hariç hepsini al, o ikisini aralarında tek çizgi kalacak şekilde bırak. Rakibin onları alır ama sonra sıradaki zinciri sana açmak zorunda kalır.",
        "Uzun zincir kuralı (iki oyuncu): buradaki üç tahtada da (nokta sayısı çift) ilk başlayan, uzun zincir (3 ya da daha fazla kutu) sayısının çift olmasını, diğer oyuncu tek olmasını ister. Güvenli çizgiler varken bunun için savaş.",
        "Halkada kontrolü tutmak iki kat pahalıdır: iki yerine dört kutu.",
        "Takıldın mı? Öğret'e dokun, Hops iyi bir çizgi gösterip nedenini söyler, örneğin \"Bu çizgi hiçbir şey kaptırmaz\".",
        "Arkadaşlarınla online oynamak için Çevrimiçi sekmesini aç, Arkadaşınla oyna'yı seç, 2, 3 ya da 4 oyuncu seç ve bağlantıyı gönder. Online oyunlar 5×5 tahtada, her çizgi için 30 saniyeyle oynanır.",
      ],
      faq: [
        ["Kutu Kapmaca nasıl oynanır?", "Noktalardan oluşan bir tahtayla başlanır. Oyuncular sırayla yan yana iki nokta arasına bir çizgi çizer. Bir kutunun dördüncü kenarını çizen kutuyu alır ve bir daha oynar. Bütün kutular alınınca en çok kutusu olan kazanır."],
        ["Kutu kapatınca bir daha oynanır mı?", "Evet. Bir kutu (ya da aynı anda iki kutu) kapatırsan bir çizgi daha çizmek zorundasın. Sıran, kutu kapatmayan ilk çizgiyle biter."],
        ["Kutu Kapmaca'yı kazanmanın stratejisi nedir?", "Kaçınabildiğin sürece üçüncü kenar verme. Her çizgi kutu kaptırmaya başlayınca önce en kısa zincirleri ver ve uzun zincirlerin kontrolünü al: rakibin açtığı her zincirde iki kutu hariç hepsini al, son ikisini geri ver; böylece sıradaki zinciri rakibin açmak zorunda kalır."],
        ["Uzun zincir kuralı nedir?", "İki oyuncu için uzun zincirleri kimin alacağını gösteren bir kural. Buradaki üç tahta gibi nokta sayısı çift olan bir tahtada ilk oyuncu uzun zincir (3 ya da daha fazla kutu) sayısının çift, ikinci oyuncu tek olmasını ister."],
        ["Çifte hamle nedir?", "Bir zincirin son iki kutusu hariç hepsini alıp o ikisini aralarında tek çizgiyle bırakırsan rakibin ikisini tek çizgiyle kapatabilir. Sonra yine oynamak zorundadır ve çoğu zaman sana yeni bir zincir açar."],
        ["Bu oyunun başka dillerde adı ne?", "İngilizcede Dots and Boxes, İspanyolcada Timbiriche, Portekizcede Jogo dos Pontinhos, Fransızcada Pipopipette, Almancada Käsekästchen denir. Oyunu ilk kez 1889'da Fransız matematikçi Édouard Lucas anlattı."],
        ["Hops ne kadar akıllı?", "Kolay'da rahat oynar, bazen kutu kaptırır. Orta'da boştaki her kutuyu alır ve üçüncü kenar vermez. Zor'da zincirleri ve halkaları sayar, uzun zincir kuralıyla kontrol için savaşır ve oyun sonunda çifte hamle yapar."],
        ["Arkadaşlarımla online oynayabilir miyim?", "Evet. Çevrimiçi'yi, sonra Arkadaşınla oyna'yı seç, 2, 3 ya da 4 oyuncu seç ve bağlantıyı gönder. Boş yerlere Hops ve arkadaşları oturur. Hızlı eşleşme seni başka bir oyuncuyla eşleştirir. Hesap gerekmez."],
        ["Kutu Kapmaca ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme yok, hesap yok. Oyunun ortasında çıkarsan oyunun kaydedilir."],
      ],
    },
    cribbage: {
      intro:
        "Cribbage'ı göl üzerinde gerçek bir çivili tahtayla, Hops'a karşı ücretsiz online oyna. Crib'e iki kart at, 31'e giderken on beşler, çiftler ve serilerle puan topla, sonra elini açık kartla say; Hops da yüksek sesle sayar: on beş iki, on beş dört. 121'e ilk ulaşan kazanır. Kolay, Orta ya da Zor seç veya bir arkadaşınla online oyna.",
      howTo: [
        "Sen ve Hops 6'şar kart alırsınız. Crib'e atmak için 2 kart seç; crib, kartları dağıtan oyuncunun ek elidir. Dağıtan her elde değişir.",
        "Desteden bir kart açılır: açık kart. Bu kart iki el ve crib için beşinci kart sayılır. Vale çıkarsa dağıtan 2 puan alır (His Heels).",
        "Kart açma: dağıtmayan oyuncudan başlayarak sırayla birer kart açarsınız ve toplam artar. Toplamı 15 ya da 31 yapmak 2, çift 2, üçlü 6, dörtlü 12, üç veya daha fazla kartlık seri kart başına 1 puandır.",
        "Toplam 31'i geçemez. Oynayamazsan bu bir Go'dur ve diğer oyuncu devam eder; son kartı açan 1 puan alır (tam 31'de 2). Sonra toplam 0'dan başlar; en son kart da 1 puandır.",
        "Sayım: önce dağıtmayan, sonra dağıtan, en son crib sayılır; hepsi açık kartla birlikte. Toplamı 15 olan her kart grubu 2, her çift 2, her seri kart başına 1, eldeki 4 kart aynı renkse 4 (açık kartla 5; crib için 5'i de aynı olmalı) ve açık kartın renginde vale 1 puandır (His Nobs).",
        "Arkadaki çivin, aldığın puan kadar öndekinin önüne atlar. 121'e ilk ulaşan, elin ortasında bile olsa hemen kazanır. Hops 91'e ulaşmadan kazanırsan skunk, 61'e ulaşmadan kazanırsan çifte skunk olur.",
      ],
      tips: [
        "Kendi crib'ine birlikte işe yarayan kartlar at: bir 5, bir çift, toplamı 15 olan iki kart ya da birbirine yakın kartlar. Hops'un crib'ine papaz ile 9 gibi birbirinden uzak kartlar at; mümkünse asla 5 atma.",
        "Puan getiren kartları tut: 10'luk kartlarla beşler, çiftler ve seriler. 10'luk kartlar 10, vale, kız ve papazdır; yani bir 5 birçok açık kartla 15 eder.",
        "Mümkünse 5'ten küçük bir kartla başla: Hops'un sonraki kartı 15 yapamaz.",
        "Toplamı 5'te ya da 21'de bırakmamaya çalış: destede 10 sayılan on altı kart var ve Hops'a 15 ya da 31 verir.",
        "Hops'un kartıyla çift yapmadan önce iki kez düşün: üçlüyle 6 puan alarak karşılık verebilir.",
        "Toplamın sonuna doğru için küçük bir kart sakla: sana 31'i ya da Go puanını getirebilir.",
        "Öğreniyor musun? Öğret'e bas: Hops crib'e atılacak en iyi iki kartı ya da açılacak en iyi kartı seçer ve nedenini söyler. Yardımlı oyunlar alıştırma sayılır.",
        "Daha hızlı turlar ve sayımlar için Hızlı'yı aç.",
      ],
      faq: [
        ["Cribbage nasıl oynanır?", "İki oyuncu 6'şar kart alır ve 2'sini dağıtanın crib'ine atar; sonra bir açık kart çevrilir. Sırayla 31'i geçmeden kart açılır; on beşler, çiftler, seriler ve son kart puan getirir. Ardından iki el ve crib açık kartla sayılır. Puanlar tahtada çivilerle işaretlenir ve 121'e ilk ulaşan kazanır."],
        ["Cribbage eli nasıl sayılır?", "Toplamı 15 olan her kart grubu 2, her çift 2, üç veya daha uzun her seri kart başına 1, eldeki 4 kart aynı renkse 4 (açık kart da aynıysa 5) ve açık kartın renginde vale 1 puandır. Sayarken yüksek sesle söylenir: on beş iki, on beş dört, bir çift altı…"],
        ["Cribbage'da en yüksek el hangisi?", "29 puan: elde üç tane 5 ve dördüncü rengin valesi, açık kart olarak da o rengin 5'i. Sekiz tane on beş, dörtlü ve His Nobs eder."],
        ["Cribbage'da skunk nedir?", "Rakip 91 puana ulaşmadan kazanmak skunk, 61'e ulaşmadan kazanmak çifte skunk'tır. İki çizgi de tahtada işaretlidir ve oyun sonu kartında gösterilir."],
        ["His Heels ve His Nobs nedir?", "His Heels: açık kart vale ise dağıtan hemen 2 puan alır. His Nobs: bir elde ya da crib'de açık kartla aynı renkteki vale sayımda 1 puan değerindedir."],
        ["Cribbage'da Go ne demek?", "31'i geçmeden kart açamadığında Go dersin. Diğer oyuncu açabildiği kartları açar ve son kartı açan 1 puan alır (tam 31'de 2). Sonra toplam yeniden başlar. Oyun Go'yu senin yerine söyler."],
        ["Arkadaşımla online cribbage oynayabilir miyim?", "Evet. Çevrimiçi'yi, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder ya da Hızlı eşleşme'yi kullan. 121'e kadar her oyun bir turdur. Masa kartları karıştırıp dağıtır, sayıma kadar kartlarını gizler ve her hamleyi kontrol eder; her sıra için 30 saniyen var. Kimse gelmezse yeri Hops alır."],
        ["Hops ne kadar güçlü?", "Kolay seviyede Hops o an puan getireni tutar ve dikkatsiz oynar. Orta seviyede açık kartı hesaba katar ve sana kolay puan bırakmaz. Zor seviyede her atışı olası 46 açık kartın hepsiyle, crib dahil hesaplar ve kart açmayı elin sonuna kadar planlar."],
        ["Cribbage ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
      ],
    },
    burraco: {
      intro:
        "Hops'a karşı ücretsiz Burraco oyna: iki deste ve dört jokerle iki kişilik, remi tarzı İtalyan kart oyunu. Seri ve takımlar aç, yedi kartlık bir burraco yap, pozzettonu al ve ilk sen bitir. 1005'e hızlı oyun ya da 2005'e tam oyun seç; en iyi hamleyi Hops göstersin istersen Öğret'e bas. Bire bir, takım halinde (ikiye karşı iki; diğer yerlerde Hops, Pip ve Shelly oturur) ya da çevrimiçi arkadaşlarınla ve başka oyuncularla oyna.",
      howTo: [
        "Herkese 13 kart dağıtılır. Masada 11'er kartlık iki ek yığın, pozzettolar, bekler. Bir kart atılanlar yığınını başlatır; kalanı destedir.",
        "Sıran gelince desteden bir kart çek ya da üstteki kart bir seriye uyuyorsa tüm atılanlar yığınını al (kartı hemen kullanmalısın).",
        "Seri aç: aynı sayıdan 3+ kart ya da aynı renkten ardışık kartlar (As alçak ya da yüksek olabilir). Jokerler ve 2'ler jokerdir ama seri başına yalnızca bir tane.",
        "7 veya daha fazla kartlık seri burracodur: joker yoksa (temiz) +200, varsa (kirli) +100 puan. Serilerine istediğin zaman kart ekleyebilirsin.",
        "Turu bir kart atarak bitir. Elini ilk kez boşaltırsan pozzettonu alırsın. Gerçekten bitirmek için masada bir burraco gerekir: +100 kazanırsın ve el hesaplanır. Hedefe ilk ulaşan kazanır.",
      ],
      tips: [
        "Yığın büyükse ya da üstteki kart bir seriyi uzatıyorsa yığını al: o kartların hepsi ek malzeme ve ek puandır.",
        "Erken temiz burraco hedefle: kirlinin iki katı değerindedir, bu yüzden jokerleri ve 2'leri başka türlü dolduramayacağın boşluklara sakla.",
        "Masadaki bir seriye eklenebilecek kartı atma, joker de zorunda kalmadıkça atma: Hops yığını kapar.",
        "Hops'un neyi aldığına ve neyi attığına bak. Sürekli yığını alıyorsa serilerine uyan kartları gömüp atma.",
        "Pozzettonu erken al. El onsuz biterse 100 puan kaybedersin.",
        "Elde kalan kartlar aleyhine sayılır; el bitmeden yüksek kartları (As, joker) aç.",
        "Öğreniyor musun? Öğret'e bas: Hops çekmeni mi yığını almanı mı, hangi kartları açıp hangisini atacağını tek satırda nedeniyle gösterir. Destekli oyunlar alıştırmadır, galibiyet sayılmaz.",
      ],
      faq: [
        ["Burraco nasıl oynanır?", "İki oyuncu, iki deste ve dört jokerden 13'er kart alır. Her turda kart çekersin (ya da atılanlar yığınını alırsın), seri ve takımlar açar, kart atarsın. 7 kartlık seriler burracodur ve büyük bonus verir. Elin bitince pozzettonu al, masada burraco varken bitir. Her el puanlanır, hedefe ilk ulaşan kazanır."],
        ["Burraco nedir?", "Yedi veya daha fazla kartlık seri. Temiz burraco joker içermez ve +200 verir; kirli olan joker ya da 2'yi yedek olarak kullanır ve +100 verir. İçindeki kartların puanı ayrıca sayılır."],
        ["Pozzetto nedir?", "Her taraf için ayrı 11 kartlık yığın. Elini boşalttığında (açarak ya da atarak) pozzettonu alır ve oynamaya devam edersin. Eli onu hiç almadan bitirirsen 100 puan kaybedersin."],
        ["Atılanlar yığınını istediğim zaman alabilir miyim?", "Çekme sırasında, üstteki kart hemen kullanılabiliyorsa: elindeki bir seriye eklenerek ya da elindeki iki kartla birleşerek. Yığının hepsini alırsın ve turu bitirmeden o kartı kullanmalısın."],
        ["Burraco nasıl puanlanır?", "Açılan her kart değeri kadar sayılır: As 15, 2 20, joker 30, 8'den Papaz'a 10, 3'ten 7'ye beş. Burraco bonuslarını (+200 temiz, +100 kirli), bitirme için +100'ü ekler, elde kalan kartları ve pozzettoyu hiç almadıysan 100'ü çıkarırsın."],
        ["Burraco'yu takım halinde ya da çevrimiçi oynayabilir miyim?", "Evet. Dört kişilik oyun için Takım (2'ye 2) seç: sen ve Hops, Pip ve Shelly'ye karşı; herkese 11 kart, takımın ortak perleri ve takım başına bir pozzetto. Bir arkadaşınla ya da başka biriyle iki veya dört kişilik masada oynamak için Çevrimiçi'ye bas; boş koltukları Hops doldurur."],
      ],
    },
    scopa: {
      "intro": "Scopa'yı Hops'a karşı ücretsiz çevrimiçi oyna: iki kişilik (ya da dört kişilik, 2'ye 2 eşli) İtalyan kart toplama oyunu. 40 kartlık İtalyan destesiyle her turda bir kart oynar, masadan aynı değerdeki kartı ya da toplamı kartına eşit olanları alırsın; masayı süpürürsen scopa yaparsın. En çok kart, en çok altın, altın 7'li ve en iyi primiera puan getirir; 11 puana ulaşan kazanır. Kolay, Orta ya da Zor seviyesini seç, ipucu için Bana öğret'e bas ya da bir arkadaşınla çevrimiçi masa aç.",
      "howTo": [
        "İtalyan destesi dört takımdan (altın, kupa, kılıç, sopa) oluşan 40 karttır: As, 2'den 7'ye kadar sayılar, Vale (8), Atlı (9) ve Papaz (10). Herkese 3 kart dağıtılır ve masaya 4 kart açık konur.",
        "Sıran gelince bir kart oynarsın. Masada aynı değerde bir kart varsa onu almak zorundasın (birden fazlaysa birini seçersin).",
        "Yoksa, değerlerinin toplamı kartına eşit olan masa kartlarını alırsın (hangilerini alacağını sen seçersin); örneğin 7 ile bir 3 ve bir 4 alınır. Hiçbir şey alamazsan kartın masada kalır.",
        "Masadaki bütün kartları almak scopa'dır (süpürge: masayı süpürmek) ve 1 puan getirir; bir dağıtımın son kartıyla yapılan scopa sayılmaz. İki el de bitince deste bitene kadar herkese yeniden 3'er kart dağıtılır; en son kart alan oyuncu masada kalan kartları da toplar.",
        "Her dağıtımda en çok kart, en çok altın, altın 7'li (settebello), en iyi primiera için birer puan, ayrıca yaptığın her scopa için birer puan verilir. 11'e ilk ulaşan kazanır."
      ],
      "tips": [
        "Altın 7'liyi (settebello) alabildiğin her zaman al: tek başına bir puandır, çoğu yedili de primiera için değerlidir.",
        "Masada toplam 10 ya da daha azını bırakma: doğru değerdeki tek bir kart hepsini süpürüp scopa yapar.",
        "Elinden altın olmayan düşük kartları masaya at; yedilileri, altılıları ve altınları alış yapmak için sakla.",
        "İki şekilde alabiliyorsan, yalnızca en çok kartı değil, en çok altın ve yedili içeren seti al.",
        "Oynanan yedilileri ve altınları say: primiera ile altın puanını onlar belirler.",
        "Öğreniyor musun? Bana öğret'e bas: Hops en iyi alışı gösterir ve nedenini açıklar. Destekli oyunlar alıştırmadır ve galibiyet sayılmaz."
      ],
      "faq": [
        [
          "Scopa nasıl oynanır?",
          "Her oyuncunun elinde 3 kart olur, masada 4 kart durur. Bir kart oynayıp masadan aynı değerde bir kartı ya da toplamı ona eşit kartları alırsın; alamazsan kart masada kalır. Masayı boşaltmak scopa'dır. Puanlar en çok kart, en çok altın, altın 7'li, primiera ve scopalar için verilir; 11'e ilk ulaşan kazanır."
        ],
        [
          "Scopa'da kaç kart dağıtılır?",
          "40 kartlık İtalyan destesinden herkese 3 kart, masaya da 4 kart açık konur. Eller bitince deste bitene kadar herkese yeniden 3'er kart dağıtılır."
        ],
        [
          "Scopa nedir?",
          "Masadaki bütün kartları tek hamlede almaktır (İtalyanca süpürge). 1 puan getirir; ama bir dağıtımın en son kartıyla yapılan scopa sayılmaz."
        ],
        [
          "Primiera nedir?",
          "Her takımdan bir kart olmak üzere dört kartlık en iyi setin puanıdır: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 ve resimli kartlar = 10. Yarışabilmek için her takımdan bir kartın olması gerekir."
        ],
        [
          "Scopa 4 kişiyle oynanır mı?",
          "Evet: 2'ye 2 eşli oynanır ve eşin karşında oturur. Eşler kartlarını ve puanlarını birleştirir."
        ]
      ]
    },
    tressette: {
      "intro": "Hops'a karşı ücretsiz Tressette oyna: koz olmayan, iki kişiyle ya da dört kişiyle eşli (2'ye 2) oynanan klasik İtalyan el kazanma oyunu. Her oyuncunun elinde 40 kartlık İtalyan destesinden 10 kart olur, açılan takımın en yüksek kartı eli alır ve Üçlü As'ı bile yener. İki kişiyle her elden sonra desteden çekersin; deste bitince ve dört kişide her zaman açılan takıma uymak zorundasın. As, Üçlü ve İkili dolu elleri kazan, son el için sağlam bir kart sakla ve 21 puana (kısa oyunda 11'e) ulaş. Kolay, Orta ya da Zor'u seç, ipucu için Bana öğret'e bas ya da bir arkadaşınla çevrimiçi masa aç.",
      "howTo": [
        "İtalyan destesi dört takımdan (altın, kupa, kılıç, sopa) oluşan 40 karttır: As, 2'den 7'ye sayılar, Vale, Atlı ve Papaz. Her oyuncuya 10 kart verilir; iki kişiyle kalan 20 kart deste olur.",
        "Her turda bir kart oynarsın ve açılan takımın en yüksek kartı eli alır. Sıra şöyledir: 3, 2, As, Papaz, Atlı, Vale, 7, 6, 5, 4. Koz yoktur: başka takımdan bir kart asla eli almaz.",
        "Eli alan kartları toplar, (iki kişiyle) desteden ilk o çeker ve bir sonraki eli açar. Deste durduğu sürece istediğin kartı oynayabilirsin; deste bitince ve dört kişide her zaman, elinde varsa açılan takıma uymak zorundasın.",
        "Puanlar üçte birlerle sayılır: As = 1 puan; Üçlü, İkili, Papaz, Atlı ve Vale = ⅓ puan; son el = 1 puan. Her taraf dağıtım sonunda kesri atar, yani bir dağıtımda toplam 11 puan dağılır.",
        "Dağıtımlar, bir taraf 21 puana (kısa oyunda 11'e) ulaşana kadar sürer. Dört kişi 2'ye 2 oynar: eşler karşılıklı oturur ve puanlarını birlikte toplar."
      ],
      "tips": [
        "O takımın Üçlü'sü ve İkili'si hâlâ dışarıdayken As açma: ikisi de onu yener. As'ı, kalan en iyi kart olduğunda aç.",
        "Son el için sağlam bir kart sakla: bütün bir puan eder.",
        "Eşin eli alıyor mu? Ona puanlı bir kart (As, Üçlü, İkili ya da resimli) ekle, zaten senin olan bir ele de iyi kart harcama.",
        "Eli alamayacaksan en zayıf kartını ver; Üçlü'leri, İkili'leri ve As'ları sonraya sakla.",
        "Öğreniyor musun? Bana öğret'e bas: Hops en iyi kartı gösterir ve nedenini anlatır. Koçluk alarak oynanan oyunlar alıştırmadır, galibiyet sayılmaz."
      ],
      "faq": [
        [
          "Tressette nasıl oynanır?",
          "Her oyuncunun elinde 40 kartlık İtalyan destesinden 10 kart olur. Her turda bir kart oynarsın ve açılan takımın en yüksek kartı eli alır (3, 2, As, Papaz, Atlı, Vale, 7, 6, 5, 4). As 1 puan, Üçlü, İkili ve resimliler ⅓ puan, son el 1 puan eder. 21 puana ilk ulaşan kazanır."
        ],
        [
          "Tressette'te Üçlü gerçekten As'tan yüksek mi?",
          "Evet. Sıra 3, 2, As, Papaz, Atlı, Vale, 7, 6, 5, 4'tür; yani en güçlü kart Üçlü'dür, As ise tam bir puan etmesine rağmen yalnızca üçüncüdür."
        ],
        [
          "Tressette'te açılan takıma uymak zorunda mısın?",
          "Evet, ama deste bittikten sonra. İki kişiyle destede kart olduğu sürece istediğin kartı oynayabilirsin; dört kişide deste yoktur, o yüzden ilk elden itibaren açılan takıma uymak zorundasın."
        ],
        [
          "Tressette'te bir dağıtım kaç puan eder?",
          "11: dört As (4), yirmi adet ⅓'lük kart (6⅔) ve son el (1) toplam 11⅔ eder ve her taraf kesrini atar. Oyun 21'e kadar oynanır, kısa oyun 11'e."
        ],
        [
          "Tressette 4 kişiyle oynanır mı?",
          "Evet: eşli, 2'ye 2 ve eşin karşında oturur. Her oyuncunun 10 kartı vardır, deste yoktur; bu yüzden her seferinde açılan takıma uymak zorundasın."
        ]
      ]
    },
    wordquad: {
      "intro": "Dörtlü Kelime Tahmin'i ücretsiz online oyna: aynı anda dört gizli 5 harfli kelime, tek klavye ve 9 deneme. Yazdığın her kelime dört tahtanın hepsine düşer ve her tahta onu kendi cevabına göre boyar; yani tek bir iyi tahmin birkaç kelimeyi birden aydınlatabilir. 13 denemelik büyük meydan okuma için 8 kelimeye geç, her gün Günlük için geri gel (herkes için aynı dört kelime) ve takıldığında Öğret'e bas: Hops çözüme en yakın tahtayı seçer ve uyan bir kelime gösterir.",
      "howTo": [
        "Gerçek bir 5 harfli kelime yaz ve Enter'a bas. Kelime aynı anda dört tahtanın hepsine gider.",
        "Her tahta tahmini kendi gizli kelimesine göre boyar: yeşil = doğru harf doğru yerde, sarı (noktalı) = o kelimede var ama başka yerde, koyu = o kelimede yok.",
        "Bir tahtanın kelimesini yazdığında o tahta çözülür ve orada durur; diğer tahtalar devam eder.",
        "Kazanmak için dördünü de 9 denemede çöz. 8 kelime modunda sekiz tahta için 13 hakkın var.",
        "Klavyedeki her tuşta tahta başına bir küçük yama var; böylece her harfin her tahtada ne yaptığını bir bakışta görürsün."
      ],
      "tips": [
        "Farklı sık harfler kullanan iki ya da üç kelimeyle aç, örneğin BALIK, YORUM ve TENİS: üçü birlikte her tahtada on beş harfi dener.",
        "Açılışlardan sonra en az olası kelimesi kalan tahtayı bitir, orada öğrendiklerini diğerlerinde kullan.",
        "Son haklarını henüz çözemeyeceğin tahtalara harcama: her tahmini cevap olabileceği bir tahtaya yönelt.",
        "Klavye yamalarını izle: üç tahtada koyu, birinde yeşil olan bir harf sana tam olarak nereye gittiğini söyler.",
        "Yeni mi öğreniyorsun? Öğret'e bas: Hops hangi tahtaya odaklanman gerektiğini ve bütün ipuçlarına uyan bir kelimeyi söyler. Yardımlı oyunlar da galibiyet sayılır."
      ],
      "faq": [
        [
          "Dörtlü Kelime Tahmin nasıl oynanır?",
          "5 harfli bir kelime yaz ve Enter'a bas. Tahmin dört tahtanın hepsinde görünür ve her tahta onu kendi gizli kelimesine göre boyar. Kazanmak için dört kelimenin hepsini 9 denemede bul."
        ],
        [
          "Kaç tahmin hakkın var?",
          "Dört kelime için 9 hak, sekiz kelime için 13 hak. Bir tahta, onu çözdüğün anda durur."
        ],
        [
          "Günlük bulmaca var mı?",
          "Evet. Günlük, her gün senin dilinde oynayan herkes için aynı olan dört kelimedir ve GameLake'te bir seri tutar."
        ],
        [
          "Klavye neyi gösterir?",
          "Her tuşta tahta başına küçük bir yama var: o harfin o tahtada ne yaptığına göre yeşil, sarı ya da koyu; bir tahta çözülünce yaması boş kalır."
        ],
        [
          "Quordle ve Octordle gibi mi?",
          "Aynı fikir: ortak tahminlerle birkaç 5 harfli kelimeyi aynı anda çözmek. GameLake'te 8 dilde kendi kelime listeleri ve ücretsiz bir Günlük bulmaca var."
        ]
      ]
    },
    flags: {
      "intro": "Bayrak Bilmece'yi ücretsiz ve online oyna: ülke bayraklarını tanı, her bayrağın hangi ülkeye ait olduğunu bil ve seviye seviye ilerle. Kolay seviyede en bilinen dünya bayrakları 4 seçenekle gelir, Orta seviyede 194 ülkenin tamamı aynı kıtadan birbirine benzeyen seçeneklerle gelir, Zor seviyede ise ülkenin adını kendin yazarsın. Ardından günlük ülke bilmecesini dene: bugünün ülkesini şeklinden 6 denemede tahmin et; her tahminden sonra mesafeyi, yönü ve ne kadar yaklaştığını görürsün.",
      "howTo": [
        "Kolay, Orta veya Zor'u seç. Ekrana bir bayrak gelir; hangi ülkeye ait olduğunu seçersin (ya da yazarsın).",
        "Her seviyede 10 bayrak var: seviyeyi geçmek ve bir sonrakinin kilidini açmak için 8'ini doğru bil; ilerledikçe daha az bilinen bayraklar gelir. Üç hata seviyeyi bitirir.",
        "Orta seviyede yanlış seçenekler aynı kıtadan gelir, bu yüzden bayraklar birbirine daha çok benzer.",
        "Günlük modda bugünün ülkesini tahmin etmek için herhangi bir ülkenin adını yaz. Her tahmin, cevabın kaç km uzakta olduğunu, ona doğru bakan bir oku ve bir yakınlık puanını gösterir (%100 = buldun).",
        "Bana öğret: bilmecede Hops kıtayı söyler ve iki yanlış cevabı eler; Günlük modda önce kıtayı, sonra ilk harfi, en son da bayrağı verir."
      ],
      "tips": [
        "Bayrakları aileler hâlinde öğren: İskandinav haçları, Pan-Arap kırmızı, beyaz, siyah ve yeşili, Pan-Afrika yeşil, sarı ve kırmızısı, Pan-Slav beyaz, mavi ve kırmızısı.",
        "İkizleri ayıran ayrıntılara bak: Çad ile Romanya'nın bayrakları neredeyse aynıdır, ama Andorra ve Moldova'nın bayraklarında ortada bir arma vardır.",
        "Günlük modda yönü hızlıca bulmak için büyük ve haritanın ortasında bir ülkeyle başla, sonra oku takip et.",
        "%90'ın üzerindeki bir yakınlık puanı komşu demektir: tahmininle sınırı olan ülkeleri düşün.",
        "Günlük modu her gün oyna: ülke herkes için aynıdır ve serin büyür."
      ],
      "faq": [
        [
          "Bayrak Bilmece nasıl oynanır?",
          "Ekrana bir bayrak gelir ve 4 seçenek arasından hangi ülkeye ait olduğunu seçersin (Zor'da adını yazarsın). Her seviyede 10 bayrak var; seviyeyi geçip bir sonrakinin kilidini açmak için 8'ini doğru bil."
        ],
        [
          "Oyunda kaç ülke bayrağı var?",
          "En büyüğünden en küçüğüne 194 ülke. Kolay seviyede bunların en büyük ve en bilinen yaklaşık 130'u kullanılır."
        ],
        [
          "Günlük ülke bilmecesi nedir?",
          "Şeklinden 6 denemede tahmin ettiğin bir ülke. Her tahminden sonra km cinsinden mesafeyi, yönü ve ne kadar yaklaştığını görürsün. Ülke her gün herkes için aynıdır."
        ],
        [
          "Ülke adlarını İngilizce mi yazmam gerekiyor?",
          "Hayır, Türkçe yazabilirsin. ABD veya BK gibi yaygın kısaltmalar da çalışır ve sen yazarken liste ülke adları önerir."
        ],
        [
          "Worldle'a benziyor mu?",
          "Günlük mod aynı şekilde çalışır (bir ülke silueti, mesafe ve yön); bayrak bilmecesi ise üç seviyesi olan ayrı bir moddur."
        ]
      ]
    },
    mapquiz: {
      "intro": "Harita Oyunu'nu ücretsiz oyna: bir ülke adı çıkar, sen de haritada o ülkeye dokunursun. Bu dünya haritası oyunu ile Avrupa'yı, Afrika'yı, Asya'yı, Orta Doğu'yu, Kuzey, Orta ve Güney Amerika'yı, Okyanusya'yı ya da bütün dünyayı seviye seviye öğren: önce büyük ülkeler gelir, ilerledikçe küçükler. Zor modda yanan ülkenin adını yazarsın, Günlük ise herkese dünya haritasında aynı 10 ülkeyi sorar.",
      "howTo": [
        "Üstten bir harita seç: Dünya ya da Avrupa, Afrika gibi bir bölge.",
        "Haritanın üstünde bir ülke adı çıkar. O ülkeye dokun. Her ülke için 3 dokunma hakkın var ve yanlış dokunduğunda hangi ülkeye bastığını görürsün.",
        "Her seviyede 10 ülke var: geçmek ve sonrakini açmak için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler sorulur.",
        "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, haritayı kaydırmak için sürükle. Çok küçük ülkeler, dokunabileceğin bir daireyle işaretlidir.",
        "Zor: bir ülke yanar ve sen adını yazarsın, yazarken öneriler çıkar. Öğret, ülkenin bulunduğu bölgenin etrafına bir halka çizer (Zor modda ilk harfi verir)."
      ],
      "tips": [
        "Bir bölgeyi önce büyük ülkeleriyle öğren, sonra küçükleri aralarına yerleştir: Slovenya İtalya, Avusturya ve Hırvatistan'ın arasındadır; Ruanda ile Burundi ise Uganda, Tanzanya ve Kongo Demokratik Cumhuriyeti'nin arasında.",
        "Kıyıları ve denizleri işaret olarak kullan: Baltık Denizi'ne, Kızıldeniz'e ya da Karayipler'e hangi ülkelerin kıyısı olduğunu hatırlamak, karadaki sınırları hatırlamaktan kolaydır.",
        "Iskaladığında dokunduğun ülkenin adını oku: sonra hangi yöne bakman gerektiğini söyler.",
        "Küçük bir ülkeye dokunmadan önce yakınlaştır, böylece ilk denemede tutturursun.",
        "Günlük'ü her gün oyna: dünyanın dört bir yanından 10 ülke, herkes için aynı."
      ],
      "faq": [
        [
          "Harita Oyunu nasıl oynanır?",
          "Bir ülke adı çıkar ve haritada o ülkeye dokunursun. Her ülke için 3 dokunma hakkın var; bir seviyeyi geçmek için 10 ülkeden 8'ini bulman gerekir."
        ],
        [
          "Hangi haritalar var?",
          "Dünya, Avrupa, Afrika, Asya, Orta Doğu, Kuzey Amerika, Orta Amerika ve Karayipler, Güney Amerika ve Okyanusya."
        ],
        [
          "Çok küçük bir ülkeye nasıl dokunurum?",
          "İki parmakla, fare tekerleğiyle ya da + düğmesiyle yakınlaştır. Malta, Monako ya da Pasifik'teki ada ülkeleri gibi minik ülkelerin ayrıca dokunabileceğin bir dairesi var."
        ],
        [
          "Zor mod nedir?",
          "Haritada bir ülke yanar ve sen adını kendi dilinde yazarsın. Yazarken öneriler çıkar."
        ],
        [
          "Günlük oyun var mı?",
          "Evet: her gün dünya haritasında herkes için aynı 10 ülke. Skorunu paylaş ve yarın 10 yeni ülke için geri gel."
        ]
      ]
    },
    briscola: {
      "intro": "Briscola'yı Hops'a karşı ücretsiz çevrimiçi oyna: iki kişilik (ya da dört kişilik, 2'ye 2 eşli) İtalyan el kazanma oyunu. 40 kartlık İtalyan destesiyle her elde bir kart oynar, elleri açılan takımın en yüksek kartıyla ya da kozla alırsın; As'ları ve Üçlüleri toplarsın. 120 puanın 61'ine ulaşan kazanır. Kolay, Orta ya da Zor seviyesini seç, ipucu için Bana öğret'e bas ya da bir arkadaşınla çevrimiçi masa aç.",
      "howTo": [
        "İtalyan destesi dört takımdan (altın, kupa, kılıç, sopa) oluşan 40 karttır: As, 2'den 7'ye kadar sayılar, Vale, Atlı ve Papaz. Herkese 3 kart dağıtılır ve destenin altına bir kart açık konur: bu kartın takımı kozdur.",
        "Dağıtıcının solundaki oyuncu eli açar (Hops'a karşı ilk sen başlarsın). Herkes her elde bir kart oynar ve takım atmak zorunda değilsin.",
        "Açılan takımın en yüksek kartı eli alır; ancak koz oynanmışsa en yüksek koz kazanır. Kart sıralaması şöyledir: As, 3, Papaz, Atlı, Vale, 7, 6, 5, 4, 2.",
        "Eli alan kartları toplar, ilk o çeker ve sonraki eli o açar. Oyun sonunda en son çeken oyuncu açık duran koz kartını alır.",
        "Puanlar: As 11, Üçlü 10, Papaz 4, Atlı 3, Vale 2, diğerleri 0 (toplam 120). 61 ve üstü alan kazanır; 60–60 beraberliktir."
      ],
      "tips": [
        "Küçük kartla aç: puanı olmayan bir kart oyna, kozları, As'ları ve Üçlüleri sonraya sakla.",
        "Elde As ya da Üçlü varsa küçük bir kozla al; birkaç puan için koz harcama.",
        "0 puanlık bir el için koz harcama: ucuz bir kartı gönder gitsin.",
        "As'ları ve Üçlüleri say: hepsi çıktığında elindeki Papazlar kalan en iyi kartlar olur.",
        "Eşli oyunda, eşin eli zaten alıyorsa ona puanlı bir kart ver.",
        "Deste bitince her şey açıktır: kalanları say ve son üç eli dikkatle oyna.",
        "Öğreniyor musun? Bana öğret'e bas: Hops hangi kartı oynayacağını ve nedenini gösterir. Destekli oyunlar alıştırmadır ve galibiyet sayılmaz."
      ],
      "faq": [
        [
          "Briscola nasıl oynanır?",
          "Her oyuncuya 3 kart dağıtılır ve bir koz takımı açılır. Sırayla birer kart oynarsınız; açılan takımın en yüksek kartı eli alır, biri koz oynarsa o kazanır. Eli alan kartları toplar, çeker ve yeni eli açar. Sonunda 120 puanın 61 ya da fazlasını toplayan kazanır."
        ],
        [
          "Briscola'da kaç kart dağıtılır?",
          "40 kartlık İtalyan destesinden herkese 3 kart. Her elden sonra deste bitene kadar yeniden 3 karta tamamlarsın."
        ],
        [
          "Briscola'da kartların kaç puanı var?",
          "As 11, Üçlü 10, Papaz 4, Atlı 3, Vale 2. Diğer kartlar (2, 4, 5, 6, 7) puan getirmez. Toplam 120 puan vardır."
        ],
        [
          "Briscola 4 kişiyle oynanır mı?",
          "Evet: 2'ye 2 eşli oynanır ve eşin karşında oturur. Sen ve eşin puanlarınızı birlikte toplarsınız."
        ],
        [
          "Briscola (koz) nedir?",
          "Koz takımıdır: destenin altında açık duran kart onu belirler. Her koz, başka takımın kartını yener."
        ]
      ]
    },
    machiavelli: {
        "intro": "Machiavelli'yi Hops'a karşı ücretsiz çevrimiçi oyna: masanın ortak olduğu, masayı bozup yeniden kurabildiğin, iki ila dört oyuncu için İtalyan remi oyunu. Her turda elinden en az bir kart oyna, serileri böl, setlerden kart ödünç al ve jokerleri değiştir; yeter ki turunu bitirdiğinde her per geçerli olsun. Oynayamıyor musun? Bir kart çek. Elini ilk bitiren sen ol.",
        "howTo": [
              "Her oyuncuya iki desteden ve dört jokerden oluşan 108 kartlık paketten 13 kart dağıtılır. Kalanlar çekme destesi olur ve masa boş başlar.",
              "Sıra sende olduğunda masadaki tüm perleri yeniden düzenleyebilirsin: serileri böl, birleştir, kartları bir perden diğerine taşı ve elinden kart ekle.",
              "Bitirdiğinde her per geçerli olmalı: farklı takımlardan aynı sayıda 3 veya 4 kartlık bir set ya da aynı takımdan art arda gelen 3+ kartlık bir seri. As ya alçak ya da yüksek sayılır, ikisi birden olamaz (Kız-Papaz-As geçerli, Papaz-As-2 geçersiz). Her perde en fazla bir joker olabilir.",
              "Elinden en az bir kart eklemelisin ve masadan hiçbir kartı kaybetmemelisin. Yapamazsan (ya da istemezsen) bir kart çek; turun biter.",
              "Elini ilk bitiren kazanır. Deste biter ve kimse oynayamazsa, elinde en az puan kalan oyuncu kazanır."
        ],
        "tips": [
              "Kartları teker teker değerlendirmenin yolunu ara: bir perde tek kart eklemek en güvenli hamledir.",
              "Uzun bir seriyi (7+ kart) ikiye bölerek ortadaki bir kartı kendi setin için serbest bırak.",
              "Dörtlü bir setten ya da dört veya daha uzun bir serinin ucundan bir kart ödünç al ve elindeki iki kartla yeni bir per kur.",
              "Eli bitirmeni sağlayacak hamle için bir joker sakla; joker ayrıca masadan kart çekip almana da yarar.",
              "Bir perdeki jokeri gerçek kartla değiştir, sonra jokeri başka bir yerde kullan.",
              "Rakibinin elinde birkaç kart kaldığında, şimdi masaya uyan kartları oyna: beklersen önce o bitirebilir.",
              "Öğreniyor musun? Bana öğret düğmesine bas: Hops sıradaki oynanacak kartı ve nereye oynanacağını gösterir. Koçluklu oyunlar antrenmandır ve galibiyet sayılmaz."
        ],
        "faq": [
              [
                    "Machiavelli nasıl oynanır?",
                    "Her oyuncuya iki desteden ve dört jokerden oluşan paketten 13 kart dağıtılır. Sıra sende olduğunda, sonunda her per geçerli olduğu ve elinden en az bir kart eklediğin sürece tüm masayı yeniden düzenleyebilirsin. Yapamazsan bir kart çekersin. Eli ilk biten oyuncu kazanır."
              ],
              [
                    "Machiavelli'de kaç kart dağıtılır?",
                    "108 kartlık paketten (iki deste ve dört joker) her oyuncuya 13 kart dağıtılır. Kalanlar çekme destesini oluşturur."
              ],
              [
                    "Diğer perlerden kart alabilir miyim?",
                    "Evet. Turun bittiğinde her per geçerli olduğu sürece herhangi bir kartı bir perden diğerine taşıyabilir, serileri bölebilir ve perleri birleştirebilirsin."
              ],
              [
                    "Joker ne işe yarar?",
                    "Her perde bir tane olmak üzere herhangi bir kartın yerini tutar. Gerçek kart elindeyse onu jokerin yerine koyup jokeri başka bir yerde kullanabilirsin."
              ],
              [
                    "Kimse oynayamazsa ne olur?",
                    "Deste bittiğinde ve herkes pas geçmek zorunda kaldığında, elinde en az puan olan oyuncu kazanır (As 11, 10 ve resimli kartlar 10, joker 25, diğer kartlar üzerindeki sayı kadar)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Herkes için klasik bir kart oyunu olan Çılgın Sekizler'i ücretsiz online oyna: üstteki kartın rengine ya da sayısına uy, rengi değiştirmek için joker 8'i oyna ve elini ilk bitiren ol. Klasik kuralları, 2 çektir, sıra atlat ve yön değiştir kartlı Aksiyon kurallarını ya da Alman ve Polonya sürümleri Mau Mau ile Makao'yu seç. Hops ve arkadaşlarına karşı Kolay, Orta ya da Zor seviyede ya da çevrimiçi en fazla üç arkadaşınla oyna.",
      howTo: [
        "Herkes 7 kart alır (Mau Mau'da 6, Makao'da 5) ve bir kart atılan kartlar destesini başlatır.",
        "Sıran gelince üstteki kartla aynı renkte ya da aynı sayıda bir kart oyna. Karta dokun; oynayamıyorsan (ya da istemiyorsan) çekme destesine dokun.",
        "Çektiğin kart uyuyorsa hemen oynayabilirsin; uymuyorsa sıran biter.",
        "Jokerler rengi değiştirir: Klasik ve Aksiyon'da 8, Mau Mau'da vale, Makao'da as. Oynadıktan sonra rengi seç.",
        "Aksiyon kartları: Aksiyon'da 2 = 2 çek, Q = sıra atla, A = yön değiştir; Mau Mau'da 7 = 2 çek, 8 = sıra atla; Makao'da 2, 3 ile kupa ve maça papazları kart çektirir, 4 bekletir, vale bir sayı ister. Bir çektirme kartına başka biriyle karşılık verip cezayı devret.",
        "Tek kartın mı kalıyor? Oynamadan önce son kart düğmesine (Mau! ya da Makao!) dokun, yoksa ceza kartı çekersin. Son kartını ilk oynayan kazanır.",
      ],
      tips: [
        "Jokerini sıkıştığında ya da bitirmek üzereyken kullan: o senin kaçış yolun.",
        "Rengi en çok kartın olan renge çevir, böylece hamlen hep olur.",
        "Bir çektirme kartını elinde tut: biri sana +2 attığında çekmek yerine devredebilirsin.",
        "Diğerlerinin kart sayılarına bak: bir ya da iki kartı kalana çektirme ya da atlatma kartıyla vur.",
        "Yüksek kartlardan erkenden kurtul: biri bitirirse sayılan onlardır.",
        "Öğreniyor musun? Öğret'e bas: Hops oynanacak kartı gösterir ve nedenini söyler. Yardımlı oyunlar alıştırmadır, galibiyet sayılmaz.",
      ],
      faq: [
        ["Çılgın Sekizler nasıl oynanır?", "Atılan kartların en üstündekine renk ya da sayı olarak uy. 8'ler jokerdir: her kartın üstüne oynayıp sonraki rengi seçersin. Oynayamazsan kart çekersin. Kartlarından ilk kurtulan kazanır."],
        ["Çılgın Sekizler, Uno ile aynı mı?", "Uno, Çılgın Sekizler'e dayanan markalı bir oyundur. Burada normal desteyle oynarsın: 2 çektir, sıra atlat ve yön değiştir kartları için Aksiyon kurallarını seç."],
        ["Mau Mau ve Makao'nun kuralları neler?", "Bunlar Alman ve Polonya sürümleridir. Mau Mau'da vale jokerdir, 7 sıradakine 2 kart çektirir, 8 sırasını atlatır. Makao'da 2, 3 ile kupa ve maça papazları kart çektirir, 4 bekletir, vale bir sayı ister, as rengi değiştirir."],
        ["Son kartımı söylemeyi unutursam ne olur?", "Ceza kartı çekersin: 2 kart, Makao'da 5. Sondan bir önceki kartını oynamadan önce düğmeye dokun."],
        ["Arkadaşlarımla oynayabilir miyim?", "Evet. Çevrimiçi'yi, sonra Arkadaşınla oyna'yı seçip bağlantıyı gönder: bir masada en fazla dört kişi, boş yerleri Hops'un arkadaşları doldurur. Kuralları masa sahibi seçer."],
        ["Ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve hesap gerekmez."],
      ],
    },
    scala40: {
      intro:
        "Scala 40'ı Hops'a karşı ücretsiz çevrimiçi oyna: iki deste ve dört jokerle iki ila dört kişilik İtalyan remisi. 40 puanla aç, masadaki her pere ekle, jokerleri gerçek kartla değiştir ve ilk sen bitir. 101'de elenirsin, o yüzden her el önemli. Öğret'e bas, Hops en iyi hamleyi göstersin ya da arkadaşlarınla çevrimiçi oyna.",
      howTo: [
        "Her oyuncu iki desteden ve dört jokerden 13 kart alır. Bir kart atılanlar destesini başlatır.",
        "Sırada desteden çek ya da hemen kullanabiliyorsan üstteki atılan kartı al (açmak için ya da açtıysan bir perde).",
        "İlk indirişin tek seferde 40 puan ya da daha fazla etmeli: farklı renklerden aynı sayının 3–4 kartı ya da aynı renkten 3+ ardışık kart. As alçak ya da yüksektir, ikisi birden olmaz (Q-K-A olur, K-A-2 olmaz). As 11 (A-2-3'te 1), resimliler 10, joker yerine geçtiği kart kadar sayılır.",
        "Açtıktan sonra masadaki her pere, rakiplerinkine bile kart ekleyebilir, yeni per açabilir ve jokeri gerçek kartla değiştirebilirsin (joker sende kalır).",
        "Sırayı bir kart atarak bitir. Elini boşaltan eli bitirir. Diğerleri elinde kalan kartları toplar (As 11, resimliler 10, joker 25, hiç açmadıysa 100). 101'de elenirsin; sonda kalan kazanır.",
      ],
      tips: [
        "Açmadan önce puanını say: yüksek kartlardan bir takım (üç papaz 30) ve bir seriyle 40 daha kolay.",
        "Tam 40 ile çok erken açma: daha çok kartla bir seferde daha çok kart indirir, daha çabuk bitirirsin.",
        "Jokerleri tamamlayamadığın seri ve takımlar için sakla: elinde kalırsa aleyhine 25 puan.",
        "Atılanı seni açtırıyorsa ya da bir peri tamamlıyorsa al; sırf bakmak için almak yok.",
        "Masadaki bir jokeri gerçek kartı elde eder etmez değiştir: sana bir joker verir.",
        "Kullanamadığın yüksek kartları erken at: elde kalan As ve papazlar pahalı.",
        "Öğreniyor musun? Öğret'e bas: Hops çekmeli mi atılanı almalı mı, neyle açmalı, neyi atmalı gösterir. Yardımlı oyunlar pratiktir, galibiyet sayılmaz.",
      ],
      faq: [
        ["Scala 40 nasıl oynanır?", "İki ila dört oyuncu iki desteden ve dört jokerden 13'er kart alır. Çeker ya da üstteki atılanı alır, per açar (farklı renklerden aynı sayı ya da aynı renkten seri) ve bir kart atarsın. İlk indirişin 40 puana ulaşmalı. Elini ilk boşaltan eli kazanır; diğerleri elde kalan kartları sayar, 101'e ulaşan elenir."],
        ["Neden Scala 40?", "Scala merdiven ya da seri demek, 40 de açmak için gereken puan. İtalya'nın klasik remisi."],
        ["Rakiplerin perlerine ekleyebilir miyim?", "Evet, açtıktan sonra masadaki her pere kimin açtığına bakmadan kart ekleyebilirsin."],
        ["Joker ne yapar?", "Her kartın yerine geçer, per başına bir tane. Yerine geçtiği gerçek kart sende varsa onu koyup jokeri alabilirsin."],
        ["El nasıl puanlanır?", "Bitiren 0 alır. Diğerleri elde kalan kartları toplar: As 11, 10 ve resimliler 10, diğerleri yüz değeri, joker 25. Hiç açmayan 100 alır. 101'de elenirsin."],
      ],
    },
    pinochle: {
      intro:
        "Pinochle'ı ücretsiz online oyna: 48 kartlık desteyle oynanan klasik Amerikan eşli kart oyunu. Bezik'i biliyorsan çok tanıdık gelecek: maça kızı ile karo vale burada da birlikte puan getirir. Sen ve eşin Shelly, Hops ve Pip'e karşı. Takımının yapacağı puana ihale ver, kozu seç, perlerini aç ve içinde as, on ve papaz olan elleri al. Kolay, Orta veya Zor seç, Öğret ile oynarken öğren ya da arkadaşlarınla online Pinochle oyna.",
      howTo: [
        "48 kart: her renkten ikişer 9, J, Q, K, 10 ve A, herkese 12. Sıralama A, 10, K, Q, J, 9. Eşin karşında oturur.",
        "Takımının perlerden ve ellerden yapacağı puana ihale ver. İhale 250'den başlar, 10'ar artar; pas diyen ihaleden çıkar.",
        "İhaleyi alan kozu seçer, herkes perlerini açar: seri (150), dört as (100) ya da pinochle, Q♠ J♦ (40) gibi.",
        "Renge uy ve masadaki en yüksek kartı geçebiliyorsan geç. O renk yoksa koz atmak zorundasın.",
        "Ellerdeki as, on ve papaz 10 puan, son el 10 puan daha. Perler ve puanlarla ihaleye ulaş, yoksa ihaleyi kaybedersin. 1500'e ilk ulaşan takım kazanır.",
      ],
      tips: [
        "İhaleden önce say: en iyi rengin koz olunca perlerin, ellerden yaklaşık 100-150 puan ve eşinin perleri için biraz daha.",
        "Uzun ve aslı bir koz rengi göründüğünden değerlidir: önce rakiplerin kozlarını topla, sonra asların ve onların güvende olur.",
        "Diğer renklerdeki aslarını erken oyna, rakipler o renkten kesilip kozlamadan önce.",
        "Eşin eli kesin alacaksa üstüne puanlı kart at: papaz ya da on takımına 10 puan daha demek. Eli rakip alıyorsa 9, vale ya da kız oyna.",
        "Masadaki en yüksek kartı geçmek zorunlu, yani küçük bir kartla başlarsan senden sonrakiler büyük kartlarını harcamak zorunda kalır.",
        "Gördüğün perleri unutma: o kartlar hâlâ ellerinde. Dört as açan oyuncunun her renkten bir ası var.",
        "Öğreniyor musun? Öğret'e bas: Hops bir ihale, koz ya da oynanacak kart önerir ve nedenini tek cümleyle söyler. Yardımlı oyunlar alıştırma sayılır, galibiyet sayılmaz.",
      ],
      faq: [
        ["Pinochle nasıl oynanır?", "İki takım halinde dört oyuncu 48 kartlık desteden 12'şer kart alır. Takımlarının yapacağı puana ihale verirler, ihaleyi alan kozu seçer, herkes perlerini açar ve 12 el oynanır: renge uy, masadaki en yüksek kartı geçebiliyorsan geç, o renk yoksa kozla. Ellerdeki as, on ve papaz 10 puandır. İhaleyi alan takım perler artı puanlarla ihaleye ulaşmalı, yoksa ihale kadar puan kaybeder."],
        ["Pinochle destesinde kaç kart var?", "48: dört rengin her birinde ikişer 9, vale, kız, papaz, 10 ve as. Pinochle'da 10 papazdan büyüktür, asın hemen altındadır."],
        ["Pinochle Bezik'e benziyor mu?", "Evet, ikisi akraba oyunlardır. Maça kızı ile karo vale Bezik'teki gibi birlikte puan getirir (burada adı pinochle, 40 puan), evlilikler ve dört as gibi perler de benzer. Pinochle ise eşli oynanır, ihaleyle koz seçilir ve her el bir kerede açılır."],
        ["Pinochle'da perler kaç puan?", "Seri (kozda A, 10, K, Q, J) 150; dört as (her renkten bir) 100, sekiz as 1000; dört papaz 80; dört kız 60; dört vale 40; pinochle 40, çift pinochle 300; koz evliliği (kozda K ve Q) 40; evlilik (başka renkte K ve Q) 20; koz dokuzu 10."],
        ["İhale tutmazsa ne olur?", "İhaleyi alan takımın perleri ve ellerden aldığı puanlar ihaleden azsa takım batar: o elde hiç puan yazamaz ve ihale kadar puan kaybeder."],
        ["Pinochle'da büyük kart atmak zorunlu mu?", "Evet. Renge uyabiliyorsan, elinde varsa masadaki en yüksek kartı geçmek zorundasın, eşininkini bile. O renk yoksa koz atmalısın, masadaki kozu geçebiliyorsan geçmelisin."],
        ["Arkadaşlarımla online Pinochle oynayabilir miyim?", "Evet. Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç, 2, 3 ya da 4 oyuncu belirle ve bağlantıyı gönder. Eşler karşılıklı oturur, boş yerlere Hops ve arkadaşları oturur ve masa her ihaleyi ve kartı kontrol eder. Online oyunlar 1000'e kadar oynanır."],
        ["Pinochle ücretsiz mi?", "Evet. Telefonda, tablette ya da bilgisayarda tarayıcından ücretsiz oyna, indirme ve hesap gerekmez. Yarıda bırakırsan oyunun kaydedilir."],
      ],
    },
  },
};

export default tr;
