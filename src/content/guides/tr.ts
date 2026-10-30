import type { GuideSet } from "./types";

const tr: GuideSet = {
  labels: { howToPlay: "Nasıl oynanır?", tips: "Kazanma taktikleri", faq: "Sık sorulan sorular", controls: "Kontroller", modes: "Modlar" },
  games: {
    minesweeper: {
      intro:
        "Bildiğin klasik Mayın Tarlası, bu kez telefona göre yeniden tasarlandı: nilüferlerin altında saklanan balon balıklarını uyandırmadan gölü temizle. Her tahta sadece mantıkla çözülebilir, yani asla tahmin yürütmek zorunda kalmazsın.",
      howTo: [
        "Kazmak için herhangi bir nilüfere dokun. İlk dokunuşun her zaman güvenlidir ve genelde geniş bir su alanı açar.",
        "Bir karedeki sayı, çaprazlar da dahil o kareye değen balon balığı sayısını gösterir.",
        "Bir nilüferin altında balon balığı olduğundan eminsen basılı tut (ya da Bayrak moduna geç) ve işaretle.",
        "Güvenli nilüferlerin hepsini açınca göl temizlenir. Bir balon balığına dokunursan oyun biter.",
        "Kolay (9×9, 10 balon balığı), Orta (14×10, 24) veya Zor (18×12, 42) seç ya da herkes için aynı olan Günlük gölü oyna.",
      ],
      tips: [
        "Açık suyun kenarlarından başla: yalnızca tek bir kapalı nilüfere değen 1, o nilüferin balon balığı olduğunu gösterir.",
        "Bir sayının etrafındaki balon balıklarının hepsi zaten bayraklıysa, çevresindeki diğer nilüferlerin hepsi güvenlidir.",
        "Duvar boyunca 1-2-1 ve 1-2-2-1 dizilimlerine dikkat et; bunlar her zaman aynı şekilde çözülür.",
        "Takıldın mı? İpucu düğmesi güvenle çözebileceğin bir nilüferi gösterir, can simidi de oyun başına bir kez seni kurtarır.",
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
        "Yanlış bir sayı bir canına mal olur; toplam üç canın var. İpuçları cevabı doğrudan yazmak yerine bir sonraki mantıklı adımı açıklar.",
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
      ],
      faq: [
        ["Kelime Avı ücretsiz mi?", "Evet, indirmeden tarayıcında ücretsiz oynayabilirsin. Her oyunda yeni bir bulmaca hazırlanır, ayrıca bir de Günlük bulmaca var."],
        ["Hangi temalar var?", "Bulmacalar temalıdır; örneğin göl hayatı, hayvanlar, meyveler, hava durumu ve spor. Kelimeler de senin dilinde."],
        ["Telefonda oynayabilir miyim?", "Evet. Dokunmatik ekran için tasarlandı: kelimenin üzerinden sürükle ya da ilk ve son harfine dokun."],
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
        "Bambu tahtada XOX: kurbağa Hop'a karşı üç seviyede oyna ya da telefonu arkadaşına uzatıp aynı ekranda birlikte oynayın.",
      howTo: [
        "Sen bambu X'sin, Hop ise turuncu simitlerle oynar. Sırayla boş bir kareye birer işaret koyun.",
        "Kazanmak için üç işaretini yan yana, alt alta ya da çapraz olarak diz.",
        "Dokuz karenin hepsi dolar ve kimse üçlü yapamazsa oyun berabere biter.",
        "Hop'a karşı Kolay, Orta veya Zor'u seç ya da aynı cihazda arkadaşınla oynamak için 2 oyuncu'yu seç.",
      ],
      tips: [
        "Mümkünse ilk hamlende ortayı al; orta kare dört olası çizginin parçasıdır.",
        "Ortayı alamıyorsan kenarı değil, köşeyi al.",
        "Kendi çizgine gitmeden önce Hop'un üçlü yapmak üzere olup olmadığını mutlaka kontrol et.",
        "Çatal kur: ikisi de tek bir işarete ihtiyaç duyan iki çizgi. Hop sadece birini engelleyebilir.",
      ],
      faq: [
        ["Zor'da Hop'u yenmek mümkün mü?", "Hop Zor'da kusursuz oynar, bu yüzden alabileceğin en iyi sonuç beraberliktir. Kolay ve Orta'da ise cezalandırabileceğin hatalar yapar."],
        ["Arkadaşımla oynayabilir miyim?", "Evet. 2 oyuncu'yu seç ve aynı telefonda ya da bilgisayarda sırayla oynayın."],
        ["XOX ücretsiz mi?", "Evet, indirmeden tarayıcında ücretsiz oynayabilirsin."],
      ],
    },
    connect4: {
      intro:
        "Kurbağa Hop'a ya da bir arkadaşına karşı ücretsiz online Connect 4 (dört taş). Pullarını bırak, rakibini engelle ve dördü yan yana getiren ilk kişi sen ol.",
      howTo: [
        "Pul bırakmak için bir sütuna dokun. Pul, en alttaki boş yere düşer.",
        "Sen yeşil pullarla, Hop turuncu pullarla oynar. Sırayla birer pul bırakın.",
        "Kazanmak için dört pulunu yatay, dikey ya da çapraz olarak yan yana getir.",
        "Tahta dolar ve kimse dörtlü yapamazsa oyun berabere biter. Kolay, Orta veya Zor'u seç ya da aynı cihazda 2 oyuncu oyna.",
      ],
      tips: [
        "Oyunun başında ortadaki sütuna oyna; en çok olası çizginin parçası odur.",
        "Her hamleden önce Hop'un bir sonraki hamlede kazanıp kazanamayacağına bak ve engelle.",
        "Üst üste duran tehditler kur: aynı sütunda iki kez ihtiyacın varsa, rakibin ikinci yeri sana bırakmak zorunda kalabilir.",
        "Rakibinin ihtiyaç duyduğu karenin hemen altına pul bırakmaktan kaçın.",
      ],
      faq: [
        ["Hop ne kadar güçlü?", "Kolay'da birkaç hamle, Orta'da dört, Zor'da ise altı hamle ileriyi görür; Zor gerçekten zorlar."],
        ["Connect 4'ü iki kişi oynayabilir miyim?", "Evet. 2 oyuncu'yu seç ve her hamlede cihazı birbirinize uzatın."],
        ["Ücretsiz mi?", "Evet. Telefonda ya da bilgisayarda, indirmeden tarayıcında ücretsiz oyna."],
      ],
    },
    chess: {
      intro:
        "Hop'a karşı üç farklı güç seviyesinde ya da aynı ekranda bir arkadaşına karşı ücretsiz online satranç oyna. Rok, geçerken alma ve terfi dahil bütün kurallar geçerli.",
      howTo: [
        "Beyazlarla oynuyorsun ve ilk hamle senin. Bir taşa dokunup gidebileceği kareleri gör, sonra işaretli bir kareye dokunarak oyna.",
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
      ],
      faq: [
        ["Bilgisayara karşı satranç oynayabilir miyim?", "Evet. Hop Kolay, Orta ve Zor seviyelerde oynar. Zor'da daha derin hesaplar ve hamleleri geri almana izin vermez."],
        ["İki kişi aynı cihazda oynayabilir mi?", "Evet. 2 oyuncu'yu seç; tahta tek ekranda paylaşılır."],
        ["Bu satranç oyunu ücretsiz mi?", "Evet. İndirme ya da hesap gerekmeden tarayıcında ücretsiz oynayabilirsin."],
      ],
    },
  },
};

export default tr;
