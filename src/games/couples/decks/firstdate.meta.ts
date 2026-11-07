import type { DeckMeta } from "../types";

export const firstdate: DeckMeta = {
  id: "firstdate",
  kind: "talk",
  name: { en: "First Date Questions", es: "Preguntas para una primera cita", pt: "Perguntas para o primeiro encontro", tr: "İlk Buluşma Soruları", fr: "Questions pour un premier rendez-vous", de: "Fragen fürs erste Date" },
  slug: { en: "first-date-questions", es: "preguntas-para-una-primera-cita", pt: "perguntas-para-o-primeiro-encontro", tr: "ilk-bulusma-sorulari", fr: "questions-premier-rendez-vous", de: "fragen-fuers-erste-date" },
  blurb: {
    en: "Easy, fun and meaningful questions for getting to know someone new. Four packs, from icebreakers to something closer.",
    es: "Preguntas fáciles, divertidas y con sentido para conocer a alguien. Cuatro series, de romper el hielo a algo más cercano.",
    pt: "Perguntas leves, divertidas e com significado para conhecer alguém. Quatro pacotes, do quebra-gelo a algo mais próximo.",
    tr: "Yeni biriyle tanışmak için kolay, eğlenceli ve anlamlı sorular. Buzları eritenlerden yakınlaştıranlara dört paket.",
    fr: "Des questions faciles, drôles et sincères pour faire connaissance. Quatre packs, du brise-glace au plus intime.",
    de: "Leichte, lustige und ehrliche Fragen zum Kennenlernen. Vier Pakete, vom Eisbrecher bis zu persönlicheren Fragen.",
  },
  quickstart: {
    en: ["Take turns reading a card out loud.", "Both of you answer, as much or as little as you like.", "Follow what's interesting: ask why."],
    es: ["Turnaos para leer una carta en voz alta.", "Responded los dos, mucho o poco, como queráis.", "Tirad del hilo de lo que os interese: preguntad por qué."],
    pt: ["Revezem para ler uma carta em voz alta.", "Os dois respondem, muito ou pouco, como quiserem.", "Sigam o que for interessante: perguntem por quê."],
    tr: ["Sırayla bir kartı yüksek sesle okuyun.", "İkiniz de istediğiniz kadar cevap verin.", "İlginç gelenin peşinden gidin: nedenini sorun."],
    fr: ["Lisez une carte à voix haute, chacun son tour.", "Répondez tous les deux, autant que vous voulez.", "Suivez ce qui vous intéresse : demandez pourquoi."],
    de: ["Lest abwechselnd eine Karte laut vor.", "Antwortet beide, so viel oder so wenig ihr wollt.", "Bleibt bei dem, was spannend ist, und fragt nach."],
  },
  intro: {
    en: "Four packs of questions for a first date or any early get-to-know-you moment: light icebreakers, playful what-ifs, what matters to you, and a few sweet ones to end on. Pick a pack, read each card aloud and skip any you don't fancy.",
    es: "Cuatro series de preguntas para una primera cita o para cuando os estáis conociendo: rompehielos ligeros, hipótesis divertidas, lo que te importa y algunas tiernas para cerrar. Elegid una serie, leed cada carta en voz alta y saltaos las que no os apetezcan.",
    pt: "Quatro pacotes de perguntas para um primeiro encontro ou qualquer ocasião para se conhecerem melhor: quebra-gelos leves, hipóteses divertidas, o que importa para você e algumas fofas para fechar. Escolham um pacote, leiam cada carta em voz alta e pulem as que não quiserem.",
    tr: "İlk buluşma ya da tanışma faslının her anı için dört soru paketi: hafif buz kırıcılar, eğlenceli hayaller, senin için önemli olanlar ve sonda birkaç tatlı soru. Bir paket seçin, kartları yüksek sesle okuyun, canınız istemeyeni geçin.",
    fr: "Quatre packs de questions pour un premier rendez-vous ou tout moment où l'on fait connaissance : brise-glaces légers, « et si… ? » rigolos, ce qui compte pour vous et quelques questions douces pour finir. Choisissez un pack, lisez chaque carte à voix haute et passez celles qui ne vous disent rien.",
    de: "Vier Fragenpakete fürs erste Date oder jede andere Gelegenheit zum Kennenlernen: leichte Eisbrecher, verspielte Gedankenspiele, was euch wichtig ist und ein paar süße Fragen zum Schluss. Wählt ein Paket, lest jede Karte laut vor und überspringt, was euch nicht zusagt.",
  },
  hint: {
    en: "Read it out loud, then each give your answer.",
    es: "Léela en voz alta y responded cada uno a vuestra manera.",
    pt: "Leia em voz alta e deem cada um sua resposta.",
    tr: "Yüksek sesle oku, sonra ikiniz de cevap verin.",
    fr: "Lisez-la à voix haute, puis répondez chacun.",
    de: "Lies sie laut vor, dann antwortet ihr beide.",
  },
  packs: [
    {
      id: "fd_easy",
      name: { en: "Easy icebreakers", es: "Rompehielos fáciles", pt: "Quebra-gelos leves", tr: "Kolay buz kırıcılar", fr: "Brise-glaces faciles", de: "Leichte Eisbrecher" },
      eg: { en: "Work, weekends, food", es: "Trabajo, fines de semana, comida", pt: "Trabalho, fins de semana, comida", tr: "İş, hafta sonu, yemek", fr: "Travail, week-ends, cuisine", de: "Job, Wochenende, Essen" },
    },
    {
      id: "fd_fun",
      name: { en: "Fun and what-ifs", es: "Diversión e hipótesis", pt: "Diversão e hipóteses", tr: "Eğlence ve hayaller", fr: "Fun et hypothèses", de: "Spaß und Was-wäre-wenn" },
      eg: { en: "Playful hypotheticals", es: "Hipótesis divertidas", pt: "Hipóteses divertidas", tr: "Eğlenceli senaryolar", fr: "Des « et si… ? » rigolos", de: "Spielerische Gedankenspiele" },
    },
    {
      id: "fd_values",
      name: { en: "What matters", es: "Lo que importa", pt: "O que importa", tr: "Önemli olanlar", fr: "Ce qui compte", de: "Was zählt" },
      eg: { en: "Goals, time, communication", es: "Metas, tiempo, comunicación", pt: "Metas, tempo, comunicação", tr: "Hedefler, zaman, iletişim", fr: "Projets, temps, communication", de: "Ziele, Zeit, Kommunikation" },
    },
    {
      id: "fd_closer",
      name: { en: "Getting closer", es: "Más cerca", pt: "Mais perto", tr: "Yakınlaşma", fr: "Se rapprocher", de: "Näherkommen" },
      eg: { en: "Sweet and curious", es: "Tiernas y curiosas", pt: "Fofas e curiosas", tr: "Tatlı ve meraklı", fr: "Douces et curieuses", de: "Süß und neugierig" },
    },
  ],
  rounds: [10, 20],
  scene: { mark: "chat", c: ["#2b5a62", "#1b3d48", "#112a35"], glow: "rgba(255, 176, 140, 0.13)" },
};
