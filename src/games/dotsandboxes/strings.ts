import type { Locale } from "@/lib/i18n";

export type DBStrings = {
  help: string;
  friends: string;
  setupTitle: string;
  setupBots: string;
  setupFriends: string;
  grid: string;
  /** Small, Medium, Large. */
  sizes: [string, string, string];
  boxesOf: (n: number) => string;
  playersLabel: string;
  players: (n: number) => string;
  start: string;
  /** By character: you, Hops the frog, Pip the duck, Shelly the turtle. */
  names: [string, string, string, string];
  player: (n: number) => string;
  turnOf: (name: string) => string;
  passTo: (name: string) => string;
  thinking: (name: string) => string;
  pick: string;
  again: string;
  againName: (name: string) => string;
  thirdSide: string;
  gave: (name: string) => string;
  youTook: (n: number) => string;
  took: (name: string, n: number) => string;
  dealt: (name: string) => string;
  youDealt: string;
  noSafe: string;
  resume: string;
  wins: (name: string) => string;
  tie: string;
  fast: string;
  changePlayers: string;
  boxes: string;
  bestTurn: string;
  board: string;
  line: string;
  onlineStart: string;
  onlineGrid: string;
  onlineHopTakes: (name: string) => string;
  teach: {
    take: (n: number) => string;
    takeAll: (n: number) => string;
    double: (name: string) => string;
    doubleLoop: (name: string) => string;
    control: (name: string) => string;
    safe: string;
    giveOne: string;
    giveMiddle: string;
    giveLoop: (n: number) => string;
    giveChain: (n: number) => string;
    sacrifice: (n: number) => string;
    least: (n: number) => string;
    only: string;
  };
};

const en: DBStrings = {
  help: "Take turns drawing one line between two dots next to each other. Draw the fourth side of a box and it's yours, and you draw again. When every box is taken, the most boxes wins.",
  friends: "Friends",
  setupTitle: "New game",
  setupBots: "You against Hops (and his pond friends).",
  setupFriends: "Pass the phone: everyone plays on this screen.",
  grid: "Grid",
  sizes: ["Small", "Medium", "Large"],
  boxesOf: (n) => `${n}×${n} boxes`,
  playersLabel: "Players",
  players: (n) => `${n} players`,
  start: "Start",
  names: ["You", "Hops", "Pip", "Shelly"],
  player: (n) => `Player ${n}`,
  turnOf: (n) => `${n}'s turn`,
  passTo: (n) => `${n}: your turn!`,
  thinking: (n) => `${n} is thinking…`,
  pick: "Your turn: tap between two dots to draw a line.",
  again: "Your box! Draw another line.",
  againName: (n) => `Box for ${n}! ${n} draws again.`,
  thirdSide: "Careful, that's a third side!",
  gave: (n) => `${n} left a box open. Take it!`,
  youTook: (n) => `${n} boxes in one go!`,
  took: (name, n) => `${name} takes ${n} boxes.`,
  dealt: (n) => `${n} leaves you two boxes… and the next chain to open!`,
  youDealt: "Clever: two boxes back to keep control!",
  noSafe: "No safe lines left: every line gives boxes away now.",
  resume: "Welcome back! Your game is right where you left it.",
  wins: (n) => `${n} wins!`,
  tie: "It's a tie!",
  fast: "Fast",
  changePlayers: "New setup",
  boxes: "Boxes",
  bestTurn: "Best turn",
  board: "Dots and Boxes grid",
  line: "Line",
  onlineStart: "Your colour is pink. Draw lines, close boxes, and don't give away a third side!",
  onlineGrid: "Online games are played on the 5×5 grid.",
  onlineHopTakes: (n) => `${n} left, so I'll play their lines!`,
  teach: {
    take: (n) => (n === 1 ? "Take the free box: it's yours, and you draw again." : `Take the free boxes: ${n} in a row, and you keep drawing.`),
    takeAll: (n) => `Take all ${n}: keeping control isn't worth giving two back this time.`,
    double: (n) => `Sacrifice two boxes now to keep control: take the rest, leave these two, and ${n} has to open the next long chain.`,
    doubleLoop: (n) => `Sacrifice four boxes of this loop to keep control: ${n} takes them, then has to open the next chain.`,
    control: (n) => `This line gives nothing away, and it leaves ${n} to open the first long chain.`,
    safe: "This line gives nothing away: no box gets a third side.",
    giveOne: "Every line gives something away now. Give the smallest: just one box.",
    giveMiddle: "Give these two boxes with the middle line, so they can't be handed back to you.",
    giveLoop: (n) => `Open the loop of ${n}: keeping control of a loop costs four boxes.`,
    giveChain: (n) => `Only long chains are left: give the shortest one (${n} boxes).`,
    sacrifice: (n) => `Give ${n === 1 ? "this box" : `these ${n} boxes`} away now: it changes who has to open the long chains later.`,
    least: (n) => `Every line gives boxes away: this one gives the fewest (${n}).`,
    only: "This is the only line left.",
  },
};

const es: DBStrings = {
  help: "Por turnos, traza una línea entre dos puntos vecinos. Si cierras el cuarto lado de una caja, es tuya y vuelves a jugar. Cuando no quedan cajas, gana quien tenga más.",
  friends: "Amigos",
  setupTitle: "Nueva partida",
  setupBots: "Tú contra Hops (y sus amigos de la charca).",
  setupFriends: "Pasad el móvil: todos juegan en esta pantalla.",
  grid: "Tablero",
  sizes: ["Pequeño", "Mediano", "Grande"],
  boxesOf: (n) => `${n}×${n} cajas`,
  playersLabel: "Jugadores",
  players: (n) => `${n} jugadores`,
  start: "Empezar",
  names: ["Tú", "Hops", "Pip", "Shelly"],
  player: (n) => `Jugador ${n}`,
  turnOf: (n) => `Turno de ${n}`,
  passTo: (n) => `${n}: ¡te toca!`,
  thinking: (n) => `${n} está pensando…`,
  pick: "Te toca: toca entre dos puntos para trazar una línea.",
  again: "¡Caja para ti! Traza otra línea.",
  againName: (n) => `¡Caja para ${n}! ${n} vuelve a jugar.`,
  thirdSide: "¡Cuidado, ese es un tercer lado!",
  gave: (n) => `${n} dejó una caja abierta. ¡Tómala!`,
  youTook: (n) => `¡${n} cajas de una vez!`,
  took: (name, n) => `${name} se lleva ${n} cajas.`,
  dealt: (n) => `${n} te deja dos cajas… ¡y te toca abrir la siguiente cadena!`,
  youDealt: "¡Muy listo: devuelves dos cajas para mantener el control!",
  noSafe: "No quedan líneas seguras: ahora cada línea regala cajas.",
  resume: "¡Hola de nuevo! Tu partida está donde la dejaste.",
  wins: (n) => `¡Gana ${n}!`,
  tie: "¡Empate!",
  fast: "Rápido",
  changePlayers: "Cambiar",
  boxes: "Cajas",
  bestTurn: "Mejor turno",
  board: "Tablero de Timbiriche",
  line: "Línea",
  onlineStart: "Tu color es el rosa. Traza líneas, cierra cajas y no regales un tercer lado.",
  onlineGrid: "Online se juega en el tablero de 5×5.",
  onlineHopTakes: (n) => `${n} se fue, así que yo juego sus líneas.`,
  teach: {
    take: (n) => (n === 1 ? "Toma la caja libre: es tuya y vuelves a jugar." : `Toma las cajas libres: ${n} seguidas, y sigues jugando.`),
    takeAll: (n) => `Llévate las ${n}: esta vez no vale la pena devolver dos para mantener el control.`,
    double: (n) => `Sacrifica dos cajas para mantener el control: toma el resto, deja estas dos y ${n} tendrá que abrir la siguiente cadena larga.`,
    doubleLoop: (n) => `Sacrifica cuatro cajas de este ciclo para mantener el control: ${n} se las lleva y luego tiene que abrir la siguiente cadena.`,
    control: (n) => `Esta línea no regala nada y deja a ${n} la tarea de abrir la primera cadena larga.`,
    safe: "Esta línea no regala nada: ninguna caja queda con tres lados.",
    giveOne: "Ahora todas las líneas regalan algo. Regala lo mínimo: una sola caja.",
    giveMiddle: "Regala estas dos cajas con la línea del medio, así no te las pueden devolver.",
    giveLoop: (n) => `Abre el ciclo de ${n}: mantener el control de un ciclo cuesta cuatro cajas.`,
    giveChain: (n) => `Solo quedan cadenas largas: regala la más corta (${n} cajas).`,
    sacrifice: (n) => `Regala ${n === 1 ? "esta caja" : `estas ${n} cajas`} ahora: así cambia quién tendrá que abrir las cadenas largas.`,
    least: (n) => `Todas las líneas regalan cajas: esta regala menos (${n}).`,
    only: "Es la única línea que queda.",
  },
};

const pt: DBStrings = {
  help: "Na sua vez, trace uma linha entre dois pontos vizinhos. Quem fecha o quarto lado de um quadrado fica com ele e joga de novo. Quando todos os quadrados forem fechados, vence quem tiver mais.",
  friends: "Amigos",
  setupTitle: "Novo jogo",
  setupBots: "Você contra o Hops (e os amigos da lagoa).",
  setupFriends: "Passe o celular: todos jogam nesta tela.",
  grid: "Tabuleiro",
  sizes: ["Pequeno", "Médio", "Grande"],
  boxesOf: (n) => `${n}×${n} quadrados`,
  playersLabel: "Jogadores",
  players: (n) => `${n} jogadores`,
  start: "Começar",
  names: ["Você", "Hops", "Pip", "Shelly"],
  player: (n) => `Jogador ${n}`,
  turnOf: (n) => `Vez de ${n}`,
  passTo: (n) => `${n}: sua vez!`,
  thinking: (n) => `${n} está pensando…`,
  pick: "Sua vez: toque entre dois pontos para traçar uma linha.",
  again: "Quadrado seu! Trace outra linha.",
  againName: (n) => `Quadrado para ${n}! ${n} joga de novo.`,
  thirdSide: "Cuidado, esse é um terceiro lado!",
  gave: (n) => `${n} deixou um quadrado aberto. Pegue!`,
  youTook: (n) => `${n} quadrados de uma vez!`,
  took: (name, n) => `${name} fecha ${n} quadrados.`,
  dealt: (n) => `${n} deixa dois quadrados para você… e a próxima corrente para abrir!`,
  youDealt: "Esperto: devolveu dois para manter o controle!",
  noSafe: "Acabaram as linhas seguras: agora toda linha entrega quadrados.",
  resume: "Que bom que voltou! Seu jogo está do jeito que você deixou.",
  wins: (n) => `${n} venceu!`,
  tie: "Empate!",
  fast: "Rápido",
  changePlayers: "Trocar",
  boxes: "Quadrados",
  bestTurn: "Melhor vez",
  board: "Tabuleiro do Jogo dos Pontinhos",
  line: "Linha",
  onlineStart: "Sua cor é rosa. Trace linhas, feche quadrados e não entregue um terceiro lado!",
  onlineGrid: "Online, o tabuleiro é de 5×5.",
  onlineHopTakes: (n) => `${n} saiu, então eu jogo as linhas dele!`,
  teach: {
    take: (n) => (n === 1 ? "Pegue o quadrado livre: ele é seu e você joga de novo." : `Pegue os quadrados livres: ${n} seguidos, e você continua jogando.`),
    takeAll: (n) => `Pegue os ${n}: desta vez não vale a pena devolver dois para manter o controle.`,
    double: (n) => `Sacrifique dois quadrados para manter o controle: pegue o resto, deixe estes dois e ${n} terá que abrir a próxima corrente longa.`,
    doubleLoop: (n) => `Sacrifique quatro quadrados deste ciclo para manter o controle: ${n} fica com eles e depois tem que abrir a próxima corrente.`,
    control: (n) => `Esta linha não entrega nada e deixa ${n} com a tarefa de abrir a primeira corrente longa.`,
    safe: "Esta linha não entrega nada: nenhum quadrado fica com três lados.",
    giveOne: "Agora toda linha entrega algo. Entregue o mínimo: só um quadrado.",
    giveMiddle: "Entregue estes dois quadrados pela linha do meio, assim ninguém pode devolvê-los.",
    giveLoop: (n) => `Abra o ciclo de ${n}: manter o controle de um ciclo custa quatro quadrados.`,
    giveChain: (n) => `Só restam correntes longas: entregue a mais curta (${n} quadrados).`,
    sacrifice: (n) => `Entregue ${n === 1 ? "este quadrado" : `estes ${n} quadrados`} agora: isso muda quem vai ter que abrir as correntes longas depois.`,
    least: (n) => `Toda linha entrega quadrados: esta entrega menos (${n}).`,
    only: "Esta é a única linha que sobrou.",
  },
};

const tr: DBStrings = {
  help: "Sırayla yan yana iki nokta arasına bir çizgi çiz. Bir kutunun dördüncü kenarını çizen kutuyu alır ve bir daha oynar. Bütün kutular alınınca en çok kutusu olan kazanır.",
  friends: "Arkadaşlar",
  setupTitle: "Yeni oyun",
  setupBots: "Sen, Hops'a (ve gölet arkadaşlarına) karşı.",
  setupFriends: "Telefonu elden ele verin: herkes bu ekranda oynar.",
  grid: "Tahta",
  sizes: ["Küçük", "Orta", "Büyük"],
  boxesOf: (n) => `${n}×${n} kutu`,
  playersLabel: "Oyuncular",
  players: (n) => `${n} oyuncu`,
  start: "Başla",
  names: ["Sen", "Hops", "Pip", "Shelly"],
  player: (n) => `Oyuncu ${n}`,
  turnOf: (n) => `Sıra: ${n}`,
  passTo: (n) => `${n}: sıra sende!`,
  thinking: (n) => `${n} düşünüyor…`,
  pick: "Sıra sende: çizgi çizmek için iki noktanın arasına dokun.",
  again: "Kutu senin! Bir çizgi daha çiz.",
  againName: (n) => `${n} kutuyu aldı ve bir daha oynuyor.`,
  thirdSide: "Dikkat, bu üçüncü kenar!",
  gave: (n) => `${n} bir kutuyu açık bıraktı. Al onu!`,
  youTook: (n) => `Tek seferde ${n} kutu!`,
  took: (name, n) => `${name} ${n} kutu alıyor.`,
  dealt: (n) => `${n} sana iki kutu bırakıyor… ve sıradaki zinciri açmak da sana kalıyor!`,
  youDealt: "Akıllıca: kontrolü elde tutmak için iki kutuyu geri verdin!",
  noSafe: "Güvenli çizgi kalmadı: artık her çizgi kutu kaptırıyor.",
  resume: "Tekrar hoş geldin! Oyunun bıraktığın yerde.",
  wins: (n) => `${n} kazandı!`,
  tie: "Berabere!",
  fast: "Hızlı",
  changePlayers: "Ayarlar",
  boxes: "Kutular",
  bestTurn: "En iyi el",
  board: "Kutu Kapmaca tahtası",
  line: "Çizgi",
  onlineStart: "Senin rengin pembe. Çizgi çiz, kutu kapat ve üçüncü kenarı verme!",
  onlineGrid: "Online oyunlar 5×5 tahtada oynanır.",
  onlineHopTakes: (n) => `${n} ayrıldı, onun çizgilerini ben çiziyorum!`,
  teach: {
    take: (n) => (n === 1 ? "Boştaki kutuyu al: senin olur ve bir daha oynarsın." : `Boştaki kutuları al: art arda ${n} kutu, oynamaya devam edersin.`),
    takeAll: (n) => `${n} kutunun hepsini al: bu sefer kontrol için ikisini geri vermeye değmez.`,
    double: (n) => `Kontrolü elde tutmak için iki kutu feda et: gerisini al, bu ikisini bırak; sıradaki uzun zinciri ${n} açmak zorunda kalır.`,
    doubleLoop: (n) => `Kontrolü elde tutmak için bu halkadan dört kutu feda et: ${n} onları alır, sonra sıradaki zinciri açmak zorunda kalır.`,
    control: (n) => `Bu çizgi hiçbir şey kaptırmaz ve ilk uzun zinciri ${n} açmak zorunda kalır.`,
    safe: "Bu çizgi hiçbir şey kaptırmaz: hiçbir kutu üçüncü kenarını almaz.",
    giveOne: "Artık her çizgi bir şey kaptırıyor. En azını ver: tek bir kutu.",
    giveMiddle: "Bu iki kutuyu ortadaki çizgiyle ver, böylece sana geri veremezler.",
    giveLoop: (n) => `${n} kutuluk halkayı aç: bir halkada kontrolü tutmak dört kutuya mal olur.`,
    giveChain: (n) => `Sadece uzun zincirler kaldı: en kısasını ver (${n} kutu).`,
    sacrifice: (n) => `${n === 1 ? "Bu kutuyu" : `Bu ${n} kutuyu`} şimdi ver: böylece uzun zincirleri sonra kimin açacağı değişir.`,
    least: (n) => `Her çizgi kutu kaptırıyor: bu en azını kaptırır (${n}).`,
    only: "Kalan tek çizgi bu.",
  },
};

const fr: DBStrings = {
  help: "Chacun son tour, tracez un trait entre deux points voisins. Celui qui ferme le quatrième côté d'une case la gagne et rejoue. Quand toutes les cases sont prises, le plus de cases gagne.",
  friends: "Entre amis",
  setupTitle: "Nouvelle partie",
  setupBots: "Vous contre Hops (et ses amis de la mare).",
  setupFriends: "Passez-vous le téléphone : tout le monde joue sur cet écran.",
  grid: "Grille",
  sizes: ["Petite", "Moyenne", "Grande"],
  boxesOf: (n) => `${n}×${n} cases`,
  playersLabel: "Joueurs",
  players: (n) => `${n} joueurs`,
  start: "Jouer",
  names: ["Vous", "Hops", "Pip", "Shelly"],
  player: (n) => `Joueur ${n}`,
  turnOf: (n) => `Au tour de ${n}`,
  passTo: (n) => `${n} : à toi !`,
  thinking: (n) => `${n} réfléchit…`,
  pick: "À vous : touchez entre deux points pour tracer un trait.",
  again: "Case pour vous ! Tracez un autre trait.",
  againName: (n) => `Case pour ${n} ! ${n} rejoue.`,
  thirdSide: "Attention, c'est un troisième côté !",
  gave: (n) => `${n} a laissé une case ouverte. Prenez-la !`,
  youTook: (n) => `${n} cases d'un coup !`,
  took: (name, n) => `${name} prend ${n} cases.`,
  dealt: (n) => `${n} vous laisse deux cases… et la prochaine chaîne à ouvrir !`,
  youDealt: "Malin : deux cases rendues pour garder le contrôle !",
  noSafe: "Plus de trait sans risque : chaque trait donne des cases maintenant.",
  resume: "Re-bonjour ! Votre partie vous attendait.",
  wins: (n) => `${n} gagne !`,
  tie: "Égalité !",
  fast: "Rapide",
  changePlayers: "Réglages",
  boxes: "Cases",
  bestTurn: "Meilleur tour",
  board: "Grille de Pipopipette",
  line: "Trait",
  onlineStart: "Votre couleur est le rose. Tracez, fermez des cases et ne donnez pas de troisième côté !",
  onlineGrid: "En ligne, on joue sur la grille 5×5.",
  onlineHopTakes: (n) => `${n} est parti, alors je joue ses traits !`,
  teach: {
    take: (n) => (n === 1 ? "Prenez la case libre : elle est à vous et vous rejouez." : `Prenez les cases libres : ${n} d'affilée, et vous continuez.`),
    takeAll: (n) => `Prenez les ${n} : cette fois, garder le contrôle ne vaut pas deux cases.`,
    double: (n) => `Sacrifiez deux cases pour garder le contrôle : prenez le reste, laissez ces deux-là, et ${n} devra ouvrir la prochaine longue chaîne.`,
    doubleLoop: (n) => `Sacrifiez quatre cases de cette boucle pour garder le contrôle : ${n} les prend, puis doit ouvrir la chaîne suivante.`,
    control: (n) => `Ce trait ne donne rien et laisse à ${n} le soin d'ouvrir la première longue chaîne.`,
    safe: "Ce trait ne donne rien : aucune case n'a de troisième côté.",
    giveOne: "Chaque trait donne quelque chose maintenant. Donnez le moins possible : une seule case.",
    giveMiddle: "Donnez ces deux cases par le trait du milieu : on ne pourra pas vous les rendre.",
    giveLoop: (n) => `Ouvrez la boucle de ${n} : garder le contrôle d'une boucle coûte quatre cases.`,
    giveChain: (n) => `Il ne reste que de longues chaînes : donnez la plus courte (${n} cases).`,
    sacrifice: (n) => `Donnez ${n === 1 ? "cette case" : `ces ${n} cases`} maintenant : cela change qui devra ouvrir les longues chaînes plus tard.`,
    least: (n) => `Chaque trait donne des cases : celui-ci en donne le moins (${n}).`,
    only: "C'est le dernier trait.",
  },
};

const de: DBStrings = {
  help: "Abwechselnd zieht jeder eine Linie zwischen zwei benachbarten Punkten. Wer die vierte Seite eines Kästchens zieht, bekommt es und ist gleich noch mal dran. Sind alle Kästchen vergeben, gewinnt, wer die meisten hat.",
  friends: "Freunde",
  setupTitle: "Neues Spiel",
  setupBots: "Du gegen Hops (und seine Teichfreunde).",
  setupFriends: "Reicht das Handy weiter: alle spielen auf diesem Bildschirm.",
  grid: "Spielfeld",
  sizes: ["Klein", "Mittel", "Groß"],
  boxesOf: (n) => `${n}×${n} Kästchen`,
  playersLabel: "Spieler",
  players: (n) => `${n} Spieler`,
  start: "Los geht's",
  names: ["Du", "Hops", "Pip", "Shelly"],
  player: (n) => `Spieler ${n}`,
  turnOf: (n) => `${n} ist dran`,
  passTo: (n) => `${n}: du bist dran!`,
  thinking: (n) => `${n} überlegt…`,
  pick: "Du bist dran: tippe zwischen zwei Punkte, um eine Linie zu ziehen.",
  again: "Dein Kästchen! Zieh noch eine Linie.",
  againName: (n) => `Kästchen für ${n}! ${n} ist noch mal dran.`,
  thirdSide: "Vorsicht, das ist eine dritte Seite!",
  gave: (n) => `${n} hat ein Kästchen offen gelassen. Schnapp es dir!`,
  youTook: (n) => `${n} Kästchen auf einmal!`,
  took: (name, n) => `${name} holt ${n} Kästchen.`,
  dealt: (n) => `${n} lässt dir zwei Kästchen… und du musst die nächste Kette öffnen!`,
  youDealt: "Schlau: zwei Kästchen zurück, um die Kontrolle zu behalten!",
  noSafe: "Keine sicheren Linien mehr: jetzt verschenkt jede Linie Kästchen.",
  resume: "Willkommen zurück! Dein Spiel wartet genau da, wo du aufgehört hast.",
  wins: (n) => `${n} gewinnt!`,
  tie: "Unentschieden!",
  fast: "Schnell",
  changePlayers: "Einstellungen",
  boxes: "Kästchen",
  bestTurn: "Bester Zug",
  board: "Käsekästchen-Spielfeld",
  line: "Linie",
  onlineStart: "Deine Farbe ist Pink. Zieh Linien, schließ Kästchen und verschenk keine dritte Seite!",
  onlineGrid: "Online wird auf dem 5×5-Feld gespielt.",
  onlineHopTakes: (n) => `${n} ist weg, also ziehe ich seine Linien!`,
  teach: {
    take: (n) => (n === 1 ? "Nimm das freie Kästchen: Es gehört dir und du bist noch mal dran." : `Nimm die freien Kästchen: ${n} am Stück, und du bleibst dran.`),
    takeAll: (n) => `Nimm alle ${n}: Diesmal lohnt es sich nicht, zwei für die Kontrolle zurückzugeben.`,
    double: (n) => `Opfere jetzt zwei Kästchen, um die Kontrolle zu behalten: Nimm den Rest, lass diese zwei liegen, und ${n} muss die nächste lange Kette öffnen.`,
    doubleLoop: (n) => `Opfere vier Kästchen dieses Rings, um die Kontrolle zu behalten: ${n} nimmt sie und muss dann die nächste Kette öffnen.`,
    control: (n) => `Diese Linie verschenkt nichts und überlässt es ${n}, die erste lange Kette zu öffnen.`,
    safe: "Diese Linie verschenkt nichts: Kein Kästchen bekommt eine dritte Seite.",
    giveOne: "Jetzt verschenkt jede Linie etwas. Gib so wenig wie möglich: nur ein Kästchen.",
    giveMiddle: "Gib diese zwei Kästchen mit der mittleren Linie her, dann kann man sie dir nicht zurückgeben.",
    giveLoop: (n) => `Öffne den Ring aus ${n}: Die Kontrolle über einen Ring kostet vier Kästchen.`,
    giveChain: (n) => `Es sind nur noch lange Ketten übrig: Gib die kürzeste her (${n} Kästchen).`,
    sacrifice: (n) => `Gib ${n === 1 ? "dieses Kästchen" : `diese ${n} Kästchen`} jetzt her: So ändert sich, wer später die langen Ketten öffnen muss.`,
    least: (n) => `Jede Linie verschenkt Kästchen: Diese verschenkt am wenigsten (${n}).`,
    only: "Das ist die letzte Linie.",
  },
};

export const dbStrings: Record<Locale, DBStrings> = { en, es, pt, tr, fr, de };
