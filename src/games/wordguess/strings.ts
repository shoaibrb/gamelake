import type { Locale } from "@/lib/i18n";
import type { Knowledge, Suggestion } from "./engine";

export type WgStrings = {
  help: string;
  helpHard: string;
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
    help: "Type a real 5-letter word and press Enter. Green = right spot, gold = in the word but somewhere else, grey = not in the word.",
    helpHard:
      "Hard: every green letter must stay in its spot, and every gold letter must be used again.",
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
      warm: ["Ooh, getting warm!", "Nice clues!", "You're close!"],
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
    help: "Escribe una palabra de 5 letras y pulsa Enviar. Verde = sitio correcto, dorado = está en la palabra pero en otro sitio, gris = no está.",
    helpHard:
      "Difícil: cada letra verde debe quedarse en su sitio y cada letra dorada debe volver a usarse.",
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
      warm: ["¡Uy, caliente, caliente!", "¡Buenas pistas!", "¡Ya casi!"],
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
    help: "Digite uma palavra de 5 letras e toque em Enviar. Verde = lugar certo, dourado = está na palavra, mas em outro lugar, cinza = não está.",
    helpHard:
      "Difícil: cada letra verde fica no lugar e cada letra dourada precisa ser usada de novo.",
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
      warm: ["Opa, está esquentando!", "Boas pistas!", "Quase lá!"],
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
    help: "5 harfli gerçek bir kelime yaz ve Gir'e bas. Yeşil = doğru yer, sarı = kelimede var ama başka yerde, gri = kelimede yok.",
    helpHard:
      "Zor: yeşil harfler yerinde kalmalı, sarı harfler yeniden kullanılmalı.",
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
      warm: ["Ooo, ısınıyor!", "Güzel ipuçları!", "Çok yakınsın!"],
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
    help: "Tapez un mot de 5 lettres et validez. Vert = bonne place, doré = dans le mot mais ailleurs, gris = absent. Les accents ne comptent pas.",
    helpHard:
      "Difficile : chaque lettre verte reste à sa place et chaque lettre dorée doit être réutilisée.",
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
      warm: ["Oh, ça chauffe !", "Jolis indices !", "Presque !"],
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
    help: "Tippe ein echtes Wort mit 5 Buchstaben und drücke Enter. Grün = richtiger Platz, Gold = im Wort, aber woanders, grau = nicht im Wort.",
    helpHard:
      "Schwer: Jeder grüne Buchstabe bleibt an seinem Platz, jeder goldene muss wieder vorkommen.",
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
      warm: ["Oh, es wird warm!", "Gute Hinweise!", "Fast!"],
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
  it: {
    help: "Scrivi una parola vera di 5 lettere e premi Invio. Verde = posto giusto, oro = nella parola ma in un altro posto, grigio = non nella parola.",
    helpHard:
      "Difficile: ogni lettera verde deve restare al suo posto e ogni lettera dorata deve essere usata di nuovo.",
    enter: "Invio",
    back: "Cancella",
    notInList: "Non è nell’elenco delle parole",
    tooShort: "Lettere insufficienti",
    hardSpot: (ch, pos) => `Al posto ${pos} deve esserci ${ch}`,
    hardUse: (ch) => `Il tuo tentativo deve usare ${ch}`,
    reveal: "Svela una lettera",
    revealed: (ch, pos) => `Psst: al posto ${pos} c’è ${ch}!`,
    guesses: "Tentativi",
    streak: "Serie giornaliera",
    word: "Parola",
    wonTitles: [
      "Centro perfetto!",
      "Brillante!",
      "Super splash!",
      "Ben fatto!",
      "Ce l’hai fatta!",
      "Salvo grazie a una ninfea!",
    ],
    wonBody: (n) => `Hai trovato la parola in ${n} tentativi su 6.`,
    lostTitle: "Tentativi finiti",
    lostBody: (w) => `La parola era ${w}.`,
    practice: "Allenamento",
    dailyDone: (h, m) =>
      `La parola di oggi è fatta! Ne arriva una nuova tra ${h} h ${m} min.`,
    marks: {
      correct: "posto giusto",
      present: "posto sbagliato",
      absent: "non nella parola",
      empty: "vuoto",
    },
    hop: {
      start: "Sto pensando a una parola di 5 lettere. Riesci a indovinarla?",
      warm: ["Ooh, ti stai scaldando!", "Ottimi indizi!", "Ci sei vicino!"],
      cold: ["Nessuna di queste. Anche questo aiuta!", "Acqua fredda! Prova lettere nuove."],
      last: "Ultimo tentativo. Ce la puoi fare!",
      lost: "Peccato. Vuoi un’altra parola?",
    },
    race: {
      intro: "Stessa parola nascosta per entrambi. Vince chi la indovina per primo.",
      youOut: "Righe finite! Se non la trova nemmeno l’altro, è pareggio.",
      theyOut: (n) => `${n} ha finito le righe. Trovala e sarà tua!`,
      bothOut: "Stavolta nessuno l’ha trovata.",
      wordWas: (w) => `La parola era ${w}.`,
    },
    lesson: makeLesson({
      and: "e",
      or: "o",
      spot: (ch, pos) => `${ch} è al posto ${pos}`,
      inWord: (ch, n) => `${ch} è nella parola ma non al posto ${n}`,
      know: (f) => `Sai già che ${f}.`,
      none: (o) => `Nessuna delle tue lettere è ancora nella parola, quindi salta ${o}.`,
      first: (w, l) =>
        `Ancora nessun indizio. Una buona prima parola usa cinque lettere comuni e diverse. Prova ${w}: mette alla prova ${l}.`,
      only: (w) => `Solo una parola rispetta tutti gli indizi: ${w}!`,
      tryFit: (w) => `Prova ${w}: rispetta tutti gli indizi.`,
      tryFresh: (w, l) => `Prova ${w}: rispetta tutti gli indizi e mette alla prova anche ${l}.`,
    }),
  },
  pl: {
    help: "Wpisz prawdziwe 5-literowe słowo i naciśnij Enter. Zielony = dobre miejsce, złoty = jest w słowie, ale gdzie indziej, szary = nie ma w słowie.",
    helpHard:
      "Trudny: każda zielona litera zostaje na swoim miejscu, a każdej złotej musisz użyć ponownie.",
    enter: "Enter",
    back: "Usuń",
    notInList: "Tego słowa nie ma na liście",
    tooShort: "Za mało liter",
    hardSpot: (ch, pos) => `Na miejscu ${pos} musi być ${ch}`,
    hardUse: (ch) => `Twoje słowo musi zawierać ${ch}`,
    reveal: "Odkryj literę",
    revealed: (ch, pos) => `Psst: na miejscu ${pos} jest ${ch}!`,
    guesses: "Próby",
    streak: "Seria dni",
    word: "Słowo",
    wonTitles: [
      "Strzał w dziesiątkę!",
      "Genialnie!",
      "Super plusk!",
      "Dobra robota!",
      "Udało się!",
      "Uratował cię liść lilii!",
    ],
    wonBody: (n) => `Słowo odgadnięte w próbie ${n} z 6.`,
    lostTitle: "Koniec prób",
    lostBody: (w) => `Szukane słowo to ${w}.`,
    practice: "Trening",
    dailyDone: (h, m) =>
      `Dzisiejsze słowo gotowe! Nowe za ${h} h ${m} min.`,
    marks: {
      correct: "dobre miejsce",
      present: "złe miejsce",
      absent: "nie ma w słowie",
      empty: "puste",
    },
    hop: {
      start: "Myślę o słowie z 5 liter. Zgadniesz?",
      warm: ["Ooo, robi się ciepło!", "Fajne wskazówki!", "Już blisko!"],
      cold: ["Żadna z tych liter nie pasuje. To też pomaga!", "Zimna woda! Spróbuj innych liter."],
      last: "Ostatnia próba. Dasz radę!",
      lost: "Oj. Chcesz inne słowo?",
    },
    race: {
      intro: "To samo ukryte słowo dla was obojga. Wygrywa ten, kto pierwszy je zgadnie.",
      youOut: "Koniec wierszy! Jeśli rywal też nie trafi, będzie remis.",
      theyOut: (n) => `${n} nie ma już wierszy. Znajdź słowo, a wygrana jest twoja!`,
      bothOut: "Tym razem nikt nie znalazł słowa.",
      wordWas: (w) => `Szukane słowo to ${w}.`,
    },
    lesson: makeLesson({
      and: "i",
      or: "lub",
      spot: (ch, pos) => `${ch} jest na miejscu ${pos}`,
      inWord: (ch, n) => `${ch} jest w słowie, ale nie na miejscu ${n}`,
      know: (f) => `Wiesz, że ${f}.`,
      none: (o) => `Żadnej z twoich liter nie ma jeszcze w słowie, więc pomiń ${o}.`,
      first: (w, l) =>
        `Na razie brak wskazówek. Na start najlepsze jest słowo z pięciu różnych, popularnych liter. Spróbuj ${w}: sprawdza ${l}.`,
      only: (w) => `Pasuje tylko jedno słowo: ${w}!`,
      tryFit: (w) => `Spróbuj ${w}: pasuje do wszystkich wskazówek.`,
      tryFresh: (w, l) => `Spróbuj ${w}: pasuje do wszystkich wskazówek i sprawdza też ${l}.`,
    }),
  },
  nl: {
    help: "Typ een echt woord van 5 letters en druk op Enter. Groen = juiste plek, goud = in het woord maar op een andere plek, grijs = niet in het woord.",
    helpHard:
      "Moeilijk: elke groene letter moet op zijn plek blijven en elke gouden letter moet opnieuw gebruikt worden.",
    enter: "Enter",
    back: "Wissen",
    notInList: "Staat niet in de woordenlijst",
    tooShort: "Te weinig letters",
    hardSpot: (ch, pos) => `Plek ${pos} moet ${ch} zijn`,
    hardUse: (ch) => `Je woord moet ${ch} bevatten`,
    reveal: "Onthul een letter",
    revealed: (ch, pos) => `Psst: plek ${pos} is ${ch}!`,
    guesses: "Pogingen",
    streak: "Dagreeks",
    word: "Woord",
    wonTitles: [
      "Raak in één keer!",
      "Briljant!",
      "Super splash!",
      "Mooi gedaan!",
      "Je hebt het!",
      "Gered door een waterlelieblad!",
    ],
    wonBody: (n) => `Je vond het woord in ${n} van 6 pogingen.`,
    lostTitle: "Geen pogingen meer",
    lostBody: (w) => `Het woord was ${w}.`,
    practice: "Oefenen",
    dailyDone: (h, m) =>
      `Het woord van vandaag is klaar! Over ${h} u ${m} min komt er een nieuw.`,
    marks: {
      correct: "juiste plek",
      present: "verkeerde plek",
      absent: "niet in woord",
      empty: "leeg",
    },
    hop: {
      start: "Ik denk aan een woord van 5 letters. Kun jij het raden?",
      warm: ["Ooh, het wordt warm!", "Goede aanwijzingen!", "Je zit er dichtbij!"],
      cold: ["Geen van die letters. Dat helpt ook!", "Koud water! Probeer nieuwe letters."],
      last: "Laatste poging. Je kunt het!",
      lost: "Ach. Wil je een ander woord?",
    },
    race: {
      intro: "Hetzelfde geheime woord voor jullie allebei. Wie het eerst raadt, wint.",
      youOut: "Geen rijen meer! Als de ander het ook mist, is het gelijkspel.",
      theyOut: (n) => `${n} heeft geen rijen meer. Vind het woord en de winst is van jou!`,
      bothOut: "Niemand vond het deze keer.",
      wordWas: (w) => `Het woord was ${w}.`,
    },
    lesson: makeLesson({
      and: "en",
      or: "of",
      spot: (ch, pos) => `${ch} staat op plek ${pos}`,
      inWord: (ch, n) => `${ch} zit in het woord, maar niet op plek ${n}`,
      know: (f) => `Je weet al: ${f}.`,
      none: (o) => `Geen van je letters zit al in het woord, dus sla ${o} over.`,
      first: (w, l) =>
        `Nog geen aanwijzingen. Een goed eerste woord heeft vijf verschillende veelvoorkomende letters. Probeer ${w}: dat test ${l}.`,
      only: (w) => `Er past maar één woord bij alle aanwijzingen: ${w}!`,
      tryFit: (w) => `Probeer ${w}: dat past bij alle aanwijzingen.`,
      tryFresh: (w, l) => `Probeer ${w}: dat past bij alle aanwijzingen en test ook ${l}.`,
    }),
  },
  sv: {
    help: "Skriv ett riktigt ord med 5 bokstäver och tryck Enter. Grön = rätt plats, gul = finns i ordet men på en annan plats, grå = finns inte i ordet.",
    helpHard:
      "Svårt: varje grön bokstav måste stå kvar på sin plats, och varje gul bokstav måste användas igen.",
    enter: "Enter",
    back: "Radera",
    notInList: "Finns inte i ordlistan",
    tooShort: "För få bokstäver",
    hardSpot: (ch, pos) => `Plats ${pos} måste vara ${ch}`,
    hardUse: (ch) => `Din gissning måste innehålla ${ch}`,
    reveal: "Visa en bokstav",
    revealed: (ch, pos) => `Psst: plats ${pos} är ${ch}!`,
    guesses: "Gissningar",
    streak: "Dagssvit",
    word: "Ord",
    wonTitles: [
      "Rakt i hål!",
      "Briljant!",
      "Superplask!",
      "Snyggt jobbat!",
      "Du klarade det!",
      "Räddad av ett näckrosblad!",
    ],
    wonBody: (n) => `Du hittade ordet på ${n} av 6 försök.`,
    lostTitle: "Slut på försök",
    lostBody: (w) => `Ordet var ${w}.`,
    practice: "Träning",
    dailyDone: (h, m) =>
      `Dagens ord är klart! Ett nytt kommer om ${h} h ${m} min.`,
    marks: {
      correct: "rätt plats",
      present: "fel plats",
      absent: "finns inte",
      empty: "tom",
    },
    hop: {
      start: "Jag tänker på ett ord med 5 bokstäver. Kan du gissa det?",
      warm: ["Oj, det börjar bli varmt!", "Bra ledtrådar!", "Du är nära!"],
      cold: ["Inget av de där. Det hjälper också!", "Kallt vatten! Prova nya bokstäver."],
      last: "Sista försöket. Du fixar det!",
      lost: "Åh. Vill du ha ett nytt ord?",
    },
    race: {
      intro: "Samma dolda ord för er båda. Först att gissa det vinner.",
      youOut: "Slut på rader! Om de missar det också blir det oavgjort.",
      theyOut: (n) => `${n} har slut på rader. Hitta det så är det ditt!`,
      bothOut: "Ingen hittade det den här gången.",
      wordWas: (w) => `Ordet var ${w}.`,
    },
    lesson: makeLesson({
      and: "och",
      or: "eller",
      spot: (ch, pos) => `${ch} är på plats ${pos}`,
      inWord: (ch, n) => `${ch} finns i ordet men inte på plats ${n}`,
      know: (f) => `Du vet ${f}.`,
      none: (o) => `Inga av dina bokstäver finns i ordet än, så hoppa över ${o}.`,
      first: (w, l) =>
        `Inga ledtrådar än. Ett bra första ord har fem olika vanliga bokstäver. Prova ${w}: det testar ${l}.`,
      only: (w) => `Bara ett ord passar alla ledtrådar: ${w}!`,
      tryFit: (w) => `Prova ${w}: det passar alla ledtrådar.`,
      tryFresh: (w, l) => `Prova ${w}: det passar alla ledtrådar och testar också ${l}.`,
    }),
  },
  ja: {
    help: "実在する5文字のことばを入力して、決定を押してください。緑は位置が正解、金色はことばに含まれるけれど別の位置、灰色は含まれない文字です。",
    helpHard:
      "むずかしい：緑の文字は同じ位置に置き続け、金色の文字は必ず使い直してください。",
    enter: "決定",
    back: "削除",
    notInList: "単語リストにありません",
    tooShort: "文字数が足りません",
    hardSpot: (ch, pos) => `${pos}文字目は「${ch}」にしてください`,
    hardUse: (ch) => `「${ch}」を使ってください`,
    reveal: "1文字ヒント",
    revealed: (ch, pos) => `こっそり教えると、${pos}文字目は「${ch}」！`,
    guesses: "回答数",
    streak: "デイリー連続記録",
    word: "ことば",
    wonTitles: [
      "ホールインワン！",
      "お見事！",
      "スーパーダイブ！",
      "いい調子！",
      "正解！",
      "ハスの葉に救われた！",
    ],
    wonBody: (n) => `6回中${n}回目でことばを見つけました。`,
    lostTitle: "チャレンジ終了",
    lostBody: (w) => `答えは「${w}」でした。`,
    practice: "練習",
    dailyDone: (h, m) =>
      `今日のことばは終了！次は${h}時間${m}分後に届きます。`,
    marks: {
      correct: "位置が正解",
      present: "位置が違う",
      absent: "含まれない",
      empty: "空き",
    },
    hop: {
      start: "5文字のことばを思い浮かべたよ。当てられるかな？",
      warm: ["おっ、近づいてきた！", "いいヒントだね！", "もう少し！"],
      cold: ["どれも違ったよ。それもヒント！", "冷たい水だ！新しい文字を試そう。"],
      last: "ラストチャンス。きっとできるよ！",
      lost: "残念！別のことばに挑戦する？",
    },
    race: {
      intro: "ふたりとも同じ答えです。先に当てた人の勝ち！",
      youOut: "行が足りなくなりました！相手も外したら引き分けです。",
      theyOut: (n) => `${n}さんは行がなくなりました。見つければあなたの勝ちです！`,
      bothOut: "今回は誰も当てられませんでした。",
      wordWas: (w) => `答えは「${w}」でした。`,
    },
    lesson: makeLesson({
      and: "、",
      or: "、",
      spot: (ch, pos) => `${pos}文字目は「${ch}」`,
      inWord: (ch, n) => `「${ch}」は含まれるが${n}文字目ではない`,
      know: (f) => `ここまでで、${f}とわかっています。`,
      none: (o) => `入っている文字はまだありません。${o}は使わないでおきましょう。`,
      first: (w, l) =>
        `まだヒントがありません。最初は、よく使う文字を5つ重ならないように選ぶのがおすすめです。${w}はどうでしょう？${l}を試せます。`,
      only: (w) => `すべてのヒントに合うのは${w}だけ！`,
      tryFit: (w) => `${w}を試してみましょう。すべてのヒントに合います。`,
      tryFresh: (w, l) => `${w}を試してみましょう。すべてのヒントに合い、${l}も試せます。`,
    }),
  },
  ko: {
    help: "자모 5개로 된 실제 단어를 입력하고 입력을 누르세요. 초록 = 자리까지 맞음, 금색 = 단어에 있지만 다른 자리, 회색 = 단어에 없음.",
    helpHard:
      "어려움: 초록 자모는 그 자리에 계속 두고, 금색 자모는 반드시 다시 써야 해요.",
    enter: "입력",
    back: "지우기",
    notInList: "단어 목록에 없어요",
    tooShort: "자모가 부족해요",
    hardSpot: (ch, pos) => `${pos}번째 자리는 ${ch}이어야 해요`,
    hardUse: (ch) => `${ch}을(를) 꼭 써야 해요`,
    reveal: "자모 하나 보기",
    revealed: (ch, pos) => `쉿: ${pos}번째 자리는 ${ch}야!`,
    guesses: "시도",
    streak: "데일리 연속 기록",
    word: "단어",
    wonTitles: [
      "홀인원!",
      "훌륭해요!",
      "슈퍼 다이빙!",
      "잘했어요!",
      "맞혔어요!",
      "연잎 덕분에 살았어요!",
    ],
    wonBody: (n) => `6번 중 ${n}번 만에 단어를 찾았어요.`,
    lostTitle: "기회를 다 썼어요",
    lostBody: (w) => `정답은 ${w}였어요.`,
    practice: "연습",
    dailyDone: (h, m) =>
      `오늘의 단어는 끝났어요! 새 단어는 ${h}시간 ${m}분 뒤에 나와요.`,
    marks: {
      correct: "자리 맞음",
      present: "다른 자리",
      absent: "단어에 없음",
      empty: "빈칸",
    },
    hop: {
      start: "자모 5개 단어를 하나 생각했어. 맞혀 볼래?",
      warm: ["오, 가까워지고 있어!", "좋은 단서야!", "거의 다 왔어!"],
      cold: ["하나도 없네. 그것도 도움이 돼!", "차가운 물이야! 새 자모를 써 봐."],
      last: "마지막 기회야. 할 수 있어!",
      lost: "아쉽다. 다른 단어 해 볼래?",
    },
    race: {
      intro: "둘 다 같은 숨은 단어예요. 먼저 맞히는 사람이 이겨요.",
      youOut: "줄을 다 썼어요! 상대도 못 맞히면 무승부예요.",
      theyOut: (n) => `${n}은(는) 줄을 다 썼어요. 찾아내면 내가 이겨요!`,
      bothOut: "이번엔 아무도 못 찾았어요.",
      wordWas: (w) => `정답은 ${w}였어요.`,
    },
    lesson: makeLesson({
      and: "그리고",
      or: "또는",
      spot: (ch, pos) => `${ch}은(는) ${pos}번째 자리`,
      inWord: (ch, n) => `${ch}은(는) 단어에 있지만 ${n}번째 자리는 아님`,
      know: (f) => `지금까지 알아낸 것: ${f}.`,
      none: (o) => `아직 단어에 들어 있는 자모가 없으니 ${o}은(는) 빼세요.`,
      first: (w, l) =>
        `아직 단서가 없어요. 첫 단어는 자주 쓰이는 서로 다른 자모 다섯 개로 고르는 게 좋아요. ${w}을(를) 써 보세요: ${l}을(를) 확인할 수 있어요.`,
      only: (w) => `모든 단서에 맞는 단어는 ${w} 하나뿐이에요!`,
      tryFit: (w) => `${w}을(를) 써 보세요: 모든 단서에 맞아요.`,
      tryFresh: (w, l) => `${w}을(를) 써 보세요: 모든 단서에 맞고 ${l}도 확인할 수 있어요.`,
    }),
  },
};
