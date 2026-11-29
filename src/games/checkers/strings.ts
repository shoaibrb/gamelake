import type { Locale } from "@/lib/i18n";
import type { LessonKind } from "./engine";

export type CheckersStrings = {
  board: string;
  help: string;
  green: string;
  wood: string;
  greenTurn: string;
  woodTurn: string;
  greenWins: string;
  woodWins: string;
  /** Tapped a piece that can't move because another piece has to jump. */
  mustJump: string;
  /** Hops reacts to a multi-jump against him. */
  ouch: (n: number) => string;
  /** Hops pulls off a multi-jump. */
  combo: (n: number) => string;
  crownYou: string;
  crownHop: string;
  crowned: string;
  /** Online: which side you have this round. */
  onlineGreen: string;
  onlineWood: string;
  reason: Record<"captured" | "blocked" | "quiet" | "repeat", string>;
  /** Name for the other side in Teach me ("Hops", or "your opponent" in 2-player), used as a subject. */
  opp: { hop: string; friend: string };
  teach: Record<LessonKind, (o: string, n: number) => string>;
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const checkersStrings: Record<Locale, CheckersStrings> = {
  en: {
    board: "Checkers board",
    help: "Tap or drag a black checker to a glowing square. We play the classic 8×8 rules: men move diagonally forward, jumps are a must, kings move both ways.",
    green: "Black",
    wood: "Ivory",
    greenTurn: "Black's turn",
    woodTurn: "Ivory's turn",
    greenWins: "Black wins!",
    woodWins: "Ivory wins!",
    mustJump:
      "You have to jump! In checkers a capture is a must, so one of the glowing pieces has to take.",
    ouch: (n) => (n >= 3 ? "A triple jump?! Ouch!" : "A double jump! Ouch!"),
    combo: (n) => (n >= 3 ? "Triple jump!" : "Double jump! Hehe!"),
    crownYou: "Uh oh, you got a king! It can move backward now.",
    crownHop: "Crown me! Now I can hop both ways.",
    crowned: "Crowned! A king moves both ways.",
    onlineGreen: "You're black this round, so you go first.",
    onlineWood: "You're ivory this round. Black goes first, then it's you.",
    reason: {
      captured: "Every piece was captured",
      blocked: "No moves left",
      quiet: "40 moves each without a capture",
      repeat: "The same position came up three times",
    },
    opp: { hop: "Hops", friend: "your opponent" },
    teach: {
      multi: (_, n) =>
        `Jump with this piece: you must capture anyway, and this one takes ${n} pieces in a row!`,
      onlyJump: () =>
        "You have to capture when you can, and this is your only jump. Take it!",
      jumpSetup: () =>
        "Captures are a must. This jump lands safely and sets up another jump next turn.",
      jumpSafe: (o) =>
        `Captures are a must. Take this one: it lands where ${o} can't jump you back.`,
      jump: () =>
        "Captures are a must. Of all your jumps, this one works out best.",
      crown: () =>
        "Move here to get crowned! A king can move backward as well as forward.",
      trade: (o) =>
        `Offer a trade: ${o} must jump this piece, and then you jump right back.`,
      escape: () =>
        "This piece was in danger. Moving it here gets it out of reach.",
      block: (o) =>
        `${cap(o)} was about to jump one of your pieces. This move closes the gap.`,
      threat: () =>
        "This move is safe, and next turn it threatens to jump one of the other side's pieces.",
      backRow: (o) =>
        `Keep your back row at home so ${o} can't crown. Move this piece instead: it's safe.`,
      edge: () =>
        "Move toward the edge: a piece on the side of the board can't be jumped.",
      king: () =>
        "Bring your king after the other side's pieces. Kings are the best hunters because they move both ways.",
      safe: () =>
        "This move is safe: nothing can jump it, and it inches toward the far side to crown.",
    },
  },
  es: {
    board: "Tablero de damas",
    help: "Toca o arrastra una ficha negra a una casilla brillante. Jugamos con las reglas clásicas de 8×8 (damas inglesas): los peones avanzan en diagonal, comer es obligatorio y las damas van en ambas direcciones, de una casilla en una.",
    green: "Negras",
    wood: "Marfil",
    greenTurn: "Turno de las negras",
    woodTurn: "Turno de las marfil",
    greenWins: "¡Ganan las negras!",
    woodWins: "¡Ganan las marfil!",
    mustJump:
      "¡Tienes que comer! En las damas capturar es obligatorio, así que una de las fichas brillantes debe saltar.",
    ouch: (n) =>
      n >= 3 ? "¡¿Un salto triple?! ¡Ay!" : "¡Un salto doble! ¡Ay!",
    combo: (n) => (n >= 3 ? "¡Salto triple!" : "¡Salto doble! ¡Jeje!"),
    crownYou: "¡Uy, ya tienes una dama! Ahora puede ir hacia atrás.",
    crownHop: "¡Coróname! Ahora salto en las dos direcciones.",
    crowned: "¡Coronada! Una dama se mueve en ambas direcciones.",
    onlineGreen: "Esta vez llevas las negras, así que empiezas tú.",
    onlineWood: "Esta vez llevas las marfil. Empiezan las negras y luego vas tú.",
    reason: {
      captured: "Todas las fichas fueron capturadas",
      blocked: "No quedan movimientos",
      quiet: "40 jugadas cada uno sin capturas",
      repeat: "La misma posición se repitió tres veces",
    },
    opp: { hop: "Hops", friend: "tu rival" },
    teach: {
      multi: (_, n) =>
        `Salta con esta ficha: tienes que comer de todos modos, ¡y esta se lleva ${n} fichas seguidas!`,
      onlyJump: () =>
        "Comer es obligatorio cuando puedes, y este es tu único salto. ¡Hazlo!",
      jumpSetup: () =>
        "Comer es obligatorio. Este salto cae en un lugar seguro y prepara otro salto para el próximo turno.",
      jumpSafe: (o) =>
        `Comer es obligatorio. Elige este: cae donde ${o} no puede comerte de vuelta.`,
      jump: () =>
        "Comer es obligatorio. De todos tus saltos, este es el que mejor sale.",
      crown: () =>
        "¡Muévete aquí para coronar! Una dama puede ir hacia atrás y hacia delante.",
      trade: (o) =>
        `Ofrece un cambio: ${o} tiene que comer esta ficha y luego tú comes de vuelta.`,
      escape: () =>
        "Esta ficha estaba en peligro. Aquí queda fuera de alcance.",
      block: (o) =>
        `${cap(o)} estaba a punto de comer una de tus fichas. Este movimiento cierra el hueco.`,
      threat: () =>
        "Este movimiento es seguro y amenaza con comer una ficha rival en el próximo turno.",
      backRow: (o) =>
        `Deja tu última fila en casa para que ${o} no pueda coronar. Mueve esta ficha: aquí está a salvo.`,
      edge: () =>
        "Muévete hacia el borde: una ficha en el lateral no se puede comer.",
      king: () =>
        "Lleva tu dama a por las fichas rivales. Las damas son las mejores cazadoras porque van en ambas direcciones.",
      safe: () =>
        "Este movimiento es seguro: nadie puede comerla y avanza un poco hacia la coronación.",
    },
  },
  pt: {
    board: "Tabuleiro de damas",
    help: "Toque ou arraste uma peça preta até uma casa brilhante. Jogamos as regras clássicas 8×8 (damas inglesas): as pedras andam na diagonal para a frente, capturar é obrigatório e as damas andam uma casa para os dois lados.",
    green: "Pretas",
    wood: "Marfim",
    greenTurn: "Vez das pretas",
    woodTurn: "Vez das marfim",
    greenWins: "As pretas venceram!",
    woodWins: "As marfim venceram!",
    mustJump:
      "Você tem que capturar! Nas damas a captura é obrigatória, então uma das peças brilhantes precisa comer.",
    ouch: (n) => (n >= 3 ? "Captura tripla?! Ai!" : "Captura dupla! Ai!"),
    combo: (n) => (n >= 3 ? "Captura tripla!" : "Captura dupla! Hehe!"),
    crownYou: "Opa, você fez uma dama! Agora ela anda para trás também.",
    crownHop: "Virei dama! Agora pulo para os dois lados.",
    crowned: "Virou dama! A dama anda para os dois lados.",
    onlineGreen: "Nesta rodada você joga com as pretas e começa.",
    onlineWood: "Nesta rodada você joga com as marfim. As pretas começam, depois é sua vez.",
    reason: {
      captured: "Todas as peças foram capturadas",
      blocked: "Sem lances possíveis",
      quiet: "40 lances de cada lado sem captura",
      repeat: "A mesma posição se repetiu três vezes",
    },
    opp: { hop: "o Hops", friend: "o adversário" },
    teach: {
      multi: (_, n) =>
        `Pule com esta peça: a captura é obrigatória mesmo, e esta leva ${n} peças seguidas!`,
      onlyJump: () =>
        "Capturar é obrigatório quando dá, e este é o seu único salto. Vai!",
      jumpSetup: () =>
        "Capturar é obrigatório. Este salto cai num lugar seguro e prepara outra captura no próximo lance.",
      jumpSafe: (o) =>
        `Capturar é obrigatório. Escolha este: cai onde ${o} não consegue comer de volta.`,
      jump: () =>
        "Capturar é obrigatório. De todos os seus saltos, este é o melhor.",
      crown: () =>
        "Ande até aqui para virar dama! A dama anda para trás e para a frente.",
      trade: (o) =>
        `Ofereça uma troca: ${o} é obrigado a comer esta peça, e aí você come de volta.`,
      escape: () =>
        "Esta peça estava em perigo. Aqui ela fica fora de alcance.",
      block: (o) =>
        `${cap(o)} ia comer uma das suas peças. Este lance fecha o buraco.`,
      threat: () =>
        "Este lance é seguro e ameaça comer uma peça do outro lado no próximo lance.",
      backRow: (o) =>
        `Deixe sua última fila em casa para que ${o} não vire dama. Mexa esta peça: aqui ela está segura.`,
      edge: () =>
        "Vá para a borda: uma peça na lateral do tabuleiro não pode ser comida.",
      king: () =>
        "Leve sua dama atrás das peças do outro lado. Damas são ótimas caçadoras porque andam para os dois lados.",
      safe: () =>
        "Este lance é seguro: ninguém consegue comer a peça, e ela avança rumo à coroação.",
    },
  },
  tr: {
    board: "Dama tahtası",
    help: "Siyah bir taşı parlayan kareye dokunarak ya da sürükleyerek taşı. Klasik 8×8 (Amerikan dama) kurallarıyla oynuyoruz: taşlar çapraz ileri gider, almak zorunludur, damalar iki yöne birer kare gider.",
    green: "Siyah",
    wood: "Fildişi",
    greenTurn: "Sıra siyahta",
    woodTurn: "Sıra fildişinde",
    greenWins: "Siyah kazandı!",
    woodWins: "Fildişi kazandı!",
    mustJump:
      "Taş almak zorundasın! Damada almak zorunludur, bu yüzden parlayan taşlardan biri almalı.",
    ouch: (n) => (n >= 3 ? "Üçlü atlama mı?! Ah!" : "Çifte atlama! Ah!"),
    combo: (n) => (n >= 3 ? "Üçlü atlama!" : "Çifte atlama! Hehe!"),
    crownYou: "Eyvah, dama çıkardın! Artık geri de gidebilir.",
    crownHop: "Dama oldum! Artık iki yöne de zıplarım.",
    crowned: "Dama oldu! Dama iki yöne de gider.",
    onlineGreen: "Bu el siyahsın, ilk hamle senin.",
    onlineWood: "Bu el fildişisin. Önce siyah oynar, sonra sen.",
    reason: {
      captured: "Bütün taşlar alındı",
      blocked: "Oynanacak hamle kalmadı",
      quiet: "Taş alınmadan 40'ar hamle",
      repeat: "Aynı konum üç kez tekrarlandı",
    },
    opp: { hop: "Hops", friend: "rakibin" },
    teach: {
      multi: (_, n) =>
        `Bu taşla atla: zaten almak zorundasın ve bu hamle art arda ${n} taş alıyor!`,
      onlyJump: () => "Alabiliyorsan almak zorundasın ve tek atlaman bu. Hadi!",
      jumpSetup: () =>
        "Almak zorunlu. Bu atlama güvenli bir kareye iner ve bir sonraki tura yeni bir alma hazırlar.",
      jumpSafe: () => "Almak zorunlu. Bunu seç: indiği yerde geri alınamaz.",
      jump: () => "Almak zorunlu. Bütün atlamaların arasında en iyisi bu.",
      crown: () =>
        "Dama olmak için buraya git! Dama hem ileri hem geri gidebilir.",
      trade: (o) =>
        `Takas teklif et: ${o} bu taşı almak zorunda, sonra sen hemen geri alırsın.`,
      escape: () => "Bu taş tehlikedeydi. Burada artık alınamaz.",
      block: (o) =>
        `${cap(o)} senin taşlarından birini almak üzereydi. Bu hamle boşluğu kapatır.`,
      threat: () =>
        "Bu hamle güvenli ve bir sonraki turda karşı tarafın bir taşını almayı tehdit eder.",
      backRow: (o) =>
        `Arka sıranı yerinde tut ki ${o} dama çıkaramasın. Bunun yerine bu taşı oyna: burada güvende.`,
      edge: () => "Kenara doğru git: tahtanın kenarındaki taş alınamaz.",
      king: () =>
        "Damanı karşı tarafın taşlarına doğru götür. Damalar iki yöne gittiği için en iyi avcılardır.",
      safe: () =>
        "Bu hamle güvenli: hiçbir taş onu alamaz ve dama olmak için biraz daha ilerler.",
    },
  },
  fr: {
    board: "Damier",
    help: "Touchez ou faites glisser un pion noir vers une case lumineuse. On joue les règles classiques sur 8×8 (dames anglaises) : les pions avancent en diagonale, la prise est obligatoire, les dames vont dans les deux sens, case par case.",
    green: "Noirs",
    wood: "Ivoire",
    greenTurn: "Aux noirs",
    woodTurn: "Aux ivoire",
    greenWins: "Les noirs gagnent !",
    woodWins: "Les ivoire gagnent !",
    mustJump:
      "Vous devez prendre ! Aux dames la prise est obligatoire, donc une des pièces lumineuses doit sauter.",
    ouch: (n) =>
      n >= 3 ? "Une rafle triple ?! Aïe !" : "Une prise double ! Aïe !",
    combo: (n) => (n >= 3 ? "Rafle triple !" : "Prise double ! Hihi !"),
    crownYou: "Oh oh, vous avez une dame ! Elle peut reculer maintenant.",
    crownHop: "Je suis dame ! Je saute dans les deux sens.",
    crowned: "Dame ! Elle se déplace dans les deux sens.",
    onlineGreen: "Vous avez les noirs cette manche : à vous de commencer.",
    onlineWood: "Vous avez les ivoire cette manche. Les noirs commencent, puis c'est à vous.",
    reason: {
      captured: "Toutes les pièces ont été prises",
      blocked: "Plus aucun coup possible",
      quiet: "40 coups chacun sans prise",
      repeat: "La même position est revenue trois fois",
    },
    opp: { hop: "Hops", friend: "l'adversaire" },
    teach: {
      multi: (_, n) =>
        `Sautez avec ce pion : la prise est obligatoire de toute façon, et celle-ci rafle ${n} pièces d'un coup !`,
      onlyJump: () =>
        "La prise est obligatoire quand elle est possible, et c'est votre seul saut. Allez-y !",
      jumpSetup: () =>
        "La prise est obligatoire. Ce saut atterrit en sécurité et prépare une autre prise au tour suivant.",
      jumpSafe: (o) =>
        `La prise est obligatoire. Prenez celle-ci : elle atterrit là où ${o} ne peut pas reprendre.`,
      jump: () =>
        "La prise est obligatoire. De tous vos sauts, c'est celui-ci le meilleur.",
      crown: () =>
        "Allez ici pour être couronné ! Une dame peut reculer comme avancer.",
      trade: (o) =>
        `Proposez un échange : ${o} doit prendre ce pion, puis vous reprenez aussitôt.`,
      escape: () => "Ce pion était en danger. Ici, il est hors de portée.",
      block: (o) =>
        `${cap(o)} allait prendre un de vos pions. Ce coup bouche le trou.`,
      threat: () =>
        "Ce coup est sûr et menace de prendre une pièce adverse au tour suivant.",
      backRow: (o) =>
        `Gardez votre dernière rangée à la maison pour que ${o} ne puisse pas aller à dame. Jouez plutôt ce pion : il est en sécurité.`,
      edge: () =>
        "Allez vers le bord : un pion sur le côté du damier ne peut pas être pris.",
      king: () =>
        "Envoyez votre dame chasser les pièces adverses. Les dames sont les meilleures chasseuses car elles vont dans les deux sens.",
      safe: () =>
        "Ce coup est sûr : rien ne peut le prendre, et il avance vers la dame.",
    },
  },
  de: {
    board: "Damebrett",
    help: "Tippe oder ziehe einen schwarzen Stein auf ein leuchtendes Feld. Wir spielen die klassischen 8×8-Regeln (englische Dame): Steine ziehen schräg vorwärts, Schlagen ist Pflicht, Damen ziehen ein Feld in beide Richtungen.",
    green: "Schwarz",
    wood: "Elfenbein",
    greenTurn: "Schwarz ist dran",
    woodTurn: "Elfenbein ist dran",
    greenWins: "Schwarz gewinnt!",
    woodWins: "Elfenbein gewinnt!",
    mustJump:
      "Du musst schlagen! Bei Dame ist Schlagen Pflicht, also muss einer der leuchtenden Steine springen.",
    ouch: (n) =>
      n >= 3 ? "Ein Dreifachsprung?! Autsch!" : "Ein Doppelsprung! Autsch!",
    combo: (n) => (n >= 3 ? "Dreifachsprung!" : "Doppelsprung! Hehe!"),
    crownYou: "Oh oh, du hast eine Dame! Die kann jetzt auch rückwärts.",
    crownHop: "Ich bin Dame! Jetzt hüpfe ich in beide Richtungen.",
    crowned: "Dame! Sie zieht in beide Richtungen.",
    onlineGreen: "Diese Runde spielst du Schwarz und fängst an.",
    onlineWood: "Diese Runde spielst du Elfenbein. Schwarz beginnt, dann bist du dran.",
    reason: {
      captured: "Alle Steine wurden geschlagen",
      blocked: "Keine Züge mehr möglich",
      quiet: "40 Züge pro Seite ohne Schlagen",
      repeat: "Dieselbe Stellung kam dreimal vor",
    },
    opp: { hop: "Hops", friend: "dein Gegner" },
    teach: {
      multi: (_, n) =>
        `Spring mit diesem Stein: Schlagen ist sowieso Pflicht, und so holst du ${n} Steine auf einmal!`,
      onlyJump: () =>
        "Schlagen ist Pflicht, wenn es geht, und das ist dein einziger Sprung. Los!",
      jumpSetup: () =>
        "Schlagen ist Pflicht. Dieser Sprung landet sicher und bereitet den nächsten Sprung vor.",
      jumpSafe: (o) =>
        `Schlagen ist Pflicht. Nimm diesen: Er landet dort, wo ${o} nicht zurückschlagen kann.`,
      jump: () =>
        "Schlagen ist Pflicht. Von all deinen Sprüngen ist dieser der beste.",
      crown: () =>
        "Zieh hierher und werde zur Dame! Eine Dame darf vorwärts und rückwärts ziehen.",
      trade: (o) =>
        `Biete einen Tausch an: ${o} muss diesen Stein schlagen, und dann schlägst du sofort zurück.`,
      escape: () => "Dieser Stein war in Gefahr. Hier ist er außer Reichweite.",
      block: (o) =>
        `${cap(o)} wollte gerade einen deiner Steine schlagen. Dieser Zug schließt die Lücke.`,
      threat: () =>
        "Dieser Zug ist sicher und droht, im nächsten Zug einen Stein der anderen Seite zu schlagen.",
      backRow: (o) =>
        `Lass deine hintere Reihe zu Hause, damit ${o} keine Dame bekommt. Zieh lieber diesen Stein: Er steht sicher.`,
      edge: () =>
        "Zieh zum Rand: Ein Stein am Brettrand kann nicht geschlagen werden.",
      king: () =>
        "Schick deine Dame auf die Jagd nach den anderen Steinen. Damen jagen am besten, weil sie in beide Richtungen ziehen.",
      safe: () =>
        "Dieser Zug ist sicher: Nichts kann ihn schlagen, und er rückt näher an die Damenreihe.",
    },
  },
  it: {
    board: "Scacchiera della dama",
    help: "Tocca o trascina una pedina nera su una casella luminosa. Si gioca con le regole classiche 8×8: le pedine muovono in diagonale in avanti, la presa è obbligatoria, le dame muovono in entrambe le direzioni.",
    green: "Nero",
    wood: "Avorio",
    greenTurn: "Tocca al nero",
    woodTurn: "Tocca all’avorio",
    greenWins: "Vince il nero!",
    woodWins: "Vince l’avorio!",
    mustJump:
      "Devi mangiare! Nella dama la presa è obbligatoria, quindi uno dei pezzi luminosi deve catturare.",
    ouch: (n) => (n >= 3 ? "Una tripla presa?! Ahi!" : "Una doppia presa! Ahi!"),
    combo: (n) => (n >= 3 ? "Tripla presa!" : "Doppia presa! Hehe!"),
    crownYou: "Oh oh, ti sei fatto una dama! Ora può muoversi anche all’indietro.",
    crownHop: "Incoronami! Ora posso saltare in entrambe le direzioni.",
    crowned: "Incoronata! Una dama si muove in entrambe le direzioni.",
    onlineGreen: "In questa partita sei nero, quindi inizi tu.",
    onlineWood: "In questa partita sei avorio. Inizia il nero, poi tocca a te.",
    reason: {
      captured: "Tutti i pezzi sono stati catturati",
      blocked: "Nessuna mossa disponibile",
      quiet: "40 mosse a testa senza catture",
      repeat: "La stessa posizione si è ripetuta tre volte",
    },
    opp: { hop: "Hops", friend: "il tuo avversario" },
    teach: {
      multi: (_, n) =>
        `Mangia con questo pezzo: devi comunque catturare, e questo ne prende ${n} di fila!`,
      onlyJump: () =>
        "Devi catturare quando puoi, e questa è la tua unica presa. Prendila!",
      jumpSetup: () =>
        "La presa è obbligatoria. Questa presa arriva in una posizione sicura e prepara un’altra presa al prossimo turno.",
      jumpSafe: (o) =>
        `La presa è obbligatoria. Fai questa: arriva dove ${o} non può mangiarti a sua volta.`,
      jump: () =>
        "La presa è obbligatoria. Tra tutte le tue prese, questa è la più conveniente.",
      crown: () =>
        "Muoviti qui per farti incoronare! Una dama può muoversi sia all’indietro sia in avanti.",
      trade: (o) =>
        `Offri uno scambio: ${o} deve mangiare questo pezzo, e poi mangi subito tu.`,
      escape: () =>
        "Questo pezzo era in pericolo. Spostandolo qui lo metti fuori portata.",
      block: (o) =>
        `${cap(o)} stava per mangiare uno dei tuoi pezzi. Questa mossa chiude il varco.`,
      threat: () =>
        "Questa mossa è sicura, e al prossimo turno minaccia di mangiare uno dei pezzi avversari.",
      backRow: (o) =>
        `Tieni la tua ultima fila a casa così ${o} non può incoronare. Muovi invece questo pezzo: è al sicuro.`,
      edge: () =>
        "Spostati verso il bordo: un pezzo sul lato della scacchiera non può essere mangiato.",
      king: () =>
        "Manda la tua dama a caccia dei pezzi avversari. Le dame sono i cacciatori migliori perché si muovono in entrambe le direzioni.",
      safe: () =>
        "Questa mossa è sicura: nessuno può mangiare il pezzo, e si avvicina al lato opposto per incoronare.",
    },
  },
  pl: {
    board: "Plansza do warcabów",
    help: "Dotknij czarnego pionka albo przeciągnij go na podświetlone pole. Gramy w klasyczne warcaby 8×8: pionki idą po skosie do przodu, bicie jest obowiązkowe, a damki chodzą w obie strony.",
    green: "Czarne",
    wood: "Kremowe",
    greenTurn: "Ruch czarnych",
    woodTurn: "Ruch kremowych",
    greenWins: "Czarne wygrywają!",
    woodWins: "Kremowe wygrywają!",
    mustJump:
      "Musisz bić! W warcabach bicie jest obowiązkowe, więc któryś z podświetlonych pionków musi zbić.",
    ouch: (n) => (n >= 3 ? "Potrójne bicie?! Auć!" : "Podwójne bicie! Auć!"),
    combo: (n) => (n >= 3 ? "Potrójne bicie!" : "Podwójne bicie! Hehe!"),
    crownYou: "Oho, masz damkę! Teraz może chodzić do tyłu.",
    crownHop: "Koronuj mnie! Teraz mogę skakać w obie strony.",
    crowned: "Damka! Chodzi w obie strony.",
    onlineGreen: "Grasz czarnymi, więc zaczynasz.",
    onlineWood: "Grasz kremowymi. Zaczynają czarne, potem ty.",
    reason: {
      captured: "Wszystkie pionki zostały zbite",
      blocked: "Brak możliwych ruchów",
      quiet: "40 ruchów każdy bez bicia",
      repeat: "Ta sama pozycja pojawiła się trzy razy",
    },
    opp: { hop: "Hops", friend: "twój przeciwnik" },
    teach: {
      multi: (_, n) =>
        `Bij tym pionkiem: i tak musisz bić, a tym ruchem zbijesz pionki jeden po drugim (${n})!`,
      onlyJump: () =>
        "Musisz bić, gdy możesz, a to twoje jedyne bicie. Weź je!",
      jumpSetup: () =>
        "Bicie jest obowiązkowe. Ten pionek ląduje bezpiecznie i szykuje kolejne bicie w następnym ruchu.",
      jumpSafe: (o) =>
        `Bicie jest obowiązkowe. Zbij tym: pionek ląduje tam, gdzie ${o} nie zbije go z powrotem.`,
      jump: () =>
        "Bicie jest obowiązkowe. Ze wszystkich twoich bić to wychodzi najlepiej.",
      crown: () =>
        "Idź tutaj, a dostaniesz damkę! Damka chodzi do tyłu, nie tylko do przodu.",
      trade: (o) =>
        `Zaproponuj wymianę: ${o} musi zbić ten pionek, a ty od razu bijesz z powrotem.`,
      escape: () =>
        "Ten pionek był zagrożony. Na tym polu będzie poza zasięgiem.",
      block: (o) =>
        `${cap(o)} zaraz zbije jeden z twoich pionków. Ten ruch zamyka lukę.`,
      threat: () =>
        "Ten ruch jest bezpieczny, a w następnej turze grozi zbiciem pionka przeciwnika.",
      backRow: (o) =>
        `Zostaw pionki na linii bazowej, żeby ${o} nie zdobył damki. Rusz zamiast tego ten pionek: jest bezpieczny.`,
      edge: () =>
        "Idź w stronę krawędzi: pionka przy brzegu planszy nie da się zbić.",
      king: () =>
        "Ruszaj damką na pionki przeciwnika. Damki to najlepsi łowcy, bo chodzą w obie strony.",
      safe: () =>
        "Ten ruch jest bezpieczny: nikt nie zbije tego pionka, a on zbliża się do drugiej strony planszy po damkę.",
    },
  },
  nl: {
    board: "Dambord",
    help: "Tik op of sleep een zwarte schijf naar een oplichtend vakje. We spelen met de klassieke regels op 8×8: gewone schijven gaan diagonaal vooruit, slaan is verplicht en dammen gaan twee kanten op.",
    green: "Zwart",
    wood: "Ivoor",
    greenTurn: "Zwart is aan de beurt",
    woodTurn: "Ivoor is aan de beurt",
    greenWins: "Zwart wint!",
    woodWins: "Ivoor wint!",
    mustJump:
      "Je moet slaan! Bij dammen is slaan verplicht, dus een van de oplichtende stukken moet slaan.",
    ouch: (n) => (n >= 3 ? "Driedubbel geslagen?! Au!" : "Dubbel geslagen! Au!"),
    combo: (n) => (n >= 3 ? "Driedubbel slaan!" : "Dubbel slaan! Hihi!"),
    crownYou: "Oei, jij hebt een dam! Die mag nu ook achteruit.",
    crownHop: "Kroon mij! Nu kan ik beide kanten op hoppen.",
    crowned: "Gekroond! Een dam beweegt in beide richtingen.",
    onlineGreen: "Je bent deze ronde zwart, dus jij begint.",
    onlineWood: "Je bent deze ronde ivoor. Zwart begint, daarna ben jij aan de beurt.",
    reason: {
      captured: "Alle stukken zijn geslagen",
      blocked: "Geen zetten meer",
      quiet: "40 zetten per speler zonder slag",
      repeat: "Dezelfde stelling kwam drie keer voor",
    },
    opp: { hop: "Hops", friend: "je tegenstander" },
    teach: {
      multi: (_, n) =>
        `Sla met dit stuk: je moet toch slaan, en dit stuk pakt er ${n} achter elkaar!`,
      onlyJump: () =>
        "Je moet slaan als het kan, en dit is je enige slag. Doe het!",
      jumpSetup: () =>
        "Slaan is verplicht. Deze slag komt veilig neer en bereidt een nieuwe slag voor de volgende beurt voor.",
      jumpSafe: (o) =>
        `Slaan is verplicht. Pak deze: je komt terecht waar ${o} je niet terug kan slaan.`,
      jump: () =>
        "Slaan is verplicht. Van al je slagen pakt deze het best uit.",
      crown: () =>
        "Zet hierheen om gekroond te worden! Een dam mag zowel achteruit als vooruit.",
      trade: (o) =>
        `Bied een ruil aan: ${o} moet dit stuk slaan, en dan sla jij meteen terug.`,
      escape: () =>
        "Dit stuk was in gevaar. Hier staat het buiten bereik.",
      block: (o) =>
        `${cap(o)} stond op het punt een van je stukken te slaan. Deze zet dicht het gat.`,
      threat: () =>
        "Deze zet is veilig en dreigt volgende beurt een stuk van de tegenstander te slaan.",
      backRow: (o) =>
        `Houd je achterste rij thuis zodat ${o} niet kan kronen. Zet in plaats daarvan dit stuk: dat is veilig.`,
      edge: () =>
        "Ga richting de rand: een stuk aan de zijkant van het bord kan niet geslagen worden.",
      king: () =>
        "Stuur je dam achter de stukken van de tegenstander aan. Dammen zijn de beste jagers omdat ze beide kanten op gaan.",
      safe: () =>
        "Deze zet is veilig: niemand kan hem slaan, en hij schuift op naar de overkant om te kronen.",
    },
  },
  sv: {
    board: "Dambräde",
    help: "Tryck på eller dra en svart pjäs till en lysande ruta. Vi spelar klassiska regler på 8×8: vanliga pjäser går diagonalt framåt, slag är tvång och damer går åt båda håll.",
    green: "Svart",
    wood: "Elfenben",
    greenTurn: "Svarts tur",
    woodTurn: "Elfenbens tur",
    greenWins: "Svart vinner!",
    woodWins: "Elfenben vinner!",
    mustJump:
      "Du måste hoppa! I dam är slag tvång, så en av de lysande pjäserna måste ta.",
    ouch: (n) => (n >= 3 ? "Tredubbelt hopp?! Aj!" : "Dubbelhopp! Aj!"),
    combo: (n) => (n >= 3 ? "Tredubbelt hopp!" : "Dubbelhopp! Hehe!"),
    crownYou: "Oj, du fick en dam! Den kan gå bakåt nu.",
    crownHop: "Kröna mig! Nu kan jag hoppa åt båda håll.",
    crowned: "Krönt! En dam går åt båda håll.",
    onlineGreen: "Du är svart den här omgången, så du börjar.",
    onlineWood: "Du är elfenben den här omgången. Svart börjar, sedan är det din tur.",
    reason: {
      captured: "Alla pjäser blev tagna",
      blocked: "Inga drag kvar",
      quiet: "40 drag var utan slag",
      repeat: "Samma ställning uppstod tre gånger",
    },
    opp: { hop: "Hops", friend: "din motståndare" },
    teach: {
      multi: (_, n) =>
        `Hoppa med den här pjäsen: du måste slå ändå, och den här tar ${n} pjäser i rad!`,
      onlyJump: () =>
        "Du måste slå när du kan, och det här är ditt enda hopp. Ta det!",
      jumpSetup: () =>
        "Slag är tvång. Det här hoppet landar säkert och förbereder ett nytt hopp nästa tur.",
      jumpSafe: (o) =>
        `Slag är tvång. Ta det här: du landar där ${o} inte kan hoppa tillbaka över dig.`,
      jump: () =>
        "Slag är tvång. Av alla dina hopp blir det här bäst.",
      crown: () =>
        "Flytta hit för att bli krönt! En dam kan gå bakåt såväl som framåt.",
      trade: (o) =>
        `Erbjud ett byte: ${o} måste hoppa över den här pjäsen, och sedan hoppar du direkt tillbaka.`,
      escape: () =>
        "Den här pjäsen var i fara. Flyttar du hit är den utom räckhåll.",
      block: (o) =>
        `${cap(o)} var på väg att hoppa över en av dina pjäser. Det här draget stänger luckan.`,
      threat: () =>
        "Det här draget är säkert, och nästa tur hotar det att hoppa över en av motståndarens pjäser.",
      backRow: (o) =>
        `Behåll din bakre rad hemma så att ${o} inte kan kröna. Flytta den här pjäsen i stället: den är säker.`,
      edge: () =>
        "Flytta mot kanten: en pjäs vid sidan av brädet kan inte slås.",
      king: () =>
        "Skicka din dam efter motståndarens pjäser. Damer är de bästa jägarna eftersom de går åt båda håll.",
      safe: () =>
        "Det här draget är säkert: ingen kan hoppa över pjäsen, och den kryper närmare andra sidan för att bli krönt.",
    },
  },
  ja: {
    board: "チェッカー盤",
    help: "黒の駒をタップかドラッグして、光るマスに動かしましょう。ルールは標準的な8×8のチェッカーです。通常の駒は斜め前に進み、取れるときは必ずジャンプ、キングは前後どちらにも動けます。",
    green: "黒",
    wood: "アイボリー",
    greenTurn: "黒の番",
    woodTurn: "アイボリーの番",
    greenWins: "黒の勝ち！",
    woodWins: "アイボリーの勝ち！",
    mustJump:
      "ジャンプしないといけません！チェッカーでは取れるときは必ず取るルールなので、光っている駒のどれかで取ってください。",
    ouch: (n) => (n >= 3 ? "3連続ジャンプ！？いたた！" : "2連続ジャンプ！いたた！"),
    combo: (n) => (n >= 3 ? "3連続ジャンプ！" : "2連続ジャンプ！ふふっ！"),
    crownYou: "おっと、キングになりました！これで後ろにも動けます。",
    crownHop: "キングにして！これでどっちにもぴょんぴょん跳べるよ。",
    crowned: "キングになりました！キングは前にも後ろにも動けます。",
    onlineGreen: "このラウンドはあなたが黒なので、先攻です。",
    onlineWood: "このラウンドはあなたがアイボリーです。先に黒が動き、そのあとがあなたの番です。",
    reason: {
      captured: "すべての駒が取られました",
      blocked: "動かせる手がありません",
      quiet: "取りなしで各40手が続きました",
      repeat: "同じ局面が3回出ました",
    },
    opp: { hop: "Hops", friend: "相手" },
    teach: {
      multi: (_, n) =>
        `この駒でジャンプしましょう。どのみち取る必要があり、この駒なら${n}個連続で取れます！`,
      onlyJump: () =>
        "取れるときは必ず取るルールで、ジャンプできるのはこれだけです。取りましょう！",
      jumpSetup: () =>
        "取るのは必須です。このジャンプは安全に着地でき、次の番にまたジャンプできる形になります。",
      jumpSafe: (o) =>
        `取るのは必須です。これを取りましょう。着地点なら${o}に飛び返されません。`,
      jump: () =>
        "取るのは必須です。ジャンプできる手の中では、これがいちばん有利です。",
      crown: () =>
        "ここに動かすとキングになれます！キングは前にも後ろにも動けます。",
      trade: (o) =>
        `駒を交換しましょう。${o}はこの駒を取らないといけなくて、そのあとすぐ取り返せます。`,
      escape: () =>
        "この駒は危ない状態でした。ここに動かせば届かない位置に逃げられます。",
      block: (o) =>
        `${o}があなたの駒を取ろうとしていました。この手ですき間をふさげます。`,
      threat: () =>
        "この手は安全で、次の番に相手の駒を取る狙いにもなります。",
      backRow: (o) =>
        `${o}にキングを作らせないよう、最後列の駒は残しましょう。代わりにこの駒を動かせば安全です。`,
      edge: () =>
        "端に寄せましょう。盤の端にある駒は飛び越えられません。",
      king: () =>
        "キングで相手の駒を追いかけましょう。キングは前後に動けるので、いちばんの狩人です。",
      safe: () =>
        "この手は安全です。取られることがなく、キングになれる向こう側へ一歩近づけます。",
    },
  },
  ko: {
    board: "체커 판",
    help: "검은 말을 누르거나 끌어 빛나는 칸으로 옮기세요. 고전 8×8 규칙이에요: 말은 대각선 앞으로, 잡기는 의무, 킹은 앞뒤로 움직여요.",
    green: "검정",
    wood: "아이보리",
    greenTurn: "검정 차례",
    woodTurn: "아이보리 차례",
    greenWins: "검정 승리!",
    woodWins: "아이보리 승리!",
    mustJump:
      "뛰어넘어야 해요! 체커에서 잡기는 의무라 빛나는 말 중 하나로 잡아야 해요.",
    ouch: (n) => (n >= 3 ? "세 번 연속?! 아야!" : "두 번 연속! 아야!"),
    combo: (n) => (n >= 3 ? "세 번 연속 점프!" : "두 번 연속 점프! 헤헤!"),
    crownYou: "어라, 킹이 됐네! 이제 뒤로도 움직일 수 있어.",
    crownHop: "킹이다! 이제 앞뒤로 뛸 수 있어.",
    crowned: "킹이 됐어요! 킹은 앞뒤로 움직여요.",
    onlineGreen: "이번 판은 검정이라 먼저 해요.",
    onlineWood: "이번 판은 아이보리예요. 검정이 먼저 하고 그다음 내 차례예요.",
    reason: {
      captured: "말을 모두 잡혔어요",
      blocked: "움직일 수 있는 수가 없어요",
      quiet: "잡기 없이 각자 40수가 지났어요",
      repeat: "같은 국면이 세 번 나왔어요",
    },
    opp: { hop: "홉스", friend: "상대" },
    teach: {
      multi: (_, n) =>
        `이 말로 뛰어넘으세요. 어차피 잡아야 하는데 이 말은 연속으로 ${n}개를 잡아요!`,
      onlyJump: () =>
        "잡을 수 있으면 잡아야 하고, 뛰어넘을 수 있는 건 이것뿐이에요. 잡으세요!",
      jumpSetup: () =>
        "잡기는 의무예요. 이 점프는 안전하게 착지하고 다음 차례에 또 잡을 준비가 돼요.",
      jumpSafe: (o) =>
        `잡기는 의무예요. 이걸로 잡으세요. ${o}이(가) 되잡을 수 없는 곳에 착지해요.`,
      jump: () =>
        "잡기는 의무예요. 가능한 점프 중 이게 가장 좋아요.",
      crown: () =>
        "여기로 가면 킹이 돼요! 킹은 앞뒤로 모두 움직여요.",
      trade: (o) =>
        `맞교환을 제안하세요. ${o}이(가) 이 말을 잡아야 하고, 바로 되잡을 수 있어요.`,
      escape: () =>
        "이 말이 위험했어요. 여기로 옮기면 손이 닿지 않아요.",
      block: (o) =>
        `${o}이(가) 내 말을 잡으려 했어요. 이 수로 틈을 막아요.`,
      threat: () =>
        "이 수는 안전하고, 다음 차례에 상대 말을 잡을 수 있게 위협해요.",
      backRow: (o) =>
        `맨 뒷줄을 지켜서 ${o}이(가) 킹이 못 되게 하세요. 대신 이 말을 옮기세요. 안전해요.`,
      edge: () =>
        "가장자리로 가세요. 판 옆의 말은 뛰어넘을 수 없어요.",
      king: () =>
        "킹으로 상대 말을 쫓으세요. 킹은 앞뒤로 움직여서 최고의 사냥꾼이에요.",
      safe: () =>
        "이 수는 안전해요. 잡힐 일이 없고 킹이 되려고 반대편으로 한 칸 다가가요.",
    },
  },
};

/** The standalone layout's words (approved canvas "Checkers: start, game, online and chat", 30 Nov 2026). */
export type CheckersUi = {
  you: string;
  playBlack: string;
  tapHint: string;
  vsHops: string;
  getCode: string;
  twoHere: string;
  moves: string;
  /** The move number alone (the phone's line of moves). */
  moveNo: (n: number) => string;
  /** The column's heading: move number and the pieces each side has left. */
  moveLine: (n: number, black: number, ivory: number) => string;
  resign: string;
  sure: string;
  youResigned: string;
  resigned: (name: string) => string;
  mustTitle: string;
  mustBody: string;
  /** The one jump there is, in notation: "Take 18x9". */
  mustTake: (m: string) => string;
  thinking: string;
  taken: (n: number) => string;
};

export const checkersUi: Record<Locale, CheckersUi> = {
  en: {
    you: "You", playBlack: "You play black", tapHint: "Tap a black checker, then a glowing square, or drag it there. Jumps are a must.",
    vsHops: "vs Hops", getCode: "Get a code", twoHere: "2 players on this device", moves: "Moves",
    moveNo: (n) => `Move ${n}`,
    moveLine: (n, b, i) => `Move ${n} · Black ${b} · Ivory ${i}`,
    resign: "Resign", sure: "Sure? Tap again", youResigned: "You resigned", resigned: (n) => `${n} resigned`,
    mustTitle: "You must jump", mustBody: "Jumps are a must.", mustTake: (m) => `Take ${m}`, thinking: "Thinking…", taken: (n) => `${n} taken`,
  },
  es: {
    you: "Tú", playBlack: "Juegas con negras", tapHint: "Toca una ficha negra y luego una casilla brillante, o arrástrala. Comer es obligatorio.",
    vsHops: "contra Hops", getCode: "Obtener un código", twoHere: "2 jugadores en este dispositivo", moves: "Jugadas",
    moveNo: (n) => `Jugada ${n}`,
    moveLine: (n, b, i) => `Jugada ${n} · Negras ${b} · Marfil ${i}`,
    resign: "Rendirse", sure: "¿Seguro? Toca otra vez", youResigned: "Te rendiste", resigned: (n) => `Rendición: ${n}`,
    mustTitle: "Tienes que comer", mustBody: "Comer es obligatorio.", mustTake: (m) => `Juega ${m}`, thinking: "Pensando…", taken: (n) => `${n} capturadas`,
  },
  pt: {
    you: "Você", playBlack: "Você joga de pretas", tapHint: "Toque numa peça preta e depois numa casa brilhante, ou arraste-a. Capturar é obrigatório.",
    vsHops: "contra o Hops", getCode: "Pegar um código", twoHere: "2 jogadores neste aparelho", moves: "Lances",
    moveNo: (n) => `Lance ${n}`,
    moveLine: (n, b, i) => `Lance ${n} · Pretas ${b} · Marfim ${i}`,
    resign: "Desistir", sure: "Certeza? Toque de novo", youResigned: "Você desistiu", resigned: (n) => `Desistência: ${n}`,
    mustTitle: "Você tem que capturar", mustBody: "Capturar é obrigatório.", mustTake: (m) => `Jogue ${m}`, thinking: "Pensando…", taken: (n) => `${n} capturadas`,
  },
  tr: {
    you: "Sen", playBlack: "Siyahla oynuyorsun", tapHint: "Siyah bir taşa, sonra parlayan bir kareye dokun ya da taşı sürükle. Almak zorunludur.",
    vsHops: "Hops'a karşı", getCode: "Kod al", twoHere: "Bu cihazda 2 oyuncu", moves: "Hamleler",
    moveNo: (n) => `Hamle ${n}`,
    moveLine: (n, b, i) => `Hamle ${n} · Siyah ${b} · Fildişi ${i}`,
    resign: "Pes et", sure: "Emin misin? Tekrar dokun", youResigned: "Pes ettin", resigned: (n) => `${n} pes etti`,
    mustTitle: "Almak zorundasın", mustBody: "Almak zorunludur.", mustTake: (m) => `${m} oyna`, thinking: "Düşünüyor…", taken: (n) => `${n} alındı`,
  },
  fr: {
    you: "Vous", playBlack: "Vous jouez les noirs", tapHint: "Touchez un pion noir, puis une case lumineuse, ou faites-le glisser. La prise est obligatoire.",
    vsHops: "contre Hops", getCode: "Obtenir un code", twoHere: "2 joueurs sur cet appareil", moves: "Coups",
    moveNo: (n) => `Coup ${n}`,
    moveLine: (n, b, i) => `Coup ${n} · Noirs ${b} · Ivoire ${i}`,
    resign: "Abandonner", sure: "Sûr ? Touchez encore", youResigned: "Vous avez abandonné", resigned: (n) => `Abandon : ${n}`,
    mustTitle: "Vous devez prendre", mustBody: "La prise est obligatoire.", mustTake: (m) => `Jouez ${m}`, thinking: "Réfléchit…", taken: (n) => `${n} pris`,
  },
  de: {
    you: "Du", playBlack: "Du spielst Schwarz", tapHint: "Tippe einen schwarzen Stein an, dann ein leuchtendes Feld, oder zieh ihn dorthin. Schlagen ist Pflicht.",
    vsHops: "gegen Hops", getCode: "Code holen", twoHere: "2 Spieler an diesem Gerät", moves: "Züge",
    moveNo: (n) => `Zug ${n}`,
    moveLine: (n, b, i) => `Zug ${n} · Schwarz ${b} · Elfenbein ${i}`,
    resign: "Aufgeben", sure: "Sicher? Nochmal tippen", youResigned: "Du hast aufgegeben", resigned: (n) => `${n} hat aufgegeben`,
    mustTitle: "Du musst schlagen", mustBody: "Schlagen ist Pflicht.", mustTake: (m) => `Spiel ${m}`, thinking: "Denkt nach…", taken: (n) => `${n} geschlagen`,
  },
  it: {
    you: "Tu", playBlack: "Giochi con il nero", tapHint: "Tocca una pedina nera, poi una casella luminosa, oppure trascinala lì. La presa è obbligatoria.",
    vsHops: "contro Hops", getCode: "Ottieni un codice", twoHere: "2 giocatori su questo dispositivo", moves: "Mosse",
    moveNo: (n) => `Mossa ${n}`,
    moveLine: (n, b, i) => `Mossa ${n} · Nero ${b} · Avorio ${i}`,
    resign: "Abbandona", sure: "Sicuro? Tocca di nuovo", youResigned: "Hai abbandonato", resigned: (n) => `${n} ha abbandonato`,
    mustTitle: "Devi prendere", mustBody: "La presa è obbligatoria.", mustTake: (m) => `Gioca ${m}`, thinking: "Sta pensando…", taken: (n) => `${n} prese`,
  },
  pl: {
    you: "Ty", playBlack: "Grasz czarnymi", tapHint: "Dotknij czarnego pionka, potem podświetlonego pola, albo przeciągnij go tam. Bicie jest obowiązkowe.",
    vsHops: "z Hopsem", getCode: "Pobierz kod", twoHere: "2 graczy na tym urządzeniu", moves: "Ruchy",
    moveNo: (n) => `Ruch ${n}`,
    moveLine: (n, b, i) => `Ruch ${n} · Czarne ${b} · Kremowe ${i}`,
    resign: "Poddaj się", sure: "Na pewno? Dotknij jeszcze raz", youResigned: "Poddajesz się", resigned: (n) => `${n} poddaje się`,
    mustTitle: "Musisz bić", mustBody: "Bicie jest obowiązkowe.", mustTake: (m) => `Zagraj ${m}`, thinking: "Myśli…", taken: (n) => `Zbite: ${n}`,
  },
  nl: {
    you: "Jij", playBlack: "Jij speelt met zwart", tapHint: "Tik op een zwarte schijf en dan op een oplichtend vakje, of sleep hem erheen. Slaan is verplicht.",
    vsHops: "tegen Hops", getCode: "Code krijgen", twoHere: "2 spelers op dit apparaat", moves: "Zetten",
    moveNo: (n) => `Zet ${n}`,
    moveLine: (n, b, i) => `Zet ${n} · Zwart ${b} · Ivoor ${i}`,
    resign: "Opgeven", sure: "Zeker? Tik nog eens", youResigned: "Je hebt opgegeven", resigned: (n) => `${n} heeft opgegeven`,
    mustTitle: "Je moet slaan", mustBody: "Slaan is verplicht.", mustTake: (m) => `Speel ${m}`, thinking: "Denkt na…", taken: (n) => `${n} geslagen`,
  },
  sv: {
    you: "Du", playBlack: "Du spelar svart", tapHint: "Tryck på en svart pjäs och sedan på en lysande ruta, eller dra dit den. Slag är tvång.",
    vsHops: "mot Hops", getCode: "Hämta en kod", twoHere: "2 spelare på den här enheten", moves: "Drag",
    moveNo: (n) => `Drag ${n}`,
    moveLine: (n, b, i) => `Drag ${n} · Svart ${b} · Elfenben ${i}`,
    resign: "Ge upp", sure: "Säker? Tryck igen", youResigned: "Du gav upp", resigned: (n) => `${n} gav upp`,
    mustTitle: "Du måste slå", mustBody: "Slag är tvång.", mustTake: (m) => `Spela ${m}`, thinking: "Tänker…", taken: (n) => `${n} tagna`,
  },
  ja: {
    you: "あなた", playBlack: "あなたは黒", tapHint: "黒の駒をタップして、光るマスをタップします。ドラッグでも動かせます。取れるときは必ずジャンプ。",
    vsHops: "Hopsと対戦", getCode: "コードを受け取る", twoHere: "この端末で2人で遊ぶ", moves: "手順",
    moveNo: (n) => `${n}手目`,
    moveLine: (n, b, i) => `${n}手目 · 黒 ${b} · アイボリー ${i}`,
    resign: "投了", sure: "本当に？もう一度タップ", youResigned: "あなたが投了しました", resigned: (n) => `${n}が投了しました`,
    mustTitle: "ジャンプしなければなりません", mustBody: "取れるときは必ずジャンプ。", mustTake: (m) => `${m} を指しましょう`, thinking: "考え中…", taken: (n) => `${n}個取った`,
  },
  ko: {
    you: "나", playBlack: "나는 검정", tapHint: "검은 말을 누르고 빛나는 칸을 누르거나 끌어 옮기세요. 잡기는 의무예요.",
    vsHops: "Hops와 대결", getCode: "코드 받기", twoHere: "이 기기에서 2명이 하기", moves: "기보",
    moveNo: (n) => `${n}수`,
    moveLine: (n, b, i) => `${n}수 · 검정 ${b} · 아이보리 ${i}`,
    resign: "기권", sure: "정말요? 한 번 더 누르세요", youResigned: "기권했어요", resigned: (n) => `${n}님이 기권했어요`,
    mustTitle: "잡아야 해요", mustBody: "잡기는 의무예요.", mustTake: (m) => `${m} 두기`, thinking: "생각 중…", taken: (n) => `${n}개 잡음`,
  },
};
