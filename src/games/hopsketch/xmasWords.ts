import type { Locale } from "@/lib/i18n";
import type { WordList } from "./words";

/**
 * Christmas words to draw (the Christmas Drawing Game page, table option `theme: "xmas"`): things people can
 * draw, easy (e), medium (m) and hard (h); family-friendly, no brands, no people's names.
 */
export const XMAS_WORDS: Record<Locale, WordList> = {
  en: {
    e: ["star", "bell", "candle", "gift", "snowman", "tree", "sock", "hat", "candy cane", "cookie", "snowflake", "moon", "angel", "bow", "scarf", "mitten", "sled", "ball", "drum", "elf"],
    m: ["reindeer", "sleigh", "chimney", "stocking", "wreath", "fireplace", "gingerbread man", "mistletoe", "ornament", "igloo", "penguin", "snow globe", "hot cocoa", "Santa's hat", "fairy lights", "teddy bear", "toy train", "holly", "icicle", "ice skates"],
    h: ["advent calendar", "nativity scene", "snowball fight", "North Pole", "Christmas dinner", "wrapping paper", "carol singers", "gingerbread house", "Christmas market", "Santa stuck in the chimney", "building a snowman", "Christmas jumper", "nutcracker", "Christmas pudding", "snow angel"],
  },
  es: {
    e: ["estrella", "campana", "vela", "regalo", "muñeco de nieve", "árbol", "calcetín", "gorro", "bastón de caramelo", "galleta", "copo de nieve", "luna", "ángel", "lazo", "bufanda", "guante", "trineo", "bola", "tambor", "elfo"],
    m: ["reno", "chimenea", "corona navideña", "turrón", "muérdago", "adorno", "iglú", "pingüino", "bola de nieve", "chocolate caliente", "gorro de Papá Noel", "luces de Navidad", "osito de peluche", "tren de juguete", "acebo", "carámbano", "patines", "roscón", "belén", "estrella fugaz"],
    h: ["calendario de Adviento", "Reyes Magos", "pelea de bolas de nieve", "Polo Norte", "cena de Nochebuena", "papel de regalo", "villancicos", "casita de jengibre", "mercadillo navideño", "Papá Noel en la chimenea", "hacer un muñeco de nieve", "jersey navideño", "cascanueces", "las doce uvas", "ángel de nieve"],
  },
  pt: {
    e: ["estrela", "sino", "vela", "presente", "boneco de neve", "árvore", "meia", "gorro", "bengala doce", "biscoito", "floco de neve", "lua", "anjo", "laço", "cachecol", "luva", "trenó", "bola", "tambor", "duende"],
    m: ["rena", "chaminé", "guirlanda", "panetone", "visco", "enfeite", "iglu", "pinguim", "globo de neve", "chocolate quente", "gorro do Papai Noel", "pisca-pisca", "ursinho de pelúcia", "trem de brinquedo", "azevinho", "pingente de gelo", "patins", "presépio", "peru de Natal", "estrela cadente"],
    h: ["calendário do Advento", "três reis magos", "guerra de bolas de neve", "Polo Norte", "ceia de Natal", "papel de presente", "coral de Natal", "casinha de gengibre", "feira de Natal", "Papai Noel na chaminé", "fazer um boneco de neve", "suéter de Natal", "quebra-nozes", "amigo secreto", "anjo de neve"],
  },
  tr: {
    e: ["yıldız", "çan", "mum", "hediye", "kardan adam", "çam ağacı", "çorap", "bere", "şeker çubuğu", "kurabiye", "kar tanesi", "ay", "melek", "fiyonk", "atkı", "eldiven", "kızak", "top", "davul", "cüce"],
    m: ["geyik", "baca", "çelenk", "kestane", "süs", "iglo", "penguen", "kar küresi", "sıcak çikolata", "Noel Baba şapkası", "yılbaşı ışıkları", "oyuncak ayı", "oyuncak tren", "buz sarkıtı", "paten", "nar", "hindi", "havai fişek", "kayan yıldız", "şömine"],
    h: ["yılbaşı takvimi", "kar topu savaşı", "Kuzey Kutbu", "yılbaşı sofrası", "hediye paketi", "zencefilli kurabiye ev", "yılbaşı pazarı", "bacada sıkışan Noel Baba", "kardan adam yapmak", "yılbaşı kazağı", "fındıkkıran", "geri sayım", "kar meleği", "yılbaşı partisi", "hediye dağıtmak"],
  },
  fr: {
    e: ["étoile", "cloche", "bougie", "cadeau", "bonhomme de neige", "sapin", "chaussette", "bonnet", "sucre d'orge", "biscuit", "flocon", "lune", "ange", "nœud", "écharpe", "moufle", "luge", "boule", "tambour", "lutin"],
    m: ["renne", "traîneau", "cheminée", "couronne de Noël", "bûche de Noël", "gui", "décoration", "igloo", "pingouin", "boule à neige", "chocolat chaud", "bonnet de Père Noël", "guirlande lumineuse", "ours en peluche", "petit train", "houx", "stalactite de glace", "patins à glace", "crèche", "étoile filante"],
    h: ["calendrier de l'Avent", "rois mages", "bataille de boules de neige", "pôle Nord", "repas de Noël", "papier cadeau", "chorale de Noël", "maison en pain d'épices", "marché de Noël", "Père Noël coincé dans la cheminée", "faire un bonhomme de neige", "pull de Noël", "casse-noisette", "réveillon", "ange de neige"],
  },
  de: {
    e: ["Stern", "Glocke", "Kerze", "Geschenk", "Schneemann", "Tannenbaum", "Socke", "Mütze", "Zuckerstange", "Keks", "Schneeflocke", "Mond", "Engel", "Schleife", "Schal", "Handschuh", "Schlitten", "Kugel", "Trommel", "Wichtel"],
    m: ["Rentier", "Kamin", "Adventskranz", "Lebkuchenmann", "Mistelzweig", "Christbaumkugel", "Iglu", "Pinguin", "Schneekugel", "heiße Schokolade", "Weihnachtsmütze", "Lichterkette", "Teddybär", "Spielzeugeisenbahn", "Stechpalme", "Eiszapfen", "Schlittschuhe", "Krippe", "Stollen", "Sternschnuppe"],
    h: ["Adventskalender", "Heilige Drei Könige", "Schneeballschlacht", "Nordpol", "Weihnachtsessen", "Geschenkpapier", "Weihnachtslieder singen", "Lebkuchenhaus", "Weihnachtsmarkt", "Weihnachtsmann im Kamin", "Schneemann bauen", "Weihnachtspulli", "Nussknacker", "Bescherung", "Schneeengel"],
  },
  it: {
    e: ["stella", "campana", "candela", "regalo", "pupazzo di neve", "albero", "calza", "berretto", "bastoncino di zucchero", "biscotto", "fiocco di neve", "luna", "angelo", "fiocco", "sciarpa", "guanto", "slitta", "pallina", "tamburo", "elfo"],
    m: ["renna", "camino", "ghirlanda", "panettone", "vischio", "addobbo", "igloo", "pinguino", "palla di neve", "cioccolata calda", "cappello di Babbo Natale", "lucine", "orsetto di peluche", "trenino", "agrifoglio", "ghiacciolo", "pattini", "presepe", "torrone", "stella cadente"],
    h: ["calendario dell'Avvento", "Re Magi", "battaglia di palle di neve", "Polo Nord", "cenone di Natale", "carta da regalo", "canti di Natale", "casetta di pan di zenzero", "mercatino di Natale", "Babbo Natale nel camino", "fare un pupazzo di neve", "maglione di Natale", "schiaccianoci", "tombola di Natale", "angelo di neve"],
  },
  pl: {
    e: ["gwiazda", "dzwonek", "świeca", "prezent", "bałwan", "choinka", "skarpeta", "czapka", "cukrowa laska", "pierniczek", "płatek śniegu", "księżyc", "anioł", "kokarda", "szalik", "rękawiczka", "sanki", "bombka", "bęben", "elf"],
    m: ["renifer", "komin", "wieniec", "karp", "jemioła", "ozdoba", "igloo", "pingwin", "śnieżna kula", "gorąca czekolada", "czapka Mikołaja", "lampki choinkowe", "pluszowy miś", "kolejka", "ostrokrzew", "sopel lodu", "łyżwy", "szopka", "opłatek", "spadająca gwiazda"],
    h: ["kalendarz adwentowy", "Trzej Królowie", "bitwa na śnieżki", "biegun północny", "kolacja wigilijna", "papier do prezentów", "kolędnicy", "domek z piernika", "jarmark świąteczny", "Mikołaj w kominie", "lepienie bałwana", "świąteczny sweter", "dziadek do orzechów", "dwanaście potraw", "orzeł na śniegu"],
  },
  nl: {
    e: ["ster", "bel", "kaars", "cadeau", "sneeuwpop", "boom", "kous", "muts", "zuurstok", "koekje", "sneeuwvlok", "maan", "engel", "strik", "sjaal", "want", "slee", "bal", "trommel", "elf"],
    m: ["rendier", "arrenslee", "schoorsteen", "kerstsok", "krans", "open haard", "peperkoekmannetje", "maretak", "kerstbal", "iglo", "pinguin", "sneeuwbol", "warme chocolademelk", "kerstmuts", "lichtslinger", "teddybeer", "speelgoedtrein", "hulst", "ijspegel", "schaatsen"],
    h: ["adventskalender", "kerststal", "sneeuwballengevecht", "Noordpool", "kerstdiner", "inpakpapier", "kerstzangers", "peperkoekhuisje", "kerstmarkt", "kerstman zit vast in de schoorsteen", "een sneeuwpop bouwen", "kersttrui", "notenkraker", "kerststol", "sneeuwengel"],
  },
  sv: {
    e: ["stjärna", "klocka", "ljus", "julklapp", "snögubbe", "julgran", "strumpa", "mössa", "godisstav", "pepparkaka", "snöflinga", "måne", "ängel", "rosett", "halsduk", "vante", "pulka", "julgranskula", "trumma", "tomtenisse"],
    m: ["ren", "släde", "skorsten", "julstrumpa", "krans", "öppen spis", "pepparkaksgubbe", "mistel", "julgranspynt", "igloo", "pingvin", "snöglob", "varm choklad", "tomteluva", "ljusslinga", "nallebjörn", "leksakståg", "järnek", "istapp", "skridskor"],
    h: ["adventskalender", "julkrubba", "snöbollskrig", "Nordpolen", "julmiddag", "julklappspapper", "julsångare", "pepparkakshus", "julmarknad", "tomten fastnar i skorstenen", "bygga snögubbe", "jultröja", "nötknäppare", "julgröt", "snöängel"],
  },
  ja: {
    e: ["星", "ベル", "ろうそく", "プレゼント", "雪だるま", "ツリー", "靴下", "帽子", "ステッキキャンディ", "クッキー", "雪の結晶", "月", "天使", "リボン", "マフラー", "ミトン", "そり", "ボール", "太鼓", "エルフ"],
    m: ["トナカイ", "サンタのそり", "煙突", "ストッキング", "リース", "暖炉", "ジンジャーブレッドマン", "ヤドリギ", "オーナメント", "かまくら", "ペンギン", "スノードーム", "ココア", "サンタの帽子", "イルミネーション", "テディベア", "汽車のおもちゃ", "ヒイラギ", "つらら", "スケート靴"],
    h: ["アドベントカレンダー", "キリスト降誕の場面", "雪合戦", "北極", "クリスマスディナー", "包装紙", "キャロルを歌う人たち", "お菓子の家", "クリスマスマーケット", "煙突に挟まったサンタ", "雪だるま作り", "クリスマスセーター", "くるみ割り人形", "クリスマスプディング", "スノーエンジェル"],
  },
  ko: {
    e: ["별", "종", "양초", "선물", "눈사람", "트리", "양말", "모자", "지팡이 사탕", "쿠키", "눈송이", "달", "천사", "리본", "목도리", "벙어리장갑", "썰매", "공", "북", "요정"],
    m: ["순록", "산타 썰매", "굴뚝", "크리스마스 양말", "리스", "벽난로", "진저브레드맨", "겨우살이", "트리 장식", "이글루", "펭귄", "스노볼", "핫초코", "산타 모자", "꼬마전구", "곰 인형", "장난감 기차", "호랑가시나무", "고드름", "스케이트"],
    h: ["대림절 달력", "예수 탄생 장면", "눈싸움", "북극", "크리스마스 저녁 식사", "포장지", "캐럴 부르는 사람들", "과자 집", "크리스마스 마켓", "굴뚝에 낀 산타", "눈사람 만들기", "크리스마스 스웨터", "호두까기 인형", "크리스마스 푸딩", "눈 천사"],
  },
};
