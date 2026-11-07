import type { DeckMeta } from "../types";

export const fallinlove: DeckMeta = {
  id: "fallinlove",
  kind: "talk",
  name: { en: "36 Questions to Fall in Love", es: "36 preguntas para enamorarse", pt: "36 perguntas para se apaixonar", tr: "Âşık Olmak İçin 36 Soru", fr: "36 questions pour tomber amoureux", de: "36 Fragen zum Verlieben" },
  slug: { en: "36-questions-to-fall-in-love", es: "36-preguntas-para-enamorarse", pt: "36-perguntas-para-se-apaixonar", tr: "asik-olmak-icin-36-soru", fr: "36-questions-pour-tomber-amoureux", de: "36-fragen-zum-verlieben" },
  blurb: {
    en: "The famous 36 questions, one card at a time. Three sets that take you from small talk to something real.",
    es: "Las famosas 36 preguntas, carta a carta. Tres series que os llevan de la charla ligera a algo de verdad.",
    pt: "As famosas 36 perguntas, uma carta de cada vez. Três séries que vão da conversa leve a algo de verdade.",
    tr: "Ünlü 36 soru, her seferinde bir kart. Havadan sudan sohbetten gerçek bir yakınlığa uzanan üç set.",
    fr: "Les célèbres 36 questions, une carte à la fois. Trois séries qui mènent des banalités aux vraies confidences.",
    de: "Die berühmten 36 Fragen, Karte für Karte. Drei Sets, die euch vom Smalltalk zu echter Nähe führen.",
  },
  quickstart: {
    en: ["Take turns reading each card out loud.", "Both of you answer, as openly as you like.", "Go in order: the questions get deeper as you go."],
    es: ["Turnaos para leer cada carta en voz alta.", "Responded los dos, con toda la sinceridad que queráis.", "Seguid el orden: las preguntas van ganando profundidad."],
    pt: ["Revezem para ler cada carta em voz alta.", "Os dois respondem, com a sinceridade que quiserem.", "Sigam a ordem: as perguntas ficam mais profundas."],
    tr: ["Her kartı sırayla yüksek sesle okuyun.", "İkiniz de istediğiniz kadar açık cevap verin.", "Sırayı bozmayın: sorular giderek derinleşir."],
    fr: ["Lisez chaque carte à voix haute, chacun son tour.", "Répondez tous les deux, aussi sincèrement que vous voulez.", "Suivez l'ordre : les questions deviennent plus profondes."],
    de: ["Lest abwechselnd jede Karte laut vor.", "Antwortet beide, so offen ihr möchtet.", "Haltet die Reihenfolge ein: Die Fragen werden immer persönlicher."],
  },
  intro: {
    en: "The 36 questions made famous by a psychology study on closeness, in three sets of twelve. Read each card aloud, answer it, and move on. Play them in order.",
    es: "Las 36 preguntas que hizo famosas un estudio de psicología sobre la cercanía, en tres series de doce. Leed cada carta en voz alta, respondedla y seguid. Jugadlas en orden.",
    pt: "As 36 perguntas que ficaram famosas por um estudo de psicologia sobre proximidade, em três séries de doze. Leiam cada carta em voz alta, respondam e sigam em frente, sempre na ordem.",
    tr: "Yakınlık üzerine bir psikoloji çalışmasıyla ünlenen 36 soru, on ikişer sorudan oluşan üç sette. Her kartı yüksek sesle okuyun, cevaplayın ve sonrakine geçin. Sırayı bozmadan oynayın.",
    fr: "Les 36 questions rendues célèbres par une étude de psychologie sur l'intimité, en trois séries de douze. Lisez chaque carte à voix haute, répondez et passez à la suite. Dans l'ordre.",
    de: "Die 36 Fragen, die durch eine psychologische Studie über Nähe berühmt wurden, in drei Sets zu je zwölf. Lest jede Karte laut vor, beantwortet sie beide und geht der Reihe nach weiter.",
  },
  hint: {
    en: "Read it out loud, then each give your answer.",
    es: "Léela en voz alta y responded cada uno a vuestra manera.",
    pt: "Leia em voz alta e deem cada um sua resposta.",
    tr: "Yüksek sesle oku, sonra ikiniz de cevap verin.",
    fr: "Lisez-la à voix haute, puis répondez chacun.",
    de: "Lies sie laut vor, dann antwortet ihr beide.",
  },
  fixed: true,
  packs: [
    {
      id: "fl_1",
      name: { en: "Set I", es: "Serie I", pt: "Série I", tr: "Set I", fr: "Série I", de: "Set I" },
      eg: { en: "Warming up", es: "Para entrar en calor", pt: "Aquecendo", tr: "Isınma", fr: "Pour s'échauffer", de: "Aufwärmen" },
    },
    {
      id: "fl_2",
      name: { en: "Set II", es: "Serie II", pt: "Série II", tr: "Set II", fr: "Série II", de: "Set II" },
      eg: { en: "Getting closer", es: "Más cerca", pt: "Chegando mais perto", tr: "Yakınlaşma", fr: "Se rapprocher", de: "Näherkommen" },
    },
    {
      id: "fl_3",
      name: { en: "Set III", es: "Serie III", pt: "Série III", tr: "Set III", fr: "Série III", de: "Set III" },
      eg: { en: "Going deep", es: "Ir a fondo", pt: "Indo fundo", tr: "Derine inmek", fr: "Aller au fond", de: "In die Tiefe" },
    },
  ],
  rounds: [36],
  scene: { mark: "question", c: ["#4a2740", "#33192e", "#221222"], glow: "rgba(255, 122, 162, 0.12)" },
};
