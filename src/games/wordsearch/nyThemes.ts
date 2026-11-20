import type { Locale } from "@/lib/i18n";
import type { Theme } from "./words";

/**
 * New Year Word Search (variant page "wordsearch-newyear"): New Year's Eve, fireworks and the party food,
 * written like the other lists (uppercase, the language's own word-search spelling, 10 letters at most).
 */
export const nyThemes: Record<Locale, Theme[]> = {
  en: [
    { id: "nye", name: "New Year's Eve", words: ["COUNTDOWN", "MIDNIGHT", "CONFETTI", "PARTY", "TOAST", "CHEERS", "BALLOONS", "CLOCK", "SPARKLER", "STREAMERS", "HATS", "DANCE", "KISS", "JANUARY"] },
    { id: "fireworks", name: "Fireworks", words: ["ROCKET", "SPARKS", "BURST", "BOOM", "GLITTER", "FUSE", "FLASH", "SHOWER", "STAR", "GOLD", "SMOKE", "CRACKLE", "WHISTLE", "FOUNTAIN"] },
    { id: "wishes", name: "New beginnings", words: ["GOALS", "HOPES", "WISHES", "FRESH", "START", "PLANS", "DREAMS", "LUCK", "FUTURE", "CHANGE", "HABITS", "JOURNAL", "CALENDAR", "PROMISE"] },
    { id: "food", name: "Party food", words: ["SNACKS", "PUNCH", "CAKE", "GRAPES", "CHEESE", "PIZZA", "NACHOS", "CHIPS", "POPCORN", "CUPCAKE", "FONDUE", "PRETZELS", "MOCKTAIL", "TRUFFLES"] },
  ],
  es: [
    { id: "nye", name: "Nochevieja", words: ["MEDIANOCHE", "CAMPANADAS", "UVAS", "BRINDIS", "FIESTA", "CONFETI", "GLOBOS", "RELOJ", "BAILE", "ABRAZO", "DESEOS", "ENERO", "CUENTA", "MATASUEGRA"] },
    { id: "fireworks", name: "Fuegos artificiales", words: ["COHETE", "CHISPAS", "BENGALA", "TRUENO", "ESTRELLA", "DORADO", "MECHA", "DESTELLO", "LLUVIA", "HUMO", "PETARDO", "SILBIDO", "FUENTE", "CIELO"] },
    { id: "wishes", name: "Año nuevo", words: ["METAS", "SUEÑOS", "SUERTE", "PLANES", "FUTURO", "CAMBIO", "INICIO", "ESPERANZA", "PROPOSITO", "AGENDA", "DIARIO", "HABITOS", "VIAJE", "MALETA"] },
    { id: "food", name: "Cena de fin de año", words: ["PAVO", "PONCHE", "BACALAO", "ROMERITOS", "TAMALES", "PASTEL", "QUESO", "TURRON", "BOTANA", "CANAPES", "CORDERO", "MARISCO", "SIDRA", "TOSTADAS"] },
  ],
  pt: [
    { id: "nye", name: "Réveillon", words: ["MEIANOITE", "VIRADA", "CONTAGEM", "BRINDE", "FESTA", "CONFETE", "BALOES", "RELOGIO", "DANÇA", "ABRAÇO", "PRAIA", "BRANCO", "JANEIRO", "ONDAS"] },
    { id: "fireworks", name: "Fogos de artifício", words: ["FOGUETE", "FAISCA", "ESTOURO", "ESTRELA", "DOURADO", "PAVIO", "CLARAO", "CHUVA", "FUMAÇA", "ROJAO", "ASSOBIO", "CASCATA", "CEU", "BRILHO"] },
    { id: "wishes", name: "Ano-Novo", words: ["METAS", "SONHOS", "SORTE", "PLANOS", "FUTURO", "MUDANÇA", "INICIO", "ESPERANÇA", "PROMESSA", "AGENDA", "DIARIO", "HABITOS", "VIAGEM", "PAZ"] },
    { id: "food", name: "Ceia da virada", words: ["LENTILHA", "ROMA", "UVAS", "PERU", "TENDER", "FAROFA", "LOMBO", "SALPICAO", "PUDIM", "PAVE", "CASTANHA", "NOZES", "PANETONE", "TORTA"] },
  ],
  tr: [
    { id: "nye", name: "Yılbaşı gecesi", words: ["GERİSAYIM", "GECEYARISI", "KUTLAMA", "PARTİ", "KONFETİ", "BALON", "SAAT", "DANS", "DİLEK", "SARILMA", "OCAK", "TAKVİM", "ŞAPKA", "MÜZİK"] },
    { id: "fireworks", name: "Havai fişek", words: ["ROKET", "KIVILCIM", "PATLAMA", "YILDIZ", "ALTIN", "FİTİL", "IŞIK", "PARILTI", "DUMAN", "MAYTAP", "ISLIK", "ŞELALE", "GÖKYÜZÜ", "RENK"] },
    { id: "wishes", name: "Yeni yıl", words: ["HEDEF", "HAYAL", "ŞANS", "PLAN", "GELECEK", "UMUT", "BAŞLANGIÇ", "DEĞİŞİM", "SÖZ", "AJANDA", "GÜNLÜK", "ALIŞKANLIK", "SEYAHAT", "SAĞLIK"] },
    { id: "food", name: "Yılbaşı sofrası", words: ["HİNDİ", "PASTA", "KESTANE", "NAR", "MANDALİNA", "KURABİYE", "BÖREK", "SALATA", "MEZE", "PİLAV", "LOKUM", "BAKLAVA", "FINDIK", "ÇİKOLATA"] },
  ],
  fr: [
    { id: "nye", name: "Réveillon", words: ["MINUIT", "DECOMPTE", "COTILLONS", "TOAST", "FETE", "CONFETTIS", "BALLONS", "HORLOGE", "DANSE", "BISOUS", "VOEUX", "JANVIER", "SERPENTIN", "CHAPEAU"] },
    { id: "fireworks", name: "Feu d'artifice", words: ["FUSEE", "ETINCELLE", "GERBE", "BOUQUET", "ETOILE", "DORE", "MECHE", "ECLAIR", "PLUIE", "FUMEE", "PETARD", "SIFFLET", "FONTAINE", "CIEL"] },
    { id: "wishes", name: "Nouvelle année", words: ["OBJECTIFS", "REVES", "CHANCE", "PROJETS", "AVENIR", "CHANGEMENT", "DEBUT", "ESPOIR", "PROMESSE", "AGENDA", "JOURNAL", "HABITUDES", "VOYAGE", "SANTE"] },
    { id: "food", name: "Repas du réveillon", words: ["HUITRES", "SAUMON", "FOIEGRAS", "CANAPES", "FROMAGE", "GALETTE", "CHOCOLAT", "MACARONS", "BLINIS", "CREVETTES", "DINDE", "FONDUE", "RACLETTE", "TRUFFES"] },
  ],
  de: [
    { id: "nye", name: "Silvester", words: ["COUNTDOWN", "NACHT", "PARTY", "KONFETTI", "GIRLANDE", "ANSTOSSEN", "PROST", "UHR", "TANZ", "WÜNSCHE", "JANUAR", "BLEI", "GLÜCKSKLEE", "SEKT"] },
    { id: "fireworks", name: "Feuerwerk", words: ["RAKETE", "FUNKEN", "BÖLLER", "FACKEL", "STERN", "GOLD", "LUNTE", "BLITZ", "REGEN", "RAUCH", "KNALL", "PFEIFEN", "FONTÄNE", "HIMMEL"] },
    { id: "wishes", name: "Neues Jahr", words: ["ZIELE", "TRÄUME", "GLÜCK", "PLÄNE", "ZUKUNFT", "WANDEL", "ANFANG", "HOFFNUNG", "VORSATZ", "KALENDER", "TAGEBUCH", "REISE", "GESUNDHEIT", "FRIEDEN"] },
    { id: "food", name: "Silvesterbuffet", words: ["RACLETTE", "FONDUE", "BERLINER", "SALAT", "WÜRSTCHEN", "KÄSE", "BOWLE", "PUNSCH", "LINSEN", "BREZEL", "KUCHEN", "CHIPS", "HÄPPCHEN", "TRÜFFEL"] },
  ],
  it: [
    { id: "nye", name: "Capodanno", words: ["MEZZANOTTE", "CONTO", "BRINDISI", "FESTA", "CORIANDOLI", "PALLONCINI", "OROLOGIO", "BALLO", "BACIO", "AUGURI", "GENNAIO", "VEGLIONE", "ROSSO", "MUSICA"] },
    { id: "fireworks", name: "Fuochi d'artificio", words: ["RAZZO", "SCINTILLE", "BOTTO", "STELLA", "ORO", "MICCIA", "LAMPO", "PIOGGIA", "FUMO", "PETARDO", "FISCHIO", "FONTANA", "CIELO", "BAGLIORE"] },
    { id: "wishes", name: "Anno nuovo", words: ["OBIETTIVI", "SOGNI", "FORTUNA", "PROGETTI", "FUTURO", "INIZIO", "SPERANZA", "PROMESSA", "AGENDA", "DIARIO", "ABITUDINI", "VIAGGIO", "SALUTE", "PACE"] },
    { id: "food", name: "Cenone di Capodanno", words: ["LENTICCHIE", "DATTERI", "FICHI", "PANETTONE", "PANDORO", "SPUMANTE", "UVA", "MELOGRANO", "TORRONE", "SALMONE", "CAPPONE", "TORTELLINI", "TARTINE", "FRUTTA"] },
  ],
  pl: [
    { id: "nye", name: "Sylwester", words: ["PÓŁNOC", "ODLICZANIE", "IMPREZA", "KONFETTI", "BALONY", "ZEGAR", "TOAST", "TANIEC", "ŻYCZENIA", "STYCZEŃ", "BAL", "KOTYLION", "MUZYKA", "ZABAWA"] },
    { id: "fireworks", name: "Fajerwerki", words: ["RAKIETA", "ISKRY", "WYBUCH", "ZIMNEOGNIE", "GWIAZDA", "ZŁOTO", "LONT", "BŁYSK", "DESZCZ", "DYM", "PETARDA", "GWIZD", "FONTANNA", "NIEBO"] },
    { id: "wishes", name: "Nowy Rok", words: ["CELE", "MARZENIA", "SZCZĘŚCIE", "PLANY", "PRZYSZŁOŚĆ", "ZMIANA", "POCZĄTEK", "NADZIEJA", "OBIETNICA", "KALENDARZ", "PAMIĘTNIK", "PODRÓŻ", "ZDROWIE", "SPOKÓJ"] },
    { id: "food", name: "Sylwestrowy stół", words: ["ŚLEDŹ", "SAŁATKA", "BIGOS", "KORECZKI", "SERNIK", "PĄCZKI", "KANAPKI", "BARSZCZ", "PIEROGI", "TORT", "ŻUREK", "GALARETKA", "SER", "OWOCE"] },
  ],
  nl: [
    { id: "nye", name: "Oud en nieuw", words: ["AFTELLEN", "MIDDERNACHT", "CONFETTI", "FEEST", "OLIEBOLLEN", "PROOST", "BALLONNEN", "KLOK", "STERRETJE", "SLINGERS", "HOEDJES", "DANSEN", "KUS", "JANUARI"] },
    { id: "fireworks", name: "Vuurwerk", words: ["RAKET", "VONKEN", "EXPLOSIE", "BOEM", "GLITTER", "LONT", "FLITS", "REGEN", "STER", "GOUD", "ROOK", "KNETTER", "FLUIT", "FONTEIN"] },
    { id: "wishes", name: "Nieuw begin", words: ["DOELEN", "HOOP", "WENSEN", "FRIS", "START", "PLANNEN", "DROMEN", "GELUK", "TOEKOMST", "VERANDERING", "GEWOONTES", "DAGBOEK", "KALENDER", "BELOFTE"] },
    { id: "food", name: "Feesthapjes", words: ["HAPJES", "PUNCH", "TAART", "DRUIVEN", "KAAS", "PIZZA", "NACHOS", "CHIPS", "POPCORN", "CUPCAKE", "FONDUE", "PRETZELS", "MOCKTAIL", "TRUFFELS"] },
  ],
  sv: [
    { id: "nye", name: "Nyårsafton", words: ["NEDRÄKNING", "MIDNATT", "KONFETTI", "FEST", "SKÅL", "HURRA", "BALLONGER", "KLOCKA", "TOMTEBLOSS", "SERPENTINER", "HATTAR", "DANSA", "KYSS", "JANUARI"] },
    { id: "fireworks", name: "Fyrverkerier", words: ["RAKET", "GNISTOR", "SMÄLL", "KNALL", "GLITTER", "TÄNDSNÖRE", "BLIXT", "REGN", "STJÄRNA", "GULD", "RÖK", "KNATTER", "VISSLA", "FONTÄN"] },
    { id: "wishes", name: "Nystart", words: ["MÅL", "HOPP", "ÖNSKAN", "NYTT", "START", "PLANER", "DRÖMMAR", "LYCKA", "FRAMTID", "FÖRÄNDRING", "VANOR", "DAGBOK", "KALENDER", "LÖFTE"] },
    { id: "food", name: "Festmat", words: ["SNACKS", "PUNSCH", "TÅRTA", "DRUVOR", "OST", "PIZZA", "NACHOS", "CHIPS", "POPCORN", "CUPCAKE", "FONDUE", "PRETZELS", "MOCKTAIL", "TRYFFEL"] },
  ],
  ja: [
    { id: "nye", name: "大みそか", words: ["カウントダウン", "ジョヤノカネ", "オオミソカ", "パーティー", "カンパイ", "クラッカー", "フウセン", "トケイ", "トシコシソバ", "ガンタン", "ハツモウデ", "オセチ", "ゼロジ", "ダンス"] },
    { id: "fireworks", name: "花火", words: ["ハナビ", "ヒバナ", "ロケット", "ハレツ", "ドーン", "キラキラ", "ケムリ", "ヒカリ", "スターマイン", "センコウハナビ", "ヨゾラ", "ナツマツリ", "ヒノコ", "シダレヤナギ"] },
    { id: "wishes", name: "新しい始まり", words: ["モクヒョウ", "ネガイ", "キボウ", "カキゾメ", "ミライ", "ケッシン", "ヨテイ", "チョウセン", "スタート", "ニッキ", "カレンダー", "ヤクソク", "ハツヒノデ", "シュウカン"] },
    { id: "food", name: "パーティーごはん", words: ["オードブル", "フライドポテト", "ポップコーン", "ナチョス", "チーズ", "カナッペ", "ケーキ", "ジュース", "ブドウ", "オセチ", "オモチ", "ローストチキン", "サンドイッチ", "スナック"] },
  ],
  ko: [
    { id: "nye", name: "새해 전야", words: ["카운트다운", "자정", "색종이", "파티", "건배", "축배", "풍선", "시계", "불꽃막대", "꽃가루", "고깔모자", "댄스", "제야의종", "새해"] },
    { id: "fireworks", name: "불꽃놀이", words: ["폭죽", "불꽃", "불티", "펑펑", "반짝이", "도화선", "섬광", "불꽃비", "별빛", "금빛", "연기", "타닥타닥", "휘파람", "분수"] },
    { id: "wishes", name: "새로운 시작", words: ["목표", "희망", "소원", "새출발", "시작", "계획", "다짐", "행운", "미래", "변화", "습관", "일기장", "달력", "약속"] },
    { id: "food", name: "파티 음식", words: ["과자", "펀치", "케이크", "포도", "치즈", "피자", "나초", "감자칩", "팝콘", "컵케이크", "퐁듀", "프레첼", "무알코올칵테일", "트러플초콜릿"] },
  ],
};
