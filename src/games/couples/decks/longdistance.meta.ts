import type { DeckMeta } from "../types";

export const longdistance: DeckMeta = {
  id: "longdistance",
  kind: "talk",
  name: {
    en: "Long Distance Relationship Questions",
    es: "Preguntas para parejas a distancia",
    pt: "Perguntas para namoro à distância",
    tr: "Uzak Mesafe İlişki Soruları",
    fr: "Questions pour couple à distance",
    de: "Fernbeziehung: Fragen für Paare",
  },
  slug: {
    en: "long-distance-relationship-questions",
    es: "preguntas-para-parejas-a-distancia",
    pt: "perguntas-para-namoro-a-distancia",
    tr: "uzak-mesafe-iliski-sorulari",
    fr: "questions-couple-a-distance",
    de: "fernbeziehung-fragen",
  },
  blurb: {
    en: "100 cards for couples who are apart: share your day, say what you feel, plan your future and play on the call.",
    es: "100 cartas para parejas que están lejos: compartid vuestro día, hablad de lo que sentís, planead el futuro y jugad en la llamada.",
    pt: "100 cartas para casais que estão longe: dividam o dia, falem do que sentem, planejem o futuro e brinquem.",
    tr: "Uzaktaki çiftler için 100 kart: gününüzü paylaşın, hislerinizi anlatın, geleceği planlayın ve oynayın.",
    fr: "100 cartes pour les couples séparés : partagez votre journée, vos émotions et vos projets, et jouez en appel.",
    de: "100 Karten für die Fernbeziehung: den Tag teilen, über Gefühle reden, die Zukunft planen und im Videocall spielen.",
  },
  quickstart: {
    en: ["Open the same table on both phones and start a call.", "Read each card out loud, then both of you answer.", "Do the little call activities, then talk about what you learned."],
    es: ["Abrid la misma mesa en los dos móviles y empezad una llamada.", "Leed cada carta en voz alta y responded los dos.", "Haced las miniactividades y comentad lo que habéis descubierto."],
    pt: ["Abram a mesma mesa nos dois celulares e iniciem uma chamada.", "Leiam cada carta em voz alta e respondam os dois.", "Façam as mini atividades da chamada e conversem sobre o que descobriram."],
    tr: ["İki telefonda aynı masayı açın ve görüşmeyi başlatın.", "Her kartı yüksek sesle okuyun, ikiniz de cevap verin.", "Küçük görüşme etkinliklerini yapın, sonra öğrendiklerinizi konuşun."],
    fr: ["Ouvrez la même table sur vos deux téléphones et lancez un appel.", "Lisez chaque carte à voix haute, puis répondez tous les deux.", "Faites les mini-activités en appel, puis parlez de ce que vous avez appris."],
    de: ["Öffnet denselben Tisch auf beiden Handys und startet einen Call.", "Lest jede Karte laut vor und antwortet beide.", "Macht die kleinen Call-Aktionen und sprecht über das, was ihr erfahrt."],
  },
  intro: {
    en: "Play together online from different places: send your partner the link, start a video or voice call and read the cards aloud. Some are questions, some are tiny things to do on the call.",
    es: "Jugad juntos en línea desde lugares distintos: mándale el enlace a tu pareja, empezad una llamada o videollamada y leed las cartas en voz alta. Algunas son preguntas; otras, miniactividades para hacer durante la llamada.",
    pt: "Joguem juntos online de lugares diferentes: mande o link para o seu par, iniciem uma chamada e leiam as cartas em voz alta. Algumas são perguntas, outras são mini atividades para fazer na chamada.",
    tr: "Farklı yerlerden birlikte çevrimiçi oynayın: partnerinize bağlantıyı gönderin, görüşmeyi başlatın ve kartları yüksek sesle okuyun. Bazıları soru, bazıları görüşmede yapılacak küçük etkinlikler.",
    fr: "Jouez ensemble en ligne depuis des endroits différents : envoyez le lien à votre partenaire, lancez un appel et lisez les cartes à voix haute. Certaines sont des questions, d'autres de petites activités à faire en appel.",
    de: "Spielt zusammen online, egal wo ihr gerade seid: Schick deinem Schatz den Link, startet einen Call und lest die Karten laut vor. Manche sind Fragen, manche kleine Aktionen für den Call.",
  },
  hint: {
    en: "Read it out loud on your call, then both answer.",
    es: "Léela en voz alta en la llamada y responded los dos.",
    pt: "Leia em voz alta na chamada e respondam os dois.",
    tr: "Görüşmede yüksek sesle oku, sonra ikiniz de cevap verin.",
    fr: "Lisez-la à voix haute pendant l'appel, puis répondez tous les deux.",
    de: "Lies sie im Call laut vor, dann antwortet ihr beide.",
  },
  packs: [
    {
      id: "ld_daily",
      name: { en: "Daily life", es: "Día a día", pt: "Dia a dia", tr: "Günlük hayat", fr: "Au quotidien", de: "Alltag" },
      eg: { en: "Show me your view", es: "Enséñame tu vista", pt: "Me mostre a sua vista", tr: "Manzaranı göster", fr: "Montre-moi ta vue", de: "Zeig mir deine Aussicht" },
    },
    {
      id: "ld_feelings",
      name: { en: "Feelings", es: "Sentimientos", pt: "Sentimentos", tr: "Duygular", fr: "Ressentis", de: "Gefühle" },
      eg: { en: "Missing, trust, calls", es: "Echar de menos, confianza", pt: "Saudade, confiança", tr: "Özlem, güven", fr: "Manque, confiance", de: "Vermissen, Vertrauen" },
    },
    {
      id: "ld_future",
      name: { en: "Our future", es: "Nuestro futuro", pt: "Nosso futuro", tr: "Geleceğimiz", fr: "Notre avenir", de: "Unsere Zukunft" },
      eg: { en: "When we're together", es: "Cuando estemos juntos", pt: "Quando estivermos juntos", tr: "Birlikte olunca", fr: "Quand on sera ensemble", de: "Wenn wir zusammen sind" },
    },
    {
      id: "ld_fun",
      name: { en: "Video-call fun", es: "Diversión en la llamada", pt: "Diversão na chamada", tr: "Görüşmede eğlence", fr: "Jeux en appel", de: "Spaß im Call" },
      eg: { en: "Games and challenges", es: "Juegos y retos", pt: "Jogos e desafios", tr: "Oyunlar ve küçük görevler", fr: "Jeux et défis", de: "Spiele und Challenges" },
    },
  ],
  rounds: [10, 20],
  scene: { mark: "plane", c: ["#1d5f7c", "#123a52", "#0c2434"], glow: "rgba(255, 138, 107, 0.13)" },
};
