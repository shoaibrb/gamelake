/** Türkçe bulmaca bankası: satır başına "KELİME|ipucu" (Türkçe harfler korunur). */
const bank = `
AÇIK|Kapalı olmayan
ADIM|Yürürken atılır
AKŞAM|Günün sonu
ALTIN|Değerli sarı metal
ANAHTAR|Kapıyı açar
ARABA|Dört tekerlekli taşıt
ARI|Bal yapar
ASLAN|Ormanın kralı
AYAK|Yürümeye yarayan uzuv
AYI|Kışın uyuyan büyük hayvan
AYVA|Tüylü sarı meyve
BAHAR|Çiçeklerin açtığı mevsim
BAHÇE|Çiçeklerin yetiştiği yer
BALIK|Yüzgeçleriyle yüzer
BALON|Helyumla uçar
BAL|Arıların tatlısı
BARDAK|Su içilen kap
BAYRAK|Direkte dalgalanır
BEBEK|Yeni doğmuş çocuk
BİSİKLET|İki tekerlek ve pedal
BULUT|Gökyüzündeki beyaz pamuk
BURUN|Koku almaya yarar
BUZ|Donmuş su
CEKET|Kısa palto
CEP|Pantolondaki küçük kese
CETVEL|Düz çizgi çizdirir
ÇADIR|Kamp barınağı
ÇANTA|Omuzda taşınır
ÇATAL|Dişli sofra aleti
ÇATI|Evin tepesi
ÇAY|Türkiye'nin sıcak içeceği
ÇEKİÇ|Çivi çakar
ÇİLEK|Kırmızı bahar meyvesi
ÇİMEN|Bahçeyi kaplar
ÇORAP|Ayakkabının içinde giyilir
ÇORBA|Kaşıkla içilen sıcak yemek
DAĞ|Çok yüksek tepe
DALGA|Denizin hareketi
DAMLA|Küçük su tanesi
DANA|Genç sığır
DEFTER|Yazı yazılan sayfalar
DELFİN|Zeki deniz memelisi
DEMİR|Sert gri metal
DEVE|Hörgüçlü çöl hayvanı
DİŞ|Her gün fırçalanır
DOMATES|Salatadaki kırmızı sebze
DONDURMA|Yazın soğuk tatlısı
DUVAR|Odayı ayırır
EJDERHA|Ateş püsküren masal canavarı
EKMEK|Fırından çıkar
ELMA|Kırmızı ya da yeşil meyve
ELMAS|En sert taş
ERİK|Ekşi yeşil meyve
ESKİ|Yeni olmayan
FARE|Peynir sever
FENER|Taşınabilir ışık
FİL|Hortumlu dev hayvan
FİNCAN|Kahve içilen kap
FIRTINA|Şiddetli rüzgar ve yağmur
GEMİ|Denizde yüzen büyük taşıt
GİTAR|Altı telli çalgı
GÖKYÜZÜ|Bulutların olduğu yer
GÖZ|Görmeye yarar
GÜL|Dikenli çiçek
GÜNEŞ|Bize ışık veren yıldız
HALI|Yere serilir
HAVUÇ|Tavşanın sevdiği sebze
HAVUZ|Yüzme yeri
HEDİYE|Doğum gününde verilir
HELİKOPTER|Pervaneli hava taşıtı
HOROZ|Sabah öter
IŞIK|Karanlığı aydınlatır
İĞNE|Dikiş aleti
İNEK|Süt verir
İNCİR|Tatlı mor meyve
KALE|Kralın sarayı
KALEM|Yazı aracı
KAPI|Eve girmek için açılır
KAPLUMBAĞA|Kabuklu yavaş hayvan
KAR|Kışın yağan beyaz taneler
KARINCA|Çalışkan küçük böcek
KARPUZ|Yeşil kabuklu kırmızı meyve
KAŞIK|Çorba içilir
KEDİ|Miyavlar
KELEBEK|Renkli kanatlı böcek
KEMAN|Yayla çalınır
KİRAZ|Küçük kırmızı yaz meyvesi
KİTAP|Okunacak sayfalar
KOYUN|Yün verir
KÖPEK|Havlar
KÖPRÜ|Nehrin üstünden geçer
KÖY|Küçük kırsal yerleşim
KULAK|Duymaya yarar
KUM|Plajı kaplar
KURBAĞA|Gölde zıplar
KUŞ|Kanatlarıyla uçar
KUTU|Karton kap
LALE|İstanbul'un çiçeği
LAMBA|Odayı aydınlatır
LİMON|Ekşi sarı meyve
MAĞARA|Dağdaki oyuk
MANAV|Meyve sebze satılan dükkan
MASA|Yemek yenen mobilya
MAYMUN|Muz sever
MEKTUP|Zarfa konur
MERDİVEN|Yukarı çıkmaya yarar
MEYVE|Elma ya da armut
MISIR|Patlamış hali sinemada yenir
MUZ|Uzun sarı meyve
MÜZE|Eski eserlerin sergilendiği yer
NAR|Taneli kırmızı meyve
NEHİR|Denize akar
OKUL|Öğrenme yeri
ORMAN|Çok sayıda ağaç
ÖRDEK|Vak vak der
ÖRÜMCEK|Ağ ören sekiz bacaklı
PALYAÇO|Sirkte güldürür
PARA|Alışverişte ödenir
PASTA|Doğum günü tatlısı
PATATES|Kızartması sevilen sebze
PEYNİR|Kahvaltının vazgeçilmezi
PİYANO|Siyah beyaz tuşlu çalgı
PORTAKAL|Turuncu meyve
RADYO|Müzik çalan cihaz
RAF|Kitap konan tahta
ROBOT|İnsan gibi çalışan makine
ROKET|Uzaya gider
RÜZGAR|Esen hava
SAAT|Zamanı gösterir
SABUN|Köpürür
SANDALYE|Arkalıklı oturak
SARAY|Padişahın evi
SEPET|Örgü taşıma kabı
SİNCAP|Ceviz toplayan kuyruklu hayvan
SİS|Görüşü kapatan bulut
SOĞAN|Doğrarken ağlatır
SU|Hayatın kaynağı
SÜT|İnekten gelir
ŞAPKA|Başa takılır
ŞEKER|Tatlandırır
ŞEMSİYE|Yağmurdan korur
ŞİMŞEK|Fırtınadaki ışık
TAÇ|Kraliçenin başında
TAVŞAN|Uzun kulaklı zıplayan hayvan
TAVUK|Yumurtlar
TEKNE|Küçük gemi
TELEFON|Arama yapmaya yarar
TOP|Futbolda tekmelenir
TREN|Raylarda gider
TUZ|Beyaz baharat
TÜNEL|Dağın altından geçer
UÇAK|Yolcuları uçurur
UÇURTMA|İpe bağlı uçar
UMUT|İyi şeyler bekleme duygusu
UZAY|Yıldızların olduğu sonsuzluk
ÜZÜM|Salkım salkım meyve
VAZO|Çiçek konur
YAPRAK|Sonbaharda düşer
YASTIK|Başını koyduğun yumuşak şey
YAZ|En sıcak mevsim
YILAN|Ayaksız sürüngen
YILDIZ|Gece parlar
YOĞURT|Sütten yapılan kremamsı yiyecek
YUMURTA|Tavuk yumurtlar
YÜZÜK|Parmağa takılır
ZEBRA|Çizgili Afrika atı
ZEYTİN|Kahvaltıda yenen küçük meyve
ZÜRAFA|Boynu en uzun hayvan
`;

export default bank;
