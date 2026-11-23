import type { Locale } from "@/lib/i18n";
type Power = "soft" | "medium" | "firm" | "full";
type Side = "left" | "right" | "top" | "bottom";
type Lesson = {
  kind: "direct" | "bank" | "post" | "layup";
  power: Power;
  side?: Side;
  via?: "log" | "mill" | "slope" | "sand" | "dock" | "corner";
  timing: boolean;
};

type ScoreName =
  | "ace"
  | "albatross"
  | "eagle"
  | "birdie"
  | "par"
  | "bogey"
  | "double"
  | "worse";

export type GolfStrings = {
  help: string;
  helpRace: string;
  hole: string;
  par: string;
  strokes: string;
  total: string;
  putt: string;
  newCourse: string;
  /** Pass and play. */
  party: string;
  players: (n: number) => string;
  howMany: string;
  player: (n: number) => string;
  /** "Player 2, your putt" (pass the phone). */
  passTo: (name: string) => string;
  /** Total against par: "E" (even), "+3", "−2". */
  even: string;
  names: Record<ScoreName, string>;
  /** End of the course. */
  doneTitle: string;
  doneBody: (strokes: number, par: number) => string;
  winner: (name: string) => string;
  tie: string;
  partyBody: string;
  vsPar: string;
  /** The scorecard strip's heading. */
  card: string;
  /** A round coached by Teach me: practice, off best scores and leaderboards. */
  practice: string;
  race: {
    intro: string;
    holes: (done: number, of: number) => string;
    finished: (strokes: number) => string;
    wait: string;
    youWin: (you: number, them: number) => string;
    theyWin: (name: string, them: number, you: number) => string;
    draw: (n: number) => string;
  };
  teach: {
    power: Record<Power, string>;
    side: Record<Side, string>;
    direct: (pw: string) => string;
    bank: (side: string, pw: string) => string;
    post: (pw: string) => string;
    layup: (pw: string) => string;
    via: Record<NonNullable<Lesson["via"]>, string>;
    timing: string;
    take: string;
  };
  hop: {
    start: string[];
    good: string[];
    close: string[];
    water: string;
    sand: string;
    lip: string;
    post: string;
    picked: string;
    ace: string;
    under: string;
    par: string;
    over: string;
    win: string;
    lost: string;
  };
};

const en: GolfStrings = {
  help: "Drag back from anywhere to aim and set the power, then let go. Fewest strokes wins.",
  helpRace:
    "Same nine holes for everyone. Fewest strokes wins; finish before the clock runs out.",
  hole: "Hole",
  par: "Par",
  strokes: "Strokes",
  total: "Total",
  putt: "Putt",
  newCourse: "New course",
  party: "2–4 players",
  players: (n) => `${n} players`,
  howMany: "How many players?",
  player: (n) => `Player ${n}`,
  passTo: (n) => `${n}, your putt!`,
  even: "E",
  names: {
    ace: "Hole in one!",
    albatross: "Albatross!",
    eagle: "Eagle!",
    birdie: "Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Double bogey",
    worse: "Holed",
  },
  doneTitle: "Course complete!",
  doneBody: (s, p) =>
    s < p
      ? `${p - s} under par. Hops is impressed!`
      : s === p
        ? "Right on par. Nicely played!"
        : `${s - p} over par. Every round gets better!`,
  winner: (n) => `${n} wins!`,
  tie: "It's a tie!",
  partyBody: "Fewest strokes wins the course.",
  vsPar: "vs par",
  card: "Scorecard",
  practice:
    "Hops' Teach me putts helped this round, so it's practice: it stays off your best score and the leaderboard.",
  race: {
    intro: "Same nine holes for everyone. Fewest strokes wins.",
    holes: (d, o) => `${d}/${o} holes`,
    finished: (s) => `Finished in ${s} strokes. Waiting for the others…`,
    wait: "Waiting for the others to finish…",
    youWin: (y, t) => `You win: ${y} strokes to ${t}!`,
    theyWin: (n, t, y) => `${n} wins: ${t} strokes to your ${y}.`,
    draw: (n) => `Dead heat: ${n} strokes each!`,
  },
  teach: {
    power: { soft: "a soft", medium: "medium", firm: "a firm", full: "full" },
    side: { left: "left", right: "right", top: "top", bottom: "bottom" },
    direct: (pw) => `Aim straight at the cup with ${pw} putt.`,
    bank: (side, pw) =>
      `Bank it off the ${side} wall with ${pw} putt, so it rolls back toward the cup.`,
    post: (pw) =>
      `Bounce it off the bumper with ${pw} putt: it kicks the ball toward the cup.`,
    layup: (pw) =>
      `No safe way in from here. Play ${pw} putt to a good spot, away from the water, so the next one is short.`,
    via: {
      log: "That line rolls past the log.",
      mill: "Putt when the gap opens, so the sails don't knock it back.",
      slope: "The slope pushes the ball, and this line uses it.",
      sand: "It stays out of the sand, which stops a ball dead.",
      dock: "Keep it on the dock: off the edge is a splash.",
      corner: "That gets it round the corner.",
    },
    timing: "Watch the timing: wait for the way to clear.",
    take: "Take Hops' putt",
  },
  hop: {
    start: [
      "Drag back, let go, plop!",
      "Nice and easy wins in mini golf.",
      "Find the line, then the power!",
    ],
    good: ["Great putt!", "Ooh, close!", "Nice line!", "Smooth!"],
    close: ["Tap-in time!", "Almost there!"],
    water: "Splash! Back to your last spot, plus one stroke.",
    sand: "Sand stops it fast. Hit a bit firmer out of there.",
    lip: "Too fast: it hopped over the cup!",
    post: "Boing!",
    picked: "That's 10. Hops picks the ball up: on to the next hole!",
    ace: "HOLE IN ONE!",
    under: "Under par! Lovely!",
    par: "Par. Solid!",
    over: "In the cup. Next hole!",
    win: "What a round!",
    lost: "Good round! One more?",
  },
};

const es: GolfStrings = {
  help: "Arrastra hacia atrás desde cualquier punto para apuntar y elegir la fuerza, y suelta. Gana quien use menos golpes.",
  helpRace:
    "Los mismos nueve hoyos para todos. Gana quien use menos golpes; termina antes de que acabe el tiempo.",
  hole: "Hoyo",
  par: "Par",
  strokes: "Golpes",
  total: "Total",
  putt: "Golpear",
  newCourse: "Nuevo recorrido",
  party: "2–4 jugadores",
  players: (n) => `${n} jugadores`,
  howMany: "¿Cuántos jugadores?",
  player: (n) => `Jugador ${n}`,
  passTo: (n) => `${n}, ¡te toca!`,
  even: "E",
  names: {
    ace: "¡Hoyo en uno!",
    albatross: "¡Albatros!",
    eagle: "¡Eagle!",
    birdie: "¡Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Doble bogey",
    worse: "Dentro",
  },
  doneTitle: "¡Recorrido completo!",
  doneBody: (s, p) =>
    s < p
      ? `${p - s} bajo par. ¡Hops está impresionado!`
      : s === p
        ? "Justo en par. ¡Bien jugado!"
        : `${s - p} sobre par. ¡Cada ronda sale mejor!`,
  winner: (n) => `¡Gana ${n}!`,
  tie: "¡Empate!",
  partyBody: "Gana el recorrido quien use menos golpes.",
  vsPar: "vs par",
  card: "Tarjeta",
  practice:
    "Esta ronda usó los golpes de Enséñame de Hops, así que es de práctica: no cuenta para tu récord ni para la clasificación.",
  race: {
    intro: "Los mismos nueve hoyos para todos. Gana quien use menos golpes.",
    holes: (d, o) => `${d}/${o} hoyos`,
    finished: (s) => `Terminaste en ${s} golpes. Esperando a los demás…`,
    wait: "Esperando a que terminen los demás…",
    youWin: (y, t) => `¡Ganas: ${y} golpes contra ${t}!`,
    theyWin: (n, t, y) => `Gana ${n}: ${t} golpes contra tus ${y}.`,
    draw: (n) => `¡Empate: ${n} golpes cada uno!`,
  },
  teach: {
    power: {
      soft: "un golpe suave",
      medium: "un golpe medio",
      firm: "un golpe firme",
      full: "un golpe a tope",
    },
    side: {
      left: "izquierda",
      right: "derecha",
      top: "de arriba",
      bottom: "de abajo",
    },
    direct: (pw) => `Apunta directo al hoyo con ${pw}.`,
    bank: (side, pw) =>
      `Rebota en la pared ${side === "de arriba" || side === "de abajo" ? side : `de la ${side}`} con ${pw}, para que vuelva rodando hacia el hoyo.`,
    post: (pw) => `Rebota en el tope con ${pw}: empuja la bola hacia el hoyo.`,
    layup: (pw) =>
      `Desde aquí no hay un camino seguro. Juega ${pw} a un buen sitio, lejos del agua, para que el siguiente sea corto.`,
    via: {
      log: "Esa línea pasa junto al tronco.",
      mill: "Golpea cuando se abra el hueco, para que las aspas no la devuelvan.",
      slope: "La pendiente empuja la bola, y esta línea la aprovecha.",
      sand: "Así no cae en la arena, que frena la bola en seco.",
      dock: "Que no se salga del muelle: por el borde, ¡al agua!",
      corner: "Así dobla la esquina.",
    },
    timing: "Ojo al momento: espera a que el paso quede libre.",
    take: "Usar el golpe de Hops",
  },
  hop: {
    start: [
      "Arrastra, suelta y ¡plop!",
      "En el minigolf, con calma se gana.",
      "¡Primero la línea, luego la fuerza!",
    ],
    good: ["¡Gran golpe!", "¡Uy, cerca!", "¡Buena línea!", "¡Suave!"],
    close: ["¡Ya casi!", "¡Un toquecito y dentro!"],
    water: "¡Al agua! Vuelves al último sitio, con un golpe más.",
    sand: "La arena frena mucho. Sal con un golpe más firme.",
    lip: "Demasiado rápida: ¡saltó por encima del hoyo!",
    post: "¡Boing!",
    picked: "Ya van 10. Hops recoge la bola: ¡al siguiente hoyo!",
    ace: "¡HOYO EN UNO!",
    under: "¡Bajo par! ¡Precioso!",
    par: "Par. ¡Muy bien!",
    over: "Dentro. ¡Siguiente hoyo!",
    win: "¡Qué ronda!",
    lost: "¡Buena ronda! ¿Otra?",
  },
};

const pt: GolfStrings = {
  help: "Arraste para trás de qualquer ponto para mirar e escolher a força, e solte. Vence quem usar menos tacadas.",
  helpRace:
    "Os mesmos nove buracos para todos. Vence quem usar menos tacadas; termine antes de o tempo acabar.",
  hole: "Buraco",
  par: "Par",
  strokes: "Tacadas",
  total: "Total",
  putt: "Tacar",
  newCourse: "Novo percurso",
  party: "2–4 jogadores",
  players: (n) => `${n} jogadores`,
  howMany: "Quantos jogadores?",
  player: (n) => `Jogador ${n}`,
  passTo: (n) => `${n}, sua vez!`,
  even: "E",
  names: {
    ace: "Hole in one!",
    albatross: "Albatroz!",
    eagle: "Eagle!",
    birdie: "Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Duplo bogey",
    worse: "Dentro",
  },
  doneTitle: "Percurso completo!",
  doneBody: (s, p) =>
    s < p
      ? `${p - s} abaixo do par. O Hops ficou impressionado!`
      : s === p
        ? "Bem no par. Mandou bem!"
        : `${s - p} acima do par. Cada rodada fica melhor!`,
  winner: (n) => `${n} venceu!`,
  tie: "Empate!",
  partyBody: "Vence o percurso quem usar menos tacadas.",
  vsPar: "vs par",
  card: "Cartão",
  practice:
    "Esta rodada usou as tacadas do Me ensina do Hops, então é treino: não conta para o seu recorde nem para o ranking.",
  race: {
    intro:
      "Os mesmos nove buracos para todos. Vence quem usar menos tacadas.",
    holes: (d, o) => `${d}/${o} buracos`,
    finished: (s) => `Terminou com ${s} tacadas. Esperando os outros…`,
    wait: "Esperando os outros terminarem…",
    youWin: (y, t) => `Você venceu: ${y} tacadas contra ${t}!`,
    theyWin: (n, t, y) => `${n} venceu: ${t} tacadas contra suas ${y}.`,
    draw: (n) => `Empate: ${n} tacadas cada!`,
  },
  teach: {
    power: {
      soft: "uma tacada leve",
      medium: "uma tacada média",
      firm: "uma tacada firme",
      full: "força total",
    },
    side: {
      left: "esquerda",
      right: "direita",
      top: "de cima",
      bottom: "de baixo",
    },
    direct: (pw) => `Mire direto no buraco com ${pw}.`,
    bank: (side, pw) =>
      `Tabele na parede ${side === "de cima" || side === "de baixo" ? side : `da ${side}`} com ${pw}, para ela voltar rolando até o buraco.`,
    post: (pw) =>
      `Tabele no pino com ${pw}: ele joga a bola na direção do buraco.`,
    layup: (pw) =>
      `Daqui não há caminho seguro. Dê ${pw} até um bom lugar, longe da água, para a próxima ser curtinha.`,
    via: {
      log: "Essa linha passa pelo tronco.",
      mill: "Tacar quando a passagem abrir, para as pás não devolverem a bola.",
      slope: "A rampa empurra a bola, e essa linha aproveita isso.",
      sand: "Assim ela não cai na areia, que para a bola na hora.",
      dock: "Mantenha no deque: pela beirada, é água!",
      corner: "Assim ela faz a curva.",
    },
    timing: "Atenção ao momento: espere a passagem ficar livre.",
    take: "Usar a tacada do Hops",
  },
  hop: {
    start: [
      "Arraste, solte e plop!",
      "No minigolfe, com calma se vence.",
      "Primeiro a linha, depois a força!",
    ],
    good: ["Bela tacada!", "Uh, perto!", "Boa linha!", "Suave!"],
    close: ["Só um toquinho!", "Quase lá!"],
    water: "Tchibum! De volta ao último lugar, mais uma tacada.",
    sand: "A areia freia muito. Saia com uma tacada mais firme.",
    lip: "Rápido demais: pulou o buraco!",
    post: "Boing!",
    picked: "Já são 10. O Hops pega a bola: próximo buraco!",
    ace: "HOLE IN ONE!",
    under: "Abaixo do par! Lindo!",
    par: "Par. Muito bem!",
    over: "Dentro. Próximo buraco!",
    win: "Que rodada!",
    lost: "Boa rodada! Mais uma?",
  },
};

const tr: GolfStrings = {
  help: "Nişan almak ve gücü ayarlamak için herhangi bir yerden geri sürükle, sonra bırak. En az vuruşla bitiren kazanır.",
  helpRace:
    "Herkes için aynı dokuz delik. En az vuruşla bitiren kazanır; süre dolmadan bitir.",
  hole: "Delik",
  par: "Par",
  strokes: "Vuruş",
  total: "Toplam",
  putt: "Vur",
  newCourse: "Yeni parkur",
  party: "2–4 oyuncu",
  players: (n) => `${n} oyuncu`,
  howMany: "Kaç oyuncu?",
  player: (n) => `${n}. oyuncu`,
  passTo: (n) => `${n}, sıra sende!`,
  even: "E",
  names: {
    ace: "Tek vuruşta delik!",
    albatross: "Albatros!",
    eagle: "Eagle!",
    birdie: "Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Çift bogey",
    worse: "Delikte",
  },
  doneTitle: "Parkur bitti!",
  doneBody: (s, p) =>
    s < p
      ? `Parın ${p - s} altında. Hops hayran kaldı!`
      : s === p
        ? "Tam par. Harika oynadın!"
        : `Parın ${s - p} üstünde. Her tur daha iyi olur!`,
  winner: (n) => `${n} kazandı!`,
  tie: "Berabere!",
  partyBody: "En az vuruşla bitiren parkuru kazanır.",
  vsPar: "par farkı",
  card: "Skor kartı",
  practice:
    "Bu turda Hops'un Öğret vuruşları kullanıldı, yani antrenman sayılır: en iyi skoruna ve sıralamaya girmez.",
  race: {
    intro: "Herkes için aynı dokuz delik. En az vuruşla bitiren kazanır.",
    holes: (d, o) => `${d}/${o} delik`,
    finished: (s) => `${s} vuruşta bitirdin. Diğerleri bekleniyor…`,
    wait: "Diğerlerinin bitirmesi bekleniyor…",
    youWin: (y, t) => `Kazandın: ${y} vuruşa karşı ${t}!`,
    theyWin: (n, t, y) => `${n} kazandı: ${t} vuruş, seninki ${y}.`,
    draw: (n) => `Berabere: ikiniz de ${n} vuruş!`,
  },
  teach: {
    power: { soft: "hafif", medium: "orta", firm: "sert", full: "tam güç" },
    side: { left: "sol", right: "sağ", top: "üst", bottom: "alt" },
    direct: (pw) => `Doğrudan deliğe nişan al, ${pw} vur.`,
    bank: (side, pw) =>
      `Topu ${side} duvardan sektir, ${pw} vur; dönüp deliğe doğru yuvarlansın.`,
    post: (pw) =>
      `Topu tampona çarptır, ${pw} vur: tampon onu deliğe doğru iter.`,
    layup: (pw) =>
      `Buradan güvenli bir yol yok. ${pw} vurup sudan uzak iyi bir yere bırak, sonraki vuruş kısa olsun.`,
    via: {
      log: "Bu çizgi kütüğün yanından geçer.",
      mill: "Geçit açılınca vur, kanatlar topu geri itmesin.",
      slope: "Eğim topu iter, bu çizgi bundan yararlanır.",
      sand: "Böylece topu anında durduran kuma girmez.",
      dock: "İskelede kalsın: kenardan düşerse suya gider!",
      corner: "Böylece köşeyi döner.",
    },
    timing: "Zamanlamaya dikkat: yolun açılmasını bekle.",
    take: "Hops'un vuruşunu kullan",
  },
  hop: {
    start: [
      "Geri çek, bırak, lop!",
      "Mini golfte sakin olan kazanır.",
      "Önce çizgi, sonra güç!",
    ],
    good: ["Harika vuruş!", "Ooo, az kaldı!", "Güzel çizgi!", "Pürüzsüz!"],
    close: ["Hafif bir dokunuş yeter!", "Az kaldı!"],
    water: "Şap! Son yerine dönüyorsun, artı bir vuruş.",
    sand: "Kum topu çabuk durdurur. Oradan biraz sert vur.",
    lip: "Çok hızlı: deliğin üstünden atladı!",
    post: "Boing!",
    picked: "10 oldu. Hops topu alıyor: sonraki deliğe!",
    ace: "TEK VURUŞTA DELİK!",
    under: "Parın altında! Harika!",
    par: "Par. Sağlam!",
    over: "Delikte. Sonraki delik!",
    win: "Ne tur ama!",
    lost: "Güzel tur! Bir daha?",
  },
};

const fr: GolfStrings = {
  help: "Tirez vers l'arrière depuis n'importe où pour viser et doser, puis lâchez. Le moins de coups gagne.",
  helpRace:
    "Les mêmes neuf trous pour tout le monde. Le moins de coups gagne ; finissez avant la fin du chrono.",
  hole: "Trou",
  par: "Par",
  strokes: "Coups",
  total: "Total",
  putt: "Jouer",
  newCourse: "Nouveau parcours",
  party: "2–4 joueurs",
  players: (n) => `${n} joueurs`,
  howMany: "Combien de joueurs ?",
  player: (n) => `Joueur ${n}`,
  passTo: (n) => `${n}, à vous !`,
  even: "E",
  names: {
    ace: "Trou en un !",
    albatross: "Albatros !",
    eagle: "Eagle !",
    birdie: "Birdie !",
    par: "Par",
    bogey: "Bogey",
    double: "Double bogey",
    worse: "Dedans",
  },
  doneTitle: "Parcours terminé !",
  doneBody: (s, p) =>
    s < p
      ? `${p - s} sous le par. Hops est épaté !`
      : s === p
        ? "Pile dans le par. Bien joué !"
        : `${s - p} au-dessus du par. Chaque partie sera meilleure !`,
  winner: (n) => `${n} gagne !`,
  tie: "Égalité !",
  partyBody: "Le moins de coups gagne le parcours.",
  vsPar: "vs par",
  card: "Carte",
  practice:
    "Cette partie a utilisé les coups d'Apprends-moi de Hops : c'est de l'entraînement, hors record et hors classement.",
  race: {
    intro: "Les mêmes neuf trous pour tout le monde. Le moins de coups gagne.",
    holes: (d, o) => `${d}/${o} trous`,
    finished: (s) => `Terminé en ${s} coups. On attend les autres…`,
    wait: "On attend que les autres finissent…",
    youWin: (y, t) => `Vous gagnez : ${y} coups contre ${t} !`,
    theyWin: (n, t, y) => `${n} gagne : ${t} coups contre vos ${y}.`,
    draw: (n) => `Égalité : ${n} coups chacun !`,
  },
  teach: {
    power: {
      soft: "un coup doux",
      medium: "un coup moyen",
      firm: "un coup ferme",
      full: "un coup à fond",
    },
    side: {
      left: "de gauche",
      right: "de droite",
      top: "du haut",
      bottom: "du bas",
    },
    direct: (pw) => `Visez droit sur le trou avec ${pw}.`,
    bank: (side, pw) =>
      `Faites rebondir la balle sur le mur ${side} avec ${pw}, pour qu'elle revienne vers le trou.`,
    post: (pw) =>
      `Faites rebondir la balle sur le plot avec ${pw} : il la renvoie vers le trou.`,
    layup: (pw) =>
      `Pas de chemin sûr d'ici. Jouez ${pw} vers un bon endroit, loin de l'eau, pour que le prochain soit court.`,
    via: {
      log: "Cette ligne passe à côté du tronc.",
      mill: "Jouez quand le passage s'ouvre, pour que les ailes ne la renvoient pas.",
      slope: "La pente pousse la balle, et cette ligne s'en sert.",
      sand: "Elle évite le sable, qui arrête net la balle.",
      dock: "Restez sur le ponton : par le bord, c'est le plouf !",
      corner: "Elle passe ainsi le virage.",
    },
    timing: "Attention au timing : attendez que le passage soit libre.",
    take: "Jouer le coup de Hops",
  },
  hop: {
    start: [
      "Tirez, lâchez, plop !",
      "Au minigolf, tout en douceur.",
      "D'abord la ligne, puis la force !",
    ],
    good: [
      "Joli coup !",
      "Oh, presque !",
      "Belle ligne !",
      "Tout en douceur !",
    ],
    close: ["Une petite poussette !", "Presque !"],
    water: "Plouf ! Retour au dernier endroit, plus un coup.",
    sand: "Le sable freine fort. Sortez avec un coup plus ferme.",
    lip: "Trop vite : elle a sauté par-dessus le trou !",
    post: "Boing !",
    picked: "Ça fait 10. Hops ramasse la balle : trou suivant !",
    ace: "TROU EN UN !",
    under: "Sous le par ! Superbe !",
    par: "Par. Solide !",
    over: "Dedans. Trou suivant !",
    win: "Quelle partie !",
    lost: "Belle partie ! Encore une ?",
  },
};

const de: GolfStrings = {
  help: "Von irgendwo zurückziehen, um zu zielen und die Stärke zu wählen, dann loslassen. Wenigste Schläge gewinnen.",
  helpRace:
    "Dieselben neun Bahnen für alle. Wenigste Schläge gewinnen; fertig werden, bevor die Zeit abläuft.",
  hole: "Bahn",
  par: "Par",
  strokes: "Schläge",
  total: "Gesamt",
  putt: "Schlagen",
  newCourse: "Neuer Platz",
  party: "2–4 Spieler",
  players: (n) => `${n} Spieler`,
  howMany: "Wie viele spielen mit?",
  player: (n) => `Spieler ${n}`,
  passTo: (n) => `${n}, du bist dran!`,
  even: "E",
  names: {
    ace: "Ass!",
    albatross: "Albatros!",
    eagle: "Eagle!",
    birdie: "Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Doppel-Bogey",
    worse: "Eingelocht",
  },
  doneTitle: "Platz geschafft!",
  doneBody: (s, p) =>
    s < p
      ? `${p - s} unter Par. Hops ist beeindruckt!`
      : s === p
        ? "Genau Par. Schön gespielt!"
        : `${s - p} über Par. Jede Runde wird besser!`,
  winner: (n) => `${n} gewinnt!`,
  tie: "Unentschieden!",
  partyBody: "Die wenigsten Schläge gewinnen den Platz.",
  vsPar: "zu Par",
  card: "Scorekarte",
  practice:
    "In dieser Runde hat Hops' Zeig's mir geholfen, also ist sie Training: Sie zählt nicht für deinen Rekord und die Bestenliste.",
  race: {
    intro: "Dieselben neun Bahnen für alle. Wenigste Schläge gewinnen.",
    holes: (d, o) => `${d}/${o} Bahnen`,
    finished: (s) => `Fertig mit ${s} Schlägen. Warte auf die anderen…`,
    wait: "Warte, bis die anderen fertig sind…",
    youWin: (y, t) => `Du gewinnst: ${y} Schläge zu ${t}!`,
    theyWin: (n, t, y) => `${n} gewinnt: ${t} Schläge zu deinen ${y}.`,
    draw: (n) => `Gleichstand: je ${n} Schläge!`,
  },
  teach: {
    power: {
      soft: "einem sanften",
      medium: "einem mittleren",
      firm: "einem kräftigen",
      full: "einem vollen",
    },
    side: {
      left: "linken",
      right: "rechten",
      top: "oberen",
      bottom: "unteren",
    },
    direct: (pw) => `Ziel direkt aufs Loch, mit ${pw} Schlag.`,
    bank: (side, pw) =>
      `Spiel über die ${side} Bande, mit ${pw} Schlag, damit der Ball zurück zum Loch rollt.`,
    post: (pw) =>
      `Spiel den Ball mit ${pw} Schlag an den Pfosten: Er schickt ihn Richtung Loch.`,
    layup: (pw) =>
      `Von hier gibt es keinen sicheren Weg. Spiel mit ${pw} Schlag an eine gute Stelle, weg vom Wasser, dann wird der nächste kurz.`,
    via: {
      log: "Diese Linie rollt am Baumstamm vorbei.",
      mill: "Schlag, wenn die Lücke aufgeht, damit die Flügel ihn nicht zurückschlagen.",
      slope: "Die Schräge schiebt den Ball, und diese Linie nutzt das.",
      sand: "So bleibt er aus dem Sand, der den Ball sofort stoppt.",
      dock: "Bleib auf dem Steg: Über den Rand heißt es platsch!",
      corner: "So kommt er um die Ecke.",
    },
    timing: "Achte aufs Timing: Warte, bis der Weg frei ist.",
    take: "Hops' Schlag nehmen",
  },
  hop: {
    start: [
      "Zurückziehen, loslassen, plopp!",
      "Beim Minigolf gewinnt, wer ruhig bleibt.",
      "Erst die Linie, dann die Stärke!",
    ],
    good: ["Toller Schlag!", "Oh, knapp!", "Schöne Linie!", "Sauber!"],
    close: ["Nur noch antippen!", "Fast drin!"],
    water: "Platsch! Zurück zur letzten Stelle, plus ein Schlag.",
    sand: "Sand bremst stark. Schlag da etwas kräftiger heraus.",
    lip: "Zu schnell: Er ist übers Loch gehüpft!",
    post: "Boing!",
    picked: "Das sind 10. Hops hebt den Ball auf: weiter zur nächsten Bahn!",
    ace: "ASS!",
    under: "Unter Par! Wunderbar!",
    par: "Par. Solide!",
    over: "Eingelocht. Nächste Bahn!",
    win: "Was für eine Runde!",
    lost: "Schöne Runde! Noch eine?",
  },
};

const pl: GolfStrings = {
  help: "Odciągnij palec gdziekolwiek, żeby wycelować i ustawić siłę, a potem puść. Wygrywa najmniej uderzeń.",
  helpRace:
    "Te same dziewięć dołków dla wszystkich. Wygrywa najmniej uderzeń; skończ, zanim minie czas.",
  hole: "Dołek",
  par: "Par",
  strokes: "Uderzenia",
  total: "Razem",
  putt: "Uderz",
  newCourse: "Nowy tor",
  party: "2–4 graczy",
  players: (n) => `Gracze: ${n}`,
  howMany: "Ilu graczy?",
  player: (n) => `Gracz ${n}`,
  passTo: (n) => `${n}, twoje uderzenie!`,
  even: "0",
  names: {
    ace: "Hole in one!",
    albatross: "Albatros!",
    eagle: "Eagle!",
    birdie: "Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Podwójny bogey",
    worse: "W dołku",
  },
  doneTitle: "Tor ukończony!",
  doneBody: (s, p) =>
    s < p
      ? `Poniżej pary o ${p - s}. Hops jest pod wrażeniem!`
      : s === p
        ? "Równo na parze. Ładnie zagrane!"
        : `Powyżej pary o ${s - p}. Z każdą rundą idzie ci lepiej!`,
  winner: (n) => `${n} wygrywa!`,
  tie: "Remis!",
  partyBody: "Tor wygrywa ten, kto ma najmniej uderzeń.",
  vsPar: "do pary",
  card: "Karta wyników",
  practice:
    "W tej rundzie pomogły ci uderzenia Hopsa z trybu Naucz mnie, więc to trening: nie liczy się do rekordu ani rankingu.",
  race: {
    intro: "Te same dziewięć dołków dla wszystkich. Wygrywa najmniej uderzeń.",
    holes: (d, o) => `${d}/${o} dołków`,
    finished: (s) => `Ukończone. Uderzenia: ${s}. Czekamy na resztę…`,
    wait: "Czekamy, aż reszta skończy…",
    youWin: (y, t) => `Wygrywasz! Uderzenia: ${y} do ${t}.`,
    theyWin: (n, t, y) => `${n} wygrywa. Uderzenia: ${t} do twoich ${y}.`,
    draw: (n) => `Remis! Uderzenia u każdego: ${n}.`,
  },
  teach: {
    power: { soft: "lekkie", medium: "średnie", firm: "mocne", full: "pełne" },
    side: { left: "lewej", right: "prawej", top: "górnej", bottom: "dolnej" },
    direct: (pw) => `Zagraj ${pw} uderzenie prosto w dołek.`,
    bank: (side, pw) =>
      `Zagraj ${pw} uderzenie od ${side} bandy, żeby piłka wróciła w stronę dołka.`,
    post: (pw) =>
      `Zagraj ${pw} uderzenie w odbijak: odbije piłkę w stronę dołka.`,
    layup: (pw) =>
      `Stąd nie ma bezpiecznej drogi. Zagraj ${pw} uderzenie w dobre miejsce, z dala od wody, żeby następne było krótkie.`,
    via: {
      log: "Ta linia omija pień.",
      mill: "Uderz, gdy otworzy się przejście, żeby skrzydła nie odbiły piłki.",
      slope: "Pochyłość popycha piłkę, a ta linia to wykorzystuje.",
      sand: "Piłka omija piasek, który zatrzymuje ją w miejscu.",
      dock: "Trzymaj piłkę na pomoście: zejście z krawędzi to plusk.",
      corner: "Dzięki temu piłka pokona zakręt.",
    },
    timing: "Uważaj na timing: poczekaj, aż droga będzie wolna.",
    take: "Uderz jak Hops",
  },
  hop: {
    start: [
      "Odciągnij, puść, plum!",
      "W minigolfie wygrywa spokój.",
      "Znajdź linię, potem siłę!",
    ],
    good: ["Świetne uderzenie!", "Ooo, blisko!", "Dobra linia!", "Gładko!"],
    close: ["Tylko dobić!", "Już prawie!"],
    water: "Plusk! Wracasz na poprzednie miejsce, plus jedno uderzenie.",
    sand: "Piasek szybko zatrzymuje piłkę. Uderz stamtąd trochę mocniej.",
    lip: "Za szybko: piłka przeskoczyła dołek!",
    post: "Boing!",
    picked: "To już 10. Hops podnosi piłkę: czas na następny dołek!",
    ace: "HOLE IN ONE!",
    under: "Poniżej pary! Pięknie!",
    par: "Par. Solidnie!",
    over: "W dołku. Następny!",
    win: "Co za runda!",
    lost: "Fajna runda! Jeszcze jedna?",
  },
};

const it: GolfStrings = {
  help: "Trascina all’indietro da dove vuoi per mirare e dare potenza, poi lascia. Vince chi fa meno colpi.",
  helpRace:
    "Le stesse nove buche per tutti. Vince chi fa meno colpi; finisci prima che scada il tempo.",
  hole: "Buca",
  par: "Par",
  strokes: "Colpi",
  total: "Totale",
  putt: "Tira",
  newCourse: "Nuovo percorso",
  party: "2–4 giocatori",
  players: (n) => `${n} giocatori`,
  howMany: "Quanti giocatori?",
  player: (n) => `Giocatore ${n}`,
  passTo: (n) => `${n}, tocca a te!`,
  even: "P",
  names: {
    ace: "Buca in uno!",
    albatross: "Albatross!",
    eagle: "Eagle!",
    birdie: "Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Doppio bogey",
    worse: "In buca",
  },
  doneTitle: "Percorso completato!",
  doneBody: (s, p) =>
    s < p
      ? `${p - s} sotto il par. Hops è colpito!`
      : s === p
        ? "Proprio sul par. Ben giocato!"
        : `${s - p} sopra il par. Ogni partita va meglio!`,
  winner: (n) => `Vince ${n}!`,
  tie: "Pareggio!",
  partyBody: "Vince il percorso chi fa meno colpi.",
  vsPar: "rispetto al par",
  card: "Scheda punteggi",
  practice:
    "In questa partita ti hanno aiutato i tiri di «Insegnami» di Hops, quindi è un allenamento: non conta per il tuo record né per la classifica.",
  race: {
    intro: "Le stesse nove buche per tutti. Vince chi fa meno colpi.",
    holes: (d, o) => `${d}/${o} buche`,
    finished: (s) => `Finito in ${s} colpi. Aspetto gli altri…`,
    wait: "Aspetto che gli altri finiscano…",
    youWin: (y, t) => `Hai vinto: ${y} colpi contro ${t}!`,
    theyWin: (n, t, y) => `Vince ${n}: ${t} colpi contro i tuoi ${y}.`,
    draw: (n) => `Arrivo in parità: ${n} colpi a testa!`,
  },
  teach: {
    power: { soft: "leggero", medium: "medio", firm: "deciso", full: "a tutta potenza" },
    side: { left: "sinistro", right: "destro", top: "superiore", bottom: "inferiore" },
    direct: (pw) => `Mira dritto alla buca con un tiro ${pw}.`,
    bank: (side, pw) =>
      `Rimbalza sul bordo ${side} con un tiro ${pw}, così la palla torna verso la buca.`,
    post: (pw) =>
      `Fai rimbalzare la palla sul paracolpi con un tiro ${pw}: la spinge verso la buca.`,
    layup: (pw) =>
      `Da qui non c’è un modo sicuro per entrare. Gioca un tiro ${pw} verso un punto buono, lontano dall’acqua, così il prossimo sarà corto.`,
    via: {
      log: "Questa linea passa oltre il tronco.",
      mill: "Tira quando si apre il varco, così le pale non respingono la palla.",
      slope: "La pendenza spinge la palla, e questa linea ne approfitta.",
      sand: "Evita la sabbia, che ferma la palla di colpo.",
      dock: "Resta sul pontile: oltre il bordo c’è un bel tuffo.",
      corner: "Così gira l’angolo.",
    },
    timing: "Attenzione al tempismo: aspetta che la strada sia libera.",
    take: "Usa il tiro di Hops",
  },
  hop: {
    start: [
      "Trascina indietro, lascia, plop!",
      "Al minigolf vince chi va piano e con calma.",
      "Trova la linea, poi la potenza!",
    ],
    good: ["Gran tiro!", "Uh, vicino!", "Bella linea!", "Liscio!"],
    close: ["Basta un tocco!", "Quasi!"],
    water: "Splash! Torni dov’eri, con un colpo in più.",
    sand: "La sabbia frena subito. Da lì tira un po’ più forte.",
    lip: "Troppo forte: è saltata sopra la buca!",
    post: "Boing!",
    picked: "Sono 10. Hops prende la palla: avanti con la prossima buca!",
    ace: "BUCA IN UNO!",
    under: "Sotto il par! Splendido!",
    par: "Par. Solido!",
    over: "In buca. Avanti con la prossima!",
    win: "Che partita!",
    lost: "Bella partita! Un’altra?",
  },
};

const ko: GolfStrings = {
  help: "아무 곳에서나 뒤로 끌어서 방향과 힘을 정하고 손을 떼세요. 타수가 가장 적은 사람이 이겨요.",
  helpRace:
    "모두 같은 9홀을 쳐요. 타수가 가장 적은 사람이 이겨요. 시간이 끝나기 전에 마치세요.",
  hole: "홀",
  par: "파",
  strokes: "타수",
  total: "합계",
  putt: "퍼트",
  newCourse: "새 코스",
  party: "2–4명",
  players: (n) => `${n}명`,
  howMany: "몇 명이 하나요?",
  player: (n) => `플레이어 ${n}`,
  passTo: (n) => `${n}, 퍼트할 차례예요!`,
  even: "E",
  names: {
    ace: "홀인원!",
    albatross: "알바트로스!",
    eagle: "이글!",
    birdie: "버디!",
    par: "파",
    bogey: "보기",
    double: "더블 보기",
    worse: "홀인",
  },
  doneTitle: "코스 완주!",
  doneBody: (s, p) =>
    s < p
      ? `${p - s}언더파. 홉스도 감탄했어요!`
      : s === p
        ? "딱 파예요. 잘 쳤어요!"
        : `${s - p}오버파. 칠 때마다 더 좋아질 거예요!`,
  winner: (n) => `${n} 승리!`,
  tie: "무승부예요!",
  partyBody: "타수가 가장 적은 사람이 코스에서 이겨요.",
  vsPar: "파 대비",
  card: "스코어카드",
  practice:
    "이번 라운드는 홉스의 알려 줘 퍼트를 써서 연습으로 쳐요. 최고 기록과 순위표에는 올라가지 않아요.",
  race: {
    intro: "모두 같은 9홀을 쳐요. 타수가 가장 적은 사람이 이겨요.",
    holes: (d, o) => `${d}/${o}홀`,
    finished: (s) => `${s}타로 마쳤어요. 다른 사람을 기다리는 중…`,
    wait: "다른 사람이 끝내기를 기다리는 중…",
    youWin: (y, t) => `승리: ${y}타 대 ${t}타!`,
    theyWin: (n, t, y) => `${n} 승리: ${t}타 대 내 ${y}타.`,
    draw: (n) => `동점: 둘 다 ${n}타!`,
  },
  teach: {
    power: { soft: "약한", medium: "중간 세기의", firm: "강한", full: "최대 힘의" },
    side: { left: "왼쪽", right: "오른쪽", top: "위쪽", bottom: "아래쪽" },
    direct: (pw) => `${pw} 퍼트로 홀컵을 똑바로 노리세요.`,
    bank: (side, pw) =>
      `${pw} 퍼트로 ${side} 벽에 맞혀서 홀컵 쪽으로 굴러가게 하세요.`,
    post: (pw) =>
      `${pw} 퍼트로 범퍼에 맞히세요. 공이 홀컵 쪽으로 튕겨 나가요.`,
    layup: (pw) =>
      `여기서는 안전하게 넣을 길이 없어요. ${pw} 퍼트로 물에서 먼 좋은 자리에 보내서 다음 퍼트를 짧게 만드세요.`,
    via: {
      log: "그 길이면 통나무를 지나가요.",
      mill: "틈이 열릴 때 치면 날개에 튕겨 나오지 않아요.",
      slope: "경사가 공을 밀어 주는데, 이 길은 그걸 이용해요.",
      sand: "공을 바로 멈추게 하는 모래를 피해 가요.",
      dock: "부두 위에서 벗어나지 마세요. 가장자리를 넘으면 풍덩이에요.",
      corner: "그러면 모퉁이를 돌아가요.",
    },
    timing: "타이밍을 보세요. 길이 열릴 때까지 기다려요.",
    take: "홉스의 퍼트로 치기",
  },
  hop: {
    start: [
      "뒤로 끌고, 놓고, 쏙!",
      "미니 골프는 살살 치는 게 이기는 거야.",
      "길을 먼저 찾고, 그다음 힘!",
    ],
    good: ["멋진 퍼트!", "오, 아깝다!", "좋은 라인!", "부드러워!"],
    close: ["톡 치면 들어가!", "거의 다 왔어!"],
    water: "풍덩! 마지막 자리로 돌아가고 1타 추가야.",
    sand: "모래에선 공이 금방 멈춰. 거기서는 조금 더 세게 쳐.",
    lip: "너무 빨랐어. 홀컵을 넘어가 버렸네!",
    post: "띠용!",
    picked: "10타야. 홉스가 공을 집어 들게. 다음 홀로 가자!",
    ace: "홀인원!",
    under: "언더파! 최고야!",
    par: "파. 탄탄해!",
    over: "들어갔다. 다음 홀!",
    win: "대단한 라운드였어!",
    lost: "좋은 라운드였어! 한 판 더?",
  },
};

const ja: GolfStrings = {
  help: "画面のどこからでも後ろにドラッグして狙いと強さを決め、離して打ちます。打数が少ない人の勝ちです。",
  helpRace:
    "全員同じ9ホールです。打数が少ない人の勝ち。時間切れまでにゴールしましょう。",
  hole: "ホール",
  par: "パー",
  strokes: "打数",
  total: "合計",
  putt: "打つ",
  newCourse: "新しいコース",
  party: "2〜4人",
  players: (n) => `${n}人`,
  howMany: "何人で遊ぶ？",
  player: (n) => `プレイヤー${n}`,
  passTo: (n) => `${n}の番です！`,
  even: "±0",
  names: {
    ace: "ホールインワン！",
    albatross: "アルバトロス！",
    eagle: "イーグル！",
    birdie: "バーディー！",
    par: "パー",
    bogey: "ボギー",
    double: "ダブルボギー",
    worse: "カップイン",
  },
  doneTitle: "コース完走！",
  doneBody: (s, p) =>
    s < p
      ? `パーより${p - s}アンダー。Hopsも感心しています！`
      : s === p
        ? "ちょうどパーです。ナイスプレー！"
        : `パーより${s - p}オーバー。回を重ねるごとに上達します！`,
  winner: (n) => `${n}の勝ち！`,
  tie: "引き分けです！",
  partyBody: "打数がいちばん少ない人がコースの勝者です。",
  vsPar: "パー比",
  card: "スコアカード",
  practice:
    "Hopsの「教えて」パットを使ったラウンドなので練習扱いです。ベストスコアとランキングには記録されません。",
  race: {
    intro: "全員同じ9ホールです。打数が少ない人の勝ち。",
    holes: (d, o) => `${d}/${o}ホール`,
    finished: (s) => `${s}打でゴール。ほかの人を待っています…`,
    wait: "ほかの人のゴールを待っています…",
    youWin: (y, t) => `あなたの勝ち！ ${y}打対${t}打`,
    theyWin: (n, t, y) => `${n}の勝ち：${t}打対あなたの${y}打。`,
    draw: (n) => `同点！ どちらも${n}打です！`,
  },
  teach: {
    power: { soft: "弱めの", medium: "中くらいの", firm: "強めの", full: "フルパワーの" },
    side: { left: "左", right: "右", top: "上", bottom: "下" },
    direct: (pw) => `${pw}パットでカップをまっすぐ狙いましょう。`,
    bank: (side, pw) =>
      `${pw}パットで${side}の壁に当てると、カップのほうへ跳ね返ります。`,
    post: (pw) =>
      `${pw}パットでバンパーに当てると、ボールがカップのほうへはじかれます。`,
    layup: (pw) =>
      `ここから安全に入れる道はありません。${pw}パットで水を避けた良い位置へ運び、次を短くしましょう。`,
    via: {
      log: "このラインなら丸太の横を抜けられます。",
      mill: "風車の羽根に弾かれないよう、すき間が開いたときに打ちましょう。",
      slope: "傾斜でボールが流されます。このラインはそれを利用しています。",
      sand: "ボールがぴたっと止まる砂場を避けられます。",
      dock: "桟橋の上に残しましょう。端から落ちるとポチャンです。",
      corner: "これでコーナーを回り込めます。",
    },
    timing: "タイミングに注意：道が開くのを待ちましょう。",
    take: "Hopsのパットで打つ",
  },
  hop: {
    start: [
      "後ろに引いて、離して、ポチャン！",
      "ミニゴルフはやさしく打つのがコツ！",
      "まずラインを見て、次に強さ！",
    ],
    good: ["ナイスパット！", "おっ、おしい！", "いいライン！", "なめらか！"],
    close: ["もうひと押し！", "あとちょっと！"],
    water: "ポチャン！ 前の位置に戻って1打加算です。",
    sand: "砂はすぐ止まります。ここは少し強めに打ちましょう。",
    lip: "強すぎ！ カップを飛び越えました！",
    post: "ボヨン！",
    picked: "10打です。Hopsがボールを拾いました。次のホールへ！",
    ace: "ホールインワン！",
    under: "アンダーパー！ すてき！",
    par: "パー。安定してます！",
    over: "カップイン。次のホールへ！",
    win: "最高のラウンド！",
    lost: "いいラウンドでした！ もう1回？",
  },
};

const nl: GolfStrings = {
  help: "Trek ergens terug om te richten en de kracht in te stellen, en laat los. Minste slagen wint.",
  helpRace:
    "Dezelfde negen banen voor iedereen. Minste slagen wint; maak af voordat de tijd om is.",
  hole: "Baan",
  par: "Par",
  strokes: "Slagen",
  total: "Totaal",
  putt: "Putt",
  newCourse: "Nieuw parcours",
  party: "2–4 spelers",
  players: (n) => `${n} ${n === 1 ? "speler" : "spelers"}`,
  howMany: "Met hoeveel spelers?",
  player: (n) => `Speler ${n}`,
  passTo: (n) => `${n}, jouw putt!`,
  even: "E",
  names: {
    ace: "Hole-in-one!",
    albatross: "Albatros!",
    eagle: "Eagle!",
    birdie: "Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Dubbele bogey",
    worse: "Binnen",
  },
  doneTitle: "Parcours voltooid!",
  doneBody: (s, p) =>
    s < p
      ? `${p - s} onder par. Hops is onder de indruk!`
      : s === p
        ? "Precies op par. Mooi gespeeld!"
        : `${s - p} boven par. Elke ronde wordt beter!`,
  winner: (n) => `${n} wint!`,
  tie: "Gelijkspel!",
  partyBody: "Wie de minste slagen heeft, wint het parcours.",
  vsPar: "t.o.v. par",
  card: "Scorekaart",
  practice:
    "Hops’ “Leer het me”-putts hielpen deze ronde, dus het is oefenen: het telt niet mee voor je record en de ranglijst.",
  race: {
    intro: "Dezelfde negen banen voor iedereen. Minste slagen wint.",
    holes: (d, o) => `${d}/${o} banen`,
    finished: (s) => `Klaar in ${s} slagen. Wachten op de anderen…`,
    wait: "Wachten tot de anderen klaar zijn…",
    youWin: (y, t) => `Je wint: ${y} slagen tegen ${t}!`,
    theyWin: (n, t, y) => `${n} wint: ${t} slagen tegen jouw ${y}.`,
    draw: (n) => `Gelijk op: allebei ${n} slagen!`,
  },
  teach: {
    power: { soft: "een zachte", medium: "een gemiddelde", firm: "een stevige", full: "een volle" },
    side: { left: "linker", right: "rechter", top: "boven", bottom: "onder" },
    direct: (pw) => `Richt recht op het gat met ${pw} putt.`,
    bank: (side, pw) =>
      `Speel hem via de ${side}rand met ${pw} putt, zodat de bal terugrolt naar het gat.`,
    post: (pw) =>
      `Kaats hem tegen de bumper met ${pw} putt: die schopt de bal richting het gat.`,
    layup: (pw) =>
      `Vanaf hier is er geen veilige weg naar binnen. Speel ${pw} putt naar een goede plek, uit de buurt van het water, zodat de volgende kort is.`,
    via: {
      log: "Die lijn rolt langs de boomstam.",
      mill: "Putt zodra de opening vrij is, zodat de wieken de bal niet terugslaan.",
      slope: "De helling duwt de bal en deze lijn maakt daar gebruik van.",
      sand: "Zo blijft hij uit het zand, dat een bal meteen stopt.",
      dock: "Hou hem op de steiger: over de rand is een plons.",
      corner: "Zo komt hij om de hoek.",
    },
    timing: "Let op de timing: wacht tot de weg vrij is.",
    take: "Neem de putt van Hops",
  },
  hop: {
    start: [
      "Trek terug, laat los, plop!",
      "Rustig aan wint bij minigolf.",
      "Zoek eerst de lijn, dan de kracht!",
    ],
    good: ["Mooie putt!", "Ooh, bijna!", "Mooie lijn!", "Soepel!"],
    close: ["Tikje erin!", "Bijna daar!"],
    water: "Plons! Terug naar je vorige plek, plus één slag.",
    sand: "Zand remt de bal snel af. Sla er wat steviger uit.",
    lip: "Te snel: hij hupte over het gat!",
    post: "Boing!",
    picked: "Dat is 10. Hops pakt de bal op: door naar de volgende baan!",
    ace: "HOLE-IN-ONE!",
    under: "Onder par! Mooi!",
    par: "Par. Sterk!",
    over: "In het gat. Volgende baan!",
    win: "Wat een ronde!",
    lost: "Goede ronde! Nog een?",
  },
};

const sv: GolfStrings = {
  help: "Dra bakåt var som helst för att sikta och ställa in kraften, och släpp sedan. Minst antal slag vinner.",
  helpRace:
    "Samma nio hål för alla. Minst antal slag vinner; gå i mål innan tiden går ut.",
  hole: "Hål",
  par: "Par",
  strokes: "Slag",
  total: "Totalt",
  putt: "Putt",
  newCourse: "Ny bana",
  party: "2–4 spelare",
  players: (n) => `${n} spelare`,
  howMany: "Hur många spelare?",
  player: (n) => `Spelare ${n}`,
  passTo: (n) => `${n}, din tur!`,
  even: "±0",
  names: {
    ace: "Hole in one!",
    albatross: "Albatross!",
    eagle: "Eagle!",
    birdie: "Birdie!",
    par: "Par",
    bogey: "Bogey",
    double: "Dubbelbogey",
    worse: "I hålet",
  },
  doneTitle: "Banan är klar!",
  doneBody: (s, p) =>
    s < p
      ? `${p - s} under par. Hops är imponerad!`
      : s === p
        ? "Precis på par. Snyggt spelat!"
        : `${s - p} över par. Varje runda blir bättre!`,
  winner: (n) => `${n} vinner!`,
  tie: "Det blev oavgjort!",
  partyBody: "Minst antal slag vinner banan.",
  vsPar: "mot par",
  card: "Poängkort",
  practice:
    "Hops putt med ”Lär mig” hjälpte till i den här rundan, så den räknas som övning: den hamnar inte i ditt rekord eller på topplistan.",
  race: {
    intro: "Samma nio hål för alla. Minst antal slag vinner.",
    holes: (d, o) => `${d}/${o} hål`,
    finished: (s) => `Klar på ${s} slag. Väntar på de andra…`,
    wait: "Väntar på att de andra ska bli klara…",
    youWin: (y, t) => `Du vann: ${y} slag mot ${t}!`,
    theyWin: (n, t, y) => `${n} vinner: ${t} slag mot dina ${y}.`,
    draw: (n) => `Lika: ${n} slag var!`,
  },
  teach: {
    power: { soft: "en mjuk", medium: "en medelstark", firm: "en stadig", full: "en kraftfull" },
    side: { left: "vänstra", right: "högra", top: "övre", bottom: "nedre" },
    direct: (pw) => `Sikta rakt mot hålet med ${pw} putt.`,
    bank: (side, pw) =>
      `Studsa den mot den ${side} kanten med ${pw} putt, så rullar bollen tillbaka mot hålet.`,
    post: (pw) =>
      `Studsa den mot stötfångaren med ${pw} putt: den skickar iväg bollen mot hålet.`,
    layup: (pw) =>
      `Ingen säker väg in härifrån. Slå ${pw} putt till ett bra läge, bort från vattnet, så blir nästa kort.`,
    via: {
      log: "Den linjen rullar förbi stocken.",
      mill: "Putta när det öppnar sig, så att vingarna inte slår tillbaka bollen.",
      slope: "Sluttningen knuffar bollen, och den här linjen utnyttjar det.",
      sand: "Den håller sig borta från sanden, som stoppar bollen helt.",
      dock: "Håll den på bryggan: över kanten blir det ett plask.",
      corner: "Då tar den sig runt hörnet.",
    },
    timing: "Tänk på timingen: vänta tills vägen är fri.",
    take: "Använd Hops putt",
  },
  hop: {
    start: [
      "Dra bakåt, släpp, plopp!",
      "Lugnt och fint vinner i minigolf.",
      "Hitta linjen, sedan kraften!",
    ],
    good: ["Grym putt!", "Oj, nära!", "Snygg linje!", "Mjukt!"],
    close: ["Dags att knacka in den!", "Nästan där!"],
    water: "Plask! Tillbaka till din förra plats, plus ett slag.",
    sand: "Sand bromsar bollen snabbt. Slå lite hårdare därifrån.",
    lip: "För hårt: den hoppade över hålet!",
    post: "Boing!",
    picked: "Det blev 10. Hops plockar upp bollen: vidare till nästa hål!",
    ace: "HOLE IN ONE!",
    under: "Under par! Härligt!",
    par: "Par. Stabilt!",
    over: "I hålet. Nästa hål!",
    win: "Vilken runda!",
    lost: "Bra runda! En till?",
  },
};

export const golfStrings: Record<Locale, GolfStrings> = {
  en,
  es,
  pt,
  tr,
  fr,
  de,
  pl,
  it, nl, sv, ja, ko,
};

/** Hops' whole explanation for a lesson. */
export function lessonText(t: GolfStrings, l: Lesson): string {
  const pw = t.teach.power[l.power];
  const first =
    l.kind === "direct"
      ? t.teach.direct(pw)
      : l.kind === "bank"
        ? t.teach.bank(t.teach.side[l.side ?? "left"], pw)
        : l.kind === "post"
          ? t.teach.post(pw)
          : t.teach.layup(pw);
  const second = l.timing ? t.teach.timing : l.via ? t.teach.via[l.via] : "";
  return second ? `${first} ${second}` : first;
}

/** Strokes against par: "E", "+3", "−2". */
export const vsParText = (t: GolfStrings, d: number) =>
  d === 0 ? t.even : d > 0 ? `+${d}` : `−${-d}`;
