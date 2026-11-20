import type { Locale } from "@/lib/i18n";
import type { LessonKind } from "./engine";

/** Ping Pong text beyond the shared vs-Hops strings. Hops is speaking in `hop` and `teach`. */
export type PingStrings = {
  help: string;
  helpDesk: string;
  help2p: string;
  help2pDesk: string;
  helpOnline: string;
  start: string;
  startDesk: string;
  start2p: string;
  start2pDesk: string;
  paused: string;
  pause: string;
  resume: string;
  you: string;
  hop: string;
  p1: string;
  p2: string;
  /** Who serves. */
  serveYou: string;
  serveYouDesk: string;
  serveHop: string;
  serveP: (n: 1 | 2) => string;
  serveThem: (name: string) => string;
  deuce: string;
  gamePoint: string;
  rally: (n: number) => string;
  longest: string;
  score: string;
  /** The score on the end card, e.g. "11–7". */
  quips: {
    start: string[];
    /** You won a point (Hops is a bit rattled). */
    yourPoint: string[];
    /** Hops won a point. */
    hopPoint: string[];
    longRally: string[];
    fast: string[];
    spin: string[];
    deuce: string;
    yourGamePoint: string;
    hopGamePoint: string;
    p1Point: string;
    p2Point: string;
  };
  teach: {
    hello: string;
    practice: string;
  } & Record<LessonKind, string>;
};

export const pingStrings: Record<Locale, PingStrings> = {
  en: {
    help: "Drag anywhere to move your paddle. Hit the ball with the paddle's edge for an angle, and swipe as you hit to curve it. First to 11, win by 2.",
    helpDesk:
      "Move the mouse (or W/S, ↑/↓) to slide your paddle. The edge of the paddle sends the ball at an angle; moving as you hit curves it. First to 11, win by 2.",
    help2p:
      "Player 1 drags in the bottom half, player 2 in the top half. First to 11, win by 2.",
    help2pDesk:
      "Player 1 (left): W and S. Player 2 (right): ↑ and ↓. First to 11, win by 2.",
    helpOnline:
      "Drag to move your paddle. The table serves automatically. First to 11, win by 2.",
    start: "Tap to start",
    startDesk: "Click or press Space to start",
    start2p: "Tap to start: P1 bottom, P2 top",
    start2pDesk: "Press Space: P1 W/S · P2 ↑/↓",
    paused: "Paused: tap to carry on",
    pause: "Pause",
    resume: "Play",
    you: "You",
    hop: "Hops",
    p1: "P1",
    p2: "P2",
    serveYou: "Your serve: tap to serve",
    serveYouDesk: "Your serve: click or Space",
    serveHop: "Hops serves",
    serveP: (n) => `Player ${n} serves`,
    serveThem: (name) => `${name} serves`,
    deuce: "Deuce!",
    gamePoint: "Game point",
    rally: (n) => `Rally ${n}`,
    longest: "Longest rally",
    score: "Score",
    quips: {
      start: [
        "Ready? I've been practising all week!",
        "Let's rally!",
        "Best paddle in the building, that's me.",
      ],
      yourPoint: [
        "Hey! Nice shot!",
        "I didn't even see that one!",
        "Ooh, that edge was sneaky.",
      ],
      hopPoint: [
        "Hehe, my point!",
        "Too fast for you?",
        "Out! Somebody fetch that.",
      ],
      longRally: [
        "What a rally!",
        "Keep it going!",
        "My arms are getting tired!",
      ],
      fast: ["Whoa, it's flying now!", "Faster and faster!"],
      spin: ["Ooh, curvy!", "Look at it bend!"],
      deuce: "Deuce! Two points in a row wins it now.",
      yourGamePoint: "Game point for you… careful!",
      hopGamePoint: "Game point for me! Hehe.",
      p1Point: "Point to player 1!",
      p2Point: "Point to player 2!",
    },
    teach: {
      hello:
        "I'll show you where the ball will arrive and where to put your paddle. Watch the glowing spot!",
      practice:
        "Teach me was on, so this game was practice: it doesn't count for wins.",
      serve:
        "Your serve! Tap to serve. Moving your paddle as you serve puts a little curve on it.",
      wall: "It bounces off the side rail first. Wait at the glowing spot, not where the ball is heading now.",
      curve:
        "The ball is spinning, so it curves. Meet it at the glowing spot, not on its straight line.",
      edge: "Get to the ghost paddle: the ball hits your paddle's edge and flies off away from me.",
      middle:
        "Line up under the ball and hit it back with the middle of your paddle.",
      ready:
        "The ball is on its way to me. Slide back to the middle so you're ready for my shot.",
    },
  },
  es: {
    help: "Arrastra en cualquier parte para mover la paleta. Golpea con el borde para dar ángulo y desliza al golpear para darle efecto. Gana quien llegue a 11 con 2 de ventaja.",
    helpDesk:
      "Mueve el ratón (o W/S, ↑/↓) para deslizar la paleta. El borde da ángulo a la bola; moverte al golpear le da efecto. A 11 puntos, con 2 de ventaja.",
    help2p:
      "El jugador 1 arrastra en la mitad de abajo y el jugador 2 en la de arriba. A 11 puntos, con 2 de ventaja.",
    help2pDesk:
      "Jugador 1 (izquierda): W y S. Jugador 2 (derecha): ↑ y ↓. A 11 puntos, con 2 de ventaja.",
    helpOnline:
      "Arrastra para mover la paleta. La mesa saca sola. A 11 puntos, con 2 de ventaja.",
    start: "Toca para empezar",
    startDesk: "Haz clic o pulsa Espacio para empezar",
    start2p: "Toca para empezar: J1 abajo, J2 arriba",
    start2pDesk: "Pulsa Espacio: J1 W/S · J2 ↑/↓",
    paused: "En pausa: toca para seguir",
    pause: "Pausa",
    resume: "Jugar",
    you: "Tú",
    hop: "Hops",
    p1: "J1",
    p2: "J2",
    serveYou: "Tu saque: toca para sacar",
    serveYouDesk: "Tu saque: clic o Espacio",
    serveHop: "Saca Hops",
    serveP: (n) => `Saca el jugador ${n}`,
    serveThem: (name) => `Saca ${name}`,
    deuce: "¡Iguales!",
    gamePoint: "Punto de partido",
    rally: (n) => `Peloteo ${n}`,
    longest: "Peloteo más largo",
    score: "Marcador",
    quips: {
      start: [
        "¿Listo? ¡He entrenado toda la semana!",
        "¡A pelotear!",
        "La mejor pala del pabellón, esa soy yo.",
      ],
      yourPoint: [
        "¡Eh! ¡Buen golpe!",
        "¡Ni la vi pasar!",
        "Uy, ese borde fue astuto.",
      ],
      hopPoint: ["¡Jeje, punto mío!", "¿Demasiado rápido?", "¡Fuera! Que alguien la recoja."],
      longRally: ["¡Qué peloteo!", "¡Sigue, sigue!", "¡Me cansan los brazos!"],
      fast: ["¡Uau, ya vuela!", "¡Cada vez más rápido!"],
      spin: ["¡Uy, cómo gira!", "¡Mira cómo se curva!"],
      deuce: "¡Iguales! Ahora gana quien sume dos seguidos.",
      yourGamePoint: "Punto de partido para ti… ¡cuidado!",
      hopGamePoint: "¡Punto de partido para mí! Jeje.",
      p1Point: "¡Punto para el jugador 1!",
      p2Point: "¡Punto para el jugador 2!",
    },
    teach: {
      hello:
        "Te enseño dónde llegará la bola y dónde poner la paleta. ¡Mira el punto que brilla!",
      practice:
        "Enséñame estaba activado, así que fue una práctica: no cuenta como victoria.",
      serve:
        "¡Tu saque! Toca para sacar. Si mueves la paleta al sacar, la bola sale con un poco de efecto.",
      wall: "Primero rebota en el borde lateral. Espera en el punto que brilla, no donde va ahora la bola.",
      curve:
        "La bola lleva efecto y se curva. Recíbela en el punto que brilla, no en su línea recta.",
      edge: "Ve a la paleta fantasma: la bola tocará el borde de tu paleta y saldrá lejos de mí.",
      middle:
        "Ponte debajo de la bola y devuélvela con el centro de la paleta.",
      ready:
        "La bola viene hacia mí. Vuelve al centro para estar listo para mi golpe.",
    },
  },
  pt: {
    help: "Arraste em qualquer lugar para mover a raquete. Bata com a borda para dar ângulo e deslize ao bater para dar efeito. Ganha quem fizer 11 com 2 de vantagem.",
    helpDesk:
      "Mova o mouse (ou W/S, ↑/↓) para deslizar a raquete. A borda manda a bola em ângulo; mexer ao bater dá efeito. Até 11, com 2 de vantagem.",
    help2p:
      "O jogador 1 arrasta na metade de baixo e o jogador 2 na de cima. Até 11, com 2 de vantagem.",
    help2pDesk:
      "Jogador 1 (esquerda): W e S. Jogador 2 (direita): ↑ e ↓. Até 11, com 2 de vantagem.",
    helpOnline:
      "Arraste para mover a raquete. A mesa saca sozinha. Até 11, com 2 de vantagem.",
    start: "Toque para começar",
    startDesk: "Clique ou aperte Espaço para começar",
    start2p: "Toque para começar: J1 embaixo, J2 em cima",
    start2pDesk: "Aperte Espaço: J1 W/S · J2 ↑/↓",
    paused: "Pausado: toque para continuar",
    pause: "Pausar",
    resume: "Jogar",
    you: "Você",
    hop: "Hops",
    p1: "J1",
    p2: "J2",
    serveYou: "Seu saque: toque para sacar",
    serveYouDesk: "Seu saque: clique ou Espaço",
    serveHop: "Hops saca",
    serveP: (n) => `Jogador ${n} saca`,
    serveThem: (name) => `${name} saca`,
    deuce: "Empate em 10!",
    gamePoint: "Set point",
    rally: (n) => `Rali ${n}`,
    longest: "Maior rali",
    score: "Placar",
    quips: {
      start: [
        "Pronto? Treinei a semana toda!",
        "Vamos trocar bolas!",
        "A melhor raquete do ginásio sou eu.",
      ],
      yourPoint: [
        "Ei! Que golpe!",
        "Nem vi passar!",
        "Opa, essa borda foi esperta.",
      ],
      hopPoint: [
        "Hehe, ponto meu!",
        "Rápido demais?",
        "Fora! Alguém vai buscar essa.",
      ],
      longRally: ["Que rali!", "Continua!", "Meus braços estão cansando!"],
      fast: ["Uau, agora está voando!", "Cada vez mais rápido!"],
      spin: ["Opa, que curva!", "Olha ela fazendo curva!"],
      deuce: "Empate! Agora vence quem fizer dois pontos seguidos.",
      yourGamePoint: "Set point pra você… cuidado!",
      hopGamePoint: "Set point pra mim! Hehe.",
      p1Point: "Ponto do jogador 1!",
      p2Point: "Ponto do jogador 2!",
    },
    teach: {
      hello:
        "Vou mostrar onde a bola vai chegar e onde pôr a raquete. Olhe o ponto brilhando!",
      practice:
        "O Me ensina estava ligado, então foi um treino: não conta como vitória.",
      serve:
        "Seu saque! Toque para sacar. Mexer a raquete ao sacar dá um pouco de efeito na bola.",
      wall: "Ela bate na borda lateral primeiro. Espere no ponto brilhando, não para onde a bola vai agora.",
      curve:
        "A bola está com efeito e faz curva. Pegue-a no ponto brilhando, não na linha reta.",
      edge: "Vá até a raquete fantasma: a bola bate na borda da sua raquete e voa para longe de mim.",
      middle: "Fique embaixo da bola e devolva com o meio da raquete.",
      ready:
        "A bola está vindo para mim. Volte para o meio para estar pronto para o meu golpe.",
    },
  },
  tr: {
    help: "Raketini oynatmak için herhangi bir yere sürükle. Açı vermek için topa raketin kenarıyla vur, vururken kaydırırsan top falso alır. 2 sayı farkla 11'e ulaşan kazanır.",
    helpDesk:
      "Raketini kaydırmak için fareyi (ya da W/S, ↑/↓) oynat. Raketin kenarı topa açı verir; vururken hareket edersen falso olur. 2 farkla 11'e ulaşan kazanır.",
    help2p:
      "1. oyuncu alt yarıda, 2. oyuncu üst yarıda sürükler. 2 farkla 11'e ulaşan kazanır.",
    help2pDesk:
      "1. oyuncu (sol): W ve S. 2. oyuncu (sağ): ↑ ve ↓. 2 farkla 11'e ulaşan kazanır.",
    helpOnline:
      "Raketini oynatmak için sürükle. Masa servisi kendisi atar. 2 farkla 11'e ulaşan kazanır.",
    start: "Başlamak için dokun",
    startDesk: "Başlamak için tıkla ya da Boşluk'a bas",
    start2p: "Başlamak için dokun: 1. oyuncu altta, 2. üstte",
    start2pDesk: "Boşluk'a bas: 1. oyuncu W/S · 2. oyuncu ↑/↓",
    paused: "Durakladı: devam etmek için dokun",
    pause: "Duraklat",
    resume: "Oyna",
    you: "Sen",
    hop: "Hops",
    p1: "O1",
    p2: "O2",
    serveYou: "Servis sende: dokun",
    serveYouDesk: "Servis sende: tıkla ya da Boşluk",
    serveHop: "Servis Hops'ta",
    serveP: (n) => `Servis ${n}. oyuncuda`,
    serveThem: (name) => `Servis ${name}'da`,
    deuce: "Düs!",
    gamePoint: "Oyun sayısı",
    rally: (n) => `Ralli ${n}`,
    longest: "En uzun ralli",
    score: "Skor",
    quips: {
      start: [
        "Hazır mısın? Bütün hafta çalıştım!",
        "Vırak! Haydi ralliye!",
        "Salonun en iyi raketi benim.",
      ],
      yourPoint: [
        "Hey! Güzel vuruş!",
        "Onu görmedim bile!",
        "Vay, o kenar vuruşu sinsiydi.",
      ],
      hopPoint: ["Hehe, sayı benim!", "Fazla mı hızlıydı?", "Dışarı! Biri onu getirsin."],
      longRally: ["Ne ralli ama!", "Devam, devam!", "Kollarım yoruldu!"],
      fast: ["Vay, top uçuyor artık!", "Gittikçe hızlanıyor!"],
      spin: ["Vay, ne falso!", "Bak nasıl dönüyor!"],
      deuce: "Düs! Artık üst üste iki sayı alan kazanır.",
      yourGamePoint: "Oyun sayısı sende… dikkat!",
      hopGamePoint: "Oyun sayısı bende! Hehe.",
      p1Point: "Sayı 1. oyuncunun!",
      p2Point: "Sayı 2. oyuncunun!",
    },
    teach: {
      hello:
        "Topun nereye geleceğini ve raketini nereye koyacağını göstereceğim. Parlayan noktayı izle!",
      practice:
        "Öğret açıktı, bu yüzden bu oyun antrenmandı: galibiyet sayılmaz.",
      serve:
        "Servis sende! Atmak için dokun. Servis atarken raketini oynatırsan top biraz falso alır.",
      wall: "Top önce yan kenardan seker. Topun şimdi gittiği yerde değil, parlayan noktada bekle.",
      curve:
        "Top falsolu, yani kavis çiziyor. Onu düz çizgisinde değil, parlayan noktada karşıla.",
      edge: "Hayalet rakete git: top raketinin kenarına çarpıp benden uzağa uçar.",
      middle: "Topun altına geç ve raketin ortasıyla geri gönder.",
      ready: "Top bana geliyor. Vuruşuma hazır olmak için ortaya dön.",
    },
  },
  fr: {
    help: "Glissez n'importe où pour bouger la raquette. Frappez avec le bord pour donner un angle, et glissez en frappant pour lui donner de l'effet. Premier à 11, avec 2 points d'écart.",
    helpDesk:
      "Bougez la souris (ou W/S, ↑/↓) pour faire glisser la raquette. Le bord donne un angle ; bouger en frappant donne de l'effet. Premier à 11, avec 2 points d'écart.",
    help2p:
      "Le joueur 1 glisse dans la moitié du bas, le joueur 2 dans celle du haut. Premier à 11, avec 2 points d'écart.",
    help2pDesk:
      "Joueur 1 (gauche) : W et S. Joueur 2 (droite) : ↑ et ↓. Premier à 11, avec 2 points d'écart.",
    helpOnline:
      "Glissez pour bouger la raquette. La table sert toute seule. Premier à 11, avec 2 points d'écart.",
    start: "Touchez pour commencer",
    startDesk: "Cliquez ou appuyez sur Espace pour commencer",
    start2p: "Touchez pour commencer : J1 en bas, J2 en haut",
    start2pDesk: "Espace : J1 W/S · J2 ↑/↓",
    paused: "En pause : touchez pour reprendre",
    pause: "Pause",
    resume: "Jouer",
    you: "Vous",
    hop: "Hops",
    p1: "J1",
    p2: "J2",
    serveYou: "À vous de servir : touchez",
    serveYouDesk: "À vous de servir : clic ou Espace",
    serveHop: "Hops sert",
    serveP: (n) => `Le joueur ${n} sert`,
    serveThem: (name) => `${name} sert`,
    deuce: "Égalité !",
    gamePoint: "Balle de match",
    rally: (n) => `Échange ${n}`,
    longest: "Plus long échange",
    score: "Score",
    quips: {
      start: [
        "Prêt ? Je me suis entraîné toute la semaine !",
        "À vos raquettes !",
        "La meilleure raquette de la salle, c'est moi.",
      ],
      yourPoint: [
        "Hé ! Joli coup !",
        "Je ne l'ai même pas vue !",
        "Oh, ce bord de raquette, quelle ruse.",
      ],
      hopPoint: [
        "Hihi, point pour moi !",
        "Trop rapide ?",
        "Faute ! Quelqu'un peut aller la chercher ?",
      ],
      longRally: ["Quel échange !", "On continue !", "J'ai mal aux bras !"],
      fast: ["Ouah, elle file maintenant !", "De plus en plus vite !"],
      spin: ["Oh, quel effet !", "Regardez-la tourner !"],
      deuce: "Égalité ! Il faut maintenant deux points d'affilée.",
      yourGamePoint: "Balle de match pour vous… attention !",
      hopGamePoint: "Balle de match pour moi ! Hihi.",
      p1Point: "Point pour le joueur 1 !",
      p2Point: "Point pour le joueur 2 !",
    },
    teach: {
      hello:
        "Je vous montre où la balle va arriver et où placer la raquette. Regardez le point lumineux !",
      practice:
        "Apprends-moi était activé : cette partie était un entraînement et ne compte pas comme victoire.",
      serve:
        "À vous de servir ! Touchez pour servir. Bouger la raquette en servant donne un peu d'effet.",
      wall: "Elle rebondit d'abord sur le bord. Attendez au point lumineux, pas là où va la balle maintenant.",
      curve:
        "La balle a de l'effet, elle tourne. Prenez-la au point lumineux, pas sur sa ligne droite.",
      edge: "Allez sur la raquette fantôme : la balle touche le bord de votre raquette et part loin de moi.",
      middle:
        "Placez-vous sous la balle et renvoyez-la avec le milieu de la raquette.",
      ready:
        "La balle vient vers moi. Revenez au centre pour être prêt pour mon coup.",
    },
  },
  de: {
    help: "Wisch irgendwo, um deinen Schläger zu bewegen. Triff den Ball mit der Kante für einen Winkel, und wisch beim Schlag für Effet. Wer zuerst 11 hat, mit 2 Punkten Vorsprung, gewinnt.",
    helpDesk:
      "Beweg die Maus (oder W/S, ↑/↓), um den Schläger zu schieben. Die Kante schickt den Ball schräg; Bewegung beim Schlag gibt Effet. Bis 11, mit 2 Punkten Vorsprung.",
    help2p:
      "Spieler 1 wischt in der unteren Hälfte, Spieler 2 in der oberen. Bis 11, mit 2 Punkten Vorsprung.",
    help2pDesk:
      "Spieler 1 (links): W und S. Spieler 2 (rechts): ↑ und ↓. Bis 11, mit 2 Punkten Vorsprung.",
    helpOnline:
      "Wisch, um den Schläger zu bewegen. Der Tisch schlägt von selbst auf. Bis 11, mit 2 Punkten Vorsprung.",
    start: "Tippen zum Starten",
    startDesk: "Klicken oder Leertaste zum Starten",
    start2p: "Tippen zum Starten: S1 unten, S2 oben",
    start2pDesk: "Leertaste: S1 W/S · S2 ↑/↓",
    paused: "Pause: tippen zum Weiterspielen",
    pause: "Pause",
    resume: "Weiter",
    you: "Du",
    hop: "Hops",
    p1: "S1",
    p2: "S2",
    serveYou: "Dein Aufschlag: tippen",
    serveYouDesk: "Dein Aufschlag: Klick oder Leertaste",
    serveHop: "Hops schlägt auf",
    serveP: (n) => `Spieler ${n} schlägt auf`,
    serveThem: (name) => `${name} schlägt auf`,
    deuce: "Einstand!",
    gamePoint: "Satzball",
    rally: (n) => `Ballwechsel ${n}`,
    longest: "Längster Ballwechsel",
    score: "Stand",
    quips: {
      start: [
        "Bereit? Ich hab die ganze Woche geübt!",
        "Auf zum Ballwechsel!",
        "Der beste Schläger in der Halle, das bin ich.",
      ],
      yourPoint: [
        "Hey! Toller Schlag!",
        "Den hab ich gar nicht gesehen!",
        "Oh, die Kante war gemein.",
      ],
      hopPoint: [
        "Hihi, mein Punkt!",
        "Zu schnell für dich?",
        "Aus! Holt den mal jemand?",
      ],
      longRally: [
        "Was für ein Ballwechsel!",
        "Weiter so!",
        "Mir werden die Arme müde!",
      ],
      fast: ["Wow, jetzt fliegt er!", "Immer schneller!"],
      spin: ["Oh, was für ein Effet!", "Schau, wie er kurvt!"],
      deuce: "Einstand! Jetzt gewinnt, wer zwei Punkte in Folge macht.",
      yourGamePoint: "Satzball für dich … Vorsicht!",
      hopGamePoint: "Satzball für mich! Hihi.",
      p1Point: "Punkt für Spieler 1!",
      p2Point: "Punkt für Spieler 2!",
    },
    teach: {
      hello:
        "Ich zeige dir, wo der Ball ankommt und wo dein Schläger hinmuss. Achte auf den leuchtenden Punkt!",
      practice:
        "„Zeig's mir“ war an, also war dieses Spiel Training: Es zählt nicht als Sieg.",
      serve:
        "Dein Aufschlag! Tippen zum Aufschlagen. Bewegst du dabei den Schläger, bekommt der Ball etwas Effet.",
      wall: "Er prallt zuerst von der Seitenbande ab. Warte am leuchtenden Punkt, nicht dort, wo der Ball gerade hinfliegt.",
      curve:
        "Der Ball hat Effet und fliegt eine Kurve. Nimm ihn am leuchtenden Punkt, nicht auf seiner geraden Linie.",
      edge: "Geh zum Geisterschläger: Der Ball trifft deine Schlägerkante und fliegt weg von mir.",
      middle:
        "Stell dich unter den Ball und spiel ihn mit der Schlägermitte zurück.",
      ready:
        "Der Ball fliegt zu mir. Geh zurück in die Mitte, dann bist du für meinen Schlag bereit.",
    },
  },
  it: {
    help: "Trascina ovunque per muovere la racchetta. Colpisci la palla con il bordo della racchetta per darle un angolo e fai scivolare il dito mentre colpisci per farla curvare. Vince chi arriva a 11 con 2 punti di scarto.",
    helpDesk:
      "Muovi il mouse (o usa W/S, ↑/↓) per spostare la racchetta. Il bordo della racchetta manda la palla in diagonale; se ti muovi mentre colpisci, la palla curva. Vince chi arriva a 11 con 2 punti di scarto.",
    help2p:
      "Il giocatore 1 trascina nella metà bassa, il giocatore 2 in quella alta. Vince chi arriva a 11 con 2 punti di scarto.",
    help2pDesk:
      "Giocatore 1 (sinistra): W e S. Giocatore 2 (destra): ↑ e ↓. Vince chi arriva a 11 con 2 punti di scarto.",
    helpOnline:
      "Trascina per muovere la racchetta. Il servizio parte in automatico. Vince chi arriva a 11 con 2 punti di scarto.",
    start: "Tocca per iniziare",
    startDesk: "Clicca o premi Spazio per iniziare",
    start2p: "Tocca per iniziare: G1 in basso, G2 in alto",
    start2pDesk: "Premi Spazio: G1 W/S · G2 ↑/↓",
    paused: "In pausa: tocca per riprendere",
    pause: "Pausa",
    resume: "Gioca",
    you: "Tu",
    hop: "Hops",
    p1: "G1",
    p2: "G2",
    serveYou: "Servi tu: tocca per servire",
    serveYouDesk: "Servi tu: clicca o premi Spazio",
    serveHop: "Serve Hops",
    serveP: (n) => `Serve il giocatore ${n}`,
    serveThem: (name) => `Serve ${name}`,
    deuce: "Parità!",
    gamePoint: "Punto game",
    rally: (n) => `Scambio ${n}`,
    longest: "Scambio più lungo",
    score: "Punteggio",
    quips: {
      start: [
        "Pronto? Mi sono allenato tutta la settimana!",
        "Facciamo un bello scambio!",
        "La racchetta migliore del palazzetto? Sono io.",
      ],
      yourPoint: [
        "Ehi! Bel colpo!",
        "Questa non l'ho nemmeno vista!",
        "Uh, quel bordo era subdolo.",
      ],
      hopPoint: [
        "Eh eh, punto mio!",
        "Troppo veloce per te?",
        "Fuori! Qualcuno la va a prendere?",
      ],
      longRally: [
        "Che scambio!",
        "Non fermarti!",
        "Mi stanno venendo le braccia stanche!",
      ],
      fast: ["Wow, adesso vola!", "Sempre più veloce!"],
      spin: ["Uh, che effetto!", "Guarda come curva!"],
      deuce: "Parità! Ora vince chi fa due punti di fila.",
      yourGamePoint: "Punto game per te… attento!",
      hopGamePoint: "Punto game per me! Eh eh.",
      p1Point: "Punto al giocatore 1!",
      p2Point: "Punto al giocatore 2!",
    },
    teach: {
      hello:
        "Ti mostro dove arriverà la palla e dove mettere la racchetta. Guarda il punto luminoso!",
      practice:
        "Insegnami era attivo, quindi questa partita era solo un allenamento: non conta per le vittorie.",
      serve:
        "Servi tu! Tocca per servire. Se muovi la racchetta mentre servi, dai un po' di effetto alla palla.",
      wall: "Prima rimbalza sulla sponda laterale. Aspettala nel punto luminoso, non dove sta andando adesso.",
      curve:
        "La palla gira su sé stessa, quindi curva. Incontrala nel punto luminoso, non sulla sua linea retta.",
      edge: "Vai sulla racchetta fantasma: la palla colpisce il bordo della tua racchetta e parte lontano da me.",
      middle:
        "Mettiti sotto la palla e rimandala indietro con il centro della racchetta.",
      ready:
        "La palla sta arrivando da me. Torna al centro, così sei pronto per il mio colpo.",
    },
  },
  pl: {
    help: "Przeciągnij palcem, by ruszać rakietką. Uderz piłkę krawędzią rakietki, żeby zmienić kąt, a przesuń palec w trakcie uderzenia, by nadać jej rotację. Gra do 11, wygrywa różnica 2 punktów.",
    helpDesk:
      "Ruszaj myszką (albo W/S, ↑/↓), by przesuwać rakietkę. Krawędź rakietki posyła piłkę pod kątem, a ruch w trakcie uderzenia nadaje jej rotację. Gra do 11, wygrywa różnica 2 punktów.",
    help2p:
      "Gracz 1 przeciąga palec w dolnej połowie, gracz 2 w górnej. Gra do 11, wygrywa różnica 2 punktów.",
    help2pDesk:
      "Gracz 1 (lewy): W i S. Gracz 2 (prawy): ↑ i ↓. Gra do 11, wygrywa różnica 2 punktów.",
    helpOnline:
      "Przeciągnij palcem, by ruszać rakietką. Serwis jest automatyczny. Gra do 11, wygrywa różnica 2 punktów.",
    start: "Dotknij, by zacząć",
    startDesk: "Kliknij lub naciśnij spację",
    start2p: "Dotknij: G1 dół, G2 góra",
    start2pDesk: "Spacja: G1 W/S · G2 ↑/↓",
    paused: "Pauza: dotknij, by grać dalej",
    pause: "Pauza",
    resume: "Graj",
    you: "Ty",
    hop: "Hops",
    p1: "G1",
    p2: "G2",
    serveYou: "Twój serwis: dotknij",
    serveYouDesk: "Twój serwis: kliknij lub spacja",
    serveHop: "Hops serwuje",
    serveP: (n) => `Serwuje gracz ${n}`,
    serveThem: (name) => `${name} serwuje`,
    deuce: "Równowaga!",
    gamePoint: "Piłka setowa",
    rally: (n) => `Wymiana: ${n}`,
    longest: "Najdłuższa wymiana",
    score: "Wynik",
    quips: {
      start: [
        "Gotowy? Trenuję cały tydzień!",
        "Pograjmy!",
        "Najlepsza rakietka w hali? To ja.",
      ],
      yourPoint: [
        "Hej! Ładne uderzenie!",
        "Ta piłka przeleciała mi koło nosa!",
        "Ooo, ta krawędź była podstępna.",
      ],
      hopPoint: [
        "Hehe, mój punkt!",
        "Za szybko dla ciebie?",
        "Aut! Niech ktoś ją przyniesie.",
      ],
      longRally: [
        "Co za wymiana!",
        "Grajmy dalej!",
        "Łapki mi się męczą!",
      ],
      fast: ["Ojej, ale leci!", "Coraz szybciej!"],
      spin: ["Ooo, kręci!", "Patrz, jak skręca!"],
      deuce: "Równowaga! Teraz wygrywa ten, kto zdobędzie dwa punkty z rzędu.",
      yourGamePoint: "Piłka setowa dla ciebie… uważaj!",
      hopGamePoint: "Piłka setowa dla mnie! Hehe.",
      p1Point: "Punkt dla gracza 1!",
      p2Point: "Punkt dla gracza 2!",
    },
    teach: {
      hello:
        "Pokażę ci, gdzie spadnie piłka i gdzie ustawić rakietkę. Patrz na świecące miejsce!",
      practice:
        "Tryb „Naucz mnie” był włączony, więc to był trening: nie liczy się do wygranych.",
      serve:
        "Twój serwis! Dotknij, by serwować. Ruch rakietką podczas serwisu nadaje piłce lekką rotację.",
      wall: "Najpierw odbije się od bandy. Czekaj w świecącym miejscu, nie tam, gdzie piłka leci teraz.",
      curve:
        "Piłka się kręci, więc skręca. Przywitaj ją w świecącym miejscu, nie na jej prostej linii.",
      edge: "Podjedź do rakietki-ducha: piłka trafi w krawędź twojej rakietki i odleci ode mnie.",
      middle:
        "Ustaw się pod piłką i odbij ją środkiem rakietki.",
      ready:
        "Piłka leci do mnie. Wróć na środek i przygotuj się na moje uderzenie.",
    },
  },
  nl: {
    help: "Sleep ergens op het scherm om je batje te bewegen. Raak de bal met de rand van je batje voor een hoek, en veeg tijdens de slag voor een boogbal. Wie als eerste 11 punten heeft wint, met minstens 2 punten verschil.",
    helpDesk:
      "Beweeg de muis (of gebruik W/S, ↑/↓) om je batje te verschuiven. Met de rand van het batje gaat de bal schuin weg; beweeg je tijdens de slag, dan maakt hij een boog. Wie als eerste 11 punten heeft wint, met minstens 2 punten verschil.",
    help2p:
      "Speler 1 sleept in de onderste helft, speler 2 in de bovenste helft. Wie als eerste 11 punten heeft wint, met minstens 2 punten verschil.",
    help2pDesk:
      "Speler 1 (links): W en S. Speler 2 (rechts): ↑ en ↓. Wie als eerste 11 punten heeft wint, met minstens 2 punten verschil.",
    helpOnline:
      "Sleep om je batje te bewegen. De service gaat vanzelf. Wie als eerste 11 punten heeft wint, met minstens 2 punten verschil.",
    start: "Tik om te starten",
    startDesk: "Klik of druk op spatie om te starten",
    start2p: "Tik om te starten: P1 onder, P2 boven",
    start2pDesk: "Druk op spatie: P1 W/S · P2 ↑/↓",
    paused: "Gepauzeerd: tik om verder te gaan",
    pause: "Pauze",
    resume: "Verder",
    you: "Jij",
    hop: "Hops",
    p1: "P1",
    p2: "P2",
    serveYou: "Jouw service: tik om te serveren",
    serveYouDesk: "Jouw service: klik of spatie",
    serveHop: "Hops serveert",
    serveP: (n) => `Speler ${n} serveert`,
    serveThem: (name) => `${name} serveert`,
    deuce: "Deuce!",
    gamePoint: "Matchpoint",
    rally: (n) => `Rally ${n}`,
    longest: "Langste rally",
    score: "Score",
    quips: {
      start: [
        "Klaar? Ik heb de hele week geoefend!",
        "Laten we rallyën!",
        "Beste batje van het hele gebouw, dat ben ik.",
      ],
      yourPoint: [
        "Hé! Mooie slag!",
        "Die zag ik niet eens!",
        "Ooh, die rand was gemeen.",
      ],
      hopPoint: [
        "Hehe, mijn punt!",
        "Te snel voor je?",
        "Uit! Wie haalt die even op?",
      ],
      longRally: [
        "Wat een rally!",
        "Hou vol!",
        "Mijn armen worden moe!",
      ],
      fast: ["Wow, hij vliegt nu!", "Steeds sneller!"],
      spin: ["Ooh, wat een boog!", "Kijk hem eens draaien!"],
      deuce: "Deuce! Wie nu twee punten op rij pakt, wint.",
      yourGamePoint: "Matchpoint voor jou… pas op!",
      hopGamePoint: "Matchpoint voor mij! Hehe.",
      p1Point: "Punt voor speler 1!",
      p2Point: "Punt voor speler 2!",
    },
    teach: {
      hello:
        "Ik laat je zien waar de bal terechtkomt en waar je je batje moet zetten. Let op de gloeiende plek!",
      practice:
        "Leer het me stond aan, dus dit spel was oefening: het telt niet mee voor overwinningen.",
      serve:
        "Jouw service! Tik om te serveren. Beweeg je batje tijdens het serveren voor een beetje effect.",
      wall: "Hij kaatst eerst tegen de zijkant. Wacht op de gloeiende plek, niet waar de bal nu naartoe gaat.",
      curve:
        "De bal draait, dus hij maakt een boog. Ga naar de gloeiende plek, niet naar de rechte lijn.",
      edge: "Ga naar het spookbatje: de bal raakt de rand van je batje en vliegt van mij weg.",
      middle:
        "Ga onder de bal staan en sla hem terug met het midden van je batje.",
      ready:
        "De bal is op weg naar mij. Schuif terug naar het midden, dan ben je klaar voor mijn slag.",
    },
  },
  sv: {
    help: "Dra var som helst för att flytta racketen. Träffa bollen med racketens kant för att få vinkel, och svep när du slår för att skruva bollen. Först till 11, med minst två poängs marginal.",
    helpDesk:
      "Flytta musen (eller W/S, ↑/↓) för att styra racketen. Racketens kant skickar bollen i vinkel, och rör du dig när du slår skruvas den. Först till 11, med minst två poängs marginal.",
    help2p:
      "Spelare 1 drar i nedre halvan, spelare 2 i den övre. Först till 11, med minst två poängs marginal.",
    help2pDesk:
      "Spelare 1 (vänster): W och S. Spelare 2 (höger): ↑ och ↓. Först till 11, med minst två poängs marginal.",
    helpOnline:
      "Dra för att flytta racketen. Serven sker automatiskt. Först till 11, med minst två poängs marginal.",
    start: "Tryck för att starta",
    startDesk: "Klicka eller tryck på mellanslag för att starta",
    start2p: "Tryck för att starta: S1 nere, S2 uppe",
    start2pDesk: "Tryck på mellanslag: S1 W/S · S2 ↑/↓",
    paused: "Pausad: tryck för att fortsätta",
    pause: "Paus",
    resume: "Spela",
    you: "Du",
    hop: "Hops",
    p1: "S1",
    p2: "S2",
    serveYou: "Din serve: tryck för att serva",
    serveYouDesk: "Din serve: klicka eller mellanslag",
    serveHop: "Hops servar",
    serveP: (n) => `Spelare ${n} servar`,
    serveThem: (name) => `${name} servar`,
    deuce: "Lika!",
    gamePoint: "Setboll",
    rally: (n) => `Bollväxling ${n}`,
    longest: "Längsta bollväxlingen",
    score: "Poäng",
    quips: {
      start: [
        "Redo? Jag har tränat hela veckan!",
        "Nu kör vi!",
        "Bästa racketen i hela hallen, det är jag.",
      ],
      yourPoint: [
        "Hallå! Snyggt slag!",
        "Den såg jag inte ens!",
        "Oj, den där kanten var lömsk.",
      ],
      hopPoint: [
        "Hehe, min poäng!",
        "För snabbt för dig?",
        "Ut! Kan någon hämta bollen?",
      ],
      longRally: [
        "Vilken bollväxling!",
        "Fortsätt så!",
        "Mina armar börjar bli trötta!",
      ],
      fast: ["Oj, nu flyger den!", "Snabbare och snabbare!"],
      spin: ["Oj, vilken skruv!", "Titta hur den svänger!"],
      deuce: "Lika! Nu vinner den som tar två poäng i rad.",
      yourGamePoint: "Setboll för dig… försiktigt!",
      hopGamePoint: "Setboll för mig! Hehe.",
      p1Point: "Poäng till spelare 1!",
      p2Point: "Poäng till spelare 2!",
    },
    teach: {
      hello:
        "Jag visar var bollen kommer att landa och var du ska ha racketen. Titta på den lysande fläcken!",
      practice:
        "Lär mig var på, så den här matchen var träning: den räknas inte som vinst.",
      serve:
        "Din serve! Tryck för att serva. Rör du racketen när du servar får bollen lite skruv.",
      wall: "Den studsar först mot sidokanten. Vänta vid den lysande fläcken, inte dit bollen är på väg nu.",
      curve:
        "Bollen snurrar, så den svänger. Möt den vid den lysande fläcken, inte på dess raka linje.",
      edge: "Ställ dig vid spökracketen: bollen träffar racketens kant och flyger iväg bort från mig.",
      middle:
        "Ställ dig under bollen och slå tillbaka den med mitten av racketen.",
      ready:
        "Bollen är på väg till mig. Glid tillbaka till mitten så att du är redo för mitt slag.",
    },
  },
  ja: {
    help: "画面のどこでもドラッグしてラケットを動かします。ラケットの端で打つと角度がつき、打つ瞬間にスワイプするとカーブがかかります。先に11点を取った人の勝ち（2点差が必要）です。",
    helpDesk:
      "マウス（またはW/S、↑/↓）でラケットを動かします。ラケットの端で打つとボールに角度がつき、動きながら打つとカーブがかかります。先に11点を取った人の勝ち（2点差が必要）です。",
    help2p:
      "プレイヤー1は下半分、プレイヤー2は上半分をドラッグします。先に11点を取った人の勝ち（2点差が必要）です。",
    help2pDesk:
      "プレイヤー1（左）：WとS。プレイヤー2（右）：↑と↓。先に11点を取った人の勝ち（2点差が必要）です。",
    helpOnline:
      "ドラッグしてラケットを動かします。サーブは自動で行われます。先に11点を取った人の勝ち（2点差が必要）です。",
    start: "タップでスタート",
    startDesk: "クリックまたはスペースキーでスタート",
    start2p: "タップでスタート：P1は下、P2は上",
    start2pDesk: "スペースキー：P1 W/S · P2 ↑/↓",
    paused: "一時停止中：タップで再開",
    pause: "一時停止",
    resume: "再開",
    you: "あなた",
    hop: "Hops",
    p1: "P1",
    p2: "P2",
    serveYou: "あなたのサーブ：タップで打つ",
    serveYouDesk: "あなたのサーブ：クリックかスペース",
    serveHop: "Hopsのサーブ",
    serveP: (n) => `プレイヤー${n}のサーブ`,
    serveThem: (name) => `${name}のサーブ`,
    deuce: "デュース！",
    gamePoint: "ゲームポイント",
    rally: (n) => `ラリー${n}回`,
    longest: "最長ラリー",
    score: "スコア",
    quips: {
      start: [
        "準備はいい？ 今週ずっと練習してたんだ！",
        "ラリーを続けよう！",
        "この会場で一番のラケットさばきは、ボクだよ。",
      ],
      yourPoint: [
        "わっ！ ナイスショット！",
        "今の、全然見えなかった！",
        "うわっ、今の端っこ打ちはずるいなあ。",
      ],
      hopPoint: [
        "えへへ、ボクの得点！",
        "ちょっと速すぎたかな？",
        "アウト！ だれかボール取ってきて〜。",
      ],
      longRally: [
        "すごいラリーだね！",
        "このまま続けよう！",
        "腕がつかれてきたよ〜！",
      ],
      fast: ["わあ、どんどん速くなってる！", "もっともっと速く！"],
      spin: ["おっ、曲がった！", "ほら、ぐにゃって曲がるよ！"],
      deuce: "デュース！ これからは2点連取したほうの勝ちだよ。",
      yourGamePoint: "あなたのゲームポイントだ…気をつけて！",
      hopGamePoint: "ボクのゲームポイント！ えへへ。",
      p1Point: "プレイヤー1の得点！",
      p2Point: "プレイヤー2の得点！",
    },
    teach: {
      hello:
        "ボールが来る場所と、ラケットを置く場所を教えるよ。光っているところに注目してね！",
      practice:
        "「教えて」がオンだったので、このゲームは練習です。勝利数には数えられません。",
      serve:
        "あなたのサーブです！ タップで打ちましょう。サーブ中にラケットを動かすと、少しカーブがかかります。",
      wall: "ボールはまず横のフェンスで跳ね返ります。今の進行方向ではなく、光っているところで待ちましょう。",
      curve:
        "ボールが回転しているのでカーブします。まっすぐの線上ではなく、光っているところで打ち返しましょう。",
      edge: "ゴーストのラケットの位置まで移動しよう。ラケットの端に当たると、ボールはボクから離れるほうへ飛んでいくよ。",
      middle:
        "ボールの真下に合わせて、ラケットの真ん中で打ち返しましょう。",
      ready:
        "ボールはボクのほうへ向かっているよ。ボクのショットに備えて、真ん中に戻っておこう。",
    },
  },
  ko: {
    help: "아무 곳이나 끌어서 패들을 움직여요. 패들 가장자리로 공을 치면 각도가 생기고, 치는 순간 쓸어 넘기면 공이 휘어요. 11점 먼저, 2점 차로 이겨야 해요.",
    helpDesk:
      "마우스(또는 W/S, ↑/↓)로 패들을 움직여요. 패들 가장자리로 치면 공이 비스듬히 날아가고, 치면서 움직이면 공이 휘어요. 11점 먼저, 2점 차로 이겨야 해요.",
    help2p:
      "플레이어 1은 아래쪽 절반, 플레이어 2는 위쪽 절반에서 끌어요. 11점 먼저, 2점 차로 이겨야 해요.",
    help2pDesk:
      "플레이어 1(왼쪽): W와 S. 플레이어 2(오른쪽): ↑와 ↓. 11점 먼저, 2점 차로 이겨야 해요.",
    helpOnline:
      "끌어서 패들을 움직여요. 서브는 자동으로 넣어져요. 11점 먼저, 2점 차로 이겨야 해요.",
    start: "탭해서 시작",
    startDesk: "클릭하거나 스페이스를 눌러 시작",
    start2p: "탭해서 시작: P1 아래, P2 위",
    start2pDesk: "스페이스: P1 W/S · P2 ↑/↓",
    paused: "일시정지: 탭해서 계속하기",
    pause: "일시정지",
    resume: "계속",
    you: "나",
    hop: "홉스",
    p1: "P1",
    p2: "P2",
    serveYou: "내 서브: 탭해서 서브",
    serveYouDesk: "내 서브: 클릭 또는 스페이스",
    serveHop: "홉스의 서브",
    serveP: (n) => `플레이어 ${n}의 서브`,
    serveThem: (name) => `${name}의 서브`,
    deuce: "듀스!",
    gamePoint: "게임 포인트",
    rally: (n) => `랠리 ${n}`,
    longest: "최장 랠리",
    score: "점수",
    quips: {
      start: [
        "준비됐어? 나 일주일 내내 연습했어!",
        "랠리 해 보자!",
        "이 건물 최고의 패들은 바로 나야.",
      ],
      yourPoint: [
        "와! 좋은 샷이야!",
        "그건 보이지도 않았어!",
        "오, 그 가장자리 샷 교활한데.",
      ],
      hopPoint: [
        "히히, 내 점수!",
        "너무 빨랐어?",
        "아웃! 누가 저것 좀 주워 와.",
      ],
      longRally: [
        "대단한 랠리다!",
        "계속 가 보자!",
        "팔이 아파 오기 시작했어!",
      ],
      fast: ["우와, 이제 날아다닌다!", "점점 더 빨라져!"],
      spin: ["오, 휘어진다!", "공이 휘는 것 좀 봐!"],
      deuce: "듀스! 이제 연속으로 2점 내면 이겨.",
      yourGamePoint: "너의 게임 포인트… 조심해!",
      hopGamePoint: "내 게임 포인트! 히히.",
      p1Point: "플레이어 1 득점!",
      p2Point: "플레이어 2 득점!",
    },
    teach: {
      hello:
        "공이 어디로 올지, 패들을 어디에 둘지 보여 줄게. 빛나는 점을 봐!",
      practice:
        "가르쳐 줘가 켜져 있어서 이번 게임은 연습이야. 승리에 안 들어가.",
      serve:
        "네 서브야! 탭해서 서브해. 서브하면서 패들을 움직이면 공이 살짝 휘어.",
      wall: "공이 먼저 옆 벽에 맞고 튕겨. 지금 공이 가는 쪽 말고 빛나는 점에서 기다려.",
      curve:
        "공이 회전하고 있어서 휘어져. 직선 위가 아니라 빛나는 점에서 맞받아.",
      edge: "유령 패들 자리로 가. 공이 패들 가장자리에 맞고 나한테서 먼 쪽으로 날아갈 거야.",
      middle:
        "공 아래로 줄을 맞추고 패들 가운데로 받아쳐.",
      ready:
        "공이 나한테 오고 있어. 가운데로 돌아가서 내 샷을 기다려.",
    },
  },
};
