import type { Locale } from "@/lib/i18n";
import { msStrings, type MsStrings } from "../minesweeper/strings";

/** Shared game chrome (levels, hats, sharing, sound…) comes from the Minesweeper strings. */
type Shared = Pick<
  MsStrings,
  | "easy" | "medium" | "hard" | "difficulty" | "time" | "best" | "newGame" | "playAgain" | "newBest" | "sound" | "music"
  | "daily" | "dailyTitle" | "score" | "combo" | "streak" | "level" | "hintBtn" | "hintsLeft" | "xpGained" | "levelUp"
  | "newHat" | "nextHat" | "share" | "copied" | "stars" | "hats"
>;

type Own = {
  won: string;
  lost: string;
  lostBody: string;
  help: string;
  dailyDone: string;
  next: string;
  notes: string;
  erase: string;
  undo: string;
  mistakes: string;
  numberPad: string;
  remaining: (d: number, n: number) => string;
  cell: (r: number, c: number, v: string) => string;
  empty: string;
  unit: { row: string; col: string; box: string };
  hintNaked: (d: number) => string;
  hintHidden: (d: number, unit: string) => string;
  hintForced: (d: number) => string;
  shareText: (n: number, diff: string, time: string, score: number, mistakes: number, streak: number) => string;
  hop: { idle: string[]; think: string[]; nervous: string[]; happy: string[]; win: string[]; lost: string[] };
};

export type SuStrings = Shared & Own;

const own: Record<Locale, Own> = {
  en: {
    won: "Solved!",
    lost: "Out of lives",
    lostBody: "Three mistakes and the lake wins this one. Take a breath and try again.",
    help: "Pick a square, then a number. Turn on Notes to pencil in options. Arrow keys and 1–9 work too.",
    dailyDone: "Today's Sudoku is solved. New puzzle at midnight.",
    next: "Next puzzle",
    notes: "Notes",
    erase: "Erase",
    undo: "Undo",
    mistakes: "Mistakes",
    numberPad: "Numbers",
    remaining: (d, n) => `${d}, ${n} left`,
    cell: (r, c, v) => `Row ${r}, column ${c}, ${v}`,
    empty: "empty",
    unit: { row: "row", col: "column", box: "box" },
    hintNaked: (d) => `Only ${d} fits in this square: every other number is already in its row, column or box.`,
    hintHidden: (d, u) => `This ${u} needs a ${d}, and this is the only square where it can go.`,
    hintForced: (d) => `This one's tricky, so here's a ${d} to get you moving.`,
    shareText: (n, diff, time, score, m, streak) => `🐸 GameLake Sudoku Daily #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · ❌ ${m} · 🔥 ${streak}-day streak\ngamelake.com/games/sudoku/`,
    hop: {
      idle: ["Pick a square. I'll keep score!", "Ribbit. Numbers make me happy."],
      think: ["Look for a row that's nearly full.", "Which number is missing in that box?"],
      nervous: ["Oops! That number's already nearby.", "Careful, one more slip and we're soaked!"],
      happy: ["Row complete! Ribbit!", "Look at you go!", "That box is done!"],
      win: ["Solved it! Pond genius!", "Every number in its place. Wow!"],
      lost: ["Three slips… let's try again.", "The numbers got us this time. Rematch?"],
    },
  },
  es: {
    won: "¡Resuelto!",
    lost: "Sin vidas",
    lostBody: "Tres errores y el lago gana esta vez. Respira y vuelve a intentarlo.",
    help: "Elige una casilla y luego un número. Activa Notas para apuntar opciones. También funcionan las flechas y 1–9.",
    dailyDone: "El Sudoku de hoy está resuelto. Nuevo puzzle a medianoche.",
    next: "Siguiente",
    notes: "Notas",
    erase: "Borrar",
    undo: "Deshacer",
    mistakes: "Errores",
    numberPad: "Números",
    remaining: (d, n) => `${d}, quedan ${n}`,
    cell: (r, c, v) => `Fila ${r}, columna ${c}, ${v}`,
    empty: "vacía",
    unit: { row: "fila", col: "columna", box: "caja" },
    hintNaked: (d) => `Aquí solo cabe el ${d}: los demás números ya están en su fila, columna o caja.`,
    hintHidden: (d, u) => `Esta ${u} necesita un ${d}, y esta es la única casilla posible.`,
    hintForced: (d) => `Esta es difícil, así que aquí tienes un ${d} para seguir.`,
    shareText: (n, diff, time, score, m, streak) => `🐸 GameLake Sudoku Diario n.º ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · ❌ ${m} · 🔥 racha de ${streak} días\ngamelake.com/es/juegos/sudoku/`,
    hop: {
      idle: ["Elige una casilla. ¡Yo llevo la cuenta!", "Croac. Los números me hacen feliz."],
      think: ["Busca una fila casi llena.", "¿Qué número falta en esa caja?"],
      nervous: ["¡Ups! Ese número ya está cerca.", "Cuidado, un error más y nos mojamos."],
      happy: ["¡Fila completa! ¡Croac!", "¡Qué ritmo!", "¡Caja terminada!"],
      win: ["¡Resuelto! ¡Genio del estanque!", "Cada número en su sitio. ¡Guau!"],
      lost: ["Tres errores… otra vez.", "Los números ganaron esta vez. ¿Revancha?"],
    },
  },
  pt: {
    won: "Resolvido!",
    lost: "Sem vidas",
    lostBody: "Três erros e o lago venceu desta vez. Respire e tente de novo.",
    help: "Escolha um quadrado e depois um número. Ative Notas para anotar opções. As setas e 1–9 também funcionam.",
    dailyDone: "O Sudoku de hoje está resolvido. Novo desafio à meia-noite.",
    next: "Próximo",
    notes: "Notas",
    erase: "Apagar",
    undo: "Desfazer",
    mistakes: "Erros",
    numberPad: "Números",
    remaining: (d, n) => `${d}, faltam ${n}`,
    cell: (r, c, v) => `Linha ${r}, coluna ${c}, ${v}`,
    empty: "vazio",
    unit: { row: "linha", col: "coluna", box: "caixa" },
    hintNaked: (d) => `Só o ${d} cabe aqui: os outros números já estão na linha, coluna ou caixa.`,
    hintHidden: (d, u) => `Esta ${u} precisa de um ${d}, e este é o único quadrado possível.`,
    hintForced: (d) => `Essa é difícil, então aqui vai um ${d} para continuar.`,
    shareText: (n, diff, time, score, m, streak) => `🐸 GameLake Sudoku Diário nº ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · ❌ ${m} · 🔥 sequência de ${streak} dias\ngamelake.com/pt/jogos/sudoku/`,
    hop: {
      idle: ["Escolha um quadrado. Eu marco os pontos!", "Croac. Números me deixam feliz."],
      think: ["Procure uma linha quase cheia.", "Que número falta nessa caixa?"],
      nervous: ["Opa! Esse número já está por perto.", "Cuidado, mais um erro e a gente se molha!"],
      happy: ["Linha completa! Croac!", "Que ritmo!", "Caixa pronta!"],
      win: ["Resolvido! Gênio da lagoa!", "Cada número no lugar. Uau!"],
      lost: ["Três erros… vamos de novo.", "Os números venceram desta vez. Revanche?"],
    },
  },
  tr: {
    won: "Çözüldü!",
    lost: "Can kalmadı",
    lostBody: "Üç hata, bu sefer göl kazandı. Derin bir nefes al ve tekrar dene.",
    help: "Bir kare seç, sonra bir sayı. Seçenekleri yazmak için Notlar'ı aç. Ok tuşları ve 1–9 da çalışır.",
    dailyDone: "Bugünün Sudoku'su çözüldü. Yeni bulmaca gece yarısı.",
    next: "Sonraki",
    notes: "Notlar",
    erase: "Sil",
    undo: "Geri al",
    mistakes: "Hata",
    numberPad: "Sayılar",
    remaining: (d, n) => `${d}, ${n} kaldı`,
    cell: (r, c, v) => `Satır ${r}, sütun ${c}, ${v}`,
    empty: "boş",
    unit: { row: "satır", col: "sütun", box: "kutu" },
    hintNaked: (d) => `Buraya sadece ${d} sığar: diğer sayılar zaten satırında, sütununda veya kutusunda var.`,
    hintHidden: (d, u) => `Bu ${u} bir ${d} istiyor ve gidebileceği tek kare burası.`,
    hintForced: (d) => `Bu biraz zor, devam etmen için işte bir ${d}.`,
    shareText: (n, diff, time, score, m, streak) => `🐸 GameLake Sudoku Günlük #${n} (${diff})\n⏱ ${time} · ⭐ ${score} puan · ❌ ${m} · 🔥 ${streak} günlük seri\ngamelake.com/tr/oyunlar/sudoku/`,
    hop: {
      idle: ["Bir kare seç. Puanları ben tutarım!", "Vrak. Sayılar beni mutlu eder."],
      think: ["Neredeyse dolu bir satır ara.", "O kutuda hangi sayı eksik?"],
      nervous: ["Hops! O sayı zaten yakınlarda.", "Dikkat, bir hata daha ve ıslanırız!"],
      happy: ["Satır tamam! Vrak!", "Harika gidiyorsun!", "O kutu bitti!"],
      win: ["Çözdün! Gölün dâhisi!", "Her sayı yerinde. Vay!"],
      lost: ["Üç hata… bir daha deneyelim.", "Bu sefer sayılar kazandı. Rövanş?"],
    },
  },
  fr: {
    won: "Résolu !",
    lost: "Plus de vies",
    lostBody: "Trois erreurs, le lac gagne cette fois. Respirez et réessayez.",
    help: "Choisissez une case, puis un chiffre. Activez Notes pour noter des options. Les flèches et 1–9 marchent aussi.",
    dailyDone: "Le Sudoku du jour est résolu. Nouvelle grille à minuit.",
    next: "Grille suivante",
    notes: "Notes",
    erase: "Effacer",
    undo: "Annuler",
    mistakes: "Erreurs",
    numberPad: "Chiffres",
    remaining: (d, n) => `${d}, encore ${n}`,
    cell: (r, c, v) => `Ligne ${r}, colonne ${c}, ${v}`,
    empty: "vide",
    unit: { row: "ligne", col: "colonne", box: "région" },
    hintNaked: (d) => `Seul le ${d} va ici : les autres chiffres sont déjà dans sa ligne, sa colonne ou sa région.`,
    hintHidden: (d, u) => `Cette ${u} a besoin d'un ${d}, et c'est la seule case possible.`,
    hintForced: (d) => `Celle-ci est coriace, voici un ${d} pour avancer.`,
    shareText: (n, diff, time, score, m, streak) => `🐸 GameLake Sudoku du jour n° ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · ❌ ${m} · 🔥 série de ${streak} jours\ngamelake.com/fr/jeux/sudoku/`,
    hop: {
      idle: ["Choisissez une case. Je compte les points !", "Croâ. Les chiffres me rendent heureux."],
      think: ["Cherchez une ligne presque pleine.", "Quel chiffre manque dans cette région ?"],
      nervous: ["Oups ! Ce chiffre est déjà à côté.", "Attention, encore une erreur et on est trempés !"],
      happy: ["Ligne complète ! Croâ !", "Quel rythme !", "Région terminée !"],
      win: ["Résolu ! Génie de la mare !", "Chaque chiffre à sa place. Waouh !"],
      lost: ["Trois erreurs… on recommence.", "Les chiffres ont gagné cette fois. Revanche ?"],
    },
  },
  de: {
    won: "Gelöst!",
    lost: "Keine Leben mehr",
    lostBody: "Drei Fehler, diesmal gewinnt der See. Durchatmen und nochmal versuchen.",
    help: "Wähle ein Feld, dann eine Zahl. Mit Notizen kannst du Kandidaten eintragen. Pfeiltasten und 1–9 gehen auch.",
    dailyDone: "Das heutige Sudoku ist gelöst. Neues Rätsel um Mitternacht.",
    next: "Nächstes Rätsel",
    notes: "Notizen",
    erase: "Löschen",
    undo: "Rückgängig",
    mistakes: "Fehler",
    numberPad: "Zahlen",
    remaining: (d, n) => `${d}, noch ${n}`,
    cell: (r, c, v) => `Zeile ${r}, Spalte ${c}, ${v}`,
    empty: "leer",
    unit: { row: "Zeile", col: "Spalte", box: "Block" },
    hintNaked: (d) => `Hier passt nur die ${d}: alle anderen Zahlen stehen schon in Zeile, Spalte oder Block.`,
    hintHidden: (d, u) => `Diese ${u} braucht eine ${d}, und das ist das einzige mögliche Feld.`,
    hintForced: (d) => `Das ist knifflig, hier ist eine ${d}, damit es weitergeht.`,
    shareText: (n, diff, time, score, m, streak) => `🐸 GameLake Sudoku Tagesrätsel #${n} (${diff})\n⏱ ${time} · ⭐ ${score} Pkt. · ❌ ${m} · 🔥 ${streak}-Tage-Serie\ngamelake.com/de/spiele/sudoku/`,
    hop: {
      idle: ["Wähl ein Feld. Ich zähle die Punkte!", "Quak. Zahlen machen mich glücklich."],
      think: ["Such eine fast volle Zeile.", "Welche Zahl fehlt in dem Block?"],
      nervous: ["Hoppla! Die Zahl ist schon in der Nähe.", "Vorsicht, noch ein Fehler und wir werden nass!"],
      happy: ["Zeile fertig! Quak!", "Du bist super im Flow!", "Block erledigt!"],
      win: ["Gelöst! Teich-Genie!", "Jede Zahl an ihrem Platz. Wow!"],
      lost: ["Drei Fehler… nochmal.", "Diesmal haben die Zahlen gewonnen. Revanche?"],
    },
  },
};

export const suStrings: Record<Locale, SuStrings> = Object.fromEntries(
  (Object.keys(own) as Locale[]).map((l) => [l, { ...msStrings[l], ...own[l] }]),
) as unknown as Record<Locale, SuStrings>;
