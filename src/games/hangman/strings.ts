import type { Locale } from "@/lib/i18n";
import type { Suggestion } from "./engine";

export type HmStrings = {
  help: string;
  coachTitle: string;
  coach: string[];
  ok: string;
  category: string;
  /** No category: a word a friend typed. */
  freeWord: string;
  misses: string;
  streak: string;
  dailyStreak: string;
  word: string;
  /** Screen-reader names. */
  hidden: string;
  keyHit: string;
  keyMiss: string;
  keyboard: string;
  /** The chalk drawing, for screen readers: how many misses are left. */
  board: (left: number) => string;
  /** Won titles: 3 stars, 2 stars, 1 star. */
  wonTitles: [string, string, string];
  wonBody: (misses: number, max: number) => string;
  lostTitle: string;
  lostBody: (w: string) => string;
  practice: string;
  dailyDone: (h: number, m: number) => string;
  hop: {
    start: (cat: string, n: number) => string;
    startFree: (n: number) => string;
    hit: ((ch: string) => string)[];
    hitMany: (ch: string, n: number) => string;
    miss: ((ch: string) => string)[];
    /** One miss left. */
    last: string;
    splash: (w: string) => string;
  };
  /** "Teach me": the letter to try and why, in one sentence. */
  lesson: (s: Suggestion, cat: string | null) => string;
  /** Two players on one device. */
  two: {
    player: (n: number) => string;
    setupTitle: (setter: number, guesser: number) => string;
    secret: string;
    catHint: string;
    show: string;
    hide: string;
    start: string;
    bad: string;
    /** Hops, while the word is being typed. */
    typing: (setter: number, guesser: number) => string;
    guess: (guesser: number) => string;
    found: (guesser: number) => string;
    survived: (setter: number) => string;
    nextRound: string;
  };
  /** Online race: both players guess the same word. */
  race: {
    intro: string;
    youOut: string;
    theyOut: (name: string) => string;
    bothOut: string;
    wordWas: (w: string) => string;
  };
};

export const hmStrings: Record<Locale, HmStrings> = {
  en: {
    help: "Guess the hidden word one letter at a time. Every miss adds a chalk stroke; when the little figure is finished, he tumbles into the lake. The category is your hint.",
    coachTitle: "How to play Hangman",
    coach: [
      "A hidden word waits on the board, one slot per letter. The category above it is your hint.",
      "Tap a letter (or type it). If it's in the word, it shows up in every spot it belongs.",
      "A miss adds a stroke to the chalk drawing. Find the whole word before the figure is finished, or he goes for a swim!",
    ],
    ok: "Let's play!",
    category: "Category",
    freeWord: "A friend's word",
    misses: "Misses",
    streak: "Streak",
    dailyStreak: "Daily streak",
    word: "Word",
    hidden: "hidden letter",
    keyHit: "in the word",
    keyMiss: "not in the word",
    keyboard: "Letters",
    board: (left) => `Chalk drawing on a wooden board. ${left} ${left === 1 ? "miss" : "misses"} left.`,
    wonTitles: ["Flawless!", "Well guessed!", "Phew, made it!"],
    wonBody: (m, max) => `You found the word with ${m} of ${max} misses.`,
    lostTitle: "Splash!",
    lostBody: (w) => `It was ${w}.`,
    practice: "Practice",
    dailyDone: (h, m) => `Today's word is done! A new one arrives in ${h} h ${m} min.`,
    hop: {
      start: (cat, n) => `A ${n}-letter word from “${cat}”. Pick a letter!`,
      startFree: (n) => `A secret word with ${n} letters. Pick a letter!`,
      hit: [(ch) => `Yes! ${ch} is in there.`, (ch) => `Ribbit! ${ch} fits.`, (ch) => `Nice one, ${ch} it is!`],
      hitMany: (ch, n) => `${ch} shows up ${n} times!`,
      miss: [(ch) => `No ${ch}. Keep going!`, (ch) => `${ch} isn't there. Try another!`, (ch) => `Hmm, no ${ch} this time.`],
      last: "Careful! One more miss and he's going for a swim!",
      splash: (w) => `Splash! It was ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Try ${s.letter}: it's one of the most common letters you haven't tried.`
        : s.fit === 1
          ? `Only one word fits now, and it has ${s.letter} in it.`
          : s.from === "cat" && cat
            ? `Try ${s.letter}: it's in ${s.have} of the ${s.fit} “${cat}” words that still fit.`
            : `Try ${s.letter}: it's in ${s.have} of the ${s.fit} words I know that still fit.`,
    two: {
      player: (n) => `Player ${n}`,
      setupTitle: (a, b) => `Player ${a}, type a secret word. Player ${b}, look away!`,
      secret: "Secret word",
      catHint: "Category hint (optional)",
      show: "Show the word",
      hide: "Hide the word",
      start: "Start guessing",
      bad: "Use one word of 2 to 14 letters, no spaces or numbers.",
      typing: (a, b) => `No peeking, Player ${b}! Player ${a} is choosing a word.`,
      guess: (b) => `Player ${b}, your turn to guess!`,
      found: (b) => `Player ${b} found it!`,
      survived: (a) => `Player ${a}'s word won!`,
      nextRound: "Next round",
    },
    race: {
      intro: "Race a friend: you both get the same word. First to find it wins!",
      youOut: "Splash! You're out of misses. Let's see if they find it.",
      theyOut: (n) => `${n} is out of misses! Take your time.`,
      bothOut: "Nobody found it",
      wordWas: (w) => `The word was ${w}.`,
    },
  },
  es: {
    help: "Adivina la palabra oculta letra a letra. Cada fallo añade un trazo de tiza; cuando el muñequito está completo, se cae al lago. La categoría es tu pista.",
    coachTitle: "Cómo jugar al ahorcado",
    coach: [
      "En la pizarra hay una palabra oculta, con un hueco por letra. La categoría de arriba es tu pista.",
      "Toca una letra (o escríbela). Si está en la palabra, aparece en todos los huecos donde va.",
      "Cada fallo añade un trazo al dibujo de tiza. ¡Encuentra la palabra antes de que el muñeco esté completo o se dará un chapuzón!",
    ],
    ok: "¡A jugar!",
    category: "Categoría",
    freeWord: "La palabra de un amigo",
    misses: "Fallos",
    streak: "Racha",
    dailyStreak: "Racha diaria",
    word: "Palabra",
    hidden: "letra oculta",
    keyHit: "está en la palabra",
    keyMiss: "no está en la palabra",
    keyboard: "Letras",
    board: (left) => `Dibujo de tiza en una pizarra de madera. ${left === 1 ? "Queda 1 fallo" : `Quedan ${left} fallos`}.`,
    wonTitles: ["¡Perfecto!", "¡Bien adivinado!", "¡Uf, por poco!"],
    wonBody: (m, max) => `Encontraste la palabra con ${m} de ${max} fallos.`,
    lostTitle: "¡Chapuzón!",
    lostBody: (w) => `Era ${w}.`,
    practice: "Práctica",
    dailyDone: (h, m) => `¡Palabra de hoy completada! La siguiente llega en ${h} h ${m} min.`,
    hop: {
      start: (cat, n) => `Una palabra de ${n} letras de «${cat}». ¡Elige una letra!`,
      startFree: (n) => `Una palabra secreta de ${n} letras. ¡Elige una letra!`,
      hit: [(ch) => `¡Sí! La ${ch} está.`, (ch) => `¡Croac! La ${ch} encaja.`, (ch) => `¡Bien, la ${ch}!`],
      hitMany: (ch, n) => `¡La ${ch} aparece ${n} veces!`,
      miss: [(ch) => `No hay ${ch}. ¡Sigue!`, (ch) => `La ${ch} no está. ¡Prueba otra!`, (ch) => `Mmm, esta vez no hay ${ch}.`],
      last: "¡Cuidado! Un fallo más y se va al agua.",
      splash: (w) => `¡Chapuzón! Era ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Prueba la ${s.letter}: es de las letras más comunes que aún no has probado.`
        : s.fit === 1
          ? `Ya solo encaja una palabra, y lleva la ${s.letter}.`
          : s.from === "cat" && cat
            ? `Prueba la ${s.letter}: está en ${s.have} de las ${s.fit} palabras de «${cat}» que aún encajan.`
            : `Prueba la ${s.letter}: está en ${s.have} de las ${s.fit} palabras que conozco y que aún encajan.`,
    two: {
      player: (n) => `Jugador ${n}`,
      setupTitle: (a, b) => `Jugador ${a}, escribe una palabra secreta. Jugador ${b}, ¡no mires!`,
      secret: "Palabra secreta",
      catHint: "Pista de categoría (opcional)",
      show: "Mostrar la palabra",
      hide: "Ocultar la palabra",
      start: "Empezar a adivinar",
      bad: "Usa una sola palabra de 2 a 14 letras, sin espacios ni números.",
      typing: (a, b) => `¡Sin mirar, jugador ${b}! El jugador ${a} está eligiendo una palabra.`,
      guess: (b) => `Jugador ${b}, ¡te toca adivinar!`,
      found: (b) => `¡El jugador ${b} la encontró!`,
      survived: (a) => `¡Gana la palabra del jugador ${a}!`,
      nextRound: "Siguiente ronda",
    },
    race: {
      intro: "Echa una carrera: los dos tenéis la misma palabra. ¡Gana quien la encuentre primero!",
      youOut: "¡Chapuzón! Te quedaste sin fallos. A ver si tu rival la encuentra.",
      theyOut: (n) => `¡${n} se quedó sin fallos! Tómate tu tiempo.`,
      bothOut: "Nadie la encontró",
      wordWas: (w) => `La palabra era ${w}.`,
    },
  },
  pt: {
    help: "Adivinhe a palavra escondida letra por letra. Cada erro acrescenta um traço de giz; quando o bonequinho fica completo, ele cai no lago. A categoria é a sua dica.",
    coachTitle: "Como jogar o Jogo da Forca",
    coach: [
      "Há uma palavra escondida no quadro, com um espaço para cada letra. A categoria acima é a sua dica.",
      "Toque numa letra (ou digite). Se ela estiver na palavra, aparece em todos os lugares onde está.",
      "Cada erro acrescenta um traço ao desenho de giz. Descubra a palavra antes de o boneco ficar completo, senão ele vai dar um mergulho!",
    ],
    ok: "Vamos jogar!",
    category: "Categoria",
    freeWord: "A palavra de um amigo",
    misses: "Erros",
    streak: "Sequência",
    dailyStreak: "Sequência diária",
    word: "Palavra",
    hidden: "letra escondida",
    keyHit: "está na palavra",
    keyMiss: "não está na palavra",
    keyboard: "Letras",
    board: (left) => `Desenho de giz num quadro de madeira. ${left === 1 ? "Resta 1 erro" : `Restam ${left} erros`}.`,
    wonTitles: ["Perfeito!", "Bem adivinhado!", "Ufa, por pouco!"],
    wonBody: (m, max) => `Você descobriu a palavra com ${m} de ${max} erros.`,
    lostTitle: "Tchibum!",
    lostBody: (w) => `Era ${w}.`,
    practice: "Treino",
    dailyDone: (h, m) => `Palavra de hoje concluída! A próxima chega em ${h} h ${m} min.`,
    hop: {
      start: (cat, n) => `Uma palavra de ${n} letras de “${cat}”. Escolha uma letra!`,
      startFree: (n) => `Uma palavra secreta de ${n} letras. Escolha uma letra!`,
      hit: [(ch) => `Isso! Tem ${ch}.`, (ch) => `Croac! O ${ch} encaixa.`, (ch) => `Boa, ${ch}!`],
      hitMany: (ch, n) => `O ${ch} aparece ${n} vezes!`,
      miss: [(ch) => `Não tem ${ch}. Continue!`, (ch) => `O ${ch} não está. Tente outra!`, (ch) => `Hmm, desta vez não tem ${ch}.`],
      last: "Cuidado! Mais um erro e ele vai para a água!",
      splash: (w) => `Tchibum! Era ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Tente o ${s.letter}: é uma das letras mais comuns que você ainda não tentou.`
        : s.fit === 1
          ? `Só uma palavra ainda serve, e ela tem ${s.letter}.`
          : s.from === "cat" && cat
            ? `Tente o ${s.letter}: está em ${s.have} das ${s.fit} palavras de “${cat}” que ainda servem.`
            : `Tente o ${s.letter}: está em ${s.have} das ${s.fit} palavras que eu conheço e que ainda servem.`,
    two: {
      player: (n) => `Jogador ${n}`,
      setupTitle: (a, b) => `Jogador ${a}, digite uma palavra secreta. Jogador ${b}, não olhe!`,
      secret: "Palavra secreta",
      catHint: "Dica de categoria (opcional)",
      show: "Mostrar a palavra",
      hide: "Esconder a palavra",
      start: "Começar a adivinhar",
      bad: "Use uma só palavra de 2 a 14 letras, sem espaços nem números.",
      typing: (a, b) => `Sem espiar, jogador ${b}! O jogador ${a} está escolhendo uma palavra.`,
      guess: (b) => `Jogador ${b}, sua vez de adivinhar!`,
      found: (b) => `O jogador ${b} descobriu!`,
      survived: (a) => `A palavra do jogador ${a} venceu!`,
      nextRound: "Próxima rodada",
    },
    race: {
      intro: "Desafie um amigo: vocês têm a mesma palavra. Quem descobrir primeiro vence!",
      youOut: "Tchibum! Seus erros acabaram. Vamos ver se o outro descobre.",
      theyOut: (n) => `${n} ficou sem erros! Com calma.`,
      bothOut: "Ninguém descobriu",
      wordWas: (w) => `A palavra era ${w}.`,
    },
  },
  tr: {
    help: "Gizli kelimeyi harf harf tahmin et. Her yanlış tahmin tebeşir çizimine bir çizgi ekler; küçük adam tamamlanınca göle düşer. Kategori senin ipucun.",
    coachTitle: "Adam Asmaca nasıl oynanır",
    coach: [
      "Tahtada gizli bir kelime var, her harf için bir boşluk. Üstteki kategori senin ipucun.",
      "Bir harfe dokun (ya da yaz). Harf kelimede varsa, bulunduğu her yerde görünür.",
      "Her yanlış tahmin tebeşir çizimine bir çizgi ekler. Adam tamamlanmadan kelimeyi bul, yoksa göle düşer!",
    ],
    ok: "Hadi oynayalım!",
    category: "Kategori",
    freeWord: "Bir arkadaşın kelimesi",
    misses: "Hatalar",
    streak: "Seri",
    dailyStreak: "Günlük seri",
    word: "Kelime",
    hidden: "gizli harf",
    keyHit: "kelimede var",
    keyMiss: "kelimede yok",
    keyboard: "Harfler",
    board: (left) => `Ahşap tahtada tebeşir çizimi. ${left} hata hakkı kaldı.`,
    wonTitles: ["Kusursuz!", "Güzel tahmin!", "Oh be, son anda!"],
    wonBody: (m, max) => `Kelimeyi ${max} hata hakkından ${m} tanesini kullanarak buldun.`,
    lostTitle: "Şap!",
    lostBody: (w) => `Kelime ${w} idi.`,
    practice: "Alıştırma",
    dailyDone: (h, m) => `Bugünün kelimesi tamam! Yenisi ${h} sa ${m} dk sonra geliyor.`,
    hop: {
      start: (cat, n) => `“${cat}” kategorisinden ${n} harfli bir kelime. Bir harf seç!`,
      startFree: (n) => `${n} harfli gizli bir kelime. Bir harf seç!`,
      hit: [(ch) => `Evet! ${ch} var.`, (ch) => `Vrak! ${ch} tuttu.`, (ch) => `Güzel, ${ch} doğru!`],
      hitMany: (ch, n) => `${ch} tam ${n} kez geçiyor!`,
      miss: [(ch) => `${ch} yok. Devam!`, (ch) => `${ch} kelimede yok. Başka bir harf dene!`, (ch) => `Hmm, bu sefer ${ch} yok.`],
      last: "Dikkat! Bir hata daha yaparsan adam suya düşecek!",
      splash: (w) => `Şap! Kelime ${w} idi.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `${s.letter} harfini dene: henüz denemediğin en yaygın harflerden biri.`
        : s.fit === 1
          ? `Artık tek bir kelime uyuyor ve içinde ${s.letter} var.`
          : s.from === "cat" && cat
            ? `${s.letter} harfini dene: “${cat}” kategorisinde hâlâ uyan ${s.fit} kelimenin ${s.have} tanesinde var.`
            : `${s.letter} harfini dene: bildiğim ve hâlâ uyan ${s.fit} kelimenin ${s.have} tanesinde var.`,
    two: {
      player: (n) => `${n}. oyuncu`,
      setupTitle: (a, b) => `${a}. oyuncu, gizli bir kelime yaz. ${b}. oyuncu, bakma!`,
      secret: "Gizli kelime",
      catHint: "Kategori ipucu (isteğe bağlı)",
      show: "Kelimeyi göster",
      hide: "Kelimeyi gizle",
      start: "Tahmine başla",
      bad: "2 ile 14 harf arası tek bir kelime yaz; boşluk ve rakam olmasın.",
      typing: (a, b) => `Bakmak yok, ${b}. oyuncu! ${a}. oyuncu bir kelime seçiyor.`,
      guess: (b) => `${b}. oyuncu, tahmin sırası sende!`,
      found: (b) => `${b}. oyuncu kelimeyi buldu!`,
      survived: (a) => `${a}. oyuncunun kelimesi kazandı!`,
      nextRound: "Sonraki tur",
    },
    race: {
      intro: "Arkadaşınla yarış: ikinize de aynı kelime geliyor. İlk bulan kazanır!",
      youOut: "Şap! Hata hakkın bitti. Bakalım rakibin bulabilecek mi.",
      theyOut: (n) => `${n} hata hakkını bitirdi! Acele etme.`,
      bothOut: "Kimse bulamadı",
      wordWas: (w) => `Kelime ${w} idi.`,
    },
  },
  fr: {
    help: "Devinez le mot caché lettre par lettre. Chaque erreur ajoute un trait de craie ; quand le petit bonhomme est complet, il tombe dans le lac. La catégorie est votre indice.",
    coachTitle: "Comment jouer au pendu",
    coach: [
      "Un mot caché attend au tableau, une case par lettre. La catégorie au-dessus est votre indice.",
      "Touchez une lettre (ou tapez-la). Si elle est dans le mot, elle apparaît partout où elle se trouve.",
      "Chaque erreur ajoute un trait au dessin à la craie. Trouvez le mot avant que le bonhomme soit complet, sinon il fait plouf !",
    ],
    ok: "C'est parti !",
    category: "Catégorie",
    freeWord: "Le mot d'un ami",
    misses: "Erreurs",
    streak: "Série",
    dailyStreak: "Série du jour",
    word: "Mot",
    hidden: "lettre cachée",
    keyHit: "dans le mot",
    keyMiss: "pas dans le mot",
    keyboard: "Lettres",
    board: (left) => `Dessin à la craie sur un tableau en bois. ${left === 1 ? "Il reste 1 erreur" : `Il reste ${left} erreurs`}.`,
    wonTitles: ["Sans faute !", "Bien deviné !", "Ouf, de justesse !"],
    wonBody: (m, max) => `Vous avez trouvé le mot avec ${m} erreur${m > 1 ? "s" : ""} sur ${max}.`,
    lostTitle: "Plouf !",
    lostBody: (w) => `C'était ${w}.`,
    practice: "Entraînement",
    dailyDone: (h, m) => `Le mot du jour est fait ! Le prochain arrive dans ${h} h ${m} min.`,
    hop: {
      start: (cat, n) => `Un mot de ${n} lettres, catégorie « ${cat} ». Choisissez une lettre !`,
      startFree: (n) => `Un mot secret de ${n} lettres. Choisissez une lettre !`,
      hit: [(ch) => `Oui ! Il y a un ${ch}.`, (ch) => `Croâ ! Le ${ch} y est.`, (ch) => `Bien vu, le ${ch} !`],
      hitMany: (ch, n) => `Le ${ch} apparaît ${n} fois !`,
      miss: [(ch) => `Pas de ${ch}. Continuez !`, (ch) => `Le ${ch} n'y est pas. Essayez-en une autre !`, (ch) => `Hmm, pas de ${ch} cette fois.`],
      last: "Attention ! Encore une erreur et il fait plouf !",
      splash: (w) => `Plouf ! C'était ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Essayez le ${s.letter} : c'est l'une des lettres les plus courantes pas encore essayées.`
        : s.fit === 1
          ? `Il ne reste qu'un mot possible, et il contient un ${s.letter}.`
          : s.from === "cat" && cat
            ? `Essayez le ${s.letter} : il est dans ${s.have} des ${s.fit} mots de « ${cat} » encore possibles.`
            : `Essayez le ${s.letter} : il est dans ${s.have} des ${s.fit} mots que je connais encore possibles.`,
    two: {
      player: (n) => `Joueur ${n}`,
      setupTitle: (a, b) => `Joueur ${a}, tapez un mot secret. Joueur ${b}, ne regardez pas !`,
      secret: "Mot secret",
      catHint: "Indice de catégorie (facultatif)",
      show: "Afficher le mot",
      hide: "Masquer le mot",
      start: "Commencer à deviner",
      bad: "Un seul mot de 2 à 14 lettres, sans espaces ni chiffres.",
      typing: (a, b) => `On ne regarde pas, joueur ${b} ! Le joueur ${a} choisit un mot.`,
      guess: (b) => `Joueur ${b}, à vous de deviner !`,
      found: (b) => `Le joueur ${b} a trouvé !`,
      survived: (a) => `Le mot du joueur ${a} a gagné !`,
      nextRound: "Manche suivante",
    },
    race: {
      intro: "Faites la course : vous avez le même mot. Le premier qui le trouve gagne !",
      youOut: "Plouf ! Plus d'erreurs permises. Voyons si l'autre le trouve.",
      theyOut: (n) => `${n} n'a plus d'erreurs permises ! Prenez votre temps.`,
      bothOut: "Personne n'a trouvé",
      wordWas: (w) => `Le mot était ${w}.`,
    },
  },
  de: {
    help: "Errate das versteckte Wort Buchstabe für Buchstabe. Jeder Fehler malt einen Kreidestrich dazu; ist das Männchen fertig, plumpst es in den See. Die Kategorie ist dein Tipp.",
    coachTitle: "So spielst du Galgenmännchen",
    coach: [
      "Auf der Tafel wartet ein verstecktes Wort, ein Feld pro Buchstabe. Die Kategorie darüber ist dein Tipp.",
      "Tippe einen Buchstaben an (oder schreib ihn). Steckt er im Wort, erscheint er an jeder Stelle, an die er gehört.",
      "Jeder Fehler malt einen Strich an die Kreidezeichnung. Finde das Wort, bevor das Männchen fertig ist, sonst geht es baden!",
    ],
    ok: "Los geht's!",
    category: "Kategorie",
    freeWord: "Das Wort eines Freundes",
    misses: "Fehler",
    streak: "Serie",
    dailyStreak: "Tagesserie",
    word: "Wort",
    hidden: "versteckter Buchstabe",
    keyHit: "im Wort",
    keyMiss: "nicht im Wort",
    keyboard: "Buchstaben",
    board: (left) => `Kreidezeichnung auf einer Holztafel. Noch ${left} Fehler frei.`,
    wonTitles: ["Fehlerlos!", "Gut geraten!", "Puh, knapp geschafft!"],
    wonBody: (m, max) => `Du hast das Wort mit ${m} von ${max} Fehlern gefunden.`,
    lostTitle: "Platsch!",
    lostBody: (w) => `Es war ${w}.`,
    practice: "Üben",
    dailyDone: (h, m) => `Das Wort des Tages ist geschafft! Das nächste kommt in ${h} Std. ${m} Min.`,
    hop: {
      start: (cat, n) => `Ein Wort mit ${n} Buchstaben aus „${cat}“. Wähl einen Buchstaben!`,
      startFree: (n) => `Ein geheimes Wort mit ${n} Buchstaben. Wähl einen Buchstaben!`,
      hit: [(ch) => `Ja! ${ch} ist drin.`, (ch) => `Quak! ${ch} passt.`, (ch) => `Gut so, ${ch}!`],
      hitMany: (ch, n) => `${ch} kommt ${n}-mal vor!`,
      miss: [(ch) => `Kein ${ch}. Weiter!`, (ch) => `${ch} ist nicht drin. Probier einen anderen!`, (ch) => `Hm, diesmal kein ${ch}.`],
      last: "Vorsicht! Noch ein Fehler und es geht baden!",
      splash: (w) => `Platsch! Es war ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Probier ${s.letter}: einer der häufigsten Buchstaben, die du noch nicht hattest.`
        : s.fit === 1
          ? `Nur noch ein Wort passt, und da steckt ${s.letter} drin.`
          : s.from === "cat" && cat
            ? `Probier ${s.letter}: Er steckt in ${s.have} von ${s.fit} Wörtern aus „${cat}“, die noch passen.`
            : `Probier ${s.letter}: Er steckt in ${s.have} von ${s.fit} Wörtern, die ich kenne und die noch passen.`,
    two: {
      player: (n) => `Spieler ${n}`,
      setupTitle: (a, b) => `Spieler ${a}, schreib ein geheimes Wort. Spieler ${b}, nicht hinschauen!`,
      secret: "Geheimes Wort",
      catHint: "Kategorie-Tipp (optional)",
      show: "Wort zeigen",
      hide: "Wort verbergen",
      start: "Raten starten",
      bad: "Ein einziges Wort mit 2 bis 14 Buchstaben, ohne Leerzeichen und Ziffern.",
      typing: (a, b) => `Nicht schummeln, Spieler ${b}! Spieler ${a} sucht ein Wort aus.`,
      guess: (b) => `Spieler ${b}, du rätst!`,
      found: (b) => `Spieler ${b} hat es gefunden!`,
      survived: (a) => `Das Wort von Spieler ${a} hat gewonnen!`,
      nextRound: "Nächste Runde",
    },
    race: {
      intro: "Wettlauf mit einem Freund: Ihr bekommt dasselbe Wort. Wer es zuerst findet, gewinnt!",
      youOut: "Platsch! Keine Fehler mehr frei. Mal sehen, ob dein Gegner es findet.",
      theyOut: (n) => `${n} hat keine Fehler mehr frei! Lass dir Zeit.`,
      bothOut: "Niemand hat es gefunden",
      wordWas: (w) => `Das Wort war ${w}.`,
    },
  },
};
