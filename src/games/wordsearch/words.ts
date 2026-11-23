import type { Locale } from "@/lib/i18n";

/**
 * Themed word lists, already written the way they appear in the grid:
 * uppercase, accents dropped where word-search convention drops them
 * (ES keeps Ñ, PT keeps Ç, TR and DE keep their own letters, DE ß → SS).
 * Max length 10 so every word fits the 10 × 10 medium grid.
 */
export type Theme = { id: string; name: string; words: string[] };

export const themes: Record<Locale, Theme[]> = {
  en: [
    { id: "lake", name: "Lake life", words: ["FROG", "LILY", "POND", "DUCK", "REED", "SWAN", "FISH", "CRAB", "OTTER", "TURTLE", "BEAVER", "HERON", "RIPPLE", "ISLAND"] },
    { id: "animals", name: "Animals", words: ["TIGER", "ZEBRA", "PANDA", "KOALA", "HORSE", "MONKEY", "RABBIT", "GIRAFFE", "PENGUIN", "DOLPHIN", "LION", "BEAR", "WOLF", "CAMEL"] },
    { id: "fruit", name: "Fruit", words: ["APPLE", "MANGO", "GRAPE", "LEMON", "PEACH", "CHERRY", "BANANA", "ORANGE", "MELON", "KIWI", "PEAR", "PLUM", "PAPAYA", "COCONUT"] },
    { id: "weather", name: "Weather", words: ["RAIN", "SNOW", "WIND", "CLOUD", "STORM", "SUNNY", "THUNDER", "RAINBOW", "FOG", "FROST", "BREEZE", "HAIL", "MIST", "SUNSET"] },
    { id: "sports", name: "Sports", words: ["SOCCER", "TENNIS", "HOCKEY", "BOXING", "GOLF", "RUGBY", "CRICKET", "SKIING", "SURFING", "ROWING", "CHESS", "KARATE", "JUDO", "POLO"] },
    { id: "home", name: "At home", words: ["TABLE", "CHAIR", "LAMP", "SOFA", "CLOCK", "MIRROR", "PILLOW", "WINDOW", "DOOR", "OVEN", "SHELF", "CARPET", "KETTLE", "BLANKET"] },
  ],
  es: [
    { id: "lake", name: "Vida en el lago", words: ["RANA", "PATO", "CISNE", "PEZ", "JUNCO", "NUTRIA", "TORTUGA", "CASTOR", "GARZA", "ISLA", "ONDA", "NENUFAR", "CANGREJO", "ORILLA"] },
    { id: "animals", name: "Animales", words: ["TIGRE", "CEBRA", "PANDA", "KOALA", "CABALLO", "MONO", "CONEJO", "JIRAFA", "PINGUINO", "DELFIN", "LEON", "OSO", "LOBO", "CAMELLO"] },
    { id: "fruit", name: "Frutas", words: ["MANZANA", "MANGO", "UVA", "LIMON", "MELOCOTON", "CEREZA", "PLATANO", "NARANJA", "MELON", "KIWI", "PERA", "CIRUELA", "PAPAYA", "COCO"] },
    { id: "weather", name: "El tiempo", words: ["LLUVIA", "NIEVE", "VIENTO", "NUBE", "TORMENTA", "SOL", "TRUENO", "ARCOIRIS", "NIEBLA", "ESCARCHA", "BRISA", "GRANIZO", "RAYO", "OTOÑO"] },
    { id: "sports", name: "Deportes", words: ["FUTBOL", "TENIS", "HOCKEY", "BOXEO", "GOLF", "RUGBY", "ESQUI", "SURF", "REMO", "AJEDREZ", "KARATE", "JUDO", "NATACION", "CICLISMO"] },
    { id: "home", name: "En casa", words: ["MESA", "SILLA", "LAMPARA", "SOFA", "RELOJ", "ESPEJO", "ALMOHADA", "VENTANA", "PUERTA", "HORNO", "ESTANTE", "ALFOMBRA", "TETERA", "MANTA"] },
  ],
  pt: [
    { id: "lake", name: "Vida no lago", words: ["SAPO", "PATO", "CISNE", "PEIXE", "JUNCO", "LONTRA", "TARTARUGA", "CASTOR", "GARÇA", "ILHA", "ONDA", "NENUFAR", "CARANGUEJO", "MARGEM"] },
    { id: "animals", name: "Animais", words: ["TIGRE", "ZEBRA", "PANDA", "COALA", "CAVALO", "MACACO", "COELHO", "GIRAFA", "PINGUIM", "GOLFINHO", "LEAO", "URSO", "LOBO", "CAMELO"] },
    { id: "fruit", name: "Frutas", words: ["MAÇA", "MANGA", "UVA", "LIMAO", "PESSEGO", "CEREJA", "BANANA", "LARANJA", "MELAO", "KIWI", "PERA", "AMEIXA", "MAMAO", "COCO"] },
    { id: "weather", name: "O tempo", words: ["CHUVA", "NEVE", "VENTO", "NUVEM", "TEMPESTADE", "SOL", "TROVAO", "ARCOIRIS", "NEBLINA", "GEADA", "BRISA", "GRANIZO", "RAIO", "CALOR"] },
    { id: "sports", name: "Esportes", words: ["FUTEBOL", "TENIS", "HOQUEI", "BOXE", "GOLFE", "RUGBY", "ESQUI", "SURFE", "REMO", "XADREZ", "CARATE", "JUDO", "NATAÇAO", "CICLISMO"] },
    { id: "home", name: "Em casa", words: ["MESA", "CADEIRA", "LAMPADA", "SOFA", "RELOGIO", "ESPELHO", "ALMOFADA", "JANELA", "PORTA", "FORNO", "ESTANTE", "TAPETE", "CHALEIRA", "COBERTOR"] },
  ],
  tr: [
    { id: "lake", name: "Göl hayatı", words: ["KURBAĞA", "ÖRDEK", "KUĞU", "BALIK", "KAMIŞ", "KUNDUZ", "KAPLUMBAĞA", "BALIKÇIL", "ADA", "DALGA", "NİLÜFER", "YENGEÇ", "KIYI", "SAZLIK"] },
    { id: "animals", name: "Hayvanlar", words: ["KAPLAN", "ZEBRA", "PANDA", "KOALA", "AT", "MAYMUN", "TAVŞAN", "ZÜRAFA", "PENGUEN", "YUNUS", "ASLAN", "AYI", "KURT", "DEVE"] },
    { id: "fruit", name: "Meyveler", words: ["ELMA", "MANGO", "ÜZÜM", "LİMON", "ŞEFTALİ", "KİRAZ", "MUZ", "PORTAKAL", "KAVUN", "KİVİ", "ARMUT", "ERİK", "KARPUZ", "İNCİR"] },
    { id: "weather", name: "Hava durumu", words: ["YAĞMUR", "KAR", "RÜZGAR", "BULUT", "FIRTINA", "GÜNEŞ", "ŞİMŞEK", "GÖKKUŞAĞI", "SİS", "KIRAĞI", "MELTEM", "DOLU", "AYAZ", "SICAK"] },
    { id: "sports", name: "Sporlar", words: ["FUTBOL", "TENİS", "HOKEY", "BOKS", "GOLF", "RAGBİ", "KAYAK", "SÖRF", "KÜREK", "SATRANÇ", "KARATE", "JUDO", "YÜZME", "BİSİKLET"] },
    { id: "home", name: "Evde", words: ["MASA", "SANDALYE", "LAMBA", "KANEPE", "SAAT", "AYNA", "YASTIK", "PENCERE", "KAPI", "FIRIN", "RAF", "HALI", "ÇAYDANLIK", "BATTANİYE"] },
  ],
  fr: [
    { id: "lake", name: "Vie du lac", words: ["GRENOUILLE", "CANARD", "CYGNE", "POISSON", "ROSEAU", "LOUTRE", "TORTUE", "CASTOR", "HERON", "ILE", "VAGUE", "NENUPHAR", "CRABE", "RIVE"] },
    { id: "animals", name: "Animaux", words: ["TIGRE", "ZEBRE", "PANDA", "KOALA", "CHEVAL", "SINGE", "LAPIN", "GIRAFE", "PINGOUIN", "DAUPHIN", "LION", "OURS", "LOUP", "CHAMEAU"] },
    { id: "fruit", name: "Fruits", words: ["POMME", "MANGUE", "RAISIN", "CITRON", "PECHE", "CERISE", "BANANE", "ORANGE", "MELON", "KIWI", "POIRE", "PRUNE", "PAPAYE", "NOIX"] },
    { id: "weather", name: "Météo", words: ["PLUIE", "NEIGE", "VENT", "NUAGE", "ORAGE", "SOLEIL", "TONNERRE", "ARCENCIEL", "BROUILLARD", "GIVRE", "BRISE", "GRELE", "ECLAIR", "CHALEUR"] },
    { id: "sports", name: "Sports", words: ["FOOTBALL", "TENNIS", "HOCKEY", "BOXE", "GOLF", "RUGBY", "SKI", "SURF", "AVIRON", "ECHECS", "KARATE", "JUDO", "NATATION", "CYCLISME"] },
    { id: "home", name: "À la maison", words: ["TABLE", "CHAISE", "LAMPE", "CANAPE", "HORLOGE", "MIROIR", "OREILLER", "FENETRE", "PORTE", "FOUR", "ETAGERE", "TAPIS", "BOUILLOIRE", "COUVERTURE"] },
  ],
  de: [
    { id: "lake", name: "Am See", words: ["FROSCH", "ENTE", "SCHWAN", "FISCH", "SCHILF", "OTTER", "KRÖTE", "BIBER", "REIHER", "INSEL", "WELLE", "SEEROSE", "KREBS", "UFER"] },
    { id: "animals", name: "Tiere", words: ["TIGER", "ZEBRA", "PANDA", "KOALA", "PFERD", "AFFE", "HASE", "GIRAFFE", "PINGUIN", "DELFIN", "LÖWE", "BÄR", "WOLF", "KAMEL"] },
    { id: "fruit", name: "Obst", words: ["APFEL", "MANGO", "TRAUBE", "ZITRONE", "PFIRSICH", "KIRSCHE", "BANANE", "ORANGE", "MELONE", "KIWI", "BIRNE", "PFLAUME", "PAPAYA", "KOKOSNUSS"] },
    { id: "weather", name: "Wetter", words: ["REGEN", "SCHNEE", "WIND", "WOLKE", "STURM", "SONNE", "DONNER", "REGENBOGEN", "NEBEL", "FROST", "BRISE", "HAGEL", "BLITZ", "HITZE"] },
    { id: "sports", name: "Sport", words: ["FUSSBALL", "TENNIS", "HOCKEY", "BOXEN", "GOLF", "RUGBY", "SKI", "SURFEN", "RUDERN", "SCHACH", "KARATE", "JUDO", "SCHWIMMEN", "RADFAHREN"] },
    { id: "home", name: "Zu Hause", words: ["TISCH", "STUHL", "LAMPE", "SOFA", "UHR", "SPIEGEL", "KISSEN", "FENSTER", "TÜR", "OFEN", "REGAL", "TEPPICH", "KESSEL", "DECKE"] },
  ],
  it: [
    { id: "lake", name: "Vita sul lago", words: ["RANA", "GIGLIO", "STAGNO", "ANATRA", "CANNA", "CIGNO", "PESCE", "GRANCHIO", "LONTRA", "TARTARUGA", "CASTORO", "AIRONE", "ONDA", "ISOLA"] },
    { id: "animals", name: "Animali", words: ["TIGRE", "ZEBRA", "PANDA", "KOALA", "CAVALLO", "SCIMMIA", "CONIGLIO", "GIRAFFA", "PINGUINO", "DELFINO", "LEONE", "ORSO", "LUPO", "CAMMELLO"] },
    { id: "fruit", name: "Frutta", words: ["MELA", "MANGO", "UVA", "LIMONE", "PESCA", "CILIEGIA", "BANANA", "ARANCIA", "MELONE", "KIWI", "PERA", "PRUGNA", "PAPAYA", "COCCO"] },
    { id: "weather", name: "Meteo", words: ["PIOGGIA", "NEVE", "VENTO", "NUVOLA", "TEMPESTA", "SOLE", "TUONO", "ARCOBALENO", "NEBBIA", "BRINA", "BREZZA", "GRANDINE", "FOSCHIA", "TRAMONTO"] },
    { id: "sports", name: "Sport", words: ["CALCIO", "TENNIS", "HOCKEY", "BOXE", "GOLF", "RUGBY", "CRICKET", "SCI", "SURF", "REMO", "SCACCHI", "KARATE", "JUDO", "POLO"] },
    { id: "home", name: "In casa", words: ["TAVOLO", "SEDIA", "LAMPADA", "DIVANO", "OROLOGIO", "SPECCHIO", "CUSCINO", "FINESTRA", "PORTA", "FORNO", "MENSOLA", "TAPPETO", "BOLLITORE", "COPERTA"] },
  ],
  pl: [
    { id: "lake", name: "Życie nad jeziorem", words: ["RYBA", "LILIA", "STAW", "KACZKA", "TRZCINA", "WYDRA", "CZAPLA", "WYSPA", "FALA", "JEZIORO", "NENUFAR", "BRZEG", "WODA", "KRAB"] },
    { id: "animals", name: "Zwierzęta", words: ["TYGRYS", "ZEBRA", "PANDA", "KOALA", "MAŁPA", "PINGWIN", "DELFIN", "LEW", "WILK", "LAMA", "PIES", "LIS", "FOKA", "KANGUR"] },
    { id: "fruit", name: "Owoce", words: ["MANGO", "CYTRYNA", "GRUSZKA", "ARBUZ", "BANAN", "MELON", "KIWI", "MALINA", "PAPAJA", "KOKOS", "ANANAS", "AWOKADO", "JAGODA", "LIMONKA"] },
    { id: "weather", name: "Pogoda", words: ["DESZCZ", "WIATR", "CHMURA", "BURZA", "GRAD", "ROSA", "MRÓZ", "GROM", "PIORUN", "WICHURA", "ZAWIEJA", "SUSZA", "POGODA", "UPAŁ"] },
    { id: "sports", name: "Sport", words: ["SIATKA", "TENIS", "HOKEJ", "BOKS", "GOLF", "RUGBY", "KARATE", "JUDO", "POLO", "SZACHY", "SKOKI", "BIEGI", "KRYKIET", "SURFING"] },
    { id: "home", name: "W domu", words: ["SOFA", "LAMPA", "ZEGAR", "LUSTRO", "PODUSZKA", "OKNO", "DRZWI", "DYWAN", "CZAJNIK", "KOC", "REGAL", "SZAFA", "FOTEL", "KANAPA"] },
  ],
  nl: [
    { id: "lake", name: "Leven aan het meer", words: ["KIKKER", "LELIE", "VIJVER", "EEND", "RIET", "ZWAAN", "VIS", "KRAB", "OTTER", "SCHILDPAD", "BEVER", "REIGER", "GOLFJE", "EILAND"] },
    { id: "animals", name: "Dieren", words: ["TIJGER", "ZEBRA", "PANDA", "KOALA", "PAARD", "AAP", "KONIJN", "GIRAF", "PINGUIN", "DOLFIJN", "LEEUW", "BEER", "WOLF", "KAMEEL"] },
    { id: "fruit", name: "Fruit", words: ["APPEL", "MANGO", "DRUIF", "CITROEN", "PERZIK", "KERS", "BANAAN", "ANANAS", "MELOEN", "KIWI", "PEER", "PRUIM", "PAPAJA", "KOKOSNOOT"] },
    { id: "weather", name: "Weer", words: ["REGEN", "SNEEUW", "WIND", "WOLK", "STORM", "ZONNIG", "DONDER", "REGENBOOG", "MIST", "VORST", "BRIES", "HAGEL", "NEVEL", "BLIKSEM"] },
    { id: "sports", name: "Sport", words: ["VOETBAL", "TENNIS", "HOCKEY", "BOKSEN", "GOLF", "RUGBY", "CRICKET", "SKIEN", "SURFEN", "ROEIEN", "SCHAKEN", "KARATE", "JUDO", "POLO"] },
    { id: "home", name: "In huis", words: ["TAFEL", "STOEL", "LAMP", "BANK", "KLOK", "SPIEGEL", "KUSSEN", "RAAM", "DEUR", "OVEN", "PLANK", "TAPIJT", "KETEL", "DEKEN"] },
  ],
  sv: [
    { id: "lake", name: "Livet vid sjön", words: ["PADDA", "LILJA", "DAMM", "ANDA", "VASS", "SVAN", "FISK", "KRABBA", "UTTER", "KANOT", "ABBORRE", "GÄDDA", "STRAND", "BRYGGA"] },
    { id: "animals", name: "Djur", words: ["TIGER", "ZEBRA", "PANDA", "KOALA", "GEPARD", "APA", "KANIN", "GIRAFF", "PINGVIN", "DELFIN", "LEJON", "ELEFANT", "VARG", "KAMEL"] },
    { id: "fruit", name: "Frukt", words: ["BANAN", "MANGO", "DRUVA", "CITRON", "PERSIKA", "PLOMMON", "APELSIN", "MELON", "KIWI", "ANANAS", "PAPAYA", "KOKOS", "LIME", "FIKON"] },
    { id: "weather", name: "Väder", words: ["REGN", "VIND", "MOLN", "STORM", "SOLIGT", "TORDON", "DIMMA", "DIS", "FROST", "BRIS", "HAGEL", "DUGG", "BLIXT", "SOL"] },
    { id: "sports", name: "Sport", words: ["FOTBOLL", "TENNIS", "HOCKEY", "BOXNING", "GOLF", "RUGBY", "KRICKET", "SKIDOR", "SURFING", "RODD", "SCHACK", "KARATE", "JUDO", "BANDY"] },
    { id: "home", name: "Hemma", words: ["BORD", "STOL", "LAMPA", "SOFFA", "KLOCKA", "SPEGEL", "KUDDE", "GARDIN", "TRAPPA", "UGN", "HYLLA", "MATTA", "FILT", "TAVLA"] },
  ],
  ja: [
    { id: "lake", name: "湖のくらし", words: ["カエル", "スイレン", "ミズウミ", "アヒル", "ハクチョウ", "サカナ", "ザリガニ", "カワウソ", "アオサギ", "ナマズ", "ボート", "トンボ", "ウキクサ", "ミドリガメ"] },
    { id: "animals", name: "どうぶつ", words: ["ライオン", "シマウマ", "パンダ", "コアラ", "ウサギ", "キリン", "ペンギン", "イルカ", "オオカミ", "ラクダ", "カンガルー", "ゴリラ", "フクロウ", "タヌキ"] },
    { id: "fruit", name: "くだもの", words: ["リンゴ", "マンゴー", "ブドウ", "レモン", "ミカン", "サクランボ", "バナナ", "オレンジ", "メロン", "キウイ", "スイカ", "パパイヤ", "ココナッツ", "ライチ"] },
    { id: "weather", name: "お天気", words: ["タイフウ", "カミナリ", "アラシ", "ソヨカゼ", "ユウダチ", "ミゾレ", "クモリ", "ニワカアメ", "フブキ", "キリサメ", "コガラシ", "タツマキ", "オオユキ", "ヒザシ"] },
    { id: "sports", name: "スポーツ", words: ["サッカー", "テニス", "ヤキュウ", "ジュウドウ", "カラテ", "スモウ", "ケンドウ", "バレー", "タッキュウ", "ゴルフ", "スイエイ", "マラソン", "ボウリング", "サーフィン"] },
    { id: "home", name: "おうちの中", words: ["テーブル", "ランプ", "ソファ", "トケイ", "カガミ", "マクラ", "タンス", "カーペット", "ヤカン", "モウフ", "カーテン", "フトン", "テレビ", "ホンダナ"] },
  ],
  ko: [
    { id: "lake", name: "호숫가 풍경", words: ["개구리", "수련", "연못", "오리", "갈대", "백조", "물고기", "가재", "수달", "거북이", "비버", "왜가리", "물결", "모래섬"] },
    { id: "animals", name: "동물", words: ["호랑이", "얼룩말", "판다", "코알라", "캥거루", "원숭이", "토끼", "기린", "펭귄", "돌고래", "사자", "북극곰", "늑대", "낙타"] },
    { id: "fruit", name: "과일", words: ["사과", "망고", "포도", "레몬", "복숭아", "체리", "바나나", "오렌지", "멜론", "키위", "수박", "자두", "파파야", "코코넛"] },
    { id: "weather", name: "날씨", words: ["소나기", "함박눈", "바람", "구름", "폭풍", "맑음", "천둥", "무지개", "안개", "서리", "산들바람", "우박", "이슬비", "노을"] },
    { id: "sports", name: "스포츠", words: ["축구", "테니스", "하키", "권투", "골프", "럭비", "크리켓", "스키", "서핑", "조정", "체스", "가라테", "유도", "폴로"] },
    { id: "home", name: "집에서", words: ["식탁", "의자", "전등", "소파", "시계", "거울", "베개", "창문", "현관문", "오븐", "선반", "카펫", "주전자", "담요"] },
  ],
};
