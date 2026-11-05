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
  coachTitle: string;
  coach: string[];
  ok: string;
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
      help: "You both get the same tiles for the same swipes. Best score when the clock stops wins. No undo in a race.",
    },
    help: "Swipe (or use the arrow keys) to slide every tile. Two equal tiles that touch merge into one. Reach 2048!",
    best: "Best",
    undo: "Undo",
    keepGoing: "Keep going",
    reached: (v) => `You made ${v}!`,
    reachedBody: "Brilliant. Keep sliding for an even bigger tile, or start fresh.",
    over: "No moves left",
    overBody: "The board is full. Have another go?",
    coachTitle: "How to play 2048",
    coach: ["Every swipe slides ALL the tiles as far as they can go, and a new 2 (or 4) appears. That's normal!", "Two tiles with the same number that bump together merge: 2+2 = 4, 4+4 = 8… Reach 2048 to win.", "The trick: pick a corner and keep your biggest number there. Swipe mostly toward it, using only two or three directions."],
    ok: "Let's play!",
    hop: { start: "Slide the tiles and merge the twins!", merge: ["Splish, merged!", "Nice one!", "Ribbit!"], big: (v) => `Whoa, a ${v}!`, tight: "Careful, the pond is getting crowded!" },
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
      help: "Los dos recibís las mismas fichas con los mismos movimientos. Gana la mejor puntuación cuando se acaba el tiempo. En la carrera no se puede deshacer.",
    },
    help: "Desliza (o usa las flechas) para mover todas las fichas. Dos fichas iguales que se tocan se unen en una. ¡Llega a 2048!",
    best: "Récord",
    undo: "Deshacer",
    keepGoing: "Seguir",
    reached: (v) => `¡Llegaste a ${v}!`,
    reachedBody: "Genial. Sigue deslizando para una ficha aún mayor, o empieza de nuevo.",
    over: "No quedan movimientos",
    overBody: "El tablero está lleno. ¿Otra partida?",
    coachTitle: "Cómo jugar a 2048",
    coach: ["Cada deslizamiento mueve TODAS las fichas lo más lejos posible y aparece un 2 (o un 4) nuevo. ¡Es normal!", "Dos fichas con el mismo número que chocan se unen: 2+2 = 4, 4+4 = 8… Llega a 2048 para ganar.", "El truco: elige una esquina y deja ahí tu número más grande. Desliza casi siempre hacia ella, usando solo dos o tres direcciones."],
    ok: "¡A jugar!",
    hop: { start: "¡Desliza las fichas y une las gemelas!", merge: ["¡Splash, unidas!", "¡Muy bien!", "¡Croac!"], big: (v) => `¡Uau, un ${v}!`, tight: "¡Cuidado, el estanque se llena!" },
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
      help: "Vocês recebem as mesmas peças para os mesmos movimentos. Vence a maior pontuação quando o tempo acabar. Na corrida não dá para desfazer.",
    },
    help: "Deslize (ou use as setas) para mover todas as peças. Duas peças iguais que se encostam viram uma só. Chegue a 2048!",
    best: "Recorde",
    undo: "Desfazer",
    keepGoing: "Continuar",
    reached: (v) => `Você fez ${v}!`,
    reachedBody: "Demais. Continue deslizando por uma peça ainda maior, ou comece de novo.",
    over: "Sem jogadas",
    overBody: "O tabuleiro encheu. Mais uma?",
    coachTitle: "Como jogar 2048",
    coach: ["Cada deslizada move TODAS as peças o máximo possível, e aparece um 2 (ou 4) novo. É normal!", "Duas peças com o mesmo número que se encostam viram uma só: 2+2 = 4, 4+4 = 8… Chegue a 2048 para vencer.", "O truque: escolha um canto e deixe seu maior número lá. Deslize quase sempre na direção dele, usando só duas ou três direções."],
    ok: "Bora jogar!",
    hop: { start: "Deslize as peças e junte as gêmeas!", merge: ["Splash, juntou!", "Boa!", "Croac!"], big: (v) => `Uau, um ${v}!`, tight: "Cuidado, a lagoa está lotando!" },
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
      help: "Aynı kaydırmalarda ikinize de aynı taşlar gelir. Süre bittiğinde puanı en yüksek olan kazanır. Yarışta geri alma yok.",
    },
    help: "Bütün taşları kaydırmak için parmağını kaydır (ya da ok tuşlarını kullan). Dokunan iki eş taş birleşir. 2048'e ulaş!",
    best: "En iyi",
    undo: "Geri al",
    keepGoing: "Devam et",
    reached: (v) => `${v} yaptın!`,
    reachedBody: "Harika. Daha büyük bir taş için devam et ya da yeniden başla.",
    over: "Hamle kalmadı",
    overBody: "Tahta doldu. Bir daha?",
    coachTitle: "2048 nasıl oynanır",
    coach: ["Her kaydırma BÜTÜN taşları gidebildikleri yere kadar kaydırır ve yeni bir 2 (ya da 4) çıkar. Bu normal!", "Aynı sayıya sahip iki taş çarpışınca birleşir: 2+2 = 4, 4+4 = 8… Kazanmak için 2048'e ulaş.", "Püf noktası: bir köşe seç ve en büyük sayını orada tut. Çoğunlukla o köşeye doğru kaydır, sadece iki üç yön kullan."],
    ok: "Hadi oynayalım!",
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
      help: "Vous recevez les mêmes tuiles pour les mêmes glissements. Le meilleur score à la fin du chrono gagne. Pas d'annulation pendant la course.",
    },
    help: "Glissez (ou utilisez les flèches) pour déplacer toutes les tuiles. Deux tuiles identiques qui se touchent fusionnent. Atteignez 2048 !",
    best: "Record",
    undo: "Annuler",
    keepGoing: "Continuer",
    reached: (v) => `Vous avez fait ${v} !`,
    reachedBody: "Bravo. Continuez pour une tuile encore plus grande, ou recommencez.",
    over: "Plus de coups",
    overBody: "La grille est pleine. Une autre partie ?",
    coachTitle: "Comment jouer à 2048",
    coach: ["Chaque glissement déplace TOUTES les tuiles le plus loin possible, et un nouveau 2 (ou 4) apparaît. C'est normal !", "Deux tuiles identiques qui se touchent fusionnent : 2+2 = 4, 4+4 = 8… Atteignez 2048 pour gagner.", "L'astuce : choisissez un coin et gardez-y votre plus grand nombre. Glissez surtout vers lui, en n'utilisant que deux ou trois directions."],
    ok: "C'est parti !",
    hop: { start: "Glissez les tuiles et fusionnez les jumelles !", merge: ["Plouf, fusionnées !", "Bien joué !", "Croâ !"], big: (v) => `Waouh, un ${v} !`, tight: "Attention, la mare se remplit !" },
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
      help: "Bei gleichen Zügen bekommt ihr dieselben Steine. Wer beim Schlusspfiff die meisten Punkte hat, gewinnt. Im Rennen gibt es kein Rückgängig.",
    },
    help: "Wische (oder nutze die Pfeiltasten), um alle Steine zu schieben. Zwei gleiche Steine, die sich berühren, verschmelzen. Erreiche 2048!",
    best: "Rekord",
    undo: "Zurück",
    keepGoing: "Weiterspielen",
    reached: (v) => `Du hast ${v} geschafft!`,
    reachedBody: "Stark. Schieb weiter für einen noch größeren Stein oder fang neu an.",
    over: "Keine Züge mehr",
    overBody: "Das Brett ist voll. Noch eine Runde?",
    coachTitle: "So spielst du 2048",
    coach: ["Jedes Wischen schiebt ALLE Steine so weit es geht, und eine neue 2 (oder 4) erscheint. Das ist normal!", "Zwei gleiche Zahlen, die aufeinandertreffen, verschmelzen: 2+2 = 4, 4+4 = 8… Erreiche 2048, um zu gewinnen.", "Der Trick: Such dir eine Ecke aus und halte deine größte Zahl dort. Wisch meistens dorthin und nutze nur zwei oder drei Richtungen."],
    ok: "Los geht's!",
    hop: { start: "Schieb die Steine und vereine die Zwillinge!", merge: ["Platsch, vereint!", "Gut gemacht!", "Quak!"], big: (v) => `Wow, eine ${v}!`, tight: "Vorsicht, der Teich wird voll!" },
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
};
