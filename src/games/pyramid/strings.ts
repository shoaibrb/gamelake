import type { Locale } from "@/lib/i18n";

export type PyrStrings = {
  help: string;
  /** How many times the deck can be turned over in this mode. */
  rule: (n: number) => string;
  moves: string;
  undo: string;
  deck: string;
  turnOver: string;
  /** Badge on the deck: redeals left. */
  left: (n: number) => string;
  cleared: string;
  clearedBody: string;
  outTitle: string;
  outBody: (n: number) => string;
  retry: string;
  hop: {
    start: string;
    nice: string[];
    king: string[];
    peak: string;
    lastPass: string;
    out: string;
    lost: string;
    thinking: string;
    covered: string;
    noMatch: (sum: number) => string;
  };
  /** "Teach me": why Hops' move is a good one. a/b = the pair, f = the card(s) it uncovers. */
  teach: {
    king: (c: string) => string;
    kingWaste: (c: string) => string;
    pair: (a: string, b: string) => string;
    pairBottom: (a: string, b: string) => string;
    pairFrees: (a: string, b: string, f: string) => string;
    peak: (a: string, b: string) => string;
    waste: (a: string, b: string) => string;
    wasteLast: (a: string, b: string) => string;
    frees: (f: string) => string;
    draw: string;
    drawSave: string;
    redeal: (n: number) => string;
    redealLast: string;
    redealFree: string;
    and: string;
  };
};

export const pyrStrings: Record<Locale, PyrStrings> = {
  en: {
    help: "Remove pairs of uncovered cards that add up to 13 (A = 1, J = 11, Q = 12). Kings go on their own. Clear the pyramid to win.",
    rule: (n) => (n < 0 ? "Turn the deck over as often as you like" : n === 1 ? "Turn the deck over once" : `Turn the deck over ${n} times`),
    moves: "Moves",
    undo: "Undo",
    deck: "Draw a card",
    turnOver: "Turn the pile over",
    left: (n) => (n < 0 ? "∞" : String(n)),
    cleared: "Pyramid cleared!",
    clearedBody: "Every pyramid card is gone. Deal again?",
    outTitle: "Out of moves",
    outBody: (n) => `${n} ${n === 1 ? "card is" : "cards are"} left in the pyramid. This deal can be won: try it again, or undo a few moves.`,
    retry: "Try this deal again",
    hop: {
      start: "Pairs that make 13 go. Kings go alone!",
      nice: ["Thirteen!", "Nice pair!", "Clean!", "Down they go!"],
      king: ["Kings go solo!", "Bye bye, King!"],
      peak: "Only the peak is left!",
      lastPass: "Last trip through the deck. Look carefully!",
      out: "Oh no, no more moves.",
      lost: "Hmm, this deal can't be cleared from here any more. Undo a few moves and try another way.",
      thinking: "Let me think…",
      covered: "That card is covered. Clear the cards on top of it first.",
      noMatch: (n) => `Those make ${n}, not 13.`,
    },
    teach: {
      king: (c) => `${c} is 13 all by itself, so it goes without a partner. Kings never need to wait.`,
      kingWaste: (c) => `The ${c} on the pile is 13 on its own. Clear it to see the card under it.`,
      pair: (a, b) => `${a} + ${b} = 13. Pair cards inside the pyramid while you can: it saves the pile cards for later.`,
      pairBottom: (a, b) => `${a} + ${b} = 13. Work from the bottom up: the low rows cover everything above them.`,
      pairFrees: (a, b, f) => `${a} + ${b} = 13. Taking them uncovers ${f}, so more of the pyramid opens up.`,
      peak: (a, b) => `${a} + ${b} = 13. Free the cards covering the peak first: this clears the way to the top card.`,
      waste: (a, b) => `${a} from the pile + ${b} = 13. Use the pile card now: it only comes back after you turn the deck over.`,
      wasteLast: (a, b) => `${a} from the pile + ${b} = 13. Use it now: there are no redeals left, so it won't come back.`,
      frees: (f) => ` That uncovers ${f}.`,
      draw: "No pair on the table helps right now. Tap the deck to turn over a new card.",
      drawSave: "There is a pair, but taking it now leads to a dead end. Tap the deck instead and keep it for later.",
      redeal: (n) => `The deck is empty. Turn the pile over to go through it again (${n} more ${n === 1 ? "time" : "times"} after this).`,
      redealLast: "The deck is empty. Turn the pile over: this is your last time through, so use every pair you can.",
      redealFree: "The deck is empty. Turn the pile over to go through it again.",
      and: " and ",
    },
  },
  es: {
    help: "Quita parejas de cartas descubiertas que sumen 13 (A = 1, J = 11, Q = 12). Los reyes se van solos. Despeja la pirámide para ganar.",
    rule: (n) => (n < 0 ? "Puedes dar la vuelta al mazo las veces que quieras" : n === 1 ? "Puedes dar la vuelta al mazo una vez" : `Puedes dar la vuelta al mazo ${n} veces`),
    moves: "Movimientos",
    undo: "Deshacer",
    deck: "Sacar una carta",
    turnOver: "Dar la vuelta al montón",
    left: (n) => (n < 0 ? "∞" : String(n)),
    cleared: "¡Pirámide despejada!",
    clearedBody: "No queda ninguna carta en la pirámide. ¿Otra partida?",
    outTitle: "Sin movimientos",
    outBody: (n) => `${n === 1 ? "Queda 1 carta" : `Quedan ${n} cartas`} en la pirámide. Esta mano tiene solución: vuelve a intentarlo o deshaz unos movimientos.`,
    retry: "Repetir esta mano",
    hop: {
      start: "Las parejas que suman 13 se van. ¡Los reyes, solos!",
      nice: ["¡Trece!", "¡Buena pareja!", "¡Limpio!", "¡Fuera!"],
      king: ["¡El rey se va solo!", "¡Adiós, rey!"],
      peak: "¡Solo queda la cima!",
      lastPass: "Última vuelta al mazo. ¡Mira bien!",
      out: "Vaya, no quedan movimientos.",
      lost: "Mmm, esta mano ya no se puede despejar desde aquí. Deshaz unos movimientos y prueba otro camino.",
      thinking: "Déjame pensar…",
      covered: "Esa carta está tapada. Quita primero las cartas que tiene encima.",
      noMatch: (n) => `Esas suman ${n}, no 13.`,
    },
    teach: {
      king: (c) => `${c} vale 13 por sí solo, así que se va sin pareja. Los reyes nunca tienen que esperar.`,
      kingWaste: (c) => `El ${c} del montón vale 13 por sí solo. Quítalo para ver la carta de debajo.`,
      pair: (a, b) => `${a} + ${b} = 13. Empareja cartas de la pirámide mientras puedas: así guardas las del montón para después.`,
      pairBottom: (a, b) => `${a} + ${b} = 13. Trabaja de abajo arriba: las filas bajas tapan todo lo que hay encima.`,
      pairFrees: (a, b, f) => `${a} + ${b} = 13. Al quitarlas descubres ${f}, y se abre más pirámide.`,
      peak: (a, b) => `${a} + ${b} = 13. Libera primero las cartas que tapan la cima: así abres camino hasta la carta de arriba.`,
      waste: (a, b) => `${a} del montón + ${b} = 13. Usa ahora la carta del montón: solo vuelve cuando le des la vuelta al mazo.`,
      wasteLast: (a, b) => `${a} del montón + ${b} = 13. Úsala ahora: ya no puedes dar la vuelta al mazo, así que no volverá.`,
      frees: (f) => ` Además descubre ${f}.`,
      draw: "Ahora ninguna pareja de la mesa ayuda. Toca el mazo para sacar una carta nueva.",
      drawSave: "Hay una pareja, pero si la quitas ahora te quedas sin salida. Toca el mazo y guárdala para después.",
      redeal: (n) => `El mazo está vacío. Dale la vuelta al montón para recorrerlo otra vez (${n === 1 ? "queda 1 vez más" : `quedan ${n} veces más`} después de esta).`,
      redealLast: "El mazo está vacío. Dale la vuelta al montón: es la última vez, así que aprovecha todas las parejas que puedas.",
      redealFree: "El mazo está vacío. Dale la vuelta al montón para recorrerlo otra vez.",
      and: " y ",
    },
  },
  pt: {
    help: "Tire pares de cartas descobertas que somem 13 (A = 1, J = 11, Q = 12). Os reis saem sozinhos. Limpe a pirâmide para vencer.",
    rule: (n) => (n < 0 ? "Vire o monte quantas vezes quiser" : n === 1 ? "Vire o monte uma vez" : `Vire o monte ${n} vezes`),
    moves: "Jogadas",
    undo: "Desfazer",
    deck: "Comprar uma carta",
    turnOver: "Virar o descarte",
    left: (n) => (n < 0 ? "∞" : String(n)),
    cleared: "Pirâmide limpa!",
    clearedBody: "Não sobrou nenhuma carta na pirâmide. Jogar de novo?",
    outTitle: "Sem jogadas",
    outBody: (n) => `${n === 1 ? "Sobrou 1 carta" : `Sobraram ${n} cartas`} na pirâmide. Esta mão tem solução: tente de novo ou desfaça algumas jogadas.`,
    retry: "Jogar esta mão de novo",
    hop: {
      start: "Pares que somam 13 saem. Reis saem sozinhos!",
      nice: ["Treze!", "Belo par!", "Limpinho!", "Lá se vão!"],
      king: ["Rei sai sozinho!", "Tchau, rei!"],
      peak: "Só falta o topo!",
      lastPass: "Última volta no monte. Olhe com atenção!",
      out: "Ah não, acabaram as jogadas.",
      lost: "Hmm, esta mão não dá mais para limpar daqui. Desfaça algumas jogadas e tente outro caminho.",
      thinking: "Deixa eu pensar…",
      covered: "Essa carta está coberta. Tire primeiro as cartas de cima.",
      noMatch: (n) => `Essas somam ${n}, não 13.`,
    },
    teach: {
      king: (c) => `${c} vale 13 sozinho, então sai sem par. Rei nunca precisa esperar.`,
      kingWaste: (c) => `O ${c} do descarte vale 13 sozinho. Tire ele para ver a carta de baixo.`,
      pair: (a, b) => `${a} + ${b} = 13. Forme pares dentro da pirâmide enquanto der: assim você guarda as cartas do descarte para depois.`,
      pairBottom: (a, b) => `${a} + ${b} = 13. Trabalhe de baixo para cima: as fileiras de baixo cobrem tudo o que está acima.`,
      pairFrees: (a, b, f) => `${a} + ${b} = 13. Tirando as duas, você descobre ${f} e abre mais a pirâmide.`,
      peak: (a, b) => `${a} + ${b} = 13. Liberte primeiro as cartas que cobrem o topo: isso abre caminho até a carta de cima.`,
      waste: (a, b) => `${a} do descarte + ${b} = 13. Use a carta do descarte agora: ela só volta quando você virar o monte.`,
      wasteLast: (a, b) => `${a} do descarte + ${b} = 13. Use agora: não dá mais para virar o monte, então ela não volta.`,
      frees: (f) => ` Isso também descobre ${f}.`,
      draw: "Nenhum par da mesa ajuda agora. Toque no monte para virar uma carta nova.",
      drawSave: "Tem um par, mas tirar ele agora leva a um beco sem saída. Toque no monte e guarde o par para depois.",
      redeal: (n) => `O monte acabou. Vire o descarte para passar por ele de novo (${n === 1 ? "mais 1 vez" : `mais ${n} vezes`} depois desta).`,
      redealLast: "O monte acabou. Vire o descarte: é a última volta, então aproveite todos os pares que puder.",
      redealFree: "O monte acabou. Vire o descarte para passar por ele de novo.",
      and: " e ",
    },
  },
  tr: {
    help: "Üstü açık, toplamı 13 eden iki kartı kaldır (A = 1, J = 11, Q = 12). Papazlar tek başına gider. Kazanmak için piramidi temizle.",
    rule: (n) => (n < 0 ? "Desteyi istediğin kadar çevirebilirsin" : n === 1 ? "Desteyi bir kez çevirebilirsin" : `Desteyi ${n} kez çevirebilirsin`),
    moves: "Hamle",
    undo: "Geri al",
    deck: "Kart çek",
    turnOver: "Açık desteyi çevir",
    left: (n) => (n < 0 ? "∞" : String(n)),
    cleared: "Piramit temizlendi!",
    clearedBody: "Piramitte hiç kart kalmadı. Yeniden dağıtalım mı?",
    outTitle: "Hamle kalmadı",
    outBody: (n) => `Piramitte ${n} kart kaldı. Bu el kazanılabilir: yeniden dene ya da birkaç hamle geri al.`,
    retry: "Bu eli yeniden oyna",
    hop: {
      start: "13 eden çiftler gider. Papazlar tek başına!",
      nice: ["On üç!", "Güzel çift!", "Tertemiz!", "Gitti işte!"],
      king: ["Papaz tek başına gider!", "Hoşça kal, papaz!"],
      peak: "Sadece tepe kaldı!",
      lastPass: "Destede son tur. Dikkatli bak!",
      out: "Eyvah, hamle kalmadı.",
      lost: "Hmm, bu el buradan artık temizlenemez. Birkaç hamle geri al ve başka bir yol dene.",
      thinking: "Bir düşüneyim…",
      covered: "O kartın üstü kapalı. Önce üstündeki kartları kaldır.",
      noMatch: (n) => `Bunların toplamı ${n}, 13 değil.`,
    },
    teach: {
      king: (c) => `${c} tek başına 13 eder, eşe ihtiyacı yok. Papazlar hiç beklemez.`,
      kingWaste: (c) => `Açık destedeki ${c} tek başına 13 eder. Kaldır, altındaki kartı gör.`,
      pair: (a, b) => `${a} + ${b} = 13. Yapabildiğin sürece piramidin içinden çift yap: açık destedeki kartları sonraya saklarsın.`,
      pairBottom: (a, b) => `${a} + ${b} = 13. Aşağıdan yukarı çalış: alt sıralar üstteki her şeyi kapatır.`,
      pairFrees: (a, b, f) => `${a} + ${b} = 13. Bunları kaldırınca ${f} açılır ve piramidin daha fazlası serbest kalır.`,
      peak: (a, b) => `${a} + ${b} = 13. Önce tepeyi kapatan kartları kurtar: bu, en üstteki karta giden yolu açar.`,
      waste: (a, b) => `Açık desteden ${a} + ${b} = 13. Bu kartı şimdi kullan: ancak desteyi çevirince geri gelir.`,
      wasteLast: (a, b) => `Açık desteden ${a} + ${b} = 13. Şimdi kullan: desteyi çevirme hakkın kalmadı, geri gelmeyecek.`,
      frees: (f) => ` Bu ayrıca ${f} kartını açar.`,
      draw: "Şu an masadaki hiçbir çift işe yaramıyor. Yeni kart için desteye dokun.",
      drawSave: "Bir çift var ama şimdi alırsan çıkmaza girersin. Bunun yerine desteye dokun, çifti sonraya sakla.",
      redeal: (n) => `Deste bitti. Tekrar geçmek için açık desteyi çevir (bundan sonra ${n} kez daha).`,
      redealLast: "Deste bitti. Açık desteyi çevir: bu son tur, yapabildiğin her çifti yap.",
      redealFree: "Deste bitti. Tekrar geçmek için açık desteyi çevir.",
      and: " ve ",
    },
  },
  fr: {
    help: "Retirez des paires de cartes dégagées dont la somme fait 13 (A = 1, J = 11, Q = 12). Les rois partent seuls. Videz la pyramide pour gagner.",
    rule: (n) => (n < 0 ? "Retournez la pioche autant de fois que vous voulez" : n === 1 ? "Retournez la pioche une fois" : `Retournez la pioche ${n} fois`),
    moves: "Coups",
    undo: "Annuler",
    deck: "Piocher une carte",
    turnOver: "Retourner la défausse",
    left: (n) => (n < 0 ? "∞" : String(n)),
    cleared: "Pyramide vidée !",
    clearedBody: "Il ne reste plus une carte dans la pyramide. On redonne ?",
    outTitle: "Plus de coups",
    outBody: (n) => `${n === 1 ? "Il reste 1 carte" : `Il reste ${n} cartes`} dans la pyramide. Cette donne est gagnable : réessayez ou annulez quelques coups.`,
    retry: "Rejouer cette donne",
    hop: {
      start: "Les paires qui font 13 s'en vont. Les rois partent seuls !",
      nice: ["Treize !", "Belle paire !", "Propre !", "Et hop, parties !"],
      king: ["Le roi part seul !", "Au revoir, le roi !"],
      peak: "Il ne reste que le sommet !",
      lastPass: "Dernier tour de pioche. Regardez bien !",
      out: "Oh non, plus aucun coup.",
      lost: "Hmm, cette donne ne peut plus être vidée d'ici. Annulez quelques coups et essayez autrement.",
      thinking: "Je réfléchis…",
      covered: "Cette carte est couverte. Retirez d'abord les cartes posées dessus.",
      noMatch: (n) => `Ça fait ${n}, pas 13.`,
    },
    teach: {
      king: (c) => `${c} vaut 13 à lui seul : il part sans partenaire. Les rois n'attendent jamais.`,
      kingWaste: (c) => `Le ${c} de la défausse vaut 13 à lui seul. Retirez-le pour voir la carte en dessous.`,
      pair: (a, b) => `${a} + ${b} = 13. Formez des paires dans la pyramide tant que vous pouvez : vous gardez les cartes de la défausse pour plus tard.`,
      pairBottom: (a, b) => `${a} + ${b} = 13. Travaillez de bas en haut : les rangées du bas couvrent tout ce qui est au-dessus.`,
      pairFrees: (a, b, f) => `${a} + ${b} = 13. Les retirer dégage ${f} : la pyramide s'ouvre davantage.`,
      peak: (a, b) => `${a} + ${b} = 13. Libérez d'abord les cartes qui couvrent le sommet : cela ouvre le chemin vers la carte du haut.`,
      waste: (a, b) => `${a} de la défausse + ${b} = 13. Utilisez cette carte maintenant : elle ne revient qu'après avoir retourné la pioche.`,
      wasteLast: (a, b) => `${a} de la défausse + ${b} = 13. Utilisez-la maintenant : vous ne pouvez plus retourner la pioche, elle ne reviendra pas.`,
      frees: (f) => ` Cela dégage aussi ${f}.`,
      draw: "Aucune paire sur la table n'aide pour l'instant. Touchez la pioche pour retourner une nouvelle carte.",
      drawSave: "Il y a une paire, mais la prendre maintenant mène à une impasse. Touchez plutôt la pioche et gardez-la pour plus tard.",
      redeal: (n) => `La pioche est vide. Retournez la défausse pour la parcourir encore (${n === 1 ? "encore 1 fois" : `encore ${n} fois`} après celle-ci).`,
      redealLast: "La pioche est vide. Retournez la défausse : c'est le dernier tour, profitez de chaque paire.",
      redealFree: "La pioche est vide. Retournez la défausse pour la parcourir encore.",
      and: " et ",
    },
  },
  de: {
    help: "Entferne Paare freier Karten, die zusammen 13 ergeben (A = 1, J = 11, Q = 12). Könige gehen allein. Räume die Pyramide ab, um zu gewinnen.",
    rule: (n) => (n < 0 ? "Den Stapel so oft umdrehen, wie du willst" : n === 1 ? "Den Stapel einmal umdrehen" : `Den Stapel ${n}-mal umdrehen`),
    moves: "Züge",
    undo: "Zurück",
    deck: "Karte ziehen",
    turnOver: "Ablage umdrehen",
    left: (n) => (n < 0 ? "∞" : String(n)),
    cleared: "Pyramide abgeräumt!",
    clearedBody: "Keine Karte mehr in der Pyramide. Noch eine Runde?",
    outTitle: "Keine Züge mehr",
    outBody: (n) => `${n === 1 ? "1 Karte liegt" : `${n} Karten liegen`} noch in der Pyramide. Dieses Spiel ist lösbar: versuch es noch einmal oder nimm ein paar Züge zurück.`,
    retry: "Dieses Spiel wiederholen",
    hop: {
      start: "Paare mit 13 fliegen raus. Könige gehen allein!",
      nice: ["Dreizehn!", "Schönes Paar!", "Sauber!", "Weg damit!"],
      king: ["Könige gehen allein!", "Tschüss, König!"],
      peak: "Nur noch die Spitze!",
      lastPass: "Letzte Runde durch den Stapel. Schau genau hin!",
      out: "Oh nein, keine Züge mehr.",
      lost: "Hmm, von hier aus lässt sich das Spiel nicht mehr abräumen. Nimm ein paar Züge zurück und versuch einen anderen Weg.",
      thinking: "Moment, ich überlege…",
      covered: "Die Karte ist noch bedeckt. Räum zuerst die Karten darauf ab.",
      noMatch: (n) => `Das ergibt ${n}, nicht 13.`,
    },
    teach: {
      king: (c) => `${c} ist allein schon 13 und braucht keine Partnerin. Könige müssen nie warten.`,
      kingWaste: (c) => `Der ${c} auf der Ablage ist allein 13. Räum ihn ab, dann siehst du die Karte darunter.`,
      pair: (a, b) => `${a} + ${b} = 13. Bilde Paare in der Pyramide, solange es geht: So sparst du die Karten der Ablage für später.`,
      pairBottom: (a, b) => `${a} + ${b} = 13. Arbeite dich von unten nach oben: Die unteren Reihen bedecken alles darüber.`,
      pairFrees: (a, b, f) => `${a} + ${b} = 13. Damit wird ${f} frei, und mehr von der Pyramide öffnet sich.`,
      peak: (a, b) => `${a} + ${b} = 13. Befreie zuerst die Karten, die die Spitze bedecken: Das macht den Weg zur obersten Karte frei.`,
      waste: (a, b) => `${a} von der Ablage + ${b} = 13. Nutz die Ablagekarte jetzt: Sie kommt erst wieder, wenn du den Stapel umdrehst.`,
      wasteLast: (a, b) => `${a} von der Ablage + ${b} = 13. Nutz sie jetzt: Du kannst nicht mehr umdrehen, sie kommt nicht zurück.`,
      frees: (f) => ` Dabei wird auch ${f} frei.`,
      draw: "Gerade hilft kein Paar auf dem Tisch. Tippe auf den Stapel für eine neue Karte.",
      drawSave: "Es gibt ein Paar, aber jetzt genommen führt es in eine Sackgasse. Tippe lieber auf den Stapel und heb es dir auf.",
      redeal: (n) => `Der Stapel ist leer. Dreh die Ablage um und geh sie noch einmal durch (danach noch ${n}-mal).`,
      redealLast: "Der Stapel ist leer. Dreh die Ablage um: Das ist die letzte Runde, nutze jedes Paar.",
      redealFree: "Der Stapel ist leer. Dreh die Ablage um und geh sie noch einmal durch.",
      and: " und ",
    },
  },
  pl: {
    help: "Zdejmuj pary odkrytych kart, które razem dają 13 (as = 1, walet = 11, dama = 12). Króle odpadają same. Rozbierz piramidę, żeby wygrać.",
    rule: (n) => (n < 0 ? "Talię możesz przewracać bez limitu" : n === 1 ? "Talię przewrócisz raz" : `Talię przewrócisz ${n} razy`),
    moves: "Ruchy",
    undo: "Cofnij",
    deck: "Dobierz kartę",
    turnOver: "Odwróć stos",
    left: (n) => (n < 0 ? "∞" : String(n)),
    cleared: "Piramida rozebrana!",
    clearedBody: "Wszystkie karty z piramidy zniknęły. Rozdać jeszcze raz?",
    outTitle: "Brak ruchów",
    outBody: (n) => `Kart w piramidzie: ${n}. To rozdanie da się wygrać: spróbuj jeszcze raz albo cofnij kilka ruchów.`,
    retry: "Spróbuj to rozdanie jeszcze raz",
    hop: {
      start: "Pary dające 13 znikają. Króle znikają same!",
      nice: ["Trzynaście!", "Fajna para!", "Czysto!", "Idą na dół!"],
      king: ["Króle idą solo!", "Pa pa, Królu!"],
      peak: "Został tylko szczyt!",
      lastPass: "Ostatnie przejście przez talię. Patrz uważnie!",
      out: "O nie, koniec ruchów.",
      lost: "Hmm, z tego miejsca nie da się już rozebrać tego rozdania. Cofnij kilka ruchów i spróbuj inaczej.",
      thinking: "Niech pomyślę…",
      covered: "Ta karta jest zakryta. Najpierw zdejmij karty, które ją przykrywają.",
      noMatch: (n) => `Razem to ${n}, nie 13.`,
    },
    teach: {
      king: (c) => `${c} to samo 13, więc nie potrzebuje pary. Króle nie muszą czekać.`,
      kingWaste: (c) => `${c} na stosie to samo 13. Zdejmij tę kartę, żeby zobaczyć, co jest pod spodem.`,
      pair: (a, b) => `${a} + ${b} = 13. Łącz karty w piramidzie, póki możesz: karty ze stosu zostaną na później.`,
      pairBottom: (a, b) => `${a} + ${b} = 13. Zaczynaj od dołu: niskie rzędy przykrywają wszystko nad sobą.`,
      pairFrees: (a, b, f) => `${a} + ${b} = 13. Po ich zdjęciu odsłonisz ${f}, więc piramida otworzy się bardziej.`,
      peak: (a, b) => `${a} + ${b} = 13. Najpierw odsłoń karty zakrywające szczyt: to otwiera drogę do górnej karty.`,
      waste: (a, b) => `${a} ze stosu + ${b} = 13. Użyj karty ze stosu teraz: wróci dopiero po przewróceniu talii.`,
      wasteLast: (a, b) => `${a} ze stosu + ${b} = 13. Użyj jej teraz: nie ma już kolejnych przejść, więc nie wróci.`,
      frees: (f) => ` To odsłoni ${f}.`,
      draw: "Żadna para na stole nic teraz nie da. Dotknij talii, żeby odkryć nową kartę.",
      drawSave: "Jest para, ale jej zdjęcie teraz prowadzi do ślepego zaułka. Dotknij talii i zostaw ją na później.",
      redeal: (n) => `Talia jest pusta. Odwróć stos, żeby przejść przez nią jeszcze raz (potem jeszcze ${n} ${n === 1 ? "raz" : "razy"}).`,
      redealLast: "Talia jest pusta. Odwróć stos: to ostatnie przejście, więc wykorzystaj każdą parę.",
      redealFree: "Talia jest pusta. Odwróć stos, żeby przejść przez nią jeszcze raz.",
      and: " i ",
    },
  },
};
