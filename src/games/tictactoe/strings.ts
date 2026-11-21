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
