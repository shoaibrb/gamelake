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
  },
};
