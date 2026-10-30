import type { Locale } from "@/lib/i18n";

export type BubbleStrings = {
  help: string;
  bubbles: string;
  dropIn: string;
  swap: string;
  next: string;
  winTitle: string;
  winBody: string;
  loseTitle: string;
  loseBody: string;
  shots: string;
  hop: {
    start: string[];
    pop: string[];
    drop: (n: number) => string;
    warn: (n: number) => string;
    ceiling: string;
    close: string;
    swap: string;
    tip: string[];
    few: (n: number) => string;
    win: string;
    lost: string;
  };
};

export const bubbleStrings: Record<Locale, BubbleStrings> = {
  en: {
    help: "Drag to aim, let go to shoot. Match 3 of a colour to pop them. Tap the launcher to swap bubbles.",
    bubbles: "Bubbles",
    dropIn: "Shots until the ceiling drops",
    swap: "Swap",
    next: "Next",
    winTitle: "Pond cleared!",
    winBody: "Every bubble popped. Ready for a fresh pond?",
    loseTitle: "Too low!",
    loseBody: "The bubbles crossed the line. Have another go?",
    shots: "Shots",
    hop: {
      start: [
        "Aim, let go, splash!",
        "Match three to pop them!",
        "Pop the bubbles before they reach me!",
      ],
      pop: ["Pop!", "Splish!", "Nice shot!", "Bubbly!"],
      drop: (n) => `Timber! ${n} bubbles fell!`,
      warn: (n) =>
        n === 1
          ? "Careful: the ceiling drops after this shot!"
          : `The ceiling drops in ${n} shots.`,
      ceiling: "Whoa, the ceiling came down a row!",
      close: "Eek, they're getting close to the line!",
      swap: "Swapped! Use the one that fits.",
      tip: [
        "Try bouncing off the wall!",
        "Hit the bubbles holding up a big bunch.",
        "No match? Tap the launcher to swap.",
      ],
      few: (n) => `Only ${n} left. Finish them off!`,
      win: "Ribbit! You cleared the pond!",
      lost: "Oh no, they reached the line!",
    },
  },
  es: {
    help: "Arrastra para apuntar y suelta para disparar. Junta 3 del mismo color para explotarlas. Toca el lanzador para cambiar de burbuja.",
    bubbles: "Burbujas",
    dropIn: "Disparos hasta que baje el techo",
    swap: "Cambiar",
    next: "Siguiente",
    winTitle: "¡Estanque limpio!",
    winBody: "Explotaste todas las burbujas. ¿Otro estanque?",
    loseTitle: "¡Demasiado abajo!",
    loseBody: "Las burbujas cruzaron la línea. ¿Lo intentas otra vez?",
    shots: "Disparos",
    hop: {
      start: [
        "¡Apunta, suelta y splash!",
        "¡Junta tres para explotarlas!",
        "¡Explótalas antes de que lleguen a mí!",
      ],
      pop: ["¡Pop!", "¡Splash!", "¡Buen tiro!", "¡Burbujeante!"],
      drop: (n) => `¡Cayeron ${n} burbujas!`,
      warn: (n) =>
        n === 1
          ? "¡Ojo: el techo baja después de este disparo!"
          : `El techo baja en ${n} disparos.`,
      ceiling: "¡Uy, el techo bajó una fila!",
      close: "¡Ay, se están acercando a la línea!",
      swap: "¡Cambiada! Usa la que encaje.",
      tip: [
        "¡Prueba a rebotar en la pared!",
        "Dale a las burbujas que sostienen un grupo grande.",
        "¿No encaja? Toca el lanzador para cambiar.",
      ],
      few: (n) => `Solo quedan ${n}. ¡Remátalas!`,
      win: "¡Croac! ¡Limpiaste el estanque!",
      lost: "¡Oh, no! Llegaron a la línea.",
    },
  },
  pt: {
    help: "Arraste para mirar e solte para atirar. Junte 3 da mesma cor para estourar. Toque no lançador para trocar a bolinha.",
    bubbles: "Bolinhas",
    dropIn: "Tiros até o teto descer",
    swap: "Trocar",
    next: "Próxima",
    winTitle: "Lagoa limpa!",
    winBody: "Você estourou todas as bolinhas. Mais uma lagoa?",
    loseTitle: "Baixo demais!",
    loseBody: "As bolinhas passaram da linha. Tenta de novo?",
    shots: "Tiros",
    hop: {
      start: [
        "Mire, solte e splash!",
        "Junte três para estourar!",
        "Estoure tudo antes que cheguem em mim!",
      ],
      pop: ["Pop!", "Splash!", "Belo tiro!", "Que bolha!"],
      drop: (n) => `Lá vão ${n} bolinhas!`,
      warn: (n) =>
        n === 1
          ? "Cuidado: o teto desce depois deste tiro!"
          : `O teto desce em ${n} tiros.`,
      ceiling: "Opa, o teto desceu uma fileira!",
      close: "Ih, estão chegando perto da linha!",
      swap: "Trocou! Use a que encaixa.",
      tip: [
        "Tente quicar na parede!",
        "Acerte as bolinhas que seguram um grupo grande.",
        "Não combina? Toque no lançador para trocar.",
      ],
      few: (n) => `Só faltam ${n}. Acaba com elas!`,
      win: "Croac! Você limpou a lagoa!",
      lost: "Ah não, elas chegaram na linha!",
    },
  },
  tr: {
    help: "Nişan almak için sürükle, atmak için bırak. Aynı renkten 3 tane birleştir, patlasınlar. Balonu değiştirmek için fırlatıcıya dokun.",
    bubbles: "Balonlar",
    dropIn: "Tavan inene kadar kalan atış",
    swap: "Değiştir",
    next: "Sıradaki",
    winTitle: "Göl temizlendi!",
    winBody: "Bütün balonları patlattın. Yeni bir göle hazır mısın?",
    loseTitle: "Çok aşağıda!",
    loseBody: "Balonlar çizgiyi geçti. Bir daha dene?",
    shots: "Atış",
    hop: {
      start: [
        "Nişan al, bırak, şap!",
        "Üç tane birleştir, patlasınlar!",
        "Bana ulaşmadan patlat onları!",
      ],
      pop: ["Pat!", "Şap!", "Güzel atış!", "Köpük köpük!"],
      drop: (n) => `Hop! ${n} balon düştü!`,
      warn: (n) =>
        n === 1
          ? "Dikkat: bu atıştan sonra tavan iniyor!"
          : `Tavan ${n} atış sonra iniyor.`,
      ceiling: "Vay, tavan bir sıra indi!",
      close: "Eyvah, çizgiye yaklaşıyorlar!",
      swap: "Değişti! Uyanı kullan.",
      tip: [
        "Duvardan sektirmeyi dene!",
        "Büyük bir grubu tutan balonları vur.",
        "Uymuyor mu? Değiştirmek için fırlatıcıya dokun.",
      ],
      few: (n) => `Sadece ${n} tane kaldı. Bitir onları!`,
      win: "Vrak! Gölü temizledin!",
      lost: "Olamaz, çizgiye ulaştılar!",
    },
  },
  fr: {
    help: "Glissez pour viser, relâchez pour tirer. Réunissez 3 bulles d'une couleur pour les éclater. Touchez le lanceur pour échanger les bulles.",
    bubbles: "Bulles",
    dropIn: "Tirs avant que le plafond descende",
    swap: "Échanger",
    next: "Suivante",
    winTitle: "Étang nettoyé !",
    winBody: "Toutes les bulles ont éclaté. Un nouvel étang ?",
    loseTitle: "Trop bas !",
    loseBody: "Les bulles ont franchi la ligne. On réessaie ?",
    shots: "Tirs",
    hop: {
      start: [
        "Visez, relâchez, plouf !",
        "Trois de la même couleur, et ça éclate !",
        "Éclatez-les avant qu'elles n'arrivent jusqu'à moi !",
      ],
      pop: ["Pop !", "Plouf !", "Joli tir !", "Pétillant !"],
      drop: (n) => `Et hop, ${n} bulles tombent !`,
      warn: (n) =>
        n === 1
          ? "Attention : le plafond descend après ce tir !"
          : `Le plafond descend dans ${n} tirs.`,
      ceiling: "Oh, le plafond est descendu d'une rangée !",
      close: "Aïe, elles s'approchent de la ligne !",
      swap: "Échangée ! Prenez celle qui va.",
      tip: [
        "Essayez de rebondir sur le bord !",
        "Visez les bulles qui retiennent un gros groupe.",
        "Pas de paire ? Touchez le lanceur pour échanger.",
      ],
      few: (n) => `Plus que ${n}. Finissez-les !`,
      win: "Croâ ! Vous avez nettoyé l'étang !",
      lost: "Oh non, elles ont atteint la ligne !",
    },
  },
  de: {
    help: "Ziehen zum Zielen, loslassen zum Schießen. Drei gleiche Farben platzen. Tippe auf die Schleuder, um die Blasen zu tauschen.",
    bubbles: "Blasen",
    dropIn: "Schüsse, bis die Decke sinkt",
    swap: "Tauschen",
    next: "Nächste",
    winTitle: "Teich geleert!",
    winBody: "Alle Blasen sind geplatzt. Noch ein Teich?",
    loseTitle: "Zu tief!",
    loseBody: "Die Blasen haben die Linie erreicht. Noch mal?",
    shots: "Schüsse",
    hop: {
      start: [
        "Zielen, loslassen, platsch!",
        "Drei gleiche, und sie platzen!",
        "Lass sie platzen, bevor sie bei mir sind!",
      ],
      pop: ["Plopp!", "Platsch!", "Guter Schuss!", "Sprudelig!"],
      drop: (n) => `Und runter! ${n} Blasen fallen!`,
      warn: (n) =>
        n === 1
          ? "Achtung: Nach diesem Schuss sinkt die Decke!"
          : `Die Decke sinkt in ${n} Schüssen.`,
      ceiling: "Huch, die Decke ist eine Reihe tiefer!",
      close: "Oje, sie kommen der Linie nahe!",
      swap: "Getauscht! Nimm die passende.",
      tip: [
        "Versuch's mal über die Wand!",
        "Triff die Blasen, an denen ein großer Haufen hängt.",
        "Keine passende? Tippe auf die Schleuder zum Tauschen.",
      ],
      few: (n) => `Nur noch ${n}. Mach sie fertig!`,
      win: "Quak! Du hast den Teich geleert!",
      lost: "Oh nein, sie haben die Linie erreicht!",
    },
  },
};
