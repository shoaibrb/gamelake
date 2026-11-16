import type { Locale } from "@/lib/i18n";

export type G2048Strings = {
  help: string;
  best: string;
  undo: string;
  keepGoing: string;
  reached: (v: number) => string;
  reachedBody: string;
  over: string;
  overBody: string;
  /** Race mode (online): both players get the same game for 3 minutes. */
  race: { intro: string; help: string };
  hop: { start: string; merge: string[]; big: (v: number) => string; tight: string };
  /** "Teach me": the swipe Hops suggests (go = "Swipe left" etc.) and the corner idea behind it. */
  teach: {
    go: Record<"up" | "down" | "left" | "right", string>;
    /** The direction on its own, for "don't swipe …". */
    dir: Record<"up" | "down" | "left" | "right", string>;
    start: (go: string) => string;
    forced: (go: string) => string;
    intoCorner: (go: string, v: number) => string;
    avoid: (go: string, v: number, bad: string) => string;
    chain: (go: string, chain: string) => string;
    mergeCorner: (go: string, made: number, v: number) => string;
    fillRow: (go: string, v: number) => string;
    space: (go: string, free: number) => string;
    safe: (go: string, v: number) => string;
  };
};

export const g2048Strings: Record<Locale, G2048Strings> = {
  en: {
    race: {
      intro: "Same tiles for both of you. Best score after 3 minutes wins!",
      help: "You both get the same tiles for the same swipes. Best score when the clock stops wins. No undo in a challenge.",
    },
    help: "Swipe (or use the arrow keys) to slide every tile. Two equal tiles that touch merge into one. Reach 2048!",
    best: "Best",
    undo: "Undo",
    keepGoing: "Keep going",
    reached: (v) => `You made ${v}!`,
    reachedBody: "Brilliant. Keep sliding for an even bigger tile, or start fresh.",
    over: "No moves left",
    overBody: "The board is full. Have another go?",
    hop: { start: "Slide the tiles and merge the twins!", merge: ["Splish, merged!", "Nice one!", "Nice!"], big: (v) => `Whoa, a ${v}!`, tight: "Careful, the pond is getting crowded!" },
    teach: {
      go: { up: "Swipe up", down: "Swipe down", left: "Swipe left", right: "Swipe right" },
      dir: { up: "up", down: "down", left: "left", right: "right" },
      start: (go) => `${go}. Pick one corner now and send your bigger tiles there every time. A corner tile can only be attacked from two sides.`,
      forced: (go) => `${go}: it's the only swipe that moves anything right now.`,
      intoCorner: (go, v) => `${go}: it tucks your ${v} into the corner. Keep your biggest tile in a corner, where it's out of the way.`,
      avoid: (go, v, bad) => `${go}. Swiping ${bad} would merge more, but it pulls your ${v} out of its corner and a small tile can sneak in behind it.`,
      chain: (go, chain) => `${go}: your edge now reads ${chain}, each tile ready to merge into the next. Keep that chain getting smaller away from the corner.`,
      mergeCorner: (go, made, v) => `${go}: it makes a ${made} right next to your ${v}. Merge towards the corner so the big numbers stay together.`,
      fillRow: (go, v) => `${go}: it fills the row with your ${v}. A full row can't slide sideways, so your corner tile stays put.`,
      space: (go, free) => `${go}: the pond is crowded, and this merge leaves ${free} free ${free === 1 ? "square" : "squares"}. Clear room before it fills up.`,
      safe: (go, v) => `${go}: your ${v} stays in its corner. Mostly use the two swipes towards the corner, and the third only when you must.`,
    },
  },
  es: {
    race: {
      intro: "Las mismas fichas para los dos. ¡Gana la mejor puntuación en 3 minutos!",
      help: "Los dos reciben las mismas fichas con los mismos movimientos. Gana la mejor puntuación cuando se acaba el tiempo. En el desafío no se puede deshacer.",
    },
    help: "Desliza (o usa las flechas) para mover todas las fichas. Dos fichas iguales que se tocan se unen en una. ¡Llega a 2048!",
    best: "Récord",
    undo: "Deshacer",
    keepGoing: "Seguir",
    reached: (v) => `¡Llegaste a ${v}!`,
    reachedBody: "Genial. Sigue deslizando para una ficha aún mayor, o empieza de nuevo.",
    over: "No quedan movimientos",
    overBody: "El tablero está lleno. ¿Otra partida?",
    hop: { start: "¡Desliza las fichas y une las gemelas!", merge: ["¡Splash, unidas!", "¡Muy bien!", "¡Bien!"], big: (v) => `¡Uau, un ${v}!`, tight: "¡Cuidado, el estanque se llena!" },
    teach: {
      go: { up: "Desliza hacia arriba", down: "Desliza hacia abajo", left: "Desliza a la izquierda", right: "Desliza a la derecha" },
      dir: { up: "hacia arriba", down: "hacia abajo", left: "a la izquierda", right: "a la derecha" },
      start: (go) => `${go}. Elige ya una esquina y lleva siempre allí tus fichas grandes. A una ficha en la esquina solo le pueden llegar por dos lados.`,
      forced: (go) => `${go}: es el único movimiento que mueve algo ahora mismo.`,
      intoCorner: (go, v) => `${go}: así tu ${v} entra en la esquina. Guarda tu ficha más grande en una esquina, donde no estorba.`,
      avoid: (go, v, bad) => `${go}. Deslizar ${bad} uniría más, pero saca tu ${v} de la esquina y una ficha pequeña se podría colar detrás.`,
      chain: (go, chain) => `${go}: tu borde queda ${chain}, cada ficha lista para unirse a la siguiente. Mantén esa cadena bajando desde la esquina.`,
      mergeCorner: (go, made, v) => `${go}: forma un ${made} justo al lado de tu ${v}. Une hacia la esquina para que los números grandes sigan juntos.`,
      fillRow: (go, v) => `${go}: llena la fila de tu ${v}. Una fila llena no se mueve de lado, así que tu ficha de la esquina no se mueve.`,
      space: (go, free) => `${go}: el estanque está lleno y esta unión deja ${free} ${free === 1 ? "casilla libre" : "casillas libres"}. Haz sitio antes de que se llene.`,
      safe: (go, v) => `${go}: tu ${v} sigue en su esquina. Usa sobre todo los dos movimientos hacia la esquina, y el tercero solo si no queda otra.`,
    },
  },
  pt: {
    race: {
      intro: "As mesmas peças para os dois. Vence quem fizer mais pontos em 3 minutos!",
      help: "Vocês recebem as mesmas peças para os mesmos movimentos. Vence a maior pontuação quando o tempo acabar. No desafio não dá para desfazer.",
    },
    help: "Deslize (ou use as setas) para mover todas as peças. Duas peças iguais que se encostam viram uma só. Chegue a 2048!",
    best: "Recorde",
    undo: "Desfazer",
    keepGoing: "Continuar",
    reached: (v) => `Você fez ${v}!`,
    reachedBody: "Demais. Continue deslizando por uma peça ainda maior, ou comece de novo.",
    over: "Sem jogadas",
    overBody: "O tabuleiro encheu. Mais uma?",
    hop: { start: "Deslize as peças e junte as gêmeas!", merge: ["Splash, juntou!", "Boa!", "Boa!"], big: (v) => `Uau, um ${v}!`, tight: "Cuidado, a lagoa está lotando!" },
    teach: {
      go: { up: "Deslize para cima", down: "Deslize para baixo", left: "Deslize para a esquerda", right: "Deslize para a direita" },
      dir: { up: "para cima", down: "para baixo", left: "para a esquerda", right: "para a direita" },
      start: (go) => `${go}. Escolha já um canto e mande sempre suas peças maiores para lá. Uma peça no canto só pode ser alcançada por dois lados.`,
      forced: (go) => `${go}: é o único movimento que mexe alguma coisa agora.`,
      intoCorner: (go, v) => `${go}: assim o seu ${v} vai para o canto. Guarde a maior peça num canto, longe do caminho.`,
      avoid: (go, v, bad) => `${go}. Deslizar ${bad} juntaria mais, mas tira o seu ${v} do canto e uma peça pequena pode entrar atrás dele.`,
      chain: (go, chain) => `${go}: sua borda fica ${chain}, cada peça pronta para juntar com a próxima. Mantenha essa corrente diminuindo a partir do canto.`,
      mergeCorner: (go, made, v) => `${go}: forma um ${made} bem ao lado do seu ${v}. Junte em direção ao canto para os números grandes ficarem juntos.`,
      fillRow: (go, v) => `${go}: completa a fileira do seu ${v}. Uma fileira cheia não desliza para o lado, então a peça do canto fica parada.`,
      space: (go, free) => `${go}: a lagoa está cheia e essa junção deixa ${free} ${free === 1 ? "casa livre" : "casas livres"}. Abra espaço antes que lote.`,
      safe: (go, v) => `${go}: o seu ${v} continua no canto. Use mais os dois movimentos em direção ao canto, e o terceiro só quando precisar.`,
    },
  },
  tr: {
    race: {
      intro: "İkiniz için de aynı taşlar. 3 dakikada en yüksek puanı yapan kazanır!",
      help: "Aynı kaydırmalarda ikinize de aynı taşlar gelir. Süre bittiğinde puanı en yüksek olan kazanır. Kapışmada geri alma yok.",
    },
    help: "Bütün taşları kaydırmak için parmağını kaydır (ya da ok tuşlarını kullan). Dokunan iki eş taş birleşir. 2048'e ulaş!",
    best: "En iyi",
    undo: "Geri al",
    keepGoing: "Devam et",
    reached: (v) => `${v} yaptın!`,
    reachedBody: "Harika. Daha büyük bir taş için devam et ya da yeniden başla.",
    over: "Hamle kalmadı",
    overBody: "Tahta doldu. Bir daha?",
    hop: { start: "Taşları kaydır, ikizleri birleştir!", merge: ["Şlap, birleşti!", "Güzel!", "Vırak!"], big: (v) => `Vay, bir ${v}!`, tight: "Dikkat, gölet doluyor!" },
    teach: {
      go: { up: "Yukarı kaydır", down: "Aşağı kaydır", left: "Sola kaydır", right: "Sağa kaydır" },
      dir: { up: "yukarı", down: "aşağı", left: "sola", right: "sağa" },
      start: (go) => `${go}. Şimdiden bir köşe seç ve büyük taşlarını hep oraya gönder. Köşedeki bir taşa yalnızca iki yandan ulaşılabilir.`,
      forced: (go) => `${go}: şu an bir şeyi hareket ettiren tek kaydırma bu.`,
      intoCorner: (go, v) => `${go}: ${v} taşın köşeye yerleşir. En büyük taşını köşede tut, orada yol kesmez.`,
      avoid: (go, v, bad) => `${go}. ${bad} kaydırmak daha çok birleştirir ama ${v} taşını köşeden çıkarır ve arkasına küçük bir taş girebilir.`,
      chain: (go, chain) => `${go}: kenarın artık ${chain} oldu, her taş bir sonrakiyle birleşmeye hazır. Bu zinciri köşeden uzaklaştıkça küçülür tut.`,
      mergeCorner: (go, made, v) => `${go}: ${v} taşının hemen yanında bir ${made} yapar. Köşeye doğru birleştir ki büyük sayılar bir arada kalsın.`,
      fillRow: (go, v) => `${go}: ${v} taşının sırasını doldurur. Dolu bir sıra yana kaymaz, böylece köşedeki taşın yerinde kalır.`,
      space: (go, free) => `${go}: gölet kalabalık ve bu birleşme ${free} boş kare bırakır. Dolmadan önce yer aç.`,
      safe: (go, v) => `${go}: ${v} taşın köşesinde kalır. Çoğunlukla köşeye doğru olan iki kaydırmayı kullan, üçüncüyü sadece mecbur kalınca.`,
    },
  },
  fr: {
    race: {
      intro: "Les mêmes tuiles pour vous deux. Le meilleur score en 3 minutes gagne !",
      help: "Vous recevez les mêmes tuiles pour les mêmes glissements. Le meilleur score à la fin du chrono gagne. Pas d'annulation pendant le défi.",
    },
    help: "Glissez (ou utilisez les flèches) pour déplacer toutes les tuiles. Deux tuiles identiques qui se touchent fusionnent. Atteignez 2048 !",
    best: "Record",
    undo: "Annuler",
    keepGoing: "Continuer",
    reached: (v) => `Vous avez fait ${v} !`,
    reachedBody: "Bravo. Continuez pour une tuile encore plus grande, ou recommencez.",
    over: "Plus de coups",
    overBody: "La grille est pleine. Une autre partie ?",
    hop: { start: "Glissez les tuiles et fusionnez les jumelles !", merge: ["Plouf, fusionnées !", "Bien joué !", "Joli !"], big: (v) => `Waouh, un ${v} !`, tight: "Attention, la mare se remplit !" },
    teach: {
      go: { up: "Glissez vers le haut", down: "Glissez vers le bas", left: "Glissez à gauche", right: "Glissez à droite" },
      dir: { up: "vers le haut", down: "vers le bas", left: "à gauche", right: "à droite" },
      start: (go) => `${go}. Choisissez dès maintenant un coin et envoyez-y toujours vos grosses tuiles. Une tuile dans un coin ne peut être gênée que de deux côtés.`,
      forced: (go) => `${go} : c'est le seul glissement qui bouge quelque chose pour l'instant.`,
      intoCorner: (go, v) => `${go} : votre ${v} se range dans le coin. Gardez votre plus grosse tuile dans un coin, où elle ne gêne pas.`,
      avoid: (go, v, bad) => `${go}. Glisser ${bad} fusionnerait davantage, mais sortirait votre ${v} de son coin et une petite tuile pourrait se glisser derrière.`,
      chain: (go, chain) => `${go} : votre bord affiche ${chain}, chaque tuile prête à fusionner avec la suivante. Gardez cette chaîne décroissante depuis le coin.`,
      mergeCorner: (go, made, v) => `${go} : cela fait un ${made} juste à côté de votre ${v}. Fusionnez vers le coin pour garder les gros nombres ensemble.`,
      fillRow: (go, v) => `${go} : cela remplit la rangée de votre ${v}. Une rangée pleine ne glisse pas sur le côté, donc la tuile du coin reste en place.`,
      space: (go, free) => `${go} : la mare est encombrée et cette fusion laisse ${free} ${free === 1 ? "case libre" : "cases libres"}. Faites de la place avant qu'elle soit pleine.`,
      safe: (go, v) => `${go} : votre ${v} reste dans son coin. Utilisez surtout les deux glissements vers le coin, et le troisième seulement si besoin.`,
    },
  },
  de: {
    race: {
      intro: "Für euch beide dieselben Steine. Wer nach 3 Minuten die meisten Punkte hat, gewinnt!",
      help: "Bei gleichen Zügen bekommt ihr dieselben Steine. Wer beim Schlusspfiff die meisten Punkte hat, gewinnt. Im Duell gibt es kein Rückgängig.",
    },
    help: "Wische (oder nutze die Pfeiltasten), um alle Steine zu schieben. Zwei gleiche Steine, die sich berühren, verschmelzen. Erreiche 2048!",
    best: "Rekord",
    undo: "Zurück",
    keepGoing: "Weiterspielen",
    reached: (v) => `Du hast ${v} geschafft!`,
    reachedBody: "Stark. Schieb weiter für einen noch größeren Stein oder fang neu an.",
    over: "Keine Züge mehr",
    overBody: "Das Brett ist voll. Noch eine Runde?",
    hop: { start: "Schieb die Steine und vereine die Zwillinge!", merge: ["Platsch, vereint!", "Gut gemacht!", "Stark!"], big: (v) => `Wow, eine ${v}!`, tight: "Vorsicht, der Teich wird voll!" },
    teach: {
      go: { up: "Wisch nach oben", down: "Wisch nach unten", left: "Wisch nach links", right: "Wisch nach rechts" },
      dir: { up: "nach oben", down: "nach unten", left: "nach links", right: "nach rechts" },
      start: (go) => `${go}. Such dir jetzt eine Ecke aus und schick deine großen Steine immer dorthin. An einen Stein in der Ecke kommt man nur von zwei Seiten.`,
      forced: (go) => `${go}: Das ist gerade der einzige Zug, der überhaupt etwas bewegt.`,
      intoCorner: (go, v) => `${go}: So landet deine ${v} in der Ecke. Halte deinen größten Stein in einer Ecke, da ist er aus dem Weg.`,
      avoid: (go, v, bad) => `${go}. ${bad.charAt(0).toUpperCase() + bad.slice(1)} würde mehr verschmelzen, zieht aber deine ${v} aus der Ecke, und ein kleiner Stein kann sich dahinter schieben.`,
      chain: (go, chain) => `${go}: Dein Rand zeigt jetzt ${chain}, jeder Stein bereit, mit dem nächsten zu verschmelzen. Lass die Kette von der Ecke aus kleiner werden.`,
      mergeCorner: (go, made, v) => `${go}: Das ergibt eine ${made} direkt neben deiner ${v}. Verschmilz Richtung Ecke, damit die großen Zahlen zusammenbleiben.`,
      fillRow: (go, v) => `${go}: Das füllt die Reihe deiner ${v}. Eine volle Reihe rutscht nicht zur Seite, also bleibt dein Eckstein, wo er ist.`,
      space: (go, free) => `${go}: Der Teich ist voll, und dieses Verschmelzen lässt ${free} ${free === 1 ? "freies Feld" : "freie Felder"}. Schaff Platz, bevor alles zu ist.`,
      safe: (go, v) => `${go}: Deine ${v} bleibt in ihrer Ecke. Nimm meist die zwei Wischrichtungen zur Ecke hin und die dritte nur, wenn es sein muss.`,
    },
  },
  it: {
    race: {
      intro: "Stesse tessere per tutti e due. Vince chi ha il punteggio migliore dopo 3 minuti!",
      help: "Con gli stessi swipe, voi due ricevete le stesse tessere. Vince il punteggio migliore quando il tempo scade. In una sfida non si può annullare.",
    },
    help: "Scorri (o usa le frecce) per far scivolare tutte le tessere. Due tessere uguali che si toccano si fondono in una. Arriva a 2048!",
    best: "Record",
    undo: "Annulla",
    keepGoing: "Continua",
    reached: (v) => `Hai fatto ${v}!`,
    reachedBody: "Fantastico. Continua a scorrere per una tessera ancora più grande, oppure ricomincia da capo.",
    over: "Mosse finite",
    overBody: "La griglia è piena. Ci riprovi?",
    hop: { start: "Fai scorrere le tessere e fondi le gemelle!", merge: ["Splash, fuse!", "Ben fatto!", "Bene!"], big: (v) => `Wow, un ${v}!`, tight: "Attenzione, lo stagno si sta affollando!" },
    teach: {
      go: { up: "Scorri in su", down: "Scorri in giù", left: "Scorri a sinistra", right: "Scorri a destra" },
      dir: { up: "in su", down: "in giù", left: "a sinistra", right: "a destra" },
      start: (go) => `${go}. Scegli subito un angolo e manda sempre lì le tessere più grandi. Una tessera d’angolo può essere attaccata solo da due lati.`,
      forced: (go) => `${go}: è l’unico swipe che in questo momento sposta qualcosa.`,
      intoCorner: (go, v) => `${go}: così il tuo ${v} finisce nell’angolo. Tieni la tessera più grande in un angolo, dove non dà fastidio.`,
      avoid: (go, v, bad) => `${go}. Scorrere ${bad} fonderebbe di più, ma tirerebbe il tuo ${v} fuori dall’angolo e una tessera piccola potrebbe infilarsi dietro.`,
      chain: (go, chain) => `${go}: adesso sul tuo bordo c’è ${chain}, con ogni tessera pronta a fondersi con la successiva. Fai in modo che la catena diventi sempre più piccola allontanandosi dall’angolo.`,
      mergeCorner: (go, made, v) => `${go}: crea un ${made} proprio accanto al tuo ${v}. Fondi verso l’angolo così i numeri grandi restano insieme.`,
      fillRow: (go, v) => `${go}: riempie la riga con il tuo ${v}. Una riga piena non può scorrere di lato, quindi la tessera nell’angolo resta ferma.`,
      space: (go, free) => `${go}: lo stagno è affollato, e questa fusione lascia ${free} ${free === 1 ? "casella libera" : "caselle libere"}. Fai spazio prima che si riempia.`,
      safe: (go, v) => `${go}: il tuo ${v} resta nell’angolo. Usa soprattutto i due swipe verso l’angolo, e il terzo solo se proprio devi.`,
    },
  },
  pl: {
    race: {
      intro: "Dla was obojga te same kafelki. Wygrywa lepszy wynik po 3 minutach!",
      help: "Oboje dostajecie te same kafelki przy tych samych ruchach. Wygrywa lepszy wynik, gdy skończy się czas. W wyzwaniu nie ma cofania.",
    },
    help: "Przesuwaj palcem (albo strzałkami), by przesunąć wszystkie kafelki. Dwa takie same kafelki, które się zetkną, łączą się w jeden. Zdobądź 2048!",
    best: "Rekord",
    undo: "Cofnij",
    keepGoing: "Graj dalej",
    reached: (v) => `Masz ${v}!`,
    reachedBody: "Świetnie. Graj dalej po jeszcze większy kafelek albo zacznij od nowa.",
    over: "Brak ruchów",
    overBody: "Plansza jest pełna. Jeszcze raz?",
    hop: { start: "Przesuwaj kafelki i łącz bliźniaki!", merge: ["Chlup, połączone!", "Dobra robota!", "Ekstra!"], big: (v) => `Wow, ${v}!`, tight: "Uważaj, w stawie robi się tłoczno!" },
    teach: {
      go: { up: "Przesuń w górę", down: "Przesuń w dół", left: "Przesuń w lewo", right: "Przesuń w prawo" },
      dir: { up: "w górę", down: "w dół", left: "w lewo", right: "w prawo" },
      start: (go) => `${go}. Wybierz teraz jeden róg i zawsze spychaj tam większe kafelki. Kafelek w rogu można zaatakować tylko z dwóch stron.`,
      forced: (go) => `${go}: tylko ten ruch coś teraz przesuwa.`,
      intoCorner: (go, v) => `${go}: wsuwa ${v} w róg. Trzymaj największy kafelek w rogu, z dala od zamieszania.`,
      avoid: (go, v, bad) => `${go}. Przesunięcie ${bad} połączyłoby więcej, ale wyciągnie ${v} z rogu, a mały kafelek może wcisnąć się za nim.`,
      chain: (go, chain) => `${go}: na twojej krawędzi jest teraz ${chain}, każdy kafelek gotowy połączyć się z następnym. Niech ten ciąg maleje w miarę oddalania się od rogu.`,
      mergeCorner: (go, made, v) => `${go}: powstaje ${made} tuż obok ${v}. Łącz w stronę rogu, żeby duże liczby trzymały się razem.`,
      fillRow: (go, v) => `${go}: wypełnia rząd aż do ${v}. Pełny rząd nie przesunie się na boki, więc kafelek w rogu zostaje na miejscu.`,
      space: (go, free) => `${go}: w stawie tłoczno, a to połączenie zostawia wolne pola: ${free}. Zrób miejsce, zanim wszystko się zapełni.`,
      safe: (go, v) => `${go}: ${v} zostaje w rogu. Głównie używaj dwóch ruchów w stronę rogu, a trzeciego tylko w razie konieczności.`,
    },
  },
  nl: {
    race: {
      intro: "Dezelfde tegels voor jullie allebei. Wie na 3 minuten de beste score heeft, wint!",
      help: "Jullie krijgen allebei dezelfde tegels bij dezelfde veegbewegingen. Wie de beste score heeft als de tijd stopt, wint. Ongedaan maken kan niet in een uitdaging.",
    },
    help: "Veeg (of gebruik de pijltjestoetsen) om alle tegels te laten schuiven. Twee gelijke tegels die elkaar raken, worden samengevoegd. Haal 2048!",
    best: "Record",
    undo: "Ongedaan maken",
    keepGoing: "Doorspelen",
    reached: (v) => `Je hebt ${v} gehaald!`,
    reachedBody: "Geweldig. Schuif door voor een nog grotere tegel, of begin opnieuw.",
    over: "Geen zetten meer",
    overBody: "Het bord is vol. Nog een keer proberen?",
    hop: { start: "Schuif de tegels en voeg de tweelingen samen!", merge: ["Plons, samengevoegd!", "Goed zo!", "Mooi!"], big: (v) => `Wow, een ${v}!`, tight: "Pas op, de vijver loopt vol!" },
    teach: {
      go: { up: "Veeg omhoog", down: "Veeg omlaag", left: "Veeg naar links", right: "Veeg naar rechts" },
      dir: { up: "omhoog", down: "omlaag", left: "naar links", right: "naar rechts" },
      start: (go) => `${go}. Kies nu één hoek en stuur je grootste tegels er telkens naartoe. Een hoektegel kan maar van twee kanten gestoord worden.`,
      forced: (go) => `${go}: dit is nu de enige veeg waarmee er iets beweegt.`,
      intoCorner: (go, v) => `${go}: zo schuift je ${v} de hoek in. Houd je grootste tegel in een hoek, dan zit hij niet in de weg.`,
      avoid: (go, v, bad) => `${go}. Als je ${bad} veegt, voeg je meer samen, maar dan raakt je ${v} uit zijn hoek en kan er een kleine tegel achter schuiven.`,
      chain: (go, chain) => `${go}: je rand laat nu ${chain} zien, elke tegel klaar om met de volgende samen te smelten. Laat die ketting kleiner worden vanaf de hoek.`,
      mergeCorner: (go, made, v) => `${go}: zo maak je een ${made} vlak naast je ${v}. Voeg samen richting de hoek, zodat de grote getallen bij elkaar blijven.`,
      fillRow: (go, v) => `${go}: zo vul je de rij met je ${v}. Een volle rij kan niet zijwaarts schuiven, dus je hoektegel blijft staan.`,
      space: (go, free) => `${go}: de vijver zit vol, en na deze samenvoeging blijven er ${free} ${free === 1 ? "vakje" : "vakjes"} vrij. Maak ruimte voordat alles vol zit.`,
      safe: (go, v) => `${go}: je ${v} blijft in zijn hoek. Gebruik vooral de twee veegbewegingen richting de hoek, en de derde alleen als het echt moet.`,
    },
  },
  sv: {
    race: {
      intro: "Samma brickor till er båda. Mest poäng efter 3 minuter vinner!",
      help: "Ni får samma brickor för samma svep. Högst poäng när klockan stannar vinner. Ingen ångra i en utmaning.",
    },
    help: "Svep (eller använd piltangenterna) för att flytta alla brickor. Två lika brickor som möts slås ihop till en. Nå 2048!",
    best: "Rekord",
    undo: "Ångra",
    keepGoing: "Fortsätt",
    reached: (v) => `Du fick ${v}!`,
    reachedBody: "Grymt. Fortsätt flytta för en ännu större bricka, eller börja om.",
    over: "Inga drag kvar",
    overBody: "Brädet är fullt. Vill du försöka igen?",
    hop: { start: "Flytta brickorna och slå ihop tvillingarna!", merge: ["Plask, ihopslagna!", "Bra jobbat!", "Snyggt!"], big: (v) => `Oj, en ${v}!`, tight: "Se upp, dammen börjar bli full!" },
    teach: {
      go: { up: "Svep uppåt", down: "Svep nedåt", left: "Svep åt vänster", right: "Svep åt höger" },
      dir: { up: "uppåt", down: "nedåt", left: "åt vänster", right: "åt höger" },
      start: (go) => `${go}. Välj ett hörn nu och skicka dina största brickor dit varje gång. En bricka i ett hörn kan bara angripas från två håll.`,
      forced: (go) => `${go}: det är det enda svepet som flyttar något just nu.`,
      intoCorner: (go, v) => `${go}: då hamnar din ${v} i hörnet. Behåll din största bricka i ett hörn, där den är ur vägen.`,
      avoid: (go, v, bad) => `${go}. Att svepa ${bad} skulle slå ihop fler, men då dras din ${v} ut ur hörnet och en liten bricka kan smyga sig in bakom den.`,
      chain: (go, chain) => `${go}: din kant lyder nu ${chain}, varje bricka redo att slås ihop med nästa. Låt kedjan bli mindre bort från hörnet.`,
      mergeCorner: (go, made, v) => `${go}: då blir det en ${made} precis bredvid din ${v}. Slå ihop mot hörnet så att de stora talen hålls samman.`,
      fillRow: (go, v) => `${go}: då fylls raden med din ${v}. En full rad kan inte glida i sidled, så hörnbrickan stannar kvar.`,
      space: (go, free) => `${go}: dammen är full, och den här sammanslagningen lämnar ${free} ${free === 1 ? "ledig ruta" : "lediga rutor"}. Skapa utrymme innan det fylls.`,
      safe: (go, v) => `${go}: din ${v} stannar kvar i hörnet. Använd mest de två svepen mot hörnet, och det tredje bara när du måste.`,
    },
  },
};
