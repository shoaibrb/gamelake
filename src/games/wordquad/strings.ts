import type { Locale } from "@/lib/i18n";

/** Text for Word Guess Quad. Shared Word Guess text (keyboard, "not in list", Teach me lessons) comes from wordguess/strings. */
export type WqStrings = {
  /** Mode tabs. */
  four: string;
  eight: string;
  help: (boards: number, tries: number) => string;
  /** Stat label: boards solved. */
  solved: string;
  /** Screen-reader name of a board. */
  boardName: (n: number) => string;
  /** Teach me: which board the tip is about, put before the Word Guess lesson. */
  boardTip: (n: number) => string;
  boardDone: (n: number) => string;
  wonTitle: (boards: number) => string;
  wonBody: (tries: number) => string;
  lostTitle: string;
  lostBody: (missed: number) => string;
  /** End card cell label for the words. */
  words: string;
  hop: {
    start: (boards: number) => string;
    warm: string[];
    cold: string[];
    last: string;
    lost: string;
  };
};

export const wqStrings: Record<Locale, WqStrings> = {
  en: {
    four: "4 words",
    eight: "8 words",
    help: (b, n) =>
      `Find ${b} hidden 5-letter words at once. Every guess goes on all the boards, and each board colours it for its own word: orange = right letter in the right spot, teal = in that word but in another spot. You have ${n} tries for all ${b}.`,
    solved: "Solved",
    boardName: (n) => `Board ${n}`,
    boardTip: (n) => `Board ${n}:`,
    boardDone: (n) => `Board ${n} solved!`,
    wonTitle: (b) => `All ${b} words found!`,
    wonBody: (n) => `You solved every board in ${n} tries.`,
    lostTitle: "Out of tries",
    lostBody: (k) => (k === 1 ? "One word got away. Here are the answers:" : `${k} words got away. Here are the answers:`),
    words: "Words",
    hop: {
      start: (b) => `${b} words, one keyboard. Pick a starting word with common letters!`,
      warm: ["Nice, that lit up a few boards!", "Good guess, the colours are piling up.", "Getting closer on several boards."],
      cold: ["Not much there. Those letters are out on most boards.", "A quiet row, but now you know what to skip."],
      last: "Last try! Pick the board you can still solve.",
      lost: "So close! The next set is waiting.",
    },
  },
  es: {
    four: "4 palabras",
    eight: "8 palabras",
    help: (b, n) =>
      `Encuentra ${b} palabras ocultas de 5 letras a la vez. Cada intento va a todos los tableros y cada uno lo colorea según su propia palabra: naranja = letra en su sitio, turquesa = está en esa palabra pero en otro sitio. Tienes ${n} intentos para las ${b}.`,
    solved: "Resueltas",
    boardName: (n) => `Tablero ${n}`,
    boardTip: (n) => `Tablero ${n}:`,
    boardDone: (n) => `¡Tablero ${n} resuelto!`,
    wonTitle: (b) => `¡Encontraste las ${b} palabras!`,
    wonBody: (n) => `Resolviste todos los tableros en ${n} intentos.`,
    lostTitle: "Sin intentos",
    lostBody: (k) => (k === 1 ? "Se escapó una palabra. Estas eran las respuestas:" : `Se escaparon ${k} palabras. Estas eran las respuestas:`),
    words: "Palabras",
    hop: {
      start: (b) => `${b} palabras, un solo teclado. ¡Empieza con una palabra de letras comunes!`,
      warm: ["¡Bien, eso iluminó varios tableros!", "Buen intento, ya hay muchos colores.", "Te acercas en varios tableros."],
      cold: ["Poca cosa. Esas letras no están en casi ningún tablero.", "Una fila tranquila, pero ya sabes qué letras evitar."],
      last: "¡Último intento! Ve a por el tablero que aún puedes resolver.",
      lost: "¡Casi! El siguiente grupo te espera.",
    },
  },
  pt: {
    four: "4 palavras",
    eight: "8 palavras",
    help: (b, n) =>
      `Descubra ${b} palavras secretas de 5 letras ao mesmo tempo. Cada palpite vai para todos os tabuleiros, e cada um pinta conforme a sua palavra: laranja = letra no lugar certo, turquesa = está nessa palavra, mas em outro lugar. Você tem ${n} tentativas para as ${b}.`,
    solved: "Resolvidas",
    boardName: (n) => `Tabuleiro ${n}`,
    boardTip: (n) => `Tabuleiro ${n}:`,
    boardDone: (n) => `Tabuleiro ${n} resolvido!`,
    wonTitle: (b) => `Você achou as ${b} palavras!`,
    wonBody: (n) => `Você resolveu todos os tabuleiros em ${n} tentativas.`,
    lostTitle: "Acabaram as tentativas",
    lostBody: (k) => (k === 1 ? "Uma palavra escapou. Estas eram as respostas:" : `${k} palavras escaparam. Estas eram as respostas:`),
    words: "Palavras",
    hop: {
      start: (b) => `${b} palavras, um só teclado. Comece com uma palavra de letras comuns!`,
      warm: ["Boa, isso acendeu vários tabuleiros!", "Bom palpite, as cores estão aparecendo.", "Você está chegando perto em vários tabuleiros."],
      cold: ["Quase nada. Essas letras não estão na maioria dos tabuleiros.", "Uma linha fraca, mas agora você sabe o que evitar."],
      last: "Última tentativa! Escolha o tabuleiro que ainda dá para resolver.",
      lost: "Quase! A próxima rodada está esperando.",
    },
  },
  tr: {
    four: "4 kelime",
    eight: "8 kelime",
    help: (b, n) =>
      `Aynı anda ${b} gizli 5 harfli kelimeyi bul. Her tahmin tüm tahtalara gider ve her tahta onu kendi kelimesine göre boyar: turuncu = harf doğru yerde, turkuaz = o kelimede var ama başka yerde. ${b} kelimenin hepsi için ${n} hakkın var.`,
    solved: "Çözülen",
    boardName: (n) => `${n}. tahta`,
    boardTip: (n) => `${n}. tahta:`,
    boardDone: (n) => `${n}. tahta çözüldü!`,
    wonTitle: (b) => `${b} kelimenin hepsini buldun!`,
    wonBody: (n) => `Tüm tahtaları ${n} denemede çözdün.`,
    lostTitle: "Hakların bitti",
    lostBody: (k) => (k === 1 ? "Bir kelime kaçtı. Cevaplar şunlardı:" : `${k} kelime kaçtı. Cevaplar şunlardı:`),
    words: "Kelimeler",
    hop: {
      start: (b) => `${b} kelime, tek klavye. Sık kullanılan harfleri olan bir kelimeyle başla!`,
      warm: ["Güzel, birkaç tahta birden yandı!", "İyi tahmin, renkler çoğalıyor.", "Birkaç tahtada yaklaşıyorsun."],
      cold: ["Pek bir şey çıkmadı. Bu harfler çoğu tahtada yok.", "Sakin bir satır ama artık neyi eleyeceğini biliyorsun."],
      last: "Son hak! Hâlâ çözebileceğin tahtaya odaklan.",
      lost: "Az kalmıştı! Sıradaki set seni bekliyor.",
    },
  },
  fr: {
    four: "4 mots",
    eight: "8 mots",
    help: (b, n) =>
      `Trouvez ${b} mots cachés de 5 lettres en même temps. Chaque essai va sur toutes les grilles, et chacune le colore selon son propre mot : orange = bonne lettre à la bonne place, turquoise = dans ce mot mais ailleurs. Vous avez ${n} essais pour les ${b}.`,
    solved: "Trouvés",
    boardName: (n) => `Grille ${n}`,
    boardTip: (n) => `Grille ${n} :`,
    boardDone: (n) => `Grille ${n} résolue !`,
    wonTitle: (b) => `Les ${b} mots sont trouvés !`,
    wonBody: (n) => `Vous avez résolu toutes les grilles en ${n} essais.`,
    lostTitle: "Plus d'essais",
    lostBody: (k) => (k === 1 ? "Un mot vous a échappé. Voici les réponses :" : `${k} mots vous ont échappé. Voici les réponses :`),
    words: "Mots",
    hop: {
      start: (b) => `${b} mots, un seul clavier. Commencez par un mot aux lettres courantes !`,
      warm: ["Bien, ça a éclairé plusieurs grilles !", "Bon essai, les couleurs s'accumulent.", "Vous vous rapprochez sur plusieurs grilles."],
      cold: ["Pas grand-chose. Ces lettres sont absentes de la plupart des grilles.", "Une ligne calme, mais vous savez quoi éviter."],
      last: "Dernier essai ! Visez la grille que vous pouvez encore résoudre.",
      lost: "Presque ! La prochaine série vous attend.",
    },
  },
  de: {
    four: "4 Wörter",
    eight: "8 Wörter",
    help: (b, n) =>
      `Finde ${b} versteckte Wörter mit 5 Buchstaben gleichzeitig. Jeder Versuch landet auf allen Feldern, und jedes färbt ihn nach seinem eigenen Wort: Orange = richtiger Buchstabe am richtigen Platz, Türkis = in diesem Wort, aber woanders. Du hast ${n} Versuche für alle ${b}.`,
    solved: "Gelöst",
    boardName: (n) => `Feld ${n}`,
    boardTip: (n) => `Feld ${n}:`,
    boardDone: (n) => `Feld ${n} gelöst!`,
    wonTitle: (b) => `Alle ${b} Wörter gefunden!`,
    wonBody: (n) => `Du hast alle Felder in ${n} Versuchen gelöst.`,
    lostTitle: "Keine Versuche mehr",
    lostBody: (k) => (k === 1 ? "Ein Wort ist dir entwischt. Das waren die Lösungen:" : `${k} Wörter sind dir entwischt. Das waren die Lösungen:`),
    words: "Wörter",
    hop: {
      start: (b) => `${b} Wörter, eine Tastatur. Fang mit einem Wort aus häufigen Buchstaben an!`,
      warm: ["Schön, das hat mehrere Felder aufleuchten lassen!", "Guter Versuch, die Farben häufen sich.", "Auf mehreren Feldern kommst du näher."],
      cold: ["Nicht viel dabei. Diese Buchstaben fehlen auf den meisten Feldern.", "Eine ruhige Zeile, aber jetzt weißt du, was du weglassen kannst."],
      last: "Letzter Versuch! Nimm das Feld, das du noch lösen kannst.",
      lost: "Knapp! Die nächste Runde wartet.",
    },
  },
  it: {
    four: "4 parole",
    eight: "8 parole",
    help: (b, n) =>
      `Trova ${b} parole nascoste di 5 lettere nello stesso momento. Ogni tentativo va su tutte le griglie e ognuna lo colora secondo la sua parola: arancione = lettera al posto giusto, verde acqua = in quella parola ma in un altro posto. Hai ${n} tentativi per tutte e ${b}.`,
    solved: "Risolte",
    boardName: (n) => `Griglia ${n}`,
    boardTip: (n) => `Griglia ${n}:`,
    boardDone: (n) => `Griglia ${n} risolta!`,
    wonTitle: (b) => `Hai trovato tutte e ${b} le parole!`,
    wonBody: (n) => `Hai risolto tutte le griglie in ${n} tentativi.`,
    lostTitle: "Tentativi finiti",
    lostBody: (k) => (k === 1 ? "Ti è sfuggita una parola. Ecco le soluzioni:" : `Ti sono sfuggite ${k} parole. Ecco le soluzioni:`),
    words: "Parole",
    hop: {
      start: (b) => `${b} parole, una sola tastiera. Comincia con una parola dalle lettere comuni!`,
      warm: ["Bene, si sono accese diverse griglie!", "Buon tentativo, i colori aumentano.", "Ti stai avvicinando su più griglie."],
      cold: ["Poca roba. Queste lettere mancano nella maggior parte delle griglie.", "Una riga tranquilla, ma ora sai cosa evitare."],
      last: "Ultimo tentativo! Punta sulla griglia che puoi ancora risolvere.",
      lost: "Per poco! Il prossimo gruppo ti aspetta.",
    },
  },
  pl: {
    four: "4 słowa",
    eight: "8 słów",
    help: (b, n) =>
      `Znajdź ${b} ukryte 5-literowe słowa naraz. Każda próba trafia na wszystkie plansze, a każda koloruje ją według swojego słowa: pomarańczowy = litera na dobrym miejscu, turkusowy = jest w tym słowie, ale gdzie indziej. Masz ${n} prób na wszystkie.`,
    solved: "Rozwiązane",
    boardName: (n) => `Plansza ${n}`,
    boardTip: (n) => `Plansza ${n}:`,
    boardDone: (n) => `Plansza ${n} rozwiązana!`,
    wonTitle: () => `Wszystkie słowa znalezione!`,
    wonBody: (n) => `Wszystkie plansze rozwiązane w ${n} próbach.`,
    lostTitle: "Koniec prób",
    lostBody: (k) => (k === 1 ? "Jedno słowo uciekło. Oto odpowiedzi:" : `Uciekło słów: ${k}. Oto odpowiedzi:`),
    words: "Słowa",
    hop: {
      start: (b) => `Słowa: ${b}, klawiatura: jedna. Zacznij od słowa z częstymi literami!`,
      warm: ["Super, kilka plansz się rozświetliło!", "Dobra próba, kolorów przybywa.", "Zbliżasz się na kilku planszach."],
      cold: ["Niewiele. Tych liter nie ma na większości plansz.", "Spokojny rząd, ale już wiesz, czego unikać."],
      last: "Ostatnia próba! Celuj w planszę, którą jeszcze da się rozwiązać.",
      lost: "Prawie! Kolejny zestaw czeka.",
    },
  },
};
