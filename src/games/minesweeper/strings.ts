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
  hint: "Tap a lily pad to dig. Long-press or switch to Flag to mark a pufferfish.",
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
  teach: {
    start:
      "Tap any pad to start. Your first tap is always safe and opens up an area. The middle is a good spot!",
    wrongFlag:
      "Psst, this flag is on a safe pad, so the numbers around it won't add up. Long-press it to take it off.",
    safe: (n) =>
      `This ${n} already has ${n === 1 ? "its pufferfish" : `all ${n} pufferfish`} flagged. So every other pad touching it is safe: tap the glowing ones!`,
    mines: (n) =>
      `This ${n} touches exactly ${n} closed ${n === 1 ? "pad" : "pads"}, so ${n === 1 ? "it has" : "they all have"} to be ${n === 1 ? "a pufferfish" : "pufferfish"}. Long-press the orange ${n === 1 ? "one" : "ones"} to flag ${n === 1 ? "it" : "them"}.`,
    pairSafe:
      "Compare A and B. Every closed pad next to A also touches B, and both still need the same number of pufferfish. So B's other pads are empty: tap the glowing ones!",
    pairMines: (k) =>
      `Compare A and B. B still needs ${k} more ${k === 1 ? "pufferfish" : "pufferfish"} than A, and B has exactly ${k} closed ${k === 1 ? "pad" : "pads"} that A can't see. So ${k === 1 ? "that pad is a pufferfish" : "those are all pufferfish"}: flag the orange ${k === 1 ? "one" : "ones"}.`,
    peek: "This is a tricky spot: no number gives the answer on its own. I peeked for you, the glowing pad is safe.",
  },
  lifeRing: "Life ring",
  lifeRingUsed: "Life ring used!",
  lifeRingBody:
    "Hops pulled you out. That pufferfish is flagged now. One per game!",
  noGuess: "No guessing needed: every pad can be worked out.",
  cleared: "cleared",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Level ${n}!`,
  newHat: "New hat for Hops!",
  nextHat: (g) => `Next hat: ${g}`,
  share: "Share",
  copied: "Copied!",
  shareText: (n, diff, time, score, streak) =>
    `🐸 GameLake Minesweeper Daily #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · 🔥 ${streak}-day streak\ngamelake.com/games/minesweeper/`,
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
    intro: "Same lake for both of you, and the middle is already open. Clear every safe pad first to win!",
    help: "One pufferfish and you're out, no life ring. The table opens the pads; flags are yours to place.",
    youOut: "Splash! You're out of this race. Let's see if they can finish…",
    theyOut: (n) => `${n} woke a pufferfish! Clear the lake to win.`,
    bothOut: "Both of you woke a pufferfish. Nobody wins this lake!",
  },
  hop: {
    idle: [
      "Pick any pad. The first one is always safe!",
      "Ribbit. Ready when you are.",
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
      "Ribbit-tastic!",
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
  hint: "Toca un nenúfar para cavar. Mantén pulsado o cambia a Bandera para marcar un pez globo.",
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
  teach: {
    start:
      "Toca cualquier nenúfar para empezar. El primer toque siempre es seguro y abre una zona. ¡El centro es buen sitio!",
    wrongFlag:
      "Psst, esta bandera está en un nenúfar seguro, así que los números de alrededor no cuadran. Mantenla pulsada para quitarla.",
    safe: (n) =>
      `Este ${n} ya tiene ${n === 1 ? "su pez globo marcado" : `sus ${n} peces globo marcados`}. Así que los demás nenúfares que lo tocan son seguros: ¡toca los que brillan!`,
    mines: (n) =>
      `Este ${n} toca exactamente ${n} ${n === 1 ? "nenúfar cerrado, así que tiene que ser un pez globo" : "nenúfares cerrados, así que todos son peces globo"}. Mantén pulsado ${n === 1 ? "el naranja para marcarlo" : "cada naranja para marcarlos"}.`,
    pairSafe:
      "Compara A y B. Todos los nenúfares cerrados junto a A también tocan B, y los dos necesitan aún los mismos peces globo. Así que los demás nenúfares de B están vacíos: ¡toca los que brillan!",
    pairMines: (k) =>
      `Compara A y B. B necesita ${k} ${k === 1 ? "pez globo más" : "peces globo más"} que A, y B tiene justo ${k} ${k === 1 ? "nenúfar cerrado" : "nenúfares cerrados"} que A no ve. ${k === 1 ? "Ese es un pez globo: márcalo" : "Todos son peces globo: márcalos"} (los naranjas).`,
    peek: "Este punto es difícil: ningún número da la respuesta por sí solo. He echado un vistazo por ti: el nenúfar que brilla es seguro.",
  },
  lifeRing: "Salvavidas",
  lifeRingUsed: "¡Salvavidas usado!",
  lifeRingBody:
    "Hops te sacó del agua. Ese pez globo ya está marcado. ¡Uno por partida!",
  noGuess: "Sin adivinar: todos los nenúfares se pueden deducir.",
  cleared: "despejado",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `¡Nivel ${n}!`,
  newHat: "¡Sombrero nuevo para Hops!",
  nextHat: (g) => `Siguiente sombrero: ${g}`,
  share: "Compartir",
  copied: "¡Copiado!",
  shareText: (n, diff, time, score, streak) =>
    `🐸 GameLake Buscaminas Diario n.º ${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · 🔥 racha de ${streak} días\ngamelake.com/es/juegos/buscaminas/`,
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
    intro: "El mismo lago para los dos, con el centro ya abierto. ¡Gana quien limpie primero todos los nenúfares seguros!",
    help: "Un pez globo y quedas fuera, sin salvavidas. La mesa abre los nenúfares; las banderas las pones tú.",
    youOut: "¡Chof! Quedas fuera de esta carrera. A ver si el otro termina…",
    theyOut: (n) => `¡${n} despertó a un pez globo! Limpia el lago para ganar.`,
    bothOut: "Los dos despertasteis a un pez globo. ¡Este lago no lo gana nadie!",
  },
  hop: {
    idle: [
      "Elige cualquier nenúfar. ¡El primero siempre es seguro!",
      "Croac. Cuando quieras.",
    ],
    think: ["Mmm… cuenta los números.", "Un 1 significa un pez globo cerca."],
    nervous: [
      "Cuidado… siento pinchos cerca.",
      "¡Uf, por poco!",
      "Me tiemblan las patas…",
    ],
    happy: ["¡Mira qué salpicón!", "¡Gran despeje!", "¡Croac-tástico!"],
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
  hint: "Toque numa vitória-régia para cavar. Segure ou mude para Bandeira para marcar um baiacu.",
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
  teach: {
    start:
      "Toque em qualquer vitória-régia para começar. O primeiro toque é sempre seguro e abre uma área. O meio é um bom lugar!",
    wrongFlag:
      "Psiu, esta bandeira está numa vitória-régia segura, então os números em volta não batem. Segure para tirá-la.",
    safe: (n) =>
      `Este ${n} já tem ${n === 1 ? "seu baiacu marcado" : `seus ${n} baiacus marcados`}. Então as outras vitórias-régias encostadas nele são seguras: toque nas que brilham!`,
    mines: (n) =>
      `Este ${n} encosta em exatamente ${n} ${n === 1 ? "vitória-régia fechada, então ela tem que ser um baiacu" : "vitórias-régias fechadas, então todas são baiacus"}. Segure ${n === 1 ? "a laranja para marcá-la" : "cada laranja para marcá-las"}.`,
    pairSafe:
      "Compare A e B. Toda vitória-régia fechada ao lado de A também encosta em B, e os dois ainda precisam do mesmo número de baiacus. Então as outras de B estão vazias: toque nas que brilham!",
    pairMines: (k) =>
      `Compare A e B. B ainda precisa de ${k} ${k === 1 ? "baiacu" : "baiacus"} a mais que A, e B tem exatamente ${k} ${k === 1 ? "vitória-régia fechada" : "vitórias-régias fechadas"} que A não vê. ${k === 1 ? "Ela é um baiacu: marque-a" : "Todas são baiacus: marque-as"} (as laranjas).`,
    peek: "Esse ponto é difícil: nenhum número dá a resposta sozinho. Dei uma espiada por você: a vitória-régia que brilha é segura.",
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
  nextHat: (g) => `Próximo chapéu: ${g}`,
  share: "Compartilhar",
  copied: "Copiado!",
  shareText: (n, diff, time, score, streak) =>
    `🐸 GameLake Campo Minado Diário #${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · 🔥 ${streak} dias seguidos\ngamelake.com/pt/jogos/campo-minado/`,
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
    intro: "O mesmo lago para os dois, com o meio já aberto. Quem limpar primeiro todas as vitórias-régias seguras vence!",
    help: "Um baiacu e você está fora, sem boia. A mesa abre as folhas; as bandeiras ficam por sua conta.",
    youOut: "Tchibum! Você saiu desta corrida. Vamos ver se o outro termina…",
    theyOut: (n) => `${n} acordou um baiacu! Limpe o lago para vencer.`,
    bothOut: "Vocês dois acordaram um baiacu. Ninguém vence este lago!",
  },
  hop: {
    idle: [
      "Escolha qualquer folha. A primeira é sempre segura!",
      "Croac. Quando quiser.",
    ],
    think: ["Hmm… conte os números.", "Um 1 quer dizer um baiacu por perto."],
    nervous: [
      "Cuidado… sinto espinhos por perto.",
      "Ufa, essa foi por pouco!",
      "Minhas patas estão tremendo…",
    ],
    happy: ["Olha esse respingo!", "Que limpeza!", "Croac-tástico!"],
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
  hint: "Kazmak için bir nilüfere dokun. Balon balığını işaretlemek için basılı tut ya da Bayrak moduna geç.",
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
  teach: {
    start:
      "Başlamak için herhangi bir nilüfere dokun. İlk dokunuş her zaman güvenlidir ve bir alan açar. Orta iyi bir yer!",
    wrongFlag:
      "Psst, bu bayrak güvenli bir nilüferin üstünde, o yüzden çevredeki sayılar tutmuyor. Kaldırmak için basılı tut.",
    safe: (n) =>
      `Bu ${n} sayısının ${n === 1 ? "balon balığı" : `${n} balon balığının hepsi`} zaten işaretli. Yani ona değen diğer nilüferler güvenli: parlayanlara dokun!`,
    mines: (n) =>
      `Bu ${n} tam olarak ${n} kapalı nilüfere değiyor, yani ${n === 1 ? "o bir balon balığı olmalı" : "hepsi balon balığı olmalı"}. İşaretlemek için turuncu ${n === 1 ? "olana" : "olanlara"} basılı tut.`,
    pairSafe:
      "A ile B'yi karşılaştır. A'nın yanındaki her kapalı nilüfer B'ye de değiyor ve ikisinin de hâlâ aynı sayıda balon balığına ihtiyacı var. Yani B'nin diğer nilüferleri boş: parlayanlara dokun!",
    pairMines: (k) =>
      `A ile B'yi karşılaştır. B'nin A'dan ${k} fazla balon balığına ihtiyacı var ve B'nin A'nın göremediği tam ${k} kapalı nilüferi var. ${k === 1 ? "Yani o bir balon balığı" : "Yani hepsi balon balığı"}: turuncuları işaretle.`,
    peek: "Burası zor bir yer: hiçbir sayı tek başına cevabı vermiyor. Senin için bir göz attım, parlayan nilüfer güvenli.",
  },
  lifeRing: "Can simidi",
  lifeRingUsed: "Can simidi kullanıldı!",
  lifeRingBody:
    "Hops seni sudan çıkardı. O balon balığı artık işaretli. Oyun başına bir tane!",
  noGuess: "Tahmin yok: her nilüfer mantıkla bulunabilir.",
  cleared: "temizlendi",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Seviye ${n}!`,
  newHat: "Hops'a yeni şapka!",
  nextHat: (g) => `Sıradaki şapka: ${g}`,
  share: "Paylaş",
  copied: "Kopyalandı!",
  shareText: (n, diff, time, score, streak) =>
    `🐸 GameLake Mayın Tarlası Günlük #${n} (${diff})\n⏱ ${time} · ⭐ ${score} puan · 🔥 ${streak} günlük seri\ngamelake.com/tr/oyunlar/mayin-tarlasi/`,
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
    intro: "İkiniz için aynı göl, ortası zaten açık. Tüm güvenli nilüferleri ilk açan kazanır!",
    help: "Tek balon balığı ve oyun dışısın, can simidi yok. Nilüferleri masa açar; bayrakları sen koyarsın.",
    youOut: "Şapır! Bu yarışta yoksun. Bakalım o bitirebilecek mi…",
    theyOut: (n) => `${n} bir balon balığını uyandırdı! Gölü temizle, kazan.`,
    bothOut: "İkiniz de bir balon balığını uyandırdınız. Bu gölü kimse kazanamadı!",
  },
  hop: {
    idle: [
      "Bir nilüfer seç. İlki her zaman güvenli!",
      "Vrak. Hazır olduğunda.",
    ],
    think: ["Hmm… sayılara bak.", "1, yakında bir balon balığı demek."],
    nervous: [
      "Dikkat… yakınlarda diken var.",
      "Ooo, kıl payı!",
      "Ayak parmaklarım karıncalanıyor…",
    ],
    happy: ["Şu sıçramaya bak!", "Harika temizlik!", "Vrak-tastik!"],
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
  hint: "Touchez un nénuphar pour creuser. Appui long ou mode Drapeau pour marquer un poisson-globe.",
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
  teach: {
    start:
      "Touchez n'importe quel nénuphar pour commencer. Le premier coup est toujours sûr et ouvre une zone. Le milieu, c'est bien !",
    wrongFlag:
      "Psst, ce drapeau est sur un nénuphar sûr, donc les nombres autour ne collent pas. Appui long dessus pour l'enlever.",
    safe: (n) =>
      `Ce ${n} a déjà ${n === 1 ? "son poisson-globe marqué" : `ses ${n} poissons-globes marqués`}. Donc tous les autres nénuphars qui le touchent sont sûrs : touchez ceux qui brillent !`,
    mines: (n) =>
      `Ce ${n} touche exactement ${n} ${n === 1 ? "nénuphar fermé, c'est donc forcément un poisson-globe" : "nénuphars fermés, ce sont donc tous des poissons-globes"}. Appui long sur ${n === 1 ? "l'orange pour le marquer" : "chaque orange pour les marquer"}.`,
    pairSafe:
      "Comparez A et B. Chaque nénuphar fermé à côté de A touche aussi B, et les deux ont encore besoin du même nombre de poissons-globes. Donc les autres nénuphars de B sont vides : touchez ceux qui brillent !",
    pairMines: (k) =>
      `Comparez A et B. B a besoin de ${k} ${k === 1 ? "poisson-globe" : "poissons-globes"} de plus que A, et B a exactement ${k} ${k === 1 ? "nénuphar fermé" : "nénuphars fermés"} que A ne voit pas. ${k === 1 ? "C'est donc un poisson-globe : marquez-le" : "Ce sont donc des poissons-globes : marquez-les"} (en orange).`,
    peek: "Coin difficile : aucun nombre ne donne la réponse à lui seul. J'ai jeté un œil pour vous, le nénuphar qui brille est sûr.",
  },
  lifeRing: "Bouée",
  lifeRingUsed: "Bouée utilisée !",
  lifeRingBody:
    "Hops vous a repêché. Ce poisson-globe est marqué. Une seule par partie !",
  noGuess: "Aucune devinette : chaque nénuphar se déduit.",
  cleared: "dégagé",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Niveau ${n} !`,
  newHat: "Nouveau chapeau pour Hops !",
  nextHat: (g) => `Prochain chapeau : ${g}`,
  share: "Partager",
  copied: "Copié !",
  shareText: (n, diff, time, score, streak) =>
    `🐸 GameLake Démineur du jour n°${n} (${diff})\n⏱ ${time} · ⭐ ${score} pts · 🔥 série de ${streak} jours\ngamelake.com/fr/jeux/demineur/`,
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
    intro: "Le même lac pour vous deux, avec le centre déjà ouvert. Le premier à dégager tous les nénuphars sûrs gagne !",
    help: "Un poisson-globe et tu es éliminé, pas de bouée. La table ouvre les nénuphars ; les drapeaux, c'est toi qui les poses.",
    youOut: "Plouf ! Tu es éliminé de cette course. Voyons si l'autre va finir…",
    theyOut: (n) => `${n} a réveillé un poisson-globe ! Dégage le lac pour gagner.`,
    bothOut: "Vous avez réveillé un poisson-globe tous les deux. Personne ne gagne ce lac !",
  },
  hop: {
    idle: [
      "Choisissez un nénuphar. Le premier est toujours sûr !",
      "Croâ. Quand vous voulez.",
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
    happy: ["Regardez cette éclaboussure !", "Joli coup !", "Croâ-tastique !"],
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
  hint: "Tippe auf ein Seerosenblatt zum Graben. Lange drücken oder Flagge wählen, um einen Kugelfisch zu markieren.",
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
  teach: {
    start:
      "Tippe auf irgendein Seerosenblatt, um zu starten. Der erste Tipp ist immer sicher und öffnet einen Bereich. Die Mitte ist gut!",
    wrongFlag:
      "Psst, diese Flagge liegt auf einem sicheren Blatt, darum gehen die Zahlen drumherum nicht auf. Lange drücken, um sie zu entfernen.",
    safe: (n) =>
      `Diese ${n} hat ${n === 1 ? "ihren Kugelfisch" : `alle ${n} Kugelfische`} schon markiert. Also sind alle anderen Blätter daneben sicher: tippe auf die leuchtenden!`,
    mines: (n) =>
      `Diese ${n} berührt genau ${n} ${n === 1 ? "geschlossenes Blatt, also muss dort ein Kugelfisch sein" : "geschlossene Blätter, also sind das alles Kugelfische"}. Drück lange auf ${n === 1 ? "das orangefarbene, um es" : "die orangefarbenen, um sie"} zu markieren.`,
    pairSafe:
      "Vergleiche A und B. Jedes geschlossene Blatt neben A berührt auch B, und beide brauchen noch gleich viele Kugelfische. Also sind die übrigen Blätter von B leer: tippe auf die leuchtenden!",
    pairMines: (k) =>
      `Vergleiche A und B. B braucht noch ${k} ${k === 1 ? "Kugelfisch" : "Kugelfische"} mehr als A, und B hat genau ${k} ${k === 1 ? "geschlossenes Blatt" : "geschlossene Blätter"}, die A nicht sieht. ${k === 1 ? "Dort ist also ein Kugelfisch: markiere ihn" : "Das sind also alles Kugelfische: markiere sie"} (orange).`,
    peek: "Knifflige Stelle: Keine Zahl verrät die Antwort allein. Ich hab für dich geschummelt, das leuchtende Blatt ist sicher.",
  },
  lifeRing: "Rettungsring",
  lifeRingUsed: "Rettungsring benutzt!",
  lifeRingBody:
    "Hops hat dich rausgezogen. Der Kugelfisch ist jetzt markiert. Einer pro Spiel!",
  noGuess: "Kein Raten nötig: jedes Blatt lässt sich logisch bestimmen.",
  cleared: "geräumt",
  xpGained: (n) => `+${n} XP`,
  levelUp: (n) => `Level ${n}!`,
  newHat: "Neuer Hut für Hops!",
  nextHat: (g) => `Nächster Hut: ${g}`,
  share: "Teilen",
  copied: "Kopiert!",
  shareText: (n, diff, time, score, streak) =>
    `🐸 GameLake Minesweeper Tagesrätsel #${n} (${diff})\n⏱ ${time} · ⭐ ${score} Pkt · 🔥 ${streak}-Tage-Serie\ngamelake.com/de/spiele/minesweeper/`,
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
    intro: "Derselbe See für euch beide, die Mitte ist schon offen. Wer zuerst alle sicheren Seerosen aufdeckt, gewinnt!",
    help: "Ein Kugelfisch und du bist raus, kein Rettungsring. Der Tisch deckt die Blätter auf, die Fahnen setzt du selbst.",
    youOut: "Platsch! Für dich ist das Rennen vorbei. Mal sehen, ob der andere es schafft…",
    theyOut: (n) => `${n} hat einen Kugelfisch geweckt! Räum den See ab und du gewinnst.`,
    bothOut: "Ihr habt beide einen Kugelfisch geweckt. Diesen See gewinnt keiner!",
  },
  hop: {
    idle: [
      "Wähl ein Blatt. Das erste ist immer sicher!",
      "Quak. Wenn du bereit bist.",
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
    happy: ["Was für ein Platscher!", "Super geräumt!", "Quak-tastisch!"],
    win: ["Geschafft! Party auf dem See!", "Champion des Teichs!"],
    lost: [
      "Pff… klatschnass. Nochmal?",
      "Der Kugelfisch hat uns erwischt. Revanche?",
    ],
  },
};

export const msStrings: Record<Locale, MsStrings> = { en, es, pt, tr, fr, de };
