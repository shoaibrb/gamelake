import type { Locale } from "@/lib/i18n";
import { msStrings, type MsStrings } from "../minesweeper/strings";

/** Chrome shared by every game (levels, hats, sound…), borrowed from Minesweeper's strings. */
export type Chrome = Pick<
  MsStrings,
  | "easy" | "medium" | "hard" | "difficulty" | "time" | "best" | "newGame" | "playAgain" | "newBest" | "sound" | "music"
  | "daily" | "dailyTitle" | "score" | "streak" | "level" | "hintBtn" | "hintsLeft" | "xpGained" | "levelUp"
  | "newHat" | "nextHat" | "share" | "copied" | "stars" | "hats" | "teachBtn" | "moreBtn" | "seeBoard" | "backToResults"
>;
export const chrome = (l: Locale): Chrome => msStrings[l];

type Quips = { idle: string[]; think: string[]; nervous: string[]; happy: string[]; win: string[]; lost: string[] };

/** Strings for games played against Hops (Tic-Tac-Toe, Connect 4, Chess). */
export type VsStrings = {
  twoPlayer: string;
  youWin: string;
  hopWins: string;
  draw: string;
  p1Wins: string;
  p2Wins: string;
  yourTurn: string;
  hopTurn: string;
  p1Turn: string;
  p2Turn: string;
  wins: string;
  losses: string;
  draws: string;
  undo: string;
  winBody: string;
  loseBody: string;
  drawBody: string;
  /** Hops is the opponent here: he is happy when he plays well and sad when you win. */
  hop: Quips;
};

export const vsStrings: Record<Locale, VsStrings> = {
  en: {
    twoPlayer: "2 players", youWin: "You win!", hopWins: "Hops wins!", draw: "Draw!", p1Wins: "Player 1 wins!", p2Wins: "Player 2 wins!",
    yourTurn: "Your turn", hopTurn: "Hops is thinking…", p1Turn: "Player 1's turn", p2Turn: "Player 2's turn",
    wins: "Wins", losses: "Losses", draws: "Draws", undo: "Undo",
    winBody: "You out-smarted Hops. Rematch?", loseBody: "Hops got you this time. Try again?", drawBody: "Neck and neck. One more?",
    hop: {
      idle: ["Your move, friend!", "Let's play!"],
      think: ["Hmm, let me think…", "Where should I go…"],
      nervous: ["Uh oh, nice move!", "Wait, I didn't see that!"],
      happy: ["Hehe, my turn was good!", "Got you there!"],
      win: ["I win!", "Pond champion, that's me!"],
      lost: ["Aww, you got me!", "Well played. Rematch?"],
    },
  },
  es: {
    twoPlayer: "2 jugadores", youWin: "¡Ganaste!", hopWins: "¡Gana Hops!", draw: "¡Empate!", p1Wins: "¡Gana el jugador 1!", p2Wins: "¡Gana el jugador 2!",
    yourTurn: "Tu turno", hopTurn: "Hops está pensando…", p1Turn: "Turno del jugador 1", p2Turn: "Turno del jugador 2",
    wins: "Victorias", losses: "Derrotas", draws: "Empates", undo: "Deshacer",
    winBody: "Le ganaste a Hops. ¿Revancha?", loseBody: "Hops te ganó esta vez. ¿Otra?", drawBody: "Muy parejo. ¿Una más?",
    hop: {
      idle: ["¡Te toca, amigo!", "¡A jugar!"],
      think: ["Mmm, déjame pensar…", "¿Dónde juego…?"],
      nervous: ["¡Uy, buena jugada!", "¡No vi eso venir!"],
      happy: ["¡Jeje, buena jugada mía!", "¡Te pillé!"],
      win: ["¡Gané!", "¡El campeón del estanque soy yo!"],
      lost: ["¡Ay, me ganaste!", "Bien jugado. ¿Revancha?"],
    },
  },
  pt: {
    twoPlayer: "2 jogadores", youWin: "Você venceu!", hopWins: "Hops venceu!", draw: "Empate!", p1Wins: "Jogador 1 venceu!", p2Wins: "Jogador 2 venceu!",
    yourTurn: "Sua vez", hopTurn: "Hops está pensando…", p1Turn: "Vez do jogador 1", p2Turn: "Vez do jogador 2",
    wins: "Vitórias", losses: "Derrotas", draws: "Empates", undo: "Desfazer",
    winBody: "Você foi mais esperto que o Hops. Revanche?", loseBody: "O Hops ganhou desta vez. De novo?", drawBody: "Pau a pau. Mais uma?",
    hop: {
      idle: ["Sua vez, amigo!", "Vamos jogar!"],
      think: ["Hmm, deixa eu pensar…", "Onde eu jogo…"],
      nervous: ["Opa, boa jogada!", "Não vi essa!"],
      happy: ["Hehe, mandei bem!", "Te peguei!"],
      win: ["Ganhei!", "Campeão da lagoa sou eu!"],
      lost: ["Ah, você me pegou!", "Boa partida. Revanche?"],
    },
  },
  tr: {
    twoPlayer: "2 oyuncu", youWin: "Kazandın!", hopWins: "Hops kazandı!", draw: "Berabere!", p1Wins: "1. oyuncu kazandı!", p2Wins: "2. oyuncu kazandı!",
    yourTurn: "Sıra sende", hopTurn: "Hops düşünüyor…", p1Turn: "Sıra 1. oyuncuda", p2Turn: "Sıra 2. oyuncuda",
    wins: "Galibiyet", losses: "Mağlubiyet", draws: "Beraberlik", undo: "Geri al",
    winBody: "Hops'u alt ettin. Rövanş?", loseBody: "Bu sefer Hops kazandı. Tekrar?", drawBody: "Başa baş. Bir daha?",
    hop: {
      idle: ["Sıra sende dostum!", "Hadi oynayalım!"],
      think: ["Hmm, bir düşüneyim…", "Nereye oynasam…"],
      nervous: ["Eyvah, güzel hamle!", "Bunu görmemiştim!"],
      happy: ["Hehe, iyi hamleydi!", "Yakaladım seni!"],
      win: ["Kazandım!", "Gölün şampiyonu benim!"],
      lost: ["Off, yendin beni!", "İyi oyundu. Rövanş?"],
    },
  },
  fr: {
    twoPlayer: "2 joueurs", youWin: "Gagné !", hopWins: "Hops gagne !", draw: "Égalité !", p1Wins: "Le joueur 1 gagne !", p2Wins: "Le joueur 2 gagne !",
    yourTurn: "À vous", hopTurn: "Hops réfléchit…", p1Turn: "Au joueur 1", p2Turn: "Au joueur 2",
    wins: "Victoires", losses: "Défaites", draws: "Nuls", undo: "Annuler",
    winBody: "Vous avez battu Hops. Revanche ?", loseBody: "Hops vous a eu cette fois. On rejoue ?", drawBody: "Au coude à coude. Encore une ?",
    hop: {
      idle: ["À vous de jouer !", "On joue !"],
      think: ["Hmm, laissez-moi réfléchir…", "Où vais-je jouer…"],
      nervous: ["Oh, joli coup !", "Je ne l'avais pas vu !"],
      happy: ["Hihi, bien joué moi !", "Je vous ai eu !"],
      win: ["J'ai gagné !", "Le champion de la mare, c'est moi !"],
      lost: ["Oh, vous m'avez eu !", "Bien joué. Revanche ?"],
    },
  },
  de: {
    twoPlayer: "2 Spieler", youWin: "Gewonnen!", hopWins: "Hops gewinnt!", draw: "Unentschieden!", p1Wins: "Spieler 1 gewinnt!", p2Wins: "Spieler 2 gewinnt!",
    yourTurn: "Du bist dran", hopTurn: "Hops denkt nach…", p1Turn: "Spieler 1 ist dran", p2Turn: "Spieler 2 ist dran",
    wins: "Siege", losses: "Niederlagen", draws: "Remis", undo: "Rückgängig",
    winBody: "Du hast Hops überlistet. Revanche?", loseBody: "Diesmal hat Hops gewonnen. Nochmal?", drawBody: "Kopf an Kopf. Noch eine?",
    hop: {
      idle: ["Du bist dran!", "Lass uns spielen!"],
      think: ["Hmm, lass mich überlegen…", "Wohin setze ich…"],
      nervous: ["Oh, guter Zug!", "Das habe ich nicht gesehen!"],
      happy: ["Hehe, guter Zug von mir!", "Hab dich!"],
      win: ["Gewonnen!", "Teich-Champion, das bin ich!"],
      lost: ["Oh, du hast mich erwischt!", "Gut gespielt. Revanche?"],
    },
  },
  it: {
    twoPlayer: "2 giocatori", youWin: "Hai vinto!", hopWins: "Vince Hops!", draw: "Pareggio!", p1Wins: "Vince il giocatore 1!", p2Wins: "Vince il giocatore 2!",
    yourTurn: "Tocca a te", hopTurn: "Hops sta pensando…", p1Turn: "Turno del giocatore 1", p2Turn: "Turno del giocatore 2",
    wins: "Vittorie", losses: "Sconfitte", draws: "Pareggi", undo: "Annulla",
    winBody: "Hai battuto Hops. Rivincita?", loseBody: "Stavolta Hops ti ha battuto. Riprovi?", drawBody: "Testa a testa. Ancora una?",
    hop: {
      idle: ["Tocca a te, amico!", "Giochiamo!"],
      think: ["Mmm, fammi pensare…", "Dove vado…"],
      nervous: ["Ops, bella mossa!", "Aspetta, non l’avevo vista!"],
      happy: ["Eheh, bella la mia mossa!", "Ti ho fregato!"],
      win: ["Ho vinto!", "Il campione dello stagno sono io!"],
      lost: ["Uffa, mi hai battuto!", "Bella partita. Rivincita?"],
    },
  },
  pl: {
    twoPlayer: "2 graczy", youWin: "Wygrywasz!", hopWins: "Hops wygrywa!", draw: "Remis!", p1Wins: "Gracz 1 wygrywa!", p2Wins: "Gracz 2 wygrywa!",
    yourTurn: "Twój ruch", hopTurn: "Hops myśli…", p1Turn: "Ruch gracza 1", p2Turn: "Ruch gracza 2",
    wins: "Wygrane", losses: "Porażki", draws: "Remisy", undo: "Cofnij",
    winBody: "Hops przechytrzony. Rewanż?", loseBody: "Tym razem górą Hops. Jeszcze raz?", drawBody: "Łeb w łeb. Jeszcze jedna?",
    hop: {
      idle: ["Twój ruch!", "Gramy!"],
      think: ["Hmm, niech pomyślę…", "Gdzie by tu pójść…"],
      nervous: ["Oho, niezły ruch!", "Chwila, tego nie zauważyłem!"],
      happy: ["Hehe, dobry ruch!", "Mam cię!"],
      win: ["Wygrałem!", "Mistrz stawu, to ja!"],
      lost: ["Ech, dobry jesteś!", "Dobra gra. Rewanż?"],
    },
  },
  nl: {
    twoPlayer: "2 spelers", youWin: "Je hebt gewonnen!", hopWins: "Hops wint!", draw: "Gelijkspel!", p1Wins: "Speler 1 wint!", p2Wins: "Speler 2 wint!",
    yourTurn: "Jouw beurt", hopTurn: "Hops denkt na…", p1Turn: "Speler 1 is aan de beurt", p2Turn: "Speler 2 is aan de beurt",
    wins: "Gewonnen", losses: "Verloren", draws: "Gelijk", undo: "Ongedaan maken",
    winBody: "Je was Hops te slim af. Revanche?", loseBody: "Hops was je deze keer te slim af. Nog een keer?", drawBody: "Kop aan kop. Nog een potje?",
    hop: {
      idle: ["Jouw zet, vriend!", "Laten we spelen!"],
      think: ["Hmm, even denken…", "Waar zal ik heen…"],
      nervous: ["Oei, mooie zet!", "Wacht, die zag ik niet!"],
      happy: ["Hihi, goeie zet van mij!", "Die zat!"],
      win: ["Ik win!", "Vijverkampioen, dat ben ik!"],
      lost: ["Aww, je hebt me!", "Goed gespeeld. Revanche?"],
    },
  },
  sv: {
    twoPlayer: "2 spelare", youWin: "Du vann!", hopWins: "Hops vinner!", draw: "Oavgjort!", p1Wins: "Spelare 1 vinner!", p2Wins: "Spelare 2 vinner!",
    yourTurn: "Din tur", hopTurn: "Hops funderar…", p1Turn: "Spelare 1:s tur", p2Turn: "Spelare 2:s tur",
    wins: "Vinster", losses: "Förluster", draws: "Oavgjort", undo: "Ångra",
    winBody: "Du överlistade Hops. Revansch?", loseBody: "Hops vann den här gången. Försöka igen?", drawBody: "Mycket jämnt. En till?",
    hop: {
      idle: ["Din tur, kompis!", "Nu kör vi!"],
      think: ["Hmm, låt mig tänka…", "Vart ska jag ta vägen…"],
      nervous: ["Oj då, snyggt drag!", "Vänta, det såg jag inte!"],
      happy: ["Hehe, där satt den!", "Där fick jag dig!"],
      win: ["Jag vann!", "Dammens mästare, det är jag!"],
      lost: ["Åh, du fick mig!", "Bra spelat. Revansch?"],
    },
  },
  ja: {
    twoPlayer: "2人対戦", youWin: "あなたの勝ち！", hopWins: "Hopsの勝ち！", draw: "引き分け！", p1Wins: "プレイヤー1の勝ち！", p2Wins: "プレイヤー2の勝ち！",
    yourTurn: "あなたの番", hopTurn: "Hopsが考え中…", p1Turn: "プレイヤー1の番", p2Turn: "プレイヤー2の番",
    wins: "勝ち", losses: "負け", draws: "引き分け", undo: "元に戻す",
    winBody: "Hopsに勝ちました！もう一度対戦しますか？", loseBody: "今回はHopsの勝ちです。もう一度挑戦しますか？", drawBody: "互角の勝負でした。もう1回？",
    hop: {
      idle: ["きみの番だよ！", "さあ、遊ぼう！"],
      think: ["うーん、考え中…", "どこにしようかな…"],
      nervous: ["わわっ、いい手だね！", "あれ、気づかなかった！"],
      happy: ["えへへ、いい手でしょ！", "やったね！"],
      win: ["ぼくの勝ち！", "池のチャンピオンはぼくだ！"],
      lost: ["あーん、やられた！", "お見事！もう一回やる？"],
    },
  },
  ko: {
    twoPlayer: "2인용", youWin: "승리!", hopWins: "홉스 승리!", draw: "무승부!", p1Wins: "플레이어 1 승리!", p2Wins: "플레이어 2 승리!",
    yourTurn: "내 차례", hopTurn: "홉스가 생각하는 중…", p1Turn: "플레이어 1 차례", p2Turn: "플레이어 2 차례",
    wins: "승", losses: "패", draws: "무", undo: "되돌리기",
    winBody: "홉스를 이겼어요. 한 판 더?", loseBody: "이번엔 홉스가 이겼어요. 다시 해 볼까요?", drawBody: "막상막하예요. 한 판 더?",
    hop: {
      idle: ["네 차례야, 친구!", "같이 하자!"],
      think: ["음, 생각 좀 해 볼게…", "어디에 둘까…"],
      nervous: ["어라, 좋은 수인데!", "잠깐, 그건 못 봤어!"],
      happy: ["헤헤, 방금 수 괜찮았지!", "걸려들었다!"],
      win: ["내가 이겼다!", "연못 챔피언은 바로 나야!"],
      lost: ["으앙, 졌다!", "잘했어. 한 판 더?"],
    },
  },
};

/** Game-specific extras. */
export const extra = {
  tictactoe: {
    en: { help: "Get three in a row before Hops does. You are the white chalk X, Hops plays the yellow chalk O." },
    es: { help: "Haz tres en raya antes que Hops. Tú eres la X de tiza blanca, Hops juega con la O de tiza amarilla." },
    pt: { help: "Faça três em linha antes do Hops. Você é o X de giz branco, o Hops joga com o O de giz amarelo." },
    tr: { help: "Hops'tan önce üçünü yan yana getir. Sen beyaz tebeşir X'sin, Hops sarı tebeşir O ile oynar." },
    fr: { help: "Alignez trois symboles avant Hops. Vous êtes le X à la craie blanche, Hops joue le O à la craie jaune." },
    de: { help: "Bring drei in eine Reihe, bevor Hops es tut. Du bist das weiße Kreide-X, Hops spielt das gelbe Kreide-O." },
    it: { help: "Allinea tre simboli prima di Hops. Tu sei la X di gesso bianco, Hops gioca con la O di gesso giallo." },
    pl: { help: "Ułóż trzy w rzędzie, zanim zrobi to Hops. Ty jesteś białym kredowym X, Hops gra żółtym kredowym O." },
    nl: { help: "Krijg drie op een rij vóór Hops. Jij bent de witte krijt-X, Hops speelt met de gele krijt-O." },
    sv: { help: "Få tre i rad före Hops. Du är det vita krit-X:et och Hops spelar det gula krit-O:et." },
    ja: { help: "Hopsより先に3つ並べましょう。あなたは白いチョークの×、Hopsは黄色いチョークの○です。" },
    ko: { help: "홉스보다 먼저 셋을 한 줄로 이으세요. 나는 흰 분필 X, 홉스는 노란 분필 O예요." },
  },
  connect4: {
    en: { help: "Tap a column to drop a disc. Connect four in a row, column or diagonal." },
    es: { help: "Toca una columna para soltar una ficha. Conecta cuatro en fila, columna o diagonal." },
    pt: { help: "Toque numa coluna para soltar uma peça. Ligue quatro em linha, coluna ou diagonal." },
    tr: { help: "Pul bırakmak için bir sütuna dokun. Yatay, dikey ya da çapraz dördü birleştir." },
    fr: { help: "Touchez une colonne pour lâcher un jeton. Alignez-en quatre en ligne, colonne ou diagonale." },
    de: { help: "Tippe auf eine Spalte, um einen Stein fallen zu lassen. Verbinde vier in Reihe, Spalte oder Diagonale." },
    it: { help: "Tocca una colonna per far cadere un disco. Allinea quattro dischi in riga, colonna o diagonale." },
    pl: { help: "Dotknij kolumny, żeby wrzucić krążek. Połącz cztery w rzędzie, kolumnie lub po przekątnej." },
    nl: { help: "Tik op een kolom om een schijf te laten vallen. Maak vier op een rij: horizontaal, verticaal of diagonaal." },
    sv: { help: "Tryck på en kolumn för att släppa en bricka. Få fyra i rad, i en kolumn eller diagonalt." },
    ja: { help: "列をタップしてコマを落とします。縦・横・斜めのどれかに4つ並べたら勝ちです。" },
    ko: { help: "열을 눌러 원판을 떨어뜨리세요. 가로, 세로, 대각선으로 넷을 이으세요." },
  },
  chess: {
    en: { help: "Tap a piece, then a highlighted square, or drag it there. You play white.", check: "Check!", checkmate: "Checkmate", stalemate: "Stalemate", promote: "Promote to", white: "White", black: "Black" },
    es: { help: "Toca una pieza y luego una casilla marcada, o arrástrala. Juegas con blancas.", check: "¡Jaque!", checkmate: "Jaque mate", stalemate: "Ahogado", promote: "Coronar en", white: "Blancas", black: "Negras" },
    pt: { help: "Toque numa peça e depois numa casa destacada, ou arraste-a. Você joga de brancas.", check: "Xeque!", checkmate: "Xeque-mate", stalemate: "Afogamento", promote: "Promover a", white: "Brancas", black: "Pretas" },
    tr: { help: "Bir taşa, sonra işaretli bir kareye dokun ya da taşı sürükle. Beyazlarla oynuyorsun.", check: "Şah!", checkmate: "Şah mat", stalemate: "Pat", promote: "Terfi et", white: "Beyaz", black: "Siyah" },
    fr: { help: "Touchez une pièce, puis une case en surbrillance, ou faites-la glisser. Vous jouez les blancs.", check: "Échec !", checkmate: "Échec et mat", stalemate: "Pat", promote: "Promouvoir en", white: "Blancs", black: "Noirs" },
    de: { help: "Tippe eine Figur an, dann ein markiertes Feld, oder zieh sie dorthin. Du spielst Weiß.", check: "Schach!", checkmate: "Schachmatt", stalemate: "Patt", promote: "Umwandeln in", white: "Weiß", black: "Schwarz" },
    it: { help: "Tocca un pezzo, poi una casella evidenziata, oppure trascinalo lì. Giochi con il bianco.", check: "Scacco!", checkmate: "Scacco matto", stalemate: "Stallo", promote: "Promuovi a", white: "Bianco", black: "Nero" },
    pl: { help: "Dotknij figury, potem podświetlonego pola, albo przeciągnij ją tam. Grasz białymi.", check: "Szach!", checkmate: "Szach-mat", stalemate: "Pat", promote: "Promuj na", white: "Białe", black: "Czarne" },
    nl: { help: "Tik op een stuk en dan op een gemarkeerd vakje, of sleep het erheen. Jij speelt met wit.", check: "Schaak!", checkmate: "Schaakmat", stalemate: "Pat", promote: "Promoveren tot", white: "Wit", black: "Zwart" },
    sv: { help: "Tryck på en pjäs och sedan på en markerad ruta, eller dra dit den. Du spelar vit.", check: "Schack!", checkmate: "Schackmatt", stalemate: "Patt", promote: "Befordra till", white: "Vit", black: "Svart" },
    ja: { help: "駒をタップして、光っているマスをタップします。ドラッグでも動かせます。あなたは白です。", check: "チェック！", checkmate: "チェックメイト", stalemate: "ステイルメイト", promote: "昇格先", white: "白", black: "黒" },
    ko: { help: "말을 누르고 표시된 칸을 누르거나 끌어 옮기세요. 나는 흰색이에요.", check: "체크!", checkmate: "체크메이트", stalemate: "스테일메이트", promote: "승격", white: "흰색", black: "검은색" },
  },
  snake: {
    en: { help: "Swipe, use the arrows or the pad to steer. Eat berries, don't bite your tail.", start: "Tap to start", over: "Splash!", overBody: "The snake tied itself in a knot.", length: "Length", paused: "Paused" },
    es: { help: "Desliza, usa las flechas o el mando. Come bayas y no te muerdas la cola.", start: "Toca para empezar", over: "¡Splash!", overBody: "La serpiente se hizo un nudo.", length: "Largo", paused: "En pausa" },
    pt: { help: "Deslize, use as setas ou o controle. Coma frutinhas e não morda o rabo.", start: "Toque para começar", over: "Splash!", overBody: "A cobrinha deu um nó em si mesma.", length: "Tamanho", paused: "Pausado" },
    tr: { help: "Kaydır, ok tuşlarını ya da yön tuşlarını kullan. Meyve ye, kuyruğunu ısırma.", start: "Başlamak için dokun", over: "Şap!", overBody: "Yılan kendine düğüm attı.", length: "Uzunluk", paused: "Duraklatıldı" },
    fr: { help: "Glissez, utilisez les flèches ou la croix. Mangez des baies, ne vous mordez pas la queue.", start: "Touchez pour commencer", over: "Plouf !", overBody: "Le serpent s'est fait un nœud.", length: "Longueur", paused: "Pause" },
    de: { help: "Wische, nutze die Pfeiltasten oder das Steuerkreuz. Iss Beeren, beiß dir nicht in den Schwanz.", start: "Tippen zum Starten", over: "Platsch!", overBody: "Die Schlange hat sich verknotet.", length: "Länge", paused: "Pause" },
    it: { help: "Scorri, usa le frecce o il pad per guidare. Mangia le bacche, non morderti la coda.", start: "Tocca per iniziare", over: "Splash!", overBody: "Il serpente si è annodato da solo.", length: "Lunghezza", paused: "In pausa" },
    pl: { help: "Przesuń palcem, użyj strzałek albo pada, żeby sterować. Zjadaj jagody, nie gryź własnego ogona.", start: "Dotknij, by zacząć", over: "Plusk!", overBody: "Wąż zawiązał się w supeł.", length: "Długość", paused: "Pauza" },
    nl: { help: "Veeg, gebruik de pijltjes of de pad om te sturen. Eet bessen en bijt niet in je eigen staart.", start: "Tik om te starten", over: "Plons!", overBody: "De slang heeft zichzelf in de knoop gelegd.", length: "Lengte", paused: "Gepauzeerd" },
    sv: { help: "Svep, använd pilarna eller riktningsknapparna för att styra. Ät bär, men bit inte dig själv i svansen.", start: "Tryck för att starta", over: "Plask!", overBody: "Ormen har knutit en knut på sig själv.", length: "Längd", paused: "Pausad" },
    ja: { help: "スワイプ、矢印キー、パッドで操作します。ベリーを食べて、しっぽはかまないように。", start: "タップでスタート", over: "ドボン！", overBody: "ヘビが結び目になってしまいました。", length: "長さ", paused: "一時停止中" },
    ko: { help: "밀거나 방향키, 패드로 방향을 바꾸세요. 열매를 먹고 꼬리는 물지 마세요.", start: "눌러서 시작", over: "앗!", overBody: "뱀이 꼬여 버렸어요.", length: "길이", paused: "일시 정지" },
  },
  crossword: {
    en: { help: "Tap a square, then type. Tap it again to switch between across and down.", across: "Across", down: "Down", check: "Check", reveal: "Reveal", solved: "Solved!", solvedBody: "Every word in place.", notYet: "Something's not right yet. Try Check.", start: "First clue's waiting!", nice: "That word's right!" },
    es: { help: "Toca una casilla y escribe. Tócala otra vez para cambiar entre horizontal y vertical.", across: "Horizontales", down: "Verticales", check: "Comprobar", reveal: "Revelar", solved: "¡Resuelto!", solvedBody: "Todas las palabras en su sitio.", notYet: "Algo no encaja todavía. Prueba Comprobar.", start: "¡La primera pista te espera!", nice: "¡Esa palabra está bien!" },
    pt: { help: "Toque num quadrado e digite. Toque de novo para alternar entre horizontal e vertical.", across: "Horizontais", down: "Verticais", check: "Verificar", reveal: "Revelar", solved: "Resolvido!", solvedBody: "Todas as palavras no lugar.", notYet: "Ainda tem algo errado. Tente Verificar.", start: "A primeira dica está esperando!", nice: "Essa palavra está certa!" },
    tr: { help: "Bir kareye dokun ve yaz. Yatay ile dikey arasında geçmek için tekrar dokun.", across: "Soldan sağa", down: "Yukarıdan aşağı", check: "Kontrol et", reveal: "Göster", solved: "Çözüldü!", solvedBody: "Bütün kelimeler yerinde.", notYet: "Bir şeyler henüz doğru değil. Kontrol et'i dene.", start: "İlk ipucu seni bekliyor!", nice: "O kelime doğru!" },
    fr: { help: "Touchez une case et tapez. Touchez-la encore pour passer d'horizontal à vertical.", across: "Horizontalement", down: "Verticalement", check: "Vérifier", reveal: "Révéler", solved: "Résolu !", solvedBody: "Tous les mots sont en place.", notYet: "Quelque chose ne va pas encore. Essayez Vérifier.", start: "La première définition vous attend !", nice: "Ce mot est juste !" },
    de: { help: "Tippe auf ein Feld und schreibe. Tippe nochmal, um zwischen waagerecht und senkrecht zu wechseln.", across: "Waagerecht", down: "Senkrecht", check: "Prüfen", reveal: "Aufdecken", solved: "Gelöst!", solvedBody: "Alle Wörter stehen richtig.", notYet: "Noch stimmt etwas nicht. Versuch's mit Prüfen.", start: "Der erste Hinweis wartet!", nice: "Das Wort stimmt!" },
    it: { help: "Tocca una casella, poi scrivi. Toccala di nuovo per passare da orizzontale a verticale.", across: "Orizzontali", down: "Verticali", check: "Controlla", reveal: "Rivela", solved: "Risolto!", solvedBody: "Ogni parola al suo posto.", notYet: "Qualcosa non torna ancora. Prova Controlla.", start: "La prima definizione ti aspetta!", nice: "Parola giusta!" },
    pl: { help: "Dotknij pola i wpisuj. Dotknij je ponownie, żeby przełączyć poziomo i pionowo.", across: "Poziomo", down: "Pionowo", check: "Sprawdź", reveal: "Pokaż", solved: "Rozwiązane!", solvedBody: "Każde słowo na swoim miejscu.", notYet: "Coś jeszcze nie gra. Spróbuj Sprawdź.", start: "Pierwsza wskazówka czeka!", nice: "To słowo jest dobre!" },
    nl: { help: "Tik op een vakje en typ. Tik er nog eens op om te wisselen tussen horizontaal en verticaal.", across: "Horizontaal", down: "Verticaal", check: "Controleer", reveal: "Toon", solved: "Opgelost!", solvedBody: "Elk woord staat op zijn plek.", notYet: "Er klopt nog iets niet. Probeer Controleer.", start: "De eerste aanwijzing wacht op je!", nice: "Dat woord klopt!" },
    sv: { help: "Tryck på en ruta och skriv. Tryck på den igen för att växla mellan vågrätt och lodrätt.", across: "Vågrätt", down: "Lodrätt", check: "Kontrollera", reveal: "Visa", solved: "Löst!", solvedBody: "Alla ord är på plats.", notYet: "Något stämmer inte än. Prova Kontrollera.", start: "Första ledtråden väntar!", nice: "Rätt ord!" },
    ja: { help: "マスをタップして入力します。もう一度タップすると、ヨコとタテが切り替わります。", across: "ヨコ", down: "タテ", check: "チェック", reveal: "答えを見る", solved: "完成！", solvedBody: "すべてのことばが入りました。", notYet: "まだ違うところがあります。「チェック」を試してみましょう。", start: "最初のヒントが待っています！", nice: "正解です！" },
    ko: { help: "칸을 누르고 입력하세요. 한 번 더 누르면 가로와 세로가 바뀌어요.", across: "가로", down: "세로", check: "확인", reveal: "공개", solved: "완성!", solvedBody: "모든 단어가 제자리에 있어요.", notYet: "아직 틀린 곳이 있어요. 확인을 눌러 보세요.", start: "첫 번째 힌트가 기다려요!", nice: "그 단어 맞았어요!" },
  },
} as const;
