import type { Locale } from "@/lib/i18n";
import { msStrings, type MsStrings } from "../minesweeper/strings";
import type { UnitKind } from "./engine";

/** Shared game chrome (levels, hats, sharing, sound…) comes from the Minesweeper strings. */
type Shared = Pick<
  MsStrings,
  | "easy"
  | "medium"
  | "hard"
  | "difficulty"
  | "time"
  | "best"
  | "newGame"
  | "playAgain"
  | "newBest"
  | "sound"
  | "music"
  | "daily"
  | "dailyTitle"
  | "score"
  | "combo"
  | "streak"
  | "level"
  | "teachBtn"
  | "moreBtn"
  | "xpGained"
  | "levelUp"
  | "newHat"
  | "nextHat"
  | "share"
  | "copied"
  | "stars"
  | "hats"
>;

/** A row / column / box as a subject ("row 4") and as a place ("in row 4"). */
export type UnitText = { name: string; at: string };

type Teach = {
  unit: (kind: UnitKind, n: number) => UnitText;
  wrong: (d: number, clash: boolean) => string;
  last: (u: UnitText, d: number) => string;
  naked: (parts: { u: UnitText; ds: number[] }[], d: number) => string;
  hidden: (u: UnitText, d: number, blockers: number) => string;
  pointing: (
    from: UnitText,
    to: UnitText,
    e: number,
    unit: UnitText | null,
    d: number,
  ) => string;
  pair: (
    inU: UnitText,
    a: number,
    b: number,
    unit: UnitText | null,
    d: number,
  ) => string;
  reveal: (d: number) => string;
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** English article: "a 5", "an 8" */
const an = (d: number) => `${d === 8 ? "an" : "a"} ${d}`;
/** "1, 2 and 3" */
const list = (ds: number[], and: string) =>
  ds.length < 2
    ? ds.join("")
    : `${ds.slice(0, -1).join(", ")} ${and} ${ds[ds.length - 1]}`;
const units =
  (
    row: (n: number) => UnitText,
    col: (n: number) => UnitText,
    box: (pos: string) => UnitText,
    pos: string[],
  ) =>
  (kind: UnitKind, n: number): UnitText =>
    kind === "row" ? row(n) : kind === "col" ? col(n) : box(pos[n - 1]);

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
  /** "Teach me": Hops explains the next move. Circled = the explaining squares, dotted = a pencil-mark group. */
  teach: Teach;
  shareText: (
    n: number,
    diff: string,
    time: string,
    score: number,
    mistakes: number,
    streak: number,
  ) => string;
  /** Race mode (online): both players solve the same puzzle. */
  race: {
    intro: string;
    help: string;
    /** A full grid the table didn't accept. */
    wrong: (n: number) => string;
  };
  hop: {
    idle: string[];
    think: string[];
    nervous: string[];
    happy: string[];
    win: string[];
    lost: string[];
  };
};

export type SuStrings = Shared & Own;

const own: Record<Locale, Own> = {
  en: {
    won: "Solved!",
    lost: "Out of lives",
    lostBody:
      "Three mistakes and this page wins. Take a breath and try again.",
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
    teach: {
      unit: units(
        (n) => ({ name: `row ${n}`, at: `in row ${n}` }),
        (n) => ({ name: `column ${n}`, at: `in column ${n}` }),
        (p) => ({ name: `the ${p} box`, at: `in the ${p} box` }),
        [
          "top-left",
          "top-middle",
          "top-right",
          "middle-left",
          "center",
          "middle-right",
          "bottom-left",
          "bottom-middle",
          "bottom-right",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `This ${d} clashes with the circled ${d}. Tap Erase to clear it.`
          : `This ${d} isn't right. Tap Erase to clear it.`,
      last: (u, d) =>
        `${cap(u.name)} has every number except ${d}, so ${d} goes in its empty square.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)} has ${list(p.ds, "and")}.`).join(" ")} That leaves only ${d} for this square.`,
      hidden: (u, d, n) =>
        `${cap(u.at)}, ${d} can only go here. ${n === 1 ? `The circled ${d} blocks` : `The circled ${d}s block`} every other empty square.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)}, the ${e} has to go in one of the dotted squares, and they're all ${to.at}. So no other square ${to.at} can be ${an(e)}${unit ? `, which leaves only this spot for ${d} ${unit.at}.` : `, and this square is left with only ${d}.`}`,
      pair: (inU, a, b, unit, d) =>
        `The two dotted squares ${inU.at} can only be ${a} or ${b}, so those numbers are taken. ${unit ? `That leaves only this spot for ${d} ${unit.at}.` : `This square can't be ${a} or ${b}, so it must be ${d}.`}`,
      reveal: (d) =>
        `This one needs an advanced trick, so here's the answer: put ${an(d)} in the glowing square.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku Daily #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · ❌ ${m} · 🔥 ${streak}-day streak\ngamelake.com/games/sudoku/`,
    race: {
      intro: "Same Sudoku for both of you. First to fill the grid correctly wins!",
      help: "Same puzzle, no hints, no lives. Fill every square and the table checks your grid. Notes work as usual.",
      wrong: (n) => (n === 1 ? "1 square is wrong. Find it!" : `${n} squares are wrong. Hunt them down!`),
    },
    hop: {
      idle: [
        "Pick a square. I'll keep score!",
        "Numbers make me happy.",
      ],
      think: [
        "Look for a row that's nearly full.",
        "Which number is missing in that box?",
      ],
      nervous: [
        "Oops! That number's already nearby.",
        "Careful, one more slip and we're soaked!",
      ],
      happy: ["Row complete!", "Look at you go!", "That box is done!"],
      win: ["Solved it! Puzzle-book genius!", "Every number in its place. Wow!"],
      lost: [
        "Three slips… let's try again.",
        "The numbers got us this time. Rematch?",
      ],
    },
  },
  es: {
    won: "¡Resuelto!",
    lost: "Sin vidas",
    lostBody:
      "Tres errores y esta página gana. Respira y vuelve a intentarlo.",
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
    teach: {
      unit: units(
        (n) => ({ name: `la fila ${n}`, at: `en la fila ${n}` }),
        (n) => ({ name: `la columna ${n}`, at: `en la columna ${n}` }),
        (p) => ({ name: `la caja ${p}`, at: `en la caja ${p}` }),
        [
          "de arriba a la izquierda",
          "de arriba al centro",
          "de arriba a la derecha",
          "del centro a la izquierda",
          "del centro",
          "del centro a la derecha",
          "de abajo a la izquierda",
          "de abajo al centro",
          "de abajo a la derecha",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Este ${d} choca con el ${d} marcado. Toca Borrar para quitarlo.`
          : `Este ${d} no va aquí. Toca Borrar para quitarlo.`,
      last: (u, d) =>
        `${cap(u.name)} tiene todos los números menos el ${d}, así que el ${d} va en su casilla vacía.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)} tiene ${list(p.ds, "y")}.`).join(" ")} Solo queda el ${d} para esta casilla.`,
      hidden: (u, d, n) =>
        `${cap(u.at)}, el ${d} solo puede ir aquí. ${n === 1 ? `El ${d} marcado bloquea` : `Los ${d} marcados bloquean`} las demás casillas vacías.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)}, el ${e} tiene que ir en una de las casillas punteadas, y todas están ${to.at}. Así que ninguna otra casilla ${to.at} puede ser ${e}${unit ? `, y solo queda este sitio para el ${d} ${unit.at}.` : `, y a esta casilla solo le queda el ${d}.`}`,
      pair: (inU, a, b, unit, d) =>
        `Las dos casillas punteadas ${inU.at} solo pueden ser ${a} ${b === 8 ? "u" : "o"} ${b}, así que esos números ya están ocupados. ${unit ? `Solo queda este sitio para el ${d} ${unit.at}.` : `Esta casilla no puede ser ${a} ni ${b}, así que es ${d}.`}`,
      reveal: (d) =>
        `Esta necesita un truco avanzado, así que aquí va la respuesta: pon un ${d} en la casilla que brilla.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku Diario n.º ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · ❌ ${m} · 🔥 racha de ${streak} días\ngamelake.com/es/juegos/sudoku/`,
    race: {
      intro: "El mismo sudoku para los dos. ¡Gana quien complete bien la cuadrícula primero!",
      help: "Mismo sudoku, sin pistas ni vidas. Rellena todas las casillas y la mesa revisa tu cuadrícula. Las notas funcionan como siempre.",
      wrong: (n) => (n === 1 ? "Hay 1 casilla mal. ¡Encuéntrala!" : `Hay ${n} casillas mal. ¡A buscarlas!`),
    },
    hop: {
      idle: [
        "Elige una casilla. ¡Yo llevo la cuenta!",
        "Los números me hacen feliz.",
      ],
      think: ["Busca una fila casi llena.", "¿Qué número falta en esa caja?"],
      nervous: [
        "¡Ups! Ese número ya está cerca.",
        "Cuidado, un error más y nos mojamos.",
      ],
      happy: ["¡Fila completa!", "¡Qué ritmo!", "¡Caja terminada!"],
      win: [
        "¡Resuelto! ¡Genio de los pasatiempos!",
        "Cada número en su sitio. ¡Guau!",
      ],
      lost: [
        "Tres errores… otra vez.",
        "Los números ganaron esta vez. ¿Revancha?",
      ],
    },
  },
  pt: {
    won: "Resolvido!",
    lost: "Sem vidas",
    lostBody: "Três erros e esta página venceu. Respire e tente de novo.",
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
    teach: {
      unit: units(
        (n) => ({ name: `a linha ${n}`, at: `na linha ${n}` }),
        (n) => ({ name: `a coluna ${n}`, at: `na coluna ${n}` }),
        (p) => ({ name: `a caixa ${p}`, at: `na caixa ${p}` }),
        [
          "de cima à esquerda",
          "de cima ao meio",
          "de cima à direita",
          "do meio à esquerda",
          "do centro",
          "do meio à direita",
          "de baixo à esquerda",
          "de baixo ao meio",
          "de baixo à direita",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Este ${d} bate com o ${d} marcado. Toque em Apagar para tirá-lo.`
          : `Este ${d} não está certo. Toque em Apagar para tirá-lo.`,
      last: (u, d) =>
        `${cap(u.name)} tem todos os números menos o ${d}, então o ${d} vai no quadrado vazio.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)} tem ${list(p.ds, "e")}.`).join(" ")} Só sobra o ${d} para este quadrado.`,
      hidden: (u, d, n) =>
        `${cap(u.at)}, o ${d} só pode ir aqui. ${n === 1 ? `O ${d} marcado bloqueia` : `Os ${d} marcados bloqueiam`} os outros quadrados vazios.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)}, o ${e} tem que ir num dos quadrados pontilhados, e todos estão ${to.at}. Então nenhum outro quadrado ${to.at} pode ser ${e}${unit ? `, e só sobra este lugar para o ${d} ${unit.at}.` : `, e para este quadrado só sobra o ${d}.`}`,
      pair: (inU, a, b, unit, d) =>
        `Os dois quadrados pontilhados ${inU.at} só podem ser ${a} ou ${b}, então esses números já têm lugar. ${unit ? `Só sobra este lugar para o ${d} ${unit.at}.` : `Este quadrado não pode ser ${a} nem ${b}, então é ${d}.`}`,
      reveal: (d) =>
        `Este precisa de um truque avançado, então aqui vai a resposta: coloque um ${d} no quadrado que brilha.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku Diário nº ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · ❌ ${m} · 🔥 sequência de ${streak} dias\ngamelake.com/pt/jogos/sudoku/`,
    race: {
      intro: "O mesmo sudoku para os dois. Quem completar a grade certinho primeiro vence!",
      help: "Mesmo sudoku, sem dicas nem vidas. Preencha todas as casas e a mesa confere a sua grade. As notas funcionam como sempre.",
      wrong: (n) => (n === 1 ? "1 casa está errada. Ache ela!" : `${n} casas estão erradas. Vá atrás delas!`),
    },
    hop: {
      idle: [
        "Escolha um quadrado. Eu marco os pontos!",
        "Números me deixam feliz.",
      ],
      think: [
        "Procure uma linha quase cheia.",
        "Que número falta nessa caixa?",
      ],
      nervous: [
        "Opa! Esse número já está por perto.",
        "Cuidado, mais um erro e a gente se molha!",
      ],
      happy: ["Linha completa!", "Que ritmo!", "Caixa pronta!"],
      win: ["Resolvido! Gênio dos passatempos!", "Cada número no lugar. Uau!"],
      lost: [
        "Três erros… vamos de novo.",
        "Os números venceram desta vez. Revanche?",
      ],
    },
  },
  tr: {
    won: "Çözüldü!",
    lost: "Can kalmadı",
    lostBody:
      "Üç hata, bu sefer sayfa kazandı. Derin bir nefes al ve tekrar dene.",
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
    teach: {
      unit: units(
        (n) => ({ name: `${n}. satır`, at: `${n}. satırda` }),
        (n) => ({ name: `${n}. sütun`, at: `${n}. sütunda` }),
        (p) => ({ name: `${p} kutu`, at: `${p} kutuda` }),
        [
          "sol üst",
          "orta üst",
          "sağ üst",
          "sol orta",
          "ortadaki",
          "sağ orta",
          "sol alt",
          "orta alt",
          "sağ alt",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Bu ${d}, işaretli ${d} ile çakışıyor. Silmek için Sil'e dokun.`
          : `Bu ${d} doğru değil. Silmek için Sil'e dokun.`,
      last: (u, d) =>
        `${cap(u.at)} ${d} dışında bütün sayılar var, o yüzden ${d} sayısı boş kareye gelir.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.at)} ${list(p.ds, "ve")} var.`).join(" ")} Bu kareye geriye sadece ${d} kalıyor.`,
      hidden: (u, d, n) =>
        `${cap(u.at)} ${d} sayısı sadece buraya gidebilir. ${n === 1 ? `İşaretli ${d} sayısı` : `İşaretli ${d} sayıları`} diğer boş kareleri kapatıyor.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)} ${e} sayısı noktalı karelerden birine gitmek zorunda ve hepsi ${to.at}. Yani ${to.at} başka hiçbir kare ${e} olamaz${unit ? `; böylece ${unit.at} ${d} sayısı için tek yer burası kalıyor.` : `; böylece bu kareye sadece ${d} kalıyor.`}`,
      pair: (inU, a, b, unit, d) =>
        `${cap(inU.at)} noktalı iki kare sadece ${a} veya ${b} olabilir, yani bu sayıların yeri belli. ${unit ? `${cap(unit.at)} ${d} sayısı için tek yer burası kalıyor.` : `Bu kare ${a} veya ${b} olamaz, o yüzden ${d} olmalı.`}`,
      reveal: (d) =>
        `Bu kare ileri bir teknik istiyor, o yüzden cevabı söylüyorum: parlayan kareye ${d} yaz.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku Günlük #${n} (${diff})\n⏱ ${time} · ⭐ ${score} puan · ❌ ${m} · 🔥 ${streak} günlük seri\ngamelake.com/tr/oyunlar/sudoku/`,
    race: {
      intro: "İkiniz için aynı sudoku. Tabloyu ilk doğru dolduran kazanır!",
      help: "Aynı bulmaca; ipucu da can da yok. Bütün kareleri doldur, tabloyu masa kontrol etsin. Notlar her zamanki gibi çalışır.",
      wrong: (n) => (n === 1 ? "1 kare yanlış. Bul onu!" : `${n} kare yanlış. Hadi bul onları!`),
    },
    hop: {
      idle: [
        "Bir kare seç. Puanları ben tutarım!",
        "Sayılar beni mutlu eder.",
      ],
      think: ["Neredeyse dolu bir satır ara.", "O kutuda hangi sayı eksik?"],
      nervous: [
        "Hops! O sayı zaten yakınlarda.",
        "Dikkat, bir hata daha ve ıslanırız!",
      ],
      happy: ["Satır tamam!", "Harika gidiyorsun!", "O kutu bitti!"],
      win: ["Çözdün! Bulmaca dâhisi!", "Her sayı yerinde. Vay!"],
      lost: [
        "Üç hata… bir daha deneyelim.",
        "Bu sefer sayılar kazandı. Rövanş?",
      ],
    },
  },
  fr: {
    won: "Résolu !",
    lost: "Plus de vies",
    lostBody: "Trois erreurs, cette page gagne cette fois. Respirez et réessayez.",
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
    teach: {
      unit: units(
        (n) => ({ name: `la ligne ${n}`, at: `dans la ligne ${n}` }),
        (n) => ({ name: `la colonne ${n}`, at: `dans la colonne ${n}` }),
        (p) => ({ name: `la région ${p}`, at: `dans la région ${p}` }),
        [
          "en haut à gauche",
          "en haut au milieu",
          "en haut à droite",
          "au milieu à gauche",
          "du centre",
          "au milieu à droite",
          "en bas à gauche",
          "en bas au milieu",
          "en bas à droite",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Ce ${d} entre en conflit avec le ${d} entouré. Touchez Effacer pour l'enlever.`
          : `Ce ${d} n'est pas bon. Touchez Effacer pour l'enlever.`,
      last: (u, d) =>
        `${cap(u.name)} a tous les chiffres sauf le ${d}, donc le ${d} va dans sa case vide.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)} a ${list(p.ds, "et")}.`).join(" ")} Il ne reste que le ${d} pour cette case.`,
      hidden: (u, d, n) =>
        `${cap(u.at)}, le ${d} ne peut aller qu'ici. ${n === 1 ? `Le ${d} entouré bloque` : `Les ${d} entourés bloquent`} les autres cases vides.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)}, le ${e} doit aller dans une des cases en pointillés, et elles sont toutes ${to.at}. Donc aucune autre case ${to.at} ne peut être un ${e}${unit ? `, et il ne reste que cette place pour le ${d} ${unit.at}.` : `, et il ne reste que le ${d} pour cette case.`}`,
      pair: (inU, a, b, unit, d) =>
        `Les deux cases en pointillés ${inU.at} ne peuvent être que ${a} ou ${b}, donc ces chiffres sont pris. ${unit ? `Il ne reste que cette place pour le ${d} ${unit.at}.` : `Cette case ne peut être ni ${a} ni ${b}, donc c'est un ${d}.`}`,
      reveal: (d) =>
        `Celle-ci demande une astuce avancée, alors voici la réponse : mettez un ${d} dans la case qui brille.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku du jour n° ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · ❌ ${m} · 🔥 série de ${streak} jours\ngamelake.com/fr/jeux/sudoku/`,
    race: {
      intro: "Le même sudoku pour vous deux. Le premier à remplir la grille sans erreur gagne !",
      help: "Même grille, sans indice ni vies. Remplissez toutes les cases et la table vérifie votre grille. Les notes marchent comme d'habitude.",
      wrong: (n) => (n === 1 ? "1 case est fausse. Trouvez-la !" : `${n} cases sont fausses. À vous de les débusquer !`),
    },
    hop: {
      idle: [
        "Choisissez une case. Je compte les points !",
        "Les chiffres me rendent heureux.",
      ],
      think: [
        "Cherchez une ligne presque pleine.",
        "Quel chiffre manque dans cette région ?",
      ],
      nervous: [
        "Oups ! Ce chiffre est déjà à côté.",
        "Attention, encore une erreur et on est trempés !",
      ],
      happy: ["Ligne complète !", "Quel rythme !", "Région terminée !"],
      win: [
        "Résolu ! Génie des grilles !",
        "Chaque chiffre à sa place. Waouh !",
      ],
      lost: [
        "Trois erreurs… on recommence.",
        "Les chiffres ont gagné cette fois. Revanche ?",
      ],
    },
  },
  de: {
    won: "Gelöst!",
    lost: "Keine Leben mehr",
    lostBody:
      "Drei Fehler, diesmal gewinnt die Seite. Durchatmen und nochmal versuchen.",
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
    teach: {
      unit: units(
        (n) => ({ name: `Zeile ${n}`, at: `in Zeile ${n}` }),
        (n) => ({ name: `Spalte ${n}`, at: `in Spalte ${n}` }),
        (p) => ({ name: `der Block ${p}`, at: `im Block ${p}` }),
        [
          "oben links",
          "oben in der Mitte",
          "oben rechts",
          "in der Mitte links",
          "in der Mitte",
          "in der Mitte rechts",
          "unten links",
          "unten in der Mitte",
          "unten rechts",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Diese ${d} beißt sich mit der eingekreisten ${d}. Tippe auf Löschen, um sie zu entfernen.`
          : `Diese ${d} stimmt nicht. Tippe auf Löschen, um sie zu entfernen.`,
      last: (u, d) =>
        `${cap(u.at)} fehlt nur noch die ${d}, also kommt die ${d} in das leere Feld.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.at)} ${p.ds.length === 1 ? `steht schon die ${p.ds[0]}` : `stehen schon ${list(p.ds, "und")}`}.`).join(" ")} Für dieses Feld bleibt nur die ${d}.`,
      hidden: (u, d, n) =>
        `${cap(u.at)} kann die ${d} nur hierhin. ${n === 1 ? `Die eingekreiste ${d} blockiert` : "Die eingekreisten Zahlen blockieren"} alle anderen freien Felder.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)} muss die ${e} in eines der gepunkteten Felder, und die liegen alle ${to.at}. Also kann sonst kein Feld ${to.at} eine ${e} sein${unit ? `, und für die ${d} bleibt ${unit.at} nur dieser Platz.` : `, und für dieses Feld bleibt nur die ${d}.`}`,
      pair: (inU, a, b, unit, d) =>
        `Die zwei gepunkteten Felder ${inU.at} können nur ${a} oder ${b} sein, also sind diese Zahlen dort vergeben. ${unit ? `Für die ${d} bleibt ${unit.at} nur dieser Platz.` : `Dieses Feld kann weder ${a} noch ${b} sein, also ist es die ${d}.`}`,
      reveal: (d) =>
        `Dafür braucht man einen Profi-Trick, also hier die Lösung: Trag eine ${d} in das leuchtende Feld ein.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku Tagesrätsel #${n} (${diff})\n⏱ ${time} · ⭐ ${score} Pkt. · ❌ ${m} · 🔥 ${streak}-Tage-Serie\ngamelake.com/de/spiele/sudoku/`,
    race: {
      intro: "Dasselbe Sudoku für euch beide. Wer das Gitter zuerst richtig füllt, gewinnt!",
      help: "Gleiches Rätsel, keine Tipps, keine Leben. Füll jedes Feld, dann prüft der Tisch dein Gitter. Notizen gehen wie immer.",
      wrong: (n) => (n === 1 ? "1 Feld ist falsch. Finde es!" : `${n} Felder sind falsch. Ab auf die Suche!`),
    },
    hop: {
      idle: [
        "Wähl ein Feld. Ich zähle die Punkte!",
        "Zahlen machen mich glücklich.",
      ],
      think: ["Such eine fast volle Zeile.", "Welche Zahl fehlt in dem Block?"],
      nervous: [
        "Hoppla! Die Zahl ist schon in der Nähe.",
        "Vorsicht, noch ein Fehler und wir werden nass!",
      ],
      happy: [
        "Zeile fertig!",
        "Du bist super im Flow!",
        "Block erledigt!",
      ],
      win: ["Gelöst! Rätsel-Genie!", "Jede Zahl an ihrem Platz. Wow!"],
      lost: [
        "Drei Fehler… nochmal.",
        "Diesmal haben die Zahlen gewonnen. Revanche?",
      ],
    },
  },
  it: {
    won: "Risolto!",
    lost: "Vite finite",
    lostBody:
      "Tre errori e questa volta vince la pagina. Fai un bel respiro e riprova.",
    help: "Scegli una casella, poi un numero. Attiva Note per segnare i possibili candidati. Funzionano anche le frecce e i tasti 1–9.",
    dailyDone: "Il Sudoku di oggi è risolto. Nuovo schema a mezzanotte.",
    next: "Prossimo schema",
    notes: "Note",
    erase: "Cancella",
    undo: "Annulla",
    mistakes: "Errori",
    numberPad: "Numeri",
    remaining: (d, n) => `${d}, ne restano ${n}`,
    cell: (r, c, v) => `Riga ${r}, colonna ${c}, ${v}`,
    empty: "vuota",
    teach: {
      unit: units(
        (n) => ({ name: `la riga ${n}`, at: `nella riga ${n}` }),
        (n) => ({ name: `la colonna ${n}`, at: `nella colonna ${n}` }),
        (p) => ({ name: `il riquadro ${p}`, at: `nel riquadro ${p}` }),
        [
          "in alto a sinistra",
          "in alto al centro",
          "in alto a destra",
          "al centro a sinistra",
          "centrale",
          "al centro a destra",
          "in basso a sinistra",
          "in basso al centro",
          "in basso a destra",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Questo ${d} è in conflitto con il ${d} cerchiato. Tocca Cancella per toglierlo.`
          : `Questo ${d} non è giusto. Tocca Cancella per toglierlo.`,
      last: (u, d) =>
        `${cap(u.name)} ha tutti i numeri tranne il ${d}, quindi il ${d} va nella sua casella vuota.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)} ha ${list(p.ds, "e")}.`).join(" ")} Per questa casella resta solo il ${d}.`,
      hidden: (u, d, n) =>
        `${cap(u.at)}, il ${d} può andare solo qui. ${n === 1 ? `Il ${d} cerchiato blocca` : `I ${d} cerchiati bloccano`} tutte le altre caselle vuote.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)}, il ${e} deve stare in una delle caselle tratteggiate, e sono tutte ${to.at}. Quindi nessun’altra casella ${to.at} può contenere il ${e}${unit ? `, e per il ${d} ${unit.at} resta solo questo posto.` : `, e a questa casella resta solo il ${d}.`}`,
      pair: (inU, a, b, unit, d) =>
        `Le due caselle tratteggiate ${inU.at} possono essere solo ${a} o ${b}, quindi quei numeri sono presi. ${unit ? `Così per il ${d} ${unit.at} resta solo questo posto.` : `Questa casella non può essere ${a} né ${b}, quindi dev’essere ${d}.`}`,
      reveal: (d) =>
        `Qui serve una tecnica avanzata, quindi ecco la soluzione: metti il ${d} nella casella luminosa.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku del giorno #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pt · ❌ ${m} · 🔥 serie di ${streak} giorni\ngamelake.com/games/sudoku/`,
    race: {
      intro: "Lo stesso Sudoku per tutti e due. Vince chi riempie per primo la griglia correttamente!",
      help: "Stesso schema, niente suggerimenti, niente vite. Riempi ogni casella e il tavolo controlla la tua griglia. Le note funzionano come al solito.",
      wrong: (n) => (n === 1 ? "1 casella è sbagliata. Trovala!" : `${n} caselle sono sbagliate. Dagli la caccia!`),
    },
    hop: {
      idle: [
        "Scegli una casella. Ai punti ci penso io!",
        "I numeri mi mettono di buon umore.",
      ],
      think: [
        "Cerca una riga quasi piena.",
        "Quale numero manca in quel riquadro?",
      ],
      nervous: [
        "Ops! Quel numero è già qui vicino.",
        "Occhio, un altro scivolone e siamo fradici!",
      ],
      happy: ["Riga completata!", "Che bravo che sei!", "Quel riquadro è fatto!"],
      win: ["Risolto! Genio degli enigmi!", "Ogni numero al suo posto. Wow!"],
      lost: [
        "Tre scivoloni… riproviamo.",
        "Stavolta i numeri ci hanno battuto. Rivincita?",
      ],
    },
  },
  pl: {
    won: "Rozwiązane!",
    lost: "Koniec żyć",
    lostBody:
      "Trzy błędy i tę rundę wygrywa strona. Weź oddech i spróbuj jeszcze raz.",
    help: "Wybierz pole, potem cyfrę. Włącz Notatki, żeby zapisywać możliwości. Działają też strzałki i klawisze 1–9.",
    dailyDone: "Dzisiejsze Sudoku rozwiązane. Nowa łamigłówka o północy.",
    next: "Następna łamigłówka",
    notes: "Notatki",
    erase: "Wymaż",
    undo: "Cofnij",
    mistakes: "Błędy",
    numberPad: "Cyfry",
    remaining: (d, n) => `${d}, zostało: ${n}`,
    cell: (r, c, v) => `Wiersz ${r}, kolumna ${c}, ${v}`,
    empty: "puste",
    teach: {
      unit: units(
        (n) => ({ name: `wiersz ${n}`, at: `w wierszu ${n}` }),
        (n) => ({ name: `kolumna ${n}`, at: `w kolumnie ${n}` }),
        (p) => ({ name: `blok (${p})`, at: `w bloku (${p})` }),
        [
          "lewy górny",
          "górny środkowy",
          "prawy górny",
          "lewy środkowy",
          "środek",
          "prawy środkowy",
          "lewy dolny",
          "dolny środkowy",
          "prawy dolny",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Cyfra ${d} koliduje z zakreśloną cyfrą ${d}. Dotknij Wymaż, żeby ją usunąć.`
          : `Cyfra ${d} tu nie pasuje. Dotknij Wymaż, żeby ją usunąć.`,
      last: (u, d) =>
        `${cap(u.name)} ma już wszystkie cyfry oprócz ${d}, więc ${d} trafia na jedyne puste pole.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)} ma ${list(p.ds, "i")}.`).join(" ")} Dla tego pola zostaje więc tylko ${d}.`,
      hidden: (u, d, n) =>
        `${cap(u.at)} cyfra ${d} może wejść tylko tutaj. ${n === 1 ? `Zakreślona cyfra ${d} blokuje` : `Zakreślone cyfry ${d} blokują`} wszystkie pozostałe puste pola.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)} cyfra ${e} musi trafić na jedno z kropkowanych pól, a wszystkie leżą ${to.at}. Żadne inne pole ${to.at} nie może więc mieć cyfry ${e}${unit ? `, więc dla cyfry ${d} ${unit.at} zostaje tylko to miejsce.` : `, a w tym polu zostaje tylko ${d}.`}`,
      pair: (inU, a, b, unit, d) =>
        `Dwa kropkowane pola ${inU.at} mogą mieć tylko ${a} albo ${b}, więc te cyfry są zajęte. ${unit ? `Zostaje więc tylko to miejsce dla cyfry ${d} ${unit.at}.` : `Tu nie może być ${a} ani ${b}, więc musi być ${d}.`}`,
      reveal: (d) =>
        `Tu potrzebny jest zaawansowany trik, więc podpowiadam: wpisz cyfrę ${d} w świecące pole.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku dnia #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pkt · ❌ ${m} · 🔥 seria: ${streak}\ngamelake.com/games/sudoku/`,
    race: {
      intro: "To samo Sudoku dla was obojga. Wygrywa ten, kto pierwszy poprawnie wypełni planszę!",
      help: "Ta sama łamigłówka, bez podpowiedzi i bez żyć. Wypełnij wszystkie pola, a gra sprawdzi twoją planszę. Notatki działają jak zwykle.",
      wrong: (n) => (n === 1 ? "1 pole jest błędne. Znajdź je!" : `Błędne pola: ${n}. Znajdź je!`),
    },
    hop: {
      idle: [
        "Wybierz pole. Ja liczę punkty!",
        "Cyfry mnie cieszą.",
      ],
      think: [
        "Poszukaj wiersza, który jest prawie pełny.",
        "Której cyfry brakuje w tym bloku?",
      ],
      nervous: [
        "Ups! Ta cyfra jest już gdzieś obok.",
        "Uważaj, jeszcze jedna wpadka i jesteśmy mokrzy!",
      ],
      happy: ["Wiersz gotowy!", "Ale ci idzie!", "Ten blok gotowy!"],
      win: ["Rozwiązane! Geniusz łamigłówek!", "Każda cyfra na swoim miejscu. Wow!"],
      lost: [
        "Trzy wpadki… spróbujmy jeszcze raz.",
        "Tym razem cyfry nas pokonały. Rewanż?",
      ],
    },
  },
  nl: {
    won: "Opgelost!",
    lost: "Geen levens meer",
    lostBody:
      "Drie fouten en deze bladzijde wint. Haal adem en probeer opnieuw.",
    help: "Kies een vakje en dan een cijfer. Zet Notities aan om opties in potlood te noteren. Pijltjestoetsen en 1–9 werken ook.",
    dailyDone: "De Sudoku van vandaag is opgelost. Nieuwe puzzel om middernacht.",
    next: "Volgende puzzel",
    notes: "Notities",
    erase: "Wissen",
    undo: "Ongedaan maken",
    mistakes: "Fouten",
    numberPad: "Cijfers",
    remaining: (d, n) => `${d}, nog ${n}`,
    cell: (r, c, v) => `Rij ${r}, kolom ${c}, ${v}`,
    empty: "leeg",
    teach: {
      unit: units(
        (n) => ({ name: `rij ${n}`, at: `in rij ${n}` }),
        (n) => ({ name: `kolom ${n}`, at: `in kolom ${n}` }),
        (p) => ({ name: `het blok ${p}`, at: `in het blok ${p}` }),
        [
          "linksboven",
          "middenboven",
          "rechtsboven",
          "linksmidden",
          "midden",
          "rechtsmidden",
          "linksonder",
          "middenonder",
          "rechtsonder",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Deze ${d} botst met de omcirkelde ${d}. Tik op Wissen om hem te wissen.`
          : `Deze ${d} klopt niet. Tik op Wissen om hem te wissen.`,
      last: (u, d) =>
        `${cap(u.name)} heeft alle cijfers behalve ${d}, dus ${d} hoort in het lege vakje.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)} heeft ${list(p.ds, "and")}.`).join(" ")} Zo blijft alleen ${d} over voor dit vakje.`,
      hidden: (u, d, n) =>
        `${cap(u.at)} kan de ${d} alleen hier staan. ${n === 1 ? `De omcirkelde ${d} blokkeert` : `De omcirkelde ${d}'en blokkeren`} elk ander leeg vakje.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)} moet de ${e} in een van de gestippelde vakjes staan, en die liggen allemaal ${to.at}. Dus geen ander vakje ${to.at} kan een ${e} zijn${unit ? `, waardoor alleen deze plek overblijft voor de ${d} ${unit.at}.` : `, en voor dit vakje blijft alleen de ${d} over.`}`,
      pair: (inU, a, b, unit, d) =>
        `De twee gestippelde vakjes ${inU.at} kunnen alleen ${a} of ${b} zijn, dus die cijfers zijn bezet. ${unit ? `Zo blijft alleen deze plek over voor de ${d} ${unit.at}.` : `Dit vakje kan geen ${a} of ${b} zijn, dus het moet ${d} zijn.`}`,
      reveal: (d) =>
        `Hier heb je een geavanceerde truc voor nodig, dus je krijgt het antwoord: zet de ${d} in het oplichtende vakje.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku Dagelijks #${n} (${diff})\n⏱ ${time} · ⭐ ${score} ptn · ❌ ${m} · 🔥 ${streak} dagen reeks\ngamelake.com/games/sudoku/`,
    race: {
      intro: "Dezelfde Sudoku voor jullie allebei. Wie het raster als eerste goed invult, wint!",
      help: "Dezelfde puzzel, geen hints, geen levens. Vul elk vakje in en de tafel controleert je raster. Notities werken zoals altijd.",
      wrong: (n) => (n === 1 ? "1 vakje is fout. Zoek het!" : `${n} vakjes zijn fout. Spoor ze op!`),
    },
    hop: {
      idle: [
        "Kies een vakje. Ik houd de score bij!",
        "Cijfers maken me blij.",
      ],
      think: [
        "Zoek een rij die bijna vol is.",
        "Welk cijfer ontbreekt in dat blok?",
      ],
      nervous: [
        "Oeps! Dat cijfer staat al in de buurt.",
        "Pas op, nog één foutje en we zijn doorweekt!",
      ],
      happy: ["Rij compleet!", "Kijk jou eens gaan!", "Dat blok is klaar!"],
      win: ["Opgelost! Puzzelgenie!", "Elk cijfer op zijn plek. Wauw!"],
      lost: [
        "Drie foutjes… nog een keer.",
        "De cijfers waren ons te slim. Revanche?",
      ],
    },
  },
  sv: {
    won: "Löst!",
    lost: "Slut på liv",
    lostBody:
      "Tre misstag och sidan tar den här rundan. Ta ett djupt andetag och försök igen.",
    help: "Välj en ruta och sedan en siffra. Slå på Anteckningar för att skriva in alternativ med penna. Piltangenter och 1–9 fungerar också.",
    dailyDone: "Dagens sudoku är löst. Nytt pussel vid midnatt.",
    next: "Nästa pussel",
    notes: "Anteckningar",
    erase: "Radera",
    undo: "Ångra",
    mistakes: "Fel",
    numberPad: "Siffror",
    remaining: (d, n) => `${d}, ${n} kvar`,
    cell: (r, c, v) => `Rad ${r}, kolumn ${c}, ${v}`,
    empty: "tom",
    teach: {
      unit: units(
        (n) => ({ name: `rad ${n}`, at: `i rad ${n}` }),
        (n) => ({ name: `kolumn ${n}`, at: `i kolumn ${n}` }),
        (p) => ({ name: `blocket ${p}`, at: `i blocket ${p}` }),
        [
          "uppe till vänster",
          "uppe i mitten",
          "uppe till höger",
          "mitt till vänster",
          "i mitten",
          "mitt till höger",
          "nere till vänster",
          "nere i mitten",
          "nere till höger",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `Siffran ${d} här krockar med den inringade siffran ${d}. Tryck på Radera för att ta bort den.`
          : `Siffran ${d} stämmer inte här. Tryck på Radera för att ta bort den.`,
      last: (u, d) =>
        `${cap(u.name)} har alla siffror utom ${d}, så ${d} hör hemma i den tomma rutan.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)} har ${list(p.ds, "och")}.`).join(" ")} Då återstår bara ${d} för den här rutan.`,
      hidden: (u, d, n) =>
        `${cap(u.at)} kan siffran ${d} bara stå här. ${n === 1 ? `Den inringade siffran ${d} spärrar` : `De inringade siffrorna ${d} spärrar`} alla andra tomma rutor.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)} måste siffran ${e} hamna i en av de prickade rutorna, och alla ligger ${to.at}. Alltså kan ingen annan ruta ${to.at} vara siffran ${e}${unit ? `, och då finns bara den här platsen kvar för ${d} ${unit.at}.` : `, och då återstår bara ${d} för den här rutan.`}`,
      pair: (inU, a, b, unit, d) =>
        `De två prickade rutorna ${inU.at} kan bara vara ${a} eller ${b}, så de siffrorna är upptagna. ${unit ? `Då finns bara den här platsen kvar för ${d} ${unit.at}.` : `Den här rutan kan inte vara ${a} eller ${b}, så den måste vara ${d}.`}`,
      reveal: (d) =>
        `Den här kräver ett avancerat knep, så här kommer svaret: sätt siffran ${d} i den lysande rutan.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake Sudoku – Dagens pussel #${n} (${diff})\n⏱ ${time} · ⭐ ${score} p · ❌ ${m} · 🔥 ${streak} dagars svit\ngamelake.com/spel/sudoku/`,
    race: {
      intro: "Samma sudoku till er båda. Först med att fylla rutnätet rätt vinner!",
      help: "Samma pussel, inga ledtrådar, inga liv. Fyll i alla rutor så kontrollerar bordet ditt rutnät. Anteckningar fungerar som vanligt.",
      wrong: (n) => (n === 1 ? "1 ruta är fel. Hitta den!" : `${n} rutor är fel. Jaga rätt på dem!`),
    },
    hop: {
      idle: [
        "Välj en ruta. Jag håller koll på poängen!",
        "Siffror gör mig glad.",
      ],
      think: [
        "Leta efter en rad som nästan är full.",
        "Vilken siffra saknas i det blocket?",
      ],
      nervous: [
        "Hoppsan! Den siffran finns redan i närheten.",
        "Försiktigt, ett misstag till och vi blir dyngsura!",
      ],
      happy: ["Raden är klar!", "Vad duktig du är!", "Blocket är klart!"],
      win: ["Löst! Pusselgeni!", "Alla siffror på rätt plats. Wow!"],
      lost: [
        "Tre misstag… vi försöker igen.",
        "Siffrorna vann den här gången. Revansch?",
      ],
    },
  },
  ja: {
    won: "クリア！",
    lost: "ライフがなくなりました",
    lostBody:
      "3回間違えて、今回はこのページの勝ちです。深呼吸して、もう一度挑戦しましょう。",
    help: "マスを選んで、数字を入力します。「メモ」をオンにすると候補を書き込めます。矢印キーと1～9のキーも使えます。",
    dailyDone: "今日のナンプレは完成です。新しいパズルは0時に更新されます。",
    next: "次のパズル",
    notes: "メモ",
    erase: "消す",
    undo: "元に戻す",
    mistakes: "ミス",
    numberPad: "数字",
    remaining: (d, n) => `${d}、残り${n}個`,
    cell: (r, c, v) => `${r}行${c}列、${v}`,
    empty: "空欄",
    teach: {
      unit: units(
        (n) => ({ name: `${n}行目`, at: `${n}行目` }),
        (n) => ({ name: `${n}列目`, at: `${n}列目` }),
        (p) => ({ name: `${p}のブロック`, at: `${p}のブロック` }),
        [
          "左上",
          "上中央",
          "右上",
          "左中央",
          "中央",
          "右中央",
          "左下",
          "下中央",
          "右下",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `この${d}は丸で囲んだ${d}とぶつかっています。「消す」を押して消しましょう。`
          : `この${d}は正しくありません。「消す」を押して消しましょう。`,
      last: (u, d) =>
        `${cap(u.name)}には${d}以外のすべての数字がそろっているので、空いているマスには${d}が入ります。`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)}には${list(p.ds, "and")}があります。`).join("")}これで、このマスに入るのは${d}だけです。`,
      hidden: (u, d, n) =>
        `${cap(u.at)}では、${d}が入るのはここだけです。${n === 1 ? `丸で囲んだ${d}が` : `丸で囲んだ${d}が`}ほかの空きマスをすべてふさいでいます。`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)}では、${e}は点線のマスのどれかに入り、どれも${to.at}にあります。つまり${to.at}のほかのマスは${e}になれません${unit ? `。その結果、${unit.at}で${d}が入るのはここだけです。` : `。その結果、このマスに入るのは${d}だけです。`}`,
      pair: (inU, a, b, unit, d) =>
        `${cap(inU.at)}の点線の2マスは${a}か${b}のどちらかなので、この2つの数字は使われています。${unit ? `その結果、${unit.at}で${d}が入るのはここだけです。` : `このマスは${a}にも${b}にもなれないので、${d}になります。`}`,
      reveal: (d) =>
        `これは上級テクニックが必要なので、答えをお見せします。光っているマスに${d}を入れましょう。`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake ナンプレ デイリー #${n}（${diff}）\n⏱ ${time} · ⭐ ${score}点 · ❌ ${m} · 🔥 ${streak}日連続\ngamelake.com/games/sudoku/`,
    race: {
      intro: "ふたりとも同じナンプレです。先にグリッドを正しく埋めた方の勝ち！",
      help: "同じパズルで、ヒントもライフもありません。すべてのマスを埋めると盤面をチェックします。メモはいつも通り使えます。",
      wrong: (n) => (n === 1 ? "1マス間違っています。見つけましょう！" : `${n}マス間違っています。見つけましょう！`),
    },
    hop: {
      idle: [
        "マスを選んでね。スコアは任せて！",
        "数字を見ると嬉しくなるよ。",
      ],
      think: [
        "ほぼ埋まっている行を探してみよう。",
        "そのブロックに足りない数字はどれかな？",
      ],
      nervous: [
        "あっ！その数字はもう近くにあるよ。",
        "気をつけて、もう1回間違えたらびしょ濡れだよ！",
      ],
      happy: ["1行完成！", "いい調子！", "そのブロック完成！"],
      win: ["クリア！パズルの天才だね！", "全部の数字がぴったり。すごい！"],
      lost: [
        "3回ミス…もう一度やってみよう。",
        "今回は数字に負けちゃった。再戦する？",
      ],
    },
  },
  ko: {
    won: "완성!",
    lost: "목숨이 다 떨어졌어요",
    lostBody:
      "세 번 틀려서 이번엔 이 페이지가 이겼어요. 숨 한번 고르고 다시 도전해 보세요.",
    help: "칸을 고르고 숫자를 넣으세요. 메모를 켜면 후보 숫자를 적을 수 있어요. 방향키와 1–9 키도 쓸 수 있어요.",
    dailyDone: "오늘의 스도쿠를 풀었어요. 새 퍼즐은 자정에 나와요.",
    next: "다음 퍼즐",
    notes: "메모",
    erase: "지우기",
    undo: "되돌리기",
    mistakes: "실수",
    numberPad: "숫자",
    remaining: (d, n) => `${d}, ${n}개 남음`,
    cell: (r, c, v) => `${r}행 ${c}열, ${v}`,
    empty: "빈칸",
    teach: {
      unit: units(
        (n) => ({ name: `${n}행`, at: `${n}행에서` }),
        (n) => ({ name: `${n}열`, at: `${n}열에서` }),
        (p) => ({ name: `${p} 박스`, at: `${p} 박스에서` }),
        [
          "왼쪽 위",
          "가운데 위",
          "오른쪽 위",
          "왼쪽 가운데",
          "정가운데",
          "오른쪽 가운데",
          "왼쪽 아래",
          "가운데 아래",
          "오른쪽 아래",
        ],
      ),
      wrong: (d, clash) =>
        clash
          ? `이 ${d}은(는) 동그라미 친 ${d}와(과) 겹쳐요. 지우기를 눌러 지우세요.`
          : `이 ${d}은(는) 맞지 않아요. 지우기를 눌러 지우세요.`,
      last: (u, d) =>
        `${cap(u.name)}에는 ${d}을(를) 빼고 모든 숫자가 있으니, 빈칸에는 ${d}이(가) 들어가요.`,
      naked: (parts, d) =>
        `${parts.map((p) => `${cap(p.u.name)}에는 ${list(p.ds, "그리고")}이(가) 있어요.`).join(" ")} 그래서 이 칸에는 ${d}만 남아요.`,
      hidden: (u, d, n) =>
        `${cap(u.at)} ${d}은(는) 여기에만 들어갈 수 있어요. ${n === 1 ? `동그라미 친 ${d}이(가)` : `동그라미 친 ${d}들이`} 다른 빈칸을 모두 막고 있어요.`,
      pointing: (from, to, e, unit, d) =>
        `${cap(from.at)} ${e}은(는) 점선 칸 중 하나에 들어가야 하는데, 모두 ${to.name}에 있어요. 그래서 ${to.name}의 다른 칸은 ${e}이(가) 될 수 없어요${unit ? `. 그러면 ${unit.at} ${d}이(가) 들어갈 곳은 여기뿐이에요.` : `. 그러면 이 칸에는 ${d}만 남아요.`}`,
      pair: (inU, a, b, unit, d) =>
        `${inU.name}의 점선 두 칸은 ${a} 아니면 ${b}만 될 수 있으니 이 두 숫자는 이미 자리가 정해졌어요. ${unit ? `그러면 ${unit.at} ${d}이(가) 들어갈 곳은 여기뿐이에요.` : `이 칸은 ${a}도 ${b}도 될 수 없으니 ${d}이(가) 들어가요.`}`,
      reveal: (d) =>
        `여기는 고급 기술이 필요해서 답을 알려 드릴게요. 빛나는 칸에 ${d}을(를) 넣으세요.`,
    },
    shareText: (n, diff, time, score, m, streak) =>
      `GameLake 스도쿠 데일리 #${n} (${diff})\n⏱ ${time} · ⭐ ${score}점 · ❌ ${m} · 🔥 ${streak}일 연속\ngamelake.com/games/sudoku/`,
    race: {
      intro: "둘 다 같은 스도쿠예요. 먼저 판을 바르게 채우는 사람이 이겨요!",
      help: "같은 퍼즐에 힌트도 목숨도 없어요. 모든 칸을 채우면 테이블이 판을 확인해요. 메모는 평소처럼 쓸 수 있어요.",
      wrong: (n) => (n === 1 ? "1칸이 틀렸어요. 찾아보세요!" : `${n}칸이 틀렸어요. 찾아내세요!`),
    },
    hop: {
      idle: [
        "칸을 골라 봐. 점수는 내가 챙길게!",
        "숫자를 보면 기분이 좋아져.",
      ],
      think: [
        "거의 다 찬 줄을 찾아봐.",
        "저 박스에 빠진 숫자가 뭘까?",
      ],
      nervous: [
        "앗! 그 숫자는 이미 근처에 있어.",
        "조심해, 한 번만 더 틀리면 흠뻑 젖는다!",
      ],
      happy: ["한 줄 완성!", "잘하고 있어!", "그 박스 완성!"],
      win: ["풀었다! 퍼즐 천재야!", "모든 숫자가 제자리에. 대단해!"],
      lost: [
        "세 번 실수… 다시 해 보자.",
        "이번엔 숫자한테 졌네. 다시 한 판?",
      ],
    },
  },
};

// merged on first use, one language at a time: a game page loads its own language only (src/lib/localeSlices.ts)
const merged: Partial<Record<Locale, SuStrings>> = {};
export const suStrings = new Proxy({} as Record<Locale, SuStrings>, {
  get: (_, l) => (merged[l as Locale] ??= { ...msStrings[l as Locale], ...own[l as Locale] } as SuStrings),
});
