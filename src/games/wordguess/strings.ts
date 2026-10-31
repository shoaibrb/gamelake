import type { Locale } from "@/lib/i18n";
import type { Knowledge, Suggestion } from "./engine";

export type WgStrings = {
  help: string;
  helpHard: string;
  coachTitle: string;
  coach: string[];
  ok: string;
  enter: string;
  back: string;
  notInList: string;
  tooShort: string;
  hardSpot: (ch: string, pos: number) => string;
  hardUse: (ch: string) => string;
  reveal: string;
  revealed: (ch: string, pos: number) => string;
  guesses: string;
  streak: string;
  word: string;
  wonTitles: string[];
  wonBody: (n: number) => string;
  lostTitle: string;
  lostBody: (w: string) => string;
  practice: string;
  dailyDone: (h: number, m: number) => string;
  /** Screen-reader names for the tile colours. */
  marks: { correct: string; present: string; absent: string; empty: string };
  hop: {
    start: string;
    warm: string[];
    cold: string[];
    last: string;
    lost: string;
  };
  /** "Teach me": what you know so far + a word to try, in one or two short sentences. */
  lesson: (k: Knowledge, s: Suggestion, first: boolean) => string;
  /** Race mode (online): both players chase the same word. */
  race: {
    intro: string;
    /** You used all 6 rows; the other player can still solve it. */
    youOut: string;
    /** The other player used all their rows. */
    theyOut: (name: string) => string;
    /** Nobody found it. */
    bothOut: string;
    /** End card: the answer. */
    wordWas: (w: string) => string;
  };
};

/** "A, B and C" in each language. */
function list(xs: string[], and: string) {
  return xs.length < 2
    ? xs.join("")
    : `${xs.slice(0, -1).join(", ")} ${and} ${xs[xs.length - 1]}`;
}

type Phr = {
  and: string;
  or: string;
  spot: (ch: string, pos: string) => string;
  inWord: (ch: string, notAt: string) => string;
  know: (facts: string) => string;
  none: (out: string) => string;
  first: (w: string, letters: string) => string;
  only: (w: string) => string;
  tryFit: (w: string) => string;
  tryFresh: (w: string, letters: string) => string;
};

function makeLesson(p: Phr) {
  return (k: Knowledge, s: Suggestion, first: boolean) => {
    if (first) return p.first(s.word, list(s.fresh, p.and));
    const facts: string[] = [];
    k.spot.forEach((ch, i) => {
      if (ch && facts.length < 3) facts.push(p.spot(ch, String(i + 1)));
    });
    k.inWord.slice(0, 2).forEach((x) =>
      facts.push(
        p.inWord(
          x.ch,
          list(
            x.notAt.map((i) => String(i + 1)),
            p.or,
          ),
        ),
      ),
    );
    const head = facts.length
      ? p.know(list(facts, p.and))
      : p.none(list(k.out.slice(0, 6), p.and));
    const tail =
      s.left === 1
        ? p.only(s.word)
        : s.fresh.length
          ? p.tryFresh(s.word, list(s.fresh.slice(0, 3), p.and))
          : p.tryFit(s.word);
    return `${head} ${tail}`;
  };
}

export const wgStrings: Record<Locale, WgStrings> = {
  en: {
    help: "Type a real 5-letter word and press Enter. Orange = right spot, teal = in the word but somewhere else, dark = not in the word.",
    helpHard:
      "Hard: every orange letter must stay in its spot, and every teal letter must be used again.",
    coachTitle: "How to play Word Guess",
    coach: [
      "Guess the hidden 5-letter word. Type any real word and press Enter.",
      "Orange tile: right letter, right spot. Teal tile: the letter is in the word, but in another spot. Dark tile: not in the word.",
      "Use the clues to find the word in 6 tries. The Daily word is the same for everyone and changes every day.",
    ],
    ok: "Let's play!",
    enter: "Enter",
    back: "Delete",
    notInList: "Not in the word list",
    tooShort: "Not enough letters",
    hardSpot: (ch, pos) => `Spot ${pos} must be ${ch}`,
    hardUse: (ch) => `Your guess must use ${ch}`,
    reveal: "Reveal a letter",
    revealed: (ch, pos) => `Psst: spot ${pos} is ${ch}!`,
    guesses: "Guesses",
    streak: "Daily streak",
    word: "Word",
    wonTitles: [
      "Hole in one!",
      "Brilliant!",
      "Super splash!",
      "Nicely done!",
      "You got it!",
      "Saved by a lily pad!",
    ],
    wonBody: (n) => `You found the word in ${n} of 6 tries.`,
    lostTitle: "Out of tries",
    lostBody: (w) => `The word was ${w}.`,
    practice: "Practice",
    dailyDone: (h, m) =>
      `Today's word is done! A new one arrives in ${h} h ${m} min.`,
    marks: {
      correct: "right spot",
      present: "wrong spot",
      absent: "not in word",
      empty: "empty",
    },
    hop: {
      start: "I'm thinking of a 5-letter word. Can you guess it?",
      warm: ["Ooh, getting warm!", "Nice clues!", "Ribbit, you're close!"],
      cold: ["None of those. That helps too!", "Cold water! Try new letters."],
      last: "Last try. You can do it!",
      lost: "Aww. Want another word?",
    },
    race: {
      intro: "Same hidden word for both of you. First to guess it wins.",
      youOut: "Out of rows! If they miss it too, it's a draw.",
      theyOut: (n) => `${n} is out of rows. Find it and it's yours!`,
      bothOut: "Nobody found it this time.",
      wordWas: (w) => `The word was ${w}.`,
    },
    lesson: makeLesson({
      and: "and",
      or: "or",
      spot: (ch, pos) => `${ch} is in spot ${pos}`,
      inWord: (ch, n) => `${ch} is in the word but not in spot ${n}`,
      know: (f) => `You know ${f}.`,
      none: (o) => `None of your letters are in the word yet, so skip ${o}.`,
      first: (w, l) =>
        `No clues yet. A good first word uses five different common letters. Try ${w}: it tests ${l}.`,
      only: (w) => `Only one word fits every clue: ${w}!`,
      tryFit: (w) => `Try ${w}: it fits every clue.`,
      tryFresh: (w, l) => `Try ${w}: it fits every clue and also tests ${l}.`,
    }),
  },
  es: {
    help: "Escribe una palabra de 5 letras y pulsa Enviar. Naranja = sitio correcto, turquesa = está en la palabra pero en otro sitio, oscuro = no está.",
    helpHard:
      "Difícil: cada letra naranja debe quedarse en su sitio y cada letra turquesa debe volver a usarse.",
    coachTitle: "Cómo jugar a Adivina la palabra",
    coach: [
      "Adivina la palabra oculta de 5 letras. Escribe cualquier palabra real y pulsa Enviar.",
      "Casilla naranja: letra correcta en su sitio. Turquesa: la letra está en la palabra, pero en otro sitio. Oscura: no está en la palabra.",
      "Usa las pistas para encontrarla en 6 intentos. La palabra diaria es la misma para todos y cambia cada día.",
    ],
    ok: "¡A jugar!",
    enter: "Enviar",
    back: "Borrar",
    notInList: "No está en la lista de palabras",
    tooShort: "Faltan letras",
    hardSpot: (ch, pos) => `La casilla ${pos} debe ser ${ch}`,
    hardUse: (ch) => `Tu palabra debe llevar la ${ch}`,
    reveal: "Revelar una letra",
    revealed: (ch, pos) => `Psst: la casilla ${pos} es la ${ch}.`,
    guesses: "Intentos",
    streak: "Racha diaria",
    word: "Palabra",
    wonTitles: [
      "¡A la primera!",
      "¡Brillante!",
      "¡Súper chapuzón!",
      "¡Muy bien!",
      "¡Lo lograste!",
      "¡Por los pelos!",
    ],
    wonBody: (n) => `Encontraste la palabra en ${n} de 6 intentos.`,
    lostTitle: "Sin intentos",
    lostBody: (w) => `La palabra era ${w}.`,
    practice: "Práctica",
    dailyDone: (h, m) =>
      `¡Palabra de hoy resuelta! La próxima llega en ${h} h ${m} min.`,
    marks: {
      correct: "sitio correcto",
      present: "otro sitio",
      absent: "no está",
      empty: "vacía",
    },
    hop: {
      start: "Estoy pensando en una palabra de 5 letras. ¿La adivinas?",
      warm: ["¡Uy, caliente, caliente!", "¡Buenas pistas!", "¡Croac, ya casi!"],
      cold: [
        "Ninguna de esas. ¡También ayuda!",
        "¡Agua fría! Prueba letras nuevas.",
      ],
      last: "Último intento. ¡Tú puedes!",
      lost: "Vaya. ¿Otra palabra?",
    },
    race: {
      intro: "La misma palabra secreta para los dos. Gana quien la adivine primero.",
      youOut: "¡Sin filas! Si tampoco la acierta, será empate.",
      theyOut: (n) => `${n} se quedó sin filas. ¡Adivínala y ganas!`,
      bothOut: "Esta vez nadie la encontró.",
      wordWas: (w) => `La palabra era ${w}.`,
    },
    lesson: makeLesson({
      and: "y",
      or: "ni",
      spot: (ch, pos) => `la ${ch} va en la casilla ${pos}`,
      inWord: (ch, n) =>
        `la ${ch} está en la palabra pero no en la casilla ${n}`,
      know: (f) => `Ya sabes que ${f}.`,
      none: (o) =>
        `Ninguna de tus letras está en la palabra, así que olvida ${o}.`,
      first: (w, l) =>
        `Aún no hay pistas. Una buena primera palabra tiene cinco letras distintas y frecuentes. Prueba ${w}: comprueba ${l}.`,
      only: (w) => `Solo una palabra encaja con todas las pistas: ${w}.`,
      tryFit: (w) => `Prueba ${w}: encaja con todas las pistas.`,
      tryFresh: (w, l) =>
        `Prueba ${w}: encaja con todas las pistas y además comprueba ${l}.`,
    }),
  },
  pt: {
    help: "Digite uma palavra de 5 letras e toque em Enviar. Laranja = lugar certo, turquesa = está na palavra, mas em outro lugar, escuro = não está.",
    helpHard:
      "Difícil: cada letra laranja fica no lugar e cada letra turquesa precisa ser usada de novo.",
    coachTitle: "Como jogar Adivinhe a Palavra",
    coach: [
      "Adivinhe a palavra secreta de 5 letras. Digite qualquer palavra de verdade e toque em Enviar.",
      "Quadrado laranja: letra certa no lugar certo. Turquesa: a letra está na palavra, mas em outro lugar. Escuro: não está na palavra.",
      "Use as pistas para achar a palavra em 6 tentativas. Os acentos não contam. A palavra do dia é a mesma para todos e muda todo dia.",
    ],
    ok: "Bora jogar!",
    enter: "Enviar",
    back: "Apagar",
    notInList: "Não está na lista de palavras",
    tooShort: "Faltam letras",
    hardSpot: (ch, pos) => `A casa ${pos} precisa ser ${ch}`,
    hardUse: (ch) => `Sua palavra precisa ter ${ch}`,
    reveal: "Revelar uma letra",
    revealed: (ch, pos) => `Psiu: a casa ${pos} é ${ch}!`,
    guesses: "Tentativas",
    streak: "Sequência diária",
    word: "Palavra",
    wonTitles: [
      "De primeira!",
      "Brilhante!",
      "Que mergulho!",
      "Muito bem!",
      "Conseguiu!",
      "Por um triz!",
    ],
    wonBody: (n) => `Você achou a palavra em ${n} de 6 tentativas.`,
    lostTitle: "Acabaram as tentativas",
    lostBody: (w) => `A palavra era ${w}.`,
    practice: "Treino",
    dailyDone: (h, m) =>
      `Palavra do dia resolvida! A próxima chega em ${h} h ${m} min.`,
    marks: {
      correct: "lugar certo",
      present: "outro lugar",
      absent: "não está",
      empty: "vazio",
    },
    hop: {
      start: "Pensei numa palavra de 5 letras. Consegue adivinhar?",
      warm: ["Opa, está esquentando!", "Boas pistas!", "Croac, quase lá!"],
      cold: [
        "Nenhuma dessas. Isso também ajuda!",
        "Água fria! Tente letras novas.",
      ],
      last: "Última tentativa. Você consegue!",
      lost: "Ah, essa foi difícil. Mais uma?",
    },
    race: {
      intro: "A mesma palavra secreta para os dois. Quem acertar primeiro vence.",
      youOut: "Acabaram as linhas! Se a outra pessoa também errar, dá empate.",
      theyOut: (n) => `${n} ficou sem linhas. Acerte e a vitória é sua!`,
      bothOut: "Ninguém acertou desta vez.",
      wordWas: (w) => `A palavra era ${w}.`,
    },
    lesson: makeLesson({
      and: "e",
      or: "ou",
      spot: (ch, pos) => `o ${ch} está na casa ${pos}`,
      inWord: (ch, n) => `o ${ch} está na palavra, mas não na casa ${n}`,
      know: (f) => `Você já sabe que ${f}.`,
      none: (o) =>
        `Nenhuma das suas letras está na palavra, então deixe de lado ${o}.`,
      first: (w, l) =>
        `Ainda não há pistas. Uma boa primeira palavra tem cinco letras diferentes e comuns. Tente ${w}: ela testa ${l}.`,
      only: (w) => `Só uma palavra combina com todas as pistas: ${w}!`,
      tryFit: (w) => `Tente ${w}: combina com todas as pistas.`,
      tryFresh: (w, l) =>
        `Tente ${w}: combina com todas as pistas e ainda testa ${l}.`,
    }),
  },
  tr: {
    help: "5 harfli gerçek bir kelime yaz ve Gir'e bas. Turuncu = doğru yer, turkuaz = kelimede var ama başka yerde, koyu = kelimede yok.",
    helpHard:
      "Zor: turuncu harfler yerinde kalmalı, turkuaz harfler yeniden kullanılmalı.",
    coachTitle: "Kelime Tahmin nasıl oynanır",
    coach: [
      "Gizli 5 harfli kelimeyi tahmin et. Gerçek bir kelime yaz ve Gir'e bas.",
      "Turuncu kare: doğru harf, doğru yer. Turkuaz: harf kelimede var ama başka yerde. Koyu: harf kelimede yok.",
      "İpuçlarını kullanarak kelimeyi 6 denemede bul. Günün kelimesi herkes için aynıdır ve her gün değişir.",
    ],
    ok: "Hadi oynayalım!",
    enter: "Gir",
    back: "Sil",
    notInList: "Kelime listesinde yok",
    tooShort: "Harf eksik",
    hardSpot: (ch, pos) => `${pos}. kutu ${ch} olmalı`,
    hardUse: (ch) => `Tahminin ${ch} harfini içermeli`,
    reveal: "Bir harf göster",
    revealed: (ch, pos) => `Pst: ${pos}. kutu ${ch}!`,
    guesses: "Deneme",
    streak: "Günlük seri",
    word: "Kelime",
    wonTitles: [
      "İlk denemede!",
      "Muhteşem!",
      "Süper dalış!",
      "Çok güzel!",
      "Buldun!",
      "Son anda!",
    ],
    wonBody: (n) => `Kelimeyi ${n}. denemede buldun.`,
    lostTitle: "Deneme hakkın bitti",
    lostBody: (w) => `Kelime ${w} idi.`,
    practice: "Pratik",
    dailyDone: (h, m) =>
      `Bugünün kelimesi tamam! Yenisi ${h} sa ${m} dk sonra geliyor.`,
    marks: {
      correct: "doğru yer",
      present: "başka yerde",
      absent: "kelimede yok",
      empty: "boş",
    },
    hop: {
      start: "5 harfli bir kelime tuttum. Bulabilir misin?",
      warm: ["Ooo, ısınıyor!", "Güzel ipuçları!", "Vrak, çok yakınsın!"],
      cold: ["Hiçbiri yok. Bu da işe yarar!", "Soğuk su! Yeni harfler dene."],
      last: "Son deneme. Yapabilirsin!",
      lost: "Off. Yeni bir kelime ister misin?",
    },
    race: {
      intro: "İkiniz için aynı gizli kelime. İlk bilen kazanır.",
      youOut: "Satırların bitti! O da bulamazsa berabere.",
      theyOut: (n) => `${n} tüm satırlarını kullandı. Bulursan kazanırsın!`,
      bothOut: "Bu sefer kimse bulamadı.",
      wordWas: (w) => `Kelime ${w} idi.`,
    },
    lesson: makeLesson({
      and: "ve",
      or: "ya da",
      spot: (ch, pos) => `${ch} harfi ${pos}. kutuda`,
      inWord: (ch, n) => `${ch} harfi kelimede var ama ${n}. kutuda değil`,
      know: (f) => `Bildiklerin: ${f}.`,
      none: (o) =>
        `Harflerinin hiçbiri kelimede yok, o yüzden ${o} harflerini unut.`,
      first: (w, l) =>
        `Henüz ipucu yok. İyi bir ilk kelimede beş farklı, sık kullanılan harf olur. ${w} kelimesini dene: ${l} harflerini dener.`,
      only: (w) => `Bütün ipuçlarına uyan tek kelime: ${w}!`,
      tryFit: (w) => `${w} kelimesini dene: bütün ipuçlarına uyuyor.`,
      tryFresh: (w, l) =>
        `${w} kelimesini dene: bütün ipuçlarına uyuyor, üstelik ${l} harflerini de deniyor.`,
    }),
  },
  fr: {
    help: "Tapez un mot de 5 lettres et validez. Orange = bonne place, turquoise = dans le mot mais ailleurs, foncé = absent. Les accents ne comptent pas.",
    helpHard:
      "Difficile : chaque lettre orange reste à sa place et chaque lettre turquoise doit être réutilisée.",
    coachTitle: "Comment jouer à Mot mystère",
    coach: [
      "Trouvez le mot mystère de 5 lettres. Tapez un vrai mot et appuyez sur Valider.",
      "Case orange : bonne lettre, bonne place. Turquoise : la lettre est dans le mot, mais ailleurs. Foncée : la lettre n'est pas dans le mot.",
      "Servez-vous des indices pour trouver le mot en 6 essais. Pas d'accents à taper. Le mot du jour est le même pour tous et change chaque jour.",
    ],
    ok: "C'est parti !",
    enter: "Valider",
    back: "Effacer",
    notInList: "Ce mot n'est pas dans la liste",
    tooShort: "Il manque des lettres",
    hardSpot: (ch, pos) => `La case ${pos} doit être ${ch}`,
    hardUse: (ch) => `Votre mot doit contenir ${ch}`,
    reveal: "Révéler une lettre",
    revealed: (ch, pos) => `Psst : la case ${pos} est un ${ch} !`,
    guesses: "Essais",
    streak: "Série du jour",
    word: "Mot",
    wonTitles: [
      "Du premier coup !",
      "Brillant !",
      "Super plongeon !",
      "Bien joué !",
      "Trouvé !",
      "De justesse !",
    ],
    wonBody: (n) => `Vous avez trouvé le mot en ${n} essais sur 6.`,
    lostTitle: "Plus d'essais",
    lostBody: (w) => `Le mot était ${w}.`,
    practice: "Entraînement",
    dailyDone: (h, m) =>
      `Mot du jour trouvé ! Le prochain arrive dans ${h} h ${m} min.`,
    marks: {
      correct: "bonne place",
      present: "mal placée",
      absent: "absente",
      empty: "vide",
    },
    hop: {
      start: "Je pense à un mot de 5 lettres. Vous le trouvez ?",
      warm: ["Oh, ça chauffe !", "Jolis indices !", "Croâ, presque !"],
      cold: [
        "Aucune de celles-là. Ça aide aussi !",
        "Eau froide ! Essayez d'autres lettres.",
      ],
      last: "Dernier essai. Vous pouvez le faire !",
      lost: "Dommage. Un autre mot ?",
    },
    race: {
      intro: "Le même mot mystère pour vous deux. Le premier à le trouver gagne.",
      youOut: "Plus de lignes ! S'il ou elle rate aussi, c'est match nul.",
      theyOut: (n) => `${n} n'a plus de lignes. Trouve le mot et c'est gagné !`,
      bothOut: "Personne ne l'a trouvé cette fois.",
      wordWas: (w) => `Le mot était ${w}.`,
    },
    lesson: makeLesson({
      and: "et",
      or: "ni",
      spot: (ch, pos) => `le ${ch} est en case ${pos}`,
      inWord: (ch, n) => `le ${ch} est dans le mot mais pas en case ${n}`,
      know: (f) => `Vous savez que ${f}.`,
      none: (o) => `Aucune de vos lettres n'est dans le mot : oubliez ${o}.`,
      first: (w, l) =>
        `Pas encore d'indice. Un bon premier mot a cinq lettres différentes et fréquentes. Essayez ${w} : il teste ${l}.`,
      only: (w) => `Un seul mot respecte tous les indices : ${w} !`,
      tryFit: (w) => `Essayez ${w} : il respecte tous les indices.`,
      tryFresh: (w, l) =>
        `Essayez ${w} : il respecte tous les indices et teste aussi ${l}.`,
    }),
  },
  de: {
    help: "Tippe ein echtes Wort mit 5 Buchstaben und drücke Enter. Orange = richtiger Platz, Türkis = im Wort, aber woanders, dunkel = nicht im Wort.",
    helpHard:
      "Schwer: Jeder orange Buchstabe bleibt an seinem Platz, jeder türkise muss wieder vorkommen.",
    coachTitle: "So spielst du Wörter raten",
    coach: [
      "Errate das geheime Wort mit 5 Buchstaben. Tippe ein echtes Wort und drücke Enter.",
      "Orange: richtiger Buchstabe am richtigen Platz. Türkis: Der Buchstabe ist im Wort, aber woanders. Dunkel: nicht im Wort.",
      "Nutze die Hinweise und finde das Wort in 6 Versuchen. Ä, Ö und Ü sind eigene Buchstaben. Das Tageswort ist für alle gleich und wechselt täglich.",
    ],
    ok: "Los geht's!",
    enter: "Enter",
    back: "Löschen",
    notInList: "Nicht in der Wortliste",
    tooShort: "Zu wenige Buchstaben",
    hardSpot: (ch, pos) => `Feld ${pos} muss ${ch} sein`,
    hardUse: (ch) => `Dein Wort muss ${ch} enthalten`,
    reveal: "Buchstaben zeigen",
    revealed: (ch, pos) => `Psst: Feld ${pos} ist ${ch}!`,
    guesses: "Versuche",
    streak: "Tagesserie",
    word: "Wort",
    wonTitles: [
      "Beim ersten Versuch!",
      "Brillant!",
      "Super Sprung!",
      "Gut gemacht!",
      "Geschafft!",
      "Knapp, aber geschafft!",
    ],
    wonBody: (n) => `Du hast das Wort in ${n} von 6 Versuchen gefunden.`,
    lostTitle: "Keine Versuche mehr",
    lostBody: (w) => `Das Wort war ${w}.`,
    practice: "Training",
    dailyDone: (h, m) =>
      `Das Tageswort ist gelöst! Das nächste kommt in ${h} Std. ${m} Min.`,
    marks: {
      correct: "richtiger Platz",
      present: "falscher Platz",
      absent: "nicht im Wort",
      empty: "leer",
    },
    hop: {
      start: "Ich denke an ein Wort mit 5 Buchstaben. Errätst du es?",
      warm: ["Oh, es wird warm!", "Gute Hinweise!", "Quak, fast!"],
      cold: [
        "Keiner davon. Das hilft auch!",
        "Kaltes Wasser! Probier neue Buchstaben.",
      ],
      last: "Letzter Versuch. Du schaffst das!",
      lost: "Oh nein. Noch ein Wort?",
    },
    race: {
      intro: "Dasselbe geheime Wort für euch beide. Wer es zuerst errät, gewinnt.",
      youOut: "Keine Zeilen mehr! Errät es dein Gegenüber auch nicht, ist es unentschieden.",
      theyOut: (n) => `${n} hat keine Zeilen mehr. Errate es und du gewinnst!`,
      bothOut: "Diesmal hat es niemand gefunden.",
      wordWas: (w) => `Das Wort war ${w}.`,
    },
    lesson: makeLesson({
      and: "und",
      or: "oder",
      spot: (ch, pos) => `${ch} steht auf Feld ${pos}`,
      inWord: (ch, n) => `${ch} ist im Wort, aber nicht auf Feld ${n}`,
      know: (f) => `Du weißt: ${f}.`,
      none: (o) => `Keiner deiner Buchstaben ist im Wort, also lass ${o} weg.`,
      first: (w, l) =>
        `Noch keine Hinweise. Ein gutes erstes Wort hat fünf verschiedene, häufige Buchstaben. Probier ${w}: Es testet ${l}.`,
      only: (w) => `Nur ein Wort passt zu allen Hinweisen: ${w}!`,
      tryFit: (w) => `Probier ${w}: Es passt zu allen Hinweisen.`,
      tryFresh: (w, l) =>
        `Probier ${w}: Es passt zu allen Hinweisen und testet noch ${l}.`,
    }),
  },
};
