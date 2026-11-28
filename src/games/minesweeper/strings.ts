import type { Locale } from "@/lib/i18n";

export type MsStrings = {
  easy: string;
  medium: string;
  hard: string;
  difficulty: string;
  mines: string;
  time: string;
  best: string;
  dig: string;
  flag: string;
  mode: string;
  newGame: string;
  playAgain: string;
  /** End card: hide it to look at the finished board. */
  seeBoard: string;
  backToResults: string;
  won: string;
  lost: string;
  wonBody: (time: string) => string;
  lostBody: string;
  newBest: string;
  sound: string;
  music: string;
  hint: string;
  daily: string;
  dailyTitle: (n: number) => string;
  dailyDone: string;
  score: string;
  combo: string;
  streak: string;
  level: string;
  hintBtn: string;
  hintsLeft: (n: number) => string;
  teachBtn: string;
  /** Opens Hops' long message when the bubble is cut at two lines. */
  moreBtn: string;
  /** "Teach me": Hops explains the next move. A/B are the badges on the two numbers in a pair lesson. */
  teach: {
    start: string;
    wrongFlag: string;
    safe: (n: number) => string;
    mines: (n: number) => string;
    pairSafe: string;
    pairMines: (k: number) => string;
    peek: string;
  };
  lifeRing: string;
  cloverNote: string;
  lifeRingUsed: string;
  lifeRingBody: string;
  noGuess: string;
  cleared: string;
  xpGained: (n: number) => string;
  levelUp: (n: number) => string;
  newHat: string;
  nextHat: (goal: string) => string;
  share: string;
  copied: string;
  shareText: (
    n: number,
    diff: string,
    time: string,
    score: number,
    streak: number,
  ) => string;
  stars: string;
  next: string;
  hats: Record<string, string>;
  cell: (row: number, col: number) => string;
  /** Race mode (online): both players clear the same field. */
  race: {
    intro: string;
    help: string;
    /** You hit a mine; the other player can still finish. */
    youOut: string;
    /** The other player hit one. */
    theyOut: (name: string) => string;
    /** Both hit one. */
    bothOut: string;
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

const en: MsStrings = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  difficulty: "Difficulty",
  mines: "Mines left",
  time: "Time",
  best: "Best",
  dig: "Dig",
  flag: "Flag",
  mode: "Tap mode",
  newGame: "New game",
  playAgain: "Play again",
  seeBoard: "See the board",
  backToResults: "Back to results",
  won: "Field cleared!",
  lost: "Boom!",
  wonBody: (t) => `You found every mine in ${t}.`,
  lostBody: "You hit a mine. Shake it off and try again.",
  newBest: "New record!",
  sound: "Sound",
  music: "Music",
  hint: "Tap a square to dig. Long-press (right-click on a computer) to flag a mine.",
  daily: "Daily",
  dailyTitle: (n) => `Daily #${n}`,
  dailyDone: "Today's field is cleared. New puzzle at midnight.",
  score: "Score",
  combo: "Combo",
  streak: "Streak",
  level: "Level",
  hintBtn: "Hint",
  hintsLeft: (n) => `${n} left`,
  teachBtn: "Teach me",
  moreBtn: "more",
  teach: {
    start:
      "Tap any square to start. Your first tap is always safe and opens up an area. The middle is a good spot!",
    wrongFlag:
      "Psst, this flag is on a safe square, so the numbers around it won't add up. Long-press it to take it off.",
    safe: (n) =>
      `This ${n} already has ${n === 1 ? "its mine" : `all ${n} mines`} flagged. So every other square touching it is safe: tap the glowing ones!`,
    mines: (n) =>
      `This ${n} touches exactly ${n} closed ${n === 1 ? "square" : "squares"}, so ${n === 1 ? "it has to be a mine" : "they all have to be mines"}. Long-press the marked ${n === 1 ? "one" : "ones"} to flag ${n === 1 ? "it" : "them"}.`,
    pairSafe: "Compare A and B. Every closed square next to A also touches B, and both still need the same number of mines. So B's other squares are empty: tap the glowing ones!",
    pairMines: (k) =>
      `Compare A and B. B still needs ${k} more ${k === 1 ? "mine" : "mines"} than A, and B has exactly ${k} closed ${k === 1 ? "square" : "squares"} that A can't see. So ${k === 1 ? "that square is a mine" : "those are all mines"}: flag the marked ${k === 1 ? "one" : "ones"}.`,
    peek: "This is a tricky spot: no number gives the answer on its own. I peeked for you, the glowing square is safe.",
  },
  lifeRing: "Lucky clover",
  cloverNote: "Saves you from one mine",
  lifeRingUsed: "Lucky clover used!",
  lifeRingBody: "The clover saved you. That mine is flagged now. One per game!",
  noGuess: "No guessing needed: every square can be worked out.",
  cleared: "cleared",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Level ${n}!`,
  newHat: "New hat for Hops!",
  nextHat: (g) => `Next reward: ${g}`,
  share: "Share",
  copied: "Copied!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Minesweeper Daily #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · 🔥 ${streak}-day streak\ngamelake.com/games/minesweeper/`,
  stars: "Stars",
  next: "Next field",
  hats: {
    none: "No hat",
    party: "Party hat",
    shades: "Shades",
    crown: "Crown",
    snorkel: "Snorkel",
    wizard: "Wizard hat",
  },
  cell: (r, c) => `Row ${r}, column ${c}`,
  race: {
    intro: "Same field for both of you, and the middle is already open. Clear every safe square first to win!",
    help: "One mine and you're out, no lucky clover. The table opens the squares; flags are yours to place.",
    youOut: "Boom! You're out of this challenge. Let's see if they can finish…",
    theyOut: (n) => `${n} dug up a mine! Clear the field to win.`,
    bothOut: "You both dug up a mine. Nobody wins this field!",
  },
  hop: {
    idle: [
      "Pick any square. The first one is always safe!",
      "Ready when you are.",
    ],
    think: ["Hmm… count the numbers.", "A 1 means one mine nearby."],
    nervous: ["Careful… there's one close by.", "Ooh, that was close!", "Tiptoe, tiptoe…"],
    happy: ["Look at that field open up!", "Big clear! Nice one!", "Fantastic!"],
    win: ["You did it! High score time!", "Champion of the minefield!"],
    lost: ["Oof, that one went boom. Again?", "That mine got us. Rematch?"],
  },
};

const es: MsStrings = {
  easy: "Fácil",
  medium: "Medio",
  hard: "Difícil",
  difficulty: "Dificultad",
  mines: "Minas",
  time: "Tiempo",
  best: "Récord",
  dig: "Cavar",
  flag: "Bandera",
  mode: "Modo",
  newGame: "Nueva partida",
  playAgain: "Jugar otra vez",
  seeBoard: "Ver el tablero",
  backToResults: "Ver resultados",
  won: "¡Campo despejado!",
  lost: "¡Bum!",
  wonBody: (t) => `Has encontrado todas las minas en ${t}.`,
  lostBody: "Has pisado una mina. Respira hondo y vuelve a intentarlo.",
  newBest: "¡Nuevo récord!",
  sound: "Sonido",
  music: "Música",
  hint: "Toca una casilla para cavar. Mantén pulsado (clic derecho en el ordenador) para marcar una mina.",
  daily: "Diario",
  dailyTitle: (n) => `Diario n.º ${n}`,
  dailyDone: "El campo de hoy está despejado. Nuevo puzle a medianoche.",
  score: "Puntos",
  combo: "Combo",
  streak: "Racha",
  level: "Nivel",
  hintBtn: "Pista",
  hintsLeft: (n) => `quedan ${n}`,
  teachBtn: "Enséñame",
  moreBtn: "más",
  teach: {
    start:
      "Toca cualquier casilla para empezar. El primer toque siempre es seguro y abre una zona. ¡El centro es buen sitio!",
    wrongFlag:
      "Psst, esta bandera está en una casilla segura, así que los números de alrededor no cuadran. Mantenla pulsada para quitarla.",
    safe: (n) =>
      `Este ${n} ya tiene ${n === 1 ? "su mina marcada" : `sus ${n} minas marcadas`}. Así que todas las demás casillas que lo tocan son seguras: ¡toca las que brillan!`,
    mines: (n) =>
      `Este ${n} toca exactamente ${n} ${n === 1 ? "casilla cerrada, así que tiene que ser una mina" : "casillas cerradas, así que todas tienen que ser minas"}. Mantén pulsada${n === 1 ? " la marcada" : "s las marcadas"} para poner la bandera.`,
    pairSafe: "Compara A y B. Todas las casillas cerradas junto a A también tocan B, y las dos necesitan aún las mismas minas. Así que las otras casillas de B están vacías: ¡toca las que brillan!",
    pairMines: (k) =>
      `Compara A y B. B necesita ${k} ${k === 1 ? "mina" : "minas"} más que A, y B tiene justo ${k} ${k === 1 ? "casilla cerrada" : "casillas cerradas"} que A no ve. Así que ${k === 1 ? "esa casilla es una mina" : "todas son minas"}: marca ${k === 1 ? "la señalada" : "las señaladas"}.`,
    peek: "Este punto es difícil: ningún número da la respuesta por sí solo. He echado un vistazo por ti: la casilla que brilla es segura.",
  },
  lifeRing: "Trébol de la suerte",
  cloverNote: "Te salva de una mina",
  lifeRingUsed: "¡Trébol de la suerte usado!",
  lifeRingBody: "El trébol te ha salvado. Esa mina ya está marcada. ¡Uno por partida!",
  noGuess: "Sin adivinar: todas las casillas se pueden deducir.",
  cleared: "despejado",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `¡Nivel ${n}!`,
  newHat: "¡Sombrero nuevo para Hops!",
  nextHat: (g) => `Próximo premio: ${g}`,
  share: "Compartir",
  copied: "¡Copiado!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Buscaminas Diario n.º ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · 🔥 racha de ${streak} días\ngamelake.com/es/juegos/buscaminas/`,
  stars: "Estrellas",
  next: "Siguiente campo",
  hats: {
    none: "Sin sombrero",
    party: "Gorro de fiesta",
    shades: "Gafas de sol",
    crown: "Corona",
    snorkel: "Esnórquel",
    wizard: "Sombrero de mago",
  },
  cell: (r, c) => `Fila ${r}, columna ${c}`,
  race: {
    intro: "El mismo campo para los dos, y el centro ya está abierto. ¡Gana quien despeje primero todas las casillas seguras!",
    help: "Una mina y quedas fuera, sin trébol de la suerte. La mesa abre las casillas; las banderas las pones tú.",
    youOut: "¡Bum! Quedas fuera de este desafío. A ver si el otro termina…",
    theyOut: (n) => `¡${n} ha desenterrado una mina! Despeja el campo para ganar.`,
    bothOut: "Los dos habéis desenterrado una mina. ¡Este campo no lo gana nadie!",
  },
  hop: {
    idle: [
      "Elige cualquier casilla. ¡La primera siempre es segura!",
      "Cuando quieras.",
    ],
    think: ["Mmm… cuenta los números.", "Un 1 significa una mina cerca."],
    nervous: ["Cuidado… hay una muy cerca.", "¡Uf, por poco!", "De puntillas, de puntillas…"],
    happy: ["¡Mira cómo se abre el campo!", "¡Gran despeje!", "¡Fantástico!"],
    win: ["¡Lo lograste! ¡Récord a la vista!", "¡Campeón del campo minado!"],
    lost: ["Uf, esa hizo bum. ¿Otra?", "Esa mina nos pilló. ¿Revancha?"],
  },
};

const pt: MsStrings = {
  easy: "Fácil",
  medium: "Médio",
  hard: "Difícil",
  difficulty: "Dificuldade",
  mines: "Minas",
  time: "Tempo",
  best: "Recorde",
  dig: "Cavar",
  flag: "Bandeira",
  mode: "Modo",
  newGame: "Novo jogo",
  playAgain: "Jogar de novo",
  seeBoard: "Ver o tabuleiro",
  backToResults: "Ver resultados",
  won: "Campo limpo!",
  lost: "Bum!",
  wonBody: (t) => `Você achou todas as minas em ${t}.`,
  lostBody: "Você acertou uma mina. Respire fundo e tente de novo.",
  newBest: "Novo recorde!",
  sound: "Som",
  music: "Música",
  hint: "Toque num quadrado para cavar. Segure (clique direito no computador) para marcar uma mina.",
  daily: "Diário",
  dailyTitle: (n) => `Diário #${n}`,
  dailyDone: "O campo de hoje está limpo. Novo desafio à meia-noite.",
  score: "Pontos",
  combo: "Combo",
  streak: "Sequência",
  level: "Nível",
  hintBtn: "Dica",
  hintsLeft: (n) => `${n} restantes`,
  teachBtn: "Me ensina",
  moreBtn: "mais",
  teach: {
    start:
      "Toque em qualquer casa para começar. O primeiro toque é sempre seguro e abre uma área. O meio é um bom lugar!",
    wrongFlag:
      "Psiu, esta bandeira está numa casa segura, então os números em volta não batem. Segure para tirá-la.",
    safe: (n) =>
      `Este ${n} já tem ${n === 1 ? "a sua mina marcada" : `as ${n} minas marcadas`}. Então todos os outros quadrados encostados nele são seguros: toque nos que brilham!`,
    mines: (n) =>
      `Este ${n} encosta em exatamente ${n} ${n === 1 ? "quadrado fechado, então ele tem que ser uma mina" : "quadrados fechados, então todos têm que ser minas"}. Segure ${n === 1 ? "o marcado" : "os marcados"} para pôr a bandeira.`,
    pairSafe: "Compare A e B. Todo quadrado fechado ao lado de A também encosta em B, e os dois ainda precisam do mesmo número de minas. Então os outros quadrados de B estão vazios: toque nos que brilham!",
    pairMines: (k) =>
      `Compare A e B. B ainda precisa de ${k} ${k === 1 ? "mina" : "minas"} a mais que A, e B tem exatamente ${k} ${k === 1 ? "quadrado fechado" : "quadrados fechados"} que A não vê. Então ${k === 1 ? "esse quadrado é uma mina" : "todos são minas"}: marque ${k === 1 ? "o indicado" : "os indicados"}.`,
    peek: "Esse ponto é difícil: nenhum número dá a resposta sozinho. Dei uma espiada por você: a casa que brilha é segura.",
  },
  lifeRing: "Trevo da sorte",
  cloverNote: "Salva você de uma mina",
  lifeRingUsed: "Trevo da sorte usado!",
  lifeRingBody: "O trevo te salvou. Essa mina já está marcada. Um por partida!",
  noGuess: "Sem chute: toda casa pode ser deduzida.",
  cleared: "limpo",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Nível ${n}!`,
  newHat: "Chapéu novo para o Hops!",
  nextHat: (g) => `Próximo prêmio: ${g}`,
  share: "Compartilhar",
  copied: "Copiado!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Campo Minado Diário #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · 🔥 ${streak} dias seguidos\ngamelake.com/pt/jogos/campo-minado/`,
  stars: "Estrelas",
  next: "Próximo campo",
  hats: {
    none: "Sem chapéu",
    party: "Chapéu de festa",
    shades: "Óculos escuros",
    crown: "Coroa",
    snorkel: "Snorkel",
    wizard: "Chapéu de mago",
  },
  cell: (r, c) => `Linha ${r}, coluna ${c}`,
  race: {
    intro: "O mesmo campo para os dois, e o meio já está aberto. Quem limpar primeiro todos os quadrados seguros vence!",
    help: "Uma mina e você está fora, sem trevo da sorte. A mesa abre os quadrados; as bandeiras são com você.",
    youOut: "Bum! Você está fora deste desafio. Vamos ver se o outro termina…",
    theyOut: (n) => `${n} desenterrou uma mina! Limpe o campo para vencer.`,
    bothOut: "Os dois desenterraram uma mina. Ninguém vence este campo!",
  },
  hop: {
    idle: [
      "Escolha qualquer casa. A primeira é sempre segura!",
      "Quando quiser.",
    ],
    think: ["Hmm… conte os números.", "Um 1 quer dizer uma mina perto."],
    nervous: ["Cuidado… tem uma bem perto.", "Ufa, foi por pouco!", "Na pontinha dos pés…"],
    happy: ["Olha o campo se abrindo!", "Que limpeza! Boa!", "Fantástico!"],
    win: ["Conseguiu! Que partida!", "Campeão do campo minado!"],
    lost: ["Ih, essa explodiu. De novo?", "Essa mina nos pegou. Revanche?"],
  },
};

const tr: MsStrings = {
  easy: "Kolay",
  medium: "Orta",
  hard: "Zor",
  difficulty: "Zorluk",
  mines: "Mayın",
  time: "Süre",
  best: "Rekor",
  dig: "Kaz",
  flag: "Bayrak",
  mode: "Mod",
  newGame: "Yeni oyun",
  playAgain: "Tekrar oyna",
  seeBoard: "Tahtayı gör",
  backToResults: "Sonuçlara dön",
  won: "Tarla temizlendi!",
  lost: "Bum!",
  wonBody: (t) => `Bütün mayınları ${t} içinde buldun.`,
  lostBody: "Bir mayına bastın. Derin bir nefes al ve yeniden dene.",
  newBest: "Yeni rekor!",
  sound: "Ses",
  music: "Müzik",
  hint: "Kazmak için bir kareye dokun. Mayın işaretlemek için basılı tut (bilgisayarda sağ tık).",
  daily: "Günlük",
  dailyTitle: (n) => `Günlük #${n}`,
  dailyDone: "Bugünün tarlası temiz. Yeni bulmaca gece yarısı.",
  score: "Puan",
  combo: "Kombo",
  streak: "Seri",
  level: "Seviye",
  hintBtn: "İpucu",
  hintsLeft: (n) => `${n} kaldı`,
  teachBtn: "Öğret",
  moreBtn: "daha fazla",
  teach: {
    start:
      "Başlamak için herhangi bir kareye dokun. İlk dokunuş her zaman güvenlidir ve bir alan açar. Orta iyi bir yer!",
    wrongFlag:
      "Psst, bu bayrak güvenli bir karenin üstünde, o yüzden çevredeki sayılar tutmuyor. Kaldırmak için basılı tut.",
    safe: (n) =>
      `Bu ${n} sayısının ${n === 1 ? "mayını" : `${n} mayınının hepsi`} zaten işaretli. Yani ona değen diğer bütün kareler güvenli: parlayanlara dokun!`,
    mines: (n) =>
      `Bu ${n} tam olarak ${n} kapalı kareye değiyor, yani ${n === 1 ? "o kare mayın olmalı" : "hepsi mayın olmalı"}. İşaretli ${n === 1 ? "kareye" : "karelere"} basılı tutup bayrak koy.`,
    pairSafe: "A ile B'yi karşılaştır. A'nın yanındaki her kapalı kare B'ye de değiyor ve ikisinin de hâlâ aynı sayıda mayına ihtiyacı var. Yani B'nin diğer kareleri boş: parlayanlara dokun!",
    pairMines: (k) =>
      `A ile B'yi karşılaştır. B'nin A'dan ${k} mayın daha fazlasına ihtiyacı var ve B'nin A'nın görmediği tam ${k} kapalı karesi var. Yani ${k === 1 ? "o kare mayın" : "hepsi mayın"}: işaretli ${k === 1 ? "kareye" : "karelere"} bayrak koy.`,
    peek: "Burası zor bir yer: hiçbir sayı tek başına cevabı vermiyor. Senin için bir göz attım, parlayan kare güvenli.",
  },
  lifeRing: "Şans yoncası",
  cloverNote: "Seni bir mayından kurtarır",
  lifeRingUsed: "Şans yoncası kullanıldı!",
  lifeRingBody: "Yonca seni kurtardı. O mayın artık işaretli. Oyun başına bir tane!",
  noGuess: "Tahmin yok: her kare mantıkla bulunabilir.",
  cleared: "temizlendi",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Seviye ${n}!`,
  newHat: "Hops'a yeni şapka!",
  nextHat: (g) => `Sıradaki ödül: ${g}`,
  share: "Paylaş",
  copied: "Kopyalandı!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Mayın Tarlası Günlük #${n} (${diff})\n⏱ ${time} · ⭐ ${score} puan · 🔥 ${streak} günlük seri\ngamelake.com/tr/oyunlar/mayin-tarlasi/`,
  stars: "Yıldız",
  next: "Sonraki tarla",
  hats: {
    none: "Şapkasız",
    party: "Parti şapkası",
    shades: "Güneş gözlüğü",
    crown: "Taç",
    snorkel: "Şnorkel",
    wizard: "Büyücü şapkası",
  },
  cell: (r, c) => `Satır ${r}, sütun ${c}`,
  race: {
    intro: "İkiniz için aynı tarla, ortası zaten açık. Bütün güvenli kareleri ilk açan kazanır!",
    help: "Tek bir mayın ve oyundan çıkarsın, şans yoncası yok. Kareleri masa açar; bayrakları sen koyarsın.",
    youOut: "Bum! Bu kapışmadan çıktın. Bakalım rakibin bitirebilecek mi…",
    theyOut: (n) => `${n} bir mayın kazdı! Kazanmak için tarlayı temizle.`,
    bothOut: "İkiniz de bir mayın kazdınız. Bu tarlayı kimse kazanamadı!",
  },
  hop: {
    idle: [
      "Bir kare seç. İlki her zaman güvenli!",
      "Hazır olduğunda.",
    ],
    think: ["Hmm… sayıları say.", "1 demek, yakında bir mayın var demek."],
    nervous: ["Dikkat… çok yakında bir tane var.", "Ooo, kıl payı!", "Parmak ucunda, parmak ucunda…"],
    happy: ["Tarlanın açılışına bak!", "Büyük temizlik! Harika!", "Muhteşem!"],
    win: ["Başardın! Rekor zamanı!", "Mayın tarlasının şampiyonu!"],
    lost: ["Off, o bir patladı. Bir daha?", "O mayın bizi yakaladı. Rövanş?"],
  },
};

const fr: MsStrings = {
  easy: "Facile",
  medium: "Moyen",
  hard: "Difficile",
  difficulty: "Difficulté",
  mines: "Mines",
  time: "Temps",
  best: "Record",
  dig: "Creuser",
  flag: "Drapeau",
  mode: "Mode",
  newGame: "Nouvelle partie",
  playAgain: "Rejouer",
  seeBoard: "Voir le plateau",
  backToResults: "Voir les résultats",
  won: "Champ déminé !",
  lost: "Boum !",
  wonBody: (t) => `Tu as trouvé toutes les mines en ${t}.`,
  lostBody: "Tu as touché une mine. Respire un coup et recommence.",
  newBest: "Nouveau record !",
  sound: "Son",
  music: "Musique",
  hint: "Touche une case pour creuser. Appui long (clic droit sur ordinateur) pour marquer une mine.",
  daily: "Du jour",
  dailyTitle: (n) => `Grille du jour n°${n}`,
  dailyDone: "Le champ du jour est déminé. Nouveau puzzle à minuit.",
  score: "Score",
  combo: "Combo",
  streak: "Série",
  level: "Niveau",
  hintBtn: "Indice",
  hintsLeft: (n) => `${n} restant(s)`,
  teachBtn: "Apprends-moi",
  moreBtn: "plus",
  teach: {
    start:
      "Touchez n'importe quelle case pour commencer. Le premier coup est toujours sûr et ouvre une zone. Le milieu, c'est bien !",
    wrongFlag:
      "Psst, ce drapeau est sur une case sûre, donc les nombres autour ne collent pas. Appui long dessus pour l'enlever.",
    safe: (n) =>
      `Ce ${n} a déjà ${n === 1 ? "sa mine marquée" : `ses ${n} mines marquées`}. Toutes les autres cases qui le touchent sont donc sûres : touche celles qui brillent !`,
    mines: (n) =>
      `Ce ${n} touche exactement ${n} ${n === 1 ? "case fermée, donc c'est forcément une mine" : "cases fermées, donc ce sont toutes des mines"}. Appui long sur ${n === 1 ? "la case marquée" : "les cases marquées"} pour poser le drapeau.`,
    pairSafe: "Compare A et B. Chaque case fermée à côté de A touche aussi B, et il leur manque le même nombre de mines. Les autres cases de B sont donc vides : touche celles qui brillent !",
    pairMines: (k) =>
      `Compare A et B. Il manque à B ${k} ${k === 1 ? "mine" : "mines"} de plus qu'à A, et B a exactement ${k} ${k === 1 ? "case fermée" : "cases fermées"} que A ne voit pas. ${k === 1 ? "Cette case est donc une mine" : "Ce sont donc toutes des mines"} : marque ${k === 1 ? "celle indiquée" : "celles indiquées"}.`,
    peek: "Coin difficile : aucun nombre ne donne la réponse à lui seul. J'ai jeté un œil pour vous, la case qui brille est sûre.",
  },
  lifeRing: "Trèfle porte-bonheur",
  cloverNote: "Te sauve d'une mine",
  lifeRingUsed: "Trèfle porte-bonheur utilisé !",
  lifeRingBody: "Le trèfle t'a sauvé. Cette mine est marquée maintenant. Un par partie !",
  noGuess: "Aucune devinette : chaque case se déduit.",
  cleared: "dégagé",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Niveau ${n} !`,
  newHat: "Nouveau chapeau pour Hops !",
  nextHat: (g) => `Prochaine récompense : ${g}`,
  share: "Partager",
  copied: "Copié !",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Démineur du jour n°${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · 🔥 série de ${streak} jours\ngamelake.com/fr/jeux/demineur/`,
  stars: "Étoiles",
  next: "Champ suivant",
  hats: {
    none: "Sans chapeau",
    party: "Chapeau de fête",
    shades: "Lunettes",
    crown: "Couronne",
    snorkel: "Tuba",
    wizard: "Chapeau de magicien",
  },
  cell: (r, c) => `Ligne ${r}, colonne ${c}`,
  race: {
    intro: "Le même champ pour vous deux, et le milieu est déjà ouvert. Le premier qui ouvre toutes les cases sûres gagne !",
    help: "Une mine et tu es éliminé, pas de trèfle porte-bonheur. La table ouvre les cases ; les drapeaux, c'est toi qui les poses.",
    youOut: "Boum ! Tu es éliminé de ce défi. Voyons si l'autre finit…",
    theyOut: (n) => `${n} a déterré une mine ! Termine le champ pour gagner.`,
    bothOut: "Vous avez tous les deux déterré une mine. Personne ne gagne ce champ !",
  },
  hop: {
    idle: [
      "Choisissez une case. La première est toujours sûre !",
      "Quand vous voulez.",
    ],
    think: ["Hmm… compte les chiffres.", "Un 1 veut dire une mine tout près."],
    nervous: ["Attention… il y en a une tout près.", "Ouh, c'était juste !", "Sur la pointe des pieds…"],
    happy: ["Regarde le champ s'ouvrir !", "Belle ouverture !", "Fantastique !"],
    win: ["Bravo ! Quelle partie !", "Champion du champ de mines !"],
    lost: ["Aïe, celle-là a fait boum. On rejoue ?", "Cette mine nous a eus. Revanche ?"],
  },
};

const de: MsStrings = {
  easy: "Leicht",
  medium: "Mittel",
  hard: "Schwer",
  difficulty: "Schwierigkeit",
  mines: "Minen",
  time: "Zeit",
  best: "Rekord",
  dig: "Graben",
  flag: "Flagge",
  mode: "Modus",
  newGame: "Neues Spiel",
  playAgain: "Nochmal",
  seeBoard: "Spielfeld ansehen",
  backToResults: "Zum Ergebnis",
  won: "Feld geräumt!",
  lost: "Bumm!",
  wonBody: (t) => `Du hast alle Minen in ${t} gefunden.`,
  lostBody: "Du hast eine Mine erwischt. Kurz durchatmen und noch mal versuchen.",
  newBest: "Neuer Rekord!",
  sound: "Ton",
  music: "Musik",
  hint: "Tippe auf ein Feld zum Graben. Lange drücken (am Computer Rechtsklick), um eine Mine zu markieren.",
  daily: "Täglich",
  dailyTitle: (n) => `Tagesrätsel #${n}`,
  dailyDone: "Das Feld von heute ist geräumt. Neues Rätsel um Mitternacht.",
  score: "Punkte",
  combo: "Kombo",
  streak: "Serie",
  level: "Level",
  hintBtn: "Tipp",
  hintsLeft: (n) => `${n} übrig`,
  teachBtn: "Zeig's mir",
  moreBtn: "mehr",
  teach: {
    start:
      "Tippe auf irgendein Feld, um zu starten. Der erste Tipp ist immer sicher und öffnet einen Bereich. Die Mitte ist gut!",
    wrongFlag:
      "Psst, diese Flagge liegt auf einem sicheren Feld, darum gehen die Zahlen drumherum nicht auf. Lange drücken, um sie zu entfernen.",
    safe: (n) =>
      `Diese ${n} hat schon ${n === 1 ? "ihre Mine" : `alle ${n} Minen`} markiert. Also sind alle anderen Felder daneben sicher: tippe auf die leuchtenden!`,
    mines: (n) =>
      `Diese ${n} berührt genau ${n} ${n === 1 ? "geschlossenes Feld, also muss es eine Mine sein" : "geschlossene Felder, also müssen alle Minen sein"}. Drück lange auf ${n === 1 ? "das markierte" : "die markierten"}, um die Flagge zu setzen.`,
    pairSafe: "Vergleiche A und B. Jedes geschlossene Feld neben A berührt auch B, und beide brauchen noch gleich viele Minen. Also sind die anderen Felder von B leer: tippe auf die leuchtenden!",
    pairMines: (k) =>
      `Vergleiche A und B. B braucht noch ${k} ${k === 1 ? "Mine" : "Minen"} mehr als A, und B hat genau ${k} ${k === 1 ? "geschlossenes Feld" : "geschlossene Felder"}, die A nicht sieht. Also ${k === 1 ? "ist das eine Mine" : "sind das alles Minen"}: markiere ${k === 1 ? "das angezeigte" : "die angezeigten"}.`,
    peek: "Knifflige Stelle: Keine Zahl verrät die Antwort allein. Ich hab für dich geschummelt, das leuchtende Feld ist sicher.",
  },
  lifeRing: "Glücksklee",
  cloverNote: "Rettet dich vor einer Mine",
  lifeRingUsed: "Glücksklee benutzt!",
  lifeRingBody: "Der Klee hat dich gerettet. Die Mine ist jetzt markiert. Einer pro Spiel!",
  noGuess: "Kein Raten nötig: jedes Feld lässt sich logisch bestimmen.",
  cleared: "geräumt",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Level ${n}!`,
  newHat: "Neuer Hut für Hops!",
  nextHat: (g) => `Nächste Belohnung: ${g}`,
  share: "Teilen",
  copied: "Kopiert!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Minesweeper Tagesrätsel #${n} (${diff})\n⏱ ${time} · ⭐ ${score} Pkt · 🔥 ${streak}-Tage-Serie\ngamelake.com/de/spiele/minesweeper/`,
  stars: "Sterne",
  next: "Nächstes Feld",
  hats: {
    none: "Kein Hut",
    party: "Partyhut",
    shades: "Sonnenbrille",
    crown: "Krone",
    snorkel: "Schnorchel",
    wizard: "Zauberhut",
  },
  cell: (r, c) => `Zeile ${r}, Spalte ${c}`,
  race: {
    intro: "Dasselbe Feld für euch beide, die Mitte ist schon offen. Wer zuerst alle sicheren Felder aufdeckt, gewinnt!",
    help: "Eine Mine und du bist raus, kein Glücksklee. Der Tisch deckt die Felder auf, die Flaggen setzt du selbst.",
    youOut: "Bumm! Für dich ist das Duell vorbei. Mal sehen, ob der andere es schafft…",
    theyOut: (n) => `${n} hat eine Mine ausgegraben! Räum das Feld ab und du gewinnst.`,
    bothOut: "Ihr habt beide eine Mine ausgegraben. Dieses Feld gewinnt keiner!",
  },
  hop: {
    idle: [
      "Wähl ein Feld. Das erste ist immer sicher!",
      "Wenn du bereit bist.",
    ],
    think: ["Hmm… zähl die Zahlen.", "Eine 1 heißt: eine Mine in der Nähe."],
    nervous: ["Vorsicht… da ist eine ganz nah.", "Uff, das war knapp!", "Auf Zehenspitzen…"],
    happy: ["Schau, wie das Feld aufgeht!", "Super geräumt!", "Fantastisch!"],
    win: ["Geschafft! Was für eine Runde!", "Champion des Minenfelds!"],
    lost: ["Uff, die hat Bumm gemacht. Noch mal?", "Die Mine hat uns erwischt. Revanche?"],
  },
};

const pl: MsStrings = {
  easy: "Łatwy",
  medium: "Średni",
  hard: "Trudny",
  difficulty: "Poziom trudności",
  mines: "Rozdymki",
  time: "Czas",
  best: "Rekord",
  dig: "Odkryj",
  flag: "Flaga",
  mode: "Tryb dotyku",
  newGame: "Nowa gra",
  playAgain: "Zagraj ponownie",
  seeBoard: "Zobacz planszę",
  backToResults: "Wróć do wyników",
  won: "Pole rozminowane!",
  lost: "Bum!",
  wonBody: (t) => `Znalazłeś wszystkie miny w ${t}.`,
  lostBody: "Trafiłeś na minę. Weź głęboki oddech i spróbuj jeszcze raz.",
  newBest: "Nowy rekord!",
  sound: "Dźwięk",
  music: "Muzyka",
  hint: "Dotknij pola, żeby kopać. Przytrzymaj (na komputerze prawy klik), żeby oznaczyć minę.",
  daily: "Codziennie",
  dailyTitle: (n) => `Dzień #${n}`,
  dailyDone: "Dzisiejsze pole jest rozminowane. Nowa łamigłówka o północy.",
  score: "Wynik",
  combo: "Combo",
  streak: "Seria",
  level: "Poziom",
  hintBtn: "Podpowiedź",
  hintsLeft: (n) => `Zostało: ${n}`,
  teachBtn: "Naucz mnie",
  moreBtn: "więcej",
  teach: {
    start:
      "Dotknij dowolnego pola, żeby zacząć. Pierwszy ruch jest zawsze bezpieczny i odsłania spory obszar. Środek to dobre miejsce!",
    wrongFlag:
      "Psst, ta flaga stoi na bezpiecznym polu, więc liczby wokół niej się nie zgadzają. Przytrzymaj ją, żeby zdjąć.",
    safe: (n) =>
      `Ta ${n} ma już ${n === 1 ? "swoją minę" : `wszystkie ${n} miny`} oznaczone flagą. Więc każde inne pole obok niej jest bezpieczne: dotknij świecących!`,
    mines: (n) =>
      `Ta ${n} dotyka dokładnie ${n} ${n === 1 ? "zakrytego pola, więc to musi być mina" : "zakrytych pól, więc wszystkie muszą być minami"}. Przytrzymaj ${n === 1 ? "zaznaczone pole" : "zaznaczone pola"}, żeby postawić flagę.`,
    pairSafe: "Porównaj A i B. Każde zakryte pole obok A dotyka też B i obu brakuje tyle samo min. Więc pozostałe pola B są puste: dotknij świecących!",
    pairMines: (k) =>
      `Porównaj A i B. B brakuje o ${k} ${k === 1 ? "minę" : "miny"} więcej niż A, a B ma dokładnie ${k} ${k === 1 ? "zakryte pole" : "zakryte pola"}, których A nie widzi. Więc ${k === 1 ? "to pole to mina" : "wszystkie to miny"}: oznacz ${k === 1 ? "wskazane" : "wskazane"} flagą.`,
    peek: "To podchwytliwe miejsce: żadna liczba sama nie daje odpowiedzi. Zerknąłem za ciebie, świecące pole jest bezpieczne.",
  },
  lifeRing: "Koniczyna na szczęście",
  cloverNote: "Ratuje cię przed jedną miną",
  lifeRingUsed: "Koniczyna na szczęście zużyta!",
  lifeRingBody: "Koniczyna cię uratowała. Ta mina jest już oznaczona. Jedna na grę!",
  noGuess: "Bez zgadywania: każde pole da się wyliczyć.",
  cleared: "oczyszczone",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Poziom ${n}!`,
  newHat: "Nowy dodatek dla Hopsa!",
  nextHat: (g) => `Następna nagroda: ${g}`,
  share: "Udostępnij",
  copied: "Skopiowano!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Saper, dzień #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pkt · 🔥 seria: ${streak}\ngamelake.com/games/minesweeper/`,
  stars: "Gwiazdki",
  next: "Następne pole",
  hats: {
    none: "Bez czapki",
    party: "Czapka imprezowa",
    shades: "Okulary",
    crown: "Korona",
    snorkel: "Rurka do nurkowania",
    wizard: "Kapelusz czarodzieja",
  },
  cell: (r, c) => `Wiersz ${r}, kolumna ${c}`,
  race: {
    intro: "To samo pole dla was obu, a środek jest już odkryty. Kto pierwszy odkryje wszystkie bezpieczne pola, wygrywa!",
    help: "Jedna mina i odpadasz, bez koniczyny. Stół odkrywa pola, a flagi stawiasz sam.",
    youOut: "Bum! Odpadasz z tego wyzwania. Zobaczmy, czy drugi gracz skończy…",
    theyOut: (n) => `${n} wykopał minę! Rozminuj pole, żeby wygrać.`,
    bothOut: "Oboje wykopaliście minę. Tego pola nikt nie wygrywa!",
  },
  hop: {
    idle: [
      "Wybierz dowolne pole. Pierwsze jest zawsze bezpieczne!",
      "Gotowy, kiedy ty.",
    ],
    think: ["Hmm… policz liczby.", "1 znaczy jedną minę obok."],
    nervous: ["Ostrożnie… jedna jest tuż obok.", "Uff, było blisko!", "Na paluszkach, na paluszkach…"],
    happy: ["Patrz, jak pole się otwiera!", "Świetne odkrycie!", "Fantastycznie!"],
    win: ["Udało się! Co za gra!", "Mistrz pola minowego!"],
    lost: ["Ojej, ta zrobiła bum. Jeszcze raz?", "Ta mina nas dopadła. Rewanż?"],
  },
};

const it: MsStrings = {
  easy: "Facile",
  medium: "Medio",
  hard: "Difficile",
  difficulty: "Difficoltà",
  mines: "Mine rimaste",
  time: "Tempo",
  best: "Record",
  dig: "Scava",
  flag: "Bandierina",
  mode: "Modalità tocco",
  newGame: "Nuova partita",
  playAgain: "Gioca ancora",
  seeBoard: "Guarda il campo",
  backToResults: "Torna ai risultati",
  won: "Campo sminato!",
  lost: "Bum!",
  wonBody: (t) => `Hai trovato tutte le mine in ${t}.`,
  lostBody: "Hai preso una mina. Fai un bel respiro e riprova.",
  newBest: "Nuovo record!",
  sound: "Suoni",
  music: "Musica",
  hint: "Tocca una casella per scavare. Tieni premuto (clic destro sul computer) per segnare una mina.",
  daily: "Ogni giorno",
  dailyTitle: (n) => `Enigma del giorno n. ${n}`,
  dailyDone: "Il campo di oggi è sminato. Nuovo puzzle a mezzanotte.",
  score: "Punteggio",
  combo: "Combo",
  streak: "Serie",
  level: "Livello",
  hintBtn: "Suggerimento",
  hintsLeft: (n) => `${n} rimasti`,
  teachBtn: "Insegnami",
  moreBtn: "altro",
  teach: {
    start:
      "Tocca una casella qualsiasi per iniziare. Il primo tocco è sempre sicuro e apre un'area. Il centro è un buon punto!",
    wrongFlag:
      "Psst, questa bandierina è su una casella sicura, quindi i numeri intorno non tornano. Tienila premuta per toglierla.",
    safe: (n) =>
      `Questo ${n} ha già ${n === 1 ? "la sua mina segnata" : `tutte le sue ${n} mine segnate`}. Quindi tutte le altre caselle che lo toccano sono sicure: tocca quelle che brillano!`,
    mines: (n) =>
      `Questo ${n} tocca esattamente ${n} ${n === 1 ? "casella chiusa, quindi dev'essere una mina" : "caselle chiuse, quindi sono tutte mine"}. Tieni premut${n === 1 ? "a quella segnata" : "e quelle segnate"} per mettere la bandiera.`,
    pairSafe: "Confronta A e B. Ogni casella chiusa vicino ad A tocca anche B, e a entrambi mancano ancora le stesse mine. Quindi le altre caselle di B sono vuote: tocca quelle che brillano!",
    pairMines: (k) =>
      `Confronta A e B. A B mancano ${k} ${k === 1 ? "mina" : "mine"} più che ad A, e B ha esattamente ${k} ${k === 1 ? "casella chiusa" : "caselle chiuse"} che A non vede. Quindi ${k === 1 ? "quella casella è una mina" : "sono tutte mine"}: segna ${k === 1 ? "quella indicata" : "quelle indicate"}.`,
    peek: "Qui la situazione è difficile: nessun numero dà la risposta da solo. Ho sbirciato per te, la casella luminosa è sicura.",
  },
  lifeRing: "Quadrifoglio",
  cloverNote: "Ti salva da una mina",
  lifeRingUsed: "Quadrifoglio usato!",
  lifeRingBody: "Il quadrifoglio ti ha salvato. Quella mina ora è segnata. Uno a partita!",
  noGuess: "Niente tentativi alla cieca: ogni casella si può dedurre.",
  cleared: "ripulito",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Livello ${n}!`,
  newHat: "Nuovo cappello per Hops!",
  nextHat: (g) => `Prossimo premio: ${g}`,
  share: "Condividi",
  copied: "Copiato!",
  shareText: (n, diff, time, score, streak) =>
    `Campo minato GameLake, enigma del giorno n. ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pt · 🔥 serie di ${streak} giorni\ngamelake.com/games/minesweeper/`,
  stars: "Stelle",
  next: "Campo successivo",
  hats: {
    none: "Senza cappello",
    party: "Cappellino da festa",
    shades: "Occhiali da sole",
    crown: "Corona",
    snorkel: "Boccaglio",
    wizard: "Cappello da mago",
  },
  cell: (r, c) => `Riga ${r}, colonna ${c}`,
  race: {
    intro: "Lo stesso campo per tutti e due, e il centro è già aperto. Vince chi scopre per primo tutte le caselle sicure!",
    help: "Una mina e sei fuori, niente quadrifoglio. Il tavolo apre le caselle; le bandiere le metti tu.",
    youOut: "Bum! Sei fuori da questa sfida. Vediamo se l'altro finisce…",
    theyOut: (n) => `${n} ha dissotterrato una mina! Sgombra il campo per vincere.`,
    bothOut: "Avete dissotterrato una mina tutti e due. Questo campo non lo vince nessuno!",
  },
  hop: {
    idle: [
      "Scegli una casella qualsiasi. La prima è sempre sicura!",
      "Quando vuoi, sono pronto.",
    ],
    think: ["Mmm… conta i numeri.", "Un 1 vuol dire una mina vicina."],
    nervous: ["Attento… ce n'è una vicinissima.", "Uh, c'è mancato poco!", "In punta di piedi…"],
    happy: ["Guarda come si apre il campo!", "Gran colpo!", "Fantastico!"],
    win: ["Ce l'hai fatta! Che partita!", "Campione del campo minato!"],
    lost: ["Uffa, quella ha fatto bum. Ancora?", "Quella mina ci ha fregati. Rivincita?"],
  },
};

const ko: MsStrings = {
  easy: "쉬움",
  medium: "보통",
  hard: "어려움",
  difficulty: "난이도",
  mines: "남은 지뢰",
  time: "시간",
  best: "최고 기록",
  dig: "파기",
  flag: "깃발",
  mode: "탭 모드",
  newGame: "새 게임",
  playAgain: "다시 하기",
  seeBoard: "판 보기",
  backToResults: "결과로 돌아가기",
  won: "들판 정리 완료!",
  lost: "펑!",
  wonBody: (t) => `${t} 만에 지뢰를 모두 찾았어요.`,
  lostBody: "지뢰를 밟았어요. 숨 한번 고르고 다시 해 봐요.",
  newBest: "신기록!",
  sound: "효과음",
  music: "음악",
  hint: "칸을 눌러 파요. 길게 누르면(컴퓨터에서는 오른쪽 클릭) 지뢰를 표시해요.",
  daily: "데일리",
  dailyTitle: (n) => `데일리 #${n}`,
  dailyDone: "오늘의 들판은 정리됐어요. 새 퍼즐은 자정에 나와요.",
  score: "점수",
  combo: "콤보",
  streak: "연속",
  level: "레벨",
  hintBtn: "힌트",
  hintsLeft: (n) => `${n}개 남음`,
  teachBtn: "알려 줘",
  moreBtn: "더 보기",
  teach: {
    start:
      "아무 칸이나 탭해서 시작해. 첫 탭은 언제나 안전하고 넓은 곳이 열려. 가운데가 좋아!",
    wrongFlag:
      "쉿, 이 깃발은 안전한 칸에 꽂혀 있어서 주변 숫자가 안 맞아. 길게 눌러서 빼 줘.",
    safe: (n) =>
      `이 ${n} 주위의 지뢰 ${n}개는 이미 깃발로 표시했어요. 그러니 닿아 있는 다른 칸은 모두 안전해요. 빛나는 칸을 눌러요!`,
    mines: (n) =>
      `이 ${n}은 닫힌 칸 ${n}개에 딱 닿아 있어요. 그러니 그 칸은 모두 지뢰예요. 표시된 칸을 길게 눌러 깃발을 꽂아요.`,
    pairSafe: "A와 B를 비교해 봐요. A 옆의 닫힌 칸은 모두 B에도 닿아 있고, 둘 다 남은 지뢰 수가 같아요. 그러니 B의 다른 칸은 비어 있어요. 빛나는 칸을 눌러요!",
    pairMines: (k) =>
      `A와 B를 비교해 봐요. B는 A보다 지뢰가 ${k}개 더 필요하고, B에는 A가 못 보는 닫힌 칸이 딱 ${k}개 있어요. 그러니 그 칸은 지뢰예요. 표시된 칸에 깃발을 꽂아요.`,
    peek: "여긴 까다로운 곳이야. 숫자 하나만으로는 답이 안 나와. 내가 살짝 봤는데, 빛나는 칸은 안전해.",
  },
  lifeRing: "네잎클로버",
  cloverNote: "지뢰 하나를 막아 줘요",
  lifeRingUsed: "네잎클로버를 썼어요!",
  lifeRingBody: "클로버가 지켜 줬어요. 그 지뢰는 이제 깃발로 표시됐어요. 한 판에 한 번!",
  noGuess: "찍을 필요 없어요. 모든 칸을 논리로 풀 수 있어요.",
  cleared: "정복",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `레벨 ${n}!`,
  newHat: "홉스의 새 모자!",
  nextHat: (g) => `다음 보상: ${g}`,
  share: "공유",
  copied: "복사했어요!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake 지뢰찾기 데일리 #${n} (${diff})\n⏱ ${time} · ⭐ ${score}점 · 🔥 ${streak}일 연속\ngamelake.com/games/minesweeper/`,
  stars: "별",
  next: "다음 들판",
  hats: {
    none: "모자 없음",
    party: "파티 모자",
    shades: "선글라스",
    crown: "왕관",
    snorkel: "스노클",
    wizard: "마법사 모자",
  },
  cell: (r, c) => `${r}행 ${c}열`,
  race: {
    intro: "둘 다 같은 들판이고, 가운데는 이미 열려 있어요. 안전한 칸을 먼저 모두 여는 사람이 이겨요!",
    help: "지뢰 하나면 탈락, 네잎클로버는 없어요. 칸은 테이블이 열고 깃발은 직접 꽂아요.",
    youOut: "펑! 이번 대결은 여기까지예요. 상대가 끝낼 수 있는지 봐요…",
    theyOut: (n) => `${n} 님이 지뢰를 팠어요! 들판을 정리하면 이겨요.`,
    bothOut: "둘 다 지뢰를 팠어요. 이 들판은 아무도 못 이겼어요!",
  },
  hop: {
    idle: [
      "아무 칸이나 골라. 첫 칸은 언제나 안전해!",
      "준비되면 시작하자.",
    ],
    think: ["음… 숫자를 세어 봐.", "1은 근처에 지뢰가 하나 있다는 뜻이야."],
    nervous: ["조심해… 바로 옆에 있어.", "휴, 아슬아슬했어!", "살금살금…"],
    happy: ["들판이 확 열리네!", "크게 열었다! 좋아!", "멋져!"],
    win: ["해냈다! 최고 기록 각이야!", "지뢰밭의 챔피언!"],
    lost: ["앗, 그건 펑 했네. 한 판 더?", "저 지뢰한테 당했네. 다시 할까?"],
  },
};

const ja: MsStrings = {
  easy: "かんたん",
  medium: "ふつう",
  hard: "むずかしい",
  difficulty: "難易度",
  mines: "残りの地雷",
  time: "タイム",
  best: "ベスト",
  dig: "掘る",
  flag: "旗",
  mode: "タップ操作",
  newGame: "新しいゲーム",
  playAgain: "もう一度",
  seeBoard: "盤面を見る",
  backToResults: "結果に戻る",
  won: "野原をクリア！",
  lost: "ドカン！",
  wonBody: (t) => `${t}で地雷をぜんぶ見つけました。`,
  lostBody: "地雷にあたってしまいました。ひと息ついて、もう一度どうぞ。",
  newBest: "新記録！",
  sound: "サウンド",
  music: "BGM",
  hint: "マスをタップして掘ります。長押し（パソコンでは右クリック）で地雷に旗を立てます。",
  daily: "デイリー",
  dailyTitle: (n) => `デイリー #${n}`,
  dailyDone: "今日の野原はクリアしました。新しいパズルは午前0時に。",
  score: "スコア",
  combo: "コンボ",
  streak: "連続記録",
  level: "レベル",
  hintBtn: "ヒント",
  hintsLeft: (n) => `残り${n}回`,
  teachBtn: "教えて",
  moreBtn: "もっと",
  teach: {
    start:
      "好きなマスをタップして始めましょう。最初のタップは必ず安全で、広く開きます。真ん中がおすすめです！",
    wrongFlag:
      "ちょっと待って！この旗は安全なマスに立っているので、まわりの数字と合いません。長押しで外せます。",
    safe: (n) =>
      `この${n}のまわりの地雷${n}個には、もう旗が立っています。だから、ほかのとなりのマスは安全です。光っているマスをタップしましょう！`,
    mines: (n) =>
      `この${n}は閉じたマスにちょうど${n}個さわっています。だから、そのマスはぜんぶ地雷です。印のついたマスを長押しして旗を立てましょう。`,
    pairSafe: "AとBをくらべます。Aのとなりの閉じたマスはぜんぶBにもさわっていて、どちらも残りの地雷の数が同じです。だからBのほかのマスは空です。光っているマスをタップしましょう！",
    pairMines: (k) =>
      `AとBをくらべます。BはAより地雷があと${k}個多く必要で、BにはAから見えない閉じたマスがちょうど${k}個あります。だから、そこは地雷です。印のついたマスに旗を立てましょう。`,
    peek: "ここは難しい場面で、単独で答えが出る数字はありません。こっそり見ておきました。光っているマスは安全です。",
  },
  lifeRing: "四つ葉のクローバー",
  cloverNote: "地雷を一度だけ防ぎます",
  lifeRingUsed: "四つ葉のクローバーを使いました！",
  lifeRingBody: "クローバーが守ってくれました。その地雷には旗が立っています。1ゲームに1回だけ！",
  noGuess: "運任せなし。すべてのマスが推理で解けます。",
  cleared: "クリア",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `レベル${n}！`,
  newHat: "Hopsに新しい帽子！",
  nextHat: (g) => `次のごほうび：${g}`,
  share: "シェア",
  copied: "コピーしました！",
  shareText: (n, diff, time, score, streak) =>
    `GameLake マインスイーパー デイリー #${n}（${diff}）\n⏱ ${time} · ⭐ ${score}点 · 🔥 ${streak}日連続\ngamelake.com/games/minesweeper/`,
  stars: "スター",
  next: "次の野原",
  hats: {
    none: "帽子なし",
    party: "パーティーハット",
    shades: "サングラス",
    crown: "王冠",
    snorkel: "シュノーケル",
    wizard: "魔法使いの帽子",
  },
  cell: (r, c) => `${r}行${c}列`,
  race: {
    intro: "ふたりとも同じ野原で、まん中はもう開いています。安全なマスを先にぜんぶ開けた人の勝ちです！",
    help: "地雷ひとつでアウト。四つ葉のクローバーはありません。マスはテーブルが開け、旗は自分で立てます。",
    youOut: "ドカン！このチャレンジはここまで。相手が最後までいけるか見てみましょう…",
    theyOut: (n) => `${n}が地雷を掘り当てました！野原をクリアすれば勝ちです。`,
    bothOut: "ふたりとも地雷を掘り当てました。この野原は引き分けです！",
  },
  hop: {
    idle: [
      "好きなマスを選んでね。最初の1回は必ず安全！",
      "いつでもどうぞ。",
    ],
    think: ["うーん…数字を数えてみて。", "1は、近くに地雷がひとつという意味です。"],
    nervous: ["気をつけて…すぐ近くにあります。", "おっと、あぶなかった！", "そーっと、そーっと…"],
    happy: ["野原がひらけていく！", "大きく開いた！ナイス！", "すばらしい！"],
    win: ["やったね！記録更新のチャンス！", "地雷原のチャンピオン！"],
    lost: ["あらら、ドカンといっちゃった。もう一回？", "あの地雷にやられた。リベンジする？"],
  },
};

const nl: MsStrings = {
  easy: "Makkelijk",
  medium: "Gemiddeld",
  hard: "Moeilijk",
  difficulty: "Moeilijkheid",
  mines: "Vissen over",
  time: "Tijd",
  best: "Record",
  dig: "Graven",
  flag: "Vlag",
  mode: "Tikmodus",
  newGame: "Nieuw spel",
  playAgain: "Nog een keer",
  seeBoard: "Bekijk het veld",
  backToResults: "Terug naar resultaten",
  won: "Veld geruimd!",
  lost: "Boem!",
  wonBody: (t) => `Je hebt alle mijnen gevonden in ${t}.`,
  lostBody: "Je raakte een mijn. Even diep ademhalen en probeer het opnieuw.",
  newBest: "Nieuw record!",
  sound: "Geluid",
  music: "Muziek",
  hint: "Tik op een vakje om te graven. Houd ingedrukt (op de computer rechtsklik) om een mijn te markeren.",
  daily: "Dagelijks",
  dailyTitle: (n) => `Dagelijks #${n}`,
  dailyDone: "Het veld van vandaag is geruimd. Nieuwe puzzel om middernacht.",
  score: "Score",
  combo: "Combo",
  streak: "Reeks",
  level: "Level",
  hintBtn: "Hint",
  hintsLeft: (n) => `${n} over`,
  teachBtn: "Leer het me",
  moreBtn: "meer",
  teach: {
    start:
      "Tik op een willekeurig vakje om te beginnen. Je eerste tik is altijd veilig en opent een stuk. Het midden is een goede plek!",
    wrongFlag:
      "Psst, deze vlag staat op een veilig vakje, dus de cijfers eromheen kloppen niet. Houd hem ingedrukt om hem weg te halen.",
    safe: (n) =>
      `Deze ${n} heeft ${n === 1 ? "zijn mijn" : `al zijn ${n} mijnen`} al gemarkeerd. Dus elk ander vakje ernaast is veilig: tik op de oplichtende!`,
    mines: (n) =>
      `Deze ${n} raakt precies ${n} ${n === 1 ? "dicht vakje, dus dat moet een mijn zijn" : "dichte vakjes, dus het zijn allemaal mijnen"}. Houd ${n === 1 ? "het gemarkeerde" : "de gemarkeerde"} ingedrukt om een vlag te zetten.`,
    pairSafe: "Vergelijk A en B. Elk dicht vakje naast A raakt ook B, en ze hebben allebei nog evenveel mijnen nodig. Dus de andere vakjes van B zijn leeg: tik op de oplichtende!",
    pairMines: (k) =>
      `Vergelijk A en B. B heeft nog ${k} ${k === 1 ? "mijn" : "mijnen"} meer nodig dan A, en B heeft precies ${k} ${k === 1 ? "dicht vakje" : "dichte vakjes"} die A niet ziet. Dus ${k === 1 ? "dat vakje is een mijn" : "dat zijn allemaal mijnen"}: zet een vlag op ${k === 1 ? "het aangewezen vakje" : "de aangewezen vakjes"}.`,
    peek: "Dit is een lastige plek: geen enkel cijfer geeft op zichzelf het antwoord. Ik heb alvast voor je gekeken: het oplichtende vakje is veilig.",
  },
  lifeRing: "Klavertje vier",
  cloverNote: "Redt je van één mijn",
  lifeRingUsed: "Klavertje vier gebruikt!",
  lifeRingBody: "Het klavertje heeft je gered. Die mijn is nu gemarkeerd. Eén per spel!",
  noGuess: "Gokken hoeft niet: elk vakje is af te leiden.",
  cleared: "schoon",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Level ${n}!`,
  newHat: "Nieuwe hoed voor Hops!",
  nextHat: (g) => `Volgende beloning: ${g}`,
  share: "Delen",
  copied: "Gekopieerd!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Mijnenveger Dagelijks #${n} (${diff})\n⏱ ${time} · ⭐ ${score} punten · 🔥 ${streak} dagen op rij\ngamelake.com/games/minesweeper/`,
  stars: "Sterren",
  next: "Volgend veld",
  hats: {
    none: "Geen hoed",
    party: "Feesthoed",
    shades: "Zonnebril",
    crown: "Kroon",
    snorkel: "Snorkel",
    wizard: "Tovenaarshoed",
  },
  cell: (r, c) => `Rij ${r}, kolom ${c}`,
  race: {
    intro: "Hetzelfde veld voor jullie allebei, en het midden is al open. Wie als eerste alle veilige vakjes opent, wint!",
    help: "Eén mijn en je ligt eruit, geen klavertje vier. De tafel opent de vakjes; de vlaggen zet je zelf.",
    youOut: "Boem! Je ligt uit deze uitdaging. Eens kijken of de ander het haalt…",
    theyOut: (n) => `${n} heeft een mijn opgegraven! Ruim het veld en je wint.`,
    bothOut: "Jullie hebben allebei een mijn opgegraven. Niemand wint dit veld!",
  },
  hop: {
    idle: [
      "Kies een vakje. Het eerste is altijd veilig!",
      "Ik ben er klaar voor als jij het bent.",
    ],
    think: ["Hmm… tel de getallen.", "Een 1 betekent één mijn in de buurt."],
    nervous: ["Voorzichtig… er ligt er één heel dichtbij.", "Oei, dat was op het nippertje!", "Op je tenen…"],
    happy: ["Kijk hoe het veld opengaat!", "Mooi geruimd!", "Fantastisch!"],
    win: ["Gelukt! Wat een potje!", "Kampioen van het mijnenveld!"],
    lost: ["Oei, die ging boem. Nog eens?", "Die mijn had ons te pakken. Revanche?"],
  },
};

const sv: MsStrings = {
  easy: "Lätt",
  medium: "Medel",
  hard: "Svår",
  difficulty: "Svårighetsgrad",
  mines: "Minor kvar",
  time: "Tid",
  best: "Rekord",
  dig: "Gräv",
  flag: "Flagga",
  mode: "Tryckläge",
  newGame: "Nytt spel",
  playAgain: "Spela igen",
  seeBoard: "Visa brädet",
  backToResults: "Tillbaka till resultatet",
  won: "Fältet är röjt!",
  lost: "Pang!",
  wonBody: (t) => `Du hittade alla minor på ${t}.`,
  lostBody: "Du träffade en mina. Andas ut och försök igen.",
  newBest: "Nytt rekord!",
  sound: "Ljud",
  music: "Musik",
  hint: "Tryck på en ruta för att gräva. Håll inne (högerklicka på datorn) för att markera en mina.",
  daily: "Dagligen",
  dailyTitle: (n) => `Dagens #${n}`,
  dailyDone: "Dagens fält är röjt. Nytt pussel vid midnatt.",
  score: "Poäng",
  combo: "Kombo",
  streak: "Svit",
  level: "Nivå",
  hintBtn: "Ledtråd",
  hintsLeft: (n) => `${n} kvar`,
  teachBtn: "Lär mig",
  moreBtn: "mer",
  teach: {
    start:
      "Tryck på valfri ruta för att börja. Ditt första tryck är alltid säkert och öppnar ett område. Mitten är ett bra ställe!",
    wrongFlag:
      "Psst, den här flaggan står på en säker ruta, så siffrorna runt omkring stämmer inte. Tryck länge på den för att ta bort den.",
    safe: (n) =>
      `Den här ${n}:an har redan ${n === 1 ? "sin mina" : `alla sina ${n} minor`} flaggade. Så alla andra rutor som rör den är säkra: tryck på de som lyser!`,
    mines: (n) =>
      `Den här ${n}:an rör exakt ${n} ${n === 1 ? "stängd ruta, så den måste vara en mina" : "stängda rutor, så alla måste vara minor"}. Håll inne på ${n === 1 ? "den markerade" : "de markerade"} för att flagga.`,
    pairSafe: "Jämför A och B. Varje stängd ruta bredvid A rör också B, och båda behöver lika många minor till. Så B:s andra rutor är tomma: tryck på de som lyser!",
    pairMines: (k) =>
      `Jämför A och B. B behöver ${k} ${k === 1 ? "mina" : "minor"} fler än A, och B har exakt ${k} ${k === 1 ? "stängd ruta" : "stängda rutor"} som A inte ser. Så ${k === 1 ? "den rutan är en mina" : "de är alla minor"}: flagga ${k === 1 ? "den markerade" : "de markerade"}.`,
    peek: "Det här är ett knepigt ställe: ingen siffra ger svaret på egen hand. Jag kikade åt dig, den lysande rutan är säker.",
  },
  lifeRing: "Fyrklöver",
  cloverNote: "Räddar dig från en mina",
  lifeRingUsed: "Fyrklövern använd!",
  lifeRingBody: "Fyrklövern räddade dig. Den minan är flaggad nu. En per spel!",
  noGuess: "Ingen gissning behövs: varje ruta går att lista ut.",
  cleared: "rensade",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Nivå ${n}!`,
  newHat: "Ny hatt till Hops!",
  nextHat: (g) => `Nästa belöning: ${g}`,
  share: "Dela",
  copied: "Kopierat!",
  shareText: (n, diff, time, score, streak) =>
    `GameLake Minröj Dagens #${n} (${diff})\n⏱ ${time} · ⭐ ${score} p · 🔥 ${streak} dagars svit\ngamelake.com/games/minesweeper/`,
  stars: "Stjärnor",
  next: "Nästa fält",
  hats: {
    none: "Ingen hatt",
    party: "Partyhatt",
    shades: "Solglasögon",
    crown: "Krona",
    snorkel: "Snorkel",
    wizard: "Trollkarlshatt",
  },
  cell: (r, c) => `Rad ${r}, kolumn ${c}`,
  race: {
    intro: "Samma fält för er båda, och mitten är redan öppen. Den som först öppnar alla säkra rutor vinner!",
    help: "En mina och du är ute, ingen fyrklöver. Bordet öppnar rutorna; flaggorna sätter du själv.",
    youOut: "Pang! Du är ute ur den här utmaningen. Får se om den andra klarar det…",
    theyOut: (n) => `${n} grävde fram en mina! Röj fältet för att vinna.`,
    bothOut: "Ni grävde båda fram en mina. Ingen vinner det här fältet!",
  },
  hop: {
    idle: [
      "Välj vilken ruta som helst. Den första är alltid säker!",
      "Redo när du är det.",
    ],
    think: ["Hmm… räkna siffrorna.", "En 1:a betyder en mina i närheten."],
    nervous: ["Försiktigt… det finns en alldeles nära.", "Oj, det var nära!", "På tå, på tå…"],
    happy: ["Kolla hur fältet öppnar sig!", "Snyggt röjt!", "Fantastiskt!"],
    win: ["Du klarade det! Vilken runda!", "Minfältets mästare!"],
    lost: ["Aj, den sa pang. En gång till?", "Den minan fick oss. Revansch?"],
  },
};

export const msStrings: Record<Locale, MsStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };
