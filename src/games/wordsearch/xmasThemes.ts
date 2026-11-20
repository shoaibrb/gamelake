import type { Locale } from "@/lib/i18n";
import type { Theme } from "./words";

/**
 * Christmas Word Search (variant page "wordsearch-christmas"): Christmas, winter and Christmas food,
 * written like the other lists (uppercase, the language's own word-search spelling, 10 letters at most).
 */
export const xmasThemes: Record<Locale, Theme[]> = {
  en: [
    { id: "xmas", name: "Christmas", words: ["SANTA", "SLEIGH", "REINDEER", "TINSEL", "WREATH", "CAROLS", "STOCKING", "CHIMNEY", "ELF", "PRESENTS", "ANGEL", "STAR", "BELLS", "MISTLETOE"] },
    { id: "winter", name: "Winter wonderland", words: ["SNOW", "SNOWMAN", "ICICLE", "FROST", "MITTENS", "SCARF", "SLED", "BLIZZARD", "SKATES", "COCOA", "IGLOO", "PENGUIN", "SNOWFLAKE", "FIREPLACE"] },
    { id: "treats", name: "Christmas food", words: ["COOKIES", "CANDYCANE", "PUDDING", "TURKEY", "EGGNOG", "FUDGE", "MINCEPIE", "CHESTNUTS", "STUFFING", "CRANBERRY", "TRIFLE", "TOFFEE", "STOLLEN", "PANETTONE"] },
    { id: "workshop", name: "Santa's workshop", words: ["TOYS", "ELVES", "LIST", "NICE", "NAUGHTY", "RIBBON", "BOW", "WRAPPING", "SACK", "ROOFTOP", "NORTHPOLE", "RUDOLPH", "TEDDY", "DOLL"] },
  ],
  es: [
    { id: "xmas", name: "Navidad", words: ["BELEN", "REYES", "TRINEO", "RENO", "ESTRELLA", "ARBOL", "REGALO", "VILLANCICO", "CAMPANA", "ANGEL", "ESPUMILLON", "CORONA", "ELFO", "CALCETIN"] },
    { id: "winter", name: "Invierno", words: ["NIEVE", "HIELO", "FRIO", "BUFANDA", "GUANTES", "PATINES", "ESCARCHA", "CHIMENEA", "MUÑECO", "CHOCOLATE", "GORRO", "VENTISCA", "COPO", "PINGUINO"] },
    { id: "treats", name: "Comida navideña", words: ["TURRON", "POLVORON", "MAZAPAN", "ROSCON", "PAVO", "MARISCO", "UVAS", "CORDERO", "PANETON", "BOMBON", "GALLETAS", "CHURROS", "PONCHE", "MANTECADO"] },
    { id: "workshop", name: "Taller de juguetes", words: ["JUGUETES", "ELFOS", "CARTA", "LAZO", "PAPEL", "SACO", "TEJADO", "MUÑECA", "PELUCHE", "PELOTA", "TREN", "COMETA", "PUZLE", "COCHE"] },
  ],
  pt: [
    { id: "xmas", name: "Natal", words: ["NOEL", "TRENO", "RENA", "ESTRELA", "ARVORE", "PRESENTE", "PRESEPIO", "SINO", "ANJO", "GUIRLANDA", "VELA", "MEIA", "ELFO", "CEIA"] },
    { id: "winter", name: "Inverno", words: ["NEVE", "GELO", "FRIO", "CACHECOL", "LUVAS", "GORRO", "PATINS", "LAREIRA", "BONECO", "CHOCOLATE", "GEADA", "IGLU", "PINGUIM", "FLOCO"] },
    { id: "treats", name: "Ceia de Natal", words: ["PANETONE", "RABANADA", "PERU", "CHESTER", "TENDER", "FAROFA", "BACALHAU", "NOZES", "CASTANHA", "PAVE", "UVAS", "FRUTAS", "LOMBO", "SALPICAO"] },
    { id: "workshop", name: "Oficina do Noel", words: ["BRINQUEDO", "DUENDE", "CARTA", "LAÇO", "PAPEL", "SACO", "TELHADO", "BONECA", "URSINHO", "BOLA", "TREM", "PIPA", "CARRINHO", "PIAO"] },
  ],
  tr: [
    { id: "xmas", name: "Yılbaşı", words: ["NOELBABA", "YILBAŞI", "KIZAK", "GEYİK", "YILDIZ", "ÇAM", "HEDİYE", "ÇAN", "MELEK", "MUM", "ÇORAP", "SÜS", "IŞIK", "KUTLAMA"] },
    { id: "winter", name: "Kış", words: ["KAR", "BUZ", "SOĞUK", "ATKI", "ELDİVEN", "BERE", "PATEN", "ŞÖMİNE", "KARDANADAM", "KARTOPU", "SAHLEP", "KIRAĞI", "TİPİ", "PENGUEN"] },
    { id: "treats", name: "Yılbaşı sofrası", words: ["HİNDİ", "KESTANE", "PASTA", "KURABİYE", "NAR", "MANDALİNA", "ÇİKOLATA", "BAKLAVA", "LOKUM", "BOZA", "FINDIK", "CEVİZ", "PORTAKAL", "İNCİR"] },
    { id: "workshop", name: "Oyuncak atölyesi", words: ["OYUNCAK", "KURDELE", "PAKET", "TORBA", "ÇATI", "BEBEK", "AYICIK", "TOP", "TREN", "UÇURTMA", "ARABA", "MEKTUP", "LİSTE", "FİYONK"] },
  ],
  fr: [
    { id: "xmas", name: "Noël", words: ["PERENOEL", "TRAINEAU", "RENNE", "SAPIN", "CADEAU", "ETOILE", "GUIRLANDE", "CRECHE", "CLOCHE", "ANGE", "BOUGIE", "LUTIN", "CHAUSSETTE", "REVEILLON"] },
    { id: "winter", name: "Hiver", words: ["NEIGE", "GLACE", "FROID", "ECHARPE", "GANTS", "BONNET", "PATINS", "CHEMINEE", "FLOCON", "LUGE", "GIVRE", "IGLOO", "PINGOUIN", "CHOCOLAT"] },
    { id: "treats", name: "Repas de Noël", words: ["BUCHE", "DINDE", "MARRONS", "FOIEGRAS", "HUITRES", "CHAPON", "PAINDEPICE", "TRUFFES", "CLEMENTINE", "PAPILLOTE", "NOUGAT", "SAUMON", "GALETTE", "BREDELE"] },
    { id: "workshop", name: "Atelier du Père Noël", words: ["JOUETS", "LUTINS", "LETTRE", "RUBAN", "PAQUET", "HOTTE", "TOIT", "POUPEE", "PELUCHE", "BALLON", "TRAIN", "TOUPIE", "PUZZLE", "VOITURE"] },
  ],
  de: [
    { id: "xmas", name: "Weihnachten", words: ["CHRISTKIND", "ENGEL", "KRIPPE", "STERN", "GESCHENK", "KERZE", "ADVENT", "GLOCKE", "LAMETTA", "KUGEL", "NIKOLAUS", "SCHLITTEN", "RENTIER", "TANNE"] },
    { id: "winter", name: "Winter", words: ["SCHNEE", "EIS", "FROST", "SCHAL", "MÜTZE", "HANDSCHUH", "KUFEN", "KAMIN", "FLOCKE", "SCHNEEMANN", "RODELN", "EISZAPFEN", "PINGUIN", "KAKAO"] },
    { id: "treats", name: "Weihnachtsessen", words: ["STOLLEN", "LEBKUCHEN", "PLÄTZCHEN", "GLÜHWEIN", "GANS", "MARZIPAN", "ZIMTSTERN", "PUNSCH", "NÜSSE", "MANDELN", "KARPFEN", "VANILLE", "MAKRONE", "BRATAPFEL"] },
    { id: "workshop", name: "Wichtelwerkstatt", words: ["SPIELZEUG", "WICHTEL", "LISTE", "SCHLEIFE", "PAKET", "SACK", "DACH", "PUPPE", "TEDDY", "BALL", "EISENBAHN", "KREISEL", "DRACHEN", "PUZZLE"] },
  ],
  it: [
    { id: "xmas", name: "Natale", words: ["PRESEPE", "RENNA", "SLITTA", "STELLA", "ALBERO", "REGALO", "ANGELO", "CAMPANA", "CANDELA", "CALZA", "ELFO", "BEFANA", "PALLINA", "ZAMPOGNA"] },
    { id: "winter", name: "Inverno", words: ["NEVE", "GHIACCIO", "FREDDO", "SCIARPA", "GUANTI", "BERRETTO", "PATTINI", "CAMINO", "FIOCCO", "PUPAZZO", "BRINA", "IGLOO", "PINGUINO", "SLITTINO"] },
    { id: "treats", name: "Cenone di Natale", words: ["PANETTONE", "PANDORO", "TORRONE", "CAPPONE", "LENTICCHIE", "FICHI", "DATTERI", "STRUFFOLI", "PANFORTE", "MANDARINO", "CASTAGNE", "TORTELLINI", "BACCALA", "NOCI"] },
    { id: "workshop", name: "Laboratorio dei giocattoli", words: ["GIOCATTOLI", "ELFI", "LETTERINA", "FIOCCO", "PACCO", "SACCO", "TETTO", "BAMBOLA", "PELUCHE", "PALLA", "TRENINO", "TROTTOLA", "AQUILONE", "PUZZLE"] },
  ],
  pl: [
    { id: "xmas", name: "Boże Narodzenie", words: ["WIGILIA", "CHOINKA", "MIKOŁAJ", "SANIE", "RENIFER", "GWIAZDKA", "PREZENT", "KOLĘDA", "ANIOŁ", "BOMBKA", "OPŁATEK", "SZOPKA", "DZWONEK", "ŚWIECA"] },
    { id: "winter", name: "Zima", words: ["ŚNIEG", "LÓD", "MRÓZ", "SZALIK", "RĘKAWICE", "CZAPKA", "ŁYŻWY", "KOMINEK", "PŁATEK", "BAŁWAN", "SANKI", "SOPEL", "PINGWIN", "KAKAO"] },
    { id: "treats", name: "Wigilijny stół", words: ["BARSZCZ", "PIEROGI", "KARP", "MAKOWIEC", "PIERNIK", "KUTIA", "USZKA", "KOMPOT", "ŚLEDŹ", "KAPUSTA", "GRZYBY", "SERNIK", "MANDARYNKA", "ORZECHY"] },
    { id: "workshop", name: "Pracownia Mikołaja", words: ["ZABAWKI", "ELFY", "LIST", "WSTĄŻKA", "PACZKA", "WOREK", "DACH", "LALKA", "MIŚ", "PIŁKA", "KOLEJKA", "BĄCZEK", "LATAWIEC", "PUZZLE"] },
  ],
  nl: [
    { id: "xmas", name: "Kerstmis", words: ["KERSTMAN", "SLEE", "RENDIER", "SLINGER", "KRANS", "LIEDJES", "KOUS", "SCHOORSTEEN", "ELF", "CADEAUS", "ENGEL", "STER", "KLOKJES", "MISTELTAK"] },
    { id: "winter", name: "Winterwonderland", words: ["SNEEUW", "SNEEUWPOP", "IJSPEGEL", "VORST", "WANTEN", "SJAAL", "ROLSLEE", "STORM", "SCHAATSEN", "CACAO", "IGLO", "PINGUIN", "SNEEUWVLOK", "OPENHAARD"] },
    { id: "treats", name: "Kersteten", words: ["KOEKJES", "ZUURSTOK", "PUDDING", "KALKOEN", "BANKET", "NOUGAT", "SPECULAAS", "KASTANJES", "VULLING", "CRANBERRY", "TAART", "TOFFEE", "STOLLEN", "PANETTONE"] },
    { id: "workshop", name: "De werkplaats van de Kerstman", words: ["SPEELGOED", "ELVEN", "LIJST", "LIEF", "STOUT", "LINT", "STRIK", "INPAKKEN", "ZAK", "DAK", "NOORDPOOL", "RUDOLPH", "KNUFFEL", "POP"] },
  ],
  sv: [
    { id: "xmas", name: "Jul", words: ["TOMTE", "SLADE", "RENAR", "GLITTER", "KRANS", "ADVENT", "STRUMPA", "SKORSTEN", "JULKLAPP", "ENGEL", "KLOCKOR", "MISTEL", "JULGRAN", "LUCIA"] },
    { id: "winter", name: "Vinterland", words: ["PULKA", "HALKA", "VANTAR", "SKRIDSKOR", "KAKAO", "IGLOO", "PINGVIN", "ELDSTAD", "FROST", "SKIDOR", "TOFFLOR", "KYLA", "ISKALLT", "VINTER"] },
    { id: "treats", name: "Julmat", words: ["PEPPARKAKA", "LUSSEKATT", "JULMUST", "KNACK", "MARZIPAN", "MANDEL", "SAFFRAN", "JANSSON", "SILL", "LAX", "TOFFEE", "KANEL", "RISALAMAND", "GODIS"] },
    { id: "workshop", name: "Tomtens verkstad", words: ["LEKSAKER", "NISSAR", "LISTA", "PAKET", "BAND", "ROSETT", "KLAPP", "SACK", "TAK", "NORDPOLEN", "RUDOLF", "NALLE", "DOCKA", "PAPPER"] },
  ],
  ja: [
    { id: "xmas", name: "クリスマス", words: ["サンタ", "トナカイ", "モール", "リース", "キャロル", "クツシタ", "エントツ", "プレゼント", "テンシ", "ツリー", "ヤドリギ", "オーナメント", "ジングルベル", "ロウソク"] },
    { id: "winter", name: "冬景色", words: ["ユキダルマ", "ツララ", "ミトン", "マフラー", "フブキ", "スケート", "ココア", "カマクラ", "ペンギン", "ユキゲショウ", "ダンロ", "コタツ", "テブクロ", "ストーブ"] },
    { id: "treats", name: "クリスマスの食べ物", words: ["クッキー", "ケーキ", "プリン", "チキン", "シャンパン", "ブッシュドノエル", "シュトレン", "パネトーネ", "ローストチキン", "シチュー", "ホットワイン", "サラダ", "オードブル", "タルト"] },
    { id: "workshop", name: "サンタの工房", words: ["オモチャ", "ヨウセイ", "リボン", "ラッピング", "フクロ", "ホッキョク", "ルドルフ", "テディベア", "ニンギョウ", "ブロック", "ミニカー", "イイコ", "ワルイコ", "カード"] },
  ],
  ko: [
    { id: "xmas", name: "크리스마스", words: ["산타", "썰매", "순록", "반짝이", "화환", "캐럴", "양말", "굴뚝", "요정", "선물", "천사", "샛별", "방울", "겨우살이"] },
    { id: "winter", name: "겨울 왕국", words: ["첫눈", "눈사람", "고드름", "서리", "벙어리장갑", "목도리", "눈썰매", "눈보라", "스케이트", "코코아", "이글루", "펭귄", "눈송이", "벽난로"] },
    { id: "treats", name: "크리스마스 음식", words: ["쿠키", "지팡이사탕", "푸딩", "칠면조", "에그노그", "퍼지", "민스파이", "군밤", "속재료", "크랜베리", "트라이플", "토피", "슈톨렌", "파네토네"] },
    { id: "workshop", name: "산타의 작업실", words: ["장난감", "요정들", "선물목록", "착한아이", "말썽꾸러기", "리본", "나비매듭", "포장지", "자루", "지붕", "북극", "루돌프", "곰인형", "인형"] },
  ],
};
