import type { Locale } from "@/lib/i18n";

export type BsStrings = {
  help: string;
  place: string;
  shuffle: string;
  start: string;
  yourLake: string;
  hopLake: string;
  hit: string;
  miss: string;
  sunk: string;
  boatsLeft: string;
  accuracy: string;
  shots: string;
  /** Online: the other player's lake. */
  theirLake: (name: string) => string;
  /** Online: lock in the fleet you arranged. */
  lockIn: string;
  /** Online: your fleet is locked in. */
  ready: string;
  placeOnline: (name: string) => string;
  waitPlace: (name: string) => string;
  youFirst: string;
  theyHit: (name: string) => string;
  theySunk: (name: string) => string;
};

export const bsStrings: Record<Locale, BsStrings> = {
  en: {
    help: "Hide your five boats, then take turns firing at Hop's lake. Tap a square to fire. A hit lets you fire again. Sink all of Hop's boats first to win.",
    place: "Here's your fleet. Shuffle until you like it, then start!",
    shuffle: "Shuffle boats",
    start: "Start battle",
    yourLake: "Your lake",
    hopLake: "Hop's lake",
    hit: "Hit! Fire again!",
    miss: "Splash, a miss.",
    sunk: "Sunk one! Fire again!",
    boatsLeft: "Boats left",
    accuracy: "Accuracy",
    shots: "Shots",
    theirLake: (n) => `${n}'s lake`,
    lockIn: "Ready!",
    ready: "Ready",
    placeOnline: (n) => `Hide your fleet from ${n}! Shuffle until you like it, then tap Ready.`,
    waitPlace: (n) => `Fleet hidden. Waiting for ${n} to hide theirs…`,
    youFirst: "Both fleets are hidden. You fire first!",
    theyHit: (n) => `${n} hit one of your boats! They fire again.`,
    theySunk: (n) => `Oh no, ${n} sank one of your boats!`,
  },
  es: {
    help: "Esconde tus cinco barcos y dispara por turnos al lago de Hop. Toca una casilla para disparar. Si aciertas, vuelves a disparar. Hunde todos los barcos de Hop primero para ganar.",
    place: "Esta es tu flota. Mezcla hasta que te guste y ¡a jugar!",
    shuffle: "Mezclar barcos",
    start: "Empezar batalla",
    yourLake: "Tu lago",
    hopLake: "Lago de Hop",
    hit: "¡Tocado! ¡Dispara otra vez!",
    miss: "Splash, agua.",
    sunk: "¡Hundido! ¡Dispara otra vez!",
    boatsLeft: "Barcos",
    accuracy: "Precisión",
    shots: "Disparos",
    theirLake: (n) => `Lago de ${n}`,
    lockIn: "¡Listo!",
    ready: "Listo",
    placeOnline: (n) => `¡Esconde tu flota de ${n}! Mezcla hasta que te guste y toca Listo.`,
    waitPlace: (n) => `Flota escondida. Esperando a que ${n} esconda la suya…`,
    youFirst: "Las dos flotas están escondidas. ¡Disparas tú primero!",
    theyHit: (n) => `¡${n} ha tocado uno de tus barcos! Vuelve a disparar.`,
    theySunk: (n) => `¡Ay, ${n} te ha hundido un barco!`,
  },
  pt: {
    help: "Esconda seus cinco barcos e atire em turnos no lago do Hop. Toque num quadrado para atirar. Acertou? Atire de novo. Afunde todos os barcos do Hop primeiro para vencer.",
    place: "Esta é a sua frota. Embaralhe até gostar e comece!",
    shuffle: "Embaralhar barcos",
    start: "Começar batalha",
    yourLake: "Seu lago",
    hopLake: "Lago do Hop",
    hit: "Acertou! Atire de novo!",
    miss: "Splash, água.",
    sunk: "Afundou um! Atire de novo!",
    boatsLeft: "Barcos",
    accuracy: "Precisão",
    shots: "Tiros",
    theirLake: (n) => `Lago de ${n}`,
    lockIn: "Pronto!",
    ready: "Pronto",
    placeOnline: (n) => `Esconda sua frota de ${n}! Embaralhe até gostar e toque em Pronto.`,
    waitPlace: (n) => `Frota escondida. Esperando ${n} esconder a dele…`,
    youFirst: "As duas frotas estão escondidas. Você atira primeiro!",
    theyHit: (n) => `${n} acertou um barco seu! Atira de novo.`,
    theySunk: (n) => `Ah não, ${n} afundou um barco seu!`,
  },
  tr: {
    help: "Beş gemini sakla, sonra sırayla Hop'un gölüne ateş et. Ateş etmek için bir kareye dokun. İsabet ettirirsen tekrar ateş edersin. Hop'un bütün gemilerini önce batıran kazanır.",
    place: "İşte filon. Beğenene kadar karıştır, sonra başla!",
    shuffle: "Gemileri karıştır",
    start: "Savaşı başlat",
    yourLake: "Senin gölün",
    hopLake: "Hop'un gölü",
    hit: "İsabet! Tekrar ateş et!",
    miss: "Şlap, ıska.",
    sunk: "Bir gemi battı! Tekrar ateş et!",
    boatsLeft: "Kalan gemi",
    accuracy: "İsabet oranı",
    shots: "Atış",
    theirLake: (n) => `${n} gölü`,
    lockIn: "Hazırım!",
    ready: "Hazır",
    placeOnline: (n) => `Filonu ${n} görmeden sakla! Beğenene kadar karıştır, sonra Hazırım'a dokun.`,
    waitPlace: (n) => `Filon saklandı. ${n} kendi filosunu saklıyor…`,
    youFirst: "İki filo da saklandı. İlk atış senin!",
    theyHit: (n) => `${n} gemilerinden birini vurdu! Tekrar ateş ediyor.`,
    theySunk: (n) => `Eyvah, ${n} gemilerinden birini batırdı!`,
  },
  fr: {
    help: "Cachez vos cinq bateaux, puis tirez chacun votre tour sur le lac de Hop. Touchez une case pour tirer. Touché ? Vous rejouez. Coulez tous les bateaux de Hop en premier pour gagner.",
    place: "Voici votre flotte. Mélangez jusqu'à ce qu'elle vous plaise, puis lancez !",
    shuffle: "Mélanger les bateaux",
    start: "Lancer la bataille",
    yourLake: "Votre lac",
    hopLake: "Lac de Hop",
    hit: "Touché ! Rejouez !",
    miss: "Plouf, raté.",
    sunk: "Coulé ! Rejouez !",
    boatsLeft: "Bateaux",
    accuracy: "Précision",
    shots: "Tirs",
    theirLake: (n) => `Lac de ${n}`,
    lockIn: "Prêt !",
    ready: "Prêt",
    placeOnline: (n) => `Cachez votre flotte à ${n} ! Mélangez jusqu'à ce qu'elle vous plaise, puis touchez Prêt.`,
    waitPlace: (n) => `Flotte cachée. On attend que ${n} cache la sienne…`,
    youFirst: "Les deux flottes sont cachées. À vous de tirer en premier !",
    theyHit: (n) => `${n} a touché un de vos bateaux ! Il rejoue.`,
    theySunk: (n) => `Aïe, ${n} a coulé un de vos bateaux !`,
  },
  de: {
    help: "Versteck deine fünf Boote und schieß abwechselnd auf Hops See. Tippe ein Feld an, um zu schießen. Bei einem Treffer darfst du noch mal. Versenke zuerst alle Boote von Hop, um zu gewinnen.",
    place: "Das ist deine Flotte. Misch, bis sie dir gefällt, dann los!",
    shuffle: "Boote mischen",
    start: "Schlacht starten",
    yourLake: "Dein See",
    hopLake: "Hops See",
    hit: "Treffer! Noch mal!",
    miss: "Platsch, daneben.",
    sunk: "Versenkt! Noch mal!",
    boatsLeft: "Boote übrig",
    accuracy: "Trefferquote",
    shots: "Schüsse",
    theirLake: (n) => `${n}s See`,
    lockIn: "Fertig!",
    ready: "Fertig",
    placeOnline: (n) => `Versteck deine Flotte vor ${n}! Misch, bis sie dir gefällt, dann tippe auf Fertig.`,
    waitPlace: (n) => `Flotte versteckt. Warte, bis ${n} auch so weit ist…`,
    youFirst: "Beide Flotten sind versteckt. Du schießt zuerst!",
    theyHit: (n) => `${n} hat eins deiner Boote getroffen und darf noch mal!`,
    theySunk: (n) => `Oh nein, ${n} hat eins deiner Boote versenkt!`,
  },
};
