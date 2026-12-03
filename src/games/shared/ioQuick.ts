import type { Locale } from "@/lib/i18n";

/**
 * io games' quick lines (Shoaib approved the "io games: players and chat inside the frame" canvas, 2 Dec 2026): four
 * fixed phrases per game, sent as an index (`{t:"quick", q}`) and read in each player's own language. Every room, public
 * ones too (nothing typed, like emotes). Keep each short: they sit on one chip and in a bubble over a player.
 */
export type IoQuickGame = "goosquad" | "kitefight" | "fireflychoir" | "shadowtag" | "dominorush";

type Lines = readonly [string, string, string, string];

export const ioQuick: Record<IoQuickGame, Record<Locale, Lines>> = {
  goosquad: {
    en: ["Cover me!", "Cut them off!", "Revive me!", "gg"],
    es: ["¡Cúbreme!", "¡Córtales el paso!", "¡Revíveme!", "gg"],
    pt: ["Me cobre!", "Corta eles!", "Me revive!", "gg"],
    tr: ["Beni koru!", "Önünü kes!", "Beni canlandır!", "gg"],
    fr: ["Couvre-moi !", "Coupe-leur la route !", "Ranime-moi !", "gg"],
    de: ["Gib mir Deckung!", "Schneid sie ab!", "Hol mich zurück!", "gg"],
    pl: ["Osłaniaj mnie!", "Odetnij ich!", "Wskrześ mnie!", "gg"],
    it: ["Coprimi!", "Tagliagli la strada!", "Rianimami!", "gg"],
    nl: ["Dek me!", "Snij ze af!", "Haal me terug!", "gg"],
    sv: ["Täck mig!", "Skär av dem!", "Väck mig!", "gg"],
    ja: ["守って!", "回り込んで!", "復活させて!", "gg"],
    ko: ["엄호해 줘!", "길을 막아!", "살려 줘!", "gg"],
  },
  kitefight: {
    en: ["Watch your neck!", "Nice cut!", "Gold spools here", "gg"],
    es: ["¡Cuida tu cuello!", "¡Buen corte!", "Carretes de oro aquí", "gg"],
    pt: ["Cuidado com o pescoço!", "Belo corte!", "Carretéis de ouro aqui", "gg"],
    tr: ["Boynuna dikkat!", "Güzel kesik!", "Altın makaralar burada", "gg"],
    fr: ["Attention à ton cou !", "Belle coupe !", "Bobines d'or ici", "gg"],
    de: ["Pass auf deinen Hals auf!", "Schöner Schnitt!", "Goldspulen hier", "gg"],
    pl: ["Uważaj na szyję!", "Ładne cięcie!", "Złote szpule tutaj", "gg"],
    it: ["Occhio al collo!", "Bel taglio!", "Rocchetti d'oro qui", "gg"],
    nl: ["Pas op je nek!", "Mooie snee!", "Gouden spoelen hier", "gg"],
    sv: ["Akta halsen!", "Snyggt skuret!", "Guldspolar här", "gg"],
    ja: ["首に気をつけて!", "ナイスカット!", "金の糸巻きここ", "gg"],
    ko: ["목줄 조심해!", "멋진 컷!", "금 실패 여기 있어", "gg"],
  },
  fireflychoir: {
    en: ["On the beat!", "Sing with me", "Watch out!", "gg"],
    es: ["¡Al ritmo!", "Canta conmigo", "¡Cuidado!", "gg"],
    pt: ["No ritmo!", "Canta comigo", "Cuidado!", "gg"],
    tr: ["Ritimde kal!", "Benimle söyle", "Dikkat!", "gg"],
    fr: ["Sur le temps !", "Chante avec moi", "Attention !", "gg"],
    de: ["Im Takt!", "Sing mit mir", "Pass auf!", "gg"],
    pl: ["W rytm!", "Śpiewaj ze mną", "Uważaj!", "gg"],
    it: ["A tempo!", "Canta con me", "Attento!", "gg"],
    nl: ["Op de maat!", "Zing met me mee", "Pas op!", "gg"],
    sv: ["I takt!", "Sjung med mig", "Akta!", "gg"],
    ja: ["リズムに合わせて!", "一緒に歌おう", "気をつけて!", "gg"],
    ko: ["박자 맞춰!", "같이 노래해", "조심해!", "gg"],
  },
  shadowtag: {
    en: ["Shade over here!", "Big one coming!", "Sunset soon", "gg"],
    es: ["¡Sombra aquí!", "¡Viene uno grande!", "Pronto anochece", "gg"],
    pt: ["Sombra aqui!", "Vem um grandão!", "O sol já vai se pôr", "gg"],
    tr: ["Gölge burada!", "Büyük biri geliyor!", "Güneş batıyor", "gg"],
    fr: ["De l'ombre ici !", "Un gros arrive !", "Bientôt le coucher du soleil", "gg"],
    de: ["Schatten hier!", "Ein Großer kommt!", "Bald geht die Sonne unter", "gg"],
    pl: ["Cień tutaj!", "Duży nadchodzi!", "Zaraz zachód słońca", "gg"],
    it: ["Ombra qui!", "Arriva uno grosso!", "Presto il tramonto", "gg"],
    nl: ["Schaduw hier!", "Er komt een grote aan!", "Zo zonsondergang", "gg"],
    sv: ["Skugga här!", "En stor kommer!", "Snart solnedgång", "gg"],
    ja: ["ここに日陰!", "大きいのが来る!", "もうすぐ日没", "gg"],
    ko: ["여기 그늘!", "큰 애 온다!", "곧 해 진다", "gg"],
  },
  dominorush: {
    en: ["Topple now!", "Wave coming!", "Packs over here", "gg"],
    es: ["¡Derriba ya!", "¡Viene una ola!", "Paquetes aquí", "gg"],
    pt: ["Derruba agora!", "Vem uma onda!", "Pacotes aqui", "gg"],
    tr: ["Şimdi devir!", "Dalga geliyor!", "Paketler burada", "gg"],
    fr: ["Fais tomber maintenant !", "Une vague arrive !", "Des paquets ici", "gg"],
    de: ["Jetzt umwerfen!", "Welle kommt!", "Pakete hier", "gg"],
    pl: ["Przewracaj teraz!", "Fala nadchodzi!", "Paczki tutaj", "gg"],
    it: ["Fai cadere ora!", "Arriva un'onda!", "Pacchi qui", "gg"],
    nl: ["Nu omgooien!", "Golf komt eraan!", "Pakjes hier", "gg"],
    sv: ["Välta nu!", "Våg på väg!", "Paket här", "gg"],
    ja: ["今倒して!", "波が来る!", "パックはここ", "gg"],
    ko: ["지금 쓰러뜨려!", "파도 온다!", "팩 여기 있어", "gg"],
  },
};
