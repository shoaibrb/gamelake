import type { Locale } from "@/lib/i18n";
import { msStrings, type MsStrings } from "../minesweeper/strings";

type Shared = Pick<
  MsStrings,
  | "easy" | "medium" | "hard" | "difficulty" | "time" | "best" | "newGame" | "playAgain" | "newBest" | "sound" | "music"
  | "daily" | "dailyTitle" | "score" | "combo" | "streak" | "level" | "hintBtn" | "hintsLeft" | "xpGained" | "levelUp"
  | "newHat" | "nextHat" | "share" | "copied" | "stars" | "hats"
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
    shareText: (n, th, time, score, streak) => `🐸 GameLake Word Search Daily #${n}: ${th}\n⏱ ${time} · ⭐ ${score} pts · 🔥 ${streak}-day streak\ngamelake.com/games/word-search/`,
    race: {
      intro: "Same grid, same words for both of you. Find them all first to win!",
      help: "Drag across a word or tap its first and last letter. Your finds are checked by the table, and the first to find every word wins.",
    },
    hop: {
      idle: ["Words are hiding in the reeds. Find them!", "Ribbit. I spy with my little eye…"],
      think: ["Try the long words first.", "Scan for an unusual letter, like Z or K."],
      nervous: ["Hmm, not that one.", "So close!"],
      happy: ["Got one! Ribbit!", "Sharp eyes!", "Another one caught!"],
      win: ["Every word found! Pond champion!", "Eagle eyes! Well, frog eyes."],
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
    shareText: (n, th, time, score, streak) => `🐸 GameLake Sopa de letras Diaria n.º ${n}: ${th}\n⏱ ${time} · ⭐ ${score} pts · 🔥 racha de ${streak} días\ngamelake.com/es/juegos/sopa-de-letras/`,
    race: {
      intro: "La misma sopa de letras para los dos. ¡Gana quien encuentre todas las palabras primero!",
      help: "Arrastra sobre una palabra o toca su primera y última letra. La mesa comprueba cada hallazgo y gana quien las encuentre todas antes.",
    },
    hop: {
      idle: ["Las palabras se esconden entre los juncos. ¡Búscalas!", "Croac. Veo, veo…"],
      think: ["Empieza por las palabras largas.", "Busca una letra rara, como Z o K."],
      nervous: ["Mmm, esa no.", "¡Casi!"],
      happy: ["¡Una más! ¡Croac!", "¡Qué vista!", "¡Atrapada!"],
      win: ["¡Todas encontradas! ¡Campeón del estanque!", "¡Ojos de águila! Bueno, de rana."],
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
    shareText: (n, th, time, score, streak) => `🐸 GameLake Caça-Palavras Diário nº ${n}: ${th}\n⏱ ${time} · ⭐ ${score} pts · 🔥 sequência de ${streak} dias\ngamelake.com/pt/jogos/caca-palavras/`,
    race: {
      intro: "O mesmo caça-palavras para os dois. Quem achar todas primeiro vence!",
      help: "Arraste sobre uma palavra ou toque na primeira e na última letra. A mesa confere cada achado, e vence quem encontrar todas primeiro.",
    },
    hop: {
      idle: ["As palavras estão escondidas no junco. Ache todas!", "Croac. Lá vamos nós…"],
      think: ["Comece pelas palavras longas.", "Procure uma letra rara, como Z ou X."],
      nervous: ["Hmm, essa não.", "Quase!"],
      happy: ["Achou uma! Croac!", "Que olho!", "Mais uma!"],
      win: ["Todas achadas! Campeão da lagoa!", "Olhos de águia! Quer dizer, de sapo."],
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
    shareText: (n, th, time, score, streak) => `🐸 GameLake Kelime Avı Günlük #${n}: ${th}\n⏱ ${time} · ⭐ ${score} puan · 🔥 ${streak} günlük seri\ngamelake.com/tr/oyunlar/kelime-avi/`,
    race: {
      intro: "İkiniz için aynı tablo, aynı kelimeler. Hepsini ilk bulan kazanır!",
      help: "Kelimenin üzerinden sürükle ya da ilk ve son harfine dokun. Her bulduğunu masa kontrol eder; tüm kelimeleri ilk bulan kazanır.",
    },
    hop: {
      idle: ["Kelimeler sazların arasında saklanıyor. Bul onları!", "Vrak. Gözlerim açık…"],
      think: ["Önce uzun kelimeleri dene.", "Ğ ya da Ş gibi farklı bir harf ara."],
      nervous: ["Hmm, o değil.", "Az kaldı!"],
      happy: ["Bir tane daha! Vrak!", "Keskin gözler!", "Yakaladın!"],
      win: ["Hepsini buldun! Gölün şampiyonu!", "Kartal gözü! Yani kurbağa gözü."],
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
    shareText: (n, th, time, score, streak) => `🐸 GameLake Mots mêlés du jour n° ${n} : ${th}\n⏱ ${time} · ⭐ ${score} pts · 🔥 série de ${streak} jours\ngamelake.com/fr/jeux/mots-meles/`,
    race: {
      intro: "La même grille et les mêmes mots pour vous deux. Le premier à tout trouver gagne !",
      help: "Glisse sur un mot ou touche sa première et sa dernière lettre. La table vérifie chaque mot trouvé, et le premier à tous les trouver gagne.",
    },
    hop: {
      idle: ["Les mots se cachent dans les roseaux. Trouvez-les !", "Croâ. Ouvrez l'œil…"],
      think: ["Commencez par les mots longs.", "Cherchez une lettre rare, comme Z ou K."],
      nervous: ["Hmm, pas celui-là.", "Presque !"],
      happy: ["Un de plus ! Croâ !", "Bien vu !", "Attrapé !"],
      win: ["Tous trouvés ! Champion de la mare !", "Des yeux de lynx ! Enfin, de grenouille."],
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
    shareText: (n, th, time, score, streak) => `🐸 GameLake Wortsuche Tagesrätsel #${n}: ${th}\n⏱ ${time} · ⭐ ${score} Pkt. · 🔥 ${streak}-Tage-Serie\ngamelake.com/de/spiele/wortsuche/`,
    race: {
      intro: "Dasselbe Gitter, dieselben Wörter für euch beide. Wer zuerst alle findet, gewinnt!",
      help: "Zieh über ein Wort oder tippe auf seinen ersten und letzten Buchstaben. Der Tisch prüft jeden Fund, und wer zuerst alle Wörter hat, gewinnt.",
    },
    hop: {
      idle: ["Die Wörter verstecken sich im Schilf. Finde sie!", "Quak. Ich sehe was, was du nicht siehst…"],
      think: ["Fang mit den langen Wörtern an.", "Such nach seltenen Buchstaben wie Z oder Ü."],
      nervous: ["Hmm, das war's nicht.", "Knapp daneben!"],
      happy: ["Noch eins! Quak!", "Adlerauge!", "Erwischt!"],
      win: ["Alle gefunden! Teich-Champion!", "Adleraugen! Na ja, Froschaugen."],
      lost: ["Probieren wir ein anderes.", "Nochmal?"],
    },
  },
};

export const wsStrings: Record<Locale, WsStrings> = Object.fromEntries(
  (Object.keys(own) as Locale[]).map((l) => [l, { ...msStrings[l], ...own[l] }]),
) as unknown as Record<Locale, WsStrings>;
