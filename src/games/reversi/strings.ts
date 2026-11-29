import type { Locale } from "@/lib/i18n";

export type ReversiStrings = {
  help: string;
  /** Names of the two disc sides, for the counters. */
  black: string;
  /** Short labels for the end card: you / player 1 / player 2. */
  you: string;
  p1: string;
  p2: string;
  white: string;
  /** What the opponent is called in a lesson: Hops, or the other player in a 2-player game. */
  foe2p: string;
  youPass: string;
  hopPass: string;
  playerPass: (n: 1 | 2) => string;
  noMoves: string;
  /** Online: you have no move and pass / the other player has no move and passes. */
  onlineYouPass: (name: string) => string;
  onlineTheyPass: (name: string) => string;
  quips: { cornerMine: string[]; cornerYours: string[]; bigFlip: string[] };
  teach: {
    corner: string;
    blockCorner: (foe: string) => string;
    avoidX: (foe: string) => string;
    fewChoices: (foe: string, n: number) => string;
    foePass: (foe: string) => string;
    edge: (foe: string) => string;
    endgame: (margin: number) => string;
    quiet: (foe: string) => string;
  };
};

export const rvStrings: Record<Locale, ReversiStrings> = {
  en: {
    help: "Tap a dot to place a disc. Trap Hops' white discs between your black ones to flip them.",
    black: "Black",
    white: "White",
    you: "You",
    p1: "Player 1",
    p2: "Player 2",
    foe2p: "your opponent",
    youPass: "You have no move, so you pass. My turn again!",
    hopPass: "I've got nowhere to go… I pass. Your turn again!",
    playerPass: (n) => `Player ${n} has no move and passes.`,
    noMoves: "Nobody can move. Let's count!",
    onlineYouPass: (n) => `You have no move, so you pass. ${n} goes again.`,
    onlineTheyPass: (n) => `${n} has no move and passes. Your turn again!`,
    quips: {
      cornerMine: [
        "A corner for me! Nobody can flip it.",
        "That corner is mine for good!",
      ],
      cornerYours: ["Oh no, you took a corner!", "Hey, that was my corner!"],
      bigFlip: ["Whoa, so many flips!", "My poor discs!"],
    },
    teach: {
      corner: "Take the corner: corner discs can never be flipped back.",
      blockCorner: (f) =>
        `Play here: it takes away the corner ${f} could grab next.`,
      avoidX: (f) =>
        `Avoid the square next to an empty corner (orange ring): it gives ${f} the corner. The green ring is safer.`,
      fewChoices: (f, n) =>
        `This move flips fewer discs but leaves ${f} only ${n === 1 ? "one reply" : `${n} replies`}. Fewer choices for ${f} is good.`,
      foePass: (f) =>
        `Play here and ${f} has no move at all, so you get to go again.`,
      edge: (f) =>
        `A safe edge square: discs along the edge are hard for ${f} to flip.`,
      endgame: (m) =>
        m > 0
          ? `Only a few squares left, so I counted to the end: this move wins by ${m}.`
          : m === 0
            ? "Only a few squares left: this move gets you a draw."
            : "Only a few squares left: this move keeps the score closest.",
      quiet: (f) =>
        `A quiet move: flipping fewer discs now gives ${f} fewer moves later.`,
    },
  },
  es: {
    help: "Toca un punto para poner una ficha. Encierra las fichas blancas de Hops entre tus negras para darles la vuelta.",
    black: "Negras",
    white: "Blancas",
    you: "Tú",
    p1: "Jugador 1",
    p2: "Jugador 2",
    foe2p: "tu rival",
    youPass: "No tienes jugada, así que pasas. ¡Me toca otra vez!",
    hopPass: "No tengo adónde ir… Paso. ¡Te toca otra vez!",
    playerPass: (n) => `El jugador ${n} no tiene jugada y pasa.`,
    noMoves: "Nadie puede mover. ¡A contar!",
    onlineYouPass: (n) => `No tienes jugada, así que pasas. Vuelve a jugar ${n}.`,
    onlineTheyPass: (n) => `${n} no tiene jugada y pasa. ¡Te toca otra vez!`,
    quips: {
      cornerMine: [
        "¡Una esquina para mí! Nadie puede voltearla.",
        "¡Esa esquina es mía para siempre!",
      ],
      cornerYours: [
        "¡Oh no, tomaste una esquina!",
        "¡Oye, esa esquina era mía!",
      ],
      bigFlip: ["¡Uau, cuántas fichas volteadas!", "¡Mis pobres fichas!"],
    },
    teach: {
      corner:
        "Toma la esquina: las fichas de las esquinas nunca se pueden voltear.",
      blockCorner: (f) => `Juega aquí: así ${f} ya no puede tomar esa esquina.`,
      avoidX: (f) =>
        `Evita la casilla junto a una esquina vacía (aro naranja): con ella ${f} conseguiría la esquina. El aro verde es más seguro.`,
      fewChoices: (f, n) =>
        `Esta jugada voltea menos fichas, pero ${f} solo tiene ${n === 1 ? "una respuesta" : `${n} respuestas`}. Menos opciones para el rival es bueno.`,
      foePass: (f) =>
        `Juega aquí y ${f} no tendrá ninguna jugada, así que vuelves a jugar tú.`,
      edge: (f) =>
        `Una casilla segura en el borde: ahí ${f} lo tiene difícil para voltear tus fichas.`,
      endgame: (m) =>
        m > 0
          ? `Quedan pocas casillas, así que conté hasta el final: esta jugada gana por ${m}.`
          : m === 0
            ? "Quedan pocas casillas: esta jugada te da el empate."
            : "Quedan pocas casillas: esta jugada deja el marcador más ajustado.",
      quiet: (f) =>
        `Una jugada tranquila: voltear menos fichas ahora le deja a ${f} menos jugadas después.`,
    },
  },
  pt: {
    help: "Toque num ponto para colocar uma peça. Prenda as peças brancas do Hops entre as suas pretas para virá-las.",
    black: "Pretas",
    white: "Brancas",
    you: "Você",
    p1: "Jogador 1",
    p2: "Jogador 2",
    foe2p: "seu adversário",
    youPass: "Você não tem jogada, então passa. Minha vez de novo!",
    hopPass: "Não tenho para onde ir… Passo. Sua vez de novo!",
    playerPass: (n) => `O jogador ${n} não tem jogada e passa.`,
    noMoves: "Ninguém pode jogar. Vamos contar!",
    onlineYouPass: (n) => `Você não tem jogada e passa a vez. ${n} joga de novo.`,
    onlineTheyPass: (n) => `${n} não tem jogada e passa. Sua vez de novo!`,
    quips: {
      cornerMine: [
        "Um canto para mim! Ninguém vira esse.",
        "Esse canto é meu para sempre!",
      ],
      cornerYours: ["Ah não, você pegou um canto!", "Ei, esse canto era meu!"],
      bigFlip: ["Uau, quantas viradas!", "Minhas pobres peças!"],
    },
    teach: {
      corner: "Pegue o canto: peças no canto nunca podem ser viradas de volta.",
      blockCorner: (f) =>
        `Jogue aqui: assim ${f} não consegue mais pegar aquele canto.`,
      avoidX: (f) =>
        `Evite a casa ao lado de um canto vazio (anel laranja): com ela ${f} ganharia o canto. O anel verde é mais seguro.`,
      fewChoices: (f, n) =>
        `Esta jogada vira menos peças, mas ${f} fica com ${n === 1 ? "uma única resposta" : `só ${n} respostas`}. Menos opções para o adversário é bom.`,
      foePass: (f) =>
        `Jogue aqui e ${f} fica sem nenhuma jogada, então você joga de novo.`,
      edge: (f) =>
        `Uma casa segura na borda: ali ${f} tem dificuldade para virar suas peças.`,
      endgame: (m) =>
        m > 0
          ? `Faltam poucas casas, então contei até o fim: esta jogada vence por ${m}.`
          : m === 0
            ? "Faltam poucas casas: esta jogada garante o empate."
            : "Faltam poucas casas: esta jogada deixa o placar mais apertado.",
      quiet: (f) =>
        `Uma jogada tranquila: virar menos peças agora deixa ${f} com menos jogadas depois.`,
    },
  },
  tr: {
    help: "Taş koymak için bir noktaya dokun. Hops'un beyaz taşlarını kendi siyah taşlarının arasına sıkıştırıp çevir.",
    black: "Siyah",
    white: "Beyaz",
    you: "Sen",
    p1: "1. oyuncu",
    p2: "2. oyuncu",
    foe2p: "rakibin",
    youPass: "Hamlen yok, pas geçiyorsun. Sıra yine bende!",
    hopPass: "Gidecek yerim yok… Pas. Sıra yine sende!",
    playerPass: (n) => `${n}. oyuncunun hamlesi yok, pas geçiyor.`,
    noMoves: "Kimse oynayamıyor. Hadi sayalım!",
    onlineYouPass: (n) => `Hamlen yok, pas geçiyorsun. ${n} bir kez daha oynuyor.`,
    onlineTheyPass: (n) => `${n} oynayamıyor ve pas geçiyor. Sıra yine sende!`,
    quips: {
      cornerMine: [
        "Köşe benim! Kimse onu çeviremez.",
        "O köşe artık hep benim!",
      ],
      cornerYours: ["Eyvah, köşeyi aldın!", "Hey, o benim köşemdi!"],
      bigFlip: ["Vay, ne çok taş döndü!", "Zavallı taşlarım!"],
    },
    teach: {
      corner: "Köşeyi al: köşedeki taşlar bir daha asla çevrilemez.",
      blockCorner: (f) => `Buraya oyna: böylece ${f} o köşeyi alamaz.`,
      avoidX: (f) =>
        `Boş bir köşenin yanındaki kareden kaçın (turuncu halka): oraya oynarsan ${f} köşeyi kapar. Yeşil halka daha güvenli.`,
      fewChoices: (f, n) =>
        `Bu hamle daha az taş çevirir ama ${f} sadece ${n} hamleyle kalır. Rakibin seçeneği ne kadar azsa o kadar iyi.`,
      foePass: (f) =>
        `Buraya oynarsan ${f} hiç hamle yapamaz ve sıra yine sana gelir.`,
      edge: (f) =>
        `Güvenli bir kenar karesi: kenardaki taşları ${f} zor çevirir.`,
      endgame: (m) =>
        m > 0
          ? `Az kare kaldı, sonuna kadar saydım: bu hamle ${m} farkla kazanır.`
          : m === 0
            ? "Az kare kaldı: bu hamle beraberliği getirir."
            : "Az kare kaldı: bu hamle farkı en aza indirir.",
      quiet: (f) =>
        `Sakin bir hamle: şimdi az taş çevirmek, sonra ${f} için daha az hamle demek.`,
    },
  },
  fr: {
    help: "Touchez un point pour poser un pion. Coincez les pions blancs de Hops entre vos pions noirs pour les retourner.",
    black: "Noirs",
    white: "Blancs",
    you: "Vous",
    p1: "Joueur 1",
    p2: "Joueur 2",
    foe2p: "votre adversaire",
    youPass: "Vous n'avez aucun coup, vous passez. À moi encore !",
    hopPass: "Je n'ai nulle part où aller… Je passe. À vous encore !",
    playerPass: (n) => `Le joueur ${n} n'a aucun coup et passe.`,
    noMoves: "Plus personne ne peut jouer. On compte !",
    onlineYouPass: (n) => `Vous n'avez aucun coup : vous passez. ${n} rejoue.`,
    onlineTheyPass: (n) => `${n} ne peut pas jouer et passe. À vous de rejouer !`,
    quips: {
      cornerMine: [
        "Un coin pour moi ! Personne ne peut le retourner.",
        "Ce coin est à moi pour de bon !",
      ],
      cornerYours: [
        "Oh non, vous avez pris un coin !",
        "Hé, c'était mon coin !",
      ],
      bigFlip: ["Ouah, que de pions retournés !", "Mes pauvres pions !"],
    },
    teach: {
      corner:
        "Prenez le coin : un pion dans un coin ne peut jamais être retourné.",
      blockCorner: (f) =>
        `Jouez ici : ainsi ${f} ne peut plus prendre ce coin.`,
      avoidX: (f) =>
        `Évitez la case à côté d'un coin vide (anneau orange) : avec elle, ${f} obtiendrait le coin. L'anneau vert est plus sûr.`,
      fewChoices: (f, n) =>
        `Ce coup retourne moins de pions, mais ${f} n'a plus que ${n === 1 ? "une seule réponse" : `${n} réponses`}. Moins de choix pour l'adversaire, c'est bien.`,
      foePass: (f) => `Jouez ici et ${f} n'a plus aucun coup : vous rejouez.`,
      edge: (f) =>
        `Une case sûre sur le bord : là, ${f} aura du mal à retourner vos pions.`,
      endgame: (m) =>
        m > 0
          ? `Il reste peu de cases, j'ai compté jusqu'au bout : ce coup gagne de ${m}.`
          : m === 0
            ? "Il reste peu de cases : ce coup vous assure l'égalité."
            : "Il reste peu de cases : ce coup garde le score le plus serré.",
      quiet: (f) =>
        `Un coup calme : retourner moins de pions maintenant laisse moins de coups à ${f} ensuite.`,
    },
  },
  de: {
    help: "Tippe auf einen Punkt, um einen Stein zu setzen. Schließe Hops' weiße Steine zwischen deinen schwarzen ein, um sie umzudrehen.",
    black: "Schwarz",
    white: "Weiß",
    you: "Du",
    p1: "Spieler 1",
    p2: "Spieler 2",
    foe2p: "dein Gegner",
    youPass: "Du hast keinen Zug und musst passen. Ich bin nochmal dran!",
    hopPass: "Ich kann nirgends hin… Ich passe. Du bist nochmal dran!",
    playerPass: (n) => `Spieler ${n} hat keinen Zug und passt.`,
    noMoves: "Keiner kann mehr ziehen. Zählen wir!",
    onlineYouPass: (n) => `Du hast keinen Zug und musst passen. ${n} ist noch mal dran.`,
    onlineTheyPass: (n) => `${n} hat keinen Zug und passt. Du bist noch mal dran!`,
    quips: {
      cornerMine: [
        "Eine Ecke für mich! Die dreht keiner mehr um.",
        "Die Ecke gehört mir für immer!",
      ],
      cornerYours: ["Oh nein, du hast eine Ecke!", "He, das war meine Ecke!"],
      bigFlip: ["Wow, so viele umgedreht!", "Meine armen Steine!"],
    },
    teach: {
      corner:
        "Nimm die Ecke: Steine in der Ecke können nie mehr umgedreht werden.",
      blockCorner: (f) =>
        `Setz hier: Dann kann ${f} diese Ecke nicht mehr nehmen.`,
      avoidX: (f) =>
        `Meide das Feld neben einer leeren Ecke (oranger Ring): Sonst bekommt ${f} die Ecke. Der grüne Ring ist sicherer.`,
      fewChoices: (f, n) =>
        `Dieser Zug dreht weniger Steine um, aber danach hat ${f} nur ${n === 1 ? "eine einzige Antwort" : `${n} Antworten`}. Wenig Auswahl für den Gegner ist gut.`,
      foePass: (f) =>
        `Setz hier, dann hat ${f} gar keinen Zug und du bist gleich nochmal dran.`,
      edge: (f) =>
        `Ein sicheres Randfeld: Steine am Rand kann ${f} nur schwer umdrehen.`,
      endgame: (m) =>
        m > 0
          ? `Nur noch wenige Felder, ich habe bis zum Ende gezählt: Dieser Zug gewinnt mit ${m}.`
          : m === 0
            ? "Nur noch wenige Felder: Dieser Zug bringt dir ein Unentschieden."
            : "Nur noch wenige Felder: Mit diesem Zug bleibt es am knappsten.",
      quiet: (f) =>
        `Ein ruhiger Zug: Jetzt weniger umdrehen heißt, ${f} hat später weniger Züge.`,
    },
  },
  it: {
    help: "Tocca un puntino per posare una pedina. Intrappola le pedine bianche di Hops tra le tue nere per girarle.",
    black: "Nero",
    white: "Bianco",
    you: "Tu",
    p1: "Giocatore 1",
    p2: "Giocatore 2",
    foe2p: "il tuo avversario",
    youPass: "Non hai mosse, quindi passi. Tocca di nuovo a me!",
    hopPass: "Non ho dove andare… passo. Tocca di nuovo a te!",
    playerPass: (n) => `Il giocatore ${n} non ha mosse e passa.`,
    noMoves: "Nessuno può muovere. Contiamo!",
    onlineYouPass: (n) => `Non hai mosse, quindi passi. Rigioca ${n}.`,
    onlineTheyPass: (n) => `${n} non ha mosse e passa. Tocca di nuovo a te!`,
    quips: {
      cornerMine: [
        "Un angolo per me! Nessuno può girarlo.",
        "Quell’angolo è mio per sempre!",
      ],
      cornerYours: ["Oh no, ti sei preso un angolo!", "Ehi, era il mio angolo!"],
      bigFlip: ["Wow, quante pedine girate!", "Povere le mie pedine!"],
    },
    teach: {
      corner: "Prendi l’angolo: le pedine negli angoli non si possono più girare.",
      blockCorner: (f) =>
        `Gioca qui: così togli l’angolo che ${f} potrebbe prendere subito dopo.`,
      avoidX: (f) =>
        `Evita la casella accanto a un angolo vuoto (anello arancione): regalerebbe l’angolo a ${f}. L’anello verde è più sicuro.`,
      fewChoices: (f, n) =>
        `Questa mossa gira meno pedine ma lascia a ${f} ${n === 1 ? "una sola risposta" : `solo ${n} risposte`}. Meno scelte per ${f} è un bene.`,
      foePass: (f) =>
        `Gioca qui e ${f} non ha nessuna mossa, quindi muovi ancora tu.`,
      edge: (f) =>
        `Una casella sicura sul bordo: le pedine lungo il bordo sono difficili da girare per ${f}.`,
      endgame: (m) =>
        m > 0
          ? `Restano poche caselle, quindi ho contato fino alla fine: questa mossa vince di ${m}.`
          : m === 0
            ? "Restano poche caselle: questa mossa ti porta al pareggio."
            : "Restano poche caselle: questa mossa tiene il punteggio più vicino possibile.",
      quiet: (f) =>
        `Una mossa tranquilla: girare meno pedine adesso lascia a ${f} meno mosse dopo.`,
    },
  },
  pl: {
    help: "Dotknij kropki, żeby położyć pionek. Zamknij białe pionki Hopsa między swoimi czarnymi, żeby je odwrócić.",
    black: "Czarne",
    white: "Białe",
    you: "Ty",
    p1: "Gracz 1",
    p2: "Gracz 2",
    foe2p: "twój przeciwnik",
    youPass: "Nie masz ruchu, więc pasujesz. Znowu moja kolej!",
    hopPass: "Nie mam dokąd pójść… pasuję. Znowu twoja kolej!",
    playerPass: (n) => `Gracz ${n} nie ma ruchu i pasuje.`,
    noMoves: "Nikt nie może się ruszyć. Liczymy!",
    onlineYouPass: (n) => `Nie masz ruchu, więc pasujesz. Znowu gra: ${n}.`,
    onlineTheyPass: (n) => `${n} nie ma ruchu i pasuje. Znowu twoja kolej!`,
    quips: {
      cornerMine: [
        "Róg dla mnie! Nikt go nie odwróci.",
        "Ten róg jest mój na stałe!",
      ],
      cornerYours: ["O nie, róg poszedł do ciebie!", "Hej, to był mój róg!"],
      bigFlip: ["Ojej, ile odwróceń!", "Moje biedne pionki!"],
    },
    teach: {
      corner: "Zajmij róg: pionków w rogu nie da się już odwrócić.",
      blockCorner: (f) =>
        `Zagraj tu: zabierasz róg, który ${f} mógłby zająć w następnym ruchu.`,
      avoidX: (f) =>
        `Unikaj pola obok pustego rogu (pomarańczowa obwódka): ${f} zajmie wtedy róg. Zielona obwódka jest bezpieczniejsza.`,
      fewChoices: (f, n) =>
        `Ten ruch odwraca mniej pionków, ale ${f} ma potem tylko ${n === 1 ? "jedną odpowiedź" : `${n} odpowiedzi`}. Mniej wyboru dla ${f} to dobrze dla ciebie.`,
      foePass: (f) =>
        `Zagraj tu, a ${f} nie ma żadnego ruchu, więc grasz dalej.`,
      edge: (f) =>
        `Bezpieczne pole przy krawędzi: ${f} ma trudności z odwracaniem pionków z brzegu.`,
      endgame: (m) =>
        m > 0
          ? `Zostało już tylko kilka pól i wszystko jest policzone do końca: ten ruch wygrywa różnicą ${m}.`
          : m === 0
            ? "Zostało tylko kilka pól: ten ruch daje remis."
            : "Zostało tylko kilka pól: z tym ruchem przegrasz najmniejszą różnicą.",
      quiet: (f) =>
        `Spokojny ruch: im mniej pionków odwrócisz teraz, tym mniej ruchów później ma ${f}.`,
    },
  },
  nl: {
    help: "Tik op een stip om een steen te plaatsen. Sluit de witte stenen van Hops in tussen jouw zwarte stenen om ze om te draaien.",
    black: "Zwart",
    white: "Wit",
    you: "Jij",
    p1: "Speler 1",
    p2: "Speler 2",
    foe2p: "je tegenstander",
    youPass: "Je kunt niet zetten, dus je past. Ik ben weer aan de beurt!",
    hopPass: "Ik kan nergens heen… ik pas. Jij bent weer aan de beurt!",
    playerPass: (n) => `Speler ${n} kan niet zetten en past.`,
    noMoves: "Niemand kan zetten. Tijd om te tellen!",
    onlineYouPass: (n) => `Je kunt niet zetten, dus je past. ${n} is weer aan de beurt.`,
    onlineTheyPass: (n) => `${n} kan niet zetten en past. Jij bent weer aan de beurt!`,
    quips: {
      cornerMine: [
        "Een hoek voor mij! Die kan niemand omdraaien.",
        "Die hoek is voorgoed van mij!",
      ],
      cornerYours: ["Oh nee, je pakte een hoek!", "Hé, dat was mijn hoek!"],
      bigFlip: ["Wow, zoveel stenen omgedraaid!", "Mijn arme stenen!"],
    },
    teach: {
      corner: "Pak de hoek: stenen in een hoek kunnen nooit meer worden omgedraaid.",
      blockCorner: (f) =>
        `Zet hier: zo pak je de hoek af die ${f} anders als volgende kon nemen.`,
      avoidX: (f) =>
        `Vermijd het vakje naast een lege hoek (oranje ring): daarmee geef je ${f} de hoek. De groene ring is veiliger.`,
      fewChoices: (f, n) =>
        `Deze zet draait minder stenen om, maar laat ${f} maar ${n === 1 ? "één mogelijke zet" : `${n} mogelijke zetten`}. Minder keuze voor ${f} is goed.`,
      foePass: (f) =>
        `Zet hier en ${f} kan helemaal niet zetten, dus jij mag nog een keer.`,
      edge: (f) =>
        `Een veilig randvakje: stenen langs de rand kan ${f} moeilijk omdraaien.`,
      endgame: (m) =>
        m > 0
          ? `Nog maar een paar vakjes over, dus ik heb tot het eind doorgeteld: met deze zet win je met ${m} stenen verschil.`
          : m === 0
            ? "Nog maar een paar vakjes over: met deze zet speel je gelijk."
            : "Nog maar een paar vakjes over: met deze zet blijft de stand het dichtst bij elkaar.",
      quiet: (f) =>
        `Een rustige zet: nu minder stenen omdraaien geeft ${f} later minder zetten.`,
    },
  },
  sv: {
    help: "Tryck på en prick för att lägga en bricka. Fånga Hops vita brickor mellan dina svarta för att vända dem.",
    black: "Svart",
    white: "Vit",
    you: "Du",
    p1: "Spelare 1",
    p2: "Spelare 2",
    foe2p: "din motståndare",
    youPass: "Du har inget drag, så du passar. Min tur igen!",
    hopPass: "Jag kan inte flytta någonstans… Jag passar. Din tur igen!",
    playerPass: (n) => `Spelare ${n} har inget drag och passar.`,
    noMoves: "Ingen kan flytta. Dags att räkna!",
    onlineYouPass: (n) => `Du har inget drag, så du passar. ${n} går igen.`,
    onlineTheyPass: (n) => `${n} har inget drag och passar. Din tur igen!`,
    quips: {
      cornerMine: [
        "Ett hörn till mig! Ingen kan vända det.",
        "Det hörnet är mitt för alltid!",
      ],
      cornerYours: ["Åh nej, du tog ett hörn!", "Hallå, det var mitt hörn!"],
      bigFlip: ["Oj, så många vändningar!", "Mina stackars brickor!"],
    },
    teach: {
      corner: "Ta hörnet: brickor i hörnen kan aldrig vändas tillbaka.",
      blockCorner: (f) =>
        `Spela här: då tar du bort hörnet som ${f} kunde ta härnäst.`,
      avoidX: (f) =>
        `Undvik rutan bredvid ett tomt hörn (orange ring): den ger ${f} hörnet. Den gröna ringen är säkrare.`,
      fewChoices: (f, n) =>
        `Det här draget vänder färre brickor men ger ${f} bara ${n === 1 ? "ett svar" : `${n} svar`}. Färre val för ${f} är bra.`,
      foePass: (f) =>
        `Spela här så har ${f} inget drag alls, och du får gå igen.`,
      edge: (f) =>
        `En säker kantruta: brickor längs kanten är svåra för ${f} att vända.`,
      endgame: (m) =>
        m > 0
          ? `Bara några rutor kvar, så jag räknade till slutet: det här draget vinner med ${m}.`
          : m === 0
            ? "Bara några rutor kvar: det här draget ger dig oavgjort."
            : "Bara några rutor kvar: det här draget håller ställningen så jämn som möjligt.",
      quiet: (f) =>
        `Ett lugnt drag: om du vänder färre brickor nu får ${f} färre drag senare.`,
    },
  },
  ja: {
    help: "ドットをタップして石を置きます。Hopsの白い石を黒い石ではさむと、ひっくり返せます。",
    black: "黒",
    white: "白",
    you: "あなた",
    p1: "プレイヤー1",
    p2: "プレイヤー2",
    foe2p: "相手",
    youPass: "置ける場所がないのでパスします。また私の番です！",
    hopPass: "置ける場所がない…パスします。またあなたの番です！",
    playerPass: (n) => `プレイヤー${n}は置ける場所がないのでパスします。`,
    noMoves: "どちらも置けません。石を数えましょう！",
    onlineYouPass: (n) => `置ける場所がないのでパスします。もう一度${n}の番です。`,
    onlineTheyPass: (n) => `${n}は置ける場所がないのでパスします。またあなたの番です！`,
    quips: {
      cornerMine: [
        "角はいただき！もう返せませんよ。",
        "その角はずっと私のものです！",
      ],
      cornerYours: ["あっ、角を取られた！", "ああ、そこは私の角だったのに！"],
      bigFlip: ["わっ、たくさん返された！", "私の石が〜！"],
    },
    teach: {
      corner: "角を取りましょう。角の石は二度とひっくり返されません。",
      blockCorner: (f) =>
        `ここに置くと、${f}が次に取れる角を防げます。`,
      avoidX: (f) =>
        `空いている角のとなり（オレンジの輪）は避けましょう。${f}に角を取られてしまいます。緑の輪なら比較的安全です。`,
      fewChoices: (f, n) =>
        `この手は返せる石が少なめですが、${f}の置き場所を${n === 1 ? "1か所" : `${n}か所`}に絞れます。${f}の選択肢を減らすのがコツです。`,
      foePass: (f) =>
        `ここに置くと${f}は置ける場所がなくなり、もう一度あなたの番になります。`,
      edge: (f) =>
        `安全な辺のマスです。辺に並んだ石は${f}にひっくり返されにくいです。`,
      endgame: (m) =>
        m > 0
          ? `残りわずかなので最後まで数えました。この手なら${m}枚差で勝てます。`
          : m === 0
            ? "残りわずか。この手なら引き分けにできます。"
            : "残りわずか。この手が最も差を小さく抑えられます。",
      quiet: (f) =>
        `静かな一手です。今は返す石を少なくすると、${f}の次の選択肢が減ります。`,
    },
  },
  ko: {
    help: "점을 탭해서 돌을 놓으세요. 홉스의 흰 돌을 내 검은 돌 사이에 가두면 뒤집혀요.",
    black: "흑",
    white: "백",
    you: "나",
    p1: "플레이어 1",
    p2: "플레이어 2",
    foe2p: "상대",
    youPass: "둘 곳이 없어서 넌 패스야. 또 내 차례!",
    hopPass: "나 둘 곳이 없어… 패스할게. 다시 네 차례야!",
    playerPass: (n) => `플레이어 ${n}은(는) 둘 곳이 없어서 패스해요.`,
    noMoves: "아무도 둘 수 없어. 세어 보자!",
    onlineYouPass: (n) => `둘 곳이 없어서 패스해요. ${n}이(가) 한 번 더 둬요.`,
    onlineTheyPass: (n) => `${n}은(는) 둘 곳이 없어서 패스해요. 다시 내 차례예요!`,
    quips: {
      cornerMine: [
        "모서리는 내 거! 아무도 못 뒤집어.",
        "그 모서리는 영원히 내 거야!",
      ],
      cornerYours: ["안 돼, 모서리를 가져갔잖아!", "야, 그거 내 모서리였는데!"],
      bigFlip: ["우와, 엄청 많이 뒤집혔어!", "불쌍한 내 돌들!"],
    },
    teach: {
      corner: "모서리를 가져가. 모서리 돌은 절대 다시 뒤집히지 않아.",
      blockCorner: (f) =>
        `여기에 둬. ${f}이(가) 다음에 가져갈 수 있는 모서리를 막아.`,
      avoidX: (f) =>
        `빈 모서리 바로 옆 칸(주황 원)은 피해. ${f}에게 모서리를 줘 버려. 초록 원이 더 안전해.`,
      fewChoices: (f, n) =>
        `이 수는 뒤집는 돌은 적지만 ${f}에게 둘 곳을 ${n}곳만 남겨. ${f}의 선택지가 적을수록 좋아.`,
      foePass: (f) =>
        `여기에 두면 ${f}은(는) 둘 곳이 전혀 없어서 네가 한 번 더 둬.`,
      edge: (f) =>
        `안전한 가장자리 칸이야. 가장자리 돌은 ${f}이(가) 뒤집기 어려워.`,
      endgame: (m) =>
        m > 0
          ? `칸이 몇 개 안 남아서 끝까지 세어 봤어. 이 수면 ${m}개 차로 이겨.`
          : m === 0
            ? "칸이 몇 개 안 남았어. 이 수면 무승부야."
            : "칸이 몇 개 안 남았어. 이 수가 점수 차를 가장 작게 해.",
      quiet: (f) =>
        `조용한 수야. 지금 적게 뒤집으면 나중에 ${f}이(가) 둘 곳이 줄어.`,
    },
  },
};

/** Words for the standalone layout (Shoaib approved the canvas "Reversi: start, game, online and chat", 30 Nov 2026). */
export type ReversiUi = {
  you: string;
  playBlack: string;
  vsHops: string;
  getCode: string;
  twoHere: string;
  moves: string;
  /** The move number alone (the phone's line of moves). */
  moveNo: (n: number) => string;
  /** The column's heading: move number and how many places the side to move can play. */
  moveLine: (n: number, places: number) => string;
  /** Under the count bar: squares still empty. */
  left: (n: number) => string;
  discs: (n: number) => string;
  pass: string;
  resign: string;
  sure: string;
  youResigned: string;
  resigned: (name: string) => string;
  thinking: string;
  /** The pass card: someone else had no move. */
  passTitle: (name: string) => string;
  passShort: (name: string) => string;
  again: string;
  /** The pass card when you had no move. */
  youPassTitle: string;
  youPassShort: string;
  goesAgain: (name: string) => string;
};

export const reversiUi: Record<Locale, ReversiUi> = {
  en: {
    you: "You", playBlack: "You play black", vsHops: "vs Hops", getCode: "Get a code", twoHere: "2 players on this device", moves: "Moves",
    moveNo: (n) => `Move ${n}`, moveLine: (n, p) => `Move ${n} · ${p === 1 ? "1 place" : `${p} places`} to play`,
    left: (n) => `${n} squares left`, discs: (n) => `${n} discs`, pass: "pass",
    resign: "Resign", sure: "Sure? Tap again", youResigned: "You resigned", resigned: (n) => `${n} resigned`, thinking: "Thinking…",
    passTitle: (n) => `${n} has no move and passes`, passShort: (n) => `${n} passes`, again: "Your turn again.",
    youPassTitle: "You have no move and pass", youPassShort: "You pass", goesAgain: (n) => `${n} goes again.`,
  },
  es: {
    you: "Tú", playBlack: "Juegas con negras", vsHops: "contra Hops", getCode: "Obtener un código", twoHere: "2 jugadores en este dispositivo", moves: "Jugadas",
    moveNo: (n) => `Jugada ${n}`, moveLine: (n, p) => `Jugada ${n} · ${p === 1 ? "1 casilla" : `${p} casillas`} para jugar`,
    left: (n) => `Quedan ${n} casillas`, discs: (n) => `${n} fichas`, pass: "pasa",
    resign: "Rendirse", sure: "¿Seguro? Toca otra vez", youResigned: "Te rendiste", resigned: (n) => `Rendición: ${n}`, thinking: "Pensando…",
    passTitle: (n) => `${n} no puede jugar y pasa`, passShort: (n) => `${n} pasa`, again: "Te toca otra vez.",
    youPassTitle: "No puedes jugar y pasas", youPassShort: "Pasas", goesAgain: (n) => `${n} vuelve a jugar.`,
  },
  pt: {
    you: "Você", playBlack: "Você joga de pretas", vsHops: "contra o Hops", getCode: "Pegar um código", twoHere: "2 jogadores neste aparelho", moves: "Lances",
    moveNo: (n) => `Lance ${n}`, moveLine: (n, p) => `Lance ${n} · ${p === 1 ? "1 casa" : `${p} casas`} para jogar`,
    left: (n) => `Faltam ${n} casas`, discs: (n) => `${n} peças`, pass: "passa",
    resign: "Desistir", sure: "Certeza? Toque de novo", youResigned: "Você desistiu", resigned: (n) => `Desistência: ${n}`, thinking: "Pensando…",
    passTitle: (n) => `${n} não tem jogada e passa`, passShort: (n) => `${n} passa`, again: "Sua vez de novo.",
    youPassTitle: "Você não tem jogada e passa", youPassShort: "Você passa", goesAgain: (n) => `${n} joga de novo.`,
  },
  tr: {
    you: "Sen", playBlack: "Siyahla oynuyorsun", vsHops: "Hops'a karşı", getCode: "Kod al", twoHere: "Bu cihazda 2 oyuncu", moves: "Hamleler",
    moveNo: (n) => `Hamle ${n}`, moveLine: (n, p) => `Hamle ${n} · oynanabilecek ${p} kare`,
    left: (n) => `${n} boş kare`, discs: (n) => `${n} taş`, pass: "pas",
    resign: "Pes et", sure: "Emin misin? Tekrar dokun", youResigned: "Pes ettin", resigned: (n) => `${n} pes etti`, thinking: "Düşünüyor…",
    passTitle: (n) => `${n} oynayamıyor, pas geçiyor`, passShort: (n) => `${n} pas geçti`, again: "Yine sıra sende.",
    youPassTitle: "Hamlen yok, pas geçiyorsun", youPassShort: "Pas geçtin", goesAgain: (n) => `${n} yine oynuyor.`,
  },
  fr: {
    you: "Vous", playBlack: "Vous jouez les noirs", vsHops: "contre Hops", getCode: "Obtenir un code", twoHere: "2 joueurs sur cet appareil", moves: "Coups",
    moveNo: (n) => `Coup ${n}`, moveLine: (n, p) => `Coup ${n} · ${p === 1 ? "1 case jouable" : `${p} cases jouables`}`,
    left: (n) => `${n} cases libres`, discs: (n) => `${n} pions`, pass: "passe",
    resign: "Abandonner", sure: "Sûr ? Touchez encore", youResigned: "Vous avez abandonné", resigned: (n) => `Abandon : ${n}`, thinking: "Réfléchit…",
    passTitle: (n) => `${n} ne peut pas jouer et passe`, passShort: (n) => `${n} passe`, again: "À vous de rejouer.",
    youPassTitle: "Vous ne pouvez pas jouer et passez", youPassShort: "Vous passez", goesAgain: (n) => `${n} rejoue.`,
  },
  de: {
    you: "Du", playBlack: "Du spielst Schwarz", vsHops: "gegen Hops", getCode: "Code holen", twoHere: "2 Spieler an diesem Gerät", moves: "Züge",
    moveNo: (n) => `Zug ${n}`, moveLine: (n, p) => `Zug ${n} · ${p === 1 ? "1 Feld" : `${p} Felder`} spielbar`,
    left: (n) => `${n} Felder frei`, discs: (n) => `${n} Steine`, pass: "passt",
    resign: "Aufgeben", sure: "Sicher? Nochmal tippen", youResigned: "Du hast aufgegeben", resigned: (n) => `${n} hat aufgegeben`, thinking: "Denkt nach…",
    passTitle: (n) => `${n} kann nicht ziehen und passt`, passShort: (n) => `${n} passt`, again: "Du bist wieder dran.",
    youPassTitle: "Du kannst nicht ziehen und passt", youPassShort: "Du passt", goesAgain: (n) => `${n} ist wieder dran.`,
  },
  it: {
    you: "Tu", playBlack: "Giochi con il nero", vsHops: "contro Hops", getCode: "Ottieni un codice", twoHere: "2 giocatori su questo dispositivo", moves: "Mosse",
    moveNo: (n) => `Mossa ${n}`, moveLine: (n, p) => `Mossa ${n} · ${p === 1 ? "1 casella giocabile" : `${p} caselle giocabili`}`,
    left: (n) => `${n} caselle libere`, discs: (n) => `${n} pedine`, pass: "passa",
    resign: "Abbandona", sure: "Sicuro? Tocca di nuovo", youResigned: "Hai abbandonato", resigned: (n) => `${n} ha abbandonato`, thinking: "Sta pensando…",
    passTitle: (n) => `${n} non può muovere e passa`, passShort: (n) => `${n} passa`, again: "Tocca di nuovo a te.",
    youPassTitle: "Non puoi muovere e passi", youPassShort: "Passi", goesAgain: (n) => `${n} gioca di nuovo.`,
  },
  pl: {
    you: "Ty", playBlack: "Grasz czarnymi", vsHops: "z Hopsem", getCode: "Pobierz kod", twoHere: "2 graczy na tym urządzeniu", moves: "Ruchy",
    moveNo: (n) => `Ruch ${n}`, moveLine: (n, p) => `Ruch ${n} · pola do zagrania: ${p}`,
    left: (n) => `Wolne pola: ${n}`, discs: (n) => `Pionki: ${n}`, pass: "pas",
    resign: "Poddaj się", sure: "Na pewno? Dotknij jeszcze raz", youResigned: "Poddajesz się", resigned: (n) => `${n} poddaje się`, thinking: "Myśli…",
    passTitle: (n) => `${n} nie ma ruchu i pasuje`, passShort: (n) => `${n} pasuje`, again: "Znowu twój ruch.",
    youPassTitle: "Nie masz ruchu i pasujesz", youPassShort: "Pasujesz", goesAgain: (n) => `${n} gra znowu.`,
  },
  nl: {
    you: "Jij", playBlack: "Jij speelt met zwart", vsHops: "tegen Hops", getCode: "Code krijgen", twoHere: "2 spelers op dit apparaat", moves: "Zetten",
    moveNo: (n) => `Zet ${n}`, moveLine: (n, p) => `Zet ${n} · ${p === 1 ? "1 vakje" : `${p} vakjes`} om te spelen`,
    left: (n) => `Nog ${n} vakjes`, discs: (n) => `${n} schijven`, pass: "past",
    resign: "Opgeven", sure: "Zeker? Tik nog eens", youResigned: "Je hebt opgegeven", resigned: (n) => `${n} heeft opgegeven`, thinking: "Denkt na…",
    passTitle: (n) => `${n} kan niet zetten en past`, passShort: (n) => `${n} past`, again: "Jij bent weer aan de beurt.",
    youPassTitle: "Je kunt niet zetten en past", youPassShort: "Je past", goesAgain: (n) => `${n} is weer aan de beurt.`,
  },
  sv: {
    you: "Du", playBlack: "Du spelar svart", vsHops: "mot Hops", getCode: "Hämta en kod", twoHere: "2 spelare på den här enheten", moves: "Drag",
    moveNo: (n) => `Drag ${n}`, moveLine: (n, p) => `Drag ${n} · ${p === 1 ? "1 ruta" : `${p} rutor`} att spela`,
    left: (n) => `${n} rutor kvar`, discs: (n) => `${n} brickor`, pass: "pass",
    resign: "Ge upp", sure: "Säker? Tryck igen", youResigned: "Du gav upp", resigned: (n) => `${n} gav upp`, thinking: "Tänker…",
    passTitle: (n) => `${n} kan inte lägga och passar`, passShort: (n) => `${n} passar`, again: "Din tur igen.",
    youPassTitle: "Du kan inte lägga och passar", youPassShort: "Du passar", goesAgain: (n) => `${n} lägger igen.`,
  },
  ja: {
    you: "あなた", playBlack: "あなたは黒", vsHops: "Hopsと対戦", getCode: "コードを受け取る", twoHere: "この端末で2人で遊ぶ", moves: "棋譜",
    moveNo: (n) => `${n}手目`, moveLine: (n, p) => `${n}手目 · 打てる場所 ${p}`,
    left: (n) => `空き ${n}マス`, discs: (n) => `${n}枚`, pass: "パス",
    resign: "投了", sure: "本当に？もう一度タップ", youResigned: "あなたが投了しました", resigned: (n) => `${n}が投了しました`, thinking: "考え中…",
    passTitle: (n) => `${n}は打てないのでパスします`, passShort: (n) => `${n}はパス`, again: "もう一度あなたの番です。",
    youPassTitle: "打てる場所がないのでパスします", youPassShort: "あなたはパス", goesAgain: (n) => `もう一度${n}の番です。`,
  },
  ko: {
    you: "나", playBlack: "나는 흑", vsHops: "Hops와 대결", getCode: "코드 받기", twoHere: "이 기기에서 2명이 하기", moves: "기보",
    moveNo: (n) => `${n}수`, moveLine: (n, p) => `${n}수 · 둘 수 있는 곳 ${p}`,
    left: (n) => `빈칸 ${n}`, discs: (n) => `돌 ${n}개`, pass: "패스",
    resign: "기권", sure: "정말요? 한 번 더 누르세요", youResigned: "기권했어요", resigned: (n) => `${n}님이 기권했어요`, thinking: "생각 중…",
    passTitle: (n) => `${n}님은 둘 곳이 없어 패스해요`, passShort: (n) => `${n}님 패스`, again: "다시 내 차례예요.",
    youPassTitle: "둘 곳이 없어 패스해요", youPassShort: "나는 패스", goesAgain: (n) => `다시 ${n}님 차례예요.`,
  },
};
