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
  /** Race mode (online): both players clear the same lake. */
  race: {
    intro: string;
    help: string;
    /** You hit a pufferfish; the other player can still finish. */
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
  won: "Lake cleared!",
  lost: "Splash!",
  wonBody: (t) => `You found every pufferfish in ${t}.`,
  lostBody: "You woke a pufferfish. Shake it off and dive back in.",
  newBest: "New record!",
  sound: "Sound",
  music: "Music",
  hint: "Tap a square to dig. Long-press or switch to Flag to mark a pufferfish.",
  daily: "Daily",
  dailyTitle: (n) => `Daily #${n}`,
  dailyDone: "Today's lake is cleared. New puzzle at midnight.",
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
      `This ${n} already has ${n === 1 ? "its pufferfish" : `all ${n} pufferfish`} flagged. So every other square touching it is safe: tap the glowing ones!`,
    mines: (n) =>
      `This ${n} touches exactly ${n} closed ${n === 1 ? "square" : "squares"}, so ${n === 1 ? "it has" : "they all have"} to be ${n === 1 ? "a pufferfish" : "pufferfish"}. Long-press the orange ${n === 1 ? "one" : "ones"} to flag ${n === 1 ? "it" : "them"}.`,
    pairSafe:
      "Compare A and B. Every closed square next to A also touches B, and both still need the same number of pufferfish. So B's other squares are empty: tap the glowing ones!",
    pairMines: (k) =>
      `Compare A and B. B still needs ${k} more ${k === 1 ? "pufferfish" : "pufferfish"} than A, and B has exactly ${k} closed ${k === 1 ? "square" : "squares"} that A can't see. So ${k === 1 ? "that square is a pufferfish" : "those are all pufferfish"}: flag the orange ${k === 1 ? "one" : "ones"}.`,
    peek: "This is a tricky spot: no number gives the answer on its own. I peeked for you, the glowing square is safe.",
  },
  lifeRing: "Life ring",
  lifeRingUsed: "Life ring used!",
  lifeRingBody:
    "Hops pulled you out. That pufferfish is flagged now. One per game!",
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
  next: "Next lake",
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
    intro: "Same lake for both of you, and the middle is already open. Clear every safe square first to win!",
    help: "One pufferfish and you're out, no life ring. The table opens the squares; flags are yours to place.",
    youOut: "Splash! You're out of this challenge. Let's see if they can finish…",
    theyOut: (n) => `${n} woke a pufferfish! Clear the lake to win.`,
    bothOut: "Both of you woke a pufferfish. Nobody wins this lake!",
  },
  hop: {
    idle: [
      "Pick any square. The first one is always safe!",
      "Ready when you are.",
    ],
    think: ["Hmm… count the numbers.", "A 1 means one pufferfish nearby."],
    nervous: [
      "Careful… I can feel spikes nearby.",
      "Ooh, that was close!",
      "My toes are tingling…",
    ],
    happy: [
      "Whoa, look at that splash!",
      "Big clear! Nice one!",
      "Fantastic!",
    ],
    win: ["You did it! Party on the lake!", "Champion of the pond!"],
    lost: ["Pfft… soaked. Again?", "That pufferfish got us. Rematch?"],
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
  won: "¡Lago despejado!",
  lost: "¡Splash!",
  wonBody: (t) => `Encontraste todos los peces globo en ${t}.`,
  lostBody: "Despertaste a un pez globo. Sacúdete y vuelve a intentarlo.",
  newBest: "¡Nuevo récord!",
  sound: "Sonido",
  music: "Música",
  hint: "Toca una casilla para cavar. Mantén pulsado o cambia a Bandera para marcar un pez globo.",
  daily: "Diario",
  dailyTitle: (n) => `Diario n.º ${n}`,
  dailyDone: "El lago de hoy está despejado. Nuevo puzzle a medianoche.",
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
      `Este ${n} ya tiene ${n === 1 ? "su pez globo marcado" : `sus ${n} peces globo marcados`}. Así que las demás casillas que lo tocan son seguras: ¡toca las que brillan!`,
    mines: (n) =>
      `Este ${n} toca exactamente ${n} ${n === 1 ? "casilla cerrada, así que tiene que ser un pez globo" : "casillas cerradas, así que todas son peces globo"}. Mantén pulsado ${n === 1 ? "la naranja para marcarla" : "cada naranja para marcarlas"}.`,
    pairSafe:
      "Compara A y B. Todas las casillas cerradas junto a A también tocan B, y los dos necesitan aún los mismos peces globo. Así que las demás casillas de B están vacías: ¡toca las que brillan!",
    pairMines: (k) =>
      `Compara A y B. B necesita ${k} ${k === 1 ? "pez globo más" : "peces globo más"} que A, y B tiene justo ${k} ${k === 1 ? "casilla cerrada" : "casillas cerradas"} que A no ve. ${k === 1 ? "Ese es un pez globo: márcalo" : "Todos son peces globo: márcalos"} (las naranjas).`,
    peek: "Este punto es difícil: ningún número da la respuesta por sí solo. He echado un vistazo por ti: la casilla que brilla es segura.",
  },
  lifeRing: "Salvavidas",
  lifeRingUsed: "¡Salvavidas usado!",
  lifeRingBody:
    "Hops te sacó del agua. Ese pez globo ya está marcado. ¡Uno por partida!",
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
  next: "Siguiente lago",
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
    intro: "El mismo lago para los dos, con el centro ya abierto. ¡Gana quien limpie primero todas las casillas seguras!",
    help: "Un pez globo y quedas fuera, sin salvavidas. La mesa abre las casillas; las banderas las pones tú.",
    youOut: "¡Chof! Quedas fuera de este desafío. A ver si el otro termina…",
    theyOut: (n) => `¡${n} despertó a un pez globo! Limpia el lago para ganar.`,
    bothOut: "Los dos despertasteis a un pez globo. ¡Este lago no lo gana nadie!",
  },
  hop: {
    idle: [
      "Elige cualquier casilla. ¡La primera siempre es segura!",
      "Cuando quieras.",
    ],
    think: ["Mmm… cuenta los números.", "Un 1 significa un pez globo cerca."],
    nervous: [
      "Cuidado… siento pinchos cerca.",
      "¡Uf, por poco!",
      "Me tiemblan las patas…",
    ],
    happy: ["¡Mira qué salpicón!", "¡Gran despeje!", "¡Fantástico!"],
    win: ["¡Lo lograste! ¡Fiesta en el lago!", "¡Campeón del estanque!"],
    lost: ["Pff… empapado. ¿Otra?", "Ese pez globo nos pilló. ¿Revancha?"],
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
  won: "Lago limpo!",
  lost: "Splash!",
  wonBody: (t) => `Você achou todos os baiacus em ${t}.`,
  lostBody: "Você acordou um baiacu. Sacode a água e mergulha de novo.",
  newBest: "Novo recorde!",
  sound: "Som",
  music: "Música",
  hint: "Toque numa casa para cavar. Segure ou mude para Bandeira para marcar um baiacu.",
  daily: "Diário",
  dailyTitle: (n) => `Diário #${n}`,
  dailyDone: "O lago de hoje está limpo. Novo desafio à meia-noite.",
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
      `Este ${n} já tem ${n === 1 ? "seu baiacu marcado" : `seus ${n} baiacus marcados`}. Então as outras casas encostadas nele são seguras: toque nas que brilham!`,
    mines: (n) =>
      `Este ${n} encosta em exatamente ${n} ${n === 1 ? "casa fechada, então ela tem que ser um baiacu" : "casas fechadas, então todas são baiacus"}. Segure ${n === 1 ? "a laranja para marcá-la" : "cada laranja para marcá-las"}.`,
    pairSafe:
      "Compare A e B. Toda casa fechada ao lado de A também encosta em B, e os dois ainda precisam do mesmo número de baiacus. Então as outras de B estão vazias: toque nas que brilham!",
    pairMines: (k) =>
      `Compare A e B. B ainda precisa de ${k} ${k === 1 ? "baiacu" : "baiacus"} a mais que A, e B tem exatamente ${k} ${k === 1 ? "casa fechada" : "casas fechadas"} que A não vê. ${k === 1 ? "Ela é um baiacu: marque-a" : "Todas são baiacus: marque-as"} (as laranjas).`,
    peek: "Esse ponto é difícil: nenhum número dá a resposta sozinho. Dei uma espiada por você: a casa que brilha é segura.",
  },
  lifeRing: "Boia",
  lifeRingUsed: "Boia usada!",
  lifeRingBody:
    "O Hops te puxou da água. Aquele baiacu já está marcado. Uma por jogo!",
  noGuess: "Sem chute: toda folha pode ser deduzida.",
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
  next: "Próximo lago",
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
    intro: "O mesmo lago para os dois, com o meio já aberto. Quem limpar primeiro todas as casas seguras vence!",
    help: "Um baiacu e você está fora, sem boia. A mesa abre as folhas; as bandeiras ficam por sua conta.",
    youOut: "Tchibum! Você saiu deste desafio. Vamos ver se o outro termina…",
    theyOut: (n) => `${n} acordou um baiacu! Limpe o lago para vencer.`,
    bothOut: "Vocês dois acordaram um baiacu. Ninguém vence este lago!",
  },
  hop: {
    idle: [
      "Escolha qualquer folha. A primeira é sempre segura!",
      "Quando quiser.",
    ],
    think: ["Hmm… conte os números.", "Um 1 quer dizer um baiacu por perto."],
    nervous: [
      "Cuidado… sinto espinhos por perto.",
      "Ufa, essa foi por pouco!",
      "Minhas patas estão tremendo…",
    ],
    happy: ["Olha esse respingo!", "Que limpeza!", "Fantástico!"],
    win: ["Conseguiu! Festa no lago!", "Campeão da lagoa!"],
    lost: ["Pff… encharcado. De novo?", "O baiacu pegou a gente. Revanche?"],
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
  won: "Göl temizlendi!",
  lost: "Şap!",
  wonBody: (t) => `Tüm balon balıklarını ${t} içinde buldun.`,
  lostBody: "Bir balon balığını uyandırdın. Silkelen ve tekrar dal.",
  newBest: "Yeni rekor!",
  sound: "Ses",
  music: "Müzik",
  hint: "Kazmak için bir kareye dokun. Balon balığını işaretlemek için basılı tut ya da Bayrak moduna geç.",
  daily: "Günlük",
  dailyTitle: (n) => `Günlük #${n}`,
  dailyDone: "Bugünün gölü temizlendi. Yeni bulmaca gece yarısı.",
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
      `Bu ${n} sayısının ${n === 1 ? "balon balığı" : `${n} balon balığının hepsi`} zaten işaretli. Yani ona değen diğer kareler güvenli: parlayanlara dokun!`,
    mines: (n) =>
      `Bu ${n} tam olarak ${n} kapalı kareye değiyor, yani ${n === 1 ? "o bir balon balığı olmalı" : "hepsi balon balığı olmalı"}. İşaretlemek için turuncu ${n === 1 ? "olana" : "olanlara"} basılı tut.`,
    pairSafe:
      "A ile B'yi karşılaştır. A'nın yanındaki her kapalı kare B'ye de değiyor ve ikisinin de hâlâ aynı sayıda balon balığına ihtiyacı var. Yani B'nin diğer kareleri boş: parlayanlara dokun!",
    pairMines: (k) =>
      `A ile B'yi karşılaştır. B'nin A'dan ${k} fazla balon balığına ihtiyacı var ve B'nin A'nın göremediği tam ${k} kapalı karesi var. ${k === 1 ? "Yani o bir balon balığı" : "Yani hepsi balon balığı"}: turuncuları işaretle.`,
    peek: "Burası zor bir yer: hiçbir sayı tek başına cevabı vermiyor. Senin için bir göz attım, parlayan kare güvenli.",
  },
  lifeRing: "Can simidi",
  lifeRingUsed: "Can simidi kullanıldı!",
  lifeRingBody:
    "Hops seni sudan çıkardı. O balon balığı artık işaretli. Oyun başına bir tane!",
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
  next: "Sıradaki göl",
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
    intro: "İkiniz için aynı göl, ortası zaten açık. Tüm güvenli kareleri ilk açan kazanır!",
    help: "Tek balon balığı ve oyun dışısın, can simidi yok. Kareleri masa açar; bayrakları sen koyarsın.",
    youOut: "Şapır! Bu kapışmada yoksun. Bakalım o bitirebilecek mi…",
    theyOut: (n) => `${n} bir balon balığını uyandırdı! Gölü temizle, kazan.`,
    bothOut: "İkiniz de bir balon balığını uyandırdınız. Bu gölü kimse kazanamadı!",
  },
  hop: {
    idle: [
      "Bir kare seç. İlki her zaman güvenli!",
      "Hazır olduğunda.",
    ],
    think: ["Hmm… sayılara bak.", "1, yakında bir balon balığı demek."],
    nervous: [
      "Dikkat… yakınlarda diken var.",
      "Ooo, kıl payı!",
      "Ayak parmaklarım karıncalanıyor…",
    ],
    happy: ["Şu sıçramaya bak!", "Harika temizlik!", "Harika!"],
    win: ["Başardın! Gölde parti var!", "Gölün şampiyonu!"],
    lost: [
      "Pöf… sırılsıklam. Bir daha?",
      "Balon balığı bizi yakaladı. Rövanş?",
    ],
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
  won: "Lac dégagé !",
  lost: "Plouf !",
  wonBody: (t) => `Vous avez trouvé tous les poissons-globes en ${t}.`,
  lostBody: "Vous avez réveillé un poisson-globe. Secouez-vous et replongez.",
  newBest: "Nouveau record !",
  sound: "Son",
  music: "Musique",
  hint: "Touchez une case pour creuser. Appui long ou mode Drapeau pour marquer un poisson-globe.",
  daily: "Du jour",
  dailyTitle: (n) => `Grille du jour n°${n}`,
  dailyDone: "Le lac du jour est dégagé. Nouvelle grille à minuit.",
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
      `Ce ${n} a déjà ${n === 1 ? "son poisson-globe marqué" : `ses ${n} poissons-globes marqués`}. Donc toutes les autres cases qui le touchent sont sûres : touchez celles qui brillent !`,
    mines: (n) =>
      `Ce ${n} touche exactement ${n} ${n === 1 ? "case fermée, elle cache donc forcément un poisson-globe" : "cases fermées, elles cachent donc toutes un poisson-globe"}. Appui long sur ${n === 1 ? "l'orange pour la marquer" : "chaque orange pour les marquer"}.`,
    pairSafe:
      "Comparez A et B. Chaque case fermée à côté de A touche aussi B, et les deux ont encore besoin du même nombre de poissons-globes. Donc les autres cases de B sont vides : touchez celles qui brillent !",
    pairMines: (k) =>
      `Comparez A et B. B a besoin de ${k} ${k === 1 ? "poisson-globe" : "poissons-globes"} de plus que A, et B a exactement ${k} ${k === 1 ? "case fermée" : "cases fermées"} que A ne voit pas. ${k === 1 ? "Elle cache donc un poisson-globe : marquez-la" : "Ce sont donc des poissons-globes : marquez-les"} (en orange).`,
    peek: "Coin difficile : aucun nombre ne donne la réponse à lui seul. J'ai jeté un œil pour vous, la case qui brille est sûre.",
  },
  lifeRing: "Bouée",
  lifeRingUsed: "Bouée utilisée !",
  lifeRingBody:
    "Hops vous a repêché. Ce poisson-globe est marqué. Une seule par partie !",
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
  next: "Lac suivant",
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
    intro: "Le même lac pour vous deux, avec le centre déjà ouvert. Le premier à dégager toutes les cases sûres gagne !",
    help: "Un poisson-globe et vous êtes éliminé, pas de bouée. La table ouvre les cases ; les drapeaux, c'est vous qui les posez.",
    youOut: "Plouf ! Vous êtes éliminé de ce défi. Voyons si l'autre va finir…",
    theyOut: (n) => `${n} a réveillé un poisson-globe ! Dégage le lac pour gagner.`,
    bothOut: "Vous avez réveillé un poisson-globe tous les deux. Personne ne gagne ce lac !",
  },
  hop: {
    idle: [
      "Choisissez une case. La première est toujours sûre !",
      "Quand vous voulez.",
    ],
    think: [
      "Hmm… comptez les chiffres.",
      "Un 1 veut dire un poisson-globe à côté.",
    ],
    nervous: [
      "Attention… je sens des piquants.",
      "Ouf, c'était moins une !",
      "Mes orteils fourmillent…",
    ],
    happy: ["Regardez cette éclaboussure !", "Joli coup !", "Fantastique !"],
    win: ["Bravo ! Fête sur le lac !", "Champion de la mare !"],
    lost: [
      "Pfff… trempé. On recommence ?",
      "Ce poisson-globe nous a eus. Revanche ?",
    ],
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
  won: "See geräumt!",
  lost: "Platsch!",
  wonBody: (t) => `Du hast alle Kugelfische in ${t} gefunden.`,
  lostBody:
    "Du hast einen Kugelfisch geweckt. Kurz schütteln und wieder abtauchen.",
  newBest: "Neuer Rekord!",
  sound: "Ton",
  music: "Musik",
  hint: "Tippe auf ein Feld zum Graben. Lange drücken oder Flagge wählen, um einen Kugelfisch zu markieren.",
  daily: "Täglich",
  dailyTitle: (n) => `Tagesrätsel #${n}`,
  dailyDone: "Der See von heute ist geräumt. Neues Rätsel um Mitternacht.",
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
      `Diese ${n} hat ${n === 1 ? "ihren Kugelfisch" : `alle ${n} Kugelfische`} schon markiert. Also sind alle anderen Felder daneben sicher: tippe auf die leuchtenden!`,
    mines: (n) =>
      `Diese ${n} berührt genau ${n} ${n === 1 ? "geschlossenes Feld, also muss dort ein Kugelfisch sein" : "geschlossene Felder, also sind das alles Kugelfische"}. Drück lange auf ${n === 1 ? "das orangefarbene, um es" : "die orangefarbenen, um sie"} zu markieren.`,
    pairSafe:
      "Vergleiche A und B. Jedes geschlossene Feld neben A berührt auch B, und beide brauchen noch gleich viele Kugelfische. Also sind die übrigen Felder von B leer: tippe auf die leuchtenden!",
    pairMines: (k) =>
      `Vergleiche A und B. B braucht noch ${k} ${k === 1 ? "Kugelfisch" : "Kugelfische"} mehr als A, und B hat genau ${k} ${k === 1 ? "geschlossenes Feld" : "geschlossene Felder"}, die A nicht sieht. ${k === 1 ? "Dort ist also ein Kugelfisch: markiere ihn" : "Das sind also alles Kugelfische: markiere sie"} (orange).`,
    peek: "Knifflige Stelle: Keine Zahl verrät die Antwort allein. Ich hab für dich geschummelt, das leuchtende Feld ist sicher.",
  },
  lifeRing: "Rettungsring",
  lifeRingUsed: "Rettungsring benutzt!",
  lifeRingBody:
    "Hops hat dich rausgezogen. Der Kugelfisch ist jetzt markiert. Einer pro Spiel!",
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
  next: "Nächster See",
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
    intro: "Derselbe See für euch beide, die Mitte ist schon offen. Wer zuerst alle sicheren Felder aufdeckt, gewinnt!",
    help: "Ein Kugelfisch und du bist raus, kein Rettungsring. Der Tisch deckt die Felder auf, die Fahnen setzt du selbst.",
    youOut: "Platsch! Für dich ist das Duell vorbei. Mal sehen, ob der andere es schafft…",
    theyOut: (n) => `${n} hat einen Kugelfisch geweckt! Räum den See ab und du gewinnst.`,
    bothOut: "Ihr habt beide einen Kugelfisch geweckt. Diesen See gewinnt keiner!",
  },
  hop: {
    idle: [
      "Wähl ein Feld. Das erste ist immer sicher!",
      "Wenn du bereit bist.",
    ],
    think: [
      "Hmm… zähl die Zahlen.",
      "Eine 1 heißt: ein Kugelfisch in der Nähe.",
    ],
    nervous: [
      "Vorsicht… ich spüre Stacheln.",
      "Uff, das war knapp!",
      "Meine Zehen kribbeln…",
    ],
    happy: ["Was für ein Platscher!", "Super geräumt!", "Fantastisch!"],
    win: ["Geschafft! Party auf dem See!", "Champion des Teichs!"],
    lost: [
      "Pff… klatschnass. Nochmal?",
      "Der Kugelfisch hat uns erwischt. Revanche?",
    ],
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
  won: "Jezioro oczyszczone!",
  lost: "Plusk!",
  wonBody: (t) => `Wszystkie rozdymki znalezione w ${t}.`,
  lostBody: "Rozdymka się obudziła. Otrząśnij się i nurkuj dalej.",
  newBest: "Nowy rekord!",
  sound: "Dźwięk",
  music: "Muzyka",
  hint: "Dotknij pola, żeby je odkryć. Przytrzymaj albo przełącz na Flagę, żeby oznaczyć rozdymkę.",
  daily: "Codziennie",
  dailyTitle: (n) => `Dzień #${n}`,
  dailyDone: "Dzisiejsze jezioro oczyszczone. Nowa łamigłówka o północy.",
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
      `Wokół cyfry ${n} wszystkie rozdymki są już oznaczone flagami. Każde inne pole obok niej jest bezpieczne: dotknij świecących!`,
    mines: (n) =>
      `Cyfra ${n} dotyka dokładnie tylu zamkniętych pól, ile sama wskazuje, więc każde z nich to rozdymka. Przytrzymaj pomarańczowe, żeby je oznaczyć flagą.`,
    pairSafe:
      "Porównaj A i B. Każde zamknięte pole obok A dotyka też B, a oba nadal potrzebują tylu samo rozdymek. Zatem pozostałe pola B są puste: dotknij świecących!",
    pairMines: (k) =>
      `Porównaj A i B. B potrzebuje więcej rozdymek niż A (różnica: ${k}), a pól, których A nie dotyka, ma dokładnie tyle samo. Wszystkie to rozdymki: oznacz pomarańczowe flagami.`,
    peek: "To podchwytliwe miejsce: żadna liczba sama nie daje odpowiedzi. Zerknąłem za ciebie, świecące pole jest bezpieczne.",
  },
  lifeRing: "Koło ratunkowe",
  lifeRingUsed: "Koło ratunkowe użyte!",
  lifeRingBody:
    "Hops cię wyciągnął. Ta rozdymka jest teraz oznaczona flagą. Jedno na grę!",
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
  next: "Następne jezioro",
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
    intro: "To samo jezioro dla was obojga, a środek jest już odsłonięty. Kto pierwszy oczyści wszystkie bezpieczne pola, wygrywa!",
    help: "Jedna rozdymka i odpadasz, bez koła ratunkowego. Pola odsłania stół, a flagi stawiasz ty.",
    youOut: "Plusk! Odpadasz z tego wyzwania. Zobaczymy, czy rywal da radę…",
    theyOut: (n) => `${n} trafia na rozdymkę! Oczyść jezioro, żeby wygrać.`,
    bothOut: "Rozdymka dopadła was oboje. Nikt nie wygrywa tego jeziora!",
  },
  hop: {
    idle: [
      "Wybierz dowolne pole. Pierwsze jest zawsze bezpieczne!",
      "Gotowy, kiedy ty.",
    ],
    think: ["Hmm… policz liczby.", "Jedynka oznacza jedną rozdymkę w pobliżu."],
    nervous: [
      "Ostrożnie… czuję kolce w pobliżu.",
      "Ooo, mało brakowało!",
      "Mrowią mnie łapki…",
    ],
    happy: [
      "Wow, ale plusk!",
      "Wielkie odsłonięcie! Brawo!",
      "Fantastycznie!",
    ],
    win: ["Udało się! Impreza nad jeziorem!", "Mistrz stawu!"],
    lost: ["Pfff… cali mokrzy. Jeszcze raz?", "Ta rozdymka nas dopadła. Rewanż?"],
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
  won: "Lago ripulito!",
  lost: "Splash!",
  wonBody: (t) => `Hai trovato tutti i pesci palla in ${t}.`,
  lostBody: "Hai svegliato un pesce palla. Scrollatelo di dosso e rituffati.",
  newBest: "Nuovo record!",
  sound: "Suoni",
  music: "Musica",
  hint: "Tocca una casella per scavare. Tieni premuto o passa a Bandierina per segnare un pesce palla.",
  daily: "Ogni giorno",
  dailyTitle: (n) => `Enigma del giorno n. ${n}`,
  dailyDone: "Il lago di oggi è ripulito. Nuovo enigma a mezzanotte.",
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
      `Questo ${n} ha già ${n === 1 ? "il suo pesce palla segnato" : `tutti e ${n} i pesci palla segnati`}. Quindi ogni altra casella che lo tocca è sicura: tocca quelle luminose!`,
    mines: (n) =>
      `Questo ${n} tocca esattamente ${n} ${n === 1 ? "casella chiusa" : "caselle chiuse"}, quindi ${n === 1 ? "lì c'è per forza un pesce palla" : "in tutte c'è per forza un pesce palla"}. Tieni premuto sulle caselle arancioni per segnarle con la bandierina.`,
    pairSafe:
      "Confronta A e B. Ogni casella chiusa vicino ad A tocca anche B, ed entrambe hanno ancora bisogno dello stesso numero di pesci palla. Quindi le altre caselle di B sono vuote: tocca quelle luminose!",
    pairMines: (k) =>
      `Confronta A e B. A B servono ancora ${k} ${k === 1 ? "pesce palla" : "pesci palla"} in più rispetto ad A, e B ha esattamente ${k} ${k === 1 ? "casella chiusa" : "caselle chiuse"} che A non vede. Quindi ${k === 1 ? "quella casella è un pesce palla" : "in tutte c'è un pesce palla"}: segna con la bandierina quelle arancioni.`,
    peek: "Qui la situazione è difficile: nessun numero dà la risposta da solo. Ho sbirciato per te, la casella luminosa è sicura.",
  },
  lifeRing: "Salvagente",
  lifeRingUsed: "Salvagente usato!",
  lifeRingBody:
    "Hops ti ha tirato fuori. Quel pesce palla ora è segnato. Uno a partita!",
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
  next: "Prossimo lago",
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
    intro: "Lo stesso lago per tutti e due, e il centro è già aperto. Chi ripulisce per primo tutte le caselle sicure vince!",
    help: "Un pesce palla e sei fuori, niente salvagente. Il tavolo apre le caselle; le bandierine le metti tu.",
    youOut: "Splash! Sei fuori da questa sfida. Vediamo se l'altro riesce a finire…",
    theyOut: (n) => `${n} ha svegliato un pesce palla! Ripulisci il lago per vincere.`,
    bothOut: "Avete svegliato un pesce palla tutti e due. Nessuno vince questo lago!",
  },
  hop: {
    idle: [
      "Scegli una casella qualsiasi. La prima è sempre sicura!",
      "Quando vuoi, sono pronto.",
    ],
    think: ["Hmm… conta i numeri.", "Un 1 vuol dire un pesce palla lì vicino."],
    nervous: [
      "Attento… sento degli aculei qui vicino.",
      "Uh, c'è mancato poco!",
      "Mi formicolano le zampe…",
    ],
    happy: [
      "Wow, che splash!",
      "Che bella apertura! Bravo!",
      "Fantastico!",
    ],
    win: ["Ce l'hai fatta! Festa sul lago!", "Campione dello stagno!"],
    lost: ["Pfft… tutto bagnato. Ancora?", "Quel pesce palla ci ha fregati. Rivincita?"],
  },
};

const ko: MsStrings = {
  easy: "쉬움",
  medium: "보통",
  hard: "어려움",
  difficulty: "난이도",
  mines: "남은 복어",
  time: "시간",
  best: "최고 기록",
  dig: "파기",
  flag: "깃발",
  mode: "탭 모드",
  newGame: "새 게임",
  playAgain: "다시 하기",
  seeBoard: "판 보기",
  backToResults: "결과로 돌아가기",
  won: "호수 정복!",
  lost: "풍덩!",
  wonBody: (t) => `${t} 만에 복어를 모두 찾았어요.`,
  lostBody: "복어를 깨웠어요. 털고 일어나서 다시 뛰어들어요.",
  newBest: "신기록!",
  sound: "효과음",
  music: "음악",
  hint: "칸을 탭하면 파요. 길게 누르거나 깃발로 바꾸면 복어를 표시해요.",
  daily: "데일리",
  dailyTitle: (n) => `데일리 #${n}`,
  dailyDone: "오늘의 호수를 정복했어요. 자정에 새 퍼즐이 나와요.",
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
      `이 ${n}은(는) 벌써 복어 ${n}마리에 깃발이 다 꽂혀 있어. 그러니까 닿아 있는 나머지 칸은 전부 안전해. 빛나는 칸을 탭해!`,
    mines: (n) =>
      `이 ${n}은(는) 닫힌 칸 딱 ${n}개에 닿아 있으니까, 그 칸은 전부 복어야. 주황색 칸을 길게 눌러서 깃발을 꽂아!`,
    pairSafe:
      "A와 B를 비교해 봐. A 옆의 닫힌 칸은 전부 B에도 닿아 있고, 둘 다 필요한 복어 수가 같아. 그러니까 B의 나머지 칸은 비어 있어. 빛나는 칸을 탭해!",
    pairMines: (k) =>
      `A와 B를 비교해 봐. B는 A보다 복어가 ${k}마리 더 필요하고, A가 못 보는 닫힌 칸이 딱 ${k}개 있어. 그러니까 그 칸은 전부 복어야. 주황색 칸에 깃발을 꽂아!`,
    peek: "여긴 까다로운 곳이야. 숫자 하나만으로는 답이 안 나와. 내가 살짝 봤는데, 빛나는 칸은 안전해.",
  },
  lifeRing: "구명 튜브",
  lifeRingUsed: "구명 튜브 사용!",
  lifeRingBody:
    "홉스가 구해 줬어요. 그 복어에는 이제 깃발이 꽂혔어요. 한 게임에 한 번만!",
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
  next: "다음 호수",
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
    intro: "두 사람 모두 같은 호수예요. 가운데는 이미 열려 있어요. 안전한 칸을 먼저 다 열면 이겨요!",
    help: "복어 하나면 바로 탈락, 구명 튜브도 없어요. 칸은 테이블이 열고, 깃발은 직접 꽂아요.",
    youOut: "풍덩! 이번 대결에서 탈락했어요. 상대가 끝낼 수 있을지 볼까요…",
    theyOut: (n) => `${n}이(가) 복어를 깨웠어요! 호수를 정복하면 이겨요.`,
    bothOut: "둘 다 복어를 깨웠어요. 이번 호수는 승자가 없어요!",
  },
  hop: {
    idle: [
      "아무 칸이나 골라. 첫 칸은 언제나 안전해!",
      "준비되면 시작하자.",
    ],
    think: ["음… 숫자를 세어 봐.", "1은 근처에 복어가 한 마리라는 뜻이야."],
    nervous: [
      "조심해… 근처에 가시가 느껴져.",
      "으아, 아슬아슬했어!",
      "발가락이 찌릿찌릿해…",
    ],
    happy: [
      "와, 엄청 시원하게 열렸다!",
      "한 방에 쫙! 멋져!",
      "최고야!",
    ],
    win: ["해냈어! 호수에서 파티하자!", "연못의 챔피언!"],
    lost: ["으엑… 흠뻑 젖었어. 다시 할래?", "그 복어한테 당했네. 한 판 더?"],
  },
};

const ja: MsStrings = {
  easy: "かんたん",
  medium: "ふつう",
  hard: "むずかしい",
  difficulty: "難易度",
  mines: "残りのフグ",
  time: "タイム",
  best: "ベスト",
  dig: "掘る",
  flag: "旗",
  mode: "タップ操作",
  newGame: "新しいゲーム",
  playAgain: "もう一度",
  seeBoard: "盤面を見る",
  backToResults: "結果に戻る",
  won: "湖をクリア！",
  lost: "ドボン！",
  wonBody: (t) => `${t}でフグを全部見つけました。`,
  lostBody: "フグを起こしてしまいました。気持ちを切り替えて、もう一度潜りましょう。",
  newBest: "新記録！",
  sound: "サウンド",
  music: "BGM",
  hint: "マスをタップして掘ります。長押しか旗モードに切り替えると、フグに旗を立てられます。",
  daily: "デイリー",
  dailyTitle: (n) => `デイリー #${n}`,
  dailyDone: "今日の湖はクリア済みです。新しいパズルは0時に登場します。",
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
      `この${n}には、フグ${n}匹ぶんの旗がすでに立っています。だから接している他のマスはすべて安全。光っているマスをタップしましょう！`,
    mines: (n) =>
      `この${n}に接している閉じたマスはちょうど${n}個なので、すべてフグです。オレンジのマスを長押しして旗を立てましょう。`,
    pairSafe:
      "AとBを比べてみましょう。Aに接する閉じたマスはすべてBにも接していて、必要なフグの数も同じです。だからBの他のマスは空き。光っているマスをタップ！",
    pairMines: (k) =>
      `AとBを比べてみましょう。BにはAよりフグがあと${k}匹多く必要で、Aからは見えないBだけの閉じたマスがちょうど${k}個あります。だからそのマスはすべてフグ。オレンジのマスに旗を立てましょう。`,
    peek: "ここは難しい場面で、単独で答えが出る数字はありません。こっそり見ておきました。光っているマスは安全です。",
  },
  lifeRing: "浮き輪",
  lifeRingUsed: "浮き輪を使いました！",
  lifeRingBody:
    "Hopsが助けてくれました。そのフグには旗が立ちました。1ゲームに1回だけ！",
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
  next: "次の湖",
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
    intro: "ふたりとも同じ湖で、真ん中はすでに開いています。先に安全なマスをすべて開けたほうの勝ち！",
    help: "フグに当たったら即アウトで、浮き輪はありません。マスは自動で開き、旗はあなたが立てます。",
    youOut: "ドボン！このチャレンジはここまで。相手がクリアできるか見守りましょう…",
    theyOut: (n) => `${n}さんがフグを起こしました！湖をクリアすれば勝ちです。`,
    bothOut: "ふたりともフグを起こしてしまいました。この湖は勝者なしです！",
  },
  hop: {
    idle: [
      "好きなマスを選んでね。最初の1回は必ず安全！",
      "いつでもどうぞ。",
    ],
    think: ["うーん…数字を数えてみよう。", "1は近くにフグが1匹ってこと。"],
    nervous: [
      "慎重に…近くにトゲを感じるよ。",
      "わっ、危なかった！",
      "足の先がピリピリする…",
    ],
    happy: [
      "わあ、すごい水しぶき！",
      "大きく開いた！いいね！",
      "最高！",
    ],
    win: ["やったね！湖でパーティーだ！", "池のチャンピオン！"],
    lost: ["ぷはっ…びしょ濡れ。もう一度？", "フグにやられた。リベンジする？"],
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
  won: "Meer schoon!",
  lost: "Plons!",
  wonBody: (t) => `Je hebt elke kogelvis gevonden in ${t}.`,
  lostBody: "Je hebt een kogelvis wakker gemaakt. Schud het van je af en duik er weer in.",
  newBest: "Nieuw record!",
  sound: "Geluid",
  music: "Muziek",
  hint: "Tik op een vakje om te graven. Houd ingedrukt of schakel naar Vlag om een kogelvis te markeren.",
  daily: "Dagelijks",
  dailyTitle: (n) => `Dagelijks #${n}`,
  dailyDone: "Het meer van vandaag is schoon. Om middernacht komt er een nieuwe puzzel.",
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
      `Bij deze ${n} ${n === 1 ? "is de kogelvis al gemarkeerd" : `zijn alle ${n} kogelvissen al gemarkeerd`}. Dus elk ander vakje dat eraan grenst is veilig: tik op de oplichtende!`,
    mines: (n) =>
      `Deze ${n} grenst aan precies ${n} ${n === 1 ? "dicht vakje" : "dichte vakjes"}, dus ${n === 1 ? "dat is een kogelvis" : "dat zijn allemaal kogelvissen"}. Houd ${n === 1 ? "het oranje vakje" : "de oranje vakjes"} ingedrukt om ${n === 1 ? "het" : "ze"} te markeren.`,
    pairSafe:
      "Vergelijk A en B. Elk dicht vakje naast A grenst ook aan B, en beide hebben nog evenveel kogelvissen nodig. De andere vakjes van B zijn dus leeg: tik op de oplichtende!",
    pairMines: (k) =>
      `Vergelijk A en B. B heeft nog ${k} ${k === 1 ? "kogelvis" : "kogelvissen"} meer nodig dan A, en B heeft precies ${k} ${k === 1 ? "dicht vakje" : "dichte vakjes"} die A niet raakt. ${k === 1 ? "Dat vakje is dus een kogelvis" : "Dat zijn dus allemaal kogelvissen"}: markeer ${k === 1 ? "het oranje vakje" : "de oranje vakjes"}.`,
    peek: "Dit is een lastige plek: geen enkel cijfer geeft op zichzelf het antwoord. Ik heb alvast voor je gekeken: het oplichtende vakje is veilig.",
  },
  lifeRing: "Reddingsboei",
  lifeRingUsed: "Reddingsboei gebruikt!",
  lifeRingBody:
    "Hops heeft je eruit getrokken. Die kogelvis is nu gemarkeerd. Eén per spel!",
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
  next: "Volgend meer",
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
    intro: "Voor jullie allebei hetzelfde meer, en het midden is al open. Wie als eerste alle veilige vakjes opruimt, wint!",
    help: "Eén kogelvis en je bent af, geen reddingsboei. De tafel opent de vakjes; vlaggen zet je zelf.",
    youOut: "Plons! Je bent af in deze uitdaging. Kijken of de ander het afmaakt…",
    theyOut: (n) => `${n} heeft een kogelvis wakker gemaakt! Ruim het meer op om te winnen.`,
    bothOut: "Jullie hebben allebei een kogelvis wakker gemaakt. Niemand wint dit meer!",
  },
  hop: {
    idle: [
      "Kies een vakje. Het eerste is altijd veilig!",
      "Ik ben er klaar voor als jij het bent.",
    ],
    think: ["Hmm… tel de cijfers.", "Een 1 betekent: één kogelvis in de buurt."],
    nervous: [
      "Voorzichtig… ik voel stekels in de buurt.",
      "Oei, dat was op het randje!",
      "Mijn tenen tintelen…",
    ],
    happy: [
      "Wow, wat een plons!",
      "Groot stuk open! Mooi zo!",
      "Fantastisch!",
    ],
    win: ["Gelukt! Feest op het meer!", "Kampioen van de vijver!"],
    lost: ["Pfft… doorweekt. Nog een keer?", "Die kogelvis had ons te pakken. Revanche?"],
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
  won: "Sjön är rensad!",
  lost: "Plask!",
  wonBody: (t) => `Du hittade varenda blåsfisk på ${t}.`,
  lostBody: "Du väckte en blåsfisk. Skaka av dig det och dyk in igen.",
  newBest: "Nytt rekord!",
  sound: "Ljud",
  music: "Musik",
  hint: "Tryck på en ruta för att gräva. Tryck länge eller byt till Flagga för att markera en blåsfisk.",
  daily: "Dagligen",
  dailyTitle: (n) => `Dagens #${n}`,
  dailyDone: "Dagens sjö är rensad. Nytt pussel vid midnatt.",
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
      `Den här ${n}:an har redan ${n === 1 ? "sin blåsfisk" : `alla ${n} blåsfiskar`} flaggade. Alla andra rutor som rör vid den är alltså säkra: tryck på de lysande!`,
    mines: (n) =>
      `Den här ${n}:an rör vid exakt ${n} ${n === 1 ? "stängd ruta" : "stängda rutor"}, så ${n === 1 ? "den måste vara en blåsfisk" : "alla måste vara blåsfiskar"}. Tryck länge på ${n === 1 ? "den orangea" : "de orangea"} för att flagga ${n === 1 ? "den" : "dem"}.`,
    pairSafe:
      "Jämför A och B. Varje stängd ruta bredvid A rör också vid B, och båda behöver fortfarande lika många blåsfiskar. Så Bs andra rutor är tomma: tryck på de lysande!",
    pairMines: (k) =>
      `Jämför A och B. B behöver ${k} ${k === 1 ? "blåsfisk" : "blåsfiskar"} mer än A, och B har exakt ${k} ${k === 1 ? "stängd ruta" : "stängda rutor"} som A inte rör vid. Så ${k === 1 ? "den rutan är en blåsfisk" : "alla de är blåsfiskar"}: flagga ${k === 1 ? "den orangea" : "de orangea"}.`,
    peek: "Det här är ett knepigt ställe: ingen siffra ger svaret på egen hand. Jag kikade åt dig, den lysande rutan är säker.",
  },
  lifeRing: "Livboj",
  lifeRingUsed: "Livbojen användes!",
  lifeRingBody:
    "Hops drog upp dig. Den blåsfisken är flaggad nu. En per spel!",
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
  next: "Nästa sjö",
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
    intro: "Samma sjö för er båda, och mitten är redan öppen. Rensa alla säkra rutor först för att vinna!",
    help: "En blåsfisk och du är ute, ingen livboj. Spelet öppnar rutorna; flaggorna sätter du ut själv.",
    youOut: "Plask! Du är ute ur den här utmaningen. Nu får vi se om de klarar att göra klart…",
    theyOut: (n) => `${n} väckte en blåsfisk! Rensa sjön för att vinna.`,
    bothOut: "Ni väckte båda en blåsfisk. Ingen vinner den här sjön!",
  },
  hop: {
    idle: [
      "Välj vilken ruta som helst. Den första är alltid säker!",
      "Redo när du är det.",
    ],
    think: ["Hmm… räkna siffrorna.", "En 1:a betyder en blåsfisk i närheten."],
    nervous: [
      "Försiktigt… jag känner taggar i närheten.",
      "Oj, det var nära!",
      "Det pirrar i tårna…",
    ],
    happy: [
      "Wow, titta vilket plask!",
      "Stor rensning! Snyggt!",
      "Fantastiskt!",
    ],
    win: ["Du klarade det! Fest på sjön!", "Dammens mästare!"],
    lost: ["Pust… dyblöt. Igen?", "Den där blåsfisken tog oss. Revansch?"],
  },
};

export const msStrings: Record<Locale, MsStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };
