import type { Locale } from "@/lib/i18n";

/** The words of the "Tile frieze" screens (Shoaib approved the canvas "Isolation: start, game, online and chat", 30 Nov 2026). */
export type IsoUi = {
  lead: string;
  finds: string;
  sameDevice: string;
  looking: string;
  lookingSub: string;
  finding: string;
  waysOut: string;
  yourTurn: string;
  thinking: string;
  waiting: string;
  /** The line under the steps. */
  lineMove: string;
  lineBlock: string;
  moving: (n: string) => string;
  blocking: (n: string) => string;
  final: string;
  youWin: string;
  wins: (n: string) => string;
  /** Under the result: who had no way out, and the sets. */
  noWayOut: (n: string, a: number, b: number) => string;
  youNoWayOut: (a: number, b: number) => string;
  youResigned: string;
  resigned: (n: string) => string;
  winner: string;
  trapped: string;
  first: string;
  second: string;
  newOpponent: string;
  playAgain: string;
  undo: string;
  resign: string;
  hint: string;
  cancel: string;
};

export const isoUi: Record<Locale, IsoUi> = {
  en: {
    lead: "Every turn: move one step, then block one tile for good. Leave the other side with nowhere to go.",
    finds: "Play finds you an opponent. No internet? You play Hops.",
    sameDevice: "Same device",
    looking: "Looking…", lookingSub: "One moment", finding: "Finding your opponent…",
    waysOut: "Ways out", yourTurn: "Your turn", thinking: "Thinking", waiting: "Waiting",
    lineMove: "Step to a turquoise ring.", lineBlock: "Now block a tile: tap any empty one.",
    moving: (n) => `${n} is moving.`, blocking: (n) => `${n} is blocking a tile.`,
    final: "Final", youWin: "You win", wins: (n) => `${n} wins`,
    noWayOut: (n, a, b) => `${n} had no way out · ${a} sets to ${b}`, youNoWayOut: (a, b) => `You had no way out · ${a} sets to ${b}`,
    youResigned: "You resigned", resigned: (n) => `${n} resigned`,
    winner: "Winner", trapped: "Trapped", first: "1st", second: "2nd",
    newOpponent: "New opponent", playAgain: "Play again", undo: "Undo", resign: "Resign", hint: "Hops", cancel: "Cancel",
  },
  es: {
    lead: "En cada turno: avanza una casilla y luego bloquea una para siempre. Deja al rival sin salida.",
    finds: "Jugar te busca un rival. ¿Sin internet? Juegas contra Hops.",
    sameDevice: "Mismo dispositivo",
    looking: "Buscando…", lookingSub: "Un momento", finding: "Buscando a tu rival…",
    waysOut: "Salidas", yourTurn: "Tu turno", thinking: "Pensando", waiting: "Esperando",
    lineMove: "Muévete a un anillo turquesa.", lineBlock: "Ahora bloquea una casilla: toca una vacía.",
    moving: (n) => `${n} está moviendo.`, blocking: (n) => `${n} está bloqueando.`,
    final: "Final", youWin: "Has ganado", wins: (n) => `Gana ${n}`,
    noWayOut: (n, a, b) => `${n} se quedó sin salida · ${a} sets a ${b}`, youNoWayOut: (a, b) => `Te quedaste sin salida · ${a} sets a ${b}`,
    youResigned: "Te has rendido", resigned: (n) => `${n} se ha rendido`,
    winner: "Ganador", trapped: "Encerrado", first: "1.º", second: "2.º",
    newOpponent: "Otro rival", playAgain: "Jugar otra vez", undo: "Deshacer", resign: "Rendirse", hint: "Hops", cancel: "Cancelar",
  },
  pt: {
    lead: "A cada vez: ande uma casa e depois bloqueie uma para sempre. Deixe o outro lado sem saída.",
    finds: "Jogar encontra um adversário. Sem internet? Você joga contra o Hops.",
    sameDevice: "Mesmo aparelho",
    looking: "Procurando…", lookingSub: "Um momento", finding: "Procurando seu adversário…",
    waysOut: "Saídas", yourTurn: "Sua vez", thinking: "Pensando", waiting: "Esperando",
    lineMove: "Vá para um anel turquesa.", lineBlock: "Agora bloqueie uma casa: toque numa vazia.",
    moving: (n) => `${n} está andando.`, blocking: (n) => `${n} está bloqueando.`,
    final: "Final", youWin: "Você venceu", wins: (n) => `${n} venceu`,
    noWayOut: (n, a, b) => `${n} ficou sem saída · ${a} sets a ${b}`, youNoWayOut: (a, b) => `Você ficou sem saída · ${a} sets a ${b}`,
    youResigned: "Você desistiu", resigned: (n) => `${n} desistiu`,
    winner: "Vencedor", trapped: "Cercado", first: "1º", second: "2º",
    newOpponent: "Outro adversário", playAgain: "Jogar de novo", undo: "Desfazer", resign: "Desistir", hint: "Hops", cancel: "Cancelar",
  },
  tr: {
    lead: "Her sırada: bir kare ilerle, sonra bir kareyi sonsuza dek kapat. Rakibini çıkışsız bırak.",
    finds: "Oyna sana bir rakip bulur. İnternet yok mu? Hops'la oynarsın.",
    sameDevice: "Aynı cihaz",
    looking: "Aranıyor…", lookingSub: "Bir saniye", finding: "Rakibin aranıyor…",
    waysOut: "Çıkış", yourTurn: "Sıra sende", thinking: "Düşünüyor", waiting: "Bekliyor",
    lineMove: "Turkuaz halkalardan birine geç.", lineBlock: "Şimdi bir kare kapat: boş bir kareye dokun.",
    moving: (n) => `${n} ilerliyor.`, blocking: (n) => `${n} kare kapatıyor.`,
    final: "Sonuç", youWin: "Kazandın", wins: (n) => `${n} kazandı`,
    noWayOut: (n, a, b) => `${n} çıkışsız kaldı · ${a}–${b} set`, youNoWayOut: (a, b) => `Çıkışsız kaldın · ${a}–${b} set`,
    youResigned: "Pes ettin", resigned: (n) => `${n} pes etti`,
    winner: "Kazanan", trapped: "Abluka", first: "1.", second: "2.",
    newOpponent: "Yeni rakip", playAgain: "Tekrar oyna", undo: "Geri al", resign: "Pes et", hint: "Hops", cancel: "Vazgeç",
  },
  fr: {
    lead: "À chaque tour : avance d'une case, puis bloque une case pour de bon. Laisse l'adversaire sans issue.",
    finds: "Jouer te trouve un adversaire. Pas d'internet ? Tu joues contre Hops.",
    sameDevice: "Même appareil",
    looking: "Recherche…", lookingSub: "Un instant", finding: "Recherche d'un adversaire…",
    waysOut: "Issues", yourTurn: "À toi", thinking: "Réfléchit", waiting: "Attend",
    lineMove: "Va sur un anneau turquoise.", lineBlock: "Bloque une case : touche une case vide.",
    moving: (n) => `${n} avance.`, blocking: (n) => `${n} bloque une case.`,
    final: "Résultat", youWin: "Tu as gagné", wins: (n) => `${n} gagne`,
    noWayOut: (n, a, b) => `${n} n'avait plus d'issue · ${a} manches à ${b}`, youNoWayOut: (a, b) => `Tu n'avais plus d'issue · ${a} manches à ${b}`,
    youResigned: "Tu as abandonné", resigned: (n) => `${n} a abandonné`,
    winner: "Gagnant", trapped: "Bloqué", first: "1er", second: "2e",
    newOpponent: "Autre adversaire", playAgain: "Rejouer", undo: "Annuler", resign: "Abandonner", hint: "Hops", cancel: "Annuler",
  },
  de: {
    lead: "In jedem Zug: ein Feld weiterziehen, dann ein Feld für immer sperren. Lass die andere Seite ohne Ausweg.",
    finds: "Spielen sucht dir einen Gegner. Kein Internet? Du spielst gegen Hops.",
    sameDevice: "Ein Gerät",
    looking: "Suche…", lookingSub: "Einen Moment", finding: "Gegner wird gesucht…",
    waysOut: "Auswege", yourTurn: "Du bist dran", thinking: "Denkt nach", waiting: "Wartet",
    lineMove: "Zieh auf einen türkisen Ring.", lineBlock: "Jetzt ein Feld sperren: tipp ein leeres an.",
    moving: (n) => `${n} zieht.`, blocking: (n) => `${n} sperrt ein Feld.`,
    final: "Ergebnis", youWin: "Gewonnen", wins: (n) => `${n} gewinnt`,
    noWayOut: (n, a, b) => `${n} hatte keinen Ausweg · ${a}:${b} Sätze`, youNoWayOut: (a, b) => `Du hattest keinen Ausweg · ${a}:${b} Sätze`,
    youResigned: "Du hast aufgegeben", resigned: (n) => `${n} hat aufgegeben`,
    winner: "Sieger", trapped: "Eingesperrt", first: "1.", second: "2.",
    newOpponent: "Neuer Gegner", playAgain: "Nochmal", undo: "Zurück", resign: "Aufgeben", hint: "Hops", cancel: "Abbrechen",
  },
  pl: {
    lead: "W każdym ruchu: przesuń się o pole, potem zablokuj jedno pole na stałe. Zostaw rywala bez wyjścia.",
    finds: "Graj znajdzie ci rywala. Bez internetu? Grasz z Hopsem.",
    sameDevice: "Jedno urządzenie",
    looking: "Szukam…", lookingSub: "Chwila", finding: "Szukam rywala…",
    waysOut: "Wyjścia", yourTurn: "Twój ruch", thinking: "Myśli", waiting: "Czeka",
    lineMove: "Przejdź na turkusowy pierścień.", lineBlock: "Teraz zablokuj pole: dotknij pustego.",
    moving: (n) => `${n} wykonuje ruch.`, blocking: (n) => `${n} blokuje pole.`,
    final: "Wynik", youWin: "Wygrywasz", wins: (n) => `Wygrywa ${n}`,
    noWayOut: (n, a, b) => `${n} nie ma wyjścia · sety ${a}:${b}`, youNoWayOut: (a, b) => `Nie masz wyjścia · sety ${a}:${b}`,
    youResigned: "Poddajesz się", resigned: (n) => `${n} się poddaje`,
    winner: "Zwycięzca", trapped: "Zamknięty", first: "1.", second: "2.",
    newOpponent: "Nowy rywal", playAgain: "Zagraj znowu", undo: "Cofnij", resign: "Poddaj się", hint: "Hops", cancel: "Anuluj",
  },
  it: {
    lead: "A ogni turno: avanza di una casella, poi blocca una casella per sempre. Lascia l'avversario senza via d'uscita.",
    finds: "Gioca ti trova un avversario. Niente internet? Giochi contro Hops.",
    sameDevice: "Stesso dispositivo",
    looking: "Cerco…", lookingSub: "Un momento", finding: "Cerco il tuo avversario…",
    waysOut: "Uscite", yourTurn: "Tocca a te", thinking: "Ci pensa", waiting: "In attesa",
    lineMove: "Spostati su un anello turchese.", lineBlock: "Ora blocca una casella: tocca una vuota.",
    moving: (n) => `${n} si sta muovendo.`, blocking: (n) => `${n} sta bloccando.`,
    final: "Finale", youWin: "Hai vinto", wins: (n) => `Vince ${n}`,
    noWayOut: (n, a, b) => `${n} è rimasto senza uscite · set ${a} a ${b}`, youNoWayOut: (a, b) => `Sei rimasto senza uscite · set ${a} a ${b}`,
    youResigned: "Ti sei arreso", resigned: (n) => `${n} si è arreso`,
    winner: "Vincitore", trapped: "Bloccato", first: "1º", second: "2º",
    newOpponent: "Nuovo avversario", playAgain: "Gioca ancora", undo: "Annulla", resign: "Arrenditi", hint: "Hops", cancel: "Annulla",
  },
  nl: {
    lead: "Elke beurt: zet één stap en blokkeer dan één vakje voorgoed. Laat de ander geen uitweg.",
    finds: "Spelen zoekt een tegenstander. Geen internet? Je speelt tegen Hops.",
    sameDevice: "Zelfde apparaat",
    looking: "Zoeken…", lookingSub: "Even geduld", finding: "Tegenstander zoeken…",
    waysOut: "Uitwegen", yourTurn: "Jij bent", thinking: "Denkt na", waiting: "Wacht",
    lineMove: "Stap naar een turquoise ring.", lineBlock: "Blokkeer nu een vakje: tik een leeg vakje aan.",
    moving: (n) => `${n} zet een stap.`, blocking: (n) => `${n} blokkeert een vakje.`,
    final: "Uitslag", youWin: "Gewonnen", wins: (n) => `${n} wint`,
    noWayOut: (n, a, b) => `${n} had geen uitweg · ${a}–${b} in sets`, youNoWayOut: (a, b) => `Je had geen uitweg · ${a}–${b} in sets`,
    youResigned: "Je hebt opgegeven", resigned: (n) => `${n} heeft opgegeven`,
    winner: "Winnaar", trapped: "Ingesloten", first: "1e", second: "2e",
    newOpponent: "Andere tegenstander", playAgain: "Nog eens", undo: "Terug", resign: "Opgeven", hint: "Hops", cancel: "Annuleren",
  },
  sv: {
    lead: "Varje tur: ta ett steg och spärra sedan en ruta för gott. Lämna motståndaren utan väg ut.",
    finds: "Spela hittar en motståndare. Inget internet? Du spelar mot Hops.",
    sameDevice: "Samma enhet",
    looking: "Letar…", lookingSub: "Ett ögonblick", finding: "Letar efter en motståndare…",
    waysOut: "Vägar ut", yourTurn: "Din tur", thinking: "Tänker", waiting: "Väntar",
    lineMove: "Gå till en turkos ring.", lineBlock: "Spärra nu en ruta: tryck på en tom.",
    moving: (n) => `${n} flyttar.`, blocking: (n) => `${n} spärrar en ruta.`,
    final: "Resultat", youWin: "Du vann", wins: (n) => `${n} vann`,
    noWayOut: (n, a, b) => `${n} hade ingen väg ut · set ${a}–${b}`, youNoWayOut: (a, b) => `Du hade ingen väg ut · set ${a}–${b}`,
    youResigned: "Du gav upp", resigned: (n) => `${n} gav upp`,
    winner: "Vinnare", trapped: "Instängd", first: "1:a", second: "2:a",
    newOpponent: "Ny motståndare", playAgain: "Spela igen", undo: "Ångra", resign: "Ge upp", hint: "Hops", cancel: "Avbryt",
  },
  ja: {
    lead: "毎ターン、1マス動いてから1マスを永久にふさぎます。相手の逃げ道をなくしましょう。",
    finds: "プレイで対戦相手を探します。オフラインのときはホップスと対戦します。",
    sameDevice: "同じ端末",
    looking: "検索中…", lookingSub: "少々お待ちください", finding: "対戦相手を探しています…",
    waysOut: "逃げ道", yourTurn: "あなたの番", thinking: "考え中", waiting: "待機中",
    lineMove: "ターコイズの輪へ動きます。", lineBlock: "ふさぐマスを選びます。空いているマスをタップ。",
    moving: (n) => `${n}が動いています。`, blocking: (n) => `${n}がマスをふさいでいます。`,
    final: "結果", youWin: "あなたの勝ち", wins: (n) => `${n}の勝ち`,
    noWayOut: (n, a, b) => `${n}は逃げ道なし · ${a}対${b}セット`, youNoWayOut: (a, b) => `逃げ道がなくなりました · ${a}対${b}セット`,
    youResigned: "投了しました", resigned: (n) => `${n}が投了しました`,
    winner: "勝者", trapped: "包囲", first: "1位", second: "2位",
    newOpponent: "別の相手", playAgain: "もう一度", undo: "戻す", resign: "投了", hint: "ホップス", cancel: "やめる",
  },
  ko: {
    lead: "매 턴마다 한 칸 움직이고, 한 칸을 영원히 막으세요. 상대가 갈 곳이 없게 만드세요.",
    finds: "플레이를 누르면 상대를 찾아 줘요. 인터넷이 없으면 홉스와 해요.",
    sameDevice: "같은 기기",
    looking: "찾는 중…", lookingSub: "잠시만요", finding: "상대를 찾고 있어요…",
    waysOut: "탈출로", yourTurn: "내 차례", thinking: "생각 중", waiting: "기다리는 중",
    lineMove: "청록색 고리로 움직이세요.", lineBlock: "이제 막을 칸을 고르세요: 빈칸을 누르세요.",
    moving: (n) => `${n} 님이 움직이고 있어요.`, blocking: (n) => `${n} 님이 칸을 막고 있어요.`,
    final: "결과", youWin: "승리!", wins: (n) => `${n} 승리`,
    noWayOut: (n, a, b) => `${n} 님은 갈 곳이 없어요 · 세트 ${a}:${b}`, youNoWayOut: (a, b) => `갈 곳이 없어요 · 세트 ${a}:${b}`,
    youResigned: "기권했어요", resigned: (n) => `${n} 님이 기권했어요`,
    winner: "승자", trapped: "갇힘", first: "1위", second: "2위",
    newOpponent: "새 상대", playAgain: "다시 하기", undo: "되돌리기", resign: "기권", hint: "홉스", cancel: "취소",
  },
};
