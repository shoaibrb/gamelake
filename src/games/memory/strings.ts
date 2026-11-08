import type { Locale } from "@/lib/i18n";
import type { Theme } from "./engine";

export type MemStrings = {
  help: string;
  solo: string;
  friends: string;
  setupTitle: string;
  setupSolo: string;
  setupVs: (level: string) => string;
  setupFriends: string;
  size: string;
  theme: string;
  playersLabel: string;
  pairsN: (n: number) => string;
  start: string;
  themes: Record<Theme, string>;
  turns: string;
  pairs: string;
  time: string;
  best: string;
  player: (n: number) => string;
  you: string;
  turnOf: (name: string) => string;
  board: string;
  cardDown: (n: number) => string;
  cardUp: (n: number, pic: string) => string;
  cardTaken: (n: number, pic: string, who: string) => string;
  /** Picture names, lower case where the language allows (Art.tsx order). */
  pics: string[];
  hop: {
    soloStart: string;
    vsYouFirst: string;
    vsHopFirst: string;
    friendsStart: (name: string) => string;
    resume: string;
    match: string[];
    combo: (n: number) => string;
    miss: string[];
    last: string;
    hopThinking: string[];
    hopMatch: (pic: string) => string;
    hopMiss: string[];
    hopAgain: string;
    yourTurnAfterHop: string;
    friendMatch: (who: string, pic: string) => string;
    passTo: (who: string) => string;
  };
  teach: {
    twin: (pic: string, ago: number) => string;
    pair: (pic: string) => string;
    fresh: string;
    noTwin: (pic: string) => string;
    any: string;
  };
  end: {
    soloTitles: [string, string, string];
    soloBody: (turns: number, time: string) => string;
    tie: string;
    tieBody: (n: number) => string;
    winsWith: (who: string, n: number) => string;
    hopWinsBody: (mine: number, his: number) => string;
    youWinBody: (mine: number, his: number) => string;
    newBoard: string;
    change: string;
    yourPairs: string;
    hopPairs: string;
  };
  daily: {
    intro: (n: number) => string;
    done: (turns: number, time: string) => string;
    again: string;
  };
  online: {
    youMatch: string;
    theyMatch: (who: string, pic: string) => string;
    theyMiss: (who: string) => string;
    youMiss: string;
    hopTakes: (who: string) => string;
  };
};

const s = (n: number, one: string, many: string) => (n === 1 ? one : many);
const cap = (x: string) => x.charAt(0).toLocaleUpperCase() + x.slice(1);

export const memStrings: Record<Locale, MemStrings> = {
  en: {
    help: "Turn two cards each turn. A pair is yours and you go again; two different pictures turn back over. Remember where everything is!",
    solo: "Solo",
    friends: "Friends",
    setupTitle: "Set up the board",
    setupSolo: "Find every pair in as few turns as you can.",
    setupVs: (lv) => `Take turns with Hops (${lv}). Find a pair and you go again; most pairs wins.`,
    setupFriends: "2 to 4 players take turns on this device. Most pairs wins.",
    size: "Board",
    theme: "Pictures",
    playersLabel: "Players",
    pairsN: (n) => `${n} pairs`,
    start: "Start",
    themes: { critters: "Pond critters", garden: "Lakeside", mixed: "Mix" },
    turns: "Turns",
    pairs: "Pairs",
    time: "Time",
    best: "Best",
    player: (n) => `Player ${n}`,
    you: "You",
    turnOf: (name) => `${name}'s turn`,
    board: "Memory board",
    cardDown: (n) => `Card ${n}, face down`,
    cardUp: (n, pic) => `Card ${n}: ${pic}`,
    cardTaken: (n, pic, who) => `Card ${n}: ${pic}, taken by ${who}`,
    pics: [
      "ladybug", "duck", "duckling", "koi", "turtle", "heron", "snail", "dragonfly", "crab", "otter", "raccoon", "kingfisher",
      "swan", "salamander", "butterfly", "bat", "bee", "owl", "lily pad", "lotus", "cattails", "mushroom", "acorn",
      "maple leaf", "dandelion", "seashell", "rowboat", "paper boat", "fishing float", "lantern", "moon", "sun",
      "rain cloud", "campfire", "anchor", "rainbow",
    ],
    hop: {
      soloStart: "Turn any two cards. Remember what you see!",
      vsYouFirst: "You go first. Find a pair and you go again!",
      vsHopFirst: "I'll start this time. Watch closely!",
      friendsStart: (name) => `${name} goes first. Turn two cards!`,
      resume: "Welcome back! Your board is just as you left it.",
      match: ["A pair!", "Got it!", "Nice match!", "Sharp memory!"],
      combo: (n) => `${n} pairs in a row!`,
      miss: ["Not a pair. Remember where they are!", "So close! Keep those two in mind.", "Different pictures. Try again!"],
      last: "Last pair!",
      hopThinking: ["Hmm, where was that one…", "Let me think…", "I'm sure I saw it…"],
      hopMatch: (pic) => `I remembered the ${pic}!`,
      hopMiss: ["Oops, wrong card!", "Hmm, not that one.", "My memory's a bit soggy!"],
      hopAgain: "A pair! I go again.",
      yourTurnAfterHop: "Your turn!",
      friendMatch: (who, pic) => `${who} found the ${pic}! Go again.`,
      passTo: (who) => `No pair. ${who}, your turn!`,
    },
    teach: {
      twin: (pic, ago) => `That's the ${pic}! You saw its twin ${ago} ${s(ago, "flip", "flips")} ago, right here.`,
      pair: (pic) => `You've seen both ${pic} cards! Turn this one, then its twin.`,
      fresh: "No pair is known yet. Turn a card nobody has seen: whatever it shows, you learn something.",
      noTwin: (pic) => `The ${pic}'s twin hasn't shown up yet. Turn a card nobody has seen: it might be the one!`,
      any: "Every card has been seen. Trust your memory and try this one.",
    },
    end: {
      soloTitles: ["Board cleared!", "Great memory!", "Perfect memory!"],
      soloBody: (turns, time) => `Every pair found in ${turns} ${s(turns, "turn", "turns")} (${time}).`,
      tie: "It's a tie!",
      tieBody: (n) => `First place is shared, with ${n} ${s(n, "pair", "pairs")} each.`,
      winsWith: (who, n) => `${who} wins with ${n} ${s(n, "pair", "pairs")}!`,
      hopWinsBody: (m, h) => `Hops found ${h} pairs, you found ${m}. Rematch?`,
      youWinBody: (m, h) => `You found ${m} pairs, Hops found ${h}. What a memory!`,
      newBoard: "New board",
      change: "Change board",
      yourPairs: "Your pairs",
      hopPairs: "Hops' pairs",
    },
    daily: {
      intro: (n) => `Daily #${n}: the same 12 pairs for everyone today. Fewest turns wins!`,
      done: (turns, time) => `Today's board is done: ${turns} turns, ${time}. Play it again just for fun; a new one comes tomorrow.`,
      again: "Practice board",
    },
    online: {
      youMatch: "A pair! Go again.",
      theyMatch: (who, pic) => `${who} found the ${pic} and goes again.`,
      theyMiss: (who) => `No pair for ${who}. Remember those two!`,
      youMiss: "Not a pair. Remember those two!",
      hopTakes: (who) => `${who} left, so I'll play their cards.`,
    },
  },
  es: {
    help: "Gira dos cartas por turno. Si son pareja, te las quedas y vuelves a jugar; si no, se dan la vuelta. ¡Recuerda dónde está cada una!",
    solo: "Solo",
    friends: "Amigos",
    setupTitle: "Prepara el tablero",
    setupSolo: "Encuentra todas las parejas en el menor número de turnos.",
    setupVs: (lv) => `Juega por turnos contra Hops (${lv}). Si encuentras una pareja, repites; gana quien tenga más parejas.`,
    setupFriends: "De 2 a 4 jugadores por turnos en este dispositivo. Gana quien tenga más parejas.",
    size: "Tablero",
    theme: "Dibujos",
    playersLabel: "Jugadores",
    pairsN: (n) => `${n} parejas`,
    start: "Empezar",
    themes: { critters: "Animales del estanque", garden: "A la orilla", mixed: "Mezcla" },
    turns: "Turnos",
    pairs: "Parejas",
    time: "Tiempo",
    best: "Récord",
    player: (n) => `Jugador ${n}`,
    you: "Tú",
    turnOf: (name) => `Turno de ${name}`,
    board: "Tablero de memoria",
    cardDown: (n) => `Carta ${n}, boca abajo`,
    cardUp: (n, pic) => `Carta ${n}: ${pic}`,
    cardTaken: (n, pic, who) => `Carta ${n}: ${pic}, de ${who}`,
    pics: [
      "mariquita", "pato", "patito", "carpa koi", "tortuga", "garza", "caracol", "libélula", "cangrejo", "nutria", "mapache",
      "martín pescador", "cisne", "salamandra", "mariposa", "murciélago", "abeja", "búho", "nenúfar", "flor de loto",
      "espadañas", "seta", "bellota", "hoja de arce", "diente de león", "concha", "barca de remos", "barco de papel",
      "flotador de pesca", "farol", "luna", "sol", "nube de lluvia", "fogata", "ancla", "arcoíris",
    ],
    hop: {
      soloStart: "Gira dos cartas cualesquiera. ¡Recuerda lo que ves!",
      vsYouFirst: "Empiezas tú. ¡Si encuentras una pareja, repites!",
      vsHopFirst: "Esta vez empiezo yo. ¡Mira bien!",
      friendsStart: (name) => `Empieza ${name}. ¡Gira dos cartas!`,
      resume: "¡Hola de nuevo! Tu tablero está tal como lo dejaste.",
      match: ["¡Pareja!", "¡Bien!", "¡Qué buena!", "¡Qué memoria!"],
      combo: (n) => `¡${n} parejas seguidas!`,
      miss: ["No son pareja. ¡Recuerda dónde están!", "¡Casi! No olvides esas dos.", "Dibujos distintos. ¡Otra vez!"],
      last: "¡Última pareja!",
      hopThinking: ["Mmm, ¿dónde estaba esa…?", "Déjame pensar…", "Seguro que la vi…"],
      hopMatch: (pic) => `¡Me acordaba de: ${pic}!`,
      hopMiss: ["¡Uy, carta equivocada!", "Mmm, esa no era.", "¡Tengo la memoria un poco mojada!"],
      hopAgain: "¡Pareja! Vuelvo a jugar.",
      yourTurnAfterHop: "¡Te toca!",
      friendMatch: (who, pic) => `¡${who} encontró: ${pic}! Repite.`,
      passTo: (who) => `No hay pareja. ¡${who}, te toca!`,
    },
    teach: {
      twin: (pic, ago) => `¡${cap(pic)}! Su pareja salió hace ${ago} ${s(ago, "carta", "cartas")}: está justo aquí.`,
      pair: (pic) => `¡Ya viste las dos cartas de ${pic}! Gira esta y luego su pareja.`,
      fresh: "Aún no conoces ninguna pareja. Gira una carta que nadie haya visto: muestre lo que muestre, aprendes algo.",
      noTwin: (pic) => `La pareja de ${pic} aún no ha salido. Gira una carta que nadie haya visto: ¡puede ser esa!`,
      any: "Ya se vieron todas las cartas. Confía en tu memoria y prueba esta.",
    },
    end: {
      soloTitles: ["¡Tablero completo!", "¡Gran memoria!", "¡Memoria perfecta!"],
      soloBody: (turns, time) => `Todas las parejas en ${turns} ${s(turns, "turno", "turnos")} (${time}).`,
      tie: "¡Empate!",
      tieBody: (n) => `Primer puesto compartido, con ${n} ${s(n, "pareja", "parejas")} cada uno.`,
      winsWith: (who, n) => `¡${who} gana con ${n} ${s(n, "pareja", "parejas")}!`,
      hopWinsBody: (m, h) => `Hops encontró ${h} parejas y tú ${m}. ¿Revancha?`,
      youWinBody: (m, h) => `Encontraste ${m} parejas y Hops ${h}. ¡Qué memoria!`,
      newBoard: "Tablero nuevo",
      change: "Cambiar tablero",
      yourPairs: "Tus parejas",
      hopPairs: "Parejas de Hops",
    },
    daily: {
      intro: (n) => `Diario #${n}: las mismas 12 parejas para todos hoy. ¡Gana quien use menos turnos!`,
      done: (turns, time) => `Tablero de hoy completado: ${turns} turnos, ${time}. Juégalo otra vez por diversión; mañana hay uno nuevo.`,
      again: "Tablero de práctica",
    },
    online: {
      youMatch: "¡Pareja! Repites.",
      theyMatch: (who, pic) => `${who} encontró: ${pic}, y repite.`,
      theyMiss: (who) => `${who} no hizo pareja. ¡Recuerda esas dos!`,
      youMiss: "No son pareja. ¡Recuerda esas dos!",
      hopTakes: (who) => `${who} se fue, así que juego yo sus cartas.`,
    },
  },
  pt: {
    help: "Vire duas cartas por vez. Se formar um par, ele é seu e você joga de novo; se não, as cartas voltam. Lembre onde cada uma está!",
    solo: "Solo",
    friends: "Amigos",
    setupTitle: "Monte o tabuleiro",
    setupSolo: "Encontre todos os pares no menor número de jogadas.",
    setupVs: (lv) => `Jogue alternando com o Hops (${lv}). Achou um par, joga de novo; quem tiver mais pares vence.`,
    setupFriends: "De 2 a 4 jogadores se revezam neste aparelho. Quem tiver mais pares vence.",
    size: "Tabuleiro",
    theme: "Figuras",
    playersLabel: "Jogadores",
    pairsN: (n) => `${n} pares`,
    start: "Começar",
    themes: { critters: "Bichos do lago", garden: "Beira do lago", mixed: "Misturado" },
    turns: "Jogadas",
    pairs: "Pares",
    time: "Tempo",
    best: "Recorde",
    player: (n) => `Jogador ${n}`,
    you: "Você",
    turnOf: (name) => `Vez de ${name}`,
    board: "Tabuleiro do jogo da memória",
    cardDown: (n) => `Carta ${n}, virada para baixo`,
    cardUp: (n, pic) => `Carta ${n}: ${pic}`,
    cardTaken: (n, pic, who) => `Carta ${n}: ${pic}, de ${who}`,
    pics: [
      "joaninha", "pato", "patinho", "carpa", "tartaruga", "garça", "caracol", "libélula", "caranguejo", "lontra", "guaxinim",
      "martim-pescador", "cisne", "salamandra", "borboleta", "morcego", "abelha", "coruja", "vitória-régia", "lótus",
      "taboa", "cogumelo", "bolota", "folha de bordo", "dente-de-leão", "concha", "barco a remo", "barquinho de papel",
      "boia de pesca", "lanterna", "lua", "sol", "nuvem de chuva", "fogueira", "âncora", "arco-íris",
    ],
    hop: {
      soloStart: "Vire duas cartas quaisquer. Lembre o que viu!",
      vsYouFirst: "Você começa. Achou um par, joga de novo!",
      vsHopFirst: "Desta vez eu começo. Preste atenção!",
      friendsStart: (name) => `${name} começa. Vire duas cartas!`,
      resume: "Que bom te ver de novo! O tabuleiro está do jeito que você deixou.",
      match: ["Um par!", "Acertou!", "Que par bonito!", "Que memória!"],
      combo: (n) => `${n} pares seguidos!`,
      miss: ["Não é par. Lembre onde elas estão!", "Quase! Guarde essas duas na memória.", "Figuras diferentes. Tente de novo!"],
      last: "Último par!",
      hopThinking: ["Hum, onde estava aquela…", "Deixa eu pensar…", "Tenho certeza que vi…"],
      hopMatch: (pic) => `Eu lembrei: ${pic}!`,
      hopMiss: ["Ops, carta errada!", "Hum, não era essa.", "Minha memória está meio molhada!"],
      hopAgain: "Um par! Jogo de novo.",
      yourTurnAfterHop: "Sua vez!",
      friendMatch: (who, pic) => `${who} achou: ${pic}! Joga de novo.`,
      passTo: (who) => `Não é par. ${who}, sua vez!`,
    },
    teach: {
      twin: (pic, ago) => `${cap(pic)}! A outra carta apareceu há ${ago} ${s(ago, "carta", "cartas")}: está bem aqui.`,
      pair: (pic) => `Você já viu as duas cartas de ${pic}! Vire esta e depois a outra.`,
      fresh: "Ainda não há par conhecido. Vire uma carta que ninguém viu: seja o que for, você aprende algo.",
      noTwin: (pic) => `O par de ${pic} ainda não apareceu. Vire uma carta que ninguém viu: pode ser ela!`,
      any: "Todas as cartas já apareceram. Confie na memória e tente esta.",
    },
    end: {
      soloTitles: ["Tabuleiro completo!", "Ótima memória!", "Memória perfeita!"],
      soloBody: (turns, time) => `Todos os pares em ${turns} ${s(turns, "jogada", "jogadas")} (${time}).`,
      tie: "Empate!",
      tieBody: (n) => `Primeiro lugar dividido, com ${n} ${s(n, "par", "pares")} cada.`,
      winsWith: (who, n) => `${who} vence com ${n} ${s(n, "par", "pares")}!`,
      hopWinsBody: (m, h) => `O Hops achou ${h} pares e você ${m}. Revanche?`,
      youWinBody: (m, h) => `Você achou ${m} pares e o Hops ${h}. Que memória!`,
      newBoard: "Novo tabuleiro",
      change: "Mudar tabuleiro",
      yourPairs: "Seus pares",
      hopPairs: "Pares do Hops",
    },
    daily: {
      intro: (n) => `Diário #${n}: os mesmos 12 pares para todo mundo hoje. Vence quem usar menos jogadas!`,
      done: (turns, time) => `Tabuleiro de hoje concluído: ${turns} jogadas, ${time}. Jogue de novo só por diversão; amanhã tem outro.`,
      again: "Tabuleiro de treino",
    },
    online: {
      youMatch: "Um par! Jogue de novo.",
      theyMatch: (who, pic) => `${who} achou: ${pic}, e joga de novo.`,
      theyMiss: (who) => `${who} não achou par. Lembre essas duas!`,
      youMiss: "Não é par. Lembre essas duas!",
      hopTakes: (who) => `${who} saiu, então eu jogo no lugar.`,
    },
  },
  tr: {
    help: "Her turda iki kart çevir. Eşleşirse çift senin olur ve yeniden oynarsın; farklıysa kartlar geri kapanır. Hangi kart nerede, aklında tut!",
    solo: "Tek kişi",
    friends: "Arkadaşlar",
    setupTitle: "Tahtayı hazırla",
    setupSolo: "Bütün çiftleri olabildiğince az turda bul.",
    setupVs: (lv) => `Hops ile sırayla oyna (${lv}). Çift bulursan yeniden oynarsın; en çok çifti bulan kazanır.`,
    setupFriends: "2 ila 4 oyuncu bu cihazda sırayla oynar. En çok çifti bulan kazanır.",
    size: "Tahta",
    theme: "Resimler",
    playersLabel: "Oyuncular",
    pairsN: (n) => `${n} çift`,
    start: "Başla",
    themes: { critters: "Göl hayvanları", garden: "Göl kıyısı", mixed: "Karışık" },
    turns: "Tur",
    pairs: "Çiftler",
    time: "Süre",
    best: "En iyi",
    player: (n) => `${n}. oyuncu`,
    you: "Sen",
    turnOf: (name) => `Sıra: ${name}`,
    board: "Hafıza oyunu tahtası",
    cardDown: (n) => `Kart ${n}, kapalı`,
    cardUp: (n, pic) => `Kart ${n}: ${pic}`,
    cardTaken: (n, pic, who) => `Kart ${n}: ${pic}, ${who} aldı`,
    pics: [
      "uğur böceği", "ördek", "ördek yavrusu", "koi balığı", "kaplumbağa", "balıkçıl", "salyangoz", "yusufçuk", "yengeç",
      "su samuru", "rakun", "yalıçapkını", "kuğu", "semender", "kelebek", "yarasa", "arı", "baykuş", "nilüfer yaprağı",
      "lotus çiçeği", "su kamışı", "mantar", "meşe palamudu", "akçaağaç yaprağı", "karahindiba", "deniz kabuğu", "kayık",
      "kâğıt gemi", "olta şamandırası", "fener", "ay", "güneş", "yağmur bulutu", "kamp ateşi", "çapa", "gökkuşağı",
    ],
    hop: {
      soloStart: "İstediğin iki kartı çevir. Gördüklerini aklında tut!",
      vsYouFirst: "Sen başla. Çift bulursan yeniden oynarsın!",
      vsHopFirst: "Bu sefer ben başlıyorum. İyi izle!",
      friendsStart: (name) => `İlk sıra: ${name}. İki kart çevir!`,
      resume: "Tekrar hoş geldin! Tahta bıraktığın gibi duruyor.",
      match: ["Çift!", "Buldun!", "Güzel eşleşme!", "Ne hafıza!"],
      combo: (n) => `Üst üste ${n} çift!`,
      miss: ["Çift değil. Yerlerini aklında tut!", "Az kaldı! O ikisini unutma.", "Farklı resimler. Tekrar dene!"],
      last: "Son çift!",
      hopThinking: ["Hımm, o nerede kalmıştı…", "Bir düşüneyim…", "Eminim onu görmüştüm…"],
      hopMatch: (pic) => `Hatırladım: ${pic}!`,
      hopMiss: ["Hay aksi, yanlış kart!", "Hımm, o değilmiş.", "Hafızam biraz ıslanmış!"],
      hopAgain: "Çift! Yine ben oynuyorum.",
      yourTurnAfterHop: "Sıra sende!",
      friendMatch: (who, pic) => `${who} buldu: ${pic}! Yeniden oynar.`,
      passTo: (who) => `Çift yok. Sıra: ${who}!`,
    },
    teach: {
      twin: (pic, ago) => `${cap(pic)}! Eşini ${ago} kart önce gördün, tam burada.`,
      pair: (pic) => `İki ${pic} kartını da gördün! Önce bunu, sonra eşini çevir.`,
      fresh: "Henüz bilinen bir çift yok. Kimsenin görmediği bir kartı çevir: ne çıkarsa çıksın bir şey öğrenirsin.",
      noTwin: (pic) => `${cap(pic)} kartının eşi henüz çıkmadı. Kimsenin görmediği bir kartı çevir: belki odur!`,
      any: "Bütün kartlar görüldü. Hafızana güven ve bunu dene.",
    },
    end: {
      soloTitles: ["Tahta bitti!", "Harika hafıza!", "Kusursuz hafıza!"],
      soloBody: (turns, time) => `Bütün çiftler ${turns} turda bulundu (${time}).`,
      tie: "Berabere!",
      tieBody: (n) => `Birincilik paylaşıldı: ${n} çift.`,
      winsWith: (who, n) => `${who} ${n} çiftle kazandı!`,
      hopWinsBody: (m, h) => `Hops ${h} çift, sen ${m} çift buldun. Rövanş?`,
      youWinBody: (m, h) => `Sen ${m} çift, Hops ${h} çift buldu. Ne hafıza!`,
      newBoard: "Yeni tahta",
      change: "Tahtayı değiştir",
      yourPairs: "Çiftlerin",
      hopPairs: "Hops'un çiftleri",
    },
    daily: {
      intro: (n) => `Günlük #${n}: bugün herkese aynı 12 çift. En az turda bitiren kazanır!`,
      done: (turns, time) => `Bugünün tahtası tamam: ${turns} tur, ${time}. İstersen eğlencesine tekrar oyna; yarın yenisi gelir.`,
      again: "Antrenman tahtası",
    },
    online: {
      youMatch: "Çift! Yeniden oyna.",
      theyMatch: (who, pic) => `${who} buldu: ${pic}. Yeniden oynuyor.`,
      theyMiss: (who) => `${who} çift bulamadı. O ikisini aklında tut!`,
      youMiss: "Çift değil. O ikisini aklında tut!",
      hopTakes: (who) => `${who} ayrıldı, kartlarını ben oynayacağım.`,
    },
  },
  fr: {
    help: "Retournez deux cartes par tour. Une paire est à vous et vous rejouez ; deux images différentes se retournent. Retenez où se trouve chaque carte !",
    solo: "Solo",
    friends: "Entre amis",
    setupTitle: "Préparez le plateau",
    setupSolo: "Trouvez toutes les paires en un minimum de coups.",
    setupVs: (lv) => `Jouez chacun votre tour contre Hops (${lv}). Une paire trouvée, vous rejouez ; le plus de paires gagne.`,
    setupFriends: "De 2 à 4 joueurs chacun leur tour sur cet appareil. Le plus de paires gagne.",
    size: "Plateau",
    theme: "Images",
    playersLabel: "Joueurs",
    pairsN: (n) => `${n} paires`,
    start: "Commencer",
    themes: { critters: "Animaux de la mare", garden: "Au bord du lac", mixed: "Mélange" },
    turns: "Coups",
    pairs: "Paires",
    time: "Temps",
    best: "Record",
    player: (n) => `Joueur ${n}`,
    you: "Vous",
    turnOf: (name) => `À ${name} de jouer`,
    board: "Plateau du jeu de mémoire",
    cardDown: (n) => `Carte ${n}, face cachée`,
    cardUp: (n, pic) => `Carte ${n} : ${pic}`,
    cardTaken: (n, pic, who) => `Carte ${n} : ${pic}, prise par ${who}`,
    pics: [
      "coccinelle", "canard", "caneton", "carpe koï", "tortue", "héron", "escargot", "libellule", "crabe", "loutre",
      "raton laveur", "martin-pêcheur", "cygne", "salamandre", "papillon", "chauve-souris", "abeille", "hibou", "nénuphar",
      "lotus", "massettes", "champignon", "gland", "feuille d'érable", "pissenlit", "coquillage", "barque",
      "bateau en papier", "bouchon de pêche", "lanterne", "lune", "soleil", "nuage de pluie", "feu de camp", "ancre",
      "arc-en-ciel",
    ],
    hop: {
      soloStart: "Retournez deux cartes au hasard. Retenez ce que vous voyez !",
      vsYouFirst: "Vous commencez. Une paire trouvée, vous rejouez !",
      vsHopFirst: "Cette fois, je commence. Regardez bien !",
      friendsStart: (name) => `${name} commence. Retournez deux cartes !`,
      resume: "Rebonjour ! Votre plateau est tel que vous l'avez laissé.",
      match: ["Une paire !", "Trouvé !", "Belle paire !", "Quelle mémoire !"],
      combo: (n) => `${n} paires d'affilée !`,
      miss: ["Pas une paire. Retenez leur place !", "Presque ! Gardez ces deux-là en tête.", "Images différentes. Encore un essai !"],
      last: "Dernière paire !",
      hopThinking: ["Hmm, où était-elle…", "Laissez-moi réfléchir…", "Je suis sûr de l'avoir vue…"],
      hopMatch: (pic) => `Je me souvenais : ${pic} !`,
      hopMiss: ["Oups, mauvaise carte !", "Hmm, pas celle-là.", "Ma mémoire prend l'eau !"],
      hopAgain: "Une paire ! Je rejoue.",
      yourTurnAfterHop: "À vous !",
      friendMatch: (who, pic) => `${who} a trouvé : ${pic} ! Rejouez.`,
      passTo: (who) => `Pas de paire. À ${who} !`,
    },
    teach: {
      twin: (pic, ago) => `${cap(pic)} ! Vous avez vu sa paire il y a ${ago} ${s(ago, "carte", "cartes")}, juste ici.`,
      pair: (pic) => `Vous avez vu les deux cartes « ${pic} » ! Retournez celle-ci, puis l'autre.`,
      fresh: "Aucune paire connue pour l'instant. Retournez une carte que personne n'a vue : quoi qu'elle montre, vous apprenez quelque chose.",
      noTwin: (pic) => `L'autre carte « ${pic} » n'est pas encore sortie. Retournez une carte jamais vue : c'est peut-être elle !`,
      any: "Toutes les cartes ont été vues. Faites confiance à votre mémoire et essayez celle-ci.",
    },
    end: {
      soloTitles: ["Plateau terminé !", "Belle mémoire !", "Mémoire parfaite !"],
      soloBody: (turns, time) => `Toutes les paires en ${turns} ${s(turns, "coup", "coups")} (${time}).`,
      tie: "Égalité !",
      tieBody: (n) => `Première place partagée, avec ${n} ${s(n, "paire", "paires")} chacun.`,
      winsWith: (who, n) => `${who} gagne avec ${n} ${s(n, "paire", "paires")} !`,
      hopWinsBody: (m, h) => `Hops a trouvé ${h} paires, vous ${m}. Revanche ?`,
      youWinBody: (m, h) => `Vous avez trouvé ${m} paires, Hops ${h}. Quelle mémoire !`,
      newBoard: "Nouveau plateau",
      change: "Changer de plateau",
      yourPairs: "Vos paires",
      hopPairs: "Paires de Hops",
    },
    daily: {
      intro: (n) => `Défi du jour #${n} : les mêmes 12 paires pour tout le monde aujourd'hui. Le moins de coups gagne !`,
      done: (turns, time) => `Plateau du jour terminé : ${turns} coups, ${time}. Rejouez-le pour le plaisir ; un nouveau arrive demain.`,
      again: "Plateau d'entraînement",
    },
    online: {
      youMatch: "Une paire ! Rejouez.",
      theyMatch: (who, pic) => `${who} a trouvé : ${pic}, et rejoue.`,
      theyMiss: (who) => `Pas de paire pour ${who}. Retenez ces deux-là !`,
      youMiss: "Pas une paire. Retenez ces deux-là !",
      hopTakes: (who) => `${who} est parti, je joue ses cartes.`,
    },
  },
  de: {
    help: "Dreh pro Zug zwei Karten um. Ein Paar gehört dir und du bist noch mal dran; zwei verschiedene Bilder werden wieder umgedreht. Merk dir, wo alles liegt!",
    solo: "Allein",
    friends: "Mit Freunden",
    setupTitle: "Spielfeld wählen",
    setupSolo: "Finde alle Paare in möglichst wenigen Zügen.",
    setupVs: (lv) => `Spiel abwechselnd gegen Hops (${lv}). Wer ein Paar findet, ist noch mal dran; die meisten Paare gewinnen.`,
    setupFriends: "2 bis 4 Spieler wechseln sich an diesem Gerät ab. Die meisten Paare gewinnen.",
    size: "Spielfeld",
    theme: "Bilder",
    playersLabel: "Spieler",
    pairsN: (n) => `${n} Paare`,
    start: "Los",
    themes: { critters: "Teichtiere", garden: "Am Seeufer", mixed: "Gemischt" },
    turns: "Züge",
    pairs: "Paare",
    time: "Zeit",
    best: "Bestwert",
    player: (n) => `Spieler ${n}`,
    you: "Du",
    turnOf: (name) => `${name} ist dran`,
    board: "Spielfeld",
    cardDown: (n) => `Karte ${n}, verdeckt`,
    cardUp: (n, pic) => `Karte ${n}: ${pic}`,
    cardTaken: (n, pic, who) => `Karte ${n}: ${pic}, gefunden von ${who}`,
    pics: [
      "Marienkäfer", "Ente", "Küken", "Koi", "Schildkröte", "Reiher", "Schnecke", "Libelle", "Krabbe", "Otter", "Waschbär",
      "Eisvogel", "Schwan", "Salamander", "Schmetterling", "Fledermaus", "Biene", "Eule", "Seerosenblatt", "Lotusblüte",
      "Rohrkolben", "Pilz", "Eichel", "Ahornblatt", "Pusteblume", "Muschel", "Ruderboot", "Papierschiff", "Angelpose",
      "Laterne", "Mond", "Sonne", "Regenwolke", "Lagerfeuer", "Anker", "Regenbogen",
    ],
    hop: {
      soloStart: "Dreh zwei beliebige Karten um. Merk dir, was du siehst!",
      vsYouFirst: "Du fängst an. Findest du ein Paar, bist du noch mal dran!",
      vsHopFirst: "Diesmal fange ich an. Pass gut auf!",
      friendsStart: (name) => `${name} fängt an. Dreh zwei Karten um!`,
      resume: "Willkommen zurück! Dein Spielfeld ist genau so, wie du es verlassen hast.",
      match: ["Ein Paar!", "Treffer!", "Schönes Paar!", "Was für ein Gedächtnis!"],
      combo: (n) => `${n} Paare hintereinander!`,
      miss: ["Kein Paar. Merk dir, wo sie liegen!", "Knapp! Behalt die beiden im Kopf.", "Verschiedene Bilder. Nächster Versuch!"],
      last: "Letztes Paar!",
      hopThinking: ["Hm, wo lag die noch…", "Lass mich nachdenken…", "Die hab ich doch gesehen…"],
      hopMatch: (pic) => `Ich wusste es noch: ${pic}!`,
      hopMiss: ["Hoppla, falsche Karte!", "Hm, die war's nicht.", "Mein Gedächtnis ist etwas verwässert!"],
      hopAgain: "Ein Paar! Ich bin noch mal dran.",
      yourTurnAfterHop: "Du bist dran!",
      friendMatch: (who, pic) => `${who} hat gefunden: ${pic}! Noch mal.`,
      passTo: (who) => `Kein Paar. ${who} ist dran!`,
    },
    teach: {
      twin: (pic, ago) => `${pic}! Das Gegenstück hast du vor ${ago} ${s(ago, "Karte", "Karten")} gesehen, genau hier.`,
      pair: (pic) => `Du hast beide Karten „${pic}“ gesehen! Dreh diese um, dann ihr Gegenstück.`,
      fresh: "Noch kennst du kein Paar. Dreh eine Karte um, die noch niemand gesehen hat: Was sie auch zeigt, du lernst etwas.",
      noTwin: (pic) => `Das Gegenstück zu „${pic}“ war noch nicht zu sehen. Dreh eine unbekannte Karte um: Vielleicht ist es die!`,
      any: "Alle Karten waren schon zu sehen. Vertrau deinem Gedächtnis und probier diese.",
    },
    end: {
      soloTitles: ["Alles abgeräumt!", "Starkes Gedächtnis!", "Perfektes Gedächtnis!"],
      soloBody: (turns, time) => `Alle Paare in ${turns} ${s(turns, "Zug", "Zügen")} gefunden (${time}).`,
      tie: "Unentschieden!",
      tieBody: (n) => `Geteilter erster Platz mit je ${n} ${s(n, "Paar", "Paaren")}.`,
      winsWith: (who, n) => `${who} gewinnt mit ${n} ${s(n, "Paar", "Paaren")}!`,
      hopWinsBody: (m, h) => `Hops hat ${h} Paare gefunden, du ${m}. Revanche?`,
      youWinBody: (m, h) => `Du hast ${m} Paare gefunden, Hops ${h}. Was für ein Gedächtnis!`,
      newBoard: "Neues Spielfeld",
      change: "Spielfeld ändern",
      yourPairs: "Deine Paare",
      hopPairs: "Hops' Paare",
    },
    daily: {
      intro: (n) => `Tagesrätsel #${n}: heute für alle dieselben 12 Paare. Die wenigsten Züge gewinnen!`,
      done: (turns, time) => `Das heutige Spielfeld ist geschafft: ${turns} Züge, ${time}. Spiel es zum Spaß noch mal; morgen kommt ein neues.`,
      again: "Übungsfeld",
    },
    online: {
      youMatch: "Ein Paar! Du bist noch mal dran.",
      theyMatch: (who, pic) => `${who} hat gefunden: ${pic}, und ist noch mal dran.`,
      theyMiss: (who) => `Kein Paar für ${who}. Merk dir die beiden!`,
      youMiss: "Kein Paar. Merk dir die beiden!",
      hopTakes: (who) => `${who} ist gegangen, ich spiele die Karten weiter.`,
    },
  },
  pl: {
    help: "W każdej turze odkrywasz dwie karty. Para jest twoja i grasz dalej; dwa różne obrazki zakrywają się z powrotem. Zapamiętaj, co gdzie leży!",
    solo: "Solo",
    friends: "Ze znajomymi",
    setupTitle: "Ustaw planszę",
    setupSolo: "Znajdź wszystkie pary w jak najmniejszej liczbie ruchów.",
    setupVs: (lv) => `Grasz na zmianę z Hopsem (${lv}). Znajdziesz parę, grasz dalej. Wygrywa ten, kto zbierze najwięcej par.`,
    setupFriends: "Od 2 do 4 graczy na zmianę na jednym urządzeniu. Wygrywa najwięcej par.",
    size: "Plansza",
    theme: "Obrazki",
    playersLabel: "Gracze",
    pairsN: (n) => `Pary: ${n}`,
    start: "Start",
    themes: { critters: "Stawowe stworzenia", garden: "Nad jeziorem", mixed: "Mix" },
    turns: "Ruchy",
    pairs: "Pary",
    time: "Czas",
    best: "Rekord",
    player: (n) => `Gracz ${n}`,
    you: "Ty",
    turnOf: (name) => `Ruch: ${name}`,
    board: "Plansza Memory",
    cardDown: (n) => `Karta ${n}, zakryta`,
    cardUp: (n, pic) => `Karta ${n}: ${pic}`,
    cardTaken: (n, pic, who) => `Karta ${n}: ${pic}, zdobyta przez ${who}`,
    pics: [
      "biedronka", "kaczka", "kaczątko", "karp koi", "żółw", "czapla", "ślimak", "ważka", "krab", "wydra", "szop", "zimorodek",
      "łabędź", "salamandra", "motyl", "nietoperz", "pszczoła", "sowa", "liść lilii wodnej", "lotos", "pałki wodne", "grzyb", "żołądź",
      "liść klonu", "mlecz", "muszelka", "łódka wiosłowa", "papierowa łódka", "spławik", "lampion", "księżyc", "słońce",
      "chmura deszczowa", "ognisko", "kotwica", "tęcza",
    ],
    hop: {
      soloStart: "Odkryj dowolne dwie karty. Zapamiętaj, co zobaczysz!",
      vsYouFirst: "Zaczynasz ty. Znajdź parę, a grasz dalej!",
      vsHopFirst: "Tym razem zaczynam ja. Patrz uważnie!",
      friendsStart: (name) => `${name} zaczyna. Odkryj dwie karty!`,
      resume: "Witaj z powrotem! Plansza wygląda tak samo jak wcześniej.",
      match: ["Para!", "Jest!", "Ładna para!", "Świetna pamięć!"],
      combo: (n) => `Pary z rzędu: ${n}!`,
      miss: ["To nie para. Zapamiętaj, gdzie są!", "Tak blisko! Zapamiętaj te dwie.", "Różne obrazki. Spróbuj jeszcze raz!"],
      last: "Ostatnia para!",
      hopThinking: ["Hmm, gdzie to było…", "Niech pomyślę…", "Na pewno to gdzieś było…"],
      hopMatch: (pic) => `Pamiętam, gdzie jest ${pic}!`,
      hopMiss: ["Ups, nie ta karta!", "Hmm, nie ta.", "Pamięć mi nasiąkła wodą!"],
      hopAgain: "Para! Gram dalej.",
      yourTurnAfterHop: "Twój ruch!",
      friendMatch: (who, pic) => `${who} znajduje: ${pic}! Gra dalej.`,
      passTo: (who) => `Brak pary. ${who}, twój ruch!`,
    },
    teach: {
      twin: (pic, ago) => `To ${pic}! Drugą taką kartę widać było właśnie tu. Ruchów temu: ${ago}.`,
      pair: (pic) => `Obie karty (${pic}) już znasz! Odkryj tę, a potem jej bliźniaczkę.`,
      fresh: "Nie znasz jeszcze żadnej pary. Odkryj kartę, której nikt nie widział: cokolwiek pokaże, czegoś się dowiesz.",
      noTwin: (pic) => `Pary do karty „${pic}” jeszcze nie ma. Odkryj kartę, której nikt nie widział: to może być ona!`,
      any: "Wszystkie karty już były odkryte. Zaufaj pamięci i spróbuj tej.",
    },
    end: {
      soloTitles: ["Plansza wyczyszczona!", "Świetna pamięć!", "Idealna pamięć!"],
      soloBody: (turns, time) => `Wszystkie pary znalezione. Ruchy: ${turns}, czas: ${time}.`,
      tie: "Remis!",
      tieBody: (n) => `Pierwsze miejsce jest wspólne. Pary u każdego: ${n}.`,
      winsWith: (who, n) => `${who} wygrywa! Pary: ${n}.`,
      hopWinsBody: (m, h) => `Pary: Hops ${h}, ty ${m}. Rewanż?`,
      youWinBody: (m, h) => `Pary: ty ${m}, Hops ${h}. Co za pamięć!`,
      newBoard: "Nowa plansza",
      change: "Zmień planszę",
      yourPairs: "Twoje pary",
      hopPairs: "Pary Hopsa",
    },
    daily: {
      intro: (n) => `Codziennie #${n}: dziś te same 12 par dla wszystkich. Wygrywa ten, kto zrobi najmniej ruchów!`,
      done: (turns, time) => `Dzisiejsza plansza gotowa. Ruchy: ${turns}, czas: ${time}. Możesz zagrać jeszcze raz dla zabawy; nowa będzie jutro.`,
      again: "Plansza treningowa",
    },
    online: {
      youMatch: "Para! Grasz dalej.",
      theyMatch: (who, pic) => `${who} znajduje: ${pic} i gra dalej.`,
      theyMiss: (who) => `${who} nie trafia. Zapamiętaj te dwie karty!`,
      youMiss: "To nie para. Zapamiętaj te dwie!",
      hopTakes: (who) => `${who} wychodzi z gry, więc przejmuję jego karty.`,
    },
  },
};
