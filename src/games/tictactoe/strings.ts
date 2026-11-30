import type { Locale } from "@/lib/i18n";
import type { LessonKind } from "./engine";

/** Tic-tac-toe text that isn't in gameStrings and onlineStrings: the online table and "Teach me". */
export type TttStrings = {
  /** Label over your own mark in the top bar: the white chalk X or the yellow chalk O. */
  youPlay: string;
  /** "Teach me": why Hops highlights that square. Only shown when playing against Hops. */
  teach: Record<LessonKind, string>;
};

export const tttStrings: Record<Locale, TttStrings> = {
  en: {
    youPlay: "You play",
    teach: {
      win: "Win now! You already have two in this line, so the glowing square makes three in a row.",
      block: "Block here! I have two O's in a row and I'd win on this square next turn.",
      blockOne:
        "Uh oh, I have two ways to win and you can only block one. Block this one and hope I miss the other! Next time, watch out for forks earlier.",
      fork: "Make a fork! This square gives you two lines of two at once. I can only block one, so you win with the other.",
      blockFork:
        "Stop my fork! If I got this square I'd have two lines of two at once and you couldn't block both. Take it first.",
      forceAway:
        "Make me defend! Put two in a row here, so I have to block instead of setting up my fork.",
      centre: "Take the centre. It sits on four lines (a row, a column and both diagonals), more than any other square.",
      corner: "Take a corner. A corner sits on three lines, and corners are where forks come from later.",
      threat: "Make two in a row here. It forces me to block, so you get to choose where the game goes.",
      safe: "No win or danger right now. This square keeps the game safe: nothing I do next can beat you.",
    },
  },
  es: {
    youPlay: "Juegas con",
    teach: {
      win: "¡Gana ya! Ya tienes dos en esta línea: la casilla que brilla hace tres en raya.",
      block: "¡Bloquea aquí! Tengo dos O seguidas y ganaría en esta casilla en mi próximo turno.",
      blockOne:
        "Uy, tengo dos formas de ganar y solo puedes tapar una. ¡Tapa esta y cruza los dedos! La próxima vez, vigila las dobles amenazas antes.",
      fork: "¡Haz una doble amenaza! Esta casilla te da dos líneas de dos a la vez. Solo puedo tapar una, así que ganas con la otra.",
      blockFork:
        "¡Para mi doble amenaza! Si me quedo esta casilla tendría dos líneas de dos a la vez y no podrías tapar las dos. Ocúpala tú primero.",
      forceAway: "¡Oblígame a defender! Pon dos seguidos aquí: tendré que taparte en vez de preparar mi doble amenaza.",
      centre: "Coge el centro. Está en cuatro líneas (una fila, una columna y las dos diagonales), más que ninguna otra casilla.",
      corner: "Coge una esquina. Una esquina está en tres líneas, y de las esquinas salen luego las dobles amenazas.",
      threat: "Pon dos seguidos aquí. Me obliga a taparte, así que tú decides por dónde va la partida.",
      safe: "Ahora no hay victoria ni peligro. Esta casilla mantiene la partida segura: haga lo que haga, no te puedo ganar.",
    },
  },
  pt: {
    youPlay: "Você joga com",
    teach: {
      win: "Ganhe agora! Você já tem dois nesta linha: o quadrado brilhando faz três em linha.",
      block: "Bloqueie aqui! Tenho dois O seguidos e venceria neste quadrado na próxima jogada.",
      blockOne:
        "Ih, tenho dois jeitos de ganhar e você só pode bloquear um. Bloqueie este e torça! Da próxima vez, fique de olho nas ameaças duplas mais cedo.",
      fork: "Faça uma ameaça dupla! Este quadrado te dá duas linhas de dois de uma vez. Só consigo bloquear uma, então você ganha com a outra.",
      blockFork:
        "Pare minha ameaça dupla! Se eu pegar este quadrado, terei duas linhas de dois de uma vez e você não conseguirá bloquear as duas. Pegue-o antes.",
      forceAway: "Me faça defender! Coloque dois seguidos aqui: vou ter que bloquear em vez de armar minha ameaça dupla.",
      centre: "Pegue o centro. Ele fica em quatro linhas (uma linha, uma coluna e as duas diagonais), mais do que qualquer outro quadrado.",
      corner: "Pegue um canto. Um canto fica em três linhas, e é dos cantos que saem as ameaças duplas depois.",
      threat: "Faça dois seguidos aqui. Isso me obriga a bloquear, então é você quem decide o rumo do jogo.",
      safe: "Agora não há vitória nem perigo. Este quadrado deixa o jogo seguro: nada que eu faça em seguida pode te vencer.",
    },
  },
  tr: {
    youPlay: "Senin işaretin",
    teach: {
      win: "Hemen kazan! Bu çizgide zaten iki taşın var, parlayan kare üçünü yan yana getirir.",
      block: "Burayı kapat! İki O'm yan yana ve bir sonraki hamlede bu karede kazanırım.",
      blockOne:
        "Eyvah, kazanmak için iki yolum var ve sen sadece birini kapatabilirsin. Bunu kapat ve şansını dene! Bir dahaki sefere çifte tehditleri daha erken fark et.",
      fork: "Çifte tehdit kur! Bu kare sana aynı anda iki tane ikili çizgi verir. Ben sadece birini kapatabilirim, sen diğeriyle kazanırsın.",
      blockFork:
        "Çifte tehdidimi durdur! Bu kareyi alırsam aynı anda iki ikili çizgim olur ve ikisini birden kapatamazsın. Önce sen al.",
      forceAway: "Beni savunmaya zorla! Buraya ikinci taşını koy, ben de çifte tehdit kurmak yerine seni kapatmak zorunda kalırım.",
      centre: "Ortayı al. Orta kare dört çizginin üzerinde (bir satır, bir sütun ve iki çapraz), diğer karelerden fazla.",
      corner: "Bir köşe al. Köşe üç çizginin üzerindedir ve çifte tehditler genelde köşelerden çıkar.",
      threat: "Buraya ikinci taşını koy. Beni kapatmaya zorlar, oyunun nereye gideceğine sen karar verirsin.",
      safe: "Şu an ne kazanç ne tehlike var. Bu kare oyunu güvende tutar: sonra ne yaparsam yapayım seni yenemem.",
    },
  },
  fr: {
    youPlay: "Vous jouez",
    teach: {
      win: "Gagnez tout de suite ! Vous avez déjà deux symboles sur cette ligne : la case qui brille en fait trois.",
      block: "Bloquez ici ! J'ai deux O alignés et je gagnerais sur cette case au prochain tour.",
      blockOne:
        "Aïe, j'ai deux façons de gagner et vous ne pouvez en bloquer qu'une. Bloquez celle-ci en croisant les doigts ! La prochaine fois, repérez les doubles menaces plus tôt.",
      fork: "Faites une double menace ! Cette case vous donne deux lignes de deux d'un coup. Je ne peux en bloquer qu'une, vous gagnez avec l'autre.",
      blockFork:
        "Empêchez ma double menace ! Si je prenais cette case, j'aurais deux lignes de deux d'un coup et vous ne pourriez pas bloquer les deux. Prenez-la d'abord.",
      forceAway: "Forcez-moi à défendre ! Alignez-en deux ici : je devrai vous bloquer au lieu de préparer ma double menace.",
      centre: "Prenez le centre. Il est sur quatre lignes (une rangée, une colonne et les deux diagonales), plus que toute autre case.",
      corner: "Prenez un coin. Un coin est sur trois lignes, et c'est des coins que naissent plus tard les doubles menaces.",
      threat: "Alignez-en deux ici. Ça m'oblige à bloquer, c'est donc vous qui menez la partie.",
      safe: "Pas de victoire ni de danger pour l'instant. Cette case garde la partie sûre : quoi que je fasse ensuite, je ne peux pas vous battre.",
    },
  },
  de: {
    youPlay: "Du spielst",
    teach: {
      win: "Jetzt gewinnen! Du hast schon zwei in dieser Linie, das leuchtende Feld macht drei in einer Reihe.",
      block: "Blockier hier! Ich habe zwei O in einer Reihe und würde nächsten Zug auf diesem Feld gewinnen.",
      blockOne:
        "Oje, ich habe zwei Wege zum Sieg und du kannst nur einen blockieren. Blockier diesen und drück die Daumen! Achte nächstes Mal früher auf Zwickmühlen.",
      fork: "Bau eine Zwickmühle! Dieses Feld gibt dir auf einmal zwei Linien mit je zwei. Ich kann nur eine blockieren, mit der anderen gewinnst du.",
      blockFork:
        "Verhindere meine Zwickmühle! Bekäme ich dieses Feld, hätte ich zwei Linien mit je zwei und du könntest nicht beide blockieren. Nimm es zuerst.",
      forceAway: "Zwing mich zur Abwehr! Setz hier zwei in eine Reihe, dann muss ich blockieren, statt meine Zwickmühle zu bauen.",
      centre: "Nimm die Mitte. Sie liegt auf vier Linien (eine Reihe, eine Spalte und beide Diagonalen), mehr als jedes andere Feld.",
      corner: "Nimm eine Ecke. Eine Ecke liegt auf drei Linien, und aus Ecken entstehen später die Zwickmühlen.",
      threat: "Setz hier zwei in eine Reihe. Dann muss ich blockieren, und du bestimmst, wohin das Spiel geht.",
      safe: "Gerade gibt es weder Sieg noch Gefahr. Dieses Feld hält das Spiel sicher: Egal was ich als Nächstes tue, ich kann dich nicht schlagen.",
    },
  },
  it: {
    youPlay: "Giochi tu",
    teach: {
      win: "Vinci subito! Hai già due simboli su questa linea, quindi la casella che brilla fa tris.",
      block: "Blocca qui! Ho due O in fila e al prossimo turno vincerei con questa casella.",
      blockOne:
        "Ops, ho due modi per vincere e tu ne puoi bloccare solo uno. Blocca questo e spera che mi sfugga l’altro! La prossima volta stai attento alle forchette già prima.",
      fork: "Crea una forchetta! Questa casella ti dà due linee da due insieme. Io ne posso bloccare solo una, così vinci con l’altra.",
      blockFork:
        "Ferma la mia forchetta! Se prendessi questa casella avrei due linee da due insieme e tu non potresti bloccarle entrambe. Prendila prima tu.",
      forceAway:
        "Costringimi a difendermi! Metti due in fila qui, così devo bloccare invece di preparare la mia forchetta.",
      centre: "Prendi il centro. Sta su quattro linee (una riga, una colonna e le due diagonali), più di qualsiasi altra casella.",
      corner: "Prendi un angolo. Un angolo sta su tre linee, ed è dagli angoli che nascono le forchette più avanti.",
      threat: "Metti due in fila qui. Mi costringe a bloccare, così sei tu a decidere come va la partita.",
      safe: "Per ora niente vittoria o pericolo. Questa casella mantiene la partita al sicuro: qualunque cosa faccia io dopo, non potrò batterti.",
    },
  },
  pl: {
    youPlay: "Grasz",
    teach: {
      win: "Wygrywaj teraz! Masz już dwa w tej linii, więc podświetlone pole da trzy w rzędzie.",
      block: "Zablokuj tutaj! Mam dwa kółka w rzędzie i w następnym ruchu wygram na tym polu.",
      blockOne:
        "Ojej, mam dwa sposoby na wygraną, a ty zablokujesz tylko jeden. Zablokuj ten i licz, że pudłuję drugim! Następnym razem wypatruj podwójnych zagrożeń wcześniej.",
      fork: "Zrób widły! To pole daje ci naraz dwie linie po dwa. Zablokuję tylko jedną, więc wygrasz drugą.",
      blockFork:
        "Zatrzymaj moje widły! Gdybym zajął to pole, miałbym naraz dwie linie po dwa i nie zablokowałbyś obu. Zajmij je pierwszy.",
      forceAway:
        "Zmuś mnie do obrony! Postaw tu dwa w rzędzie, a będę musiał blokować zamiast budować widły.",
      centre: "Zajmij środek. Leży na czterech liniach (rząd, kolumna i obie przekątne), więcej niż jakiekolwiek inne pole.",
      corner: "Zajmij róg. Róg leży na trzech liniach, a to z rogów później biorą się widły.",
      threat: "Postaw tu dwa w rzędzie. Zmusza mnie to do blokowania, więc to ty decydujesz, jak potoczy się gra.",
      safe: "Teraz nie ma ani wygranej, ani zagrożenia. To pole trzyma grę w bezpiecznych rękach: nic, co zrobię dalej, cię nie pokona.",
    },
  },
  nl: {
    youPlay: "Jij speelt",
    teach: {
      win: "Win nu! Je hebt hier al twee op een rij, dus met het gloeiende vakje maak je er drie van.",
      block: "Blokkeer hier! Ik heb twee O’s op een rij en zou met dit vakje de volgende beurt winnen.",
      blockOne:
        "Oei, ik heb twee manieren om te winnen en jij kunt er maar één blokkeren. Blokkeer deze en hoop dat ik de andere mis! Let de volgende keer eerder op dubbele dreigingen.",
      fork: "Maak een dubbele dreiging! Met dit vakje heb je meteen twee lijnen met twee. Ik kan er maar één blokkeren, dus je wint met de andere.",
      blockFork:
        "Stop mijn dubbele dreiging! Als ik dit vakje kreeg, had ik meteen twee lijnen met twee en kon je niet allebei blokkeren. Pak het eerst.",
      forceAway:
        "Dwing me te verdedigen! Zet hier twee op een rij, zodat ik moet blokkeren in plaats van mijn dubbele dreiging op te zetten.",
      centre: "Pak het midden. Dat vakje ligt op vier lijnen (een rij, een kolom en beide diagonalen), meer dan elk ander vakje.",
      corner: "Pak een hoek. Een hoek ligt op drie lijnen, en later ontstaan dubbele dreigingen vaak vanuit de hoeken.",
      threat: "Maak hier twee op een rij. Ik moet dan blokkeren, dus jij bepaalt waar het spel heen gaat.",
      safe: "Er is nu geen winst of gevaar. Met dit vakje blijft het spel veilig: niets wat ik daarna doe kan je verslaan.",
    },
  },
  sv: {
    youPlay: "Du spelar",
    teach: {
      win: "Vinn nu! Du har redan två i den här raden, så den lysande rutan ger dig tre i rad.",
      block: "Blockera här! Jag har två O i rad och skulle vinna på den här rutan nästa tur.",
      blockOne:
        "Oj då, jag har två sätt att vinna och du kan bara blockera ett. Blockera det här och hoppas att jag missar det andra! Nästa gång: se upp för dubbelhot tidigare.",
      fork: "Skapa ett dubbelhot! Den här rutan ger dig två rader med två på en gång. Jag kan bara blockera en, så du vinner med den andra.",
      blockFork:
        "Stoppa mitt dubbelhot! Om jag fick den här rutan skulle jag ha två rader med två på en gång och du kunde inte blockera båda. Ta den först.",
      forceAway:
        "Tvinga mig att försvara! Sätt två i rad här, så att jag måste blockera i stället för att förbereda mitt dubbelhot.",
      centre: "Ta mitten. Den ligger på fyra rader (en rad, en kolumn och båda diagonalerna), fler än någon annan ruta.",
      corner: "Ta ett hörn. Ett hörn ligger på tre rader, och det är från hörnen dubbelhoten kommer senare.",
      threat: "Sätt två i rad här. Det tvingar mig att blockera, så du bestämmer vart spelet tar vägen.",
      safe: "Ingen vinst eller fara just nu. Den här rutan håller spelet tryggt: inget jag gör härnäst kan slå dig.",
    },
  },
  ja: {
    youPlay: "あなたの手番",
    teach: {
      win: "今すぐ勝てます！この列にはもう2つ並んでいるので、光っているマスで3つそろいます。",
      block: "ここを防ぎましょう！私のOが2つ並んでいて、次の手でこのマスに置かれたら負けてしまいます。",
      blockOne:
        "困りました、私には勝ち筋が2つあり、防げるのは1つだけです。まずはこちらを防いで、もう一方を外してくれるのを祈りましょう！次回は、もっと早めにダブルリーチに気をつけてくださいね。",
      fork: "ダブルリーチを作りましょう！このマスに置くと、2つ並びの列が同時に2本できます。私は1つしか防げないので、もう一方であなたの勝ちです。",
      blockFork:
        "私のダブルリーチを止めましょう！私がこのマスに置くと、2つ並びの列が同時に2本でき、両方は防げません。先にここを取りましょう。",
      forceAway:
        "私に守らせましょう！ここで2つ並べれば、私はダブルリーチを狙う余裕がなく、防ぐしかなくなります。",
      centre: "真ん中を取りましょう。縦・横・斜め2本の合計4本の列に関わる、どのマスよりも強い場所です。",
      corner: "角を取りましょう。角は3本の列に関わり、後でダブルリーチが生まれやすい場所です。",
      threat: "ここで2つ並べましょう。私は防がざるをえなくなり、ゲームの流れをあなたが決められます。",
      safe: "今は勝ちも危険もありません。このマスなら安全で、私が次にどう打ってもあなたは負けません。",
    },
  },
  ko: {
    youPlay: "내 차례",
    teach: {
      win: "지금 이길 수 있어! 이 줄에 벌써 두 개가 있으니까 빛나는 칸에 두면 세 개가 한 줄이야.",
      block: "여기를 막아! 내 O가 두 개 나란히 있어서 다음 차례에 이 칸에 두면 내가 이겨.",
      blockOne:
        "이런, 나는 이길 길이 두 개인데 너는 하나만 막을 수 있어. 이쪽을 막고 내가 다른 쪽을 놓치길 빌어 봐! 다음엔 양수(포크)를 더 일찍 조심해.",
      fork: "양수를 만들어! 이 칸에 두면 두 개짜리 줄이 한꺼번에 두 개 생겨. 나는 하나만 막을 수 있으니까 다른 쪽으로 네가 이겨.",
      blockFork:
        "내 양수를 막아! 내가 이 칸을 가지면 두 개짜리 줄이 한꺼번에 두 개 생겨서 둘 다 못 막아. 먼저 가져가.",
      forceAway:
        "나를 수비하게 만들어! 여기에 두 개를 나란히 두면 나는 양수를 준비하는 대신 막아야 해.",
      centre: "가운데를 가져가. 가운데는 네 줄(가로, 세로, 대각선 두 개)에 걸쳐 있어서 어느 칸보다 많아.",
      corner: "구석을 가져가. 구석은 세 줄에 걸쳐 있고, 나중에 양수가 생기는 곳이야.",
      threat: "여기에 두 개를 나란히 둬. 내가 막을 수밖에 없으니까 게임 흐름을 네가 정할 수 있어.",
      safe: "지금은 이길 수도, 위험할 것도 없어. 이 칸이면 안전해: 내가 다음에 뭘 해도 너를 못 이겨.",
    },
  },
};

/** The chalkboard frame's words (Shoaib approved the canvas "Tic-Tac-Toe: start, game, online and chat", 30 Nov 2026). */
export type TttUi = {
  tag: string;
  tagShort: string;
  finds: string;
  hereDevice: string;
  herePhone: string;
  round: (n: number) => string;
  roundOnline: (n: number) => string;
  roundFriends: (n: number) => string;
  decides: (n: number, a: number, b: number) => string;
  wins: string;
  yourTurnTap: string;
  nameTurn: (n: string) => string;
  youWinRound: string;
  winsRound: (n: string) => string;
  draw: string;
  nextRound: string;
  resign: string;
  undo: string;
  finding: string;
  findingSub: string;
  looking: string;
  found: string;
  startingIn: (n: number) => string;
  foundJoining: string;
  thinking: string;
  p1: string;
  p2: string;
  matchWin: string;
  matchLose: (n: string) => string;
  hint: string;
};

export const tttUi: Record<Locale, TttUi> = {
  en: { tag: "Three in a row wins.\nFirst to 3 rounds takes the match.", tagShort: "Three in a row wins. First to 3 rounds.", finds: "Finds you an opponent", hereDevice: "Friends here · 2 on this device", herePhone: "Friends here · 2 on this phone", round: (n) => `Round ${n} · first to 3`, roundOnline: (n) => `Online · round ${n}`, roundFriends: (n) => `Friends here · round ${n}`, decides: (n, a, b) => `Round ${n} · ${a} – ${b} · next one decides`, wins: "Wins", yourTurnTap: "Your turn — tap a square", nameTurn: (n) => `${n}, your turn`, youWinRound: "You win the round", winsRound: (n) => `${n} wins the round`, draw: "A draw · nobody scores", nextRound: "Next round", resign: "Resign", undo: "Undo", finding: "Finding your opponent", findingSub: "First to 3 rounds wins the match.", looking: "Looking…", found: "Opponent found", startingIn: (n) => `Starting in ${n}`, foundJoining: "Found! Joining…", thinking: "Thinking…", p1: "Player 1", p2: "Player 2", matchWin: "You win the match", matchLose: (n) => `${n} wins the match`, hint: "Try this square." },
  es: { tag: "Tres en raya gana.\nQuien gane 3 rondas se lleva la partida.", tagShort: "Tres en raya gana. Al mejor de 3 rondas.", finds: "Te busca un rival", hereDevice: "Amigos aquí · 2 en este dispositivo", herePhone: "Amigos aquí · 2 en este móvil", round: (n) => `Ronda ${n} · gana quien llegue a 3`, roundOnline: (n) => `En línea · ronda ${n}`, roundFriends: (n) => `Amigos aquí · ronda ${n}`, decides: (n, a, b) => `Ronda ${n} · ${a} – ${b} · la siguiente decide`, wins: "Victorias", yourTurnTap: "Tu turno: toca una casilla", nameTurn: (n) => `${n}, te toca`, youWinRound: "Ganas la ronda", winsRound: (n) => `${n} gana la ronda`, draw: "Empate · nadie suma", nextRound: "Siguiente ronda", resign: "Rendirse", undo: "Deshacer", finding: "Buscando rival", findingSub: "Quien gane 3 rondas se lleva la partida.", looking: "Buscando…", found: "Rival encontrado", startingIn: (n) => `Empieza en ${n}`, foundJoining: "¡Encontrado! Entrando…", thinking: "Pensando…", p1: "Jugador 1", p2: "Jugador 2", matchWin: "Ganas la partida", matchLose: (n) => `${n} gana la partida`, hint: "Prueba esta casilla." },
  pt: { tag: "Três em linha vence.\nQuem ganhar 3 rodadas leva a partida.", tagShort: "Três em linha vence. Melhor de 3 rodadas.", finds: "Encontra um adversário", hereDevice: "Amigos aqui · 2 neste aparelho", herePhone: "Amigos aqui · 2 neste celular", round: (n) => `Rodada ${n} · quem chegar a 3`, roundOnline: (n) => `Online · rodada ${n}`, roundFriends: (n) => `Amigos aqui · rodada ${n}`, decides: (n, a, b) => `Rodada ${n} · ${a} – ${b} · a próxima decide`, wins: "Vitórias", yourTurnTap: "Sua vez: toque numa casa", nameTurn: (n) => `${n}, sua vez`, youWinRound: "Você venceu a rodada", winsRound: (n) => `${n} venceu a rodada`, draw: "Empate · ninguém pontua", nextRound: "Próxima rodada", resign: "Desistir", undo: "Desfazer", finding: "Procurando adversário", findingSub: "Quem ganhar 3 rodadas leva a partida.", looking: "Procurando…", found: "Adversário encontrado", startingIn: (n) => `Começa em ${n}`, foundJoining: "Encontrado! Entrando…", thinking: "Pensando…", p1: "Jogador 1", p2: "Jogador 2", matchWin: "Você venceu a partida", matchLose: (n) => `${n} venceu a partida`, hint: "Tente esta casa." },
  tr: { tag: "Üçünü yan yana dizen kazanır.\n3 eli ilk alan maçı kazanır.", tagShort: "Üçü yan yana kazanır. 3 eli ilk alan kazanır.", finds: "Sana bir rakip bulur", hereDevice: "Burada arkadaşlar · bu cihazda 2 kişi", herePhone: "Burada arkadaşlar · bu telefonda 2 kişi", round: (n) => `${n}. el · 3 eli alan kazanır`, roundOnline: (n) => `Çevrim içi · ${n}. el`, roundFriends: (n) => `Burada arkadaşlar · ${n}. el`, decides: (n, a, b) => `${n}. el · ${a} – ${b} · sonraki el belirler`, wins: "Galibiyet", yourTurnTap: "Sıra sende: bir kareye dokun", nameTurn: (n) => `${n}, sıra sende`, youWinRound: "Eli kazandın", winsRound: (n) => `${n} eli kazandı`, draw: "Berabere · kimse puan almadı", nextRound: "Sonraki el", resign: "Pes et", undo: "Geri al", finding: "Rakip aranıyor", findingSub: "3 eli ilk alan maçı kazanır.", looking: "Aranıyor…", found: "Rakip bulundu", startingIn: (n) => `${n} saniyede başlıyor`, foundJoining: "Bulundu! Katılıyor…", thinking: "Düşünüyor…", p1: "1. oyuncu", p2: "2. oyuncu", matchWin: "Maçı kazandın", matchLose: (n) => `${n} maçı kazandı`, hint: "Bu kareyi dene." },
  fr: { tag: "Trois alignés gagnent.\nLe premier à 3 manches gagne la partie.", tagShort: "Trois alignés gagnent. Premier à 3 manches.", finds: "Te trouve un adversaire", hereDevice: "Entre amis · à 2 sur cet appareil", herePhone: "Entre amis · à 2 sur ce téléphone", round: (n) => `Manche ${n} · premier à 3`, roundOnline: (n) => `En ligne · manche ${n}`, roundFriends: (n) => `Entre amis · manche ${n}`, decides: (n, a, b) => `Manche ${n} · ${a} – ${b} · la suivante décide`, wins: "Victoires", yourTurnTap: "À toi : touche une case", nameTurn: (n) => `${n}, à toi`, youWinRound: "Tu gagnes la manche", winsRound: (n) => `${n} gagne la manche`, draw: "Égalité · personne ne marque", nextRound: "Manche suivante", resign: "Abandonner", undo: "Annuler", finding: "Recherche d'un adversaire", findingSub: "Le premier à 3 manches gagne la partie.", looking: "Recherche…", found: "Adversaire trouvé", startingIn: (n) => `Début dans ${n}`, foundJoining: "Trouvé ! Connexion…", thinking: "Réfléchit…", p1: "Joueur 1", p2: "Joueur 2", matchWin: "Tu gagnes la partie", matchLose: (n) => `${n} gagne la partie`, hint: "Essaie cette case." },
  de: { tag: "Drei in einer Reihe gewinnen.\nWer zuerst 3 Runden holt, gewinnt das Match.", tagShort: "Drei in einer Reihe gewinnen. Zuerst 3 Runden.", finds: "Findet dir einen Gegner", hereDevice: "Freunde hier · zu zweit an diesem Gerät", herePhone: "Freunde hier · zu zweit an diesem Handy", round: (n) => `Runde ${n} · wer zuerst 3 hat`, roundOnline: (n) => `Online · Runde ${n}`, roundFriends: (n) => `Freunde hier · Runde ${n}`, decides: (n, a, b) => `Runde ${n} · ${a} – ${b} · die nächste entscheidet`, wins: "Siege", yourTurnTap: "Du bist dran: tippe auf ein Feld", nameTurn: (n) => `${n}, du bist dran`, youWinRound: "Du gewinnst die Runde", winsRound: (n) => `${n} gewinnt die Runde`, draw: "Unentschieden · kein Punkt", nextRound: "Nächste Runde", resign: "Aufgeben", undo: "Zurück", finding: "Gegner wird gesucht", findingSub: "Wer zuerst 3 Runden holt, gewinnt das Match.", looking: "Suche…", found: "Gegner gefunden", startingIn: (n) => `Start in ${n}`, foundJoining: "Gefunden! Tritt bei…", thinking: "Überlegt…", p1: "Spieler 1", p2: "Spieler 2", matchWin: "Du gewinnst das Match", matchLose: (n) => `${n} gewinnt das Match`, hint: "Versuch dieses Feld." },
  it: { tag: "Tre in fila vince.\nChi vince 3 round si prende la partita.", tagShort: "Tre in fila vince. Al meglio dei 3 round.", finds: "Ti trova un avversario", hereDevice: "Amici qui · in 2 su questo dispositivo", herePhone: "Amici qui · in 2 su questo telefono", round: (n) => `Round ${n} · vince chi arriva a 3`, roundOnline: (n) => `Online · round ${n}`, roundFriends: (n) => `Amici qui · round ${n}`, decides: (n, a, b) => `Round ${n} · ${a} – ${b} · il prossimo decide`, wins: "Vittorie", yourTurnTap: "Tocca a te: tocca una casella", nameTurn: (n) => `${n}, tocca a te`, youWinRound: "Vinci il round", winsRound: (n) => `${n} vince il round`, draw: "Pareggio · nessuno segna", nextRound: "Prossimo round", resign: "Abbandona", undo: "Annulla", finding: "Cerco un avversario", findingSub: "Chi vince 3 round si prende la partita.", looking: "Cerco…", found: "Avversario trovato", startingIn: (n) => `Si parte tra ${n}`, foundJoining: "Trovato! Entra…", thinking: "Ci pensa…", p1: "Giocatore 1", p2: "Giocatore 2", matchWin: "Vinci la partita", matchLose: (n) => `${n} vince la partita`, hint: "Prova questa casella." },
  pl: { tag: "Trzy w rzędzie wygrywają.\nKto pierwszy wygra 3 rundy, wygrywa mecz.", tagShort: "Trzy w rzędzie wygrywają. Do 3 wygranych rund.", finds: "Znajdzie ci przeciwnika", hereDevice: "Znajomi tutaj · we dwoje na tym urządzeniu", herePhone: "Znajomi tutaj · we dwoje na tym telefonie", round: (n) => `Runda ${n} · do 3 wygranych`, roundOnline: (n) => `Online · runda ${n}`, roundFriends: (n) => `Znajomi tutaj · runda ${n}`, decides: (n, a, b) => `Runda ${n} · ${a} – ${b} · następna rozstrzyga`, wins: "Wygrane", yourTurnTap: "Twój ruch: dotknij pola", nameTurn: (n) => `${n}, twój ruch`, youWinRound: "Wygrywasz rundę", winsRound: (n) => `${n} wygrywa rundę`, draw: "Remis · nikt nie zdobywa punktu", nextRound: "Następna runda", resign: "Poddaj się", undo: "Cofnij", finding: "Szukamy przeciwnika", findingSub: "Kto pierwszy wygra 3 rundy, wygrywa mecz.", looking: "Szukam…", found: "Przeciwnik znaleziony", startingIn: (n) => `Start za ${n}`, foundJoining: "Znaleziony! Dołącza…", thinking: "Myśli…", p1: "Gracz 1", p2: "Gracz 2", matchWin: "Wygrywasz mecz", matchLose: (n) => `${n} wygrywa mecz`, hint: "Spróbuj tego pola." },
  nl: { tag: "Drie op een rij wint.\nWie het eerst 3 rondes wint, wint de partij.", tagShort: "Drie op een rij wint. Eerst tot 3 rondes.", finds: "Zoekt een tegenstander voor je", hereDevice: "Vrienden hier · met z'n tweeën op dit apparaat", herePhone: "Vrienden hier · met z'n tweeën op deze telefoon", round: (n) => `Ronde ${n} · eerst tot 3`, roundOnline: (n) => `Online · ronde ${n}`, roundFriends: (n) => `Vrienden hier · ronde ${n}`, decides: (n, a, b) => `Ronde ${n} · ${a} – ${b} · de volgende beslist`, wins: "Gewonnen", yourTurnTap: "Jouw beurt: tik op een vak", nameTurn: (n) => `${n}, jouw beurt`, youWinRound: "Jij wint de ronde", winsRound: (n) => `${n} wint de ronde`, draw: "Gelijk · niemand scoort", nextRound: "Volgende ronde", resign: "Opgeven", undo: "Ongedaan maken", finding: "Tegenstander zoeken", findingSub: "Wie het eerst 3 rondes wint, wint de partij.", looking: "Zoeken…", found: "Tegenstander gevonden", startingIn: (n) => `Begint over ${n}`, foundJoining: "Gevonden! Komt erbij…", thinking: "Denkt na…", p1: "Speler 1", p2: "Speler 2", matchWin: "Jij wint de partij", matchLose: (n) => `${n} wint de partij`, hint: "Probeer dit vak." },
  sv: { tag: "Tre i rad vinner.\nFörst till 3 ronder vinner matchen.", tagShort: "Tre i rad vinner. Först till 3 ronder.", finds: "Hittar en motståndare åt dig", hereDevice: "Vänner här · två på den här enheten", herePhone: "Vänner här · två på den här mobilen", round: (n) => `Rond ${n} · först till 3`, roundOnline: (n) => `Online · rond ${n}`, roundFriends: (n) => `Vänner här · rond ${n}`, decides: (n, a, b) => `Rond ${n} · ${a} – ${b} · nästa avgör`, wins: "Vinster", yourTurnTap: "Din tur: tryck på en ruta", nameTurn: (n) => `${n}, din tur`, youWinRound: "Du vinner ronden", winsRound: (n) => `${n} vinner ronden`, draw: "Oavgjort · ingen poäng", nextRound: "Nästa rond", resign: "Ge upp", undo: "Ångra", finding: "Letar efter motståndare", findingSub: "Först till 3 ronder vinner matchen.", looking: "Letar…", found: "Motståndare hittad", startingIn: (n) => `Börjar om ${n}`, foundJoining: "Hittad! Ansluter…", thinking: "Tänker…", p1: "Spelare 1", p2: "Spelare 2", matchWin: "Du vinner matchen", matchLose: (n) => `${n} vinner matchen`, hint: "Testa den här rutan." },
  ja: { tag: "3つ並べたら勝ち。\n先に3ラウンド取った方がマッチの勝ち。", tagShort: "3つ並べたら勝ち。先に3ラウンド。", finds: "対戦相手を見つけます", hereDevice: "ここで友だちと · この端末で2人", herePhone: "ここで友だちと · このスマホで2人", round: (n) => `ラウンド${n} · 先に3勝`, roundOnline: (n) => `オンライン · ラウンド${n}`, roundFriends: (n) => `ここで友だちと · ラウンド${n}`, decides: (n, a, b) => `ラウンド${n} · ${a} – ${b} · 次で決まる`, wins: "勝ち", yourTurnTap: "あなたの番: マスをタップ", nameTurn: (n) => `${n}さんの番です`, youWinRound: "このラウンドはあなたの勝ち", winsRound: (n) => `${n}さんがラウンドを取りました`, draw: "引き分け · 得点なし", nextRound: "次のラウンド", resign: "投了", undo: "戻す", finding: "対戦相手をさがしています", findingSub: "先に3ラウンド取った方がマッチの勝ち。", looking: "さがしています…", found: "相手が見つかりました", startingIn: (n) => `あと${n}秒で開始`, foundJoining: "見つかりました! 参加中…", thinking: "考え中…", p1: "プレイヤー1", p2: "プレイヤー2", matchWin: "マッチはあなたの勝ち", matchLose: (n) => `マッチは${n}さんの勝ち`, hint: "このマスを試そう。" },
  ko: { tag: "세 개를 나란히 놓으면 이겨요.\n먼저 3라운드를 이기면 매치 승리.", tagShort: "세 개를 나란히. 먼저 3라운드.", finds: "상대를 찾아 줘요", hereDevice: "여기서 친구와 · 이 기기로 2명", herePhone: "여기서 친구와 · 이 휴대폰으로 2명", round: (n) => `${n}라운드 · 먼저 3승`, roundOnline: (n) => `온라인 · ${n}라운드`, roundFriends: (n) => `여기서 친구와 · ${n}라운드`, decides: (n, a, b) => `${n}라운드 · ${a} – ${b} · 다음 판이 결정`, wins: "승리", yourTurnTap: "내 차례: 칸을 누르세요", nameTurn: (n) => `${n}, 차례예요`, youWinRound: "이번 라운드 승리", winsRound: (n) => `${n} 님이 라운드 승리`, draw: "무승부 · 점수 없음", nextRound: "다음 라운드", resign: "기권", undo: "되돌리기", finding: "상대를 찾는 중", findingSub: "먼저 3라운드를 이기면 매치 승리.", looking: "찾는 중…", found: "상대를 찾았어요", startingIn: (n) => `${n}초 후 시작`, foundJoining: "찾았어요! 들어오는 중…", thinking: "생각 중…", p1: "플레이어 1", p2: "플레이어 2", matchWin: "매치 승리", matchLose: (n) => `${n} 님이 매치 승리`, hint: "이 칸을 해 보세요." },
};
