import type { Locale } from "@/lib/i18n";

export type IsoStrings = {
  help: string;
  you: string;
  p1: string;
  p2: string;
  /** The two steps of a turn, shown under the board ("1 Move → 2 Block"). */
  step1: string;
  step2: string;
  /** What to do now, above the board. */
  doMove: string;
  doBlock: string;
  /** Under a player's name: how many open squares their piece can step to now. */
  reach: (n: number) => string;
  setsLabel: string;
  sets: (n: number) => string;
  youSet: string;
  setWin: (name: string) => string;
  youBoxed: string;
  boxed: (name: string) => string;
  score: string;
  turns: string;
  time: string;
  teach: (mine: number, theirs: number) => string;
  teachWin: string;
  teachBlock: (m: number, t: number) => string;
  nextSet: string;
  blocked: string;
};

const plOut = (n: number) => (n === 1 ? "wyjście" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "wyjścia" : "wyjść");

export const isoStrings: Record<Locale, IsoStrings> = {
  en: {
    help: "Move your piece one square in any direction, then block any empty square for good. Whoever can't move on their turn loses.",
    you: "You", p1: "Player 1", p2: "Player 2",
    step1: "Move", step2: "Block",
    doMove: "Move your piece one square", doBlock: "Now block an empty square",
    reach: (n) => (n === 1 ? "1 way out" : `${n} ways out`),
    setsLabel: "Match", sets: (n) => (n === 1 ? "1 set" : `Best of ${n}`),
    youSet: "You take the set", setWin: (x) => `${x} takes the set`,
    youBoxed: "You're boxed in", boxed: (x) => `${x} is boxed in`,
    score: "Sets", turns: "Turns", time: "Time",
    teach: (m, t) => `Step to the dashed ring and block the marked square: you keep ${m} ways out, they're left with ${t}.`,
    teachWin: "Step to the dashed ring and block the marked square: they can't move at all.",
    teachBlock: (m, t) => `Block the marked square: you keep ${m} ways out, they're left with ${t}.`,
    nextSet: "Next set", blocked: "blocked",
  },
  es: {
    help: "Mueve tu ficha una casilla en cualquier dirección y luego bloquea una casilla vacía para siempre. Quien no pueda moverse en su turno pierde.",
    you: "Tú", p1: "Jugador 1", p2: "Jugador 2",
    step1: "Mueve", step2: "Bloquea",
    doMove: "Mueve tu ficha una casilla", doBlock: "Ahora bloquea una casilla vacía",
    reach: (n) => (n === 1 ? "1 salida" : `${n} salidas`),
    setsLabel: "Partida", sets: (n) => (n === 1 ? "1 set" : `Al mejor de ${n}`),
    youSet: "Ganas el set", setWin: (x) => `${x} gana el set`,
    youBoxed: "Estás encerrado", boxed: (x) => `${x} está encerrado`,
    score: "Sets", turns: "Turnos", time: "Tiempo",
    teach: (m, t) => `Ve al anillo de trazos y bloquea la casilla marcada: te quedan ${m} salidas y a tu rival ${t}.`,
    teachWin: "Ve al anillo de trazos y bloquea la casilla marcada: tu rival ya no podrá moverse.",
    teachBlock: (m, t) => `Bloquea la casilla marcada: te quedan ${m} salidas y a tu rival ${t}.`,
    nextSet: "Siguiente set", blocked: "bloqueada",
  },
  pt: {
    help: "Mova sua peça uma casa em qualquer direção e depois bloqueie uma casa vazia para sempre. Quem não puder se mover na sua vez perde.",
    you: "Você", p1: "Jogador 1", p2: "Jogador 2",
    step1: "Mova", step2: "Bloqueie",
    doMove: "Mova sua peça uma casa", doBlock: "Agora bloqueie uma casa vazia",
    reach: (n) => (n === 1 ? "1 saída" : `${n} saídas`),
    setsLabel: "Partida", sets: (n) => (n === 1 ? "1 set" : `Melhor de ${n}`),
    youSet: "Você vence o set", setWin: (x) => `${x} vence o set`,
    youBoxed: "Você ficou cercado", boxed: (x) => `${x} ficou cercado`,
    score: "Sets", turns: "Turnos", time: "Tempo",
    teach: (m, t) => `Vá até o anel tracejado e bloqueie a casa marcada: você fica com ${m} saídas e o rival com ${t}.`,
    teachWin: "Vá até o anel tracejado e bloqueie a casa marcada: o rival não poderá mais se mover.",
    teachBlock: (m, t) => `Bloqueie a casa marcada: você fica com ${m} saídas e o rival com ${t}.`,
    nextSet: "Próximo set", blocked: "bloqueada",
  },
  tr: {
    help: "Taşını herhangi bir yöne bir kare oynat, sonra boş bir kareyi oyunun sonuna kadar kapat. Sırası geldiğinde hareket edemeyen kaybeder.",
    you: "Sen", p1: "1. oyuncu", p2: "2. oyuncu",
    step1: "Oynat", step2: "Kapat",
    doMove: "Taşını bir kare oynat", doBlock: "Şimdi boş bir kareyi kapat",
    reach: (n) => `${n} çıkış`,
    setsLabel: "Maç", sets: (n) => (n === 1 ? "Tek set" : `${n} set üzerinden`),
    youSet: "Seti sen aldın", setWin: (x) => `Seti ${x} aldı`,
    youBoxed: "Abluka altındasın", boxed: (x) => `${x} abluka altında`,
    score: "Setler", turns: "Hamle", time: "Süre",
    teach: (m, t) => `Kesikli halkaya git ve işaretli kareyi kapat: senin ${m} çıkışın kalır, rakibinin ${t}.`,
    teachWin: "Kesikli halkaya git ve işaretli kareyi kapat: rakibin artık hiç hareket edemez.",
    teachBlock: (m, t) => `İşaretli kareyi kapat: sana ${m} çıkış kalır, rakibine ${t}.`,
    nextSet: "Sonraki set", blocked: "kapalı",
  },
  fr: {
    help: "Déplace ton pion d'une case dans n'importe quelle direction, puis bloque une case vide pour toute la partie. Celui qui ne peut plus bouger à son tour perd.",
    you: "Toi", p1: "Joueur 1", p2: "Joueur 2",
    step1: "Déplace", step2: "Bloque",
    doMove: "Déplace ton pion d'une case", doBlock: "Bloque maintenant une case vide",
    reach: (n) => (n === 1 ? "1 sortie" : `${n} sorties`),
    setsLabel: "Match", sets: (n) => (n === 1 ? "1 manche" : `Meilleur des ${n}`),
    youSet: "Tu remportes la manche", setWin: (x) => `${x} remporte la manche`,
    youBoxed: "Tu es encerclé", boxed: (x) => `${x} est encerclé`,
    score: "Manches", turns: "Tours", time: "Temps",
    teach: (m, t) => `Va sur l'anneau en pointillés et bloque la case marquée : tu gardes ${m} sorties, il en reste ${t} à ton adversaire.`,
    teachWin: "Va sur l'anneau en pointillés et bloque la case marquée : ton adversaire ne pourra plus bouger.",
    teachBlock: (m, t) => `Bloque la case marquée : il te reste ${m} sorties, à ton adversaire ${t}.`,
    nextSet: "Manche suivante", blocked: "bloquée",
  },
  de: {
    help: "Zieh deine Figur ein Feld in eine beliebige Richtung und sperre dann ein leeres Feld für den Rest des Spiels. Wer am Zug nicht mehr ziehen kann, verliert.",
    you: "Du", p1: "Spieler 1", p2: "Spieler 2",
    step1: "Ziehen", step2: "Sperren",
    doMove: "Zieh deine Figur ein Feld", doBlock: "Sperre jetzt ein leeres Feld",
    reach: (n) => (n === 1 ? "1 Ausweg" : `${n} Auswege`),
    setsLabel: "Match", sets: (n) => (n === 1 ? "1 Satz" : `Best of ${n}`),
    youSet: "Du gewinnst den Satz", setWin: (x) => `${x} gewinnt den Satz`,
    youBoxed: "Du bist eingesperrt", boxed: (x) => `${x} ist eingesperrt`,
    score: "Sätze", turns: "Züge", time: "Zeit",
    teach: (m, t) => `Zieh auf den gestrichelten Ring und sperre das markierte Feld: Dir bleiben ${m} Auswege, deinem Gegner ${t}.`,
    teachWin: "Zieh auf den gestrichelten Ring und sperre das markierte Feld: Dein Gegner kann nicht mehr ziehen.",
    teachBlock: (m, t) => `Sperre das markierte Feld: Dir bleiben ${m} Auswege, deinem Gegner ${t}.`,
    nextSet: "Nächster Satz", blocked: "gesperrt",
  },
  pl: {
    help: "Przesuń pionek o jedno pole w dowolnym kierunku, a potem zablokuj puste pole do końca gry. Kto w swojej turze nie może się ruszyć, przegrywa.",
    you: "Ty", p1: "Gracz 1", p2: "Gracz 2",
    step1: "Ruch", step2: "Blokada",
    doMove: "Przesuń pionek o jedno pole", doBlock: "Teraz zablokuj puste pole",
    reach: (n) => `${n} ${plOut(n)}`,
    setsLabel: "Mecz", sets: (n) => (n === 1 ? "1 set" : `Do ${(n + 1) / 2} wygranych`),
    youSet: "Wygrywasz seta", setWin: (x) => `${x} wygrywa seta`,
    youBoxed: "Jesteś zablokowany", boxed: (x) => `${x} jest zablokowany`,
    score: "Sety", turns: "Tury", time: "Czas",
    teach: (m, t) => `Idź na przerywany pierścień i zablokuj zaznaczone pole: twoje wyjścia: ${m}, rywala: ${t}.`,
    teachWin: "Idź na przerywany pierścień i zablokuj zaznaczone pole: rywal nie będzie mógł się ruszyć.",
    teachBlock: (m, t) => `Zablokuj zaznaczone pole: zostaje ci ${m} wyjść, rywalowi ${t}.`,
    nextSet: "Następny set", blocked: "zablokowane",
  },
  it: {
    help: "Muovi la tua pedina di una casella in qualsiasi direzione, poi blocca una casella vuota per il resto della partita. Chi non può muoversi al suo turno perde.",
    you: "Tu", p1: "Giocatore 1", p2: "Giocatore 2",
    step1: "Muovi", step2: "Blocca",
    doMove: "Muovi la pedina di una casella", doBlock: "Ora blocca una casella vuota",
    reach: (n) => (n === 1 ? "1 uscita" : `${n} uscite`),
    setsLabel: "Partita", sets: (n) => (n === 1 ? "1 set" : `Al meglio dei ${n}`),
    youSet: "Vinci il set", setWin: (x) => `${x} vince il set`,
    youBoxed: "Sei bloccato", boxed: (x) => `${x} è bloccato`,
    score: "Set", turns: "Turni", time: "Tempo",
    teach: (m, t) => `Vai sull'anello tratteggiato e blocca la casella segnata: a te restano ${m} uscite, all'avversario ${t}.`,
    teachWin: "Vai sull'anello tratteggiato e blocca la casella segnata: l'avversario non potrà più muoversi.",
    teachBlock: (m, t) => `Blocca la casella segnata: a te restano ${m} uscite, all'avversario ${t}.`,
    nextSet: "Set successivo", blocked: "bloccata",
  },
  nl: {
    help: "Zet je stuk één vakje in een willekeurige richting en blokkeer daarna een leeg vakje voor de rest van het spel. Wie aan de beurt is en niet kan zetten, verliest.",
    you: "Jij", p1: "Speler 1", p2: "Speler 2",
    step1: "Zetten", step2: "Blokkeren",
    doMove: "Zet je stuk één vakje", doBlock: "Blokkeer nu een leeg vakje",
    reach: (n) => (n === 1 ? "1 uitweg" : `${n} uitwegen`),
    setsLabel: "Wedstrijd", sets: (n) => (n === 1 ? "1 set" : `Best of ${n}`),
    youSet: "Jij wint de set", setWin: (x) => `${x} wint de set`,
    youBoxed: "Je zit opgesloten", boxed: (x) => `${x} zit opgesloten`,
    score: "Sets", turns: "Beurten", time: "Tijd",
    teach: (m, t) => `Ga naar de gestippelde ring en blokkeer het gemarkeerde vakje: jij houdt ${m} uitwegen, je tegenstander ${t}.`,
    teachWin: "Ga naar de gestippelde ring en blokkeer het gemarkeerde vakje: je tegenstander kan dan niet meer zetten.",
    teachBlock: (m, t) => `Blokkeer het gemarkeerde vakje: jij houdt ${m} uitwegen, je tegenstander ${t}.`,
    nextSet: "Volgende set", blocked: "geblokkeerd",
  },
  sv: {
    help: "Flytta din pjäs en ruta åt valfritt håll och spärra sedan en tom ruta resten av spelet. Den som inte kan flytta på sin tur förlorar.",
    you: "Du", p1: "Spelare 1", p2: "Spelare 2",
    step1: "Flytta", step2: "Spärra",
    doMove: "Flytta din pjäs en ruta", doBlock: "Spärra nu en tom ruta",
    reach: (n) => (n === 1 ? "1 väg ut" : `${n} vägar ut`),
    setsLabel: "Match", sets: (n) => (n === 1 ? "1 set" : `Bäst av ${n}`),
    youSet: "Du vinner setet", setWin: (x) => `${x} vinner setet`,
    youBoxed: "Du är instängd", boxed: (x) => `${x} är instängd`,
    score: "Set", turns: "Drag", time: "Tid",
    teach: (m, t) => `Gå till den streckade ringen och spärra den markerade rutan: du har ${m} vägar ut kvar, motståndaren ${t}.`,
    teachWin: "Gå till den streckade ringen och spärra den markerade rutan: motståndaren kan inte flytta alls.",
    teachBlock: (m, t) => `Spärra den markerade rutan: du har ${m} vägar ut kvar, motståndaren ${t}.`,
    nextSet: "Nästa set", blocked: "spärrad",
  },
  ja: {
    help: "自分の駒を好きな方向に1マス動かし、そのあと空いているマスを1つふさぎます。自分の番に動けなくなった方の負けです。",
    you: "あなた", p1: "プレイヤー1", p2: "プレイヤー2",
    step1: "動かす", step2: "ふさぐ",
    doMove: "駒を1マス動かしてください", doBlock: "空いているマスを1つふさいでください",
    reach: (n) => `逃げ道 ${n}`,
    setsLabel: "対戦", sets: (n) => (n === 1 ? "1セット" : `${n}セットマッチ`),
    youSet: "あなたがセットを取りました", setWin: (x) => `${x}がセットを取りました`,
    youBoxed: "あなたは動けません", boxed: (x) => `${x}は動けません`,
    score: "セット", turns: "手数", time: "時間",
    teach: (m, t) => `点線の輪へ動かし、印のマスをふさぎましょう。あなたの逃げ道は${m}、相手は${t}になります。`,
    teachWin: "点線の輪へ動かし、印のマスをふさぎましょう。相手はもう動けません。",
    teachBlock: (m, t) => `印のマスをふさぎましょう。逃げ道はあなたが${m}、相手が${t}になります。`,
    nextSet: "次のセット", blocked: "ふさがれたマス",
  },
  ko: {
    help: "내 말을 아무 방향으로 한 칸 움직인 다음, 빈칸 하나를 게임이 끝날 때까지 막아요. 자기 차례에 움직일 수 없는 쪽이 져요.",
    you: "나", p1: "플레이어 1", p2: "플레이어 2",
    step1: "이동", step2: "막기",
    doMove: "말을 한 칸 움직이세요", doBlock: "이제 빈칸 하나를 막으세요",
    reach: (n) => `출구 ${n}개`,
    setsLabel: "경기", sets: (n) => (n === 1 ? "1세트" : `${n}세트 ${(n + 1) / 2}선승`),
    youSet: "세트를 이겼어요", setWin: (x) => `${x} 세트 승리`,
    youBoxed: "더 이상 움직일 수 없어요", boxed: (x) => `${x}, 더 이상 못 움직여요`,
    score: "세트", turns: "턴", time: "시간",
    teach: (m, t) => `점선 고리로 옮기고 표시된 칸을 막아요. 내 출구는 ${m}개, 상대는 ${t}개가 남아요.`,
    teachWin: "점선 고리로 옮기고 표시된 칸을 막아요. 상대는 더 이상 움직일 수 없어요.",
    teachBlock: (m, t) => `표시된 칸을 막아요. 빠져나갈 길이 나는 ${m}개, 상대는 ${t}개 남아요.`,
    nextSet: "다음 세트", blocked: "막힌 칸",
  },
};
