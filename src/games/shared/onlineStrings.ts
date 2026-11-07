import type { Locale } from "@/lib/i18n";
import { couplePackNames } from "@/lib/coupleGames";

export type OnlineStrings = {
  online: string;
  race: string;
  quickMatch: string;
  quickMatchBody: string;
  playFriend: string;
  playFriendBody: string;
  pickTitle: string;
  pickRaceTitle: string;
  looking: string;
  lookingBody: (s: number) => string;
  hopSits: string;
  inviteTitle: string;
  inviteBody: string;
  copy: string;
  copied: string;
  share: string;
  shareText: string;
  waitingFriend: string;
  cancel: string;
  /** × on the online card: back to playing Hops. */
  close: string;
  joining: string;
  you: string;
  yourTurn: string;
  theirTurn: (name: string) => string;
  secs: (n: number) => string;
  away: (name: string) => string;
  reconnecting: string;
  /** Your time ran out once (2-player game): Hops played that turn; another miss ends the game. */
  missedOnce: string;
  left: (name: string) => string;
  /** Couples games: the partner left before the end (nobody wins). */
  partnerLeftBody: string;
  timedOut: (name: string) => string;
  youTimedOut: string;
  youWin: string;
  theyWin: (name: string) => string;
  rematch: string;
  rematchWaiting: (name: string) => string;
  wantsRematch: (name: string) => string;
  leave: string;
  tableFull: string;
  tableGone: string;
  unavailable: string;
  tableScore: string;
  emotes: string[];
  // crossword race
  raceIntro: string;
  getReady: string;
  go: string;
  progressOf: (name: string, pct: number) => string;
  wrong: (n: number) => string;
  check: string;
  youSolved: (time: string) => string;
  theySolved: (name: string, time: string) => string;
  raceBody: string;
  playBody: string;
  // bigger tables and score races
  seatsTitle: string;
  players: (n: number) => string;
  atTable: (n: number, of: number) => string;
  startNow: string;
  hop: string;
  scoreRace: (min: number) => string;
  timeLeft: string;
  points: (n: number) => string;
  youWinScore: (n: number) => string;
  theyWinScore: (name: string, n: number) => string;
  yourScore: string;
  gameOverWait: string;
  // table codes
  codeLabel: string;
  copyCode: string;
  haveCode: string;
  haveCodeBody: string;
  codeTitle: string;
  codeHelp: string;
  join: string;
  badCode: string;
  codeGone: string;
  // the host and the table's settings
  host: string;
  youHost: string;
  makeHost: string;
  /** Screen readers: the full action on another player's chip. */
  makeHostOf: (name: string) => string;
  hostNow: (name: string) => string;
  youHostNow: string;
  createTable: string;
  startNext: string;
  settings: string;
  opt: {
    tc: { label: string; about: (min: number, inc: number) => string };
    words: { label: string; table: string; host: string; tableBody: string; hostBody: string };
    /** Truco: play to 15 or 30 points */
    points: { label: string; about: (n: number) => string };
    /** This or That: the question pack and the number of rounds */
    pack: { label: string; names: Record<string, string> };
    rounds: { label: string; about: (n: number) => string };
  };
};

export const onlineStrings: Record<Locale, OnlineStrings> = {
  en: {
    online: "Online",
    race: "Race",
    quickMatch: "Quick match",
    quickMatchBody: "Play the next person who's looking",
    playFriend: "Play a friend",
    playFriendBody: "Get a link or code to send them",
    pickTitle: "Play someone online",
    pickRaceTitle: "Race someone online",
    looking: "Looking for a player…",
    lookingBody: (s) => `If nobody turns up in ${s}s, Hops takes the seat.`,
    hopSits: "Nobody's free right now, so I'll take the seat!",
    inviteTitle: "Invite a friend",
    inviteBody: "Send them the link, or tell them the code. The game starts as soon as they join.",
    copy: "Copy link",
    copied: "Copied!",
    share: "Share",
    shareText: "Come play me on GameLake!",
    waitingFriend: "Waiting for your friend…",
    close: "Back to playing Hops",
    cancel: "Cancel",
    joining: "Joining the table…",
    you: "You",
    yourTurn: "Your turn",
    theirTurn: (n) => `${n}'s turn`,
    secs: (n) => `${n}s`,
    away: (n) => `${n} lost connection. Waiting for them to come back…`,
    reconnecting: "Connection lost. Reconnecting…",
    missedOnce: "Time ran out, so Hops played that turn for you. Miss another turn and the game ends.",
    left: (n) => `${n} left the table.`,
    partnerLeftBody: "Open a new table and send them the link to pick up where you left off.",
    timedOut: (n) => `${n} ran out of time.`,
    youTimedOut: "You ran out of time.",
    youWin: "You win!",
    theyWin: (n) => `${n} wins!`,
    rematch: "Rematch",
    rematchWaiting: (n) => `Waiting for ${n}…`,
    wantsRematch: (n) => `${n} wants a rematch!`,
    leave: "Leave table",
    tableFull: "That table is already full.",
    tableGone: "That table has closed.",
    unavailable: "Online play isn't available right now. Try Hops instead!",
    tableScore: "Table",
    emotes: ["👋 Hi!", "👍 Nice move!", "😮 Wow!", "😅 Oops!", "🤝 Good game!", "⏳ Take your time!"],
    raceIntro: "Same puzzle for both of you. First to finish wins.",
    getReady: "Get ready…",
    go: "Go!",
    progressOf: (n, p) => `${n}: ${p}%`,
    wrong: (n) => (n === 1 ? "1 letter isn't right yet." : `${n} letters aren't right yet.`),
    check: "Check",
    youSolved: (t) => `You finished first in ${t}!`,
    theySolved: (n, t) => `${n} finished first in ${t}.`,
    playBody: "Good game! Another round?",
    raceBody: "Fast fingers, sharp mind. Race again?",
    seatsTitle: "How many players?",
    players: (n) => `${n} players`,
    atTable: (n, of) => `${n} of ${of} at the table`,
    startNow: "Start now with Hops",
    hop: "Hops",
    scoreRace: (m) => `Same game for everyone. Best score after ${m} minutes wins.`,
    timeLeft: "Time left",
    points: (n) => `${n.toLocaleString("en")} pts`,
    youWinScore: (n) => `You win with ${n.toLocaleString("en")}!`,
    theyWinScore: (name, n) => `${name} wins with ${n.toLocaleString("en")}.`,
    yourScore: "Your score",
    gameOverWait: "Your game's over. Waiting for the clock…",
    codeLabel: "Table code",
    copyCode: "Copy code",
    haveCode: "Join with a code",
    haveCodeBody: "Type the code a friend gave you",
    codeTitle: "Enter the table code",
    codeHelp: "It's 6 letters and numbers, like K7Q M2X.",
    join: "Join",
    badCode: "That doesn't look like a table code. Check it and try again.",
    codeGone: "No open table has that code. Ask your friend for a new one.",
    host: "Host",
    youHost: "You're the host",
    makeHost: "Make host",
    makeHostOf: (n) => `Make ${n} the host`,
    hostNow: (n) => `${n} is the host now.`,
    youHostNow: "You're the host now. You choose the settings.",
    createTable: "Create table",
    startNext: "Start the next round",
    settings: "Settings for the next game",
    opt: {
      tc: { label: "Time", about: (m, i) => (i ? `${m} min each, plus ${i} s per move` : `${m} min each`) },
      points: { label: "Points", about: (n) => `First to ${n} points wins` },
      pack: { label: "Pack", names: { mix: "Mix", everyday: "Everyday", date: "Date night", travel: "Travel", food: "Food", dreams: "Dreams", ...couplePackNames("en") } },
      rounds: { label: "Rounds", about: (n) => `${n} questions` },
      words: {
        label: "Words",
        table: "GameLake picks",
        host: "We take turns",
        tableBody: "Everyone guesses words from the game's lists.",
        hostBody: "Each round one person types a secret word and the others guess it.",
      },
    },
  },
  es: {
    online: "En línea",
    race: "Carrera",
    quickMatch: "Partida rápida",
    quickMatchBody: "Juega con la próxima persona que busque",
    playFriend: "Jugar con un amigo",
    playFriendBody: "Recibe un enlace o un código para enviárselo",
    pickTitle: "Juega con alguien en línea",
    pickRaceTitle: "Compite con alguien en línea",
    looking: "Buscando un jugador…",
    lookingBody: (s) => `Si nadie aparece en ${s} s, Hops ocupa el asiento.`,
    hopSits: "¡Ahora no hay nadie libre, así que juego yo!",
    inviteTitle: "Invita a un amigo",
    inviteBody: "Envíale el enlace o dile el código. La partida empieza en cuanto se una.",
    copy: "Copiar enlace",
    copied: "¡Copiado!",
    share: "Compartir",
    shareText: "¡Ven a jugar contra mí en GameLake!",
    waitingFriend: "Esperando a tu amigo…",
    close: "Volver a jugar con Hops",
    cancel: "Cancelar",
    joining: "Entrando a la mesa…",
    you: "Tú",
    yourTurn: "Tu turno",
    theirTurn: (n) => `Turno de ${n}`,
    secs: (n) => `${n} s`,
    away: (n) => `${n} perdió la conexión. Esperando a que vuelva…`,
    reconnecting: "Se perdió la conexión. Reconectando…",
    missedOnce: "Se acabó el tiempo, así que Hops jugó ese turno por ti. Si pierdes otro turno, la partida termina.",
    left: (n) => `${n} dejó la mesa.`,
    partnerLeftBody: "Abran una mesa nueva y envíenle el enlace para seguir donde lo dejaron.",
    timedOut: (n) => `A ${n} se le acabó el tiempo.`,
    youTimedOut: "Se te acabó el tiempo.",
    youWin: "¡Ganaste!",
    theyWin: (n) => `¡Gana ${n}!`,
    rematch: "Revancha",
    rematchWaiting: (n) => `Esperando a ${n}…`,
    wantsRematch: (n) => `¡${n} quiere la revancha!`,
    leave: "Salir de la mesa",
    tableFull: "Esa mesa ya está completa.",
    tableGone: "Esa mesa ya se cerró.",
    unavailable: "El juego en línea no está disponible ahora. ¡Prueba contra Hops!",
    tableScore: "Mesa",
    emotes: ["👋 ¡Hola!", "👍 ¡Buena jugada!", "😮 ¡Guau!", "😅 ¡Ups!", "🤝 ¡Buena partida!", "⏳ ¡Tómate tu tiempo!"],
    raceIntro: "El mismo crucigrama para los dos. Gana quien termine primero.",
    getReady: "Prepárate…",
    go: "¡Ya!",
    progressOf: (n, p) => `${n}: ${p} %`,
    wrong: (n) => (n === 1 ? "1 letra aún no está bien." : `${n} letras aún no están bien.`),
    check: "Comprobar",
    youSolved: (t) => `¡Terminaste primero en ${t}!`,
    theySolved: (n, t) => `${n} terminó primero en ${t}.`,
    playBody: "¡Buena partida! ¿Otra ronda?",
    raceBody: "Dedos rápidos, mente ágil. ¿Otra carrera?",
    seatsTitle: "¿Cuántos jugadores?",
    players: (n) => `${n} jugadores`,
    atTable: (n, of) => `${n} de ${of} en la mesa`,
    startNow: "Empezar ya con Hops",
    hop: "Hops",
    scoreRace: (m) => `El mismo juego para todos. Gana la mejor puntuación en ${m} minutos.`,
    timeLeft: "Tiempo",
    points: (n) => `${n.toLocaleString("es")} pts`,
    youWinScore: (n) => `¡Ganaste con ${n.toLocaleString("es")}!`,
    theyWinScore: (name, n) => `${name} gana con ${n.toLocaleString("es")}.`,
    yourScore: "Tu puntuación",
    gameOverWait: "Tu partida terminó. Esperando al reloj…",
    codeLabel: "Código de la mesa",
    copyCode: "Copiar código",
    haveCode: "Unirme con un código",
    haveCodeBody: "Escribe el código que te dio tu amigo",
    codeTitle: "Escribe el código de la mesa",
    codeHelp: "Son 6 letras y números, como K7Q M2X.",
    join: "Unirme",
    badCode: "Eso no parece un código de mesa. Revísalo y vuelve a intentarlo.",
    codeGone: "No hay ninguna mesa abierta con ese código. Pídele uno nuevo a tu amigo.",
    host: "Anfitrión",
    youHost: "Eres el anfitrión",
    makeHost: "Hacer anfitrión",
    makeHostOf: (n) => `Hacer anfitrión a ${n}`,
    hostNow: (n) => `${n} es ahora el anfitrión.`,
    youHostNow: "Ahora eres el anfitrión. Tú eliges los ajustes.",
    createTable: "Crear mesa",
    startNext: "Empezar la siguiente ronda",
    settings: "Ajustes para la próxima partida",
    opt: {
      tc: { label: "Tiempo", about: (m, i) => (i ? `${m} min cada uno, más ${i} s por jugada` : `${m} min cada uno`) },
      points: { label: "Puntos", about: (n) => `Gana quien llegue primero a ${n}` },
      pack: { label: "Pack", names: { mix: "Mezcla", everyday: "Del día a día", date: "Noche de cita", travel: "Viajes", food: "Comida", dreams: "Sueños", ...couplePackNames("es") } },
      rounds: { label: "Rondas", about: (n) => `${n} preguntas` },
      words: {
        label: "Palabras",
        table: "Las elige GameLake",
        host: "Por turnos",
        tableBody: "Todos adivinan palabras de las listas del juego.",
        hostBody: "En cada ronda una persona escribe una palabra secreta y los demás la adivinan.",
      },
    },
  },
  pt: {
    online: "Online",
    race: "Corrida",
    quickMatch: "Partida rápida",
    quickMatchBody: "Jogue com a próxima pessoa que estiver procurando",
    playFriend: "Jogar com um amigo",
    playFriendBody: "Receba um link ou código para enviar",
    pickTitle: "Jogue com alguém online",
    pickRaceTitle: "Dispute com alguém online",
    looking: "Procurando um jogador…",
    lookingBody: (s) => `Se ninguém aparecer em ${s} s, o Hops assume o lugar.`,
    hopSits: "Ninguém está livre agora, então eu jogo!",
    inviteTitle: "Convide um amigo",
    inviteBody: "Envie o link ou diga o código. A partida começa assim que ele entrar.",
    copy: "Copiar link",
    copied: "Copiado!",
    share: "Compartilhar",
    shareText: "Venha jogar contra mim no GameLake!",
    waitingFriend: "Esperando seu amigo…",
    close: "Voltar a jogar com o Hops",
    cancel: "Cancelar",
    joining: "Entrando na mesa…",
    you: "Você",
    yourTurn: "Sua vez",
    theirTurn: (n) => `Vez de ${n}`,
    secs: (n) => `${n} s`,
    away: (n) => `${n} perdeu a conexão. Esperando que volte…`,
    reconnecting: "Conexão perdida. Reconectando…",
    missedOnce: "O tempo acabou, então o Hops jogou essa vez por você. Se perder outra vez, a partida termina.",
    left: (n) => `${n} saiu da mesa.`,
    partnerLeftBody: "Abram uma nova mesa e mandem o link para continuar de onde pararam.",
    timedOut: (n) => `O tempo de ${n} acabou.`,
    youTimedOut: "Seu tempo acabou.",
    youWin: "Você venceu!",
    theyWin: (n) => `${n} venceu!`,
    rematch: "Revanche",
    rematchWaiting: (n) => `Esperando ${n}…`,
    wantsRematch: (n) => `${n} quer revanche!`,
    leave: "Sair da mesa",
    tableFull: "Essa mesa já está cheia.",
    tableGone: "Essa mesa já fechou.",
    unavailable: "O jogo online não está disponível agora. Jogue contra o Hops!",
    tableScore: "Mesa",
    emotes: ["👋 Oi!", "👍 Boa jogada!", "😮 Uau!", "😅 Ops!", "🤝 Boa partida!", "⏳ Sem pressa!"],
    raceIntro: "A mesma cruzadinha para os dois. Quem terminar primeiro vence.",
    getReady: "Prepare-se…",
    go: "Já!",
    progressOf: (n, p) => `${n}: ${p}%`,
    wrong: (n) => (n === 1 ? "1 letra ainda não está certa." : `${n} letras ainda não estão certas.`),
    check: "Conferir",
    youSolved: (t) => `Você terminou primeiro em ${t}!`,
    theySolved: (n, t) => `${n} terminou primeiro em ${t}.`,
    playBody: "Boa partida! Mais uma rodada?",
    raceBody: "Dedos rápidos, mente afiada. Outra corrida?",
    seatsTitle: "Quantos jogadores?",
    players: (n) => `${n} jogadores`,
    atTable: (n, of) => `${n} de ${of} na mesa`,
    startNow: "Começar já com o Hops",
    hop: "Hops",
    scoreRace: (m) => `O mesmo jogo para todos. Vence a melhor pontuação em ${m} minutos.`,
    timeLeft: "Tempo",
    points: (n) => `${n.toLocaleString("pt")} pts`,
    youWinScore: (n) => `Você venceu com ${n.toLocaleString("pt")}!`,
    theyWinScore: (name, n) => `${name} venceu com ${n.toLocaleString("pt")}.`,
    yourScore: "Sua pontuação",
    gameOverWait: "Sua partida acabou. Esperando o relógio…",
    codeLabel: "Código da mesa",
    copyCode: "Copiar código",
    haveCode: "Entrar com um código",
    haveCodeBody: "Digite o código que seu amigo te passou",
    codeTitle: "Digite o código da mesa",
    codeHelp: "São 6 letras e números, como K7Q M2X.",
    join: "Entrar",
    badCode: "Isso não parece um código de mesa. Confira e tente de novo.",
    codeGone: "Nenhuma mesa aberta tem esse código. Peça um novo ao seu amigo.",
    host: "Anfitrião",
    youHost: "Você é o anfitrião",
    makeHost: "Tornar anfitrião",
    makeHostOf: (n) => `Tornar ${n} o anfitrião`,
    hostNow: (n) => `${n} agora é o anfitrião.`,
    youHostNow: "Agora você é o anfitrião. Você escolhe as configurações.",
    createTable: "Criar mesa",
    startNext: "Começar a próxima rodada",
    settings: "Configurações da próxima partida",
    opt: {
      tc: { label: "Tempo", about: (m, i) => (i ? `${m} min cada, mais ${i} s por lance` : `${m} min cada`) },
      points: { label: "Pontos", about: (n) => `Vence quem chegar primeiro a ${n}` },
      pack: { label: "Pacote", names: { mix: "Mistura", everyday: "Dia a dia", date: "Noite a dois", travel: "Viagens", food: "Comida", dreams: "Sonhos", ...couplePackNames("pt") } },
      rounds: { label: "Rodadas", about: (n) => `${n} perguntas` },
      words: {
        label: "Palavras",
        table: "O GameLake escolhe",
        host: "Revezando",
        tableBody: "Todos adivinham palavras das listas do jogo.",
        hostBody: "A cada rodada uma pessoa digita uma palavra secreta e os outros adivinham.",
      },
    },
  },
  tr: {
    online: "Çevrimiçi",
    race: "Yarış",
    quickMatch: "Hızlı eşleşme",
    quickMatchBody: "Rakip arayan bir sonraki kişiyle oyna",
    playFriend: "Arkadaşınla oyna",
    playFriendBody: "Ona göndereceğin bir bağlantı veya kod al",
    pickTitle: "Çevrimiçi biriyle oyna",
    pickRaceTitle: "Çevrimiçi biriyle yarış",
    looking: "Oyuncu aranıyor…",
    lookingBody: (s) => `${s} saniye içinde kimse gelmezse yerine Hops oturur.`,
    hopSits: "Şu an kimse boşta değil, ben oynuyorum!",
    inviteTitle: "Arkadaşını davet et",
    inviteBody: "Bağlantıyı gönder ya da kodu söyle. Katıldığı anda oyun başlar.",
    copy: "Bağlantıyı kopyala",
    copied: "Kopyalandı!",
    share: "Paylaş",
    shareText: "GameLake'te benimle oyna!",
    waitingFriend: "Arkadaşın bekleniyor…",
    close: "Hops'la oynamaya dön",
    cancel: "Vazgeç",
    joining: "Masaya katılınıyor…",
    you: "Sen",
    yourTurn: "Sıra sende",
    theirTurn: (n) => `Sıra ${n} adlı oyuncuda`,
    secs: (n) => `${n} sn`,
    away: (n) => `${n} bağlantısını kaybetti. Geri dönmesi bekleniyor…`,
    reconnecting: "Bağlantı koptu. Yeniden bağlanılıyor…",
    missedOnce: "Süre doldu, bu yüzden o turu Hops senin yerine oynadı. Bir tur daha kaçırırsan oyun biter.",
    left: (n) => `${n} masadan ayrıldı.`,
    partnerLeftBody: "Yeni bir masa açın ve kaldığınız yerden devam etmek için bağlantıyı gönderin.",
    timedOut: (n) => `${n} adlı oyuncunun süresi doldu.`,
    youTimedOut: "Süren doldu.",
    youWin: "Kazandın!",
    theyWin: (n) => `${n} kazandı!`,
    rematch: "Rövanş",
    rematchWaiting: (n) => `${n} bekleniyor…`,
    wantsRematch: (n) => `${n} rövanş istiyor!`,
    leave: "Masadan ayrıl",
    tableFull: "O masa zaten dolu.",
    tableGone: "O masa kapandı.",
    unavailable: "Çevrimiçi oyun şu an kullanılamıyor. Hops'a karşı oyna!",
    tableScore: "Masa",
    emotes: ["👋 Selam!", "👍 Güzel hamle!", "😮 Vay!", "😅 Eyvah!", "🤝 İyi oyundu!", "⏳ Acele yok!"],
    raceIntro: "İkiniz için de aynı bulmaca. İlk bitiren kazanır.",
    getReady: "Hazır ol…",
    go: "Başla!",
    progressOf: (n, p) => `${n}: %${p}`,
    wrong: (n) => `${n} harf henüz doğru değil.`,
    check: "Kontrol et",
    youSolved: (t) => `İlk sen bitirdin: ${t}!`,
    theySolved: (n, t) => `İlk ${n} bitirdi: ${t}.`,
    playBody: "İyi oyundu! Bir el daha?",
    raceBody: "Hızlı parmaklar, keskin zihin. Bir yarış daha?",
    seatsTitle: "Kaç oyuncu?",
    players: (n) => `${n} oyuncu`,
    atTable: (n, of) => `Masada ${of} kişiden ${n}`,
    startNow: "Hops ile hemen başla",
    hop: "Hops",
    scoreRace: (m) => `Herkese aynı oyun. ${m} dakika sonunda en yüksek puan kazanır.`,
    timeLeft: "Kalan süre",
    points: (n) => `${n.toLocaleString("tr")} puan`,
    youWinScore: (n) => `${n.toLocaleString("tr")} puanla kazandın!`,
    theyWinScore: (name, n) => `${name} ${n.toLocaleString("tr")} puanla kazandı.`,
    yourScore: "Puanın",
    gameOverWait: "Oyunun bitti. Süre doluyor…",
    codeLabel: "Masa kodu",
    copyCode: "Kodu kopyala",
    haveCode: "Kodla katıl",
    haveCodeBody: "Arkadaşının verdiği kodu yaz",
    codeTitle: "Masa kodunu yaz",
    codeHelp: "6 harf ve rakamdan oluşur, örneğin K7Q M2X.",
    join: "Katıl",
    badCode: "Bu bir masa koduna benzemiyor. Kontrol edip tekrar dene.",
    codeGone: "Bu kodla açık bir masa yok. Arkadaşından yeni bir kod iste.",
    host: "Masa sahibi",
    youHost: "Masa sahibi sensin",
    makeHost: "Masa sahibi yap",
    makeHostOf: (n) => `${n} masa sahibi olsun`,
    hostNow: (n) => `Masa sahibi artık ${n}.`,
    youHostNow: "Artık masa sahibi sensin. Ayarları sen seçersin.",
    createTable: "Masa aç",
    startNext: "Sonraki turu başlat",
    settings: "Sonraki oyunun ayarları",
    opt: {
      tc: { label: "Süre", about: (m, i) => (i ? `Kişi başı ${m} dk, her hamlede +${i} sn` : `Kişi başı ${m} dk`) },
      points: { label: "Puan", about: (n) => `${n} puana ilk ulaşan kazanır` },
      pack: { label: "Paket", names: { mix: "Karışık", everyday: "Günlük", date: "Randevu gecesi", travel: "Seyahat", food: "Yemek", dreams: "Hayaller", ...couplePackNames("tr") } },
      rounds: { label: "Tur", about: (n) => `${n} soru` },
      words: {
        label: "Kelimeler",
        table: "GameLake seçsin",
        host: "Sırayla yazarız",
        tableBody: "Herkes oyunun listelerinden gelen kelimeleri tahmin eder.",
        hostBody: "Her turda biri gizli bir kelime yazar, diğerleri tahmin eder.",
      },
    },
  },
  fr: {
    online: "En ligne",
    race: "Course",
    quickMatch: "Partie rapide",
    quickMatchBody: "Affrontez la prochaine personne qui cherche",
    playFriend: "Jouer avec un ami",
    playFriendBody: "Obtenez un lien ou un code à lui envoyer",
    pickTitle: "Jouez contre quelqu'un en ligne",
    pickRaceTitle: "Faites la course en ligne",
    looking: "Recherche d'un joueur…",
    lookingBody: (s) => `Si personne n'arrive dans ${s} s, Hops prend la place.`,
    hopSits: "Personne n'est libre pour l'instant, alors je joue !",
    inviteTitle: "Invitez un ami",
    inviteBody: "Envoyez-lui le lien ou donnez-lui le code. La partie commence dès qu'il vous rejoint.",
    copy: "Copier le lien",
    copied: "Copié !",
    share: "Partager",
    shareText: "Viens jouer contre moi sur GameLake !",
    waitingFriend: "En attente de votre ami…",
    close: "Revenir à Hops",
    cancel: "Annuler",
    joining: "Connexion à la table…",
    you: "Vous",
    yourTurn: "À vous",
    theirTurn: (n) => `Au tour de ${n}`,
    secs: (n) => `${n} s`,
    away: (n) => `${n} a perdu la connexion. On attend son retour…`,
    reconnecting: "Connexion perdue. Reconnexion…",
    missedOnce: "Le temps est écoulé, alors Hops a joué ce tour pour vous. Ratez un autre tour et la partie s'arrête.",
    left: (n) => `${n} a quitté la table.`,
    partnerLeftBody: "Ouvrez une nouvelle table et envoyez-lui le lien pour reprendre là où vous en étiez.",
    timedOut: (n) => `${n} n'a plus de temps.`,
    youTimedOut: "Vous n'avez plus de temps.",
    youWin: "Vous gagnez !",
    theyWin: (n) => `${n} gagne !`,
    rematch: "Revanche",
    rematchWaiting: (n) => `En attente de ${n}…`,
    wantsRematch: (n) => `${n} veut une revanche !`,
    leave: "Quitter la table",
    tableFull: "Cette table est déjà complète.",
    tableGone: "Cette table est fermée.",
    unavailable: "Le jeu en ligne n'est pas disponible pour l'instant. Essayez contre Hops !",
    tableScore: "Table",
    emotes: ["👋 Salut !", "👍 Bien joué !", "😮 Waouh !", "😅 Oups !", "🤝 Belle partie !", "⏳ Prenez votre temps !"],
    raceIntro: "La même grille pour vous deux. Le premier qui finit gagne.",
    getReady: "Prêt…",
    go: "Partez !",
    progressOf: (n, p) => `${n} : ${p} %`,
    wrong: (n) => (n === 1 ? "1 lettre n'est pas encore juste." : `${n} lettres ne sont pas encore justes.`),
    check: "Vérifier",
    youSolved: (t) => `Vous avez fini le premier en ${t} !`,
    theySolved: (n, t) => `${n} a fini le premier en ${t}.`,
    playBody: "Belle partie ! On en refait une ?",
    raceBody: "Doigts rapides, esprit vif. Une autre course ?",
    seatsTitle: "Combien de joueurs ?",
    players: (n) => `${n} joueurs`,
    atTable: (n, of) => `${n} sur ${of} à la table`,
    startNow: "Commencer avec Hops",
    hop: "Hops",
    scoreRace: (m) => `Le même jeu pour tous. Le meilleur score après ${m} minutes gagne.`,
    timeLeft: "Temps restant",
    points: (n) => `${n.toLocaleString("fr")} pts`,
    youWinScore: (n) => `Vous gagnez avec ${n.toLocaleString("fr")} !`,
    theyWinScore: (name, n) => `${name} gagne avec ${n.toLocaleString("fr")}.`,
    yourScore: "Votre score",
    gameOverWait: "Votre partie est finie. On attend la fin du chrono…",
    codeLabel: "Code de la table",
    copyCode: "Copier le code",
    haveCode: "Rejoindre avec un code",
    haveCodeBody: "Saisissez le code donné par votre ami",
    codeTitle: "Saisissez le code de la table",
    codeHelp: "6 lettres et chiffres, par exemple K7Q M2X.",
    join: "Rejoindre",
    badCode: "Ce n'est pas un code de table valide. Vérifiez-le et réessayez.",
    codeGone: "Aucune table ouverte n'a ce code. Demandez-en un nouveau à votre ami.",
    host: "Hôte",
    youHost: "Vous êtes l'hôte",
    makeHost: "Nommer hôte",
    makeHostOf: (n) => `Nommer ${n} hôte`,
    hostNow: (n) => `${n} est maintenant l'hôte.`,
    youHostNow: "Vous êtes maintenant l'hôte. C'est vous qui choisissez les réglages.",
    createTable: "Créer la table",
    startNext: "Lancer la manche suivante",
    settings: "Réglages de la prochaine partie",
    opt: {
      tc: { label: "Temps", about: (m, i) => (i ? `${m} min chacun, plus ${i} s par coup` : `${m} min chacun`) },
      points: { label: "Points", about: (n) => `Le premier à ${n} points gagne` },
      pack: { label: "Pack", names: { mix: "Mélange", everyday: "Au quotidien", date: "Soirée en amoureux", travel: "Voyage", food: "Gourmandise", dreams: "Rêves", ...couplePackNames("fr") } },
      rounds: { label: "Manches", about: (n) => `${n} questions` },
      words: {
        label: "Mots",
        table: "GameLake choisit",
        host: "Chacun son tour",
        tableBody: "Tout le monde devine des mots tirés des listes du jeu.",
        hostBody: "À chaque manche, une personne tape un mot secret et les autres le devinent.",
      },
    },
  },
  de: {
    online: "Online",
    race: "Wettlauf",
    quickMatch: "Schnelles Spiel",
    quickMatchBody: "Spiel gegen die nächste Person, die sucht",
    playFriend: "Mit Freunden spielen",
    playFriendBody: "Hol dir einen Link oder Code zum Verschicken",
    pickTitle: "Online gegen jemanden spielen",
    pickRaceTitle: "Online gegen jemanden antreten",
    looking: "Suche einen Mitspieler…",
    lookingBody: (s) => `Wenn in ${s} s niemand kommt, übernimmt Hops den Platz.`,
    hopSits: "Gerade ist niemand frei, also spiele ich!",
    inviteTitle: "Freund einladen",
    inviteBody: "Schick den Link oder sag den Code. Das Spiel startet, sobald dein Freund beitritt.",
    copy: "Link kopieren",
    copied: "Kopiert!",
    share: "Teilen",
    shareText: "Spiel gegen mich auf GameLake!",
    waitingFriend: "Warte auf deinen Freund…",
    close: "Zurück zu Hops",
    cancel: "Abbrechen",
    joining: "Verbinde mit dem Tisch…",
    you: "Du",
    yourTurn: "Du bist dran",
    theirTurn: (n) => `${n} ist dran`,
    secs: (n) => `${n} s`,
    away: (n) => `${n} hat die Verbindung verloren. Warte auf Rückkehr…`,
    reconnecting: "Verbindung verloren. Neuer Versuch…",
    missedOnce: "Die Zeit ist abgelaufen, also hat Hops diesen Zug für dich gemacht. Verpasst du noch einen, endet das Spiel.",
    left: (n) => `${n} hat den Tisch verlassen.`,
    partnerLeftBody: "Öffnet einen neuen Tisch und schickt den Link, um dort weiterzumachen, wo ihr aufgehört habt.",
    timedOut: (n) => `${n} ist die Zeit ausgegangen.`,
    youTimedOut: "Deine Zeit ist abgelaufen.",
    youWin: "Du gewinnst!",
    theyWin: (n) => `${n} gewinnt!`,
    rematch: "Revanche",
    rematchWaiting: (n) => `Warte auf ${n}…`,
    wantsRematch: (n) => `${n} will eine Revanche!`,
    leave: "Tisch verlassen",
    tableFull: "Dieser Tisch ist schon voll.",
    tableGone: "Dieser Tisch ist geschlossen.",
    unavailable: "Online-Spiele sind gerade nicht verfügbar. Spiel gegen Hops!",
    tableScore: "Tisch",
    emotes: ["👋 Hallo!", "👍 Guter Zug!", "😮 Wow!", "😅 Hoppla!", "🤝 Gutes Spiel!", "⏳ Lass dir Zeit!"],
    raceIntro: "Dasselbe Rätsel für euch beide. Wer zuerst fertig ist, gewinnt.",
    getReady: "Mach dich bereit…",
    go: "Los!",
    progressOf: (n, p) => `${n}: ${p} %`,
    wrong: (n) => (n === 1 ? "1 Buchstabe stimmt noch nicht." : `${n} Buchstaben stimmen noch nicht.`),
    check: "Prüfen",
    youSolved: (t) => `Du warst zuerst fertig: ${t}!`,
    theySolved: (n, t) => `${n} war zuerst fertig: ${t}.`,
    playBody: "Gutes Spiel! Noch eine Runde?",
    raceBody: "Schnelle Finger, kluger Kopf. Noch ein Wettlauf?",
    seatsTitle: "Wie viele Spieler?",
    players: (n) => `${n} Spieler`,
    atTable: (n, of) => `${n} von ${of} am Tisch`,
    startNow: "Jetzt mit Hops starten",
    hop: "Hops",
    scoreRace: (m) => `Dasselbe Spiel für alle. Die beste Punktzahl nach ${m} Minuten gewinnt.`,
    timeLeft: "Restzeit",
    points: (n) => `${n.toLocaleString("de")} Pkt.`,
    youWinScore: (n) => `Du gewinnst mit ${n.toLocaleString("de")}!`,
    theyWinScore: (name, n) => `${name} gewinnt mit ${n.toLocaleString("de")}.`,
    yourScore: "Deine Punkte",
    gameOverWait: "Dein Spiel ist vorbei. Warte auf die Uhr…",
    codeLabel: "Tischcode",
    copyCode: "Code kopieren",
    haveCode: "Mit Code beitreten",
    haveCodeBody: "Gib den Code ein, den du bekommen hast",
    codeTitle: "Tischcode eingeben",
    codeHelp: "6 Buchstaben und Zahlen, z. B. K7Q M2X.",
    join: "Beitreten",
    badCode: "Das sieht nicht wie ein Tischcode aus. Prüf ihn und versuch es noch mal.",
    codeGone: "Kein offener Tisch hat diesen Code. Frag nach einem neuen.",
    host: "Gastgeber",
    youHost: "Du bist Gastgeber",
    makeHost: "Zum Gastgeber machen",
    makeHostOf: (n) => `${n} zum Gastgeber machen`,
    hostNow: (n) => `${n} ist jetzt Gastgeber.`,
    youHostNow: "Du bist jetzt Gastgeber und wählst die Einstellungen.",
    createTable: "Tisch erstellen",
    startNext: "Nächste Runde starten",
    settings: "Einstellungen fürs nächste Spiel",
    opt: {
      tc: { label: "Bedenkzeit", about: (m, i) => (i ? `${m} Min. pro Person, plus ${i} s pro Zug` : `${m} Min. pro Person`) },
      points: { label: "Punkte", about: (n) => `Wer zuerst ${n} Punkte hat, gewinnt` },
      pack: { label: "Paket", names: { mix: "Mix", everyday: "Alltag", date: "Date-Abend", travel: "Reisen", food: "Essen", dreams: "Träume", ...couplePackNames("de") } },
      rounds: { label: "Runden", about: (n) => `${n} Fragen` },
      words: {
        label: "Wörter",
        table: "GameLake wählt",
        host: "Wir wechseln uns ab",
        tableBody: "Alle raten Wörter aus den Listen des Spiels.",
        hostBody: "Jede Runde schreibt jemand ein geheimes Wort, die anderen raten es.",
      },
    },
  },
};

/** An option's value in words: the pill text, and a line saying what it means. */
export function optionText(t: OnlineStrings, key: string, value: string): { pill: string; about: string } {
  if (key === "tc") {
    const [m, i] = value.split("+").map(Number);
    return { pill: value, about: t.opt.tc.about(m, i || 0) };
  }
  if (key === "words") return value === "host" ? { pill: t.opt.words.host, about: t.opt.words.hostBody } : { pill: t.opt.words.table, about: t.opt.words.tableBody };
  if (key === "points") return { pill: value, about: t.opt.points.about(Number(value)) };
  if (key === "pack") return { pill: t.opt.pack.names[value] ?? value, about: "" };
  if (key === "rounds") return { pill: value, about: t.opt.rounds.about(Number(value)) };
  return { pill: value, about: "" };
}
/** An option's name ("Time", "Words"). */
export const optionLabel = (t: OnlineStrings, key: string) =>
  key === "tc" ? t.opt.tc.label : key === "words" ? t.opt.words.label : key === "points" ? t.opt.points.label : key === "pack" ? t.opt.pack.label : key === "rounds" ? t.opt.rounds.label : key;

export function fmtTime(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
