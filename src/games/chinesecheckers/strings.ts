import type { Locale } from "@/lib/i18n";

export type CCStrings = {
  help: string;
  friends: string;
  setupTitle: string;
  setupBots: string;
  setupFriends: string;
  players: (n: number) => string;
  start: string;
  /** By character: you, Hops the turtle, Pip the duck, Shelly the snail, Finn the fish, Lily the dragonfly. */
  names: [string, string, string, string, string, string];
  player: (n: number) => string;
  turnOf: (name: string) => string;
  passTo: (name: string) => string;
  thinking: (name: string) => string;
  pick: string;
  pickHole: string;
  cantMove: string;
  youChain: (n: number) => string;
  chain: (name: string, n: number) => string;
  youAlmost: string;
  almost: (name: string) => string;
  passes: (name: string) => string;
  resume: string;
  wins: (name: string) => string;
  limit: (name: string) => string;
  fast: string;
  changePlayers: string;
  jumps: string;
  longest: string;
  moves: string;
  home: string;
  board: string;
  marble: (name: string) => string;
  hole: string;
  target: string;
  onlineStart: string;
  onlineHopTakes: (name: string) => string;
  teach: {
    win: string;
    enter: string;
    chain: (n: number, rows: number) => string;
    jump: (rows: number) => string;
    deeper: string;
    straggler: (rows: number) => string;
    ladder: string;
    step: (rows: number) => string;
    sideways: string;
    only: string;
  };
};

const en: CCStrings = {
  help: "Move one marble a turn: a step to a free hole next to it, or hop over a marble into the free hole behind, as many hops in a row as you can. Nothing is captured. Fill the opposite triangle first to win.",
  friends: "Friends",
  setupTitle: "Who's playing?",
  setupBots: "You against Hops and his pond friends.",
  setupFriends: "Pass the phone: everyone plays on this screen.",
  players: (n) => `${n} players`,
  start: "Start",
  names: ["You", "Hops", "Pip", "Shelly", "Finn", "Lily"],
  player: (n) => `Player ${n}`,
  turnOf: (n) => `${n}'s turn`,
  passTo: (n) => `${n}: your turn!`,
  thinking: (n) => `${n} is thinking…`,
  pick: "Your turn: tap a marble, then a hole.",
  pickHole: "Now tap a glowing hole.",
  cantMove: "That marble can't move right now.",
  youChain: (n) => `Wow, ${n} hops in one go!`,
  chain: (name, n) => `${name} hopped ${n} times in a row!`,
  youAlmost: "One more marble and you win!",
  almost: (name) => `Careful: ${name} is one marble from winning!`,
  passes: (name) => `${name} can't move and passes.`,
  resume: "Welcome back! Your game is right where you left it.",
  wins: (name) => `${name} wins!`,
  limit: (name) => `That's the move limit: ${name} got furthest.`,
  fast: "Fast",
  changePlayers: "Players",
  jumps: "Jumps",
  longest: "Longest chain",
  moves: "Moves",
  home: "Home",
  board: "Chinese Checkers board",
  marble: (n) => `${n}: marble`,
  hole: "Empty hole",
  target: "your target",
  onlineStart: "Your marbles start at the bottom. Race them to the top triangle!",
  onlineHopTakes: (n) => `${n} left, so I'll play their marbles!`,
  teach: {
    win: "This move fills your target triangle: you win!",
    enter: "Hop this marble into your target triangle. Once it's in, it stays in.",
    chain: (n, r) => `This chain of ${n} jumps moves you ${r} ${r === 1 ? "row" : "rows"} closer.`,
    jump: (r) => `Jump over a marble: ${r} ${r === 1 ? "row" : "rows"} closer in one move.`,
    deeper: "Slide deeper into your triangle to make room for the marbles still coming.",
    straggler: (r) => `Bring up your last marble (${r} ${r === 1 ? "row" : "rows"}) so it doesn't get left behind.`,
    ladder: "This sets up a ladder: next turn you can hop much further.",
    step: (r) => `No good jumps right now, so step ${r === 1 ? "one row" : `${r} rows`} forward.`,
    sideways: "Step sideways to open a path for your next jump.",
    only: "This is the only move you have.",
  },
};

const es: CCStrings = {
  help: "Mueve una canica por turno: un paso a un hueco libre de al lado, o salta sobre una canica al hueco libre de detrás, tantos saltos seguidos como puedas. No se come nada. Gana quien llene primero el triángulo de enfrente.",
  friends: "Amigos",
  setupTitle: "¿Quién juega?",
  setupBots: "Tú contra Hops y sus amigos de la charca.",
  setupFriends: "Pasen el móvil: todos juegan en esta pantalla.",
  players: (n) => `${n} jugadores`,
  start: "Empezar",
  names: ["Tú", "Hops", "Pip", "Shelly", "Finn", "Lily"],
  player: (n) => `Jugador ${n}`,
  turnOf: (n) => `Turno de ${n}`,
  passTo: (n) => `${n}: ¡te toca!`,
  thinking: (n) => `${n} está pensando…`,
  pick: "Te toca: toca una canica y luego un hueco.",
  pickHole: "Ahora toca un hueco que brille.",
  cantMove: "Esa canica no se puede mover ahora.",
  youChain: (n) => `¡Uau, ${n} saltos de una vez!`,
  chain: (name, n) => `¡${name} saltó ${n} veces seguidas!`,
  youAlmost: "¡Una canica más y ganas!",
  almost: (name) => `¡Ojo: a ${name} le falta una canica para ganar!`,
  passes: (name) => `${name} no puede mover y pasa.`,
  resume: "¡Bienvenido de nuevo! Tu partida está donde la dejaste.",
  wins: (name) => `¡Gana ${name}!`,
  limit: (name) => `Se acabaron los movimientos: ${name} llegó más lejos.`,
  fast: "Rápido",
  changePlayers: "Jugadores",
  jumps: "Saltos",
  longest: "Cadena más larga",
  moves: "Movimientos",
  home: "En meta",
  board: "Tablero de damas chinas",
  marble: (n) => `${n}: canica`,
  hole: "Hueco vacío",
  target: "tu meta",
  onlineStart: "Tus canicas salen de abajo. ¡Llévalas al triángulo de arriba!",
  onlineHopTakes: (n) => `${n} se fue, ¡así que juego yo sus canicas!`,
  teach: {
    win: "Este movimiento llena tu triángulo de meta: ¡ganas!",
    enter: "Mete esta canica en tu triángulo de meta. Una vez dentro, ya no sale.",
    chain: (n, r) => `Esta cadena de ${n} saltos te acerca ${r} ${r === 1 ? "fila" : "filas"}.`,
    jump: (r) => `Salta sobre una canica: ${r} ${r === 1 ? "fila" : "filas"} más cerca en un movimiento.`,
    deeper: "Mete esta canica más al fondo del triángulo para dejar sitio a las que vienen.",
    straggler: (r) => `Adelanta tu última canica (${r} ${r === 1 ? "fila" : "filas"}) para que no se quede atrás.`,
    ladder: "Esto prepara una escalera: en tu próximo turno podrás saltar mucho más lejos.",
    step: (r) => `Ahora no hay buenos saltos, así que avanza ${r === 1 ? "una fila" : `${r} filas`}.`,
    sideways: "Muévete de lado para abrir camino a tu próximo salto.",
    only: "Es el único movimiento que tienes.",
  },
};

const pt: CCStrings = {
  help: "Mova uma bolinha por vez: um passo para um buraco livre ao lado, ou pule por cima de uma bolinha para o buraco livre atrás dela, quantos pulos seguidos conseguir. Nada é capturado. Vence quem encher primeiro o triângulo oposto.",
  friends: "Amigos",
  setupTitle: "Quem vai jogar?",
  setupBots: "Você contra o Hops e os amigos da lagoa.",
  setupFriends: "Passem o celular: todos jogam nesta tela.",
  players: (n) => `${n} jogadores`,
  start: "Começar",
  names: ["Você", "Hops", "Pip", "Shelly", "Finn", "Lily"],
  player: (n) => `Jogador ${n}`,
  turnOf: (n) => `Vez de ${n}`,
  passTo: (n) => `${n}: sua vez!`,
  thinking: (n) => `${n} está pensando…`,
  pick: "Sua vez: toque numa bolinha e depois num buraco.",
  pickHole: "Agora toque num buraco que brilha.",
  cantMove: "Essa bolinha não pode se mover agora.",
  youChain: (n) => `Uau, ${n} pulos de uma vez!`,
  chain: (name, n) => `${name} pulou ${n} vezes seguidas!`,
  youAlmost: "Mais uma bolinha e você vence!",
  almost: (name) => `Cuidado: falta uma bolinha para ${name} vencer!`,
  passes: (name) => `${name} não pode se mover e passa a vez.`,
  resume: "Que bom te ver! Sua partida está onde você parou.",
  wins: (name) => `${name} venceu!`,
  limit: (name) => `Limite de jogadas: ${name} chegou mais longe.`,
  fast: "Rápido",
  changePlayers: "Jogadores",
  jumps: "Pulos",
  longest: "Maior sequência",
  moves: "Jogadas",
  home: "Chegada",
  board: "Tabuleiro de damas chinesas",
  marble: (n) => `${n}: bolinha`,
  hole: "Buraco vazio",
  target: "seu destino",
  onlineStart: "Suas bolinhas começam embaixo. Leve-as até o triângulo de cima!",
  onlineHopTakes: (n) => `${n} saiu, então eu jogo com as bolinhas!`,
  teach: {
    win: "Esta jogada enche seu triângulo de chegada: você vence!",
    enter: "Coloque esta bolinha no seu triângulo de chegada. Lá dentro, ela não sai mais.",
    chain: (n, r) => `Esta sequência de ${n} pulos te leva ${r} ${r === 1 ? "fileira" : "fileiras"} mais perto.`,
    jump: (r) => `Pule por cima de uma bolinha: ${r} ${r === 1 ? "fileira" : "fileiras"} mais perto numa jogada.`,
    deeper: "Leve esta bolinha mais para o fundo do triângulo e abra espaço para as que estão chegando.",
    straggler: (r) => `Avance sua última bolinha (${r} ${r === 1 ? "fileira" : "fileiras"}) para ela não ficar para trás.`,
    ladder: "Isso monta uma escada: na próxima vez você pula muito mais longe.",
    step: (r) => `Não há bons pulos agora, então avance ${r === 1 ? "uma fileira" : `${r} fileiras`}.`,
    sideways: "Vá para o lado para abrir caminho para o próximo pulo.",
    only: "Esta é a única jogada possível.",
  },
};

const tr: CCStrings = {
  help: "Her turda bir bilye oynat: yanındaki boş deliğe bir adım, ya da bir bilyenin üstünden arkasındaki boş deliğe atla; arka arkaya istediğin kadar atlayabilirsin. Taş alınmaz. Karşıdaki üçgeni ilk dolduran kazanır.",
  friends: "Arkadaşlar",
  setupTitle: "Kimler oynuyor?",
  setupBots: "Sen, Hops ve göldeki arkadaşlarına karşı.",
  setupFriends: "Telefonu sırayla verin: herkes bu ekranda oynar.",
  players: (n) => `${n} oyuncu`,
  start: "Başla",
  names: ["Sen", "Hops", "Pip", "Shelly", "Finn", "Lily"],
  player: (n) => `${n}. oyuncu`,
  turnOf: (n) => `Sıra: ${n}`,
  passTo: (n) => `${n}: sıra sende!`,
  thinking: (n) => `${n} düşünüyor…`,
  pick: "Sıra sende: bir bilyeye, sonra bir deliğe dokun.",
  pickHole: "Şimdi parlayan bir deliğe dokun.",
  cantMove: "Bu bilye şu an hareket edemez.",
  youChain: (n) => `Vay, tek hamlede ${n} atlayış!`,
  chain: (name, n) => `${name} arka arkaya ${n} kez atladı!`,
  youAlmost: "Bir bilye daha ve kazanıyorsun!",
  almost: (name) => `Dikkat: ${name} kazanmaya bir bilye uzakta!`,
  passes: (name) => `${name} hamle yapamıyor, pas geçiyor.`,
  resume: "Tekrar hoş geldin! Oyunun kaldığın yerde.",
  wins: (name) => `${name} kazandı!`,
  limit: (name) => `Hamle sınırı doldu: en ileri giden ${name}.`,
  fast: "Hızlı",
  changePlayers: "Oyuncular",
  jumps: "Atlayış",
  longest: "En uzun zincir",
  moves: "Hamle",
  home: "Hedefte",
  board: "Çin daması tahtası",
  marble: (n) => `${n}: bilye`,
  hole: "Boş delik",
  target: "hedefin",
  onlineStart: "Bilyelerin aşağıdan başlıyor. Onları yukarıdaki üçgene götür!",
  onlineHopTakes: (n) => `${n} ayrıldı, bilyelerini ben oynayacağım!`,
  teach: {
    win: "Bu hamle hedef üçgenini dolduruyor: kazandın!",
    enter: "Bu bilyeyi hedef üçgenine sok. İçeri girince artık çıkmaz.",
    chain: (n, r) => `Bu ${n} atlayışlık zincir seni ${r} sıra yaklaştırır.`,
    jump: (r) => `Bir bilyenin üstünden atla: tek hamlede ${r} sıra daha yakın.`,
    deeper: "Gelen bilyelere yer açmak için üçgenin daha derinine ilerle.",
    straggler: (r) => `En arkadaki bilyeni öne getir (${r} sıra), geride kalmasın.`,
    ladder: "Bu bir merdiven kurar: sonraki turda çok daha uzağa atlarsın.",
    step: (r) => `Şu an iyi bir atlayış yok, o yüzden ${r} sıra ilerle.`,
    sideways: "Sonraki atlayışına yol açmak için yana kay.",
    only: "Yapabileceğin tek hamle bu.",
  },
};

const fr: CCStrings = {
  help: "Déplacez une bille par tour : un pas vers un trou libre voisin, ou un saut par-dessus une bille vers le trou libre juste derrière, autant de sauts à la suite que possible. On ne prend rien. Le premier à remplir le triangle d'en face gagne.",
  friends: "Entre amis",
  setupTitle: "Qui joue ?",
  setupBots: "Vous contre Hops et ses amis de la mare.",
  setupFriends: "Passez-vous le téléphone : tout le monde joue sur cet écran.",
  players: (n) => `${n} joueurs`,
  start: "Commencer",
  names: ["Vous", "Hops", "Pip", "Shelly", "Finn", "Lily"],
  player: (n) => `Joueur ${n}`,
  turnOf: (n) => `Au tour de ${n}`,
  passTo: (n) => `${n} : à vous !`,
  thinking: (n) => `${n} réfléchit…`,
  pick: "À vous : touchez une bille, puis un trou.",
  pickHole: "Touchez maintenant un trou qui brille.",
  cantMove: "Cette bille ne peut pas bouger pour l'instant.",
  youChain: (n) => `Waouh, ${n} sauts d'un coup !`,
  chain: (name, n) => `${name} a fait ${n} sauts à la suite !`,
  youAlmost: "Encore une bille et vous gagnez !",
  almost: (name) => `Attention : il manque une bille à ${name} pour gagner !`,
  passes: (name) => `${name} ne peut pas jouer et passe son tour.`,
  resume: "Bon retour ! Votre partie vous attendait.",
  wins: (name) => `${name} gagne !`,
  limit: (name) => `Limite de coups atteinte : ${name} est allé le plus loin.`,
  fast: "Rapide",
  changePlayers: "Joueurs",
  jumps: "Sauts",
  longest: "Plus longue chaîne",
  moves: "Coups",
  home: "Arrivées",
  board: "Plateau de dames chinoises",
  marble: (n) => `${n} : bille`,
  hole: "Trou vide",
  target: "votre arrivée",
  onlineStart: "Vos billes partent du bas. Emmenez-les dans le triangle du haut !",
  onlineHopTakes: (n) => `${n} est parti, je joue ses billes !`,
  teach: {
    win: "Ce coup remplit votre triangle d'arrivée : vous gagnez !",
    enter: "Faites entrer cette bille dans votre triangle d'arrivée. Une fois dedans, elle y reste.",
    chain: (n, r) => `Cette chaîne de ${n} sauts vous rapproche de ${r} ${r === 1 ? "rangée" : "rangées"}.`,
    jump: (r) => `Sautez par-dessus une bille : ${r} ${r === 1 ? "rangée" : "rangées"} plus près en un coup.`,
    deeper: "Enfoncez-vous dans le triangle pour laisser de la place aux billes qui arrivent.",
    straggler: (r) => `Avancez votre dernière bille (${r} ${r === 1 ? "rangée" : "rangées"}) pour qu'elle ne traîne pas.`,
    ladder: "Ce coup prépare une échelle : au prochain tour, vous sauterez bien plus loin.",
    step: (r) => `Pas de bon saut pour l'instant : avancez ${r === 1 ? "d'une rangée" : `de ${r} rangées`}.`,
    sideways: "Décalez-vous sur le côté pour ouvrir la voie à votre prochain saut.",
    only: "C'est votre seul coup possible.",
  },
};

const de: CCStrings = {
  help: "Zieh pro Runde eine Murmel: einen Schritt auf ein freies Nachbarloch oder einen Sprung über eine Murmel ins freie Loch dahinter, so viele Sprünge hintereinander wie möglich. Geschlagen wird nicht. Wer zuerst das gegenüberliegende Dreieck füllt, gewinnt.",
  friends: "Freunde",
  setupTitle: "Wer spielt mit?",
  setupBots: "Du gegen Hops und seine Teichfreunde.",
  setupFriends: "Gebt das Handy weiter: Alle spielen auf diesem Bildschirm.",
  players: (n) => `${n} Spieler`,
  start: "Los geht's",
  names: ["Du", "Hops", "Pip", "Shelly", "Finn", "Lily"],
  player: (n) => `Spieler ${n}`,
  turnOf: (n) => `${n} ist dran`,
  passTo: (n) => `${n}: du bist dran!`,
  thinking: (n) => `${n} überlegt…`,
  pick: "Du bist dran: Tippe eine Murmel an, dann ein Loch.",
  pickHole: "Tippe jetzt ein leuchtendes Loch an.",
  cantMove: "Diese Murmel kann gerade nicht ziehen.",
  youChain: (n) => `Wow, ${n} Sprünge auf einmal!`,
  chain: (name, n) => `${name} ist ${n}-mal hintereinander gesprungen!`,
  youAlmost: "Noch eine Murmel, dann hast du gewonnen!",
  almost: (name) => `Achtung: ${name} fehlt nur noch eine Murmel!`,
  passes: (name) => `${name} kann nicht ziehen und setzt aus.`,
  resume: "Willkommen zurück! Dein Spiel wartet genau dort, wo du aufgehört hast.",
  wins: (name) => `${name} gewinnt!`,
  limit: (name) => `Zuglimit erreicht: ${name} ist am weitesten gekommen.`,
  fast: "Schnell",
  changePlayers: "Spieler",
  jumps: "Sprünge",
  longest: "Längste Kette",
  moves: "Züge",
  home: "Im Ziel",
  board: "Sternhalma-Brett",
  marble: (n) => `${n}: Murmel`,
  hole: "Leeres Loch",
  target: "dein Ziel",
  onlineStart: "Deine Murmeln starten unten. Bring sie ins Dreieck oben!",
  onlineHopTakes: (n) => `${n} ist weg, ich spiele die Murmeln weiter!`,
  teach: {
    win: "Dieser Zug füllt dein Zieldreieck: Du gewinnst!",
    enter: "Spring mit dieser Murmel in dein Zieldreieck. Dort bleibt sie dann.",
    chain: (n, r) => `Diese Kette aus ${n} Sprüngen bringt dich ${r} ${r === 1 ? "Reihe" : "Reihen"} näher.`,
    jump: (r) => `Spring über eine Murmel: ${r} ${r === 1 ? "Reihe" : "Reihen"} näher mit einem Zug.`,
    deeper: "Rück tiefer ins Dreieck, damit die anderen Murmeln Platz haben.",
    straggler: (r) => `Hol deine letzte Murmel nach (${r} ${r === 1 ? "Reihe" : "Reihen"}), damit sie nicht zurückbleibt.`,
    ladder: "Damit baust du eine Leiter: Nächste Runde springst du viel weiter.",
    step: (r) => `Gerade gibt es keinen guten Sprung, also geh ${r === 1 ? "eine Reihe" : `${r} Reihen`} vor.`,
    sideways: "Geh zur Seite, um den Weg für deinen nächsten Sprung frei zu machen.",
    only: "Das ist dein einziger möglicher Zug.",
  },
};

const pl: CCStrings = {
  help: "W swojej turze ruszasz jedną kulką: krok na wolny dołek obok albo skok przez kulkę na wolny dołek za nią. Skoków możesz zrobić pod rząd tyle, ile się da. Nic się nie zbija. Wygrywa ten, kto pierwszy wypełni przeciwległy trójkąt.",
  friends: "Znajomi",
  setupTitle: "Kto gra?",
  setupBots: "Ty kontra Hops i jego kumple ze stawu.",
  setupFriends: "Podawajcie sobie telefon: wszyscy grają na tym ekranie.",
  players: (n) => `Gracze: ${n}`,
  start: "Start",
  names: ["Ty", "Hops", "Pip", "Shelly", "Finn", "Lily"],
  player: (n) => `Gracz ${n}`,
  turnOf: (n) => `Ruch: ${n}`,
  passTo: (n) => `${n}: twoja kolej!`,
  thinking: (n) => `${n} myśli…`,
  pick: "Twój ruch: dotknij kulki, a potem dołka.",
  pickHole: "Teraz dotknij świecącego dołka.",
  cantMove: "Ta kulka nie może się teraz ruszyć.",
  youChain: (n) => `Wow, seria skoków: ${n}!`,
  chain: (name, n) => `${name} robi serię skoków pod rząd: ${n}!`,
  youAlmost: "Jeszcze jedna kulka i wygrywasz!",
  almost: (name) => `Uwaga: ${name} jest o jedną kulkę od wygranej!`,
  passes: (name) => `${name} nie może się ruszyć i pomija kolejkę.`,
  resume: "Witaj z powrotem! Twoja gra czeka dokładnie tam, gdzie stanęła.",
  wins: (name) => `${name} wygrywa!`,
  limit: (name) => `Limit ruchów. Prowadzi: ${name}.`,
  fast: "Szybko",
  changePlayers: "Gracze",
  jumps: "Skoki",
  longest: "Najdłuższa seria",
  moves: "Ruchy",
  home: "Dom",
  board: "Plansza chińskich warcabów",
  marble: (n) => `${n}: kulka`,
  hole: "Pusty dołek",
  target: "twój cel",
  onlineStart: "Twoje kulki startują na dole. Doprowadź je do górnego trójkąta!",
  onlineHopTakes: (n) => `${n} opuszcza grę, więc przejmuję kulki!`,
  teach: {
    win: "Ten ruch wypełnia twój docelowy trójkąt: wygrywasz!",
    enter: "Skocz tą kulką do docelowego trójkąta. Gdy już tam wejdzie, zostaje.",
    chain: (n, r) => `Seria skoków: ${n}. Zysk w rzędach: ${r}.`,
    jump: (r) => `Przeskocz kulkę: w jednym ruchu przesuwasz się do przodu (rzędy: ${r}).`,
    deeper: "Wsuń się głębiej w swój trójkąt, żeby zrobić miejsce kolejnym kulkom.",
    straggler: (r) => `Podciągnij ostatnią kulkę (rzędy: ${r}), żeby nie została z tyłu.`,
    ladder: "To buduje drabinkę: w następnej turze skoczysz dużo dalej.",
    step: (r) => `Nie ma teraz dobrych skoków, więc idź do przodu ${r === 1 ? "o jeden rząd" : `o rzędy: ${r}`}.`,
    sideways: "Przesuń się w bok, żeby otworzyć drogę do następnego skoku.",
    only: "To twój jedyny ruch.",
  },
};

export const ccStrings: Record<Locale, CCStrings> = { en, es, pt, tr, fr, de, pl };
