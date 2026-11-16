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
};
