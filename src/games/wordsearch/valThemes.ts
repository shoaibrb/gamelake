import type { Locale } from "@/lib/i18n";
import type { Theme } from "./words";

/**
 * Valentine's Word Search (variant page "wordsearch-valentine", "Sweetheart Search"): love words, a date night,
 * sweet treats and romantic gifts, written like the other lists (uppercase, the language's own word-search
 * spelling, 10 letters at most).
 */
export const valThemes: Record<Locale, Theme[]> = {
  en: [
    { id: "love", name: "Sweet nothings", words: ["SWEETHEART", "DARLING", "HONEY", "CRUSH", "ROMANCE", "KISS", "HUG", "CUDDLE", "ADORE", "BELOVED", "SOULMATE", "PARTNER", "FOREVER", "TOGETHER"] },
    { id: "date", name: "Date night", words: ["DINNER", "CANDLES", "MOVIE", "PICNIC", "DANCE", "STARS", "SUNSET", "TABLE", "MENU", "MUSIC", "WALK", "DESSERT", "BALCONY", "RESERVED"] },
    { id: "treats", name: "Sweet treats", words: ["CHOCOLATE", "TRUFFLES", "CANDY", "CUPCAKE", "COOKIES", "FUDGE", "MACARON", "BROWNIE", "STRAWBERRY", "CHERRY", "CARAMEL", "SPRINKLES", "LOLLIPOP", "PRALINE"] },
    { id: "gifts", name: "Love notes", words: ["ROSES", "CARD", "LETTER", "POEM", "RIBBON", "BOUQUET", "LOCKET", "RING", "CUPID", "ARROW", "HEARTS", "TEDDY", "PERFUME", "SERENADE"] },
  ],
  es: [
    { id: "love", name: "Palabras de amor", words: ["CARIÑO", "AMOR", "CORAZON", "BESO", "ABRAZO", "TERNURA", "PAREJA", "NOVIOS", "ROMANCE", "QUERER", "PASION", "SIEMPRE", "JUNTOS", "MIVIDA"] },
    { id: "date", name: "Noche de cita", words: ["CENA", "VELAS", "PELICULA", "PICNIC", "BAILE", "ESTRELLAS", "ATARDECER", "MESA", "MUSICA", "PASEO", "POSTRE", "BALCON", "RESERVA", "TERRAZA"] },
    { id: "treats", name: "Dulces", words: ["CHOCOLATE", "BOMBONES", "CARAMELO", "MAGDALENA", "GALLETAS", "FRESAS", "CEREZAS", "TARTA", "TURRON", "FLAN", "CHURROS", "PIRULETA", "PRALINE", "MERENGUE"] },
    { id: "gifts", name: "Detalles", words: ["ROSAS", "TARJETA", "CARTA", "POEMA", "LAZO", "RAMO", "COLGANTE", "ANILLO", "CUPIDO", "FLECHA", "PELUCHE", "PERFUME", "SERENATA", "REGALO"] },
  ],
  pt: [
    { id: "love", name: "Palavras de amor", words: ["CARINHO", "AMOR", "CORAÇAO", "BEIJO", "ABRAÇO", "PAIXAO", "NAMORADO", "NAMORADA", "ROMANCE", "QUERIDO", "XODO", "SEMPRE", "JUNTOS", "ALMAGEMEA"] },
    { id: "date", name: "Noite a dois", words: ["JANTAR", "VELAS", "FILME", "PIQUENIQUE", "DANÇA", "ESTRELAS", "PORDOSOL", "MESA", "MUSICA", "PASSEIO", "SOBREMESA", "VARANDA", "RESERVA", "LUAR"] },
    { id: "treats", name: "Docinhos", words: ["CHOCOLATE", "BOMBOM", "BRIGADEIRO", "BEIJINHO", "TRUFA", "COOKIES", "MORANGO", "CEREJA", "BOLO", "PUDIM", "QUINDIM", "PIRULITO", "CARAMELO", "PAÇOCA"] },
    { id: "gifts", name: "Presentes", words: ["ROSAS", "CARTAO", "CARTA", "POEMA", "LAÇO", "BUQUE", "COLAR", "ANEL", "CUPIDO", "FLECHA", "URSINHO", "PERFUME", "SERENATA", "ALIANÇA"] },
  ],
  tr: [
    { id: "love", name: "Aşk sözleri", words: ["SEVGİLİ", "AŞK", "KALP", "ÖPÜCÜK", "SARILMA", "TUTKU", "BİRLİKTE", "SONSUZA", "CANIM", "AŞKIM", "HAYATIM", "ROMANTİK", "SEVDA", "GÖNÜL"] },
    { id: "date", name: "Akşam yemeği", words: ["YEMEK", "MUM", "SİNEMA", "PİKNİK", "DANS", "YILDIZ", "GÜNBATIMI", "MASA", "MÜZİK", "YÜRÜYÜŞ", "TATLI", "BALKON", "REZERVE", "MEHTAP"] },
    { id: "treats", name: "Tatlılar", words: ["ÇİKOLATA", "TRÜF", "ŞEKER", "KEK", "KURABİYE", "ÇİLEK", "KİRAZ", "PASTA", "LOKUM", "BAKLAVA", "KARAMEL", "MAKARON", "BROWNİ", "PRALİN"] },
    { id: "gifts", name: "Hediyeler", words: ["GÜLLER", "KART", "MEKTUP", "ŞİİR", "KURDELE", "BUKET", "KOLYE", "YÜZÜK", "KÜPİD", "OK", "AYICIK", "PARFÜM", "SERENAT", "HEDİYE"] },
  ],
  fr: [
    { id: "love", name: "Mots doux", words: ["CHERI", "AMOUR", "COEUR", "BISOU", "CALIN", "TENDRESSE", "PASSION", "AMOUREUX", "ROMANCE", "TOUJOURS", "ENSEMBLE", "ADORER", "MONCOEUR", "COUPLE"] },
    { id: "date", name: "Soirée à deux", words: ["DINER", "BOUGIES", "CINEMA", "PIQUENIQUE", "DANSE", "ETOILES", "COUCHER", "TABLE", "MENU", "MUSIQUE", "BALADE", "DESSERT", "BALCON", "TERRASSE"] },
    { id: "treats", name: "Douceurs", words: ["CHOCOLAT", "TRUFFES", "BONBONS", "MACARONS", "COOKIES", "FRAISES", "CERISES", "GATEAU", "CARAMEL", "PRALINE", "GUIMAUVE", "SUCETTE", "MOELLEUX", "ECLAIR"] },
    { id: "gifts", name: "Mots d'amour", words: ["ROSES", "CARTE", "LETTRE", "POEME", "RUBAN", "BOUQUET", "MEDAILLON", "BAGUE", "CUPIDON", "FLECHE", "NOUNOURS", "PARFUM", "SERENADE", "CADEAU"] },
  ],
  de: [
    { id: "love", name: "Liebe Worte", words: ["SCHATZ", "LIEBE", "HERZ", "KUSS", "UMARMUNG", "ZÄRTLICH", "SEHNSUCHT", "VERLIEBT", "ROMANTIK", "FÜREWIG", "ZUSAMMEN", "LIEBLING", "PAAR", "MAUS"] },
    { id: "date", name: "Date-Abend", words: ["ESSEN", "KERZEN", "KINO", "PICKNICK", "TANZ", "STERNE", "ABENDROT", "TISCH", "MUSIK", "BUMMEL", "DESSERT", "BALKON", "TERRASSE", "MONDSCHEIN"] },
    { id: "treats", name: "Süßes", words: ["SCHOKOLADE", "PRALINEN", "TRÜFFEL", "BONBONS", "MUFFIN", "KEKSE", "ERDBEEREN", "KIRSCHEN", "TORTE", "KARAMELL", "MAKRONEN", "LOLLI", "MARZIPAN", "LEBKUCHEN"] },
    { id: "gifts", name: "Liebesgrüße", words: ["ROSEN", "KARTE", "BRIEF", "GEDICHT", "SCHLEIFE", "STRAUSS", "MEDAILLON", "RING", "AMOR", "PFEIL", "TEDDY", "PARFÜM", "STÄNDCHEN", "GESCHENK"] },
  ],
  it: [
    { id: "love", name: "Parole d'amore", words: ["TESORO", "AMORE", "CUORE", "BACIO", "ABBRACCIO", "TENEREZZA", "PASSIONE", "INNAMORATI", "ROMANTICO", "SEMPRE", "INSIEME", "COPPIA", "ANIMA", "DOLCEZZA"] },
    { id: "date", name: "Serata a due", words: ["CENA", "CANDELE", "CINEMA", "PICNIC", "BALLO", "STELLE", "TRAMONTO", "TAVOLO", "MUSICA", "PASSEGGIO", "DESSERT", "BALCONE", "TERRAZZA", "LUNA"] },
    { id: "treats", name: "Dolcetti", words: ["CIOCCOLATO", "MARZAPANE", "TARTUFI", "CARAMELLE", "BISCOTTI", "FRAGOLE", "CILIEGIE", "TORTA", "TIRAMISU", "PRALINE", "AMARETTI", "CANNOLI", "LECCALECCA", "MERINGHE"] },
    { id: "gifts", name: "Pensieri", words: ["ROSE", "BIGLIETTO", "LETTERA", "POESIA", "NASTRO", "MAZZO", "CIONDOLO", "ANELLO", "CUPIDO", "FRECCIA", "PELUCHE", "PROFUMO", "SERENATA", "REGALO"] },
  ],
  pl: [
    { id: "love", name: "Czułe słówka", words: ["KOCHANIE", "MIŁOŚĆ", "SERCE", "BUZIAK", "PRZYTULAS", "CZUŁOŚĆ", "NAMIĘTNOŚĆ", "ZAKOCHANI", "ROMANS", "ZAWSZE", "RAZEM", "SKARBIE", "PARA", "MISIU"] },
    { id: "date", name: "Randka", words: ["KOLACJA", "ŚWIECE", "KINO", "PIKNIK", "TANIEC", "GWIAZDY", "ZACHÓD", "STOLIK", "MUZYKA", "SPACER", "DESER", "BALKON", "TARAS", "KSIĘŻYC"] },
    { id: "treats", name: "Słodkości", words: ["CZEKOLADA", "PRALINKI", "TRUFLE", "CUKIERKI", "BABECZKA", "CIASTKA", "TRUSKAWKI", "WIŚNIE", "TORT", "KARMEL", "MAKARONIKI", "LIZAK", "BEZY", "SERNIK"] },
    { id: "gifts", name: "Walentynki", words: ["RÓŻE", "KARTKA", "LIST", "WIERSZ", "WSTĄŻKA", "BUKIET", "MEDALION", "NASZYJNIK", "AMOR", "STRZAŁA", "MIŚ", "PERFUMY", "SERENADA", "PREZENT"] },
  ],
  nl: [
    { id: "love", name: "Lieve woordjes", words: ["SCHATJE", "LIEFJE", "VERLIEFD", "ROMANTIEK", "KUS", "KNUFFEL", "ADOREREN", "GELIEFDE", "ZIELSVERWANT", "PARTNER", "EEUWIG", "SAMEN", "HARTJE", "KOOSNAAM"] },
    { id: "date", name: "Date night", words: ["DINER", "KAARSEN", "FILM", "PICKNICK", "DANSEN", "STERREN", "AVONDROOD", "TAFEL", "MENU", "MUZIEK", "WANDELEN", "DESSERT", "BALKON", "RESERVEREN"] },
    { id: "treats", name: "Zoete lekkernijen", words: ["CHOCOLADE", "TRUFFELS", "SNOEP", "CUPCAKE", "KOEKJES", "FUDGE", "MACARON", "BROWNIE", "AARDBEI", "KERS", "KARAMEL", "HAGELSLAG", "LOLLY", "PRALINE"] },
    { id: "gifts", name: "Liefdesbriefjes", words: ["ROZEN", "KAART", "BRIEF", "GEDICHT", "LINT", "BOEKET", "MEDAILLON", "RING", "CUPIDO", "PIJL", "HARTJES", "KNUFFELBEER", "PARFUM", "SERENADE"] },
  ],
  sv: [
    { id: "love", name: "Söta ord", words: ["KÄRESTA", "ÄLSKLING", "SMEKNAMN", "FÖRÄLSKAD", "ROMANTIK", "KYSS", "KRAM", "MYSA", "BEUNDRA", "ÄLSKAD", "SJÄLSFRÄNDE", "PARTNER", "EVIGT", "TILLSAMMANS"] },
    { id: "date", name: "Dejtkväll", words: ["MIDDAG", "LJUS", "FILM", "PICKNICK", "DANS", "STJÄRNOR", "SOLNEDGÅNG", "BORD", "MENY", "MUSIK", "PROMENAD", "EFTERRÄTT", "BALKONG", "BOKAT"] },
    { id: "treats", name: "Sötsaker", words: ["CHOKLAD", "TRYFFEL", "GODIS", "CUPCAKE", "KAKOR", "FUDGE", "MACARON", "BROWNIE", "JORDGUBBE", "KÖRSBÄR", "KARAMELL", "STRÖSSEL", "KLUBBA", "PRALIN"] },
    { id: "gifts", name: "Kärleksbrev", words: ["ROSOR", "KORT", "BREV", "DIKT", "BAND", "BUKETT", "MEDALJONG", "RING", "AMOR", "PIL", "HJÄRTAN", "NALLE", "PARFYM", "SERENAD"] },
  ],
  ja: [
    { id: "love", name: "甘いささやき", words: ["ハート", "ダーリン", "ハニー", "ロマンス", "ラブラブ", "ドキドキ", "ココロ", "コイビト", "アイシテル", "ソウルメイト", "パートナー", "エイエン", "ラブソング", "スキスキ"] },
    { id: "date", name: "夜のデート", words: ["ディナー", "キャンドル", "エイガ", "ピクニック", "ダンス", "ホシゾラ", "ユウヤケ", "テーブル", "メニュー", "オンガク", "サンポ", "デザート", "ベランダ", "ヨヤク"] },
    { id: "treats", name: "甘いスイーツ", words: ["チョコレート", "トリュフ", "キャンディ", "カップケーキ", "クッキー", "ファッジ", "マカロン", "ブラウニー", "イチゴ", "サクランボ", "キャラメル", "プリン", "ドーナツ", "プラリネ"] },
    { id: "gifts", name: "ラブレターとプレゼント", words: ["カード", "テガミ", "ポエム", "リボン", "ブーケ", "ロケット", "ユビワ", "キューピッド", "アロー", "テディベア", "コウスイ", "セレナーデ", "プレゼント", "ハナタバ"] },
  ],
  ko: [
    { id: "love", name: "달콤한 말", words: ["자기야", "내사랑", "허니", "짝사랑", "로맨스", "뽀뽀", "포옹", "꼭안기", "사랑해", "연인", "소울메이트", "애인", "영원히", "함께"] },
    { id: "date", name: "데이트하는 밤", words: ["저녁식사", "촛불", "영화", "소풍", "왈츠", "별빛", "노을", "테이블", "메뉴판", "음악", "산책", "디저트", "발코니", "예약석"] },
    { id: "treats", name: "달콤한 간식", words: ["초콜릿", "트러플", "사탕", "컵케이크", "쿠키", "퍼지", "마카롱", "브라우니", "딸기", "체리", "캐러멜", "스프링클", "막대사탕", "프랄린"] },
    { id: "gifts", name: "사랑의 편지", words: ["장미꽃", "카드", "편지", "연애시", "리본", "꽃다발", "목걸이", "반지", "큐피드", "화살", "하트", "곰인형", "향수", "세레나데"] },
  ],
};
