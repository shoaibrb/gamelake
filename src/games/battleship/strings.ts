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
  },
};
