import type { Locale } from "@/lib/i18n";
import { msStrings, type MsStrings } from "../minesweeper/strings";
import type { Lesson } from "./engine";

type Shared = Pick<
  MsStrings,
  | "easy" | "medium" | "hard" | "difficulty" | "time" | "best" | "newGame" | "playAgain" | "newBest" | "sound" | "music"
  | "daily" | "dailyTitle" | "score" | "combo" | "streak" | "level" | "hintBtn" | "hintsLeft" | "xpGained" | "levelUp"
  | "newHat" | "nextHat" | "share" | "copied" | "stars" | "hats" | "teachBtn" | "moreBtn"
>;

type Own = {
  won: string;
  help: string;
  dailyDone: string;
  next: string;
  words: string;
  found: (n: number, of: number) => string;
  theme: string;
  hintSay: string;
  shareText: (n: number, theme: string, time: string, score: number, streak: number) => string;
  hop: { idle: string[]; think: string[]; nervous: string[]; happy: string[]; win: string[]; lost: string[] };
  /** Race mode (online): same grid for both players. */
  race: { intro: string; help: string };
};

export type WsStrings = Shared & Own;

const own: Record<Locale, Own> = {
  en: {
    won: "All words found!",
    help: "Drag across a word to circle it, or tap its first and last letter. Words can run in any direction on Hard.",
    dailyDone: "Today's word search is done. New one at midnight.",
    next: "Next puzzle",
    words: "Words",
    found: (n, of) => `${n} of ${of} found`,
    theme: "Theme",
    hintSay: "Look where I'm pointing. A word starts right there!",
    shareText: (n, th, time, score, streak) => `GameLake Word Search Daily #${n}: ${th}\n⏱ ${time} · ⭐ ${score} pts · 🔥 ${streak}-day streak\ngamelake.com/games/word-search/`,
    race: {
      intro: "Same grid, same words for both of you. Find them all first to win!",
      help: "Drag across a word or tap its first and last letter. Your finds are checked by the table, and the first to find every word wins.",
    },
    hop: {
      idle: ["Words are hiding in the reeds. Find them!", "I spy with my little eye…"],
      think: ["Try the long words first.", "Scan for an unusual letter, like Z or K."],
      nervous: ["Hmm, not that one.", "So close!"],
      happy: ["Got one!", "Sharp eyes!", "Another one caught!"],
      win: ["Every word found! Field-notes champion!", "Eagle eyes! Well, turtle eyes."],
      lost: ["Let's try another.", "Again?"],
    },
  },
  es: {
    won: "¡Todas encontradas!",
    help: "Arrastra sobre una palabra o toca su primera y última letra. En Difícil van en cualquier dirección.",
    dailyDone: "La sopa de letras de hoy está hecha. Nueva a medianoche.",
    next: "Siguiente",
    words: "Palabras",
    found: (n, of) => `${n} de ${of}`,
    theme: "Tema",
    hintSay: "Mira donde señalo. ¡Ahí empieza una palabra!",
    shareText: (n, th, time, score, streak) => `GameLake Sopa de letras Diaria n.º ${n}: ${th}\n⏱ ${time} · ⭐ ${score} pts · 🔥 racha de ${streak} días\ngamelake.com/es/juegos/sopa-de-letras/`,
    race: {
      intro: "La misma sopa de letras para los dos. ¡Gana quien encuentre todas las palabras primero!",
      help: "Arrastra sobre una palabra o toca su primera y última letra. La mesa comprueba cada hallazgo y gana quien las encuentre todas antes.",
    },
    hop: {
      idle: ["Las palabras se esconden entre los juncos. ¡Búscalas!", "Veo, veo…"],
      think: ["Empieza por las palabras largas.", "Busca una letra rara, como Z o K."],
      nervous: ["Mmm, esa no.", "¡Casi!"],
      happy: ["¡Una más!", "¡Qué vista!", "¡Atrapada!"],
      win: ["¡Todas encontradas! ¡Campeón de las palabras!", "¡Ojos de águila! Bueno, de tortuga."],
      lost: ["Probemos otra.", "¿Otra?"],
    },
  },
  pt: {
    won: "Todas encontradas!",
    help: "Arraste sobre uma palavra ou toque na primeira e na última letra. No Difícil elas vão em qualquer direção.",
    dailyDone: "O caça-palavras de hoje está feito. Novo à meia-noite.",
    next: "Próximo",
    words: "Palavras",
    found: (n, of) => `${n} de ${of}`,
    theme: "Tema",
    hintSay: "Olhe onde estou apontando. Uma palavra começa ali!",
    shareText: (n, th, time, score, streak) => `GameLake Caça-Palavras Diário nº ${n}: ${th}\n⏱ ${time} · ⭐ ${score} pts · 🔥 sequência de ${streak} dias\ngamelake.com/pt/jogos/caca-palavras/`,
    race: {
      intro: "O mesmo caça-palavras para os dois. Quem achar todas primeiro vence!",
      help: "Arraste sobre uma palavra ou toque na primeira e na última letra. A mesa confere cada achado, e vence quem encontrar todas primeiro.",
    },
    hop: {
      idle: ["As palavras estão escondidas no junco. Ache todas!", "Lá vamos nós…"],
      think: ["Comece pelas palavras longas.", "Procure uma letra rara, como Z ou X."],
      nervous: ["Hmm, essa não.", "Quase!"],
      happy: ["Achou uma!", "Que olho!", "Mais uma!"],
      win: ["Todas achadas! Campeão das palavras!", "Olhos de águia! Quer dizer, de tartaruga."],
      lost: ["Vamos tentar outra.", "De novo?"],
    },
  },
  tr: {
    won: "Bütün kelimeler bulundu!",
    help: "Bir kelimenin üzerinden sürükle ya da ilk ve son harfine dokun. Zor'da kelimeler her yöne gidebilir.",
    dailyDone: "Bugünün kelime avı tamam. Yenisi gece yarısı.",
    next: "Sonraki",
    words: "Kelimeler",
    found: (n, of) => `${n}/${of} bulundu`,
    theme: "Tema",
    hintSay: "Gösterdiğim yere bak. Bir kelime tam orada başlıyor!",
    shareText: (n, th, time, score, streak) => `GameLake Kelime Avı Günlük #${n}: ${th}\n⏱ ${time} · ⭐ ${score} puan · 🔥 ${streak} günlük seri\ngamelake.com/tr/oyunlar/kelime-avi/`,
    race: {
      intro: "İkiniz için aynı tablo, aynı kelimeler. Hepsini ilk bulan kazanır!",
      help: "Kelimenin üzerinden sürükle ya da ilk ve son harfine dokun. Her bulduğunu masa kontrol eder; tüm kelimeleri ilk bulan kazanır.",
    },
    hop: {
      idle: ["Kelimeler sazların arasında saklanıyor. Bul onları!", "Gözlerim açık…"],
      think: ["Önce uzun kelimeleri dene.", "Ğ ya da Ş gibi farklı bir harf ara."],
      nervous: ["Hmm, o değil.", "Az kaldı!"],
      happy: ["Bir tane daha!", "Keskin gözler!", "Yakaladın!"],
      win: ["Hepsini buldun! Kelime şampiyonu!", "Kartal gözü! Yani kaplumbağa gözü."],
      lost: ["Bir tane daha deneyelim.", "Tekrar?"],
    },
  },
  fr: {
    won: "Tous les mots trouvés !",
    help: "Glissez sur un mot ou touchez sa première et sa dernière lettre. En Difficile, les mots vont dans tous les sens.",
    dailyDone: "Les mots mêlés du jour sont faits. Nouvelle grille à minuit.",
    next: "Grille suivante",
    words: "Mots",
    found: (n, of) => `${n} sur ${of}`,
    theme: "Thème",
    hintSay: "Regardez là où je montre. Un mot commence ici !",
    shareText: (n, th, time, score, streak) => `GameLake Mots mêlés du jour n° ${n} : ${th}\n⏱ ${time} · ⭐ ${score} pts · 🔥 série de ${streak} jours\ngamelake.com/fr/jeux/mots-meles/`,
    race: {
      intro: "La même grille et les mêmes mots pour vous deux. Le premier à tout trouver gagne !",
      help: "Glisse sur un mot ou touche sa première et sa dernière lettre. La table vérifie chaque mot trouvé, et le premier à tous les trouver gagne.",
    },
    hop: {
      idle: ["Les mots se cachent dans les roseaux. Trouvez-les !", "Ouvrez l'œil…"],
      think: ["Commencez par les mots longs.", "Cherchez une lettre rare, comme Z ou K."],
      nervous: ["Hmm, pas celui-là.", "Presque !"],
      happy: ["Un de plus !", "Bien vu !", "Attrapé !"],
      win: ["Tous trouvés ! Champion des mots !", "Des yeux de lynx ! Enfin, de tortue."],
      lost: ["On en essaie une autre.", "Encore ?"],
    },
  },
  de: {
    won: "Alle Wörter gefunden!",
    help: "Zieh über ein Wort oder tippe auf den ersten und letzten Buchstaben. Bei Schwer laufen Wörter in alle Richtungen.",
    dailyDone: "Die heutige Wortsuche ist geschafft. Neue um Mitternacht.",
    next: "Nächstes Rätsel",
    words: "Wörter",
    found: (n, of) => `${n} von ${of}`,
    theme: "Thema",
    hintSay: "Schau, wohin ich zeige. Da fängt ein Wort an!",
    shareText: (n, th, time, score, streak) => `GameLake Wortsuche Tagesrätsel #${n}: ${th}\n⏱ ${time} · ⭐ ${score} Pkt. · 🔥 ${streak}-Tage-Serie\ngamelake.com/de/spiele/wortsuche/`,
    race: {
      intro: "Dasselbe Gitter, dieselben Wörter für euch beide. Wer zuerst alle findet, gewinnt!",
      help: "Zieh über ein Wort oder tippe auf seinen ersten und letzten Buchstaben. Der Tisch prüft jeden Fund, und wer zuerst alle Wörter hat, gewinnt.",
    },
    hop: {
      idle: ["Die Wörter verstecken sich im Schilf. Finde sie!", "Ich sehe was, was du nicht siehst…"],
      think: ["Fang mit den langen Wörtern an.", "Such nach seltenen Buchstaben wie Z oder Ü."],
      nervous: ["Hmm, das war's nicht.", "Knapp daneben!"],
      happy: ["Noch eins!", "Adlerauge!", "Erwischt!"],
      win: ["Alle gefunden! Wörter-Champion!", "Adleraugen! Na ja, Schildkrötenaugen."],
      lost: ["Probieren wir ein anderes.", "Nochmal?"],
    },
  },
  it: {
    won: "Hai trovato tutte le parole!",
    help: "Trascina sopra una parola per cerchiarla, oppure tocca la prima e l’ultima lettera. In Difficile le parole possono andare in qualsiasi direzione.",
    dailyDone: "Il cerca parole di oggi è finito. Quello nuovo arriva a mezzanotte.",
    next: "Prossimo puzzle",
    words: "Parole",
    found: (n, of) => `${n} su ${of} trovate`,
    theme: "Tema",
    hintSay: "Guarda dove ti sto indicando. Proprio lì inizia una parola!",
    shareText: (n, th, time, score, streak) => `Cerca parole del giorno su GameLake #${n}: ${th}\n⏱ ${time} · ⭐ ${score} pt · 🔥 serie di ${streak} giorni\ngamelake.com/games/word-search/`,
    race: {
      intro: "Stessa griglia e stesse parole per tutti e due. Trovale tutte per primo e vinci!",
      help: "Trascina sopra una parola o tocca la prima e l’ultima lettera. Le parole che trovi vengono controllate dal tavolo, e vince chi le trova tutte per primo.",
    },
    hop: {
      idle: ["Le parole si nascondono tra le canne. Trovale!", "Io vedo, io vedo…"],
      think: ["Parti dalle parole lunghe.", "Cerca una lettera insolita, come Z o K."],
      nervous: ["Mmm, quella no.", "Ci sei quasi!"],
      happy: ["Una trovata!", "Occhio di falco!", "Ne hai presa un’altra!"],
      win: ["Tutte le parole trovate! Campione delle parole!", "Occhi d’aquila! Anzi, occhi di tartaruga."],
      lost: ["Proviamone un’altra.", "Ancora?"],
    },
  },
  pl: {
    won: "Wszystkie słowa znalezione!",
    help: "Przeciągnij po słowie, żeby je zakreślić, albo stuknij jego pierwszą i ostatnią literę. Na poziomie Trudny słowa mogą biec w każdą stronę.",
    dailyDone: "Dzisiejsza wykreślanka gotowa. Nowa o północy.",
    next: "Kolejna łamigłówka",
    words: "Słowa",
    found: (n, of) => `Znaleziono ${n} z ${of}`,
    theme: "Temat",
    hintSay: "Patrz, gdzie wskazuję. Właśnie tam zaczyna się słowo!",
    shareText: (n, th, time, score, streak) => `GameLake Wykreślanka dnia #${n}: ${th}\n⏱ ${time} · ⭐ ${score} pkt · 🔥 seria: ${streak}\ngamelake.com/games/word-search/`,
    race: {
      intro: "Ta sama plansza i te same słowa dla was obojga. Kto pierwszy znajdzie wszystkie, wygrywa!",
      help: "Przeciągnij po słowie albo stuknij jego pierwszą i ostatnią literę. Znalezione słowa sprawdza gra, a wygrywa ten, kto pierwszy znajdzie wszystkie.",
    },
    hop: {
      idle: ["Słowa chowają się w trzcinach. Znajdź je!", "Patrzę, patrzę… i coś widzę!"],
      think: ["Zacznij od długich słów.", "Wypatruj nietypowej litery, np. Z albo K."],
      nervous: ["Hmm, nie to.", "Prawie!"],
      happy: ["Mam jedno!", "Bystre oko!", "Kolejne złapane!"],
      win: ["Wszystkie słowa znalezione! Mistrz słów!", "Orle oko! No dobra, żółwie."],
      lost: ["Spróbujmy innej.", "Jeszcze raz?"],
    },
  },
  nl: {
    won: "Alle woorden gevonden!",
    help: "Sleep over een woord om het te omcirkelen, of tik op de eerste en de laatste letter. Bij Moeilijk kunnen woorden in elke richting lopen.",
    dailyDone: "De woordzoeker van vandaag is klaar. Om middernacht komt er een nieuwe.",
    next: "Volgende puzzel",
    words: "Woorden",
    found: (n, of) => `${n} van ${of} gevonden`,
    theme: "Thema",
    hintSay: "Kijk waar ik naartoe wijs. Daar begint een woord!",
    shareText: (n, th, time, score, streak) => `GameLake Woordzoeker Dagelijks #${n}: ${th}\n⏱ ${time} · ⭐ ${score} ptn · 🔥 reeks van ${streak} dagen\ngamelake.com/games/word-search/`,
    race: {
      intro: "Hetzelfde raster en dezelfde woorden voor jullie allebei. Wie ze als eerste allemaal vindt, wint!",
      help: "Sleep over een woord of tik op de eerste en de laatste letter. Wat je vindt, wordt door de tafel gecontroleerd. Wie als eerste alle woorden vindt, wint.",
    },
    hop: {
      idle: ["Er zitten woorden verstopt in het riet. Zoek ze!", "Ik zie, ik zie wat jij niet ziet…"],
      think: ["Begin met de lange woorden.", "Zoek naar een bijzondere letter, zoals de Z of de K."],
      nervous: ["Hmm, die niet.", "Bijna!"],
      happy: ["Gevonden!", "Scherpe ogen!", "Alweer eentje!"],
      win: ["Alle woorden gevonden! Woordkampioen!", "Arendsogen! Nou ja, schildpadogen."],
      lost: ["Laten we een andere proberen.", "Nog een keer?"],
    },
  },
  sv: {
    won: "Alla ord hittade!",
    help: "Dra över ett ord för att ringa in det, eller tryck på första och sista bokstaven. På Svår kan orden gå åt alla håll.",
    dailyDone: "Dagens ordletare är klar. Nästa kommer vid midnatt.",
    next: "Nästa pussel",
    words: "Ord",
    found: (n, of) => `${n} av ${of} hittade`,
    theme: "Tema",
    hintSay: "Titta var jag pekar. Ett ord börjar precis där!",
    shareText: (n, th, time, score, streak) => `GameLake Ordletare Dagligen #${n}: ${th}\n⏱ ${time} · ⭐ ${score} p · 🔥 ${streak} dagars svit\ngamelake.com/spel/ordletare/`,
    race: {
      intro: "Samma rutnät och samma ord för er båda. Hitta alla först för att vinna!",
      help: "Dra över ett ord eller tryck på första och sista bokstaven. Dina fynd kontrolleras av bordet, och den som först hittar alla ord vinner.",
    },
    hop: {
      idle: ["Orden gömmer sig i vassen. Hitta dem!", "Jag ser, jag ser något…"],
      think: ["Börja med de långa orden.", "Leta efter en ovanlig bokstav, som Z eller K."],
      nervous: ["Hmm, inte det där.", "Så nära!"],
      happy: ["Där satt en!", "Skarpa ögon!", "Ännu ett i håven!"],
      win: ["Alla ord hittade! Ordmästare!", "Örnögon! Eller ja, sköldpaddsögon."],
      lost: ["Vi tar ett till.", "Igen?"],
    },
  },
  ja: {
    won: "全部見つけた！",
    help: "ことばをなぞって丸をつけるか、最初と最後の文字をタップしてください。「むずかしい」では、ことばがどの方向にも並びます。",
    dailyDone: "今日のことば探しはクリアです。新しい問題は0時に更新されます。",
    next: "次のパズル",
    words: "ことば",
    found: (n, of) => `${of}個中${n}個発見`,
    theme: "テーマ",
    hintSay: "ここに注目！ことばがここから始まりますよ。",
    shareText: (n, th, time, score, streak) => `GameLake ことば探し デイリー #${n}：${th}\n⏱ ${time} · ⭐ ${score}点 · 🔥 ${streak}日連続\ngamelake.com/games/kotoba-sagashi/`,
    race: {
      intro: "同じ盤面、同じことばで対戦です。先に全部見つけた人の勝ち！",
      help: "ことばをなぞるか、最初と最後の文字をタップしてください。見つけたことばはテーブルで確認され、先に全部見つけた人が勝ちです。",
    },
    hop: {
      idle: ["ことばがアシの間にかくれているよ。見つけてね！", "むむ、どこかな…"],
      think: ["長いことばから探してみよう。", "「ズ」や「ヌ」みたいな珍しい文字に注目！"],
      nervous: ["うーん、それじゃないみたい。", "おしい！"],
      happy: ["見つけた！", "するどい目！", "また一つゲット！"],
      win: ["全部見つけた！ことばのチャンピオンだね！", "鷹の目…いや、カメの目だね！"],
      lost: ["別のでやってみよう。", "もう一回？"],
    },
  },
  ko: {
    won: "단어를 모두 찾았어요!",
    help: "단어 위를 드래그해서 동그라미를 치거나, 첫 글자와 마지막 글자를 탭하세요. 어려움에서는 단어가 어느 방향으로든 놓일 수 있어요.",
    dailyDone: "오늘의 단어 찾기를 끝냈어요. 자정에 새 퍼즐이 나와요.",
    next: "다음 퍼즐",
    words: "단어",
    found: (n, of) => `${of}개 중 ${n}개 찾음`,
    theme: "주제",
    hintSay: "내가 가리키는 곳을 봐. 바로 거기서 단어가 시작해!",
    shareText: (n, th, time, score, streak) => `GameLake 단어 찾기 데일리 #${n}: ${th}\n⏱ ${time} · ⭐ ${score}점 · 🔥 ${streak}일 연속\ngamelake.com/games/word-search/`,
    race: {
      intro: "두 사람 모두 같은 판, 같은 단어예요. 먼저 다 찾으면 이겨요!",
      help: "단어 위를 드래그하거나 첫 글자와 마지막 글자를 탭하세요. 찾은 단어는 테이블이 확인하고, 모든 단어를 먼저 찾은 사람이 이겨요.",
    },
    hop: {
      idle: ["갈대 사이에 단어가 숨어 있어. 찾아봐!", "어디 보자, 어디 숨었나…"],
      think: ["긴 단어부터 찾아봐.", "흔하지 않은 글자를 먼저 찾아봐."],
      nervous: ["음, 그건 아니야.", "아깝다!"],
      happy: ["하나 찾았다!", "눈이 날카롭네!", "또 하나 잡았어!"],
      win: ["단어를 다 찾았어! 단어 챔피언!", "독수리 눈이네! 아니, 거북이 눈인가."],
      lost: ["다른 걸로 해 보자.", "한 번 더?"],
    },
  },
};

// merged on first use, one language at a time: a game page loads its own language only (src/lib/localeSlices.ts)
const merged: Partial<Record<Locale, WsStrings>> = {};
export const wsStrings = new Proxy({} as Record<Locale, WsStrings>, {
  get: (_, l) => (merged[l as Locale] ??= { ...msStrings[l as Locale], ...own[l as Locale] } as WsStrings),
});

/** "Teach me": how to spot one hidden word. The direction family is only named on a second ask ("dir"). */
export const wsTeach: Record<Locale, (l: Lesson) => string> = {
  en: (l) => {
    const n = l.count === 1 ? "only once" : `only ${l.count} times`;
    const fam = { across: "across (sideways)", down: "up or down", diagonal: "on a diagonal" }[l.family];
    const each = l.count === 1 ? "that" : "each";
    switch (l.kind) {
      case "first": return `Hunt for ${l.word}. It starts with ${l.first}, and ${l.first} shows up ${n} in the grid. Find ${each} ${l.first}, then check all 8 directions around it. I've circled where it starts!`;
      case "rare": return `Hunt for ${l.word}. Don't scan for its first letter: look for ${l.letter}, its rarest letter, which shows up ${n}. Check around ${each} ${l.letter} in all 8 directions. The circle marks where ${l.word} starts, with ${l.first}.`;
      case "double": return `Hunt for ${l.word}. Look for its double ${l.letter}${l.letter}: two of the same letter side by side stand out in a grid. Then check all 8 directions. The circle marks its first letter, ${l.first}.`;
      case "dir": return `Still hiding? ${l.word} runs ${fam} from the circled ${l.first}. Look only that way and follow it letter by letter!`;
    }
  },
  es: (l) => {
    const n = l.count === 1 ? "solo una vez" : `solo ${l.count} veces`;
    const fam = { across: "en horizontal", down: "en vertical", diagonal: "en diagonal" }[l.family];
    const each = l.count === 1 ? "esa" : "cada";
    switch (l.kind) {
      case "first": return `Busca ${l.word}. Empieza por ${l.first}, y la ${l.first} sale ${n} en la sopa. Encuentra ${each} ${l.first} y mira en las 8 direcciones a su alrededor. ¡He marcado con un círculo dónde empieza!`;
      case "rare": return `Busca ${l.word}. No busques su primera letra: busca la ${l.letter}, su letra más rara, que sale ${n}. Mira alrededor de ${each} ${l.letter} en las 8 direcciones. El círculo marca dónde empieza ${l.word}, con la ${l.first}.`;
      case "double": return `Busca ${l.word}. Fíjate en su doble ${l.letter}${l.letter}: dos letras iguales juntas destacan en la sopa. Luego mira en las 8 direcciones. El círculo marca su primera letra, la ${l.first}.`;
      case "dir": return `¿Sigue escondida? ${l.word} va ${fam} desde la ${l.first} del círculo. Mira solo en esa dirección y síguela letra a letra.`;
    }
  },
  pt: (l) => {
    const n = l.count === 1 ? "só uma vez" : `só ${l.count} vezes`;
    const fam = { across: "na horizontal", down: "na vertical", diagonal: "na diagonal" }[l.family];
    const each = l.count === 1 ? "esse" : "cada";
    switch (l.kind) {
      case "first": return `Procure ${l.word}. Começa com ${l.first}, e o ${l.first} aparece ${n} no caça-palavras. Ache ${each} ${l.first} e olhe nas 8 direções em volta. Marquei com um círculo onde começa!`;
      case "rare": return `Procure ${l.word}. Não procure a primeira letra: procure o ${l.letter}, a letra mais rara dela, que aparece ${n}. Olhe em volta de ${each} ${l.letter} nas 8 direções. O círculo marca onde ${l.word} começa, com ${l.first}.`;
      case "double": return `Procure ${l.word}. Repare no ${l.letter}${l.letter} duplo: duas letras iguais lado a lado chamam atenção. Depois olhe nas 8 direções. O círculo marca a primeira letra, ${l.first}.`;
      case "dir": return `Ainda escondida? ${l.word} vai ${fam} a partir do ${l.first} do círculo. Olhe só nessa direção e siga letra por letra!`;
    }
  },
  tr: (l) => {
    const n = l.count === 1 ? "yalnızca bir kez" : `yalnızca ${l.count} kez`;
    const fam = { across: "yatay", down: "dikey", diagonal: "çapraz" }[l.family];
    const each = l.count === 1 ? "O" : "Her";
    switch (l.kind) {
      case "first": return `${l.word} kelimesini ara. ${l.first} harfiyle başlıyor ve ${l.first} tabloda ${n} geçiyor. ${each} ${l.first} harfini bul, sonra çevresindeki 8 yöne bak. Başladığı yeri daireyle işaretledim!`;
      case "rare": return `${l.word} kelimesini ara. İlk harfine değil, en nadir harfi olan ${l.letter} harfine bak: tabloda ${n} geçiyor. ${each} ${l.letter} harfinin çevresine 8 yönde bak. Daire, ${l.word} kelimesinin ${l.first} ile başladığı yeri gösteriyor.`;
      case "double": return `${l.word} kelimesini ara. İçindeki çift ${l.letter}${l.letter} harfine bak: yan yana iki aynı harf tabloda hemen göze çarpar. Sonra 8 yöne bak. Daire, ilk harfi olan ${l.first} harfini gösteriyor.`;
      case "dir": return `Hâlâ saklanıyor mu? ${l.word}, dairedeki ${l.first} harfinden ${fam} gidiyor. Sadece o yöne bak ve harf harf takip et!`;
    }
  },
  fr: (l) => {
    const n = l.count === 1 ? "une seule fois" : `seulement ${l.count} fois`;
    const fam = { across: "à l'horizontale", down: "à la verticale", diagonal: "en diagonale" }[l.family];
    const each = l.count === 1 ? "ce" : "chaque";
    switch (l.kind) {
      case "first": return `Cherchez ${l.word}. Il commence par ${l.first}, et le ${l.first} apparaît ${n} dans la grille. Trouvez ${each} ${l.first}, puis regardez dans les 8 directions autour. J'ai entouré l'endroit où il commence !`;
      case "rare": return `Cherchez ${l.word}. Ne cherchez pas sa première lettre : cherchez le ${l.letter}, sa lettre la plus rare, qui apparaît ${n}. Regardez autour de ${each} ${l.letter} dans les 8 directions. Le cercle marque le début de ${l.word}, avec ${l.first}.`;
      case "double": return `Cherchez ${l.word}. Repérez son double ${l.letter}${l.letter} : deux lettres identiques côte à côte se voient tout de suite. Puis regardez dans les 8 directions. Le cercle marque sa première lettre, ${l.first}.`;
      case "dir": return `Toujours caché ? ${l.word} part du ${l.first} entouré et file ${fam}. Regardez seulement dans ce sens et suivez-le lettre par lettre !`;
    }
  },
  de: (l) => {
    const n = l.count === 1 ? "nur einmal" : `nur ${l.count}-mal`;
    const fam = { across: "waagerecht", down: "senkrecht", diagonal: "schräg" }[l.family];
    const each = l.count === 1 ? "dieses" : "jedes";
    switch (l.kind) {
      case "first": return `Such ${l.word}. Es fängt mit ${l.first} an, und ${l.first} kommt ${n} im Gitter vor. Finde ${each} ${l.first} und schau in alle 8 Richtungen drumherum. Ich hab den Anfang eingekreist!`;
      case "rare": return `Such ${l.word}. Such nicht den ersten Buchstaben, sondern ${l.letter}, den seltensten: Er kommt ${n} vor. Schau rund um ${each} ${l.letter} in alle 8 Richtungen. Der Kreis zeigt, wo ${l.word} anfängt, mit ${l.first}.`;
      case "double": return `Such ${l.word}. Achte auf das doppelte ${l.letter}${l.letter}: Zwei gleiche Buchstaben nebeneinander fallen sofort auf. Dann schau in alle 8 Richtungen. Der Kreis zeigt den ersten Buchstaben, ${l.first}.`;
      case "dir": return `Immer noch versteckt? ${l.word} läuft vom eingekreisten ${l.first} aus ${fam}. Schau nur in diese Richtung und folge ihm Buchstabe für Buchstabe!`;
    }
  },
  it: (l) => {
    const n = l.count === 1 ? "una sola volta" : `solo ${l.count} volte`;
    const fam = { across: "in orizzontale", down: "in verticale", diagonal: "in diagonale" }[l.family];
    const each = l.count === 1 ? "quella" : "ognuna di queste";
    switch (l.kind) {
      case "first": return `Cerca ${l.word}. Comincia con ${l.first}, e nella griglia ${l.first} compare ${n}. Trova ${each} ${l.first}, poi controlla tutte e 8 le direzioni intorno. Ho cerchiato il punto da cui parte!`;
      case "rare": return `Cerca ${l.word}. Non cercare la prima lettera: cerca ${l.letter}, la sua lettera più rara, che compare ${n}. Controlla intorno a ${each} ${l.letter} in tutte e 8 le direzioni. Il cerchio segna dove inizia ${l.word}, con ${l.first}.`;
      case "double": return `Cerca ${l.word}. Cerca la doppia ${l.letter}${l.letter}: due lettere uguali vicine si notano subito in una griglia. Poi controlla tutte e 8 le direzioni. Il cerchio segna la sua prima lettera, ${l.first}.`;
      case "dir": return `Si nasconde ancora? ${l.word} va ${fam} a partire dalla ${l.first} cerchiata. Guarda solo in quella direzione e seguila lettera dopo lettera!`;
    }
  },
  pl: (l) => {
    const n = l.count === 1 ? "tylko raz" : `tylko ${l.count} razy`;
    const fam = { across: "poziomo", down: "pionowo (w górę lub w dół)", diagonal: "po przekątnej" }[l.family];
    const each = l.count === 1 ? "tę literę" : "każdą taką literę";
    switch (l.kind) {
      case "first": return `Szukaj słowa ${l.word}. Zaczyna się od ${l.first}, a litera ${l.first} pojawia się w planszy ${n}. Znajdź ${each}, a potem sprawdź od niej wszystkie 8 kierunków. Kółko pokazuje, gdzie słowo się zaczyna!`;
      case "rare": return `Szukaj słowa ${l.word}. Nie wypatruj pierwszej litery, tylko ${l.letter}, najrzadszej w tym słowie, która pojawia się ${n}. Znajdź ${each} i sprawdź od niej wszystkie 8 kierunków. Kółko pokazuje, gdzie ${l.word} się zaczyna, czyli literę ${l.first}.`;
      case "double": return `Szukaj słowa ${l.word}. Wypatruj podwójnego ${l.letter}${l.letter}: dwie takie same litery obok siebie rzucają się w oczy na planszy. Potem sprawdź wszystkie 8 kierunków. Kółko oznacza pierwszą literę, ${l.first}.`;
      case "dir": return `Wciąż się chowa? ${l.word} biegnie ${fam} od zakreślonej litery ${l.first}. Patrz tylko w tę stronę i idź literka po literce!`;
    }
  },
  nl: (l) => {
    const n = l.count === 1 ? "maar één keer" : `maar ${l.count} keer`;
    const fam = { across: "horizontaal", down: "omhoog of omlaag", diagonal: "diagonaal" }[l.family];
    const each = l.count === 1 ? "die" : "elke";
    switch (l.kind) {
      case "first": return `Zoek ${l.word}. Het woord begint met ${l.first}, en de ${l.first} komt ${n} voor in het rooster. Zoek ${each} ${l.first} op en kijk dan in alle 8 richtingen eromheen. Ik heb omcirkeld waar het begint!`;
      case "rare": return `Zoek ${l.word}. Zoek niet naar de eerste letter, maar naar de ${l.letter}, de zeldzaamste letter, die ${n} voorkomt. Kijk bij ${each} ${l.letter} in alle 8 richtingen. De cirkel markeert waar ${l.word} begint, bij de ${l.first}.`;
      case "double": return `Zoek ${l.word}. Let op de dubbele ${l.letter}${l.letter}: twee dezelfde letters naast elkaar vallen op in een rooster. Kijk dan in alle 8 richtingen. De cirkel markeert de eerste letter, de ${l.first}.`;
      case "dir": return `Nog niet gevonden? ${l.word} loopt ${fam} vanaf de omcirkelde ${l.first}. Kijk alleen die kant op en volg het letter voor letter!`;
    }
  },
  sv: (l) => {
    const n = l.count === 1 ? "bara en gång" : `bara ${l.count} gånger`;
    const fam = { across: "i sidled", down: "uppåt eller nedåt", diagonal: "diagonalt" }[l.family];
    const each = l.count === 1 ? "den enda" : "varje";
    switch (l.kind) {
      case "first": return `Leta efter ${l.word}. Ordet börjar på ${l.first}, och ${l.first} finns ${n} i rutnätet. Hitta ${each} ${l.first} och kolla sedan alla 8 riktningar runt ${l.first}. Jag har ringat in där det börjar!`;
      case "rare": return `Leta efter ${l.word}. Spana inte efter första bokstaven, utan efter ${l.letter}, ordets ovanligaste bokstav, som finns ${n}. Kolla alla 8 riktningar runt ${each} ${l.letter}. Ringen markerar var ${l.word} börjar, med ${l.first}.`;
      case "double": return `Leta efter ${l.word}. Titta efter dubbla ${l.letter}${l.letter}: två likadana bokstäver bredvid varandra sticker ut i ett rutnät. Kolla sedan alla 8 riktningar. Ringen markerar första bokstaven, ${l.first}.`;
      case "dir": return `Gömmer det sig fortfarande? ${l.word} går ${fam} från den inringade bokstaven ${l.first}. Titta bara åt det hållet och följ ordet bokstav för bokstav!`;
    }
  },
  ja: (l) => {
    const n = l.count === 1 ? "1個だけ" : `${l.count}個だけ`;
    const fam = { across: "横方向", down: "縦方向（上か下）", diagonal: "斜め方向" }[l.family];
    const each = l.count === 1 ? "その" : "それぞれの";
    switch (l.kind) {
      case "first": return `${l.word}を探しましょう。最初の文字は「${l.first}」で、グリッドの中に「${l.first}」は${n}あります。${each}「${l.first}」のまわりを8方向すべて調べてみましょう。始まりの位置に丸をつけておきました！`;
      case "rare": return `${l.word}を探しましょう。最初の文字ではなく、いちばん数の少ない文字「${l.letter}」を探します。この文字は${n}あります。${each}「${l.letter}」のまわりを8方向すべて調べてみましょう。丸は${l.word}の始まり「${l.first}」の位置です。`;
      case "double": return `${l.word}を探しましょう。同じ文字が並ぶ「${l.letter}${l.letter}」に注目です。グリッドの中では目立ちます。見つけたら8方向を調べましょう。丸は最初の文字「${l.first}」の位置です。`;
      case "dir": return `まだ見つかりませんか？${l.word}は丸をつけた「${l.first}」から${fam}にのびています。その向きだけを、一文字ずつたどってみましょう！`;
    }
  },
  ko: (l) => {
    const n = l.count === 1 ? "딱 한 번" : `딱 ${l.count}번`;
    const fam = { across: "가로(옆)", down: "위나 아래", diagonal: "대각선" }[l.family];
    const each = l.count === 1 ? "그" : "각각의";
    switch (l.kind) {
      case "first": return `${l.word}을(를) 찾아봐. ${l.first}(으)로 시작하는데, ${l.first}은(는) 판에 ${n} 나와. ${each} ${l.first}을(를) 찾고 주변 8방향을 다 살펴봐. 시작하는 곳에 동그라미 쳐 뒀어!`;
      case "rare": return `${l.word}을(를) 찾아봐. 첫 글자 말고 ${n} 나오는 가장 드문 글자 ${l.letter}을(를) 찾아. ${each} ${l.letter} 주변 8방향을 살펴봐. 동그라미는 ${l.word}이(가) 시작하는 ${l.first}에 쳐 뒀어.`;
      case "double": return `${l.word}을(를) 찾아봐. 같은 글자가 두 번 이어진 ${l.letter}${l.letter}을(를) 찾아: 나란히 붙은 같은 글자는 판에서 눈에 잘 띄거든. 그다음 8방향을 다 살펴봐. 동그라미는 첫 글자 ${l.first}에 있어.`;
      case "dir": return `아직 못 찾았어? ${l.word}은(는) 동그라미 친 ${l.first}에서 ${fam} 방향으로 이어져. 그쪽만 보고 한 글자씩 따라가 봐!`;
    }
  },
};
