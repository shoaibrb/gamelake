import type { DeckMeta } from "../types";

export const fallinlove: DeckMeta = {
  id: "fallinlove",
  kind: "talk",
  name: { en: "36 Questions to Fall in Love", es: "36 preguntas para enamorarse", pt: "36 perguntas para se apaixonar", tr: "Âşık Olmak İçin 36 Soru", fr: "36 questions pour tomber amoureux", de: "36 Fragen zum Verlieben", pl: "36 pytań do zakochania" },
  slug: { en: "36-questions-to-fall-in-love", es: "36-preguntas-para-enamorarse", pt: "36-perguntas-para-se-apaixonar", tr: "asik-olmak-icin-36-soru", fr: "36-questions-pour-tomber-amoureux", de: "36-fragen-zum-verlieben", pl: "36-pytan-do-zakochania" },
  blurb: {
    en: "The famous 36 questions, one card at a time. Three sets that take you from small talk to something real.",
    es: "Las famosas 36 preguntas, carta a carta. Tres series que los llevan de la charla ligera a algo de verdad.",
    pt: "As famosas 36 perguntas, uma carta de cada vez. Três séries que vão da conversa leve a algo de verdade.",
    tr: "Ünlü 36 soru, her seferinde bir kart. Havadan sudan sohbetten gerçek bir yakınlığa uzanan üç set.",
    fr: "Les célèbres 36 questions, une carte à la fois. Trois séries qui mènent des banalités aux vraies confidences.",
    de: "Die berühmten 36 Fragen, Karte für Karte. Drei Sets, die euch vom Smalltalk zu echter Nähe führen.",
    pl: "Słynne 36 pytań, jedna karta po drugiej. Trzy zestawy, które prowadzą od zwykłej pogawędki do prawdziwej rozmowy.",
  },
  quickstart: {
    en: ["Take turns reading each card out loud.", "Both of you answer, as openly as you like.", "Go in order: the questions get deeper as you go."],
    es: ["Túrnense para leer cada carta en voz alta.", "Respondan los dos, con toda la sinceridad que quieran.", "Sigan el orden: las preguntas van ganando profundidad."],
    pt: ["Revezem para ler cada carta em voz alta.", "Os dois respondem, com a sinceridade que quiserem.", "Sigam a ordem: as perguntas ficam mais profundas."],
    tr: ["Her kartı sırayla yüksek sesle okuyun.", "İkiniz de istediğiniz kadar açık cevap verin.", "Sırayı bozmayın: sorular giderek derinleşir."],
    fr: ["Lisez chaque carte à voix haute, chacun son tour.", "Répondez tous les deux, aussi sincèrement que vous voulez.", "Suivez l'ordre : les questions deviennent plus profondes."],
    de: ["Lest abwechselnd jede Karte laut vor.", "Antwortet beide, so offen ihr möchtet.", "Haltet die Reihenfolge ein: Die Fragen werden immer persönlicher."],
    pl: ["Czytajcie karty na głos, na zmianę.", "Oboje odpowiadacie, tak szczerze, jak chcecie.", "Idźcie po kolei: pytania z czasem robią się głębsze."],
  },
  intro: {
    en: "The 36 questions made famous by a psychology study on closeness, in three sets of twelve. Read each card aloud, answer it, and move on. Play them in order.",
    es: "Las 36 preguntas que hizo famosas un estudio de psicología sobre la cercanía, en tres series de doce. Lean cada carta en voz alta, respóndanla y sigan. Júguenlas en orden.",
    pt: "As 36 perguntas que ficaram famosas por um estudo de psicologia sobre proximidade, em três séries de doze. Leiam cada carta em voz alta, respondam e sigam em frente, sempre na ordem.",
    tr: "Yakınlık üzerine bir psikoloji çalışmasıyla ünlenen 36 soru, on ikişer sorudan oluşan üç sette. Her kartı yüksek sesle okuyun, cevaplayın ve sonrakine geçin. Sırayı bozmadan oynayın.",
    fr: "Les 36 questions rendues célèbres par une étude de psychologie sur l'intimité, en trois séries de douze. Lisez chaque carte à voix haute, répondez et passez à la suite. Dans l'ordre.",
    de: "Die 36 Fragen, die durch eine psychologische Studie über Nähe berühmt wurden, in drei Sets zu je zwölf. Lest jede Karte laut vor, beantwortet sie beide und geht der Reihe nach weiter.",
    pl: "36 pytań, które zyskały sławę dzięki badaniu psychologicznemu o bliskości, w trzech zestawach po dwanaście. Przeczytaj kartę na głos, odpowiedz i idź dalej. Graj po kolei.",
  },
  hint: {
    en: "Read it out loud, then each give your answer.",
    es: "Léela en voz alta y respondan cada uno a su manera.",
    pt: "Leia em voz alta e deem cada um sua resposta.",
    tr: "Yüksek sesle oku, sonra ikiniz de cevap verin.",
    fr: "Lisez-la à voix haute, puis répondez chacun.",
    de: "Lies sie laut vor, dann antwortet ihr beide.",
    pl: "Przeczytaj na głos, a potem odpowiedzcie oboje.",
  },
  fixed: true,
  packs: [
    {
      id: "fl_1",
      name: { en: "Set I", es: "Serie I", pt: "Série I", tr: "Set I", fr: "Série I", de: "Set I", pl: "Zestaw I" },
      eg: { en: "Warming up", es: "Para entrar en calor", pt: "Aquecendo", tr: "Isınma", fr: "Pour s'échauffer", de: "Aufwärmen", pl: "Na rozgrzewkę" },
    },
    {
      id: "fl_2",
      name: { en: "Set II", es: "Serie II", pt: "Série II", tr: "Set II", fr: "Série II", de: "Set II", pl: "Zestaw II" },
      eg: { en: "Getting closer", es: "Más cerca", pt: "Chegando mais perto", tr: "Yakınlaşma", fr: "Se rapprocher", de: "Näherkommen", pl: "Coraz bliżej" },
    },
    {
      id: "fl_3",
      name: { en: "Set III", es: "Serie III", pt: "Série III", tr: "Set III", fr: "Série III", de: "Set III", pl: "Zestaw III" },
      eg: { en: "Going deep", es: "Ir a fondo", pt: "Indo fundo", tr: "Derine inmek", fr: "Aller au fond", de: "In die Tiefe", pl: "Na głębię" },
    },
  ],
  rounds: [36],
  scene: { mark: "question", c: ["#4a2740", "#33192e", "#221222"], glow: "rgba(255, 122, 162, 0.12)" },
};
