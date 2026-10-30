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
  won: string;
  lost: string;
  wonBody: (time: string) => string;
  lostBody: string;
  newBest: string;
  sound: string;
  music: string;
  hint: string;
  cell: (row: number, col: number) => string;
  hop: { idle: string[]; think: string[]; nervous: string[]; happy: string[]; win: string[]; lost: string[] };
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
  won: "Lake cleared!",
  lost: "Splash!",
  wonBody: (t) => `You found every pufferfish in ${t}.`,
  lostBody: "You woke a pufferfish. Shake it off and dive back in.",
  newBest: "New best time!",
  sound: "Sound",
  music: "Music",
  hint: "Tap a lily pad to dig. Long-press or switch to Flag to mark a pufferfish.",
  cell: (r, c) => `Row ${r}, column ${c}`,
  hop: {
    idle: ["Pick any pad. The first one is always safe!", "Ribbit. Ready when you are."],
    think: ["Hmm… count the numbers.", "A 1 means one pufferfish nearby."],
    nervous: ["Careful… I can feel spikes nearby.", "Ooh, that was close!", "My toes are tingling…"],
    happy: ["Whoa, look at that splash!", "Big clear! Nice one!", "Ribbit-tastic!"],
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
  won: "¡Lago despejado!",
  lost: "¡Splash!",
  wonBody: (t) => `Encontraste todos los peces globo en ${t}.`,
  lostBody: "Despertaste a un pez globo. Sacúdete y vuelve a intentarlo.",
  newBest: "¡Nuevo récord!",
  sound: "Sonido",
  music: "Música",
  hint: "Toca un nenúfar para cavar. Mantén pulsado o cambia a Bandera para marcar un pez globo.",
  cell: (r, c) => `Fila ${r}, columna ${c}`,
  hop: {
    idle: ["Elige cualquier nenúfar. ¡El primero siempre es seguro!", "Croac. Cuando quieras."],
    think: ["Mmm… cuenta los números.", "Un 1 significa un pez globo cerca."],
    nervous: ["Cuidado… siento pinchos cerca.", "¡Uf, por poco!", "Me tiemblan las patas…"],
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
  won: "Lago limpo!",
  lost: "Splash!",
  wonBody: (t) => `Você achou todos os baiacus em ${t}.`,
  lostBody: "Você acordou um baiacu. Sacode a água e mergulha de novo.",
  newBest: "Novo recorde!",
  sound: "Som",
  music: "Música",
  hint: "Toque numa vitória-régia para cavar. Segure ou mude para Bandeira para marcar um baiacu.",
  cell: (r, c) => `Linha ${r}, coluna ${c}`,
  hop: {
    idle: ["Escolha qualquer folha. A primeira é sempre segura!", "Croac. Quando quiser."],
    think: ["Hmm… conte os números.", "Um 1 quer dizer um baiacu por perto."],
    nervous: ["Cuidado… sinto espinhos por perto.", "Ufa, essa foi por pouco!", "Minhas patas estão tremendo…"],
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
  won: "Göl temizlendi!",
  lost: "Şap!",
  wonBody: (t) => `Tüm balon balıklarını ${t} içinde buldun.`,
  lostBody: "Bir balon balığını uyandırdın. Silkelen ve tekrar dal.",
  newBest: "Yeni rekor!",
  sound: "Ses",
  music: "Müzik",
  hint: "Kazmak için bir nilüfere dokun. Balon balığını işaretlemek için basılı tut ya da Bayrak moduna geç.",
  cell: (r, c) => `Satır ${r}, sütun ${c}`,
  hop: {
    idle: ["Bir nilüfer seç. İlki her zaman güvenli!", "Vrak. Hazır olduğunda."],
    think: ["Hmm… sayılara bak.", "1, yakında bir balon balığı demek."],
    nervous: ["Dikkat… yakınlarda diken var.", "Ooo, kıl payı!", "Ayak parmaklarım karıncalanıyor…"],
    happy: ["Şu sıçramaya bak!", "Harika temizlik!", "Vrak-tastik!"],
    win: ["Başardın! Gölde parti var!", "Gölün şampiyonu!"],
    lost: ["Pöf… sırılsıklam. Bir daha?", "Balon balığı bizi yakaladı. Rövanş?"],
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
  won: "Lac dégagé !",
  lost: "Plouf !",
  wonBody: (t) => `Vous avez trouvé tous les poissons-globes en ${t}.`,
  lostBody: "Vous avez réveillé un poisson-globe. Secouez-vous et replongez.",
  newBest: "Nouveau record !",
  sound: "Son",
  music: "Musique",
  hint: "Touchez un nénuphar pour creuser. Appui long ou mode Drapeau pour marquer un poisson-globe.",
  cell: (r, c) => `Ligne ${r}, colonne ${c}`,
  hop: {
    idle: ["Choisissez un nénuphar. Le premier est toujours sûr !", "Croâ. Quand vous voulez."],
    think: ["Hmm… comptez les chiffres.", "Un 1 veut dire un poisson-globe à côté."],
    nervous: ["Attention… je sens des piquants.", "Ouf, c'était moins une !", "Mes orteils fourmillent…"],
    happy: ["Regardez cette éclaboussure !", "Joli coup !", "Croâ-tastique !"],
    win: ["Bravo ! Fête sur le lac !", "Champion de la mare !"],
    lost: ["Pfff… trempé. On recommence ?", "Ce poisson-globe nous a eus. Revanche ?"],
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
  won: "See geräumt!",
  lost: "Platsch!",
  wonBody: (t) => `Du hast alle Kugelfische in ${t} gefunden.`,
  lostBody: "Du hast einen Kugelfisch geweckt. Kurz schütteln und wieder abtauchen.",
  newBest: "Neuer Rekord!",
  sound: "Ton",
  music: "Musik",
  hint: "Tippe auf ein Seerosenblatt zum Graben. Lange drücken oder Flagge wählen, um einen Kugelfisch zu markieren.",
  cell: (r, c) => `Zeile ${r}, Spalte ${c}`,
  hop: {
    idle: ["Wähl ein Blatt. Das erste ist immer sicher!", "Quak. Wenn du bereit bist."],
    think: ["Hmm… zähl die Zahlen.", "Eine 1 heißt: ein Kugelfisch in der Nähe."],
    nervous: ["Vorsicht… ich spüre Stacheln.", "Uff, das war knapp!", "Meine Zehen kribbeln…"],
    happy: ["Was für ein Platscher!", "Super geräumt!", "Quak-tastisch!"],
    win: ["Geschafft! Party auf dem See!", "Champion des Teichs!"],
    lost: ["Pff… klatschnass. Nochmal?", "Der Kugelfisch hat uns erwischt. Revanche?"],
  },
};

export const msStrings: Record<Locale, MsStrings> = { en, es, pt, tr, fr, de };
