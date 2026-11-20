import type { Locale } from "@/lib/i18n";

/**
 * Christmas crossword words (the Christmas Crossword page): one "WORD|clue" per line, written the way the grid
 * shows them (same letters as the language's crossword keyboard; 3–11 letters). Filtered like the main bank.
 */
export const xmasBank: Record<Locale, string> = {
  en: `
SANTA|Jolly man in a red suit
SLEIGH|Santa's ride across the sky
REINDEER|It pulls the sleigh
RUDOLPH|Reindeer with a shiny red nose
ELF|Santa's little helper
STOCKING|Hung by the chimney with care
CHIMNEY|Santa's way into the house
TINSEL|Shiny strands on the tree
ORNAMENT|Bauble hung on a branch
WREATH|Evergreen ring on the door
HOLLY|Spiky leaves with red berries
MISTLETOE|Kiss under it
CAROL|Song sung at the door
ANGEL|Winged figure on the treetop
STAR|It guided the wise men
MANGER|Bed in a stable
STABLE|Where the baby was born
GIFT|Present under the tree
RIBBON|Tied in a bow on a present
COOKIES|Left out for Santa with milk
EGGNOG|Creamy holiday drink
GINGERBREAD|Spicy cookie shaped like a man
CANDYCANE|Striped peppermint hook
SNOWMAN|He has a carrot nose
SNOWFLAKE|No two are alike
FROSTY|Snowman of song
DECEMBER|The month of Christmas
EVE|Night before the big day
NOEL|French word in many carols
JINGLE|___ Bells
BELLS|They jingle all the way
GRINCH|He stole Christmas
SCROOGE|Bah, humbug!
NUTCRACKER|Ballet with a sugar plum fairy
TURKEY|Roast at the Christmas dinner
PUDDING|Christmas dessert set alight
FIREPLACE|Cozy spot for stockings
SLED|Ride it down a snowy hill
MITTENS|Warm gloves without fingers
SCARF|Wrap it round your neck
NORTHPOLE|Santa's home
WORKSHOP|Where the elves make toys
TOYS|What the elves make
PRESENT|Wrapped surprise
FROST|Ice on the window
WINTER|Season of Christmas
LIGHTS|Twinkling strings on the house
GARLAND|Evergreen rope for the stairs
`,
  es: `
NAVIDAD|Fiesta del 25 de diciembre
RENO|Tira del trineo
TRINEO|Vehículo de Papá Noel
DUENDE|Ayudante de Papá Noel
ESTRELLA|Va en lo alto del árbol
ANGEL|Figura con alas y aureola
BELEN|Pesebre con figuritas
PESEBRE|Cuna del niño en el portal
REGALO|Se abre en Navidad
REYES|Llegan el 6 de enero
CAMELLO|Lo montan los Reyes Magos
ORO|Regalo de Melchor
MIRRA|Regalo de Baltasar
INCIENSO|Regalo de Gaspar
VILLANCICO|Canción de Navidad
TURRON|Dulce de almendra y miel
POLVORON|Dulce que se deshace en la boca
MAZAPAN|Dulce de almendra y azúcar
ROSCON|Bollo del Día de Reyes
UVAS|Doce en Nochevieja
NOCHEBUENA|Noche del 24 de diciembre
NOCHEVIEJA|Noche del 31 de diciembre
CHIMENEA|Por aquí baja Papá Noel
CALCETIN|Se cuelga para los regalos
GUIRNALDA|Adorno largo para el árbol
BOLA|Adorno redondo del árbol
CAMPANA|Suena en Navidad
NIEVE|Copos blancos del invierno
MUÑECO|___ de nieve
BUFANDA|Se pone al cuello en invierno
DICIEMBRE|Mes de la Navidad
INVIERNO|Estación de la Navidad
VELA|Da luz y se derrite
LAZO|Adorno del paquete
PASTOR|Cuida las ovejas en el belén
ZAMBOMBA|Instrumento de los villancicos
PANDERETA|Se toca en los villancicos
CORONA|Adorno redondo para la puerta
ACEBO|Planta de hojas con pinchos
MUERDAGO|Te besan debajo
POSADA|Fiesta mexicana antes de Navidad
PIÑATA|Se rompe a palos en las posadas
PONCHE|Bebida caliente de frutas
CENA|Comida de Nochebuena
LOTERIA|El Gordo de diciembre
`,
  pt: `
NATAL|Festa de 25 de dezembro
RENA|Puxa o trenó
TRENO|Veículo do Papai Noel
DUENDE|Ajudante do Papai Noel
ESTRELA|Fica no topo da árvore
ANJO|Figura com asas
PRESEPIO|Cena do nascimento com figuras
MANJEDOURA|Berço do menino na estrebaria
PRESENTE|Abre-se no Natal
REIS|Os três ___ Magos
OURO|Presente de Melchior
MIRRA|Presente de Baltasar
INCENSO|Presente de Gaspar
PANETONE|Pão doce com frutas
RABANADA|Pão frito com açúcar e canela
PERU|Ave assada na ceia
CEIA|Jantar da véspera de Natal
CHESTER|Ave da ceia brasileira
LENTILHA|Traz sorte no Ano-Novo
UVAS|Doze na virada do ano
CHAMINE|Papai Noel desce por ela
MEIA|Pendura-se para os presentes
GUIRLANDA|Enfeite redondo da porta
BOLA|Enfeite redondo da árvore
SINO|Toca no Natal
NEVE|Flocos brancos
BONECO|___ de neve
CACHECOL|Vai no pescoço no frio
DEZEMBRO|Mês do Natal
VELA|Dá luz e derrete
LACO|Enfeite do pacote
PASTOR|Cuida das ovelhas no presépio
CANTATA|Apresentação de canções natalinas
AZEVINHO|Planta de folhas com espinhos
VISCO|Beija-se embaixo dele
PISCA|___-pisca na árvore
LUZES|Brilham na árvore e na casa
ARVORE|Enfeita-se com bolas
CARTINHA|Pedido escrito ao Papai Noel
FAROFA|Acompanha o peru
CASTANHA|Assada no fim do ano
NOITE|___ Feliz, canção de Natal
ADVENTO|Quatro semanas antes do Natal
FESTA|Comemoração com a família
AMIGO|___ secreto ou oculto
`,
  tr: `
YILBAŞI|31 Aralık gecesi
NOEL|25 Aralık bayramı
KIZAK|Noel Baba'nın aracı
REN|___ geyiği kızağı çeker
GEYİK|Kızağı çeken hayvan
HEDİYE|Ağacın altında bekler
ÇAM|Süslenen ağaç
YILDIZ|Ağacın tepesinde
MELEK|Kanatlı süs
KAR|Beyaz kış örtüsü
KARDANADAM|Burnu havuçtan
ATKI|Boyna sarılır
ELDİVEN|Elleri ısıtır
BERE|Başa giyilir
ARALIK|Yılın son ayı
KIŞ|Soğuk mevsim
MUM|Işık verir, erir
ÇAN|Dan dan çalar
SÜS|Ağaca asılır
TOP|Yuvarlak ağaç süsü
IŞIK|Ağaçta yanıp söner
KURDELE|Paketin fiyongu
PAKET|Hediyenin kutusu
HİNDİ|Yılbaşı sofrasının kuşu
KESTANE|Kışın közde pişer
SALEP|Tarçınlı sıcak kış içeceği
PİYANGO|Yılbaşı büyük ikramiyesi
KUTLAMA|Yeni yıl ___sı
DİLEK|Gece yarısı tutulur
TAKVİM|Yeni yılda yenilenir
GECEYARISI|Yeni yılın başladığı an
HAVAİFİŞEK|Gökyüzünde patlar
ŞÖMİNE|Odayı ısıtan ocak
ÇORAP|Hediye için asılır
KARTOPU|Kardan top savaşı
BUZ|Donmuş su
TATİL|Okulsuz günler
SOFRA|Aile etrafında toplanır
MANDALİNA|Kışın turuncu meyvesi
NAR|Yılbaşında bereket getirsin diye kırılır
OCAK|Yılın ilk ayı
ŞARKI|Hep birlikte söylenir
ÇİKOLATA|Sıcak içilir
KARTANESİ|Altı köşeli beyaz yıldız
`,
  fr: `
NOEL|Fête du 25 décembre
RENNE|Il tire le traîneau
TRAINEAU|Véhicule du père Noël
LUTIN|Aide du père Noël
ETOILE|Au sommet du sapin
ANGE|Personnage avec des ailes
CRECHE|Scène de la Nativité
SANTON|Petite figurine de crèche
SAPIN|On le décore de boules
CADEAU|Ouvert le matin du 25
ROIS|Les ___ mages
BUCHE|Gâteau roulé de Noël
DINDE|Rôtie au réveillon
MARRON|Glacé ou chaud en hiver
HUITRE|Coquillage du réveillon
FOIEGRAS|Entrée chic des fêtes
REVEILLON|Grand repas du 24 au soir
CHEMINEE|Le père Noël passe par là
CHAUSSETTE|Pendue pour les cadeaux
GUIRLANDE|Long décor brillant
BOULE|Décor rond du sapin
CLOCHE|Elle sonne à Noël
NEIGE|Flocons blancs
BONHOMME|___ de neige
ECHARPE|Autour du cou en hiver
DECEMBRE|Mois de Noël
HIVER|Saison de Noël
BOUGIE|Elle éclaire et fond
RUBAN|Noué sur le paquet
BERGER|Il garde les moutons de la crèche
CHANT|___ de Noël
HOUX|Feuilles piquantes et baies rouges
GUI|On s'embrasse dessous
COURONNE|Décor rond de la porte
AVENT|Calendrier de l'___
PAPILLOTE|Chocolat emballé avec une blague
CLEMENTINE|Petit agrume de l'hiver
PAINDEPICES|Gâteau aux épices
VIN|___ chaud du marché
MARCHE|___ de Noël en Alsace
LUMIERES|Elles brillent dans la rue
JOUET|Fabriqué par les lutins
LETTRE|On l'écrit au père Noël
MINUIT|Messe de ___
`,
  de: `
WEIHNACHTEN|Fest am 25. Dezember
RENTIER|Es zieht den Schlitten
SCHLITTEN|Fährt über den Schnee
WICHTEL|Kleiner Helfer
STERN|Steht oben auf dem Baum
ENGEL|Figur mit Flügeln
KRIPPE|Stall mit Figuren
CHRISTKIND|Bringt im Süden die Geschenke
TANNE|Wird geschmückt
GESCHENK|Liegt unter dem Baum
KÖNIGE|Die Heiligen Drei ___
STOLLEN|Gebäck mit Puderzucker
LEBKUCHEN|Würziges Gebäck aus Nürnberg
PLÄTZCHEN|Werden im Advent gebacken
GANS|Braten am Feiertag
KARPFEN|Fisch an Heiligabend
GLÜHWEIN|Heißes Getränk vom Markt
KAMIN|Hier kommt der Weihnachtsmann
STIEFEL|Wird zum Nikolaus geputzt
NIKOLAUS|Kommt am 6. Dezember
LAMETTA|Glitzert am Baum
KUGEL|Runder Baumschmuck
GLOCKE|Macht bim bam
SCHNEE|Weiß und kalt
SCHNEEMANN|Hat eine Karottennase
SCHAL|Kommt um den Hals
DEZEMBER|Der Monat
WINTER|Die Jahreszeit
KERZE|Gibt Licht und schmilzt
SCHLEIFE|Kommt auf das Paket
HIRTE|Hütet die Schafe an der Krippe
LIED|Wird unterm Baum gesungen
MISTEL|Darunter wird geküsst
KRANZ|Hat im Advent vier Kerzen
ADVENT|Die Wochen davor
MARZIPAN|Süßes aus Mandeln
NUSSKNACKER|Holzfigur mit großem Mund
MARKT|Weihnachts___ mit Buden
HEILIGABEND|Der 24. Dezember
BESCHERUNG|Wenn die Geschenke kommen
SPEKULATIUS|Gewürzkeks mit Bildern
ZIMT|Gewürz für Sterne
`,
  it: `
NATALE|Festa del 25 dicembre
RENNA|Tira la slitta
SLITTA|Il mezzo di Babbo Natale
ELFO|Aiutante di Babbo Natale
STELLA|In cima all'albero
ANGELO|Figura con le ali
PRESEPE|Grotta con le statuine
PASTORE|Custodisce le pecore nel presepe
ALBERO|Si addobba con le palline
REGALO|Si scarta sotto l'albero
MAGI|I Re ___
BEFANA|Arriva il 6 gennaio sulla scopa
PANETTONE|Dolce milanese con l'uvetta
PANDORO|Dolce di Verona a stella
TORRONE|Dolce di miele e mandorle
DATTERI|Frutti secchi del cenone
LENTICCHIE|Portano soldi a Capodanno
CAPPONE|Lesso del pranzo di Natale
TORTELLINI|In brodo il 25
TOMBOLA|Cartelle e numeri dopo cena
CAMINO|Babbo Natale scende da qui
CALZA|Arriva con la Befana
GHIRLANDA|Si appende alla porta
PALLINA|Decorazione tonda
CAMPANA|Fa din don
NEVE|Bianca e fredda
PUPAZZO|___ di neve
SCIARPA|Va al collo d'inverno
DICEMBRE|Il mese
INVERNO|La stagione
CANDELA|Fa luce e si scioglie
FIOCCO|Sul pacchetto
ZAMPOGNA|Lo strumento degli zampognari
VISCHIO|Ci si bacia sotto
AGRIFOGLIO|Foglie pungenti e bacche rosse
AVVENTO|Le settimane prima
VIGILIA|Il 24 dicembre
CAPODANNO|Il primo gennaio
MERCATINO|Bancarelle e luci in piazza
CARBONE|Lo porta la Befana ai cattivi
CENONE|Grande cena della Vigilia
BRINDISI|Si fa con lo spumante
LETTERINA|Si scrive a Babbo Natale
STRUFFOLI|Palline di pasta fritta col miele
`,
  pl: `
WIGILIA|Wieczór 24 grudnia
RENIFER|Ciągnie sanie
SANIE|Pojazd Mikołaja
ELF|Pomocnik Mikołaja
GWIAZDKA|Pierwsza na niebie
ANIOŁ|Ma skrzydła
SZOPKA|Stajenka z figurkami
CHOINKA|Ubiera się ją w bombki
PREZENT|Leży pod choinką
MIKOŁAJ|Przynosi prezenty
OPŁATEK|Łamie się nim przy stole
KARP|Ryba na Wigilię
BARSZCZ|Czerwona zupa z uszkami
USZKA|Pływają w barszczu
PIEROGI|Z kapustą i grzybami
KUTIA|Pszenica z makiem i miodem
MAKOWIEC|Ciasto z makiem
PIERNIK|Ciasto z przyprawami
KOMPOT|___ z suszu
KOLĘDA|Śpiewa się ją przy choince
PASTERKA|Msza o północy
KOMIN|Tędy wchodzi Mikołaj
BOMBKA|Wisi na choince
ŁAŃCUCH|Długa ozdoba choinki
DZWONEK|Dzyń, dzyń
ŚNIEG|Biały i zimny
BAŁWAN|Ma nos z marchewki
SZALIK|Na szyję w zimie
GRUDZIEŃ|Ten miesiąc
ZIMA|Pora roku
ŚWIECA|Daje światło
KOKARDA|Na prezencie
PASTERZ|Pilnuje owiec w szopce
JEMIOŁA|Całuje się pod nią
ADWENT|Czas przed świętami
SYLWESTER|31 grudnia
GWIAZDOR|Przynosi prezenty w Wielkopolsce
KOLĘDNICY|Chodzą z gwiazdą
SIANKO|Kładzie się pod obrus
GOŚĆ|Dla niego jest dodatkowe nakrycie
PIERNICZKI|Małe ciasteczka z lukrem
SANKI|Zjeżdża się na nich z górki
KULIG|Przejażdżka saniami
LIST|Pisze się go do Mikołaja
`,
  nl: `
KERSTMAN|Vrolijke man in een rood pak
ARRENSLEE|Het voertuig van de kerstman door de lucht
RENDIER|Dat trekt de slee
RUDOLF|Rendier met een glanzende rode neus
ELF|Hulpje van de kerstman
KERSTSOK|Hangt bij de haard te wachten op cadeautjes
SCHOORSTEEN|Zo komt de kerstman het huis in
LAMETTA|Glimmende slierten in de boom
KERSTBAL|Bal die aan een tak hangt
KRANS|Groene ring aan de deur
HULST|Stekelige bladeren met rode besjes
MARETAK|Zoen eronder
KERSTLIED|Lied dat je aan de deur zingt
ENGEL|Gevleugelde figuur bovenin de boom
STER|Die wees de wijzen de weg
KRIB|Bedje in een stal
STAL|Waar het kindje werd geboren
CADEAU|Pakket onder de boom
LINT|Wordt als strik om een cadeau gebonden
KOEKJES|Met melk neergezet voor de kerstman
ADVOCAAT|Romige feestdrank
PEPERKOEK|Kruidige koek, soms in de vorm van een mannetje
ZUURSTOK|Gestreepte pepermuntstok met een haakje
SNEEUWPOP|Hij heeft een wortel als neus
SNEEUWVLOK|Er zijn er geen twee hetzelfde
FROSTY|Sneeuwman uit het lied
DECEMBER|De maand van Kerstmis
AVOND|De avond voor de grote dag
NOEL|Frans woord in veel kerstliederen
JINGLE|___ Bells
BELLEN|Ze rinkelen de hele weg
GRINCH|Hij stal Kerstmis
SCROOGE|Bah, humbug!
NOTENKRAKER|Ballet met een suikerfee
KALKOEN|Gebraden op het kerstdiner
PUDDING|Kerstdessert dat in brand wordt gestoken
HAARD|Gezellige plek voor de kerstsokken
SLEE|Glij ermee van een besneeuwde heuvel af
WANTEN|Warme handschoenen zonder vingers
SJAAL|Sla hem om je nek
NOORDPOOL|Thuis van de kerstman
WERKPLAATS|Waar de elfjes speelgoed maken
SPEELGOED|Wat de elfjes maken
PAKJE|Ingepakte verrassing
VORST|IJs op het raam
WINTER|Seizoen van Kerstmis
LICHTJES|Twinkelende slingers aan het huis
SLINGER|Feestelijke versiering langs de trap
`,
  sv: `
TOMTEN|Glad gubbe i röd luva
SLÄDE|Tomtens åk över himlen
REN|Den drar släden
RUDOLF|Renen med den glänsande röda nosen
NISSE|Tomtens lilla hjälpreda
STRUMPA|Hängs vid skorstenen med omsorg
SKORSTEN|Tomtens väg in i huset
GLITTER|Blänkande trådar på granen
PRYDNAD|Hängs på en gren
KRANS|Grön ring på dörren
TAGGPALM|Taggiga blad med röda bär
MISTEL|Kyss under den
JULSÅNG|Sång som sjungs i juletid
ÄNGEL|Bevingad gestalt i granens topp
STJÄRNA|Den ledde de vise männen
KRUBBA|Säng i ett stall
STALL|Där barnet föddes
JULKLAPP|Present under granen
BAND|Knyts i en rosett runt paketet
GRÖT|Ställs ut åt tomten på julafton
GLÖGG|Varm kryddig dryck med russin och mandel
PEPPARKAKA|Kryddig kaka formad som en gubbe
GODISSTAV|Randigt pepparmintsgodis som en krycka
SNÖGUBBE|Han har morot till näsa
SNÖFLINGA|Ingen är den andra lik
LUCIA|Hon bär ljus i håret den 13 december
DECEMBER|Julens månad
JULAFTON|Dagen före juldagen
NOEL|Franskt ord i många julsånger
KLINGA|___, mina klockor
BJÄLLRA|De pinglar på släden
GRINCH|Han stal julen
SCROOGE|Bah, humbug!
NÖTKNÄPPAREN|Balett med sockerplommonfén
KALKON|Steks till julmiddagen
RISALAMANDE|Efterrätt med en hel mandel gömd i
BRASA|Mysig plats med sprakande ved
PULKA|Åk den nerför en snöig backe
VANTAR|Varma handskar utan fingrar
HALSDUK|Linda den runt halsen
NORDPOLEN|Tomtens hem
VERKSTAD|Där tomtenissarna gör leksaker
LEKSAKER|Det som tomtenissarna gör
PAKET|Inslagen överraskning
RIMFROST|Is på fönstret
VINTER|Julens årstid
LJUSSLINGA|Blinkande slinga på huset
GIRLANG|Grönt snöre för trappan
`,
  ja: `
サンタ|赤い服を着た陽気なおじいさん
ソリ|サンタが空を駆ける乗りもの
トナカイ|そりを引く動物
ルドルフ|ピカピカの赤い鼻のトナカイ
エルフ|サンタの小さなお手伝いさん
クツシタ|プレゼントを入れてつるしておくもの
エントツ|サンタが家に入る道
モール|ツリーに飾るキラキラの飾りひも
オーナメント|ツリーの枝に飾る玉
リース|玄関にかける常緑樹の輪
ヒイラギ|とげとげの葉と赤い実
ヤドリギ|この下でキスをする
キャロル|玄関先で歌うクリスマスソング
テンシ|ツリーのてっぺんに飾る羽のある姿
ホシ|三人の博士を導いたもの
カイバオケ|馬小屋で赤ちゃんが寝かされたベッド
ウマゴヤ|赤ちゃんが生まれた場所
ギフト|ツリーの下に置かれるうれしい包み
リボン|プレゼントに結ぶもの
クッキー|ミルクといっしょにサンタに置いておくもの
エッグノッグ|クリーミーなホリデードリンク
ジンジャーブレッド|人の形をしたスパイシーなクッキー
キャンディケイン|しま模様のペパーミントの杖
ユキダルマ|にんじんの鼻をつけたもの
ケッショウ|雪のひとつぶ。同じ形はふたつとない
フロスティ|歌になった雪だるま
ジュウニガツ|クリスマスがある月
イブ|本番の前の夜
ノエル|たくさんのキャロルに出てくるフランス語
ジングル|___ベル
スズ|シャンシャンと鳴るもの
グリンチ|クリスマスを盗もうとした
スクルージ|ふん、くだらん！が口ぐせの男
クルミワリ|金平糖の精が出てくるバレエに登場する人形
チキン|クリスマスの食卓の定番ローストチキン
プディング|火をつけて出すクリスマスのデザート
ダンロ|ストッキングをかけるあたたかい場所
ユキゾリ|雪の坂をすべる乗りもの
ミトン|指が分かれていないあったかい手袋
マフラー|首に巻くもの
ホッキョク|サンタが住む寒い場所
コウボウ|エルフがおもちゃを作る場所
オモチャ|エルフが作るもの
プレゼント|包みに入ったサプライズ
シモ|窓につく氷
フユ|クリスマスの季節
デンショク|家を飾るきらめく明かり
ガーランド|階段にかける常緑の飾りひも
オクリモノ|誕生日やクリスマスに大切な人へ渡す品
フユヤスミ|学校に行かず、年末から年始まで家で過ごす期間
ホシゾラ|冬の澄んだ夜に無数の光が瞬く大空
モミノキ|飾りを付けるツリーになる常緑の木
ロウソク|火をともして明かりにする、ケーキにも立てる
オショウガツ|新しい年を祝う、一年で最初の行事
オセチ|重箱に詰める正月の祝い料理
オモチ|正月に食べる、ついてつくる白い食べ物
カガミモチ|正月に飾る、みかんをのせた二段重ねの丸い供え物
オオミソカ|一年の最後の日
ガンジツ|一月一日のこと
オトシダマ|お正月に子どもがもらうお祝いのお金
ハツモウデ|新年に最初に神社やお寺で手を合わせること
カドマツ|正月に玄関前へ立てる竹を使った飾り
シメナワ|神様の場所を示す、わらをよった太い綱
ネンガジョウ|新年のあいさつを書いて送るはがき
タコアゲ|お正月に風を受けて空高く飛ばす糸付きの遊び
カルタ|読み札に合う絵札を取り合う正月の遊び
スゴロク|さいころを振ってこまを進める正月遊び
コタツ|足を入れて温まる、布団付きの暖房家具
ミカン|冬にこたつで食べる橙色の果物
ユタンポ|お湯を入れて布団に入れる暖かい道具
テブクロ|寒い日に指を包んで冷えを防ぐ冬の品
エリマキ|首に巻いて寒さを防ぐ布
フトン|寝るとき体にかける、ふかふかの寝具
ダンボウ|寒い部屋を温めること
カゼヒキ|冬に多い、せきや鼻水が出る状態
フユゲシキ|雪や枯れ木が広がる寒い季節ならではの眺め
ユキアソビ|冬の朝、庭や公園で白い世界を満喫する遊び
ツララ|軒先から下がる、細長い氷
コオリ|水が冷えて固まったもの
シモバシラ|冬の朝、土を持ち上げて立つ細い氷の針
コガラシ|冬の初めに吹く冷たく強い風
フブキ|強い風で白いものが横殴りに舞う荒れた天気
サムイ|冬の朝、体がぶるっと震える気温の感じ
ツメタイ|氷や冬の水に触れたときの感じ
アタタカイ|ストーブや日だまりで感じる心地よさ
マッシロ|雪景色の色を表す言葉
フクロウ|夜に鳴く、丸い目の鳥
シロクマ|北の氷原で暮らす大きな動物
アザラシ|氷の上でごろんと寝る丸い海の動物
ウサギ|長い耳でぴょんと跳ねる動物
キツネ|ふさふさの尾を持つ、昔話に出る動物
タヌキ|昔話で化けるといわれる丸い体の動物
コトリ|小さな鳥のこと
スズメ|冬、ふくらんで庭にくる茶色の小鳥
ハクチョウ|冬に北から渡ってくる首の長い大きな水鳥
イロリ|昔の家の床に切られた、火をたく四角い場所
タキビ|落ち葉を集めて庭先で燃やす、暖かな炎
ヤキイモ|熱々を割って食べる、さつまいものおやつ
ナベリョウリ|みんなで囲んで煮ながら食べる冬の食事
オデン|大根や卵を煮込んだ冬の屋台の味
ダイコン|おでんや鍋に入れる、白くて長い根菜
ハクサイ|鍋に欠かせない、丸く葉が重なる冬野菜
ホウレンソウ|冬に甘みが増す、緑の葉野菜
ユズユ|黄色い果実を浮かべる冬至のお風呂
カボチャ|冬至に食べる、黄色くて甘い野菜
トウジ|一年で昼がいちばん短い日
トシコシソバ|大みそかに食べる細長い食べ物
ジョヤノカネ|大みそかの夜、寺で百八回つく音
キョウカイ|十字架のある、結婚式やお祈りの建物
カザリ|ツリーやお正月の玄関を美しくするもの
ツツミガミ|贈り物の箱をくるむ色とりどりの紙
テガミ|願いを書いて送る、紙の便り
ネガイゴト|短冊や手紙に書く、叶えたい思い
カマクラ|雪を固めて作る小さな家
ユキグニ|冬に白い景色に包まれる北の地方
スベル|氷の上でつるっと動く
アソブ|友だちと楽しく過ごす
カジカム|寒さで指先が動かしにくくなる
フルエル|寒くて体がぶるぶるする
コゴエル|寒さで体が冷えきる
アタタマル|お風呂に入ってぽかぽかになる
ツモル|雪が次々降って高くなる
トケル|春が来て氷が水に変わる
コオル|冷たい朝、池の水が固くなる
イワウ|おめでたいことを喜び合う
オクル|プレゼントや手紙を相手へ届ける
カザル|ツリーや部屋をきれいに整える
ムカエル|新しい年や家族を待って出会う
ツクル|粘土や料理などを形にする
タベル|おせちやごちそうを口に運ぶ
ウタウ|声に合わせて旋律を口にする
オドル|音楽に合わせて体を動かす
ワラウ|おもしろくて顔がほころぶ
ゴチソウ|パーティーや正月に並ぶ豪華な料理
オカシ|甘くて子どもが好きな食べ物
タマゴ|ケーキやおでんに使う、殻のある食材
イチゴ|ケーキの上に乗る赤い果物
クロマメ|おせちにある、艶やかで甘く煮た豆
カマボコ|おせちに並ぶ、紅白の魚の練り物
コンブ|出汁にもなる、海でとれる黒っぽい海藻
ゾウニ|お正月に食べる、お餅の入った汁物
ナナクサ|一月に食べる、春の野草を入れた粥
ドンドヤキ|小正月に正月飾りを燃やす行事
オミクジ|神社で引く、運勢が書かれた紙
オマイリ|神社やお寺で手を合わせること
ジンジャ|初詣で訪れる、鳥居のある場所
トリイ|神社の入口に立つ、赤い門
オフロ|寒い日に体を温める湯船の場所
ユブネ|肩までつかって温まる、風呂場の大きな入れ物
アカリ|暗い部屋を照らす光
デンキ|部屋を明るくする力
マドベ|寒い朝、結露がつきやすいガラスのそば
クモリ|空が雲におおわれた天気
アラレ|雨と氷の間のような、小さな白い粒
ミゾレ|雨と雪がまじって降る冷たい天気
ツバキ|寒い季節に赤い花を咲かせる木
サザンカ|冬の庭に咲く、ピンクや白の花
ナンテン|お正月の飾りに使う赤い実の低木
マツボックリ|ツリーにも使える、ウロコ状の茶色い木の実
オリガミ|一枚の四角い紙で鶴を作る日本の遊び
ケシキ|窓から見える遠くの眺め
マチナカ|人通りが多い、店が並ぶにぎやかな場所
ショウテンガイ|アーケードに店が並ぶ通り
オミセ|品物を並べて売る場所
ヒロバ|町の真ん中にある広い空き地
デンシャ|レールの上を走る、通勤や旅行の乗り物
ヒコウキ|空を飛んで遠くへ行く乗り物
クルマ|ガソリンや電気で道路を走る家族の乗り物
ユウビン|手紙や年賀状を届ける仕事
ハガキ|切手をはって送る、一枚の紙
キッテ|手紙に貼って送料を払うしるし
エンピツ|黒い芯で文字を書く細い木の道具
シュクダイ|冬休みに学校から出される家での勉強
カキゾメ|新年に初めて筆で文字をしたためる行事
スズリ|墨をする石の道具
カゾク|父や母、兄弟姉妹など一緒に暮らす人たち
オジイサン|孫から見た、父や母の父親
オバアサン|孫から見た、父や母の母親
トモダチ|いっしょに遊ぶ仲のいい人
センセイ|学校で勉強を教える人
エガオ|うれしくて顔にうかぶ表情
シアワセ|家族でごちそうを食べて心が満たされるさま
ヘイワ|争いがなく穏やかな世の中
`,
  ko: `
산타|빨간 옷을 입은 유쾌한 할아버지
썰매|산타가 하늘을 달리는 탈것
순록|썰매를 끄는 동물
루돌프|빨간 코가 빛나는 순록
요정|산타의 작은 일꾼
양말|굴뚝 옆에 걸어 두는 것
굴뚝|산타가 집에 들어오는 길
반짝이|트리에 거는 반짝이는 줄
장식|나뭇가지에 거는 방울
리스|문에 거는 상록수 고리
호랑가시|빨간 열매가 달린 뾰족한 잎
겨우살이|그 아래서 키스해요
캐럴|크리스마스에 부르는 노래
천사|트리 꼭대기의 날개 달린 형상
별|동방박사를 이끈 것
구유|마구간의 아기 침대
마구간|아기가 태어난 곳
선물|트리 아래 놓인 것
리본|선물에 나비 모양으로 묶는 것
쿠키|우유와 함께 산타에게 남겨 두는 것
에그노그|크리스마스의 크림 같은 음료
진저브레드|사람 모양의 생강 쿠키
지팡이사탕|줄무늬 박하사탕 고리
눈사람|당근 코를 가진 친구
눈송이|똑같은 건 하나도 없어요
루돌프사슴코|노래 속 빨간 코 순록
십이월|크리스마스가 있는 달
이브|큰날의 전날 밤
노엘|많은 캐럴에 나오는 프랑스어 단어
징글벨|종소리 울려라 노래
종|썰매에서 딸랑딸랑 울리는 것
그린치|크리스마스를 훔친 녀석
스크루지|흥, 헛소리!
호두까기인형|사탕 요정이 나오는 발레
칠면조|크리스마스 저녁의 구이
푸딩|불을 붙이는 크리스마스 디저트
벽난로|양말을 거는 아늑한 곳
눈썰매|눈 덮인 언덕을 타고 내려와요
벙어리장갑|손가락이 따로 없는 따뜻한 장갑
목도리|목에 두르는 것
북극|산타의 집
작업장|요정들이 장난감을 만드는 곳
장난감|요정들이 만드는 것
깜짝선물|포장된 놀라움
성에|창문에 낀 얼음
겨울|크리스마스의 계절
전구|집에 반짝이는 줄
가랜드|계단에 거는 상록수 줄
`,
};
