import type { Locale } from "@/lib/i18n";
import type { Suggestion } from "./engine";

export type HmStrings = {
  help: string;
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
  /** Online tables: one person sets the word, the others take turns guessing on one drawing. */
  party: {
    intro: string;
    rules: string;
    setTitle: string;
    setBody: string;
    useWord: string;
    pickForMe: string;
    passOn: string;
    choosing: (name: string) => string;
    waitBody: string;
    handTo: string;
    youChoose: string;
    yourGuess: string;
    theirGuess: (name: string) => string;
    hit: (ch: string, n: number) => string;
    miss: (ch: string) => string;
    auto: (name: string) => string;
    yourWord: string;
    found: (name: string) => string;
    foundYou: string;
    survived: (name: string) => string;
    survivedYou: string;
    nobody: string;
    wordWas: (w: string) => string;
    roundPoints: string;
    points: string;
  };
};

export const hmStrings: Record<Locale, HmStrings> = {
  en: {
    help: "Guess the hidden word one letter at a time. Every miss adds a chalk stroke; when the little figure is finished, he tumbles into the lake. The category is your hint.",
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
      hit: [(ch) => `Yes! ${ch} is in there.`, (ch) => `${ch} fits.`, (ch) => `Nice one, ${ch} it is!`],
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
    party: {
      intro: "One person sets a secret word; everyone else takes turns guessing letters on the same drawing. Right letters score points.",
      rules: "Each right letter scores a point for every box it fills, and the letter that completes the word scores 2 more. If the drawing is finished first, the word-setter scores 5.",
      setTitle: "Your turn to choose a secret word",
      setBody: "One word, 2 to 14 letters. The others won't see it.",
      useWord: "Use this word",
      pickForMe: "Pick a word for me",
      passOn: "Let someone else choose",
      choosing: (n) => `${n} is choosing a word`,
      waitBody: "Get ready to guess. You take turns, one letter each.",
      handTo: "Let someone else choose:",
      youChoose: "Your turn to choose a word. Nobody else can see it.",
      yourGuess: "Your turn to guess a letter.",
      theirGuess: (n) => `${n} is guessing.`,
      hit: (ch, n) => (n > 1 ? `${ch} is in it ${n} times.` : `${ch} is in it.`),
      miss: (ch) => `No ${ch}.`,
      auto: (n) => `${n} ran out of time, so Hops tried a letter.`,
      yourWord: "Your word",
      found: (n) => `${n} found the word!`,
      foundYou: "You found the word!",
      survived: (n) => `Nobody found ${n}'s word`,
      survivedYou: "Nobody found your word!",
      nobody: "Nobody found it",
      wordWas: (w) => `The word was ${w}.`,
      roundPoints: "Your points this round",
      points: "Points",
    },
  },
  es: {
    help: "Adivina la palabra oculta letra a letra. Cada fallo añade un trazo de tiza; cuando el muñequito está completo, se cae al lago. La categoría es tu pista.",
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
      hit: [(ch) => `¡Sí! La ${ch} está.`, (ch) => `La ${ch} encaja.`, (ch) => `¡Bien, la ${ch}!`],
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
    party: {
      intro: "Una persona elige una palabra secreta; los demás adivinan letras por turnos en el mismo dibujo. Cada letra acertada suma puntos.",
      rules: "Cada letra acertada suma un punto por cada casilla que llena, y la letra que completa la palabra suma 2 más. Si el dibujo se completa antes, quien eligió la palabra suma 5.",
      setTitle: "Te toca elegir una palabra secreta",
      setBody: "Una sola palabra de 2 a 14 letras. Los demás no la verán.",
      useWord: "Usar esta palabra",
      pickForMe: "Elige una por mí",
      passOn: "Que elija otra persona",
      choosing: (n) => `${n} está eligiendo una palabra`,
      waitBody: "Prepárate para adivinar. Van por turnos, una letra cada uno.",
      handTo: "Que elija otra persona:",
      youChoose: "Te toca elegir una palabra. Nadie más puede verla.",
      yourGuess: "Te toca adivinar una letra.",
      theirGuess: (n) => `Le toca a ${n}.`,
      hit: (ch, n) => (n > 1 ? `La ${ch} está ${n} veces.` : `La ${ch} está.`),
      miss: (ch) => `No hay ${ch}.`,
      auto: (n) => `A ${n} se le acabó el tiempo, así que Hops probó una letra.`,
      yourWord: "Tu palabra",
      found: (n) => `¡${n} encontró la palabra!`,
      foundYou: "¡Encontraste la palabra!",
      survived: (n) => `Nadie encontró la palabra de ${n}`,
      survivedYou: "¡Nadie encontró tu palabra!",
      nobody: "Nadie la encontró",
      wordWas: (w) => `La palabra era ${w}.`,
      roundPoints: "Tus puntos en esta ronda",
      points: "Puntos",
    },
  },
  pt: {
    help: "Adivinhe a palavra escondida letra por letra. Cada erro acrescenta um traço de giz; quando o bonequinho fica completo, ele cai no lago. A categoria é a sua dica.",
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
      hit: [(ch) => `Isso! Tem ${ch}.`, (ch) => `O ${ch} encaixa.`, (ch) => `Boa, ${ch}!`],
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
    party: {
      intro: "Uma pessoa escolhe uma palavra secreta; os outros revezam tentando letras no mesmo desenho. Cada letra certa vale pontos.",
      rules: "Cada letra certa vale um ponto por casa que preenche, e a letra que completa a palavra vale mais 2. Se o desenho ficar pronto antes, quem escolheu a palavra ganha 5.",
      setTitle: "Sua vez de escolher uma palavra secreta",
      setBody: "Uma só palavra de 2 a 14 letras. Os outros não vão vê-la.",
      useWord: "Usar esta palavra",
      pickForMe: "Escolha uma para mim",
      passOn: "Deixar outra pessoa escolher",
      choosing: (n) => `${n} está escolhendo uma palavra`,
      waitBody: "Prepare-se para adivinhar. Vocês revezam, uma letra por vez.",
      handTo: "Deixar outra pessoa escolher:",
      youChoose: "Sua vez de escolher uma palavra. Ninguém mais pode vê-la.",
      yourGuess: "Sua vez de tentar uma letra.",
      theirGuess: (n) => `Vez de ${n}.`,
      hit: (ch, n) => (n > 1 ? `Tem ${ch}, ${n} vezes.` : `Tem ${ch}.`),
      miss: (ch) => `Não tem ${ch}.`,
      auto: (n) => `O tempo de ${n} acabou, então o Hops tentou uma letra.`,
      yourWord: "Sua palavra",
      found: (n) => `${n} descobriu a palavra!`,
      foundYou: "Você descobriu a palavra!",
      survived: (n) => `Ninguém descobriu a palavra de ${n}`,
      survivedYou: "Ninguém descobriu a sua palavra!",
      nobody: "Ninguém descobriu",
      wordWas: (w) => `A palavra era ${w}.`,
      roundPoints: "Seus pontos nesta rodada",
      points: "Pontos",
    },
  },
  tr: {
    help: "Gizli kelimeyi harf harf tahmin et. Her yanlış tahmin tebeşir çizimine bir çizgi ekler; küçük adam tamamlanınca göle düşer. Kategori senin ipucun.",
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
      hit: [(ch) => `Evet! ${ch} var.`, (ch) => `${ch} tuttu.`, (ch) => `Güzel, ${ch} doğru!`],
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
    party: {
      intro: "Biri gizli bir kelime seçer; diğerleri aynı çizim üzerinde sırayla harf tahmin eder. Her doğru harf puan getirir.",
      rules: "Her doğru harf, doldurduğu her kutu için 1 puan getirir; kelimeyi tamamlayan harf 2 puan daha kazanır. Çizim önce biterse kelimeyi seçen 5 puan alır.",
      setTitle: "Gizli kelimeyi seçme sırası sende",
      setBody: "2 ile 14 harf arası tek bir kelime. Diğerleri göremez.",
      useWord: "Bu kelimeyi kullan",
      pickForMe: "Benim için seç",
      passOn: "Başkası seçsin",
      choosing: (n) => `${n} bir kelime seçiyor`,
      waitBody: "Tahmine hazırlan. Sırayla oynanır, her seferinde bir harf.",
      handTo: "Başkası seçsin:",
      youChoose: "Kelime seçme sırası sende. Kimse göremez.",
      yourGuess: "Harf tahmin etme sırası sende.",
      theirGuess: (n) => `Sıra ${n} oyuncusunda.`,
      hit: (ch, n) => (n > 1 ? `${ch} harfi ${n} kez var.` : `${ch} harfi var.`),
      miss: (ch) => `${ch} harfi yok.`,
      auto: (n) => `${n} için süre doldu, Hops bir harf denedi.`,
      yourWord: "Senin kelimen",
      found: (n) => `${n} kelimeyi buldu!`,
      foundYou: "Kelimeyi buldun!",
      survived: (n) => `${n} oyuncusunun kelimesini kimse bulamadı`,
      survivedYou: "Kelimeni kimse bulamadı!",
      nobody: "Kimse bulamadı",
      wordWas: (w) => `Kelime ${w} idi.`,
      roundPoints: "Bu turdaki puanın",
      points: "Puan",
    },
  },
  fr: {
    help: "Devinez le mot caché lettre par lettre. Chaque erreur ajoute un trait de craie ; quand le petit bonhomme est complet, il tombe dans le lac. La catégorie est votre indice.",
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
      hit: [(ch) => `Oui ! Il y a un ${ch}.`, (ch) => `Le ${ch} y est.`, (ch) => `Bien vu, le ${ch} !`],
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
    party: {
      intro: "Une personne choisit un mot secret ; les autres proposent des lettres à tour de rôle sur le même dessin. Chaque bonne lettre rapporte des points.",
      rules: "Chaque bonne lettre rapporte un point par case remplie, et la lettre qui complète le mot rapporte 2 points de plus. Si le dessin est terminé avant, la personne qui a choisi le mot marque 5 points.",
      setTitle: "À vous de choisir un mot secret",
      setBody: "Un seul mot de 2 à 14 lettres. Les autres ne le verront pas.",
      useWord: "Valider ce mot",
      pickForMe: "Choisir un mot pour moi",
      passOn: "Laisser quelqu'un d'autre choisir",
      choosing: (n) => `${n} choisit un mot`,
      waitBody: "Préparez-vous à deviner. Chacun son tour, une lettre à la fois.",
      handTo: "Laisser choisir :",
      youChoose: "À vous de choisir un mot. Personne d'autre ne peut le voir.",
      yourGuess: "À vous de proposer une lettre.",
      theirGuess: (n) => `Au tour de ${n}.`,
      hit: (ch, n) => (n > 1 ? `Il y a ${n} ${ch}.` : `Il y a un ${ch}.`),
      miss: (ch) => `Pas de ${ch}.`,
      auto: (n) => `${n} n'avait plus de temps, Hops a proposé une lettre.`,
      yourWord: "Votre mot",
      found: (n) => `${n} a trouvé le mot !`,
      foundYou: "Vous avez trouvé le mot !",
      survived: (n) => `Personne n'a trouvé le mot de ${n}`,
      survivedYou: "Personne n'a trouvé votre mot !",
      nobody: "Personne n'a trouvé",
      wordWas: (w) => `Le mot était ${w}.`,
      roundPoints: "Vos points cette manche",
      points: "Points",
    },
  },
  de: {
    help: "Errate das versteckte Wort Buchstabe für Buchstabe. Jeder Fehler malt einen Kreidestrich dazu; ist das Männchen fertig, plumpst es in den See. Die Kategorie ist dein Tipp.",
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
      hit: [(ch) => `Ja! ${ch} ist drin.`, (ch) => `${ch} passt.`, (ch) => `Gut so, ${ch}!`],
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
    party: {
      intro: "Eine Person wählt ein geheimes Wort, alle anderen raten abwechselnd Buchstaben an derselben Zeichnung. Jeder richtige Buchstabe bringt Punkte.",
      rules: "Jeder richtige Buchstabe bringt einen Punkt pro Feld, das er füllt, und der Buchstabe, der das Wort vollendet, 2 Punkte mehr. Ist die Zeichnung vorher fertig, bekommt die Person mit dem Wort 5 Punkte.",
      setTitle: "Du wählst das geheime Wort",
      setBody: "Ein Wort mit 2 bis 14 Buchstaben. Die anderen sehen es nicht.",
      useWord: "Dieses Wort nehmen",
      pickForMe: "Wähl eins für mich",
      passOn: "Jemand anderes soll wählen",
      choosing: (n) => `${n} wählt ein Wort`,
      waitBody: "Mach dich bereit zum Raten. Ihr seid abwechselnd dran, ein Buchstabe pro Zug.",
      handTo: "Jemand anderes soll wählen:",
      youChoose: "Du wählst ein Wort. Niemand sonst kann es sehen.",
      yourGuess: "Du bist dran: Rate einen Buchstaben.",
      theirGuess: (n) => `${n} ist dran.`,
      hit: (ch, n) => (n > 1 ? `${ch} kommt ${n}-mal vor.` : `${ch} kommt vor.`),
      miss: (ch) => `Kein ${ch}.`,
      auto: (n) => `${n} hatte keine Zeit mehr, also hat Hops einen Buchstaben probiert.`,
      yourWord: "Dein Wort",
      found: (n) => `${n} hat das Wort gefunden!`,
      foundYou: "Du hast das Wort gefunden!",
      survived: (n) => `Niemand hat das Wort von ${n} gefunden`,
      survivedYou: "Niemand hat dein Wort gefunden!",
      nobody: "Niemand hat es gefunden",
      wordWas: (w) => `Das Wort war ${w}.`,
      roundPoints: "Deine Punkte in dieser Runde",
      points: "Punkte",
    },
  },
  it: {
    help: "Indovina la parola nascosta una lettera alla volta. Ogni errore aggiunge un tratto di gesso; quando il omino è completo, finisce dritto nel lago. La categoria è il tuo suggerimento.",
    category: "Categoria",
    freeWord: "La parola di un amico",
    misses: "Errori",
    streak: "Serie",
    dailyStreak: "Serie giornaliera",
    word: "Parola",
    hidden: "lettera nascosta",
    keyHit: "nella parola",
    keyMiss: "non è nella parola",
    keyboard: "Lettere",
    board: (left) => `Disegno col gesso su una lavagna di legno. ${left === 1 ? `Ti resta ${left} errore` : `Ti restano ${left} errori`}.`,
    wonTitles: ["Perfetto!", "Ben indovinata!", "Uff, ce l’hai fatta!"],
    wonBody: (m, max) => `Hai trovato la parola con ${m} errori su ${max}.`,
    lostTitle: "Splash!",
    lostBody: (w) => `Era ${w}.`,
    practice: "Allenamento",
    dailyDone: (h, m) => `La parola di oggi è fatta! Ne arriva una nuova tra ${h} h ${m} min.`,
    hop: {
      start: (cat, n) => `Una parola di ${n} lettere da «${cat}». Scegli una lettera!`,
      startFree: (n) => `Una parola segreta di ${n} lettere. Scegli una lettera!`,
      hit: [(ch) => `Sì! C’è la ${ch}.`, (ch) => `La ${ch} ci sta.`, (ch) => `Bel colpo, ${ch} è giusta!`],
      hitMany: (ch, n) => `La ${ch} compare ${n} volte!`,
      miss: [(ch) => `Niente ${ch}. Avanti così!`, (ch) => `La ${ch} non c’è. Prova un’altra!`, (ch) => `Mmh, stavolta niente ${ch}.`],
      last: "Attenzione! Un altro errore e si fa un bel bagno!",
      splash: (w) => `Splash! Era ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Prova la ${s.letter}: è una delle lettere più comuni che non hai ancora provato.`
        : s.fit === 1
          ? `Ormai c’è una sola parola possibile, e contiene la ${s.letter}.`
          : s.from === "cat" && cat
            ? `Prova la ${s.letter}: è presente in ${s.have} delle ${s.fit} parole di «${cat}» ancora possibili.`
            : `Prova la ${s.letter}: è presente in ${s.have} delle ${s.fit} parole che conosco e che ancora vanno bene.`,
    two: {
      player: (n) => `Giocatore ${n}`,
      setupTitle: (a, b) => `Giocatore ${a}, scrivi una parola segreta. Giocatore ${b}, non guardare!`,
      secret: "Parola segreta",
      catHint: "Indizio sulla categoria (facoltativo)",
      show: "Mostra la parola",
      hide: "Nascondi la parola",
      start: "Inizia a indovinare",
      bad: "Usa una sola parola da 2 a 14 lettere, senza spazi né numeri.",
      typing: (a, b) => `Niente sbirciate, Giocatore ${b}! Il Giocatore ${a} sta scegliendo una parola.`,
      guess: (b) => `Giocatore ${b}, tocca a te indovinare!`,
      found: (b) => `Il Giocatore ${b} l’ha trovata!`,
      survived: (a) => `Ha vinto la parola del Giocatore ${a}!`,
      nextRound: "Prossimo round",
    },
    party: {
      intro: "Una persona sceglie una parola segreta; tutti gli altri si alternano a indovinare le lettere sullo stesso disegno. Le lettere giuste fanno punti.",
      rules: "Ogni lettera giusta vale un punto per ogni casella che riempie, e la lettera che completa la parola ne vale 2 in più. Se il disegno viene completato prima, chi ha scelto la parola prende 5 punti.",
      setTitle: "Tocca a te scegliere una parola segreta",
      setBody: "Una sola parola, da 2 a 14 lettere. Gli altri non la vedranno.",
      useWord: "Usa questa parola",
      pickForMe: "Scegline una per me",
      passOn: "Lascia scegliere a un altro",
      choosing: (n) => `${n} sta scegliendo una parola`,
      waitBody: "Preparati a indovinare. Vi alternate, una lettera a testa.",
      handTo: "Lascia scegliere a un altro:",
      youChoose: "Tocca a te scegliere una parola. Nessun altro può vederla.",
      yourGuess: "Tocca a te indovinare una lettera.",
      theirGuess: (n) => `${n} sta indovinando.`,
      hit: (ch, n) => (n > 1 ? `La ${ch} c’è ${n} volte.` : `La ${ch} c’è.`),
      miss: (ch) => `Niente ${ch}.`,
      auto: (n) => `A ${n} è scaduto il tempo, quindi Hops ha provato una lettera.`,
      yourWord: "La tua parola",
      found: (n) => `${n} ha trovato la parola!`,
      foundYou: "Hai trovato la parola!",
      survived: (n) => `Nessuno ha trovato la parola di ${n}`,
      survivedYou: "Nessuno ha trovato la tua parola!",
      nobody: "Nessuno l’ha trovata",
      wordWas: (w) => `La parola era ${w}.`,
      roundPoints: "I tuoi punti in questo round",
      points: "Punti",
    },
  },
  pl: {
    help: "Zgadnij ukryte słowo, litera po literze. Każda pomyłka dodaje kreskę kredą; gdy ludzik jest gotowy, wpada do jeziora. Kategoria to twoja podpowiedź.",
    category: "Kategoria",
    freeWord: "Słowo znajomego",
    misses: "Pomyłki",
    streak: "Seria",
    dailyStreak: "Seria dni",
    word: "Słowo",
    hidden: "ukryta litera",
    keyHit: "jest w słowie",
    keyMiss: "nie ma w słowie",
    keyboard: "Litery",
    board: (left) => `Rysunek kredą na drewnianej tablicy. Pozostało pomyłek: ${left}.`,
    wonTitles: ["Bezbłędnie!", "Dobrze zgadnięte!", "Uff, udało się!"],
    wonBody: (m, max) => `Słowo odgadnięte! Pomyłki: ${m} z ${max}.`,
    lostTitle: "Plusk!",
    lostBody: (w) => `Szukane słowo: ${w}.`,
    practice: "Trening",
    dailyDone: (h, m) => `Dzisiejsze słowo zaliczone! Nowe za ${h} h ${m} min.`,
    hop: {
      start: (cat, n) => `Kategoria „${cat}”, liczba liter: ${n}. Wybierz literę!`,
      startFree: (n) => `Tajne słowo, liczba liter: ${n}. Wybierz literę!`,
      hit: [(ch) => `Tak! ${ch} jest w słowie.`, (ch) => `${ch} pasuje.`, (ch) => `Dobry strzał, ${ch}!`],
      hitMany: (ch, n) => `${ch} pojawia się tu ${n}×!`,
      miss: [(ch) => `Nie ma ${ch}. Dalej!`, (ch) => `${ch} tu nie ma. Spróbuj innej!`, (ch) => `Hmm, tym razem bez ${ch}.`],
      last: "Uwaga! Jeszcze jedna pomyłka i idzie na kąpiel!",
      splash: (w) => `Plusk! Szukane słowo: ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Spróbuj ${s.letter}: to jedna z najczęstszych liter, które jeszcze nie padły.`
        : s.fit === 1
          ? `Pasuje już tylko jedno słowo i ma w sobie ${s.letter}.`
          : s.from === "cat" && cat
            ? `Spróbuj ${s.letter}: jest w ${s.have} z ${s.fit} pasujących słów z kategorii „${cat}”.`
            : `Spróbuj ${s.letter}: jest w ${s.have} z ${s.fit} pasujących słów, które znam.`,
    two: {
      player: (n) => `Gracz ${n}`,
      setupTitle: (a, b) => `Gracz ${a}, wpisz tajne słowo. Gracz ${b}, odwróć wzrok!`,
      secret: "Tajne słowo",
      catHint: "Podpowiedź: kategoria (opcjonalnie)",
      show: "Pokaż słowo",
      hide: "Ukryj słowo",
      start: "Zacznij zgadywać",
      bad: "Wpisz jedno słowo, 2–14 liter, bez spacji i cyfr.",
      typing: (a, b) => `Gracz ${b}, nie podglądaj! Gracz ${a} wybiera słowo.`,
      guess: (b) => `Gracz ${b}, teraz ty zgadujesz!`,
      found: (b) => `Gracz ${b} zgadł słowo!`,
      survived: (a) => `Słowo gracza ${a} wygrało!`,
      nextRound: "Następna runda",
    },
    party: {
      intro: "Jedna osoba wymyśla tajne słowo, a reszta po kolei zgaduje litery na tym samym rysunku. Trafione litery dają punkty.",
      rules: "Każda trafiona litera daje punkt za każde pole, które wypełni, a litera kończąca słowo daje jeszcze 2 punkty. Jeśli rysunek skończy się pierwszy, osoba układająca słowo dostaje 5 punktów.",
      setTitle: "Twoja kolej na wybór tajnego słowa",
      setBody: "Jedno słowo, 2–14 liter. Inni go nie zobaczą.",
      useWord: "Użyj tego słowa",
      pickForMe: "Wybierz za mnie",
      passOn: "Niech wybierze ktoś inny",
      choosing: (n) => `${n} wybiera słowo`,
      waitBody: "Szykuj się do zgadywania. Zgadujecie po kolei, po jednej literze.",
      handTo: "Niech wybierze ktoś inny:",
      youChoose: "Twoja kolej na wybór słowa. Nikt inny go nie widzi.",
      yourGuess: "Twoja kolej na zgadywanie litery.",
      theirGuess: (n) => `${n} zgaduje.`,
      hit: (ch, n) => (n > 1 ? `Jest tu ${ch}: ${n}×.` : `${ch} jest w słowie.`),
      miss: (ch) => `Nie ma ${ch}.`,
      auto: (n) => `Czas dla ${n} minął, więc Hops wybrał literę.`,
      yourWord: "Twoje słowo",
      found: (n) => `${n} odgaduje słowo!`,
      foundYou: "Odgadujesz słowo!",
      survived: (n) => `Słowo od ${n}: nikt go nie odgadł`,
      survivedYou: "Nikt nie odgadł twojego słowa!",
      nobody: "Nikt nie odgadł",
      wordWas: (w) => `Szukane słowo: ${w}.`,
      roundPoints: "Twoje punkty w tej rundzie",
      points: "Punkty",
    },
  },
  nl: {
    help: "Raad het verborgen woord letter voor letter. Elke fout voegt een krijtstreepje toe; als het mannetje af is, tuimelt hij in het meer. De categorie is je hint.",
    category: "Categorie",
    freeWord: "Woord van een vriend",
    misses: "Fouten",
    streak: "Reeks",
    dailyStreak: "Dagelijkse reeks",
    word: "Woord",
    hidden: "verborgen letter",
    keyHit: "zit in het woord",
    keyMiss: "zit niet in het woord",
    keyboard: "Letters",
    board: (left) => `Krijttekening op een houten bord. Nog ${left} ${left === 1 ? "fout" : "fouten"} over.`,
    wonTitles: ["Foutloos!", "Goed geraden!", "Pfoe, gelukt!"],
    wonBody: (m, max) => `Je hebt het woord geraden met ${m} van de ${max} fouten.`,
    lostTitle: "Plons!",
    lostBody: (w) => `Het was ${w}.`,
    practice: "Oefenen",
    dailyDone: (h, m) => `Het woord van vandaag zit erop! Een nieuw woord volgt over ${h} u ${m} min.`,
    hop: {
      start: (cat, n) => `Een woord van ${n} letters uit “${cat}”. Kies een letter!`,
      startFree: (n) => `Een geheim woord van ${n} letters. Kies een letter!`,
      hit: [(ch) => `Ja! ${ch} zit erin.`, (ch) => `${ch} past.`, (ch) => `Mooi, ${ch} is het!`],
      hitMany: (ch, n) => `${ch} komt ${n} keer voor!`,
      miss: [(ch) => `Geen ${ch}. Ga door!`, (ch) => `${ch} zit er niet in. Probeer een andere!`, (ch) => `Hm, deze keer geen ${ch}.`],
      last: "Pas op! Nog één fout en hij gaat zwemmen!",
      splash: (w) => `Plons! Het was ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Probeer ${s.letter}: dat is een van de meest voorkomende letters die je nog niet hebt geprobeerd.`
        : s.fit === 1
          ? `Er past nog maar één woord, en daar zit ${s.letter} in.`
          : s.from === "cat" && cat
            ? `Probeer ${s.letter}: die zit in ${s.have} van de ${s.fit} “${cat}”-woorden die nog passen.`
            : `Probeer ${s.letter}: die zit in ${s.have} van de ${s.fit} woorden die ik ken en die nog passen.`,
    two: {
      player: (n) => `Speler ${n}`,
      setupTitle: (a, b) => `Speler ${a}, typ een geheim woord. Speler ${b}, kijk weg!`,
      secret: "Geheim woord",
      catHint: "Categorie-hint (optioneel)",
      show: "Woord tonen",
      hide: "Woord verbergen",
      start: "Begin met raden",
      bad: "Gebruik één woord van 2 tot 14 letters, zonder spaties of cijfers.",
      typing: (a, b) => `Niet gluren, speler ${b}! Speler ${a} kiest een woord.`,
      guess: (b) => `Speler ${b}, jij mag raden!`,
      found: (b) => `Speler ${b} heeft het gevonden!`,
      survived: (a) => `Het woord van speler ${a} won!`,
      nextRound: "Volgende ronde",
    },
    party: {
      intro: "Eén persoon bedenkt een geheim woord; de rest raadt om de beurt letters op dezelfde tekening. Goede letters leveren punten op.",
      rules: "Elke goede letter levert een punt op per vakje dat hij vult, en de letter die het woord afmaakt geeft er 2 extra. Is de tekening eerder af, dan krijgt degene die het woord bedacht 5 punten.",
      setTitle: "Jij mag een geheim woord kiezen",
      setBody: "Eén woord van 2 tot 14 letters. De anderen zien het niet.",
      useWord: "Dit woord gebruiken",
      pickForMe: "Kies een woord voor mij",
      passOn: "Laat iemand anders kiezen",
      choosing: (n) => `${n} kiest een woord`,
      waitBody: "Maak je klaar om te raden. Jullie zijn om de beurt aan de beurt, één letter per keer.",
      handTo: "Laat iemand anders kiezen:",
      youChoose: "Jij mag een woord kiezen. Niemand anders kan het zien.",
      yourGuess: "Jij mag een letter raden.",
      theirGuess: (n) => `${n} is aan het raden.`,
      hit: (ch, n) => (n > 1 ? `${ch} zit er ${n} keer in.` : `${ch} zit erin.`),
      miss: (ch) => `Geen ${ch}.`,
      auto: (n) => `${n} was te laat, dus Hops probeerde een letter.`,
      yourWord: "Jouw woord",
      found: (n) => `${n} heeft het woord gevonden!`,
      foundYou: "Je hebt het woord gevonden!",
      survived: (n) => `Niemand vond het woord van ${n}`,
      survivedYou: "Niemand vond jouw woord!",
      nobody: "Niemand heeft het gevonden",
      wordWas: (w) => `Het woord was ${w}.`,
      roundPoints: "Jouw punten deze ronde",
      points: "Punten",
    },
  },
  sv: {
    help: "Gissa det dolda ordet en bokstav i taget. Varje fel ger ett kritstreck, och när gubben är färdigritad ramlar han i sjön. Kategorin är din ledtråd.",
    category: "Kategori",
    freeWord: "En väns ord",
    misses: "Fel",
    streak: "Svit",
    dailyStreak: "Daglig svit",
    word: "Ord",
    hidden: "dold bokstav",
    keyHit: "finns i ordet",
    keyMiss: "finns inte i ordet",
    keyboard: "Bokstäver",
    board: (left) => `Kritteckning på en trätavla. ${left} fel kvar.`,
    wonTitles: ["Felfritt!", "Bra gissat!", "Puh, det gick!"],
    wonBody: (m, max) => `Du hittade ordet med ${m} av ${max} fel.`,
    lostTitle: "Plask!",
    lostBody: (w) => `Ordet var ${w}.`,
    practice: "Träning",
    dailyDone: (h, m) => `Dagens ord är klart! Ett nytt kommer om ${h} h ${m} min.`,
    hop: {
      start: (cat, n) => `Ett ord med ${n} bokstäver från ”${cat}”. Välj en bokstav!`,
      startFree: (n) => `Ett hemligt ord med ${n} bokstäver. Välj en bokstav!`,
      hit: [(ch) => `Ja! ${ch} finns med.`, (ch) => `${ch} passar.`, (ch) => `Bra där, ${ch} stämmer!`],
      hitMany: (ch, n) => `${ch} finns ${n} gånger!`,
      miss: [(ch) => `Ingen ${ch}. Fortsätt!`, (ch) => `${ch} finns inte. Prova en annan!`, (ch) => `Hmm, ingen ${ch} den här gången.`],
      last: "Se upp! Ett fel till och han ramlar i sjön!",
      splash: (w) => `Plask! Ordet var ${w}.`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `Prova ${s.letter}: det är en av de vanligaste bokstäverna du inte har provat.`
        : s.fit === 1
          ? `Bara ett ord passar nu, och det innehåller ${s.letter}.`
          : s.from === "cat" && cat
            ? `Prova ${s.letter}: den finns i ${s.have} av de ${s.fit} ord i ”${cat}” som fortfarande passar.`
            : `Prova ${s.letter}: den finns i ${s.have} av de ${s.fit} ord jag känner till som fortfarande passar.`,
    two: {
      player: (n) => `Spelare ${n}`,
      setupTitle: (a, b) => `Spelare ${a}, skriv ett hemligt ord. Spelare ${b}, titta bort!`,
      secret: "Hemligt ord",
      catHint: "Kategoriledtråd (valfritt)",
      show: "Visa ordet",
      hide: "Dölj ordet",
      start: "Börja gissa",
      bad: "Använd ett ord på 2–14 bokstäver, utan mellanslag eller siffror.",
      typing: (a, b) => `Ingen fusktitt, spelare ${b}! Spelare ${a} väljer ett ord.`,
      guess: (b) => `Spelare ${b}, din tur att gissa!`,
      found: (b) => `Spelare ${b} hittade det!`,
      survived: (a) => `Spelare ${a} vann med sitt ord!`,
      nextRound: "Nästa runda",
    },
    party: {
      intro: "En person väljer ett hemligt ord, och alla andra gissar bokstäver i tur och ordning på samma teckning. Rätta bokstäver ger poäng.",
      rules: "Varje rätt bokstav ger en poäng för varje ruta den fyller, och bokstaven som fullbordar ordet ger 2 extra. Blir teckningen klar först får den som valde ordet 5 poäng.",
      setTitle: "Din tur att välja ett hemligt ord",
      setBody: "Ett ord på 2–14 bokstäver. De andra ser det inte.",
      useWord: "Använd ordet",
      pickForMe: "Välj ett ord åt mig",
      passOn: "Låt någon annan välja",
      choosing: (n) => `${n} väljer ett ord`,
      waitBody: "Gör dig redo att gissa. Ni turas om, en bokstav var.",
      handTo: "Låt någon annan välja:",
      youChoose: "Din tur att välja ord. Ingen annan kan se det.",
      yourGuess: "Din tur att gissa en bokstav.",
      theirGuess: (n) => `${n} gissar.`,
      hit: (ch, n) => (n > 1 ? `${ch} finns ${n} gånger.` : `${ch} finns med.`),
      miss: (ch) => `Ingen ${ch}.`,
      auto: (n) => `${n} hann inte klart, så Hops provade en bokstav.`,
      yourWord: "Ditt ord",
      found: (n) => `${n} hittade ordet!`,
      foundYou: "Du hittade ordet!",
      survived: (n) => `Ingen hittade ordet som ${n} valde`,
      survivedYou: "Ingen hittade ditt ord!",
      nobody: "Ingen hittade det",
      wordWas: (w) => `Ordet var ${w}.`,
      roundPoints: "Dina poäng den här rundan",
      points: "Poäng",
    },
  },
  ja: {
    help: "かくれた言葉を1文字ずつ当てていきましょう。ミスするたびにチョークの線が増え、人形が完成すると湖にドボン！カテゴリがヒントです。",
    category: "カテゴリ",
    freeWord: "友だちの言葉",
    misses: "ミス",
    streak: "連続記録",
    dailyStreak: "デイリー連続記録",
    word: "言葉",
    hidden: "かくれた文字",
    keyHit: "言葉に含まれる",
    keyMiss: "言葉に含まれない",
    keyboard: "文字",
    board: (left) => `木の板にチョークで描いた絵。残りミスは${left}回です。`,
    wonTitles: ["完璧！", "お見事！", "ふう、セーフ！"],
    wonBody: (m, max) => `${max}回中${m}回のミスで言葉を当てました。`,
    lostTitle: "ざぶん！",
    lostBody: (w) => `答えは「${w}」でした。`,
    practice: "練習",
    dailyDone: (h, m) => `今日の言葉はクリア！次の言葉は${h}時間${m}分後に登場します。`,
    hop: {
      start: (cat, n) => `「${cat}」から${n}文字の言葉です。文字を選んでください！`,
      startFree: (n) => `${n}文字のひみつの言葉です。文字を選んでください！`,
      hit: [(ch) => `当たり！「${ch}」が入っています。`, (ch) => `「${ch}」はぴったり！`, (ch) => `いいね、「${ch}」です！`],
      hitMany: (ch, n) => `「${ch}」が${n}個あります！`,
      miss: [(ch) => `「${ch}」はありません。続けましょう！`, (ch) => `「${ch}」は入っていません。ほかの文字を選んでね！`, (ch) => `うーん、今回は「${ch}」なしです。`],
      last: "気をつけて！あと1回ミスすると湖にドボン！",
      splash: (w) => `ざぶん！答えは「${w}」でした。`,
    },
    lesson: (s, cat) =>
      s.from === "freq"
        ? `「${s.letter}」を試してみましょう。まだ選んでいない文字の中でよく使われる文字です。`
        : s.fit === 1
          ? `当てはまる言葉はあと1つだけで、「${s.letter}」が入っています。`
          : s.from === "cat" && cat
            ? `「${s.letter}」を試してみましょう。まだ当てはまる「${cat}」の言葉${s.fit}個のうち${s.have}個に入っています。`
            : `「${s.letter}」を試してみましょう。まだ当てはまる言葉${s.fit}個のうち${s.have}個に入っています。`,
    two: {
      player: (n) => `プレイヤー${n}`,
      setupTitle: (a, b) => `プレイヤー${a}は、ひみつの言葉を入力してください。プレイヤー${b}は見ないでくださいね！`,
      secret: "ひみつの言葉",
      catHint: "カテゴリのヒント（任意）",
      show: "言葉を表示",
      hide: "言葉を隠す",
      start: "予想スタート",
      bad: "2〜14文字のひらがなで、1語を入力してください。スペースや数字は使えません。",
      typing: (a, b) => `のぞかないでね、プレイヤー${b}！プレイヤー${a}が言葉を選んでいます。`,
      guess: (b) => `プレイヤー${b}、予想する番です！`,
      found: (b) => `プレイヤー${b}が正解！`,
      survived: (a) => `プレイヤー${a}の言葉の勝ち！`,
      nextRound: "次のラウンド",
    },
    party: {
      intro: "1人がひみつの言葉を決め、ほかのみんなは同じ絵を見ながら順番に文字を予想します。当たるとポイントがもらえます。",
      rules: "当たった文字は、埋まったマス1つにつき1ポイント。言葉を完成させた文字はさらに2ポイントです。絵が先に完成したら、出題者に5ポイント入ります。",
      setTitle: "ひみつの言葉を選ぶ番です",
      setBody: "2〜14文字の1語です。ほかの人には見えません。",
      useWord: "この言葉にする",
      pickForMe: "おまかせ",
      passOn: "ほかの人に任せる",
      choosing: (n) => `${n}さんが言葉を選んでいます`,
      waitBody: "予想の準備をしましょう。順番に1文字ずつ選びます。",
      handTo: "ほかの人に任せる：",
      youChoose: "言葉を選ぶ番です。ほかの人には見えません。",
      yourGuess: "文字を予想する番です。",
      theirGuess: (n) => `${n}さんが予想中です。`,
      hit: (ch, n) => (n > 1 ? `「${ch}」は${n}個あります。` : `「${ch}」があります。`),
      miss: (ch) => `「${ch}」はありません。`,
      auto: (n) => `${n}さんは時間切れなので、Hopsが文字を選びました。`,
      yourWord: "あなたの言葉",
      found: (n) => `${n}さんが正解！`,
      foundYou: "正解です！",
      survived: (n) => `${n}さんの言葉は誰にも当てられませんでした`,
      survivedYou: "あなたの言葉は誰にも当てられませんでした！",
      nobody: "誰も当てられませんでした",
      wordWas: (w) => `答えは「${w}」でした。`,
      roundPoints: "このラウンドのポイント",
      points: "ポイント",
    },
  },
};
