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
  hop: { start: string; merge: string[]; big: (v: number) => string; tight: string };
};

export const g2048Strings: Record<Locale, G2048Strings> = {
  en: {
    help: "Swipe (or use the arrow keys) to slide every tile. Two equal tiles that touch merge into one. Reach 2048!",
    best: "Best",
    undo: "Undo",
    keepGoing: "Keep going",
    reached: (v) => `You made ${v}!`,
    reachedBody: "Brilliant. Keep sliding for an even bigger tile, or start fresh.",
    over: "No moves left",
    overBody: "The board is full. Have another go?",
    hop: { start: "Slide the tiles and merge the twins!", merge: ["Splish, merged!", "Nice one!", "Ribbit!"], big: (v) => `Whoa, a ${v}!`, tight: "Careful, the pond is getting crowded!" },
  },
  es: {
    help: "Desliza (o usa las flechas) para mover todas las fichas. Dos fichas iguales que se tocan se unen en una. ¡Llega a 2048!",
    best: "Récord",
    undo: "Deshacer",
    keepGoing: "Seguir",
    reached: (v) => `¡Llegaste a ${v}!`,
    reachedBody: "Genial. Sigue deslizando para una ficha aún mayor, o empieza de nuevo.",
    over: "No quedan movimientos",
    overBody: "El tablero está lleno. ¿Otra partida?",
    hop: { start: "¡Desliza las fichas y une las gemelas!", merge: ["¡Splash, unidas!", "¡Muy bien!", "¡Croac!"], big: (v) => `¡Uau, un ${v}!`, tight: "¡Cuidado, el estanque se llena!" },
  },
  pt: {
    help: "Deslize (ou use as setas) para mover todas as peças. Duas peças iguais que se encostam viram uma só. Chegue a 2048!",
    best: "Recorde",
    undo: "Desfazer",
    keepGoing: "Continuar",
    reached: (v) => `Você fez ${v}!`,
    reachedBody: "Demais. Continue deslizando por uma peça ainda maior, ou comece de novo.",
    over: "Sem jogadas",
    overBody: "O tabuleiro encheu. Mais uma?",
    hop: { start: "Deslize as peças e junte as gêmeas!", merge: ["Splash, juntou!", "Boa!", "Croac!"], big: (v) => `Uau, um ${v}!`, tight: "Cuidado, a lagoa está lotando!" },
  },
  tr: {
    help: "Bütün taşları kaydırmak için parmağını kaydır (ya da ok tuşlarını kullan). Dokunan iki eş taş birleşir. 2048'e ulaş!",
    best: "En iyi",
    undo: "Geri al",
    keepGoing: "Devam et",
    reached: (v) => `${v} yaptın!`,
    reachedBody: "Harika. Daha büyük bir taş için devam et ya da yeniden başla.",
    over: "Hamle kalmadı",
    overBody: "Tahta doldu. Bir daha?",
    hop: { start: "Taşları kaydır, ikizleri birleştir!", merge: ["Şlap, birleşti!", "Güzel!", "Vırak!"], big: (v) => `Vay, bir ${v}!`, tight: "Dikkat, gölet doluyor!" },
  },
  fr: {
    help: "Glissez (ou utilisez les flèches) pour déplacer toutes les tuiles. Deux tuiles identiques qui se touchent fusionnent. Atteignez 2048 !",
    best: "Record",
    undo: "Annuler",
    keepGoing: "Continuer",
    reached: (v) => `Vous avez fait ${v} !`,
    reachedBody: "Bravo. Continuez pour une tuile encore plus grande, ou recommencez.",
    over: "Plus de coups",
    overBody: "La grille est pleine. Une autre partie ?",
    hop: { start: "Glissez les tuiles et fusionnez les jumelles !", merge: ["Plouf, fusionnées !", "Bien joué !", "Croâ !"], big: (v) => `Waouh, un ${v} !`, tight: "Attention, la mare se remplit !" },
  },
  de: {
    help: "Wische (oder nutze die Pfeiltasten), um alle Steine zu schieben. Zwei gleiche Steine, die sich berühren, verschmelzen. Erreiche 2048!",
    best: "Rekord",
    undo: "Zurück",
    keepGoing: "Weiterspielen",
    reached: (v) => `Du hast ${v} geschafft!`,
    reachedBody: "Stark. Schieb weiter für einen noch größeren Stein oder fang neu an.",
    over: "Keine Züge mehr",
    overBody: "Das Brett ist voll. Noch eine Runde?",
    hop: { start: "Schieb die Steine und vereine die Zwillinge!", merge: ["Platsch, vereint!", "Gut gemacht!", "Quak!"], big: (v) => `Wow, eine ${v}!`, tight: "Vorsicht, der Teich wird voll!" },
  },
};
