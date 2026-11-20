import type { Locale } from "@/lib/i18n";

/**
 * Valentine's crossword words (the Love Letter page, variant "crossword-valentine"): one "WORD|clue" per line,
 * written the way the grid shows them (same letters as the language's crossword keyboard; 3–11 letters).
 * Filtered like the main bank. Family-friendly, no brands, no pig or pork words.
 */
export const valBank: Record<Locale, string> = {
  en: `
LOVE|What the whole day is about
HEART|Red symbol on every card
CUPID|Winged archer with a bow
ARROW|What that archer shoots
ROSES|A dozen red ones is the classic gift
KISS|Sealed with one, at the end of a letter
HUG|A warm squeeze with both arms
DATE|An evening out for two
CANDLE|It lights a romantic dinner table
DINNER|A table for two at eight
CHOCOLATE|Sweet in a heart-shaped box
TRUFFLE|Round chocolate dusted in cocoa
VALENTINE|The card, or the person who gets it
CARD|Folded paper with a sweet message
LETTER|A note sent in an envelope
POEM|Roses are red, violets are blue…
RIBBON|Tied in a bow around a present
BOUQUET|A bunch of flowers
LOCKET|Necklace that opens to hold a photo
RING|Worn on the fourth finger
ROMANCE|Candlelight, flowers and love
DARLING|Sweet name for someone dear
HONEY|Sweet name, or what bees make
SWEETHEART|Sweet name, or a candy with a message
CRUSH|Secret feelings for someone
BLUSH|Cheeks going pink
SERENADE|Song sung under a window
DANCE|Slow one at the end of the night
PICNIC|Meal on a blanket in the park
SUNSET|The sky turns orange as the day ends
STARS|They twinkle over a night walk
MOON|It shines over a midnight stroll
CHERRY|Small red fruit on top of a cake
STRAWBERRY|Red fruit dipped in chocolate
CUPCAKE|Small cake with pink frosting
PERFUME|A scent in a little bottle
TEDDY|Soft bear holding a heart
FOREVER|For all time
TOGETHER|Side by side, as a pair
PARTNER|The one you share it all with
ENVELOPE|Paper pocket for a letter
SEAL|Wax stamp on the back of a letter
`,
  es: `
AMOR|De lo que trata todo el día
CORAZON|Símbolo rojo de cada tarjeta
CUPIDO|Arquero con alas
FLECHA|Lo que dispara ese arquero
ROSAS|Una docena es el regalo clásico
BESO|Se da con los labios
ABRAZO|Se da con los dos brazos
CITA|Una salida para dos
VELA|Ilumina una cena romántica
CENA|Mesa para dos a las nueve
CHOCOLATE|Dulce en una caja con forma de corazón
BOMBONES|Chocolates rellenos en una caja
TARJETA|Papel doblado con un mensaje
CARTA|Mensaje que va en un sobre
SOBRE|Funda de papel para una carta
POEMA|Versos para la persona amada
LAZO|Se ata en un regalo
RAMO|Manojo de flores
COLGANTE|Joya que cuelga del cuello
ANILLO|Se lleva en el dedo
ROMANCE|Velas, flores y amor
CARIÑO|Nombre tierno para alguien querido
TERNURA|Dulzura en el trato
PAREJA|Dos que van juntos
NOVIOS|Pareja que sale junta
SERENATA|Canción bajo una ventana
BAILE|Uno lento al final de la noche
PICNIC|Comida sobre una manta en el parque
ATARDECER|El cielo se pone naranja
ESTRELLAS|Brillan en un paseo de noche
LUNA|Alumbra un paseo a medianoche
FRESAS|Frutas rojas bañadas en chocolate
CEREZA|Fruta roja encima del pastel
PERFUME|Aroma en un frasquito
PELUCHE|Osito blando con un corazón
SIEMPRE|Para toda la vida
JUNTOS|Uno al lado del otro
PASION|Amor muy intenso
SUSPIRO|Aire que sale cuando estás enamorado
REGALO|Lo que se da envuelto
SONRISA|Se pone en la cara al verte
DETALLE|Pequeño gesto de cariño
`,
  pt: `
AMOR|O tema do dia inteiro
CORAÇAO|Símbolo vermelho de todo cartão
CUPIDO|Arqueiro com asas
FLECHA|O que esse arqueiro atira
ROSAS|Uma dúzia é o presente clássico
BEIJO|Dado com os lábios
ABRAÇO|Dado com os dois braços
ENCONTRO|Um programa a dois
VELA|Ilumina um jantar romântico
JANTAR|Mesa para dois à noite
CHOCOLATE|Doce numa caixa em forma de coração
BOMBOM|Chocolate recheado
BRIGADEIRO|Docinho de chocolate de festa
CARTAO|Papel dobrado com um recado
CARTA|Mensagem que vai num envelope
ENVELOPE|Bolsa de papel para a carta
POEMA|Versos para quem você ama
LAÇO|Fita amarrada no presente
BUQUE|Ramalhete de flores
COLAR|Joia usada no pescoço
ANEL|Usado no dedo
ALIANÇA|Anel de compromisso
ROMANCE|Velas, flores e amor
CARINHO|Afeto num toque
NAMORADO|Ele, no Dia dos Namorados
PAIXAO|Amor muito intenso
SERENATA|Canção sob a janela
DANÇA|Uma lenta no fim da noite
PIQUENIQUE|Refeição sobre uma toalha no parque
ESTRELAS|Brilham num passeio à noite
LUA|Ilumina um passeio à meia-noite
MORANGO|Fruta vermelha banhada no chocolate
CEREJA|Fruta vermelha em cima do bolo
PERFUME|Aroma num vidrinho
URSINHO|Bichinho de pelúcia com um coração
SEMPRE|Para toda a vida
JUNTOS|Lado a lado
SUSPIRO|Sai quando se está apaixonado
PRESENTE|O que se dá embrulhado
SORRISO|Aparece no rosto ao te ver
XODO|Pessoa querida, em linguagem de casal
SAUDADE|Falta que alguém faz
`,
  tr: `
AŞK|Günün asıl konusu
KALP|Her kartta olan kırmızı şekil
KÜPİD|Kanatlı okçu
OK|O okçunun attığı şey
GÜLLER|Bir düzine kırmızısı klasik hediye
ÖPÜCÜK|Dudaklarla verilir
SARILMA|İki kolla verilir
RANDEVU|İki kişilik buluşma
MUM|Romantik sofrayı aydınlatır
YEMEK|Akşam ikimize bir masa
ÇİKOLATA|Kalp şeklinde kutuda tatlı
TRÜF|Kakaoya bulanmış çikolata topu
KART|İçinde güzel bir not olan katlı kâğıt
MEKTUP|Zarfa konan yazı
ZARF|Mektubun kâğıt kılıfı
ŞİİR|Sevgiliye yazılan dizeler
KURDELE|Hediyeye bağlanır
BUKET|Bir demet çiçek
KOLYE|Boyna takılan takı
YÜZÜK|Parmağa takılır
ROMANTİK|Mum ışığı, çiçek ve sevgi dolu
SEVGİLİ|Kalbinin sahibi
CANIM|Sevdiğine söylenen tatlı söz
TUTKU|Çok güçlü sevgi
SERENAT|Pencere altında söylenen şarkı
DANS|Gecenin sonunda yavaş bir tane
PİKNİK|Parkta örtü üstünde yemek
GÜNBATIMI|Gökyüzü turuncuya döner
YILDIZ|Gece yürüyüşünde parlar
AY|Gece yarısı yolu aydınlatır
ÇİLEK|Çikolataya batırılan kırmızı meyve
KİRAZ|Pastanın üstündeki kırmızı meyve
PARFÜM|Küçük şişede güzel koku
AYICIK|Kalp tutan peluş
SONSUZA|Dek, hiç bitmeden
BİRLİKTE|Yan yana, el ele
GÖNÜL|Kalbin şiirdeki adı
HEDİYE|Paketlenip verilen şey
GÜLÜMSEME|Seni görünce yüzde belirir
SEVDA|Büyük aşk, eski deyişle
MEHTAP|Denize vuran ay ışığı
LOKUM|Gül aromalı tatlı küp
`,
  fr: `
AMOUR|Le sujet de toute la journée
COEUR|Symbole rouge sur chaque carte
CUPIDON|Archer ailé
FLECHE|Ce que tire cet archer
ROSES|Une douzaine, le cadeau classique
BISOU|Il se donne avec les lèvres
CALIN|Il se fait avec les deux bras
RENDEZVOUS|Une sortie à deux
BOUGIE|Elle éclaire un dîner romantique
DINER|Une table pour deux le soir
CHOCOLAT|Douceur dans une boîte en forme de cœur
TRUFFE|Bouchée de chocolat roulée dans le cacao
CARTE|Papier plié avec un mot doux
LETTRE|Message glissé dans une enveloppe
ENVELOPPE|Pochette de papier pour une lettre
POEME|Des vers pour l'être aimé
RUBAN|Noué en boucle sur un cadeau
BOUQUET|Une gerbe de fleurs
MEDAILLON|Bijou qui s'ouvre sur une photo
BAGUE|Elle se porte au doigt
ROMANCE|Bougies, fleurs et amour
CHERI|Petit nom tendre
TENDRESSE|Douceur dans les gestes
COUPLE|Deux personnes ensemble
AMOUREUX|Il a le cœur qui bat
SERENADE|Chanson sous une fenêtre
DANSE|Un slow en fin de soirée
PIQUENIQUE|Repas sur une nappe dans l'herbe
ETOILES|Elles brillent lors d'une balade de nuit
LUNE|Elle éclaire une promenade à minuit
FRAISE|Fruit rouge trempé dans le chocolat
CERISE|Fruit rouge sur le gâteau
MACARON|Petit gâteau rose et rond
PARFUM|Senteur dans un petit flacon
NOUNOURS|Ourson tout doux qui tient un cœur
TOUJOURS|Pour la vie
ENSEMBLE|Côte à côte
PASSION|Amour très fort
SOUPIR|Souffle d'un cœur amoureux
CADEAU|Ce qu'on offre emballé
SOURIRE|Il illumine le visage
CACHET|Sceau de cire au dos d'une lettre
`,
  de: `
LIEBE|Darum geht es den ganzen Tag
HERZ|Rotes Zeichen auf jeder Karte
AMOR|Geflügelter Bogenschütze
PFEIL|Das schießt dieser Schütze
ROSEN|Ein Dutzend ist das klassische Geschenk
KUSS|Man gibt ihn mit den Lippen
UMARMUNG|Man gibt sie mit beiden Armen
DATE|Ein Abend zu zweit
KERZE|Sie erhellt ein romantisches Essen
ABENDESSEN|Ein Tisch für zwei um acht
SCHOKOLADE|Süßes in einer Herzschachtel
PRALINE|Gefülltes Schokoladenstück
KARTE|Gefaltetes Papier mit lieben Worten
BRIEF|Nachricht in einem Umschlag
UMSCHLAG|Papierhülle für einen Brief
GEDICHT|Verse für den liebsten Menschen
SCHLEIFE|Wird ums Geschenk gebunden
STRAUSS|Ein Bund Blumen
MEDAILLON|Anhänger, der ein Foto birgt
RING|Wird am Finger getragen
ROMANTIK|Kerzenlicht, Blumen und Liebe
SCHATZ|Kosename für den liebsten Menschen
LIEBLING|Noch ein Kosename
VERLIEBT|Mit Schmetterlingen im Bauch
PAAR|Zwei, die zusammengehören
STÄNDCHEN|Lied unter dem Fenster
TANZ|Ein langsamer zum Schluss
PICKNICK|Essen auf einer Decke im Park
STERNE|Sie funkeln beim Nachtspaziergang
MOND|Er leuchtet um Mitternacht
ERDBEERE|Rote Frucht in Schokolade getaucht
KIRSCHE|Rote Frucht oben auf dem Kuchen
PARFÜM|Duft in einem kleinen Flakon
TEDDY|Weicher Bär mit einem Herzen
FÜREWIG|Für alle Zeit (ein Wort)
ZUSAMMEN|Seite an Seite
SEHNSUCHT|Wenn man jemanden vermisst
GESCHENK|Wird eingepackt überreicht
LÄCHELN|Es zeigt sich, wenn du kommst
ZÄRTLICH|Sanft und liebevoll
SIEGEL|Wachsstempel auf dem Brief
MARZIPAN|Süßes Herz aus Mandeln
`,
  it: `
AMORE|Il tema di tutta la giornata
CUORE|Simbolo rosso su ogni biglietto
CUPIDO|Arciere con le ali
FRECCIA|Quello che scocca l'arciere
ROSE|Una dozzina è il regalo classico
BACIO|Si dà con le labbra
ABBRACCIO|Si dà con tutte e due le braccia
APPUNTAMENTO|Un'uscita a due
CANDELA|Illumina una cena romantica
CENA|Un tavolo per due la sera
CIOCCOLATO|Dolce in una scatola a forma di cuore
TARTUFO|Pallina di cioccolato nel cacao
BIGLIETTO|Carta piegata con un messaggio
LETTERA|Messaggio chiuso in una busta
BUSTA|Custodia di carta per una lettera
POESIA|Versi per la persona amata
NASTRO|Si lega al pacchetto
MAZZO|Un fascio di fiori
CIONDOLO|Gioiello che pende dal collo
ANELLO|Si porta al dito
ROMANTICO|Candele, fiori e amore
TESORO|Nome tenero per chi ami
TENEREZZA|Dolcezza nei gesti
COPPIA|Due persone insieme
INNAMORATO|Ha il cuore che batte forte
SERENATA|Canzone sotto la finestra
BALLO|Uno lento a fine serata
PICNIC|Pranzo su una coperta nel prato
TRAMONTO|Il cielo diventa arancione
STELLE|Brillano durante una passeggiata notturna
LUNA|Illumina una passeggiata a mezzanotte
FRAGOLA|Frutto rosso nel cioccolato
CILIEGIA|Frutto rosso sulla torta
PROFUMO|Fragranza in una boccetta
PELUCHE|Orsetto morbido con un cuore
SEMPRE|Per tutta la vita
INSIEME|Fianco a fianco
PASSIONE|Amore molto intenso
SOSPIRO|Esce quando sei innamorato
REGALO|Si dà incartato
SORRISO|Ti si apre in viso
CERALACCA|Sigillo di cera su una lettera
`,
  pl: `
MIŁOŚĆ|O tym jest cały dzień
SERCE|Czerwony znak na każdej kartce
AMOR|Skrzydlaty łucznik
STRZAŁA|Wypuszcza ją ten łucznik
RÓŻE|Tuzin to klasyczny prezent
BUZIAK|Daje się go ustami
UŚCISK|Daje się go obiema rękami
RANDKA|Wyjście we dwoje
ŚWIECA|Oświetla romantyczną kolację
KOLACJA|Stolik dla dwojga wieczorem
CZEKOLADA|Słodycz w pudełku w kształcie serca
PRALINKI|Czekoladki z nadzieniem
KARTKA|Złożony papier z czułym słowem
LIST|Wiadomość w kopercie
KOPERTA|Papierowa kieszeń na list
WIERSZ|Strofy dla ukochanej osoby
WSTĄŻKA|Wiąże się nią prezent
BUKIET|Pęk kwiatów
MEDALION|Wisiorek, w którym jest zdjęcie
OBRĄCZKA|Nosi się ją na palcu po ślubie
ROMANS|Świece, kwiaty i miłość
KOCHANIE|Czułe słówko
SKARBIE|Kolejne czułe słówko
ZAKOCHANI|Tacy, którym serca biją mocniej
PARA|Dwoje razem
SERENADA|Piosenka pod oknem
TANIEC|Wolny na koniec wieczoru
PIKNIK|Posiłek na kocu w parku
ZACHÓD|Słońca: niebo robi się pomarańczowe
GWIAZDY|Świecą na nocnym spacerze
KSIĘŻYC|Świeci o północy
TRUSKAWKA|Czerwony owoc w czekoladzie
WIŚNIA|Czerwony owoc na torcie
PERFUMY|Zapach w małym flakonie
MIŚ|Pluszak z sercem
ZAWSZE|Na całe życie
RAZEM|Ramię w ramię
NAMIĘTNOŚĆ|Bardzo silne uczucie
WESTCHNIENIE|Wyrywa się zakochanym
PREZENT|Daje się go zapakowany
UŚMIECH|Pojawia się, gdy cię widzę
PIECZĘĆ|Woskowy znak na liście
`,
  nl: `
LIEFDE|Waar de hele dag om draait
HART|Rood symbool op elke kaart
CUPIDO|Gevleugelde boogschutter
PIJL|Wat die boogschutter afschiet
ROZEN|Twaalf rode zijn het klassieke cadeau
KUS|Zet je onder aan een brief
OMHELZING|Warme knuffel met beide armen
DATE|Een avondje uit met z'n tweeën
KAARS|Zorgt voor sfeer op een romantische dis
DINER|Een tafel voor twee om acht uur
CHOCOLADE|Zoet in een hartvormige doos
TRUFFEL|Ronde bonbon met cacaopoeder
VALENTIJN|De kaart, of degene die hem krijgt
KAART|Gevouwen papier met een lief bericht
BRIEF|Een boodschap in een envelop
GEDICHT|Rozen zijn rood, viooltjes zijn blauw…
LINT|Als strik om een cadeau
BOEKET|Een bos bloemen
MEDAILLON|Ketting die opengaat voor een foto
RING|Draag je aan de vierde vinger
ROMANTIEK|Kaarslicht, bloemen en liefde
SCHATJE|Lief woord voor iemand dierbaars
HONING|Zoet goud, gemaakt door bijen
LIEFJE|Koosnaampje voor je geliefde
VERLIEFD|Geheime gevoelens voor iemand
BLOZEN|Roze wangen krijgen
SERENADE|Lied onder een raam
DANS|Een langzame aan het einde van de avond
PICKNICK|Eten op een kleed in het park
AVONDROOD|De lucht kleurt oranje als de dag eindigt
STERREN|Ze twinkelen boven een avondwandeling
MAAN|Ze schijnt bij een wandeling om middernacht
KERS|Klein rood fruit op een taart
AARDBEI|Rood fruit, gedoopt in chocolade
CUPCAKE|Klein taartje met roze glazuur
PARFUM|Een geurtje in een flesje
KNUFFELBEER|Zachte beer met een hartje
EEUWIG|Zonder einde
SAMEN|Zij aan zij, als stel
PARTNER|Degene met wie je alles deelt
ENVELOP|Papieren hoesje voor een brief
ZEGEL|Wasstempel op de achterkant van een brief
`,
  sv: `
KÄRLEK|Det som hela dagen handlar om
HJÄRTA|Röd symbol på varje kort
AMOR|Bevingad skytt med pilbåge
PIL|Det som skytten avfyrar
ROSOR|Tolv röda är den klassiska gåvan
KYSS|Sista hälsningen i ett kärleksbrev
KRAM|Ett varmt tag med båda armarna
DEJT|En kväll ute för två
LJUS|Tänds på det romantiska middagsbordet
MIDDAG|Bord för två klockan åtta
CHOKLAD|Söt i en hjärtformad ask
TRYFFEL|Rund choklad rullad i kakao
VALENTIN|Den man ger kort till på alla hjärtans dag
KORT|Vikt papper med en söt hälsning
BREV|Ett meddelande i ett kuvert
DIKT|Rosor är röda, violer är blå…
BAND|Knyts till en rosett runt en present
BUKETT|En bunt blommor
MEDALJONG|Halsband som öppnas för ett foto
RING|Sitter på det fjärde fingret
ROMANTIK|Levande ljus, blommor och kärlek
ÄLSKLING|Kärt smeknamn
HONUNG|Bin gör den, och den är söt
KÄRESTA|Den du är tillsammans med och förälskad i
FÖRÄLSKELSE|Hemliga känslor för någon
RODNA|Kinder som blir rosa
SERENAD|Sång som sjungs under ett fönster
DANS|Den långsamma i slutet av kvällen
PICKNICK|Måltid på en filt i parken
SOLNEDGÅNG|Himlen blir orange när dagen tar slut
STJÄRNOR|De blinkar över kvällspromenaden
MÅNE|Den lyser över en midnattspromenad
KÖRSBÄR|Litet rött bär överst på en tårta
JORDGUBBE|Rött bär doppat i choklad
CUPCAKE|Liten tårta med rosa glasyr
PARFYM|Doft i en liten flaska
NALLE|Mjuk björn som håller ett hjärta
EVIGHET|Tid utan slut
TILLSAMMANS|Sida vid sida, som ett par
PARTNER|Den du delar allt med
KUVERT|Pappersficka för ett brev
SIGILL|Vaxstämpel på baksidan av ett brev
`,
  ja: `
アイ|この日のすべてがこれ
ハート|どのカードにも描かれている赤いマーク
キューピッド|弓矢を持った羽のある天使
ユミヤ|キューピッドが放つもの
バラ|赤い12本が定番の贈り物
キス|手紙の最後に添える印
ハグ|両腕であたたかく包むこと
デート|ふたりで出かける夜
ロウソク|ロマンチックなディナーを灯すもの
ディナー|8時に予約した、ふたりのテーブル
チョコレート|ハート形の箱に入った甘いもの
トリュフ|ココアをまぶした丸いチョコ
バレンタイン|2月14日の記念日
カード|甘いメッセージを書いた二つ折りの紙
テガミ|封筒に入れて送るメッセージ
ポエム|気持ちを言葉につづった短い作品
リボン|プレゼントに結ぶもの
ハナタバ|花をひとつにまとめたもの
ロケット|写真を入れられる、開くペンダント
ユビワ|薬指にはめるもの
ロマンス|ろうそくの灯りと花と愛
ダーリン|大切な人への甘い呼び名
ハニー|甘い呼び名。ミツバチが作るものでもある
スイートハート|甘い呼び名。メッセージ入りのキャンディでもある
カタオモイ|あの人へのひそかな気持ち
ホホ|照れるとピンクに染まる顔の部分
セレナーデ|窓の下で歌う愛の歌
ダンス|夜の終わりのスローなひととき
ピクニック|公園でシートを広げて食べる食事
ユウヤケ|一日の終わりに空がオレンジに染まる
ホシゾラ|夜の散歩道で頭上にきらめく
ツキ|真夜中の散歩を照らすもの
サクランボ|ケーキの上にのった小さな赤い果物
イチゴ|チョコをかけた赤い果物
カップケーキ|ピンクのクリームをのせた小さなケーキ
コウスイ|小さなびんに入った香り
ヌイグルミ|ハートを抱いたふわふわの贈り物
エイエン|いつまでも続くこと
イッショ|ふたり並んで
パートナー|なんでも分かち合う相手
フウトウ|手紙を入れる紙のポケット
フウロウ|手紙の裏に押す蝋の印
トモダチ|いっしょに遊ぶ仲のよい人
シンユウ|心を許し合える一番の仲間
コイビト|好き同士で付き合っている相手
オクリモノ|誕生日などに人へ渡す品
アリガトウ|感謝を伝えるときの言葉
エガオ|うれしいときに浮かぶ顔つき
ナカヨシ|けんかせず親しくしていること
シアワセ|心が満たされたうれしい状態
ヤクソク|指切りをして誓い合うこと
ホホエム|声を出さずにやさしく笑う
ダイスキ|心から気に入っていること
アイジョウ|相手を大切に思う深い気持ち
ユウジョウ|仲間同士に通う温かい気持ち
オデカケ|家を出て遊びに行くこと
アクシュ|右手を出して互いに握るあいさつ
ダキシメル|うれしくて両腕でぎゅっと包み込む
ココロ|気持ちや思いが宿るところ
キモチ|うれしい悲しいなどの心の状態
オモイデ|過ぎた日の大切な記憶
タカラモノ|とても大事にしている品物
ヒミツ|二人だけで守る内緒ごと
ナイショ|人に言わずにおく話
ナカナオリ|けんかのあとに許し合うこと
ゴメンネ|あやまるときのやさしい言葉
ユウキ|こわくても一歩ふみ出す力
コクハク|好きだと気持ちを打ち明ける
ハツコイ|はじめて人を好きになること
ドキドキ|胸が高鳴る様子
ワクワク|楽しみで心がはずむ様子
ニッコリ|うれしそうに笑う様子
サクラ|春に咲くピンクの花
ヒマワリ|夏に大きく咲く黄色い花
コスモス|秋風にゆれる細い花
オツキミ|秋の夜、ススキとだんごを飾る行事
ハナビ|夏の夜空にドーンと広がる光
カンランシャ|遊園地で大きくゆっくり回る乗り物
ユウエンチ|ジェットコースターなどがある場所
スイゾクカン|魚やペンギンに会える施設
ドウブツエン|ぞうやきりんに会える場所
エイガカン|大きなスクリーンで作品を見る場所
コウエン|ブランコや砂場のある遊び場
オベントウ|ピクニックに持っていく食事
サンポ|のんびりと歩いて楽しむこと
オシャベリ|楽しくたくさん話すこと
ワライゴエ|うれしくて思わずこぼれる音
オカシ|甘くておやつに食べるもの
アマイ|砂糖のような味がする
フタリ|一人と一人をあわせた数
ホンメイ|一番好きな人に贈るチョコの種類
テヅクリ|お店で買わず自分の力でこしらえる
キッテ|手紙に貼る小さな紙
カワイイ|愛らしくて守りたくなる様子
ステキ|とても素晴らしいと感じる様子
ヤサシイ|思いやりがあって穏やか
ウレシイ|喜ばしく思う気持ち
タノシイ|心がうきうきする
ナツカシイ|昔を思い出して慕わしい
アタタカイ|冷たくなくほっとする温度
イトシイ|大事に守りたいほど愛らしい
コイシイ|会えなくてたまらなく思う
サビシイ|ひとりぼっちで心細い
アイタイ|遠くの人に再び対面したい
オモウ|心の中で考える
ネガウ|こうなってほしいと望む
イノル|神様にそっと手を合わせる
ホホエミ|やさしい笑顔
ナミダ|悲しいときやうれしいときに目に出る水
オモイヤリ|相手の立場を考えるやさしい心
シンライ|相手を信じて頼ること
シンジル|疑わず本当だと思う
タスケル|困っている人に力をかす
ハゲマス|元気が出るよう声をかける
デアイ|初めて人と顔を合わせること
サイカイ|離れていた人とふたたび顔を合わせる
メグリアウ|偶然にばったり出会う
コイブミ|好きな人に思いを書いた文
キョウダイ|兄と弟や姉と妹
カゾク|家で一緒に暮らす身内
オカアサン|母を呼ぶ言葉
オトウサン|父を呼ぶ言葉
オジイサン|祖父をやさしく呼ぶ言い方
オバアサン|祖母をやさしく呼ぶ言い方
イモウト|年下の女のきょうだい
オニイサン|年上の男のきょうだい
オネエサン|年上の女のきょうだい
オトウト|年下の男のきょうだい
オニギリ|ごはんを三角に握った食べ物
ハチミツ|ミツバチがつくる甘い食べ物
サトウ|コーヒーに入れる白い甘味
オカシヅクリ|クッキーなどを台所で焼くこと
オヤツ|午後に食べる軽い食べ物
ホッペタ|笑うと丸くふくらむ顔の部分
ホウセキ|ダイヤモンドなどの光る石
ソヨカゼ|木の葉をゆらすほどの弱い空気の流れ
ハルカゼ|桜の便りと一緒に届く暖かな空気の流れ
コモレビ|木々の葉の間からさす光
ユキダルマ|冬、丸い玉を二つ重ねて作る白い人形
コタツ|冬に足をあたためる暖房
ダンゴ|三色が串に刺さる和菓子
タイヤキ|魚の形をした甘いおやつ
ドラヤキ|あんこをはさんだ丸い和菓子
ヨウカン|小豆で作る四角い和菓子
オリガミ|色とりどりの正方形で鶴をつくる遊び
オリヅル|千羽つなげて願いをこめる紙の鳥
ズット|いつまでも続く様子
キット|必ずそうなると思う気持ち
ダイジ|とても価値があること
タイセツ|かけがえなく思うこと
エラブ|たくさんの中から一つ取る
オクル|品物を相手に届ける
ワタス|手から手へうつす
モラウ|人から受け取る
ヨロコブ|うれしく思って笑顔になる
アソブ|友達と楽しく時を過ごす
ハナス|言葉で伝える
ワラウ|おかしくて口を開け声を出す
ウタウ|メロディーにのせて口ずさむ
オドル|音楽に合わせて体を動かす
シャシン|カメラで写した思い出の一枚
カガミ|自分の姿をうつす道具
オシャレ|身なりを整えて飾ること
カオリ|花などから漂ういいにおい
キラキラ|星のように光る様子
フワフワ|軽くやわらかい様子
ニコニコ|うれしそうに笑っている様子
ポカポカ|春の日のようにあたたかい様子
ウキウキ|楽しくて気分が弾む様子
ルンルン|歌いだしたいほどご機嫌な様子
アイコトバ|仲間同士で確かめ合う秘密の合図
フタリキリ|ほかに誰もいない状態
`,
  ko: `
사랑|이날이 바로 이것을 위한 날
하트|카드마다 그려진 빨간 모양
큐피드|활을 든 날개 달린 궁수
화살|그 궁수가 쏘는 것
장미|빨간 꽃 열두 송이는 고전적인 선물
뽀뽀|편지 끝에 보내는 쪽
포옹|두 팔로 꼭 안아 주기
데이트|둘만의 저녁 외출
촛불|로맨틱한 저녁 식탁을 밝히는 불
저녁|여덟 시에 둘을 위한 식사
초콜릿|하트 모양 상자 속 달콤한 것
트러플|코코아 가루를 묻힌 동그란 초콜릿
밸런타인|이날의 카드, 또는 그 카드를 받는 사람
카드|다정한 말을 적은 접은 종이
편지|봉투에 넣어 보내는 글
연애시|장미는 빨갛고 제비꽃은 파랗고…
리본|선물에 나비 모양으로 묶는 것
꽃다발|꽃 한 묶음
목걸이|목에 거는 장신구
반지|넷째 손가락에 끼는 것
로맨스|촛불, 꽃, 그리고 사랑
자기야|사랑하는 사람을 부르는 말
꿀|벌이 만드는 달콤한 것
연인|서로 사랑하는 두 사람
짝사랑|혼자 몰래 좋아하는 마음
설렘|두근두근하는 마음
세레나데|창문 아래서 부르는 노래
슬로댄스|밤의 끝에 추는 느린 춤
피크닉|공원 돗자리 위의 식사
노을|해 질 녘 붉게 물든 하늘
별빛|밤 산책 위로 반짝이는 빛
보름달|한밤 산책을 비추는 둥근 달
체리|케이크 위 작은 빨간 열매
딸기|초콜릿에 찍어 먹는 빨간 과일
컵케이크|분홍 크림을 올린 작은 케이크
향수|작은 병에 담긴 향기
곰인형|하트를 안은 푹신한 곰
영원히|언제까지나
함께|나란히, 둘이서
단짝|모든 걸 함께 나누는 사람
봉투|편지를 넣는 종이 주머니
도장|편지 뒤에 찍는 표시
`,
};
