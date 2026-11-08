import type { Locale } from "@/lib/i18n";

export type LudoStrings = {
  help: string;
  friends: string;
  setupTitle: string;
  setupBots: string;
  setupFriends: string;
  players: (n: number) => string;
  start: string;
  you: string;
  /** Hops' friends, by character: 1 Hops, 2 Pip the duck, 3 Shelly the snail */
  names: [string, string, string, string];
  player: (n: number) => string;
  turnOf: (name: string) => string;
  tapRoll: string;
  passTo: (name: string) => string;
  rolling: (name: string) => string;
  pick: string;
  six: string;
  noMove: string;
  threeSixes: string;
  youCaptured: (victim: string) => string;
  captured: (by: string, victim: string) => string;
  lostToken: (by: string) => string;
  home: string;
  wins: (name: string) => string;
  fast: string;
  roll: string;
  captures: string;
  sixes: string;
  homeCount: string;
  resume: string;
  changePlayers: string;
  /** Online: what another player's roll did. */
  onlineRolled: (name: string, n: number) => string;
  onlineNoMove: (name: string) => string;
  onlineThree: (name: string) => string;
  onlineHopTakes: (name: string) => string;
  teach: {
    home: string;
    capture: (victim: string) => string;
    escape: string;
    out: string;
    safe: string;
    lane: string;
    ahead: string;
    only: string;
  };
};

export const ludoStrings: Record<Locale, LudoStrings> = {
  en: {
    help: "Roll a 6 to leave your pond. A 6 rolls again, but three 6s in a row lose the turn. Land on a rival to send it home; stars and start squares are safe. Exact roll to finish. First with all 4 home wins.",
    friends: "Friends",
    setupTitle: "Who's playing?",
    setupBots: "You against Hops and his pond friends.",
    setupFriends: "Pass the phone: everyone plays on this screen.",
    players: (n) => `${n} players`,
    start: "Start",
    you: "You",
    names: ["You", "Hops", "Pip", "Shelly"],
    player: (n) => `Player ${n}`,
    turnOf: (n) => `${n}'s turn`,
    tapRoll: "Your turn: tap the die!",
    passTo: (n) => `${n}: tap the die!`,
    rolling: (n) => `${n} is rolling…`,
    pick: "Tap a glowing token to move it.",
    six: "A six! Roll again!",
    noMove: "No move with that roll.",
    threeSixes: "Three sixes in a row: turn lost!",
    youCaptured: (v) => `Splash! ${v}'s token swims back to the pond!`,
    captured: (b, v) => `${b} sent ${v}'s token home!`,
    lostToken: (b) => `Oh no, ${b} sent your token home!`,
    home: "One more token home!",
    wins: (n) => `${n} wins!`,
    fast: "Fast",
    roll: "Roll the die",
    captures: "Captures",
    sixes: "Sixes",
    homeCount: "Home",
    resume: "Welcome back! Your game is right where you left it.",
    changePlayers: "Players",
    onlineRolled: (n, d) => `${n} rolled a ${d}.`,
    onlineNoMove: (n) => `${n} can't move with that roll.`,
    onlineThree: (n) => `Three sixes for ${n}: turn lost!`,
    onlineHopTakes: (n) => `${n} left, so I'll play their tokens!`,
    teach: {
      home: "Move this one: it reaches home with this exact roll!",
      capture: (v) =>
        `Move this one: it captures ${v}'s token and sends it back to the pond!`,
      escape:
        "This token is in danger. Move it to safety, where nobody can land on it.",
      out: "Get a new token out with your 6. More tokens on the path means more choices.",
      safe: "Land on the star: no one can capture you on a star or start square.",
      lane: "Move it into your home lane. Nobody else can go there, so it's safe.",
      ahead:
        "Move this one: it goes forward without landing in front of a rival.",
      only: "This is the only token that can move with this roll.",
    },
  },
  es: {
    help: "Saca un 6 para salir de tu charca. Con un 6 vuelves a tirar, pero tres 6 seguidos pierden el turno. Cae sobre un rival para mandarlo a casa; las estrellas y las salidas son seguras. Hace falta el número exacto para llegar. Gana quien meta sus 4 fichas.",
    friends: "Amigos",
    setupTitle: "¿Quién juega?",
    setupBots: "Tú contra Hops y sus amigos de la charca.",
    setupFriends: "Pasen el móvil: todos juegan en esta pantalla.",
    players: (n) => `${n} jugadores`,
    start: "Empezar",
    you: "Tú",
    names: ["Tú", "Hops", "Pip", "Shelly"],
    player: (n) => `Jugador ${n}`,
    turnOf: (n) => `Turno de ${n}`,
    tapRoll: "Te toca: ¡toca el dado!",
    passTo: (n) => `${n}: ¡toca el dado!`,
    rolling: (n) => `${n} tira el dado…`,
    pick: "Toca una ficha que brille para moverla.",
    six: "¡Un seis! ¡Tira otra vez!",
    noMove: "No hay movimiento con esa tirada.",
    threeSixes: "Tres seises seguidos: ¡pierdes el turno!",
    youCaptured: (v) =>
      `¡Splash! ¡La ficha de ${v} vuelve nadando a su charca!`,
    captured: (b, v) => `¡${b} mandó a casa una ficha de ${v}!`,
    lostToken: (b) => `¡Oh, no! ${b} mandó tu ficha a casa.`,
    home: "¡Otra ficha en casa!",
    wins: (n) => (n === "Tú" ? "¡Ganaste!" : `¡Gana ${n}!`),
    fast: "Rápido",
    roll: "Tirar el dado",
    captures: "Capturas",
    sixes: "Seises",
    homeCount: "En casa",
    resume: "¡Hola de nuevo! Tu partida sigue donde la dejaste.",
    changePlayers: "Jugadores",
    onlineRolled: (n, d) => `${n} sacó un ${d}.`,
    onlineNoMove: (n) => `${n} no puede mover con esa tirada.`,
    onlineThree: (n) => `¡Tres seises para ${n}: pierde el turno!`,
    onlineHopTakes: (n) => `${n} se fue, ¡así que muevo yo sus fichas!`,
    teach: {
      home: "Mueve esta: ¡llega a casa con esta tirada exacta!",
      capture: (v) =>
        `Mueve esta: ¡captura la ficha de ${v} y la manda de vuelta a su charca!`,
      escape:
        "Esta ficha está en peligro. Ponla a salvo, donde nadie pueda caer sobre ella.",
      out: "Saca una ficha nueva con tu 6. Más fichas en el camino, más opciones.",
      safe: "Cae en la estrella: nadie te puede capturar en una estrella o en una salida.",
      lane: "Métela en tu pasillo final. Nadie más puede entrar, así que está a salvo.",
      ahead: "Mueve esta: avanza sin quedar justo delante de un rival.",
      only: "Es la única ficha que puede moverse con esta tirada.",
    },
  },
  pt: {
    help: "Tire 6 para sair da sua lagoa. Com 6 você joga de novo, mas três 6 seguidos perdem a vez. Pare em cima de um rival para mandá-lo de volta; estrelas e casas de saída são seguras. É preciso o número exato para chegar. Vence quem levar as 4 peças para casa.",
    friends: "Amigos",
    setupTitle: "Quem vai jogar?",
    setupBots: "Você contra o Hops e os amigos da lagoa.",
    setupFriends: "Passe o celular: todos jogam nesta tela.",
    players: (n) => `${n} jogadores`,
    start: "Começar",
    you: "Você",
    names: ["Você", "Hops", "Pip", "Shelly"],
    player: (n) => `Jogador ${n}`,
    turnOf: (n) => `Vez de ${n}`,
    tapRoll: "Sua vez: toque no dado!",
    passTo: (n) => `${n}: toque no dado!`,
    rolling: (n) => `${n} está jogando o dado…`,
    pick: "Toque numa peça brilhando para movê-la.",
    six: "Um seis! Jogue de novo!",
    noMove: "Nenhum movimento com esse número.",
    threeSixes: "Três seis seguidos: perdeu a vez!",
    youCaptured: (v) => `Splash! A peça de ${v} volta nadando para a lagoa!`,
    captured: (b, v) => `${b} mandou uma peça de ${v} para casa!`,
    lostToken: (b) => `Ah não, ${b} mandou sua peça de volta!`,
    home: "Mais uma peça em casa!",
    wins: (n) => (n === "Você" ? "Você venceu!" : `${n} venceu!`),
    fast: "Rápido",
    roll: "Jogar o dado",
    captures: "Capturas",
    sixes: "Seis",
    homeCount: "Em casa",
    resume: "Que bom te ver! Sua partida está onde você parou.",
    changePlayers: "Jogadores",
    onlineRolled: (n, d) => `${n} tirou ${d}.`,
    onlineNoMove: (n) => `${n} não tem como mover com esse dado.`,
    onlineThree: (n) => `Três seis seguidos para ${n}: perdeu a vez!`,
    onlineHopTakes: (n) => `${n} saiu, então eu jogo com as peças dele!`,
    teach: {
      home: "Mova esta: ela chega em casa com esse número exato!",
      capture: (v) =>
        `Mova esta: ela captura a peça de ${v} e a manda de volta para a lagoa!`,
      escape:
        "Esta peça está em perigo. Leve-a para um lugar seguro, onde ninguém pode pará-la.",
      out: "Tire uma peça nova com o seu 6. Mais peças no caminho, mais opções.",
      safe: "Pare na estrela: ninguém pode capturar você numa estrela ou casa de saída.",
      lane: "Coloque-a na sua reta final. Ninguém mais entra lá, então ela está segura.",
      ahead: "Mova esta: ela avança sem parar logo à frente de um rival.",
      only: "Esta é a única peça que pode andar com esse número.",
    },
  },
  tr: {
    help: "Gölünden çıkmak için 6 at. 6 atınca tekrar atarsın, ama üst üste üç 6 sırayı kaybettirir. Rakibin üstüne gelirsen onu evine yollarsın; yıldızlar ve başlangıç kareleri güvenlidir. Bitirmek için tam sayı gerekir. Dört taşını ilk eve sokan kazanır.",
    friends: "Arkadaşlar",
    setupTitle: "Kimler oynuyor?",
    setupBots: "Sen, Hops ve göldeki arkadaşlarına karşı.",
    setupFriends: "Telefonu sırayla verin: herkes bu ekranda oynar.",
    players: (n) => `${n} oyuncu`,
    start: "Başla",
    you: "Sen",
    names: ["Sen", "Hops", "Pip", "Shelly"],
    player: (n) => `${n}. oyuncu`,
    turnOf: (n) => `Sıra: ${n}`,
    tapRoll: "Sıra sende: zara dokun!",
    passTo: (n) => `${n}: zara dokun!`,
    rolling: (n) => `${n} zar atıyor…`,
    pick: "Oynatmak için parlayan bir taşa dokun.",
    six: "Altı! Tekrar at!",
    noMove: "Bu zarla oynanacak hamle yok.",
    threeSixes: "Üst üste üç altı: sıra gitti!",
    youCaptured: (v) => `Şlap! ${v} taşı yüzerek gölüne dönüyor!`,
    captured: (b, v) => `${b}, ${v} taşını eve yolladı!`,
    lostToken: (b) => `Eyvah, ${b} taşını eve yolladı!`,
    home: "Bir taş daha evde!",
    wins: (n) => (n === "Sen" ? "Kazandın!" : `${n} kazandı!`),
    fast: "Hızlı",
    roll: "Zar at",
    captures: "Yakalama",
    sixes: "Altılar",
    homeCount: "Evde",
    resume: "Tekrar hoş geldin! Oyunun kaldığın yerde.",
    changePlayers: "Oyuncular",
    onlineRolled: (n, d) => `${n} ${d} attı.`,
    onlineNoMove: (n) => `${n} bu zarla oynayamıyor.`,
    onlineThree: (n) => `${n} üst üste üç 6 attı: sırası yandı!`,
    onlineHopTakes: (n) => `${n} ayrıldı, taşlarını artık ben oynuyorum!`,
    teach: {
      home: "Bunu oynat: bu zarla tam eve giriyor!",
      capture: (v) => `Bunu oynat: ${v} taşını yakalayıp gölüne geri yolluyor!`,
      escape:
        "Bu taş tehlikede. Kimsenin üstüne gelemeyeceği güvenli bir yere götür.",
      out: "6 ile yeni bir taş çıkar. Yolda ne kadar taş varsa o kadar seçeneğin olur.",
      safe: "Yıldıza gel: yıldızda ya da başlangıç karesinde kimse seni yakalayamaz.",
      lane: "Onu ev yoluna sok. Oraya başka kimse giremez, yani güvende.",
      ahead: "Bunu oynat: bir rakibin hemen önüne düşmeden ilerliyor.",
      only: "Bu zarla oynayabilen tek taş bu.",
    },
  },
  fr: {
    help: "Faites un 6 pour sortir de votre mare. Un 6 fait rejouer, mais trois 6 de suite font perdre le tour. Tombez sur un adversaire pour le renvoyer chez lui ; les étoiles et les cases de départ sont protégées. Il faut le nombre exact pour arriver. Le premier à rentrer ses 4 pions gagne.",
    friends: "Entre amis",
    setupTitle: "Qui joue ?",
    setupBots: "Vous contre Hops et ses amis de la mare.",
    setupFriends:
      "Passez-vous le téléphone : tout le monde joue sur cet écran.",
    players: (n) => `${n} joueurs`,
    start: "Commencer",
    you: "Vous",
    names: ["Vous", "Hops", "Pip", "Shelly"],
    player: (n) => `Joueur ${n}`,
    turnOf: (n) => `Au tour de ${n}`,
    tapRoll: "À vous : touchez le dé !",
    passTo: (n) => `${n} : touchez le dé !`,
    rolling: (n) => `${n} lance le dé…`,
    pick: "Touchez un pion qui brille pour l'avancer.",
    six: "Un six ! Rejouez !",
    noMove: "Aucun coup possible avec ce dé.",
    threeSixes: "Trois six de suite : tour perdu !",
    youCaptured: (v) =>
      `Plouf ! Le pion de ${v} retourne à la nage dans sa mare !`,
    captured: (b, v) => `${b} a renvoyé un pion de ${v} chez lui !`,
    lostToken: (b) => `Oh non, ${b} a renvoyé votre pion chez lui !`,
    home: "Encore un pion arrivé !",
    wins: (n) => (n === "Vous" ? "Gagné !" : `${n} gagne !`),
    fast: "Rapide",
    roll: "Lancer le dé",
    captures: "Prises",
    sixes: "Six",
    homeCount: "Arrivés",
    resume: "Re-bonjour ! Votre partie vous attend là où vous l'avez laissée.",
    changePlayers: "Joueurs",
    onlineRolled: (n, d) => `${n} a fait ${d}.`,
    onlineNoMove: (n) => `${n} ne peut pas jouer avec ce lancer.`,
    onlineThree: (n) => `Trois 6 d'affilée pour ${n} : tour perdu !`,
    onlineHopTakes: (n) => `${n} est parti, je joue ses pions !`,
    teach: {
      home: "Avancez celui-ci : il arrive pile avec ce dé !",
      capture: (v) =>
        `Avancez celui-ci : il prend le pion de ${v} et le renvoie dans sa mare !`,
      escape:
        "Ce pion est en danger. Mettez-le à l'abri, là où personne ne peut tomber dessus.",
      out: "Sortez un nouveau pion avec votre 6. Plus de pions en route, plus de choix.",
      safe: "Posez-vous sur l'étoile : personne ne peut vous prendre sur une étoile ou une case de départ.",
      lane: "Faites-le entrer dans votre allée finale. Personne d'autre n'y va, il est à l'abri.",
      ahead:
        "Avancez celui-ci : il progresse sans s'arrêter juste devant un adversaire.",
      only: "C'est le seul pion qui peut bouger avec ce dé.",
    },
  },
  de: {
    help: "Würfle eine 6, um deinen Teich zu verlassen. Eine 6 darf nochmal, aber drei 6er hintereinander kosten den Zug. Landest du auf einem Gegner, muss er zurück; Sterne und Startfelder sind sicher. Ins Ziel nur mit genauer Zahl. Wer zuerst alle 4 Figuren im Ziel hat, gewinnt.",
    friends: "Freunde",
    setupTitle: "Wer spielt mit?",
    setupBots: "Du gegen Hops und seine Teichfreunde.",
    setupFriends:
      "Reicht das Handy weiter: alle spielen auf diesem Bildschirm.",
    players: (n) => `${n} Spieler`,
    start: "Los",
    you: "Du",
    names: ["Du", "Hops", "Pip", "Shelly"],
    player: (n) => `Spieler ${n}`,
    turnOf: (n) => `${n} ist dran`,
    tapRoll: "Du bist dran: tipp auf den Würfel!",
    passTo: (n) => `${n}: tipp auf den Würfel!`,
    rolling: (n) => `${n} würfelt…`,
    pick: "Tippe auf eine leuchtende Figur, um sie zu ziehen.",
    six: "Eine Sechs! Nochmal würfeln!",
    noMove: "Mit dieser Zahl geht kein Zug.",
    threeSixes: "Drei Sechsen hintereinander: Zug verloren!",
    youCaptured: (v) => `Platsch! ${v}s Figur schwimmt zurück in den Teich!`,
    captured: (b, v) => `${b} hat eine Figur von ${v} zurückgeschickt!`,
    lostToken: (b) => `Oh nein, ${b} hat deine Figur zurückgeschickt!`,
    home: "Noch eine Figur im Ziel!",
    wins: (n) => (n === "Du" ? "Gewonnen!" : `${n} gewinnt!`),
    fast: "Schnell",
    roll: "Würfeln",
    captures: "Geschlagen",
    sixes: "Sechsen",
    homeCount: "Im Ziel",
    resume: "Willkommen zurück! Dein Spiel wartet, wo du aufgehört hast.",
    changePlayers: "Spieler",
    onlineRolled: (n, d) => `${n} hat eine ${d} gewürfelt.`,
    onlineNoMove: (n) => `${n} kann mit diesem Wurf nicht ziehen.`,
    onlineThree: (n) => `Drei Sechsen für ${n}: Zug verloren!`,
    onlineHopTakes: (n) => `${n} ist weg, ich spiele jetzt die Figuren weiter!`,
    teach: {
      home: "Zieh diese: mit genau dieser Zahl kommt sie ins Ziel!",
      capture: (v) =>
        `Zieh diese: sie schlägt die Figur von ${v} und schickt sie zurück in den Teich!`,
      escape:
        "Diese Figur ist in Gefahr. Bring sie in Sicherheit, wo niemand auf ihr landen kann.",
      out: "Bring mit deiner 6 eine neue Figur raus. Mehr Figuren auf dem Weg heißt mehr Auswahl.",
      safe: "Lande auf dem Stern: auf Sternen und Startfeldern kann dich niemand schlagen.",
      lane: "Zieh sie in deine Zielgerade. Da kommt sonst keiner hin, sie ist sicher.",
      ahead:
        "Zieh diese: sie kommt voran, ohne direkt vor einem Gegner zu landen.",
      only: "Das ist die einzige Figur, die mit dieser Zahl ziehen kann.",
    },
  },
  it: {
    help: "Tira un 6 per uscire dallo stagno. Con un 6 tiri ancora, ma tre 6 di fila ti fanno perdere il turno. Se finisci su un avversario, lo rimandi a casa; le stelle e le caselle di partenza sono sicure. Per arrivare in fondo serve il numero esatto. Vince chi porta a casa tutte e 4 le pedine per primo.",
    friends: "Amici",
    setupTitle: "Chi gioca?",
    setupBots: "Tu contro Hops e i suoi amici dello stagno.",
    setupFriends: "Passatevi il telefono: giocate tutti su questo schermo.",
    players: (n) => `${n} giocatori`,
    start: "Inizia",
    you: "Tu",
    names: ["Tu", "Hops", "Pip", "Shelly"],
    player: (n) => `Giocatore ${n}`,
    turnOf: (n) => `Turno di ${n}`,
    tapRoll: "Tocca a te: tocca il dado!",
    passTo: (n) => `${n}: tocca il dado!`,
    rolling: (n) => `${n} sta tirando…`,
    pick: "Tocca una pedina luminosa per muoverla.",
    six: "Un sei! Tira ancora!",
    noMove: "Con questo tiro non puoi muoverti.",
    threeSixes: "Tre sei di fila: turno perso!",
    youCaptured: (v) => `Splash! La pedina di ${v} torna a nuoto allo stagno!`,
    captured: (b, v) => `${b} ha rimandato a casa la pedina di ${v}!`,
    lostToken: (b) => `Oh no, ${b} ha rimandato a casa la tua pedina!`,
    home: "Un’altra pedina a casa!",
    wins: (n) => `${n} vince!`,
    fast: "Veloce",
    roll: "Tira il dado",
    captures: "Catture",
    sixes: "Sei",
    homeCount: "A casa",
    resume: "Bentornato! La tua partita è esattamente dove l’avevi lasciata.",
    changePlayers: "Giocatori",
    onlineRolled: (n, d) => `${n} ha fatto ${d}.`,
    onlineNoMove: (n) => `${n} non può muoversi con questo tiro.`,
    onlineThree: (n) => `Tre sei per ${n}: turno perso!`,
    onlineHopTakes: (n) => `${n} è uscito, quindi gioco io le sue pedine!`,
    teach: {
      home: "Muovi questa: con questo tiro esatto arriva a casa!",
      capture: (v) =>
        `Muovi questa: cattura la pedina di ${v} e la rimanda allo stagno!`,
      escape:
        "Questa pedina è in pericolo. Portala al sicuro, dove nessuno può raggiungerla.",
      out: "Fai uscire una nuova pedina con il tuo 6. Più pedine in gioco, più scelte hai.",
      safe: "Fermati sulla stella: nessuno può catturarti su una stella o su una casella di partenza.",
      lane: "Portala nel tuo corridoio finale. Nessun altro può entrarci, quindi è al sicuro.",
      ahead:
        "Muovi questa: avanza senza fermarsi davanti a un avversario.",
      only: "Questa è l’unica pedina che può muoversi con questo tiro.",
    },
  },
  pl: {
    help: "Wyrzuć 6, żeby wyprowadzić pionek ze stawu. Szóstka daje kolejny rzut, ale trzy szóstki z rzędu kończą kolejkę. Wejdź na pole rywala, a odeślesz jego pionek do domu. Gwiazdy i pola startowe są bezpieczne. Do mety trzeba dojść dokładnym rzutem. Wygrywa ten, kto pierwszy wprowadzi do domu wszystkie 4 pionki.",
    friends: "Znajomi",
    setupTitle: "Kto gra?",
    setupBots: "Ty kontra Hops i jego koledzy ze stawu.",
    setupFriends: "Podawajcie sobie telefon: wszyscy grają na tym ekranie.",
    players: (n) => `Gracze: ${n}`,
    start: "Start",
    you: "Ty",
    names: ["Ty", "Hops", "Pip", "Shelly"],
    player: (n) => `Gracz ${n}`,
    turnOf: (n) => `Ruch: ${n}`,
    tapRoll: "Twoja kolej: rzuć kostką!",
    passTo: (n) => `${n}: rzuć kostką!`,
    rolling: (n) => `Rzuca: ${n}…`,
    pick: "Dotknij świecącego pionka, żeby nim ruszyć.",
    six: "Szóstka! Rzucasz jeszcze raz!",
    noMove: "Z tym rzutem nie ma ruchu.",
    threeSixes: "Trzy szóstki z rzędu: tracisz kolejkę!",
    youCaptured: (v) => `Plusk! ${v} traci pionka i wraca do stawu!`,
    captured: (b, v) => `${b} zbija! ${v} traci pionka.`,
    lostToken: (b) => `Ojej, ${b} zbija twojego pionka!`,
    home: "Kolejny pionek w domu!",
    wins: (n) => `${n} wygrywa!`,
    fast: "Szybko",
    roll: "Rzuć kostką",
    captures: "Zbicia",
    sixes: "Szóstki",
    homeCount: "W domu",
    resume: "Witaj z powrotem! Gra czeka dokładnie tam, gdzie stanęła.",
    changePlayers: "Gracze",
    onlineRolled: (n, d) => `${n} wyrzuca ${d}.`,
    onlineNoMove: (n) => `${n} nie ma ruchu.`,
    onlineThree: (n) => `Trzy szóstki: ${n} traci kolejkę!`,
    onlineHopTakes: (n) => `${n} wychodzi z gry, więc zagram jego pionkami!`,
    teach: {
      home: "Ruszaj tym: dojdzie do domu dokładnie z tym rzutem!",
      capture: (v) =>
        `Ruszaj tym: zbijesz pionek rywala (${v}) i odeślesz go do stawu!`,
      escape:
        "Ten pionek jest zagrożony. Przenieś go w bezpieczne miejsce, gdzie nikt na niego nie wejdzie.",
      out: "Wyprowadź nowy pionek szóstką. Im więcej pionków na planszy, tym większy wybór.",
      safe: "Stań na gwieździe: na gwieździe i polu startowym nikt cię nie zbije.",
      lane: "Wprowadź go na ścieżkę domową. Nikt inny tam nie wejdzie, więc jest bezpieczny.",
      ahead:
        "Ruszaj tym: pójdzie naprzód i nie stanie tuż przed rywalem.",
      only: "Tylko ten pionek może się ruszyć z tym rzutem.",
    },
  },
};
