import type { DeckMeta } from "../types";

export const memories: DeckMeta = {
  id: "memories",
  kind: "talk",
  name: { en: "Our Story: Memory Lane", es: "Nuestra historia: recuerdos", pt: "Nossa história: memórias", tr: "Hikâyemiz: Anılar", fr: "Notre histoire : souvenirs", de: "Unsere Geschichte: Erinnerungen" },
  slug: {
    en: "relationship-anniversary-questions",
    es: "preguntas-de-aniversario-de-pareja",
    pt: "perguntas-de-aniversario-de-namoro",
    tr: "iliski-yildonumu-sorulari",
    fr: "questions-anniversaire-de-couple",
    de: "fragen-zum-jahrestag-fuer-paare",
  },
  blurb: {
    en: "Remember when? 80 cards about how you met, your best moments and what's ahead. Perfect for anniversaries.",
    es: "¿Te acuerdas? 80 cartas sobre cómo os conocisteis, vuestros mejores momentos y lo que está por venir. Ideal para aniversarios.",
    pt: "Lembra quando? 80 cartas sobre como se conheceram, seus melhores momentos e o futuro. Ótimo para aniversários.",
    tr: "Hatırlıyor musun? Tanışmanız, en güzel anlarınız ve geleceğiniz hakkında 80 kart. Yıl dönümleri için ideal.",
    fr: "Tu te souviens ? 80 cartes sur votre rencontre, vos plus beaux moments et la suite. Idéal pour un anniversaire.",
    de: "Weißt du noch? 80 Karten über euer Kennenlernen, schönste Momente und die Zukunft. Perfekt für Jahrestage.",
  },
  quickstart: {
    en: ["Take turns reading a memory card out loud.", "Both of you tell your side of the story.", "Notice what you remembered differently."],
    es: ["Turnaos para leer una carta de recuerdos en voz alta.", "Contad los dos vuestra versión de la historia.", "Fijaos en lo que recordáis de forma distinta."],
    pt: ["Revezem para ler uma carta de memórias em voz alta.", "Os dois contam a sua versão da história.", "Reparem no que lembraram de forma diferente."],
    tr: ["Sırayla bir anı kartını yüksek sesle okuyun.", "İkiniz de hikâyeyi kendi gözünüzden anlatın.", "Neleri farklı hatırladığınıza dikkat edin."],
    fr: ["Lisez à tour de rôle une carte souvenir à voix haute.", "Chacun raconte sa version de l'histoire.", "Remarquez ce dont vous vous souvenez différemment."],
    de: ["Lest abwechselnd eine Erinnerungskarte laut vor.", "Erzählt beide eure Seite der Geschichte.", "Achtet darauf, woran ihr euch anders erinnert."],
  },
  intro: {
    en: "A trip down memory lane, one card at a time. Read each card aloud and tell your side of the story. Great for anniversaries and Valentine's Day.",
    es: "Un paseo por los recuerdos, carta a carta. Leed cada carta en voz alta y contad vuestra versión de la historia. Genial para aniversarios y San Valentín.",
    pt: "Um passeio pelas memórias, uma carta de cada vez. Leiam cada carta em voz alta e contem a sua parte da história. Ótimo para aniversários e Dia dos Namorados.",
    tr: "Anılar arasında bir gezinti, her seferinde bir kart. Her kartı yüksek sesle okuyun ve hikâyeyi kendi gözünüzden anlatın. Yıl dönümleri ve Sevgililer Günü için harika.",
    fr: "Une balade dans vos souvenirs, une carte à la fois. Lisez chaque carte à voix haute et racontez votre version. Idéal pour un anniversaire ou la Saint-Valentin.",
    de: "Ein Spaziergang durch eure Erinnerungen, Karte für Karte. Lest jede Karte laut vor und erzählt eure Seite der Geschichte. Ideal für Jahrestage und den Valentinstag.",
  },
  hint: {
    en: "Read it out loud, then tell your side of the story.",
    es: "Léela en voz alta y cuenta tu versión de la historia.",
    pt: "Leia em voz alta e conte a sua parte da história.",
    tr: "Yüksek sesle oku, sonra hikâyeyi kendi gözünden anlat.",
    fr: "Lisez-la à voix haute, puis racontez votre version.",
    de: "Lies sie laut vor und erzähl deine Seite der Geschichte.",
  },
  packs: [
    {
      id: "me_begin",
      name: { en: "How it began", es: "Cómo empezó", pt: "Como começou", tr: "Nasıl başladı", fr: "Comment tout a commencé", de: "Wie alles begann" },
      eg: { en: "Meeting, first date, first words of love", es: "El encuentro, la primera cita", pt: "Como se conheceram, 1º encontro", tr: "Tanışma, ilk buluşma, ilk “seni seviyorum”", fr: "Rencontre, premier rendez-vous", de: "Kennenlernen, erstes Date" },
    },
    {
      id: "me_moments",
      name: { en: "Favourite moments", es: "Momentos favoritos", pt: "Momentos favoritos", tr: "Favori anlar", fr: "Moments préférés", de: "Lieblingsmomente" },
      eg: { en: "Trips, meals, funniest days", es: "Viajes, comidas, días divertidos", pt: "Viagens, comidas, dias divertidos", tr: "Geziler, yemekler, komik günler", fr: "Voyages, repas, journées drôles", de: "Reisen, Essen, lustige Tage" },
    },
    {
      id: "me_growth",
      name: { en: "Growing together", es: "Creciendo juntos", pt: "Crescendo juntos", tr: "Birlikte büyümek", fr: "Grandir ensemble", de: "Gemeinsam wachsen" },
      eg: { en: "What you've learned and survived", es: "Lo aprendido y superado", pt: "O que aprenderam e superaram", tr: "Öğrendikleriniz, atlattıklarınız", fr: "Leçons et épreuves partagées", de: "Gelernt und gemeistert" },
    },
    {
      id: "me_ahead",
      name: { en: "Looking ahead", es: "Mirando adelante", pt: "Olhando adiante", tr: "İleriye bakış", fr: "Vers l'avenir", de: "Der Blick nach vorn" },
      eg: { en: "Dreams, bucket list, a letter", es: "Sueños, deseos, una carta", pt: "Sonhos, desejos, uma carta", tr: "Hayaller, hayal listesi, bir mektup", fr: "Rêves, liste d'envies, une lettre", de: "Träume, Bucket List, ein Brief" },
    },
  ],
  rounds: [10, 20],
  scene: { mark: "heart", c: ["#5e3340", "#41222f", "#2a1520"], glow: "rgba(255, 176, 104, 0.14)" },
};
