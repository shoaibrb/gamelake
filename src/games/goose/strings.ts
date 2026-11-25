import type { Locale } from "@/lib/i18n";

/** Goose Road's words. Event lines are impersonal: the HUD shows whose they are beside them, so no verb has to agree. */
export type GooseStrings = {
  help: string;
  tagline: string;
  rivals: string;
  players: string;
  vsHops: string;
  sameDevice: string;
  online: string;
  play: string;
  howTo: string;
  gotIt: string;
  rules: string[];
  roll: string;
  view: string;
  menu: string;
  back: string;
  playAgain: string;
  start: string;
  loading: string;
  you: string;
  player: (n: number) => string;
  yourTurn: string;
  turnOf: (name: string) => string;
  rolling: string;
  rolled: (a: number, b: number) => string;
  goose: (n: number) => string;
  bridge: string;
  inn: string;
  well: string;
  free: string;
  maze: string;
  tower: string;
  storm: string;
  bounce: (n: number) => string;
  bumped: (n: number) => string;
  first: (n: number) => string;
  skipInn: string;
  skipTower: string;
  skipWell: string;
  out: string;
  youWin: string;
  wins: (name: string) => string;
  winBody: string;
  loseBody: string;
  rolls: string;
  geese: string;
  time: string;
  kicker: string;
  /** square labels on the board (short, upper case reads best) */
  sq: { bridge: string; inn: string; well: string; maze: string; tower: string; storm: string; goose: string };
};

const sum = (a: number, b: number) => `${a} + ${b} = ${a + b}`;

export const gooseStrings: Record<Locale, GooseStrings> = {
  en: {
    help: "Roll two dice and walk. Geese fly you on, the bridge, maze, inn, well, tower and storm change your road. First to reach 63 wins.",
    tagline: "Race up the hill to square 63. Land on a goose and it flies you on.",
    rivals: "Rivals", players: "Players", vsHops: "vs Hops", sameDevice: "Same device", online: "Online", play: "Play", howTo: "How to play", gotIt: "Got it",
    rules: [
      "Roll two dice and walk that many squares.",
      "Goose: fly on the same number again.",
      "6 Bridge: cross straight to 12.",
      "19 Inn: rest for a turn.",
      "31 Well: stuck until someone else falls in, or 3 turns.",
      "42 Maze: lost, back to 30.",
      "52 Tower: locked in for 2 turns.",
      "58 Storm: blown back to 46.",
      "Land on someone and they go back to where you came from.",
      "Reach or pass 63 to win.",
      "A first roll of 6+3 jumps to 26, 5+4 to 53.",
    ],
    roll: "Roll the dice", view: "Whole board", menu: "Menu", back: "Back to the game", playAgain: "Play again", start: "Start", loading: "Laying out the board…",
    you: "You", player: (n) => `Player ${n}`,
    yourTurn: "Your turn: roll the dice!", turnOf: (n) => `${n}, your turn: roll the dice!`, rolling: "Rolling…", rolled: sum,
    goose: (n) => `Goose! Fly on another ${n}.`, bridge: "The bridge: cross to 12.", inn: "The inn: rest for a turn.",
    well: "The well: stuck until someone else falls in.", free: "Out of the well!", maze: "Lost in the maze: back to 30.",
    tower: "Locked in the tower for 2 turns.", storm: "A storm! Blown back to 46.", bounce: (n) => `Too far! Bounce back to ${n}.`,
    bumped: (n) => `Bumped back to ${n}.`, first: (n) => `Lucky first roll! Straight to ${n}.`,
    skipInn: "Resting at the inn.", skipTower: "Still locked in the tower.", skipWell: "Still in the well.", out: "Climbed out of the well!",
    youWin: "You reached the castle!", wins: (n) => `${n} reached square 63`, winBody: "First to square 63. The goose road is yours.", loseBody: "So close. One more go?",
    rolls: "Rolls", geese: "Geese", time: "Time", kicker: "Goose Road",
    sq: { bridge: "BRIDGE", inn: "INN", well: "WELL", maze: "MAZE", tower: "TOWER", storm: "STORM", goose: "GOOSE" },
  },
  es: {
    help: "Tira dos dados y avanza. Las ocas te hacen volar; el puente, el laberinto, la posada, el pozo, la torre y la tormenta cambian tu camino. Gana quien llegue primero a la 63.",
    tagline: "Sube la colina hasta la casilla 63. Cae en una oca y te lleva volando.",
    rivals: "Rivales", players: "Jugadores", vsHops: "contra Hops", sameDevice: "Mismo dispositivo", online: "Online", play: "Jugar", howTo: "Cómo se juega", gotIt: "Entendido",
    rules: [
      "Tira dos dados y avanza esas casillas.",
      "Oca: vuela otra vez el mismo número.",
      "6 Puente: cruza directo a la 12.",
      "19 Posada: descansa un turno.",
      "31 Pozo: atrapado hasta que caiga otro, o 3 turnos.",
      "42 Laberinto: perdido, vuelve a la 30.",
      "52 Torre: encerrado 2 turnos.",
      "58 Tormenta: vuelves a la 46.",
      "Si caes donde hay alguien, vuelve a tu casilla de partida.",
      "Llega o pasa la 63 para ganar.",
      "Una primera tirada de 6+3 salta a la 26, y 5+4 a la 53.",
    ],
    roll: "Tirar los dados", view: "Todo el tablero", menu: "Menú", back: "Volver a la partida", playAgain: "Jugar otra vez", start: "Salida", loading: "Preparando el tablero…",
    you: "Tú", player: (n) => `Jugador ${n}`,
    yourTurn: "Tu turno: ¡tira los dados!", turnOf: (n) => `${n}, tu turno: ¡tira los dados!`, rolling: "Tirando…", rolled: sum,
    goose: (n) => `¡De oca a oca! Vuela ${n} más.`, bridge: "El puente: cruza a la 12.", inn: "La posada: descansa un turno.",
    well: "El pozo: atrapado hasta que caiga otro.", free: "¡Fuera del pozo!", maze: "Perdido en el laberinto: vuelta a la 30.",
    tower: "Encerrado en la torre 2 turnos.", storm: "¡Tormenta! Vuelta a la 46.", bounce: (n) => `¡Te pasaste! Rebota a la ${n}.`,
    bumped: (n) => `Devuelto a la ${n}.`, first: (n) => `¡Primera tirada con suerte! Directo a la ${n}.`,
    skipInn: "Descansando en la posada.", skipTower: "Sigue en la torre.", skipWell: "Sigue en el pozo.", out: "¡Salió del pozo!",
    youWin: "¡Llegaste al castillo!", wins: (n) => `${n} llegó a la 63`, winBody: "Primero en la 63. El camino de la oca es tuyo.", loseBody: "Por poco. ¿Otra partida?",
    rolls: "Tiradas", geese: "Ocas", time: "Tiempo", kicker: "Juego de la Oca",
    sq: { bridge: "PUENTE", inn: "POSADA", well: "POZO", maze: "LABERINTO", tower: "TORRE", storm: "TORMENTA", goose: "OCA" },
  },
  pt: {
    help: "Jogue dois dados e ande. Os gansos te levam voando; a ponte, o labirinto, a pousada, o poço, a torre e a tempestade mudam seu caminho. Vence quem chegar primeiro à 63.",
    tagline: "Suba o morro até a casa 63. Caia num ganso e ele te leva voando.",
    rivals: "Rivais", players: "Jogadores", vsHops: "contra o Hops", sameDevice: "Mesmo aparelho", online: "Online", play: "Jogar", howTo: "Como jogar", gotIt: "Entendi",
    rules: [
      "Jogue dois dados e ande essas casas.",
      "Ganso: voe de novo o mesmo número.",
      "6 Ponte: atravesse direto para a 12.",
      "19 Pousada: descanse uma rodada.",
      "31 Poço: preso até outro cair, ou 3 rodadas.",
      "42 Labirinto: perdido, volte para a 30.",
      "52 Torre: preso por 2 rodadas.",
      "58 Tempestade: de volta à 46.",
      "Caiu onde alguém está? Ele volta para onde você saiu.",
      "Chegue ou passe da 63 para vencer.",
      "Uma primeira jogada de 6+3 pula para a 26, e 5+4 para a 53.",
    ],
    roll: "Jogar os dados", view: "Tabuleiro inteiro", menu: "Menu", back: "Voltar ao jogo", playAgain: "Jogar de novo", start: "Início", loading: "Montando o tabuleiro…",
    you: "Você", player: (n) => `Jogador ${n}`,
    yourTurn: "Sua vez: jogue os dados!", turnOf: (n) => `${n}, sua vez: jogue os dados!`, rolling: "Jogando…", rolled: sum,
    goose: (n) => `Ganso! Voe mais ${n}.`, bridge: "A ponte: atravesse para a 12.", inn: "A pousada: descanse uma rodada.",
    well: "O poço: preso até outro cair.", free: "Fora do poço!", maze: "Perdido no labirinto: volta para a 30.",
    tower: "Preso na torre por 2 rodadas.", storm: "Tempestade! De volta à 46.", bounce: (n) => `Passou! Volta para a ${n}.`,
    bumped: (n) => `Mandado de volta para a ${n}.`, first: (n) => `Primeira jogada de sorte! Direto para a ${n}.`,
    skipInn: "Descansando na pousada.", skipTower: "Ainda preso na torre.", skipWell: "Ainda no poço.", out: "Saiu do poço!",
    youWin: "Você chegou ao castelo!", wins: (n) => `${n} chegou à casa 63`, winBody: "Primeiro na 63. O caminho do ganso é seu.", loseBody: "Foi por pouco. Mais uma?",
    rolls: "Jogadas", geese: "Gansos", time: "Tempo", kicker: "Jogo do Ganso",
    sq: { bridge: "PONTE", inn: "POUSADA", well: "POÇO", maze: "LABIRINTO", tower: "TORRE", storm: "TEMPESTADE", goose: "GANSO" },
  },
  tr: {
    help: "İki zar at ve ilerle. Kazlar seni uçurur; köprü, labirent, han, kuyu, kule ve fırtına yolunu değiştirir. 63'e ilk ulaşan kazanır.",
    tagline: "Tepeye, 63. kareye koş. Bir kaza gelirsen seni uçurur.",
    rivals: "Rakipler", players: "Oyuncular", vsHops: "Hops'a karşı", sameDevice: "Aynı cihaz", online: "Online", play: "Oyna", howTo: "Nasıl oynanır", gotIt: "Anladım",
    rules: [
      "İki zar at ve o kadar kare ilerle.",
      "Kaz: aynı sayı kadar tekrar uç.",
      "6 Köprü: doğrudan 12'ye geç.",
      "19 Han: bir tur dinlen.",
      "31 Kuyu: başkası düşene ya da 3 tur geçene kadar bekle.",
      "42 Labirent: kayboldun, 30'a dön.",
      "52 Kule: 2 tur kilitli.",
      "58 Fırtına: 46'ya geri savrul.",
      "Birinin üstüne gelirsen, o senin çıktığın kareye döner.",
      "Kazanmak için 63'e ulaş ya da geç.",
      "İlk atışta 6+3 26'ya, 5+4 53'e atlar.",
    ],
    roll: "Zar at", view: "Tüm tahta", menu: "Menü", back: "Oyuna dön", playAgain: "Tekrar oyna", start: "Başlangıç", loading: "Tahta hazırlanıyor…",
    you: "Sen", player: (n) => `Oyuncu ${n}`,
    yourTurn: "Sıra sende: zar at!", turnOf: (n) => `${n}, sıra sende: zar at!`, rolling: "Zar atılıyor…", rolled: sum,
    goose: (n) => `Kaz! ${n} kare daha uç.`, bridge: "Köprü: 12'ye geç.", inn: "Han: bir tur dinlen.",
    well: "Kuyu: başkası düşene kadar bekle.", free: "Kuyudan çıktı!", maze: "Labirentte kayboldu: 30'a dön.",
    tower: "Kulede 2 tur kilitli.", storm: "Fırtına! 46'ya geri.", bounce: (n) => `Fazla! ${n}'e geri sek.`,
    bumped: (n) => `${n}. kareye geri gönderildi.`, first: (n) => `Şanslı ilk atış! Doğrudan ${n}'e.`,
    skipInn: "Handa dinleniyor.", skipTower: "Hâlâ kulede.", skipWell: "Hâlâ kuyuda.", out: "Kuyudan tırmanıp çıktı!",
    youWin: "Kaleye ulaştın!", wins: (n) => `${n} 63. kareye ulaştı`, winBody: "63'e ilk sen vardın. Kaz yolu senin.", loseBody: "Çok yaklaştın. Bir el daha?",
    rolls: "Atış", geese: "Kaz", time: "Süre", kicker: "Kaz Oyunu",
    sq: { bridge: "KÖPRÜ", inn: "HAN", well: "KUYU", maze: "LABİRENT", tower: "KULE", storm: "FIRTINA", goose: "KAZ" },
  },
  fr: {
    help: "Lance deux dés et avance. Les oies te font voler ; le pont, le labyrinthe, l'hôtellerie, le puits, la tour et la tempête changent ta route. Le premier à atteindre la 63 gagne.",
    tagline: "Grimpe la colline jusqu'à la case 63. Tombe sur une oie et elle t'emporte.",
    rivals: "Adversaires", players: "Joueurs", vsHops: "contre Hops", sameDevice: "Même appareil", online: "En ligne", play: "Jouer", howTo: "Comment jouer", gotIt: "Compris",
    rules: [
      "Lance deux dés et avance d'autant de cases.",
      "Oie : vole à nouveau du même nombre.",
      "6 Pont : passe directement à la 12.",
      "19 Hôtellerie : repose-toi un tour.",
      "31 Puits : coincé jusqu'à ce qu'un autre y tombe, ou 3 tours.",
      "42 Labyrinthe : perdu, retour à la 30.",
      "52 Tour : enfermé 2 tours.",
      "58 Tempête : retour à la 46.",
      "Tombe sur quelqu'un et il retourne d'où tu viens.",
      "Atteins ou dépasse la 63 pour gagner.",
      "Un premier lancer de 6+3 saute à la 26, et 5+4 à la 53.",
    ],
    roll: "Lancer les dés", view: "Tout le plateau", menu: "Menu", back: "Retour à la partie", playAgain: "Rejouer", start: "Départ", loading: "On installe le plateau…",
    you: "Toi", player: (n) => `Joueur ${n}`,
    yourTurn: "À toi : lance les dés !", turnOf: (n) => `${n}, à toi : lance les dés !`, rolling: "Lancer…", rolled: sum,
    goose: (n) => `De l'oie en oie ! Encore ${n} cases.`, bridge: "Le pont : passe à la 12.", inn: "L'hôtellerie : repos d'un tour.",
    well: "Le puits : coincé jusqu'à ce qu'un autre y tombe.", free: "Sorti du puits !", maze: "Perdu dans le labyrinthe : retour à la 30.",
    tower: "Enfermé dans la tour 2 tours.", storm: "Une tempête ! Retour à la 46.", bounce: (n) => `Trop loin ! Recule à la ${n}.`,
    bumped: (n) => `Renvoyé à la ${n}.`, first: (n) => `Premier lancer chanceux ! Direct à la ${n}.`,
    skipInn: "Se repose à l'hôtellerie.", skipTower: "Toujours dans la tour.", skipWell: "Toujours dans le puits.", out: "Sorti du puits !",
    youWin: "Tu as atteint le château !", wins: (n) => `${n} a atteint la case 63`, winBody: "Premier sur la 63. La route de l'oie est à toi.", loseBody: "Presque ! On en refait une ?",
    rolls: "Lancers", geese: "Oies", time: "Temps", kicker: "Jeu de l'oie",
    sq: { bridge: "PONT", inn: "AUBERGE", well: "PUITS", maze: "LABYRINTHE", tower: "TOUR", storm: "TEMPÊTE", goose: "OIE" },
  },
  de: {
    help: "Würfle mit zwei Würfeln und lauf los. Gänse lassen dich weiterfliegen; Brücke, Labyrinth, Wirtshaus, Brunnen, Turm und Sturm ändern deinen Weg. Wer zuerst Feld 63 erreicht, gewinnt.",
    tagline: "Lauf den Hügel hinauf bis Feld 63. Landest du auf einer Gans, fliegt sie dich weiter.",
    rivals: "Gegner", players: "Spieler", vsHops: "gegen Hops", sameDevice: "Ein Gerät", online: "Online", play: "Spielen", howTo: "So geht's", gotIt: "Verstanden",
    rules: [
      "Würfle mit zwei Würfeln und geh so viele Felder.",
      "Gans: flieg noch einmal dieselbe Zahl.",
      "6 Brücke: direkt weiter zu 12.",
      "19 Wirtshaus: eine Runde aussetzen.",
      "31 Brunnen: gefangen, bis jemand anders hineinfällt, oder 3 Runden.",
      "42 Labyrinth: verirrt, zurück auf 30.",
      "52 Turm: 2 Runden eingesperrt.",
      "58 Sturm: zurück auf 46.",
      "Landest du auf jemandem, geht er dorthin zurück, wo du losgegangen bist.",
      "Erreiche oder überschreite 63, um zu gewinnen.",
      "Ein erster Wurf von 6+3 springt auf 26, 5+4 auf 53.",
    ],
    roll: "Würfeln", view: "Ganzes Brett", menu: "Menü", back: "Zurück zum Spiel", playAgain: "Nochmal", start: "Start", loading: "Das Brett wird aufgebaut…",
    you: "Du", player: (n) => `Spieler ${n}`,
    yourTurn: "Du bist dran: würfle!", turnOf: (n) => `${n}, du bist dran: würfle!`, rolling: "Würfelt…", rolled: sum,
    goose: (n) => `Gans! Noch ${n} weiter.`, bridge: "Die Brücke: weiter zu 12.", inn: "Das Wirtshaus: eine Runde Pause.",
    well: "Der Brunnen: gefangen, bis jemand anders hineinfällt.", free: "Raus aus dem Brunnen!", maze: "Im Labyrinth verirrt: zurück auf 30.",
    tower: "2 Runden im Turm eingesperrt.", storm: "Ein Sturm! Zurück auf 46.", bounce: (n) => `Zu weit! Zurück auf ${n}.`,
    bumped: (n) => `Zurück auf ${n} geschickt.`, first: (n) => `Glücklicher erster Wurf! Direkt auf ${n}.`,
    skipInn: "Rastet im Wirtshaus.", skipTower: "Noch im Turm.", skipWell: "Noch im Brunnen.", out: "Aus dem Brunnen geklettert!",
    youWin: "Du hast die Burg erreicht!", wins: (n) => `${n} hat Feld 63 erreicht`, winBody: "Als Erstes auf 63. Der Gänseweg gehört dir.", loseBody: "Knapp! Noch eine Runde?",
    rolls: "Würfe", geese: "Gänse", time: "Zeit", kicker: "Gänsespiel",
    sq: { bridge: "BRÜCKE", inn: "WIRTSHAUS", well: "BRUNNEN", maze: "LABYRINTH", tower: "TURM", storm: "STURM", goose: "GANS" },
  },
  pl: {
    help: "Rzuć dwiema kostkami i idź. Gęsi niosą cię dalej; most, labirynt, gospoda, studnia, wieża i burza zmieniają twoją drogę. Wygrywa ten, kto pierwszy dojdzie do 63.",
    tagline: "Wspinaj się na wzgórze do pola 63. Stań na gęsi, a poniesie cię dalej.",
    rivals: "Rywale", players: "Gracze", vsHops: "z Hopsem", sameDevice: "Jedno urządzenie", online: "Online", play: "Graj", howTo: "Jak grać", gotIt: "Jasne",
    rules: [
      "Rzuć dwiema kostkami i przejdź tyle pól.",
      "Gęś: leć jeszcze raz o tę samą liczbę.",
      "6 Most: od razu na 12.",
      "19 Gospoda: odpocznij jedną kolejkę.",
      "31 Studnia: utkniesz, aż ktoś inny wpadnie, albo 3 kolejki.",
      "42 Labirynt: zgubiony, wracasz na 30.",
      "52 Wieża: zamknięty na 2 kolejki.",
      "58 Burza: wracasz na 46.",
      "Staniesz na kimś? Wraca tam, skąd ruszyłeś.",
      "Dojdź do 63 albo dalej, by wygrać.",
      "Pierwszy rzut 6+3 skacze na 26, a 5+4 na 53.",
    ],
    roll: "Rzuć kostkami", view: "Cała plansza", menu: "Menu", back: "Wróć do gry", playAgain: "Zagraj jeszcze raz", start: "Start", loading: "Rozkładamy planszę…",
    you: "Ty", player: (n) => `Gracz ${n}`,
    yourTurn: "Twoja kolej: rzuć kostkami!", turnOf: (n) => `${n}, twoja kolej: rzuć kostkami!`, rolling: "Rzut…", rolled: sum,
    goose: (n) => `Gęś! Leć jeszcze ${n}.`, bridge: "Most: przejdź na 12.", inn: "Gospoda: jedna kolejka odpoczynku.",
    well: "Studnia: utknięcie, aż ktoś inny wpadnie.", free: "Wyjście ze studni!", maze: "Zgubiony w labiryncie: powrót na 30.",
    tower: "Zamknięty w wieży na 2 kolejki.", storm: "Burza! Powrót na 46.", bounce: (n) => `Za daleko! Cofnięcie na ${n}.`,
    bumped: (n) => `Odesłany na ${n}.`, first: (n) => `Szczęśliwy pierwszy rzut! Prosto na ${n}.`,
    skipInn: "Odpoczynek w gospodzie.", skipTower: "Wciąż w wieży.", skipWell: "Wciąż w studni.", out: "Wyjście ze studni!",
    youWin: "Dotarłeś do zamku!", wins: (n) => `${n}: pole 63 zdobyte`, winBody: "Pierwszy na 63. Gęsia droga należy do ciebie.", loseBody: "Było blisko. Jeszcze raz?",
    rolls: "Rzuty", geese: "Gęsi", time: "Czas", kicker: "Gra w gęś",
    sq: { bridge: "MOST", inn: "GOSPODA", well: "STUDNIA", maze: "LABIRYNT", tower: "WIEŻA", storm: "BURZA", goose: "GĘŚ" },
  },
  it: {
    help: "Tira due dadi e avanza. Le oche ti fanno volare; il ponte, il labirinto, l'osteria, il pozzo, la torre e la tempesta cambiano la tua strada. Vince chi arriva per primo alla 63.",
    tagline: "Sali la collina fino alla casella 63. Finisci su un'oca e ti porta in volo.",
    rivals: "Avversari", players: "Giocatori", vsHops: "contro Hops", sameDevice: "Stesso dispositivo", online: "Online", play: "Gioca", howTo: "Come si gioca", gotIt: "Ho capito",
    rules: [
      "Tira due dadi e avanza di tante caselle.",
      "Oca: vola di nuovo dello stesso numero.",
      "6 Ponte: passa subito alla 12.",
      "19 Osteria: riposa un turno.",
      "31 Pozzo: bloccato finché non ci cade un altro, o 3 turni.",
      "42 Labirinto: perso, torna alla 30.",
      "52 Torre: chiuso dentro per 2 turni.",
      "58 Tempesta: torni alla 46.",
      "Se finisci su qualcuno, torna da dove sei partito.",
      "Raggiungi o supera la 63 per vincere.",
      "Un primo tiro di 6+3 salta alla 26, e 5+4 alla 53.",
    ],
    roll: "Tira i dadi", view: "Tutto il tabellone", menu: "Menu", back: "Torna alla partita", playAgain: "Gioca ancora", start: "Partenza", loading: "Prepariamo il tabellone…",
    you: "Tu", player: (n) => `Giocatore ${n}`,
    yourTurn: "Tocca a te: tira i dadi!", turnOf: (n) => `${n}, tocca a te: tira i dadi!`, rolling: "Tiro…", rolled: sum,
    goose: (n) => `Oca! Vola di altre ${n}.`, bridge: "Il ponte: passa alla 12.", inn: "L'osteria: un turno di riposo.",
    well: "Il pozzo: bloccato finché non ci cade un altro.", free: "Fuori dal pozzo!", maze: "Perso nel labirinto: torna alla 30.",
    tower: "Chiuso nella torre per 2 turni.", storm: "Una tempesta! Torna alla 46.", bounce: (n) => `Troppo! Rimbalza alla ${n}.`,
    bumped: (n) => `Rimandato alla ${n}.`, first: (n) => `Primo tiro fortunato! Dritto alla ${n}.`,
    skipInn: "Riposa all'osteria.", skipTower: "Ancora nella torre.", skipWell: "Ancora nel pozzo.", out: "Uscito dal pozzo!",
    youWin: "Hai raggiunto il castello!", wins: (n) => `${n} ha raggiunto la 63`, winBody: "Primo sulla 63. La strada dell'oca è tua.", loseBody: "Per poco! Un'altra partita?",
    rolls: "Tiri", geese: "Oche", time: "Tempo", kicker: "Gioco dell'oca",
    sq: { bridge: "PONTE", inn: "OSTERIA", well: "POZZO", maze: "LABIRINTO", tower: "TORRE", storm: "TEMPESTA", goose: "OCA" },
  },
  nl: {
    help: "Gooi met twee dobbelstenen en loop. Ganzen laten je verder vliegen; de brug, het doolhof, de herberg, de put, de toren en de storm veranderen je weg. Wie als eerste 63 haalt, wint.",
    tagline: "Ren de heuvel op naar vakje 63. Land op een gans en hij vliegt je verder.",
    rivals: "Tegenstanders", players: "Spelers", vsHops: "tegen Hops", sameDevice: "Zelfde apparaat", online: "Online", play: "Spelen", howTo: "Zo speel je", gotIt: "Begrepen",
    rules: [
      "Gooi twee dobbelstenen en loop zoveel vakjes.",
      "Gans: vlieg nog eens hetzelfde aantal.",
      "6 Brug: meteen door naar 12.",
      "19 Herberg: één beurt rusten.",
      "31 Put: vast tot iemand anders erin valt, of 3 beurten.",
      "42 Doolhof: verdwaald, terug naar 30.",
      "52 Toren: 2 beurten opgesloten.",
      "58 Storm: terug naar 46.",
      "Land je op iemand, dan gaat die terug naar waar jij vandaan kwam.",
      "Haal of passeer 63 om te winnen.",
      "Een eerste worp van 6+3 springt naar 26, 5+4 naar 53.",
    ],
    roll: "Gooien", view: "Hele bord", menu: "Menu", back: "Terug naar het spel", playAgain: "Nog een keer", start: "Start", loading: "Het bord wordt klaargezet…",
    you: "Jij", player: (n) => `Speler ${n}`,
    yourTurn: "Jouw beurt: gooi de stenen!", turnOf: (n) => `${n}, jouw beurt: gooi de stenen!`, rolling: "Gooit…", rolled: sum,
    goose: (n) => `Gans! Vlieg nog ${n} verder.`, bridge: "De brug: door naar 12.", inn: "De herberg: één beurt rust.",
    well: "De put: vast tot iemand anders erin valt.", free: "Uit de put!", maze: "Verdwaald in het doolhof: terug naar 30.",
    tower: "2 beurten opgesloten in de toren.", storm: "Storm! Terug naar 46.", bounce: (n) => `Te ver! Terug naar ${n}.`,
    bumped: (n) => `Teruggestuurd naar ${n}.`, first: (n) => `Geluksworp! Meteen naar ${n}.`,
    skipInn: "Rust in de herberg.", skipTower: "Nog in de toren.", skipWell: "Nog in de put.", out: "Uit de put geklommen!",
    youWin: "Je hebt het kasteel gehaald!", wins: (n) => `${n} haalde vakje 63`, winBody: "Als eerste op 63. De ganzenweg is van jou.", loseBody: "Bijna! Nog een potje?",
    rolls: "Worpen", geese: "Ganzen", time: "Tijd", kicker: "Ganzenbord",
    sq: { bridge: "BRUG", inn: "HERBERG", well: "PUT", maze: "DOOLHOF", tower: "TOREN", storm: "STORM", goose: "GANS" },
  },
  sv: {
    help: "Slå två tärningar och gå. Gässen flyger dig vidare; bron, labyrinten, värdshuset, brunnen, tornet och stormen ändrar din väg. Den som först når 63 vinner.",
    tagline: "Spring uppför kullen till ruta 63. Landa på en gås så flyger den dig vidare.",
    rivals: "Motståndare", players: "Spelare", vsHops: "mot Hops", sameDevice: "Samma enhet", online: "Online", play: "Spela", howTo: "Så spelar du", gotIt: "Uppfattat",
    rules: [
      "Slå två tärningar och gå så många rutor.",
      "Gås: flyg samma antal en gång till.",
      "6 Bro: direkt till 12.",
      "19 Värdshus: vila ett varv.",
      "31 Brunn: fast tills någon annan ramlar i, eller 3 varv.",
      "42 Labyrint: vilse, tillbaka till 30.",
      "52 Torn: inlåst i 2 varv.",
      "58 Storm: tillbaka till 46.",
      "Landar du på någon går hen tillbaka dit du startade.",
      "Nå eller passera 63 för att vinna.",
      "Ett första kast på 6+3 hoppar till 26, 5+4 till 53.",
    ],
    roll: "Slå tärningarna", view: "Hela brädet", menu: "Meny", back: "Tillbaka till spelet", playAgain: "Spela igen", start: "Start", loading: "Brädet läggs ut…",
    you: "Du", player: (n) => `Spelare ${n}`,
    yourTurn: "Din tur: slå tärningarna!", turnOf: (n) => `${n}, din tur: slå tärningarna!`, rolling: "Slår…", rolled: sum,
    goose: (n) => `Gås! Flyg ${n} till.`, bridge: "Bron: vidare till 12.", inn: "Värdshuset: vila ett varv.",
    well: "Brunnen: fast tills någon annan ramlar i.", free: "Ute ur brunnen!", maze: "Vilse i labyrinten: tillbaka till 30.",
    tower: "Inlåst i tornet i 2 varv.", storm: "Storm! Tillbaka till 46.", bounce: (n) => `För långt! Studsa tillbaka till ${n}.`,
    bumped: (n) => `Skickad tillbaka till ${n}.`, first: (n) => `Lyckat första kast! Direkt till ${n}.`,
    skipInn: "Vilar på värdshuset.", skipTower: "Fortfarande i tornet.", skipWell: "Fortfarande i brunnen.", out: "Klättrade upp ur brunnen!",
    youWin: "Du nådde slottet!", wins: (n) => `${n} nådde ruta 63`, winBody: "Först till 63. Gåsvägen är din.", loseBody: "Nära! En gång till?",
    rolls: "Kast", geese: "Gäss", time: "Tid", kicker: "Gåsspelet",
    sq: { bridge: "BRO", inn: "VÄRDSHUS", well: "BRUNN", maze: "LABYRINT", tower: "TORN", storm: "STORM", goose: "GÅS" },
  },
  ja: {
    help: "サイコロを2つ振って進みます。ガチョウのマスでは飛んで進み、橋・迷路・宿屋・井戸・塔・嵐のマスで道が変わります。いちばんに63に着いた人の勝ちです。",
    tagline: "丘の上の63マスを目指すすごろく。ガチョウに止まると、飛んで進めます。",
    rivals: "相手", players: "人数", vsHops: "Hopsと対戦", sameDevice: "1台で遊ぶ", online: "オンライン", play: "遊ぶ", howTo: "遊び方", gotIt: "わかった",
    rules: [
      "サイコロを2つ振って、出た目だけ進みます。",
      "ガチョウ：同じ数だけもう一度飛びます。",
      "6 橋：12までひとっ飛び。",
      "19 宿屋：1回休み。",
      "31 井戸：だれかが落ちてくるか、3回たつまで出られません。",
      "42 迷路：迷って30に戻ります。",
      "52 塔：2回休み。",
      "58 嵐：46まで吹き戻されます。",
      "人のいるマスに止まると、その人はあなたが出発したマスに戻ります。",
      "63に着くか、こえたら勝ち。",
      "最初の1投で6と3なら26へ、5と4なら53へ。",
    ],
    roll: "サイコロを振る", view: "盤全体", menu: "メニュー", back: "ゲームに戻る", playAgain: "もう一度", start: "ふりだし", loading: "盤を用意しています…",
    you: "あなた", player: (n) => `プレイヤー${n}`,
    yourTurn: "あなたの番です。サイコロを振ってください！", turnOf: (n) => `${n}の番です。サイコロを振ってください！`, rolling: "振っています…", rolled: sum,
    goose: (n) => `ガチョウ！さらに${n}マス飛びます。`, bridge: "橋：12へ渡ります。", inn: "宿屋：1回休みです。",
    well: "井戸：だれかが落ちてくるまで出られません。", free: "井戸から出られました！", maze: "迷路で迷子：30に戻ります。",
    tower: "塔に閉じこめられて2回休み。", storm: "嵐！46まで戻ります。", bounce: (n) => `進みすぎ！${n}まで戻ります。`,
    bumped: (n) => `${n}に戻されました。`, first: (n) => `幸運な最初の1投！${n}へひとっ飛び。`,
    skipInn: "宿屋でひと休み。", skipTower: "まだ塔の中です。", skipWell: "まだ井戸の中です。", out: "井戸からはい上がりました！",
    youWin: "お城に着きました！", wins: (n) => `${n}が63に着きました`, winBody: "いちばんに63へ。ガチョウの道はあなたのものです。", loseBody: "おしい！もう一度遊びますか？",
    rolls: "振った回数", geese: "ガチョウ", time: "時間", kicker: "すごろく",
    sq: { bridge: "橋", inn: "宿屋", well: "井戸", maze: "迷路", tower: "塔", storm: "嵐", goose: "ガチョウ" },
  },
  ko: {
    help: "주사위 두 개를 굴려 앞으로 가요. 거위 칸에서는 날아서 더 가고, 다리·미로·여관·우물·탑·폭풍 칸은 길을 바꿔요. 63에 가장 먼저 도착하면 이겨요.",
    tagline: "언덕 위 63번 칸까지 달려가요. 거위 칸에 서면 날아서 더 가요.",
    rivals: "상대", players: "인원", vsHops: "홉스와 대결", sameDevice: "한 기기로", online: "온라인", play: "시작", howTo: "하는 법", gotIt: "알겠어요",
    rules: [
      "주사위 두 개를 굴려 나온 수만큼 가요.",
      "거위: 같은 수만큼 한 번 더 날아가요.",
      "6 다리: 12로 바로 건너가요.",
      "19 여관: 한 번 쉬어요.",
      "31 우물: 누가 빠질 때까지, 아니면 3번 동안 갇혀요.",
      "42 미로: 길을 잃고 30으로 돌아가요.",
      "52 탑: 두 번 쉬어요.",
      "58 폭풍: 46번으로 날아가요.",
      "누가 있는 칸에 서면 그 사람은 내가 출발한 칸으로 돌아가요.",
      "63에 도착하거나 넘으면 이겨요.",
      "첫 번째 굴림이 6+3이면 26으로, 5+4면 53으로 가요.",
    ],
    roll: "주사위 굴리기", view: "판 전체", menu: "메뉴", back: "게임으로 돌아가기", playAgain: "다시 하기", start: "출발", loading: "판을 준비하고 있어요…",
    you: "나", player: (n) => `플레이어 ${n}`,
    yourTurn: "내 차례예요. 주사위를 굴려요!", turnOf: (n) => `${n} 차례예요. 주사위를 굴려요!`, rolling: "굴리는 중…", rolled: sum,
    goose: (n) => `거위! ${n}칸 더 날아가요.`, bridge: "다리: 12로 건너가요.", inn: "여관: 한 번 쉬어요.",
    well: "우물: 다른 사람이 빠질 때까지 갇혀요.", free: "우물에서 나왔어요!", maze: "미로에서 길을 잃었어요: 30으로.",
    tower: "탑에 갇혀서 두 번 쉬어요.", storm: "폭풍! 46번으로 돌아가요.", bounce: (n) => `너무 멀리 갔어요! ${n}로 돌아가요.`,
    bumped: (n) => `${n}로 돌려보내졌어요.`, first: (n) => `행운의 첫 굴림! ${n}로 바로 가요.`,
    skipInn: "여관에서 쉬는 중.", skipTower: "아직 탑 안이에요.", skipWell: "아직 우물 안이에요.", out: "우물에서 기어 나왔어요!",
    youWin: "성에 도착했어요!", wins: (n) => `${n} 63번 칸 도착`, winBody: "63에 가장 먼저 도착했어요. 거위 길은 내 거예요.", loseBody: "아깝다! 한 판 더?",
    rolls: "굴림", geese: "거위", time: "시간", kicker: "거위 게임",
    sq: { bridge: "다리", inn: "여관", well: "우물", maze: "미로", tower: "탑", storm: "폭풍", goose: "거위" },
  },
};
